/**
 * Local beat and tempo detection for music synchronization. Pure DSP over mono PCM:
 *
 *  1. Onset strength: half-wave-rectified spectral flux on a log-magnitude STFT.
 *  2. Tempo: autocorrelation of the onset envelope weighted by a log-normal prior
 *     centred on 115 BPM (real-estate music lives between ~70 and ~170 BPM).
 *  3. Beats: dynamic-programming beat tracking (D. Ellis, "Beat Tracking by Dynamic
 *     Programming", J. New Music Research 2007) — beats land on onsets while keeping
 *     a steady period.
 *  4. Downbeats: the beat phase (mod 4) with the strongest average onset.
 *
 * No models, no network. Deterministic.
 */

export interface BeatAnalysis {
  bpm: number
  /** Beat times in seconds */
  beats: number[]
  /** Every 4th beat starting at the estimated downbeat */
  downbeats: number[]
  /** 0..1: how periodic the onset envelope is (low for ambient / rubato music) */
  confidence: number
  /** Normalized onset envelope (for waveform overlays), hop = `hopSeconds` */
  envelope: Float32Array
  hopSeconds: number
}

const TARGET_RATE = 11025
const FRAME = 1024
const HOP = 256
const ONSET_LATENCY_SECONDS = 0.0869

/** Mix to mono and resample (linear) to ~11 kHz — plenty for onset detection. */
export function prepareMono(channels: Float32Array[], sampleRate: number): Float32Array {
  const length = channels[0]?.length ?? 0
  const ratio = sampleRate / TARGET_RATE
  const outLength = Math.floor(length / ratio)
  const out = new Float32Array(outLength)
  const n = channels.length || 1
  for (let i = 0; i < outLength; i += 1) {
    const pos = i * ratio
    const i0 = Math.floor(pos)
    const frac = pos - i0
    let s = 0
    for (const ch of channels) {
      const a = ch[i0] ?? 0
      const b = ch[i0 + 1] ?? a
      s += a + (b - a) * frac
    }
    out[i] = s / n
  }
  return out
}

/** In-place iterative radix-2 FFT (re/im arrays of length 2^k). */
function fft(re: Float32Array, im: Float32Array): void {
  const n = re.length
  for (let i = 1, j = 0; i < n; i += 1) {
    let bit = n >> 1
    for (; j & bit; bit >>= 1) j ^= bit
    j ^= bit
    if (i < j) {
      ;[re[i], re[j]] = [re[j]!, re[i]!]
      ;[im[i], im[j]] = [im[j]!, im[i]!]
    }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = (-2 * Math.PI) / len
    const wr = Math.cos(ang)
    const wi = Math.sin(ang)
    for (let i = 0; i < n; i += len) {
      let cr = 1
      let ci = 0
      for (let k = 0; k < len / 2; k += 1) {
        const a = i + k
        const b = a + len / 2
        const tr = re[b]! * cr - im[b]! * ci
        const ti = re[b]! * ci + im[b]! * cr
        re[b] = re[a]! - tr
        im[b] = im[a]! - ti
        re[a] = re[a]! + tr
        im[a] = im[a]! + ti
        const ncr = cr * wr - ci * wi
        ci = cr * wi + ci * wr
        cr = ncr
      }
    }
  }
}

export function onsetEnvelope(mono: Float32Array): Float32Array {
  const frames = Math.max(0, Math.floor((mono.length - FRAME) / HOP) + 1)
  const env = new Float32Array(frames)
  const window = new Float32Array(FRAME)
  for (let i = 0; i < FRAME; i += 1) window[i] = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (FRAME - 1))
  const bins = FRAME / 2
  let prev = new Float32Array(bins)
  const re = new Float32Array(FRAME)
  const im = new Float32Array(FRAME)
  for (let f = 0; f < frames; f += 1) {
    const offset = f * HOP
    for (let i = 0; i < FRAME; i += 1) {
      re[i] = mono[offset + i]! * window[i]!
      im[i] = 0
    }
    fft(re, im)
    const mag = new Float32Array(bins)
    let flux = 0
    for (let k = 1; k < bins; k += 1) {
      mag[k] = Math.log1p(1000 * Math.hypot(re[k]!, im[k]!))
      const d = mag[k]! - prev[k]!
      if (d > 0) flux += d
    }
    env[f] = flux
    prev = mag
  }
  // Remove slow trend (local mean over ~0.5 s) and normalize.
  const win = Math.max(1, Math.round((0.5 * TARGET_RATE) / HOP))
  const detrended = new Float32Array(frames)
  let acc = 0
  const q: number[] = []
  for (let f = 0; f < frames; f += 1) {
    q.push(env[f]!)
    acc += env[f]!
    if (q.length > win) acc -= q.shift()!
    detrended[f] = Math.max(0, env[f]! - acc / q.length)
  }
  let max = 0
  for (const v of detrended) max = Math.max(max, v)
  if (max > 0) for (let f = 0; f < frames; f += 1) detrended[f]! /= max
  return detrended
}

export function estimateTempo(env: Float32Array, hopSeconds: number): { bpm: number; period: number; confidence: number } {
  const minLag = Math.max(2, Math.round(60 / 190 / hopSeconds))
  const maxLag = Math.round(60 / 60 / hopSeconds)
  let mean = 0
  for (const v of env) mean += v
  mean /= Math.max(1, env.length)
  let energy = 0
  for (const v of env) energy += (v - mean) ** 2
  const raw = new Float32Array(maxLag + 2)
  for (let lag = minLag - 1; lag <= maxLag + 1; lag += 1) {
    let ac = 0
    for (let i = lag; i < env.length; i += 1) ac += (env[i]! - mean) * (env[i - lag]! - mean)
    raw[lag] = energy > 0 ? ac / energy : 0
  }
  let bestLag = Math.round(60 / 115 / hopSeconds)
  let bestScore = -Infinity
  for (let lag = minLag; lag <= maxLag; lag += 1) {
    const bpm = 60 / (lag * hopSeconds)
    const prior = Math.exp(-0.5 * (Math.log2(bpm / 115) / 0.9) ** 2)
    // Only local maxima of the autocorrelation are tempo candidates.
    if (raw[lag]! < raw[lag - 1]! || raw[lag]! < raw[lag + 1]!) continue
    const score = raw[lag]! * prior
    if (score > bestScore) {
      bestScore = score
      bestLag = lag
    }
  }
  // Octave correction: slow-sounding picks (< 80 BPM) whose double tempo is nearly as
  // periodic are almost always counted in half time; very fast picks the reverse.
  const half = Math.round(bestLag / 2)
  if (60 / (bestLag * hopSeconds) < 80 && half >= minLag && raw[half]! > raw[bestLag]! * 0.6) bestLag = half
  const dbl = bestLag * 2
  if (60 / (bestLag * hopSeconds) > 170 && dbl <= maxLag && raw[dbl]! > raw[bestLag]! * 0.8) bestLag = dbl
  // Parabolic interpolation: the analysis hop is 23 ms, far coarser than tempo.
  const a = raw[bestLag - 1]!
  const b = raw[bestLag]!
  const c = raw[bestLag + 1]!
  const denom = a - 2 * b + c
  const offset = denom !== 0 ? Math.max(-0.5, Math.min(0.5, (0.5 * (a - c)) / denom)) : 0
  const period = bestLag + offset
  // Confidence = peak prominence over the lag range (ambient / rubato → low).
  let sum = 0
  let sq = 0
  let n = 0
  for (let lag = minLag; lag <= maxLag; lag += 1) {
    sum += raw[lag]!
    sq += raw[lag]! ** 2
    n += 1
  }
  const avg = sum / Math.max(1, n)
  const std = Math.sqrt(Math.max(1e-9, sq / Math.max(1, n) - avg * avg))
  const confidence = Math.max(0, Math.min(1, (b - avg) / (std * 3.5)))
  return { bpm: 60 / (period * hopSeconds), period, confidence }
}

/** Ellis-style DP beat tracker. Returns beat frame indices. */
export function trackBeats(env: Float32Array, period: number, tightness = 100): number[] {
  const n = env.length
  if (n === 0 || period < 1) return []
  const score = new Float32Array(n)
  const backlink = new Int32Array(n).fill(-1)
  const lo = Math.round(period / 2)
  const hi = Math.round(period * 2)
  for (let t = 0; t < n; t += 1) {
    let best = 0
    let bestPrev = -1
    for (let p = t - hi; p <= t - lo; p += 1) {
      if (p < 0) continue
      const penalty = -tightness * Math.log((t - p) / period) ** 2
      const candidate = score[p]! + penalty
      if (bestPrev === -1 || candidate > best) {
        best = candidate
        bestPrev = p
      }
    }
    score[t] = env[t]! + (bestPrev >= 0 ? best : 0)
    backlink[t] = bestPrev
  }
  // Start from the best-scoring frame in the last period.
  let t = n - 1
  let bestEnd = -Infinity
  for (let i = Math.max(0, n - Math.round(period)); i < n; i += 1) {
    if (score[i]! > bestEnd) {
      bestEnd = score[i]!
      t = i
    }
  }
  const beats: number[] = []
  while (t >= 0) {
    beats.push(t)
    t = backlink[t]!
  }
  return beats.reverse()
}

export function analyzeBeats(channels: Float32Array[], sampleRate: number): BeatAnalysis {
  const mono = prepareMono(channels, sampleRate)
  const env = onsetEnvelope(mono)
  const hopSeconds = HOP / TARGET_RATE
  const { bpm, period, confidence } = estimateTempo(env, hopSeconds)
  const frames = trackBeats(env, period)
  // Spectral flux peaks once the onset is well inside the (93 ms) window, so the
  // onset sits ~87 ms after the frame start (calibrated on synthetic clicks;
  // using the window centre placed every beat ~40 ms early).
  const beats = frames.map((f) => f * hopSeconds + ONSET_LATENCY_SECONDS)
  // Downbeat phase: which beat index mod 4 carries the most onset energy.
  const phaseEnergy = [0, 0, 0, 0]
  frames.forEach((f, i) => {
    phaseEnergy[i % 4]! += env[f] ?? 0
  })
  const phase = phaseEnergy.indexOf(Math.max(...phaseEnergy))
  const downbeats = beats.filter((_, i) => i % 4 === phase)
  return { bpm: Math.round(bpm * 10) / 10, beats, downbeats, confidence, envelope: env, hopSeconds }
}

/**
 * Snap a desired cut time to a beat. `strength` 0..1: 0 = no snapping, 1 = always
 * snap to the nearest beat within the tolerance. Prefers downbeats when close.
 */
export function snapToBeat(
  time: number,
  analysis: Pick<BeatAnalysis, 'beats' | 'downbeats'>,
  options: { tolerance: number; strength: number; preferDownbeats?: boolean },
): number {
  if (options.strength <= 0 || analysis.beats.length === 0) return time
  const pool = options.preferDownbeats && analysis.downbeats.length > 2 ? analysis.downbeats : analysis.beats
  let best = time
  let bestDist = Infinity
  for (const b of pool) {
    const d = Math.abs(b - time)
    if (d < bestDist) {
      bestDist = d
      best = b
    }
  }
  if (bestDist > options.tolerance) {
    // Fall back to any beat if downbeats were too far.
    if (pool !== analysis.beats) return snapToBeat(time, analysis, { ...options, preferDownbeats: false })
    return time
  }
  return time + (best - time) * Math.min(1, options.strength)
}

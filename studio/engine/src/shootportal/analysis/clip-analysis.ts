/**
 * Turns per-sample frame metrics of one clip into a clip summary: a footage-role
 * guess with an honest confidence, quality warnings, scene cuts, and a per-sample
 * usefulness score used to pick the best segment. Pure + deterministic.
 */

import type { FootageRole } from '@sp-catalog/types'
import { hammingDistance, histogramDistance, type FrameMetrics } from './metrics'

export interface ClipSample {
  /** Seconds from the start of the clip */
  t: number
  metrics: FrameMetrics
  /** Global shift from the previous sample (pixels at analysis size), if computed */
  dx?: number
  dy?: number
  /** Mean abs luma difference to the previous sample (no alignment) */
  diff?: number
}

export interface ClipInfo {
  id: string
  fileName: string
  duration: number
  fps: number
  width: number
  height: number
  isImage?: boolean
  /** Camera family from file metadata (make/model/encoder tags), when known. */
  camera?: 'drone' | 'phone' | 'camera' | null
}

export type QualityWarning =
  | 'overexposed'
  | 'underexposed'
  | 'blurry'
  | 'shaky'
  | 'low-resolution'
  | 'vertical'
  | 'variable-frame-rate'

export interface ClipAnalysis {
  id: string
  role: FootageRole
  roleConfidence: number
  /** 0..1 overall usefulness */
  score: number
  /** Per-sample usefulness, aligned with `times` */
  sampleScores: number[]
  times: number[]
  /** Scene cut times (seconds) inside the clip */
  cuts: number[]
  motion: number
  shake: number
  brightness: number
  sharpness: number
  warnings: QualityWarning[]
  dhash: bigint
  histogram: Float32Array
  vertical: boolean
  highFrameRate: boolean
  /** Normalized horizontal focus (0..1) used to reframe for vertical outputs */
  focusX: number
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v))

function median(values: number[]): number {
  if (values.length === 0) return 0
  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[mid]! : (sorted[mid - 1]! + sorted[mid]!) / 2
}

/** Exposure quality: penalize clipping and very dark/bright means. */
export function exposureScore(m: FrameMetrics): number {
  const meanPenalty = Math.abs(m.brightness - 0.48) * 1.4
  return clamp01(1 - meanPenalty - m.overexposed * 3 - m.underexposed * 2.5)
}

/** Sharpness mapped to 0..1 for 160×90 analysis frames (empirically: <0.0015 soft, >0.01 crisp). */
export function sharpnessScore(m: FrameMetrics): number {
  return clamp01((Math.log10(Math.max(1e-5, m.sharpness)) + 3.1) / 1.3)
}

export function guessRole(info: ClipInfo, samples: ClipSample[], motion: number): { role: FootageRole; confidence: number } {
  const ms = samples.map((s) => s.metrics)
  const blueSky = median(ms.map((m) => m.skyTop))
  // Sunset / hazy skies aren't blue or white but are bright and smooth.
  const sky = Math.max(blueSky, median(ms.map((m) => m.brightSmoothTop ?? 0)) * 0.85)
  const green = median(ms.map((m) => m.green))
  const warm = median(ms.map((m) => m.warmLight))
  const soil = median(ms.map((m) => m.soil ?? 0))
  const focusRatio = median(ms.map((m) => m.centerFocusRatio))
  const name = info.fileName.toLowerCase()
  const fpvName = /fpv|avata|gopro|^gx\d|^gh\d/.test(name)
  // The camera is the strongest cheap signal: drones record DJI_xxxx files and tag
  // their make in the metadata; phones tag theirs (Apple, Samsung, Google…).
  const drone = info.camera === 'drone' || (info.camera == null && /^dji_|dji/.test(name))
  const handheld = info.camera === 'phone' || info.camera === 'camera'

  const scores: Partial<Record<FootageRole, number>> = {}
  scores.aerial = sky * 0.9 + green * 0.5 + (drone ? 0.9 : 0) - (handheld ? 0.9 : 0) + (motion < 2.5 ? 0.1 : 0) - soil * 0.3
  scores['aerial-detail'] = (drone ? 0.6 : -0.5) + green * 0.3 + (sky < 0.04 ? 0.2 : 0) - soil * 0.4
  // Bare earth / clay / sand with little vegetation reads as a site or lot under construction.
  scores.construction = soil * 2.4 - green * 1.2 + (drone ? 0.15 : 0) - (sky > 0.3 ? 0.15 : 0)
  scores.exterior = sky * 0.9 + green * 0.6 - soil * 0.4 + (drone ? -0.45 : 0.35)
  // Interiors: no sky, warm light, little vegetation or earth. Drones almost never film
  // inside (FPV fly-throughs are classified as FPV).
  scores.interior = drone ? -1 : warm * 1.8 + (sky < 0.06 ? 0.35 : -0.6) - green * 1.0 - soil * 0.5 + (handheld ? 0.05 : 0)
  scores.detail = (focusRatio > 1.8 ? 0.6 : 0) + (motion < 1 ? 0.2 : -0.2) + (sky < 0.05 ? 0.1 : -0.3) - (drone ? 0.6 : 0)
  scores.fpv = (fpvName ? 0.8 : 0) + (motion > 4 ? 0.6 : 0) + (info.fps >= 50 && motion > 3 ? 0.2 : 0)

  const ranked = (Object.entries(scores) as Array<[FootageRole, number]>).sort((a, b) => b[1] - a[1])
  const [bestRole, best] = ranked[0] ?? ['other', 0]
  const second = ranked[1]?.[1] ?? 0
  // Confidence from the margin over the runner-up; capped — these are heuristics.
  const confidence = clamp01((best - second) / 0.6) * 0.85
  if (best < 0.15) return { role: 'other', confidence: 0.2 }
  return { role: bestRole, confidence }
}

export function analyzeClip(info: ClipInfo, samples: ClipSample[]): ClipAnalysis {
  const times = samples.map((s) => s.t)
  const shifts = samples.slice(1).map((s) => Math.hypot(s.dx ?? 0, s.dy ?? 0))
  // Shake = high-frequency part of motion: mean |second difference| of the shift vectors.
  let shakeSum = 0
  let shakeN = 0
  for (let i = 2; i < samples.length; i += 1) {
    const a = samples[i - 1]!
    const b = samples[i]!
    shakeSum += Math.hypot((b.dx ?? 0) - (a.dx ?? 0), (b.dy ?? 0) - (a.dy ?? 0))
    shakeN += 1
  }
  const motion = shifts.length ? shifts.reduce((a, b) => a + b, 0) / shifts.length : 0
  const shake = shakeN ? shakeSum / shakeN : 0

  // Scene cuts: big histogram jump between consecutive samples.
  const cuts: number[] = []
  for (let i = 1; i < samples.length; i += 1) {
    const d = histogramDistance(samples[i - 1]!.metrics.histogram, samples[i]!.metrics.histogram)
    if (d > 0.35 && (samples[i]!.diff ?? 1) > 0.08) cuts.push(samples[i]!.t)
  }

  const sampleScores = samples.map((s, i) => {
    const m = s.metrics
    const localShake =
      i >= 2
        ? Math.hypot((s.dx ?? 0) - (samples[i - 1]!.dx ?? 0), (s.dy ?? 0) - (samples[i - 1]!.dy ?? 0))
        : 0
    const stability = clamp01(1 - localShake / 6)
    const interest = clamp01(m.colorfulness * 1.2 + m.edgeDensity * 1.5)
    return clamp01(0.32 * exposureScore(m) + 0.3 * sharpnessScore(m) + 0.22 * stability + 0.16 * interest)
  })

  const brightness = median(samples.map((s) => s.metrics.brightness))
  const sharpness = median(samples.map((s) => sharpnessScore(s.metrics)))
  const warnings: QualityWarning[] = []
  if (median(samples.map((s) => s.metrics.overexposed)) > 0.08 || brightness > 0.8) warnings.push('overexposed')
  if (median(samples.map((s) => s.metrics.underexposed)) > 0.15 || brightness < 0.16) warnings.push('underexposed')
  if (!info.isImage && sharpness < 0.25) warnings.push('blurry')
  if (!info.isImage && shake > 2.2) warnings.push('shaky')
  if (Math.max(info.width, info.height) < 1280) warnings.push('low-resolution')
  const vertical = info.height > info.width
  if (vertical) warnings.push('vertical')

  const { role, confidence } = guessRole(info, samples, motion)

  const sorted = [...sampleScores].sort((a, b) => b - a)
  const topCount = Math.max(1, Math.ceil(sorted.length * 0.4))
  const score = sorted.slice(0, topCount).reduce((a, b) => a + b, 0) / topCount
  const mid = samples[Math.floor(samples.length / 2)]
  return {
    id: info.id,
    role,
    roleConfidence: confidence,
    score: warnings.includes('blurry') ? score * 0.75 : score,
    sampleScores,
    times,
    cuts,
    motion,
    shake,
    brightness,
    sharpness,
    warnings,
    dhash: mid?.metrics.dhash ?? 0n,
    histogram: mid?.metrics.histogram ?? new Float32Array(48),
    vertical,
    highFrameRate: info.fps >= 47,
    focusX: 0.5,
  }
}

/** Near-duplicate detection between clips (same shot exported twice, or two near-identical takes). */
export function areNearDuplicates(a: ClipAnalysis, b: ClipAnalysis): boolean {
  return hammingDistance(a.dhash, b.dhash) <= 6 && histogramDistance(a.histogram, b.histogram) < 0.06
}

/**
 * Best window of `length` seconds inside the clip: maximizes the mean sample score,
 * avoids the first/last `edge` seconds (takeoff wobble, gimbal settle, stop) and
 * never spans a scene cut. Returns the window start (seconds).
 */
export function bestWindow(
  analysis: Pick<ClipAnalysis, 'times' | 'sampleScores' | 'cuts'>,
  duration: number,
  length: number,
  options: { edge?: number; avoid?: Array<[number, number]> } = {},
): { start: number; score: number } {
  const edge = Math.min(options.edge ?? 0.5, Math.max(0, (duration - length) / 2))
  const latest = Math.max(edge, duration - edge - length)
  if (latest <= edge) return { start: Math.max(0, (duration - length) / 2), score: average(analysis.sampleScores) }
  let best = { start: edge, score: -Infinity }
  const step = Math.max(0.1, Math.min(0.5, length / 6))
  for (let start = edge; start <= latest + 1e-6; start += step) {
    const end = start + length
    if (analysis.cuts.some((c) => c > start + 0.05 && c < end - 0.05)) continue
    if (options.avoid?.some(([a, b]) => start < b && end > a)) continue
    let sum = 0
    let n = 0
    for (let i = 0; i < analysis.times.length; i += 1) {
      const t = analysis.times[i]!
      if (t >= start && t <= end) {
        sum += analysis.sampleScores[i]!
        n += 1
      }
    }
    const score = n ? sum / n : 0
    if (score > best.score) best = { start, score }
  }
  if (best.score === -Infinity) return { start: edge, score: 0 }
  return best
}

function average(values: number[]): number {
  return values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0
}

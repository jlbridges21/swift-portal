import { describe, expect, it } from 'vitest'
import { analyzeBeats, snapToBeat } from '../audio/beats'

function clickTrack(bpm: number, seconds: number, rate = 44100, offset = 0.2): Float32Array {
  const out = new Float32Array(Math.floor(seconds * rate))
  const period = 60 / bpm
  for (let t = offset; t < seconds; t += period) {
    const start = Math.floor(t * rate)
    for (let i = 0; i < 1200 && start + i < out.length; i += 1) {
      // Decaying noise burst = drum-like onset
      out[start + i] = (Math.sin(i * 0.9) * 0.6 + Math.sin(i * 2.3) * 0.4) * Math.exp(-i / 250)
    }
  }
  return out
}

describe('beat detection', () => {
  it('recovers tempo and beat positions of a 120 BPM click track', () => {
    const pcm = clickTrack(120, 20)
    const result = analyzeBeats([pcm], 44100)
    expect(Math.abs(result.bpm - 120)).toBeLessThan(3)
    const gaps = result.beats.slice(1).map((b, i) => b - result.beats[i]!)
    const meanGap = gaps.reduce((a, b) => a + b, 0) / gaps.length
    expect(Math.abs(meanGap - 0.5)).toBeLessThan(0.03)
    // Beats fall on the clicks (0.2 + k*0.5) within 40 ms.
    for (const b of result.beats.slice(2, -2)) {
      const phase = (((b - 0.2) % 0.5) + 0.5) % 0.5
      expect(Math.min(phase, 0.5 - phase)).toBeLessThan(0.04)
    }
    expect(result.downbeats.length).toBeGreaterThan(5)
  })

  it('recovers a slower 90 BPM tempo', () => {
    const result = analyzeBeats([clickTrack(90, 24)], 44100)
    expect(Math.abs(result.bpm - 90)).toBeLessThan(3)
  })

  it('snaps cut times to nearby beats only within tolerance', () => {
    const beats = { beats: [1, 1.5, 2, 2.5, 3], downbeats: [1, 3] }
    expect(snapToBeat(1.45, beats, { tolerance: 0.2, strength: 1 })).toBeCloseTo(1.5)
    expect(snapToBeat(2.2, beats, { tolerance: 0.1, strength: 1 })).toBeCloseTo(2.2)
    expect(snapToBeat(2.9, beats, { tolerance: 0.3, strength: 1, preferDownbeats: true })).toBeCloseTo(3)
    expect(snapToBeat(1.45, beats, { tolerance: 0.2, strength: 0.5 })).toBeCloseTo(1.475)
  })
})

import { describe, expect, it } from 'vitest'
import { computeFrameMetrics, estimateShift, hammingDistance, toLuma } from '../analysis/metrics'

const W = 160
const H = 90

function frame(fn: (x: number, y: number) => [number, number, number]): Uint8ClampedArray {
  const out = new Uint8ClampedArray(W * H * 4)
  for (let y = 0; y < H; y += 1) for (let x = 0; x < W; x += 1) {
    const [r, g, b] = fn(x, y)
    const p = (y * W + x) * 4
    out[p] = r
    out[p + 1] = g
    out[p + 2] = b
    out[p + 3] = 255
  }
  return out
}

function noise(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

describe('frame metrics', () => {
  it('scores a sharp checkerboard sharper than a smooth gradient', () => {
    const sharp = computeFrameMetrics(frame((x, y) => (((x >> 2) + (y >> 2)) % 2 ? [230, 230, 230] : [30, 30, 30])), W, H)
    const soft = computeFrameMetrics(frame((x) => [x, x, x]), W, H)
    expect(sharp.sharpness).toBeGreaterThan(soft.sharpness * 10)
  })

  it('flags blown highlights and crushed shadows', () => {
    expect(computeFrameMetrics(frame(() => [255, 255, 255]), W, H).overexposed).toBeGreaterThan(0.9)
    expect(computeFrameMetrics(frame(() => [2, 2, 2]), W, H).underexposed).toBeGreaterThan(0.9)
  })

  it('detects sky in the top third and warm interior light', () => {
    const sky = computeFrameMetrics(frame((_x, y) => (y < 30 ? [120, 170, 235] : [60, 110, 50])), W, H)
    expect(sky.skyTop).toBeGreaterThan(0.9)
    expect(sky.green).toBeGreaterThan(0.5)
    const warm = computeFrameMetrics(frame(() => [210, 160, 110]), W, H)
    expect(warm.warmLight).toBeGreaterThan(0.9)
    expect(warm.skyTop).toBeLessThan(0.05)
  })

  it('recovers a known global shift between two frames', () => {
    const rnd = noise(7)
    const base = new Float32Array((W + 20) * (H + 20)).map(() => rnd())
    const crop = (ox: number, oy: number) => {
      const out = new Float32Array(W * H)
      for (let y = 0; y < H; y += 1) for (let x = 0; x < W; x += 1) out[y * W + x] = base[(y + oy) * (W + 20) + (x + ox)]!
      return out
    }
    // Content moves +3 px right, -2 px up between prev and next.
    const prev = crop(10, 10)
    const next = crop(7, 12)
    const shift = estimateShift(prev, next, W, H, 6)
    expect(shift.dx).toBe(3)
    expect(shift.dy).toBe(-2)
    expect(shift.residual).toBeLessThan(0.01)
  })

  it('gives near-identical frames a small hash distance', () => {
    const a = frame((x, y) => [x + y, x, y])
    const b = frame((x, y) => [Math.min(255, x + y + 2), x, y])
    const c = frame((x, y) => [255 - x, 255 - y, x])
    const ha = computeFrameMetrics(a, W, H).dhash
    expect(hammingDistance(ha, computeFrameMetrics(b, W, H).dhash)).toBeLessThan(4)
    expect(hammingDistance(ha, computeFrameMetrics(c, W, H).dhash)).toBeGreaterThan(10)
    expect(toLuma(a, W, H).length).toBe(W * H)
  })
})

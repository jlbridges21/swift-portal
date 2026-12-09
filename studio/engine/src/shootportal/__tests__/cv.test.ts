import { describe, expect, it } from 'vitest'
import { warpAffine, type Gray } from '../cv/image'
import { goodFeatures, preparePyramid, trackLK } from '../cv/features'
import { applyHomography, fitHomography, ransacHomography, ransacSimilarity, type Homography } from '../cv/estimate'
import { CameraPathAnalyzer, jitter, planStabilization, STABILIZE_DEFAULTS } from '../cv/stabilize'

function texture(w: number, h: number, seed = 3): Gray {
  let s = seed
  const rnd = () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
  // Smooth random texture: sum of random blobs (trackable corners, no aliasing).
  const data = new Float32Array(w * h)
  const blobs = Array.from({ length: 260 }, () => ({ x: rnd() * w, y: rnd() * h, r: 3 + rnd() * 9, v: rnd() * 200 - 100 }))
  for (let y = 0; y < h; y += 1) for (let x = 0; x < w; x += 1) {
    let v = 128
    for (const b of blobs) {
      const d2 = (x - b.x) ** 2 + (y - b.y) ** 2
      if (d2 < b.r * b.r * 4) v += b.v * Math.exp(-d2 / (b.r * b.r))
    }
    data[y * w + x] = Math.max(0, Math.min(255, v))
  }
  return { w, h, data }
}

describe('feature tracking', () => {
  it('tracks a known sub-pixel translation with pyramidal LK', () => {
    const base = texture(260, 180)
    const a = warpAffine(base, [1, 0, 20, 0, 1, 20], 200, 140)
    const b = warpAffine(base, [1, 0, 20 - 4.3, 0, 1, 20 + 2.6], 200, 140) // content moves +4.3, -2.6
    const pts = goodFeatures(a, { maxCorners: 120, minDistance: 8 })
    expect(pts.length).toBeGreaterThan(40)
    const flow = trackLK(preparePyramid(a), preparePyramid(b), pts)
    const good = flow.points.filter((_, i) => flow.status[i])
    expect(good.length / pts.length).toBeGreaterThan(0.7)
    const dx = good.map((p, i) => p.x - pts[flow.status.indexOf(true, 0) >= 0 ? i : i]!.x)
    // Median displacement ≈ ground truth
    const disp = flow.points.map((p, i) => (flow.status[i] ? [p.x - pts[i]!.x, p.y - pts[i]!.y] : null)).filter(Boolean) as number[][]
    const med = (v: number[]) => [...v].sort((x, y) => x - y)[Math.floor(v.length / 2)]!
    expect(med(disp.map((d) => d[0]!))).toBeCloseTo(4.3, 0)
    expect(med(disp.map((d) => d[1]!))).toBeCloseTo(-2.6, 0)
    expect(dx.length).toBeGreaterThan(0)
  })
})

describe('robust estimation', () => {
  it('recovers a similarity transform despite 30% outliers', () => {
    const src = Array.from({ length: 80 }, (_, i) => ({ x: (i * 37) % 300, y: (i * 61) % 200 }))
    const th = 0.03
    const s = 1.02
    const dst = src.map((p, i) =>
      i % 10 < 3 ? { x: p.x + 40 * Math.sin(i), y: p.y - 30 * Math.cos(i) } : { x: s * (Math.cos(th) * p.x - Math.sin(th) * p.y) + 5, y: s * (Math.sin(th) * p.x + Math.cos(th) * p.y) - 3 },
    )
    const fit = ransacSimilarity(src, dst)!
    expect(Math.atan2(fit.model.b, fit.model.a)).toBeCloseTo(th, 3)
    expect(Math.hypot(fit.model.a, fit.model.b)).toBeCloseTo(s, 3)
    expect(fit.model.tx).toBeCloseTo(5, 1)
    expect(fit.inlierRatio).toBeCloseTo(0.7, 1)
  })

  it('recovers a perspective homography (planar ground) with outliers', () => {
    const H: Homography = [1.05, 0.08, 12, -0.04, 0.97, 6, 0.0004, 0.0002, 1]
    const src = Array.from({ length: 60 }, (_, i) => ({ x: 20 + ((i * 53) % 400), y: 15 + ((i * 29) % 260) }))
    const dst = src.map((p, i) => (i % 8 === 0 ? { x: p.x + 25, y: p.y - 18 } : applyHomography(H, p)))
    const fit = ransacHomography(src, dst, { threshold: 1 })!
    expect(fit.inlierRatio).toBeGreaterThan(0.85)
    expect(fit.rmse).toBeLessThan(0.05)
    for (const p of [{ x: 0, y: 0 }, { x: 300, y: 200 }]) {
      const a = applyHomography(H, p)
      const b = applyHomography(fit.model, p)
      expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeLessThan(0.1)
    }
    expect(fitHomography(src.slice(0, 3), dst.slice(0, 3))).toBeNull()
  })
})

describe('stabilization', () => {
  it('measures known shake, keeps the intended pan, and removes most of the jitter', () => {
    const base = texture(380, 260, 11)
    const W = 240
    const H = 150
    const N = 60
    const truthX: number[] = []
    const truthY: number[] = []
    const analyzer = new CameraPathAnalyzer()
    for (let k = 0; k < N; k += 1) {
      // Intended pan (0.9 px/frame) + high-frequency shake + small roll jitter.
      const ox = 40 + 0.9 * k + 3 * Math.sin(1.7 * k) + 1.8 * Math.sin(3.3 * k)
      const oy = 50 + 2.4 * Math.cos(2.1 * k)
      const rot = 0.008 * Math.sin(1.9 * k)
      truthX.push(-ox)
      truthY.push(-oy)
      const c = Math.cos(rot)
      const s = Math.sin(rot)
      // dst→src map: rotate about frame centre then offset
      const cx = W / 2
      const cy = H / 2
      const frame = warpAffine(base, [c, -s, ox + cx - c * cx + s * cy, s, c, oy + cy - s * cx - c * cy], W, H)
      analyzer.push(frame)
    }
    const est = analyzer.motions
    // Estimated per-frame translation matches ground truth (content moves opposite to the crop window).
    let err = 0
    for (let k = 1; k < N; k += 1) {
      err += (est[k]!.dx - (truthX[k]! - truthX[k - 1]!)) ** 2 + (est[k]!.dy - (truthY[k]! - truthY[k - 1]!)) ** 2
    }
    expect(Math.sqrt(err / (N - 1))).toBeLessThan(0.6)
    expect(est.slice(1).every((m) => m.confidence > 0.5)).toBe(true)

    const plan = planStabilization(est, W, H, { ...STABILIZE_DEFAULTS, maxZoom: 1.25, strength: 1 })
    expect(plan.jitterAfter).toBeLessThan(plan.jitterBefore * 0.25)
    // Intended pan survives: corrected path still travels ~0.9 px/frame overall.
    const X = est.reduce<number[]>((acc, m) => [...acc, (acc.at(-1) ?? 0) + m.dx], [])
    const corrected = X.map((x, i) => x + plan.corrections[i]!.dx)
    const travel = corrected.at(-1)! - corrected[0]!
    expect(Math.abs(travel / (N - 1))).toBeGreaterThan(0.6)
    expect(plan.zoom).toBeGreaterThanOrEqual(1)
    expect(plan.zoom).toBeLessThanOrEqual(1.25)
  })

  it('caps the crop and reports when corrections were limited', () => {
    const motions = Array.from({ length: 40 }, (_, k) => ({ dx: k % 2 ? 40 : -40, dy: 0, da: 0, ds: 0, confidence: 1 }))
    const plan = planStabilization(motions, 400, 225, { smoothFrames: 8, mode: 'position', strength: 1, maxZoom: 1.04 })
    expect(plan.zoom).toBeLessThanOrEqual(1.04)
    expect(plan.limited).toBe(true)
    expect(jitter([0, 1, 2, 3])).toBe(0)
  })
})

import { trackSequence } from '../cv/track'
import { invertHomography as invH } from '../cv/estimate'

describe('planar boundary tracking', () => {
  it('keeps a ground polygon attached through a perspective drone move', () => {
    const base = texture(420, 300, 21)
    const W = 220
    const H = 150
    const frames: Gray[] = []
    const truth: Homography[] = []
    for (let k = 0; k < 30; k += 1) {
      // Camera drifts, yaws slightly and the ground plane tilts (perspective) over time.
      const t = k / 29
      const Hk: Homography = [1 + 0.05 * t, 0.03 * t, 60 + 25 * t, -0.02 * t, 1 - 0.03 * t, 70 + 12 * t, 0.00025 * t, 0.0001 * t, 1]
      truth.push(Hk)
      const pixels = new Float32Array(W * H)
      for (let y = 0; y < H; y += 1) for (let x = 0; x < W; x += 1) {
        const p = applyHomography(Hk, { x, y })
        const xi = Math.max(0, Math.min(base.w - 2, p.x))
        const yi = Math.max(0, Math.min(base.h - 2, p.y))
        const x0 = Math.floor(xi)
        const y0 = Math.floor(yi)
        const fx = xi - x0
        const fy = yi - y0
        const i = y0 * base.w + x0
        pixels[y * W + x] = base.data[i]! * (1 - fx) * (1 - fy) + base.data[i + 1]! * fx * (1 - fy) + base.data[i + base.w]! * (1 - fx) * fy + base.data[i + base.w + 1]! * fx * fy
      }
      frames.push({ w: W, h: H, data: pixels })
    }
    const ref = 10
    const poly = [{ x: 60, y: 40 }, { x: 160, y: 45 }, { x: 150, y: 110 }, { x: 70, y: 105 }]
    const result = trackSequence(frames, ref, poly)
    // Ground truth: a frame-ref point maps to world via H_ref, then into frame k via H_k⁻¹.
    let maxErr = 0
    for (let k = 0; k < frames.length; k += 1) {
      const r = result[k]!
      expect(r.polygon).not.toBeNull()
      const inv = invH(truth[k]!)!
      poly.forEach((p, i) => {
        const world = applyHomography(truth[ref]!, p)
        const expected = applyHomography(inv, world)
        maxErr = Math.max(maxErr, Math.hypot(r.polygon![i]!.x - expected.x, r.polygon![i]!.y - expected.y))
      })
    }
    expect(maxErr).toBeLessThan(1.5)
  })
})

import { estimateHorizonTilt, zoomForRotation } from '../cv/horizon'

describe('horizon leveling', () => {
  for (const tilt of [-4, 0, 2.5, 6]) {
    it(`finds a ${tilt}° tilted horizon`, () => {
      const W = 320
      const H = 180
      const data = new Float32Array(W * H)
      const t = (tilt * Math.PI) / 180
      for (let y = 0; y < H; y += 1) for (let x = 0; x < W; x += 1) {
        // Sky above a tilted line (clockwise-positive in image coords), textured ground below.
        const lineY = H / 2 + Math.tan(t) * (x - W / 2)
        data[y * W + x] = y < lineY ? 200 : 70 + 20 * Math.sin(x * 0.7) * Math.cos(y * 0.9)
      }
      const r = estimateHorizonTilt({ w: W, h: H, data })
      expect(r.degrees).toBeCloseTo(tilt, 0)
      expect(r.confidence).toBeGreaterThan(0.2)
    })
  }
  it('computes the zoom that hides rotated corners', () => {
    expect(zoomForRotation(0, 1920, 1080)).toBeCloseTo(1)
    expect(zoomForRotation(3, 1920, 1080)).toBeGreaterThan(1.05)
  })
})

/**
 * Video stabilization: camera-path estimation + smoothing + crop-aware correction.
 *
 * Analysis (per consecutive frame pair, at reduced resolution):
 *   Shi–Tomasi features → pyramidal LK flow → RANSAC similarity (outlier rejection)
 *   → per-frame motion (dx, dy, rotation, log-scale) about the frame centre.
 * Correction:
 *   cumulative trajectory → Gaussian-smoothed trajectory (keeps intentional camera
 *   moves, removes high-frequency shake) → correction = smooth − raw, filtered by
 *   mode (position / +rotation / +scale) and strength → one constant zoom that hides
 *   the moving borders, capped by maxZoom (corrections are scaled down if needed).
 * The result is applied as per-frame transform keyframes on the clip, so preview and
 * export render identically at full resolution.
 */

import { goodFeatures, preparePyramid, trackLK, type Point, type PyramidCache } from './features'
import { gaussianSmooth, ransacSimilarity } from './estimate'
import type { Gray } from './image'

export interface FrameMotion {
  dx: number
  dy: number
  /** radians, clockwise positive (image coordinates, y down) */
  da: number
  /** log scale change */
  ds: number
  /** fraction of tracked features that agreed (0..1); 0 = estimation failed */
  confidence: number
}

export class CameraPathAnalyzer {
  private prev: PyramidCache | null = null
  private points: Point[] = []
  private width = 0
  private height = 0
  readonly motions: FrameMotion[] = []

  push(gray: Gray): FrameMotion {
    const cur = preparePyramid(gray, 3)
    this.width = gray.w
    this.height = gray.h
    if (!this.prev) {
      this.prev = cur
      this.points = goodFeatures(gray, { maxCorners: 300, minDistance: Math.max(8, gray.w / 40), qualityLevel: 0.01 })
      const first = { dx: 0, dy: 0, da: 0, ds: 0, confidence: 1 }
      this.motions.push(first)
      return first
    }
    let motion: FrameMotion = { dx: 0, dy: 0, da: 0, ds: 0, confidence: 0 }
    if (this.points.length >= 8) {
      const flow = trackLK(this.prev, cur, this.points)
      const src: Point[] = []
      const dst: Point[] = []
      flow.status.forEach((ok, i) => {
        if (ok) {
          src.push(this.points[i]!)
          dst.push(flow.points[i]!)
        }
      })
      const fit = src.length >= 6 ? ransacSimilarity(src, dst, { threshold: 1.2, iterations: 100, seed: this.motions.length + 1 }) : null
      if (fit && fit.inlierRatio > 0.3) {
        const { a, b, tx, ty } = fit.model
        const cx = this.width / 2
        const cy = this.height / 2
        motion = {
          dx: a * cx - b * cy + tx - cx,
          dy: b * cx + a * cy + ty - cy,
          da: Math.atan2(b, a),
          ds: Math.log(Math.hypot(a, b)),
          confidence: fit.inlierRatio,
        }
        // Keep good points tracked; refresh when too few survive.
        this.points = dst.filter((_, i) => fit.inliers[i])
      }
    }
    if (this.points.length < 120) {
      this.points = goodFeatures(gray, { maxCorners: 300, minDistance: Math.max(8, gray.w / 40), qualityLevel: 0.01 })
    }
    this.prev = cur
    this.motions.push(motion)
    return motion
  }
}

export type StabilizeMode = 'position' | 'position-rotation' | 'position-rotation-scale'

export interface StabilizeOptions {
  /** Smoothing window in frames (Gaussian sigma). Larger = steadier, follows less of the camera move. */
  smoothFrames: number
  mode: StabilizeMode
  /** 0..1 — how much of the shake to remove. */
  strength: number
  /** Maximum zoom used to hide borders (e.g. 1.12 = 12 % crop). */
  maxZoom: number
}

export interface Correction {
  dx: number
  dy: number
  da: number
  scale: number
}

export interface StabilizationPlan {
  corrections: Correction[]
  zoom: number
  /** Share of frames whose motion could not be estimated. */
  failedRatio: number
  /** RMS high-frequency motion before/after (analysis pixels) — for honest reporting. */
  jitterBefore: number
  jitterAfter: number
  /** Corrections were reduced to respect maxZoom. */
  limited: boolean
}

function cumulative(values: number[]): number[] {
  const out: number[] = []
  let acc = 0
  for (const v of values) {
    acc += v
    out.push(acc)
  }
  return out
}

/** RMS of the second difference — a robust "shake" measure that ignores smooth pans. */
export function jitter(path: number[]): number {
  if (path.length < 3) return 0
  let s = 0
  for (let i = 1; i < path.length - 1; i += 1) s += (path[i + 1]! - 2 * path[i]! + path[i - 1]!) ** 2
  return Math.sqrt(s / (path.length - 2))
}

function requiredZoom(c: Correction, w: number, h: number): number {
  // Smallest z such that the corrected, zoomed frame still covers every canvas corner.
  const cos = Math.cos(-c.da)
  const sin = Math.sin(-c.da)
  let z = 1
  for (const [qx, qy] of [
    [-w / 2, -h / 2],
    [w / 2, -h / 2],
    [w / 2, h / 2],
    [-w / 2, h / 2],
  ] as const) {
    const px = qx - c.dx
    const py = qy - c.dy
    const rx = (cos * px - sin * py) / c.scale
    const ry = (sin * px + cos * py) / c.scale
    z = Math.max(z, Math.abs(rx) / (w / 2), Math.abs(ry) / (h / 2))
  }
  return z
}

export function planStabilization(motions: FrameMotion[], width: number, height: number, options: StabilizeOptions): StabilizationPlan {
  // Failed frames contribute no motion (better than an outlier jump).
  const failed = motions.filter((m, i) => i > 0 && m.confidence === 0).length
  const X = cumulative(motions.map((m) => m.dx))
  const Y = cumulative(motions.map((m) => m.dy))
  const A = cumulative(motions.map((m) => m.da))
  const S = cumulative(motions.map((m) => m.ds))
  const sigma = Math.max(1, options.smoothFrames)
  const sX = gaussianSmooth(X, sigma)
  const sY = gaussianSmooth(Y, sigma)
  const sA = gaussianSmooth(A, sigma)
  const sS = gaussianSmooth(S, sigma)
  const useRot = options.mode !== 'position'
  const useScale = options.mode === 'position-rotation-scale'
  const strength = Math.max(0, Math.min(1, options.strength))

  const build = (factor: number): Correction[] =>
    motions.map((_, i) => ({
      dx: (sX[i]! - X[i]!) * strength * factor,
      dy: (sY[i]! - Y[i]!) * strength * factor,
      da: useRot ? (sA[i]! - A[i]!) * strength * factor : 0,
      scale: useScale ? Math.exp((sS[i]! - S[i]!) * strength * factor) : 1,
    }))

  let factor = 1
  let corrections = build(factor)
  let zoom = Math.max(...corrections.map((c) => requiredZoom(c, width, height)))
  let limited = false
  if (zoom > options.maxZoom) {
    limited = true
    let lo = 0
    let hi = 1
    for (let i = 0; i < 18; i += 1) {
      const mid = (lo + hi) / 2
      const z = Math.max(...build(mid).map((c) => requiredZoom(c, width, height)))
      if (z > options.maxZoom) hi = mid
      else lo = mid
    }
    factor = lo
    corrections = build(factor)
    zoom = Math.max(1, ...corrections.map((c) => requiredZoom(c, width, height)))
  }
  const afterX = X.map((x, i) => x + corrections[i]!.dx)
  const afterY = Y.map((y, i) => y + corrections[i]!.dy)
  return {
    corrections,
    zoom: Math.min(options.maxZoom, zoom * 1.002),
    failedRatio: motions.length > 1 ? failed / (motions.length - 1) : 0,
    jitterBefore: Math.hypot(jitter(X), jitter(Y)),
    jitterAfter: Math.hypot(jitter(afterX), jitter(afterY)),
    limited,
  }
}

/** Defaults tuned for drone footage: gentle, keeps intentional moves. */
export const STABILIZE_DEFAULTS: StabilizeOptions = {
  smoothFrames: 15,
  mode: 'position-rotation',
  strength: 0.9,
  maxZoom: 1.12,
}

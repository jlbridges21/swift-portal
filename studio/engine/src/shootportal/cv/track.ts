/**
 * Planar region tracking for property boundaries and ground-anchored graphics.
 *
 * Model: the boundary lies on (approximately) one ground plane, so its image motion
 * is a homography. Features inside the region (plus a margin) are tracked frame to
 * frame with pyramidal LK, but the homography is always estimated from REFERENCE
 * positions to CURRENT positions (not chained), which keeps drift bounded. Lost
 * features are re-seeded inside the currently projected region and mapped back to
 * the reference with H⁻¹.
 *
 * Honest limits: terrain with strong relief, tall structures crossing the region, or
 * heavy parallax break the planar assumption — confidence drops and the UI flags
 * those frames instead of pretending the overlay is attached.
 */

import { goodFeatures, preparePyramid, trackLK, type Point, type PyramidCache } from './features'
import { applyHomography, invertHomography, ransacHomography, type Homography } from './estimate'
import type { Gray } from './image'

export interface TrackFrameResult {
  /** Reference → this frame */
  H: Homography | null
  /** 0..1 */
  confidence: number
  rmse: number
  points: number
}

const IDENTITY: Homography = [1, 0, 0, 0, 1, 0, 0, 0, 1]

export function pointInPolygon(p: Point, poly: Point[]): boolean {
  let inside = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i, i += 1) {
    const a = poly[i]!
    const b = poly[j]!
    if (a.y > p.y !== b.y > p.y && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) inside = !inside
  }
  return inside
}

/** Region used for features: the polygon grown by `margin` (fraction of its size) around its centroid. */
export function grownPolygon(poly: Point[], margin: number): Point[] {
  const cx = poly.reduce((s, p) => s + p.x, 0) / poly.length
  const cy = poly.reduce((s, p) => s + p.y, 0) / poly.length
  return poly.map((p) => ({ x: cx + (p.x - cx) * (1 + margin), y: cy + (p.y - cy) * (1 + margin) }))
}

export class PlanarTracker {
  private prev: PyramidCache
  private ref: Point[] = []
  private cur: Point[] = []
  private H: Homography = IDENTITY
  private readonly region: Point[]

  constructor(reference: Gray, polygon: Point[], margin = 0.35) {
    this.region = grownPolygon(polygon, margin)
    this.prev = preparePyramid(reference, 3)
    const pts = this.seed(reference, this.region)
    this.ref = pts
    this.cur = pts.map((p) => ({ ...p }))
  }

  private seed(img: Gray, region: Point[]): Point[] {
    return goodFeatures(img, {
      maxCorners: 250,
      minDistance: Math.max(5, img.w / 70),
      qualityLevel: 0.008,
      mask: (x, y) => pointInPolygon({ x, y }, region),
    })
  }

  get featureCount(): number {
    return this.cur.length
  }

  step(next: Gray): TrackFrameResult {
    const nextPyr = preparePyramid(next, 3)
    let result: TrackFrameResult = { H: null, confidence: 0, rmse: Infinity, points: this.cur.length }
    if (this.cur.length >= 8) {
      const flow = trackLK(this.prev, nextPyr, this.cur)
      const refKept: Point[] = []
      const curKept: Point[] = []
      flow.status.forEach((ok, i) => {
        if (ok) {
          refKept.push(this.ref[i]!)
          curKept.push(flow.points[i]!)
        }
      })
      const fit = refKept.length >= 8 ? ransacHomography(refKept, curKept, { threshold: 2, iterations: 160, seed: refKept.length }) : null
      if (fit) {
        this.H = fit.model
        this.ref = refKept.filter((_, i) => fit.inliers[i])
        this.cur = curKept.filter((_, i) => fit.inliers[i])
        const confidence = Math.max(0, Math.min(1, fit.inlierRatio * (1 - Math.min(1, fit.rmse / 3))))
        result = { H: fit.model, confidence, rmse: fit.rmse, points: this.cur.length }
      } else {
        this.ref = refKept
        this.cur = curKept
      }
    }
    // Re-seed inside the projected region when features run low.
    if (this.cur.length < 60) {
      const projected = this.region.map((p) => applyHomography(this.H, p))
      const fresh = this.seed(next, projected)
      const inv = invertHomography(this.H)
      if (inv) {
        for (const p of fresh) {
          if (this.cur.some((c) => (c.x - p.x) ** 2 + (c.y - p.y) ** 2 < 16)) continue
          this.cur.push(p)
          this.ref.push(applyHomography(inv, p))
        }
      }
    }
    this.prev = nextPyr
    return result
  }

  project(poly: Point[]): Point[] {
    return poly.map((p) => applyHomography(this.H, p))
  }
}

/**
 * Track a polygon through a frame sequence, forward and backward from the reference
 * frame. Returns one entry per frame (null polygon where tracking failed).
 */
export function trackSequence(
  frames: Gray[],
  referenceIndex: number,
  polygon: Point[],
  onProgress?: (done: number, total: number) => void,
): Array<{ polygon: Point[] | null; confidence: number }> {
  const out: Array<{ polygon: Point[] | null; confidence: number }> = frames.map(() => ({ polygon: null, confidence: 0 }))
  out[referenceIndex] = { polygon: polygon.map((p) => ({ ...p })), confidence: 1 }
  let done = 1
  for (const direction of [1, -1]) {
    const tracker = new PlanarTracker(frames[referenceIndex]!, polygon)
    let lostRun = 0
    for (let i = referenceIndex + direction; i >= 0 && i < frames.length; i += direction) {
      const r = tracker.step(frames[i]!)
      if (r.H && r.confidence > 0.15) {
        out[i] = { polygon: tracker.project(polygon), confidence: r.confidence }
        lostRun = 0
      } else {
        lostRun += 1
        out[i] = { polygon: null, confidence: 0 }
        if (lostRun > 8) break // tracking is gone; leave the rest for manual correction
      }
      done += 1
      onProgress?.(done, frames.length)
    }
  }
  return out
}

/**
 * Shi–Tomasi "good features to track" + pyramidal Lucas–Kanade optical flow
 * (Bouguet's formulation). Pure TypeScript; fast enough for ~300 points on
 * 480×270 analysis frames in a Web Worker.
 */

import { buildPyramid, gradients, sample, type Gray } from './image'

export interface Point {
  x: number
  y: number
}

/**
 * Corners with the largest minimum eigenvalue of the 2×2 structure tensor,
 * spread over the frame with a minimum distance (grid-based suppression).
 * `mask(x, y)` can restrict detection (e.g. to a tracked region).
 */
export function goodFeatures(
  img: Gray,
  options: { maxCorners: number; minDistance: number; qualityLevel?: number; border?: number; mask?: (x: number, y: number) => boolean },
): Point[] {
  const { w, h } = img
  const { gx, gy } = gradients(img)
  const border = options.border ?? 8
  const response = new Float32Array(w * h)
  let maxR = 0
  const r = 2
  for (let y = border; y < h - border; y += 1) {
    for (let x = border; x < w - border; x += 1) {
      if (options.mask && !options.mask(x, y)) continue
      let sxx = 0
      let syy = 0
      let sxy = 0
      for (let dy = -r; dy <= r; dy += 1) {
        for (let dx = -r; dx <= r; dx += 1) {
          const i = (y + dy) * w + (x + dx)
          const a = gx[i]!
          const b = gy[i]!
          sxx += a * a
          syy += b * b
          sxy += a * b
        }
      }
      const tr = sxx + syy
      const det = sxx * syy - sxy * sxy
      const minEig = tr / 2 - Math.sqrt(Math.max(0, (tr * tr) / 4 - det))
      response[y * w + x] = minEig
      if (minEig > maxR) maxR = minEig
    }
  }
  if (maxR <= 0) return []
  const threshold = maxR * (options.qualityLevel ?? 0.01)
  const candidates: Array<{ x: number; y: number; r: number }> = []
  for (let y = border; y < h - border; y += 1) {
    for (let x = border; x < w - border; x += 1) {
      const v = response[y * w + x]!
      if (v < threshold) continue
      // 3×3 local maximum
      let isMax = true
      for (let dy = -1; dy <= 1 && isMax; dy += 1) for (let dx = -1; dx <= 1; dx += 1) {
        if ((dx || dy) && response[(y + dy) * w + (x + dx)]! > v) {
          isMax = false
          break
        }
      }
      if (isMax) candidates.push({ x, y, r: v })
    }
  }
  candidates.sort((a, b) => b.r - a.r)
  const cell = Math.max(1, options.minDistance)
  const gw = Math.ceil(w / cell)
  const grid = new Map<number, Point[]>()
  const out: Point[] = []
  const minD2 = options.minDistance * options.minDistance
  for (const c of candidates) {
    if (out.length >= options.maxCorners) break
    const gxCell = Math.floor(c.x / cell)
    const gyCell = Math.floor(c.y / cell)
    let ok = true
    for (let yy = gyCell - 1; yy <= gyCell + 1 && ok; yy += 1) {
      for (let xx = gxCell - 1; xx <= gxCell + 1; xx += 1) {
        for (const p of grid.get(yy * gw + xx) ?? []) {
          if ((p.x - c.x) ** 2 + (p.y - c.y) ** 2 < minD2) {
            ok = false
            break
          }
        }
        if (!ok) break
      }
    }
    if (!ok) continue
    const key = gyCell * gw + gxCell
    const list = grid.get(key) ?? []
    list.push({ x: c.x, y: c.y })
    grid.set(key, list)
    out.push({ x: c.x, y: c.y })
  }
  return out
}

export interface FlowResult {
  points: Point[]
  status: boolean[]
  error: number[]
}

export interface PyramidCache {
  levels: Gray[]
  grads: Array<{ gx: Float32Array; gy: Float32Array }>
}

export function preparePyramid(img: Gray, levels = 3): PyramidCache {
  const pyr = buildPyramid(img, levels)
  return { levels: pyr, grads: pyr.map((p) => gradients(p)) }
}

/**
 * Track `points` from `prev` into `next`. Window half-size `win` (pixels at each
 * level), up to `iterations` Gauss–Newton steps per level.
 */
export function trackLK(prev: PyramidCache, next: PyramidCache, points: Point[], options: { win?: number; iterations?: number } = {}): FlowResult {
  const win = options.win ?? 7
  const iterations = options.iterations ?? 12
  const levels = Math.min(prev.levels.length, next.levels.length)
  const out: Point[] = []
  const status: boolean[] = []
  const error: number[] = []
  for (const p of points) {
    let gx = 0
    let gy = 0
    let ok = true
    let residual = 0
    for (let L = levels - 1; L >= 0; L -= 1) {
      const scale = 1 / (1 << L)
      const I = prev.levels[L]!
      const J = next.levels[L]!
      const { gx: Ix, gy: Iy } = prev.grads[L]!
      const px = p.x * scale
      const py = p.y * scale
      // Spatial gradient matrix over the window (on the previous image).
      let gxx = 0
      let gyy = 0
      let gxy = 0
      const n = (2 * win + 1) ** 2
      const ixs = new Float32Array(n)
      const iys = new Float32Array(n)
      const ivs = new Float32Array(n)
      let k = 0
      for (let dy = -win; dy <= win; dy += 1) {
        for (let dx = -win; dx <= win; dx += 1) {
          const sx = px + dx
          const sy = py + dy
          const xi = Math.round(sx)
          const yi = Math.round(sy)
          const inside = xi > 0 && yi > 0 && xi < I.w - 1 && yi < I.h - 1
          const ax = inside ? Ix[yi * I.w + xi]! : 0
          const ay = inside ? Iy[yi * I.w + xi]! : 0
          ixs[k] = ax
          iys[k] = ay
          ivs[k] = sample(I, sx, sy)
          gxx += ax * ax
          gyy += ay * ay
          gxy += ax * ay
          k += 1
        }
      }
      const det = gxx * gyy - gxy * gxy
      if (det < 1e-3) {
        ok = false
        break
      }
      let vx = 0
      let vy = 0
      for (let it = 0; it < iterations; it += 1) {
        let bx = 0
        let by = 0
        let err = 0
        k = 0
        for (let dy = -win; dy <= win; dy += 1) {
          for (let dx = -win; dx <= win; dx += 1) {
            const diff = ivs[k]! - sample(J, px + dx + gx + vx, py + dy + gy + vy)
            bx += diff * ixs[k]!
            by += diff * iys[k]!
            err += Math.abs(diff)
            k += 1
          }
        }
        const ux = (gyy * bx - gxy * by) / det
        const uy = (gxx * by - gxy * bx) / det
        vx += ux
        vy += uy
        residual = err / n
        if (ux * ux + uy * uy < 0.0009) break
      }
      gx = (gx + vx) * (L > 0 ? 2 : 1)
      gy = (gy + vy) * (L > 0 ? 2 : 1)
    }
    const nx = p.x + gx
    const ny = p.y + gy
    const inside = nx >= 1 && ny >= 1 && nx < next.levels[0]!.w - 1 && ny < next.levels[0]!.h - 1
    out.push({ x: nx, y: ny })
    status.push(ok && inside && residual < 30)
    error.push(residual)
  }
  return { points: out, status, error }
}

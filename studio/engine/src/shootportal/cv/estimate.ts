/**
 * Robust geometric model estimation for stabilization and tracking:
 *  - 2D similarity (rotation + uniform scale + translation), least squares + RANSAC
 *  - planar homography (normalized DLT via 8×8 linear solve) + RANSAC
 * Deterministic RANSAC (seeded) so results are reproducible.
 */

import type { Point } from './features'

export interface Similarity {
  /** p' = s·R(θ)·p + t */
  a: number // s·cosθ
  b: number // s·sinθ
  tx: number
  ty: number
}

export type Homography = [number, number, number, number, number, number, number, number, number]

export function applySimilarity(m: Similarity, p: Point): Point {
  return { x: m.a * p.x - m.b * p.y + m.tx, y: m.b * p.x + m.a * p.y + m.ty }
}

/** Least-squares similarity (Umeyama in 2D, closed form). */
export function fitSimilarity(src: Point[], dst: Point[]): Similarity | null {
  const n = src.length
  if (n < 2) return null
  let mx = 0
  let my = 0
  let nx = 0
  let ny = 0
  for (let i = 0; i < n; i += 1) {
    mx += src[i]!.x
    my += src[i]!.y
    nx += dst[i]!.x
    ny += dst[i]!.y
  }
  mx /= n
  my /= n
  nx /= n
  ny /= n
  let sxx = 0
  let sxy = 0
  let var0 = 0
  for (let i = 0; i < n; i += 1) {
    const ax = src[i]!.x - mx
    const ay = src[i]!.y - my
    const bx = dst[i]!.x - nx
    const by = dst[i]!.y - ny
    sxx += ax * bx + ay * by
    sxy += ax * by - ay * bx
    var0 += ax * ax + ay * ay
  }
  if (var0 < 1e-9) return null
  const a = sxx / var0
  const b = sxy / var0
  return { a, b, tx: nx - (a * mx - b * my), ty: ny - (b * mx + a * my) }
}

function rng(seed: number): () => number {
  let s = seed >>> 0 || 1
  return () => {
    s ^= s << 13
    s ^= s >>> 17
    s ^= s << 5
    return (s >>> 0) / 4294967296
  }
}

export function ransacSimilarity(src: Point[], dst: Point[], options: { threshold?: number; iterations?: number; seed?: number } = {}): { model: Similarity; inliers: boolean[]; inlierRatio: number } | null {
  const n = src.length
  if (n < 3) return null
  const thr2 = (options.threshold ?? 1.5) ** 2
  const rand = rng(options.seed ?? 12345)
  let best: { model: Similarity; count: number } | null = null
  const iters = options.iterations ?? 120
  for (let it = 0; it < iters; it += 1) {
    const i = Math.floor(rand() * n)
    let j = Math.floor(rand() * n)
    if (j === i) j = (j + 1) % n
    const m = fitSimilarity([src[i]!, src[j]!], [dst[i]!, dst[j]!])
    if (!m) continue
    let count = 0
    for (let k = 0; k < n; k += 1) {
      const p = applySimilarity(m, src[k]!)
      if ((p.x - dst[k]!.x) ** 2 + (p.y - dst[k]!.y) ** 2 < thr2) count += 1
    }
    if (!best || count > best.count) best = { model: m, count }
  }
  if (!best) return null
  const inliers = src.map((s, k) => {
    const p = applySimilarity(best!.model, s)
    return (p.x - dst[k]!.x) ** 2 + (p.y - dst[k]!.y) ** 2 < thr2
  })
  const refined = fitSimilarity(src.filter((_, k) => inliers[k]), dst.filter((_, k) => inliers[k])) ?? best.model
  return { model: refined, inliers, inlierRatio: inliers.filter(Boolean).length / n }
}

/* ───────────────────────────── Homography ───────────────────────────── */

export function applyHomography(h: Homography, p: Point): Point {
  const w = h[6] * p.x + h[7] * p.y + h[8]
  return { x: (h[0] * p.x + h[1] * p.y + h[2]) / w, y: (h[3] * p.x + h[4] * p.y + h[5]) / w }
}

export function multiplyHomography(a: Homography, b: Homography): Homography {
  const r = new Array(9).fill(0) as Homography
  for (let i = 0; i < 3; i += 1) for (let j = 0; j < 3; j += 1) {
    r[i * 3 + j] = a[i * 3]! * b[j]! + a[i * 3 + 1]! * b[3 + j]! + a[i * 3 + 2]! * b[6 + j]!
  }
  const s = r[8] || 1
  return r.map((v) => v / s) as Homography
}

export function invertHomography(h: Homography): Homography | null {
  const [a, b, c, d, e, f, g, i, j] = h
  const A = e * j - f * i
  const B = -(d * j - f * g)
  const C = d * i - e * g
  const det = a * A + b * B + c * C
  if (Math.abs(det) < 1e-12) return null
  const inv: Homography = [
    A / det, -(b * j - c * i) / det, (b * f - c * e) / det,
    B / det, (a * j - c * g) / det, -(a * f - c * d) / det,
    C / det, -(a * i - b * g) / det, (a * e - b * d) / det,
  ]
  const s = inv[8] || 1
  return inv.map((v) => v / s) as Homography
}

/** Solve an n×n linear system (Gaussian elimination with partial pivoting). */
function solve(A: number[][], b: number[]): number[] | null {
  const n = b.length
  const M = A.map((row, i) => [...row, b[i]!])
  for (let col = 0; col < n; col += 1) {
    let piv = col
    for (let r = col + 1; r < n; r += 1) if (Math.abs(M[r]![col]!) > Math.abs(M[piv]![col]!)) piv = r
    if (Math.abs(M[piv]![col]!) < 1e-12) return null
    ;[M[col], M[piv]] = [M[piv]!, M[col]!]
    for (let r = 0; r < n; r += 1) {
      if (r === col) continue
      const f = M[r]![col]! / M[col]![col]!
      for (let k = col; k <= n; k += 1) M[r]![k]! -= f * M[col]![k]!
    }
  }
  return M.map((row, i) => row[n]! / row[i]!)
}

function normalization(points: Point[]): { T: Homography; pts: Point[] } {
  let mx = 0
  let my = 0
  for (const p of points) {
    mx += p.x
    my += p.y
  }
  mx /= points.length
  my /= points.length
  let d = 0
  for (const p of points) d += Math.hypot(p.x - mx, p.y - my)
  d /= points.length
  const s = d > 0 ? Math.SQRT2 / d : 1
  return { T: [s, 0, -s * mx, 0, s, -s * my, 0, 0, 1], pts: points.map((p) => ({ x: (p.x - mx) * s, y: (p.y - my) * s })) }
}

/** Least-squares homography (h33 = 1) on Hartley-normalized points. */
export function fitHomography(src: Point[], dst: Point[]): Homography | null {
  if (src.length < 4) return null
  const ns = normalization(src)
  const nd = normalization(dst)
  const AtA = Array.from({ length: 8 }, () => new Array(8).fill(0))
  const Atb = new Array(8).fill(0)
  for (let i = 0; i < src.length; i += 1) {
    const { x, y } = ns.pts[i]!
    const { x: u, y: v } = nd.pts[i]!
    const rows: Array<[number[], number]> = [
      [[x, y, 1, 0, 0, 0, -u * x, -u * y], u],
      [[0, 0, 0, x, y, 1, -v * x, -v * y], v],
    ]
    for (const [row, rhs] of rows) {
      for (let r = 0; r < 8; r += 1) {
        Atb[r] += row[r]! * rhs
        for (let c = 0; c < 8; c += 1) AtA[r]![c] += row[r]! * row[c]!
      }
    }
  }
  const h = solve(AtA, Atb)
  if (!h) return null
  const Hn: Homography = [h[0]!, h[1]!, h[2]!, h[3]!, h[4]!, h[5]!, h[6]!, h[7]!, 1]
  const TdInv = invertHomography(nd.T)
  if (!TdInv) return null
  return multiplyHomography(multiplyHomography(TdInv, Hn), ns.T)
}

export function ransacHomography(
  src: Point[],
  dst: Point[],
  options: { threshold?: number; iterations?: number; seed?: number } = {},
): { model: Homography; inliers: boolean[]; inlierRatio: number; rmse: number } | null {
  const n = src.length
  if (n < 6) return null
  const thr2 = (options.threshold ?? 2) ** 2
  const rand = rng(options.seed ?? 777)
  let best: { model: Homography; count: number } | null = null
  for (let it = 0; it < (options.iterations ?? 200); it += 1) {
    const idx = new Set<number>()
    while (idx.size < 4) idx.add(Math.floor(rand() * n))
    const ids = [...idx]
    const m = fitHomography(ids.map((i) => src[i]!), ids.map((i) => dst[i]!))
    if (!m) continue
    let count = 0
    for (let k = 0; k < n; k += 1) {
      const p = applyHomography(m, src[k]!)
      if ((p.x - dst[k]!.x) ** 2 + (p.y - dst[k]!.y) ** 2 < thr2) count += 1
    }
    if (!best || count > best.count) best = { model: m, count }
  }
  if (!best || best.count < 4) return null
  const inliers = src.map((s, k) => {
    const p = applyHomography(best!.model, s)
    return (p.x - dst[k]!.x) ** 2 + (p.y - dst[k]!.y) ** 2 < thr2
  })
  const model = fitHomography(src.filter((_, k) => inliers[k]), dst.filter((_, k) => inliers[k])) ?? best.model
  let se = 0
  let cnt = 0
  src.forEach((s, k) => {
    if (!inliers[k]) return
    const p = applyHomography(model, s)
    se += (p.x - dst[k]!.x) ** 2 + (p.y - dst[k]!.y) ** 2
    cnt += 1
  })
  return { model, inliers, inlierRatio: cnt / n, rmse: cnt ? Math.sqrt(se / cnt) : Infinity }
}

/* ───────────────────────────── Smoothing ───────────────────────────── */

/**
 * Gaussian smoothing. sigma in samples. Edges use point reflection (2·v₀ − v₋ₖ), which
 * preserves linear trends — a steady pan stays a steady pan up to the clip's ends.
 */
export function gaussianSmooth(values: number[], sigma: number): number[] {
  if (sigma <= 0.01 || values.length < 3) return [...values]
  const radius = Math.ceil(sigma * 3)
  const kernel: number[] = []
  let sum = 0
  for (let i = -radius; i <= radius; i += 1) {
    const w = Math.exp(-(i * i) / (2 * sigma * sigma))
    kernel.push(w)
    sum += w
  }
  const n = values.length
  const at = (j: number): number => {
    if (j < 0) {
      const m = Math.min(n - 1, -j)
      return 2 * values[0]! - values[m]!
    }
    if (j >= n) {
      const m = Math.max(0, 2 * (n - 1) - j)
      return 2 * values[n - 1]! - values[m]!
    }
    return values[j]!
  }
  return values.map((_, idx) => {
    let acc = 0
    for (let k = -radius; k <= radius; k += 1) acc += at(idx + k) * kernel[k + radius]!
    return acc / sum
  })
}

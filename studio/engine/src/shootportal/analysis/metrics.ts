/**
 * Per-frame image metrics for footage analysis. Pure functions over small RGBA
 * frames (typically 160×90) so they run fast on the main thread or in a worker and
 * can be unit tested with synthetic images. No models, no network.
 */

export interface FrameMetrics {
  /** Mean luma 0..1 */
  brightness: number
  /** Fraction of pixels with luma > 0.97 (blown highlights) */
  overexposed: number
  /** Fraction of pixels with luma < 0.03 (crushed shadows) */
  underexposed: number
  /** Variance of the Laplacian of luma (focus / detail measure, scale-dependent) */
  sharpness: number
  /** Hasler–Süsstrunk colorfulness, ~0..1 */
  colorfulness: number
  /** Fraction of the top third that looks like sky (bright, low-saturation or blue) */
  skyTop: number
  /** Fraction of vegetation-green pixels */
  green: number
  /** Fraction of warm, mid-bright pixels typical of artificial interior light */
  warmLight: number
  /** Fraction of the lower two thirds that looks like bare earth / clay / sand (construction, lots) */
  soil: number
  /** Fraction of the top third that is very bright and smooth (sky of any color, incl. sunsets) */
  brightSmoothTop: number
  /** Fraction of strong-gradient pixels (structure / texture) */
  edgeDensity: number
  /** Sharpness ratio center vs. border (>1.5 suggests shallow depth of field / detail shot) */
  centerFocusRatio: number
  /** 48-bin luma+hue histogram for scene cuts and duplicate detection (sums to 1) */
  histogram: Float32Array
  /** 64-bit perceptual difference hash */
  dhash: bigint
}

export function toLuma(rgba: Uint8ClampedArray | Uint8Array, width: number, height: number): Float32Array {
  const out = new Float32Array(width * height)
  for (let i = 0, p = 0; i < out.length; i += 1, p += 4) {
    out[i] = (0.2126 * rgba[p]! + 0.7152 * rgba[p + 1]! + 0.0722 * rgba[p + 2]!) / 255
  }
  return out
}

function laplacianVariance(luma: Float32Array, width: number, height: number, x0: number, y0: number, x1: number, y1: number): number {
  let sum = 0
  let sumSq = 0
  let n = 0
  for (let y = Math.max(1, y0); y < Math.min(height - 1, y1); y += 1) {
    for (let x = Math.max(1, x0); x < Math.min(width - 1, x1); x += 1) {
      const i = y * width + x
      const v = 4 * luma[i]! - luma[i - 1]! - luma[i + 1]! - luma[i - width]! - luma[i + width]!
      sum += v
      sumSq += v * v
      n += 1
    }
  }
  if (n === 0) return 0
  const mean = sum / n
  return sumSq / n - mean * mean
}

function rgbToHsv(r: number, g: number, b: number): [number, number, number] {
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const d = max - min
  let h = 0
  if (d > 1e-6) {
    if (max === r) h = ((g - b) / d) % 6
    else if (max === g) h = (b - r) / d + 2
    else h = (r - g) / d + 4
    h *= 60
    if (h < 0) h += 360
  }
  return [h, max === 0 ? 0 : d / max, max]
}

export function computeFrameMetrics(rgba: Uint8ClampedArray | Uint8Array, width: number, height: number): FrameMetrics {
  const luma = toLuma(rgba, width, height)
  const total = width * height
  let sum = 0
  let over = 0
  let under = 0
  let green = 0
  let warm = 0
  let skyTop = 0
  let edges = 0
  let soil = 0
  let smoothTop = 0
  // Colorfulness accumulators
  let rgSum = 0
  let rgSq = 0
  let ybSum = 0
  let ybSq = 0
  const histogram = new Float32Array(48)
  const topRows = Math.max(1, Math.floor(height / 3))

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const i = y * width + x
      const p = i * 4
      const r = rgba[p]! / 255
      const g = rgba[p + 1]! / 255
      const b = rgba[p + 2]! / 255
      const l = luma[i]!
      sum += l
      if (l > 0.97) over += 1
      if (l < 0.03) under += 1
      const [h, s, v] = rgbToHsv(r, g, b)
      if (h >= 70 && h <= 170 && s > 0.25 && v > 0.15) green += 1
      if (h >= 15 && h <= 50 && s > 0.2 && s < 0.75 && v > 0.35 && v < 0.95) warm += 1
      // Saturated enough to exclude beige walls and white trim; sand and pale gravel are missed.
      if (y >= topRows && h >= 8 && h <= 45 && s >= 0.42 && s < 0.9 && v > 0.22 && v < 0.88) soil += 1
      if (y < topRows && v > 0.88 && s < 0.6 && x > 0 && y > 0) {
        const gx = l - luma[i - 1]!
        const gy = l - luma[i - width]!
        if (gx * gx + gy * gy < 0.0009) smoothTop += 1
      }
      if (y < topRows) {
        const blueSky = h >= 185 && h <= 250 && s > 0.12 && v > 0.45
        const overcast = s < 0.12 && v > 0.7
        if (blueSky || overcast) skyTop += 1
      }
      const rg = r - g
      const yb = 0.5 * (r + g) - b
      rgSum += rg
      rgSq += rg * rg
      ybSum += yb
      ybSq += yb * yb
      // Histogram: 16 luma bins + 32 hue bins weighted by saturation
      histogram[Math.min(15, Math.floor(l * 16))]! += 1
      histogram[16 + Math.min(31, Math.floor(h / 11.25))]! += s
      if (x > 0 && y > 0) {
        const gx = l - luma[i - 1]!
        const gy = l - luma[i - width]!
        if (gx * gx + gy * gy > 0.01) edges += 1
      }
    }
  }
  let histTotal = 0
  for (const v of histogram) histTotal += v
  if (histTotal > 0) for (let k = 0; k < histogram.length; k += 1) histogram[k]! /= histTotal

  const rgMean = rgSum / total
  const ybMean = ybSum / total
  const rgStd = Math.sqrt(Math.max(0, rgSq / total - rgMean * rgMean))
  const ybStd = Math.sqrt(Math.max(0, ybSq / total - ybMean * ybMean))
  const colorfulness = Math.min(1, Math.sqrt(rgStd ** 2 + ybStd ** 2) + 0.3 * Math.sqrt(rgMean ** 2 + ybMean ** 2))

  const sharpness = laplacianVariance(luma, width, height, 0, 0, width, height)
  const cx0 = Math.floor(width * 0.3)
  const cx1 = Math.ceil(width * 0.7)
  const cy0 = Math.floor(height * 0.3)
  const cy1 = Math.ceil(height * 0.7)
  const center = laplacianVariance(luma, width, height, cx0, cy0, cx1, cy1)
  const borderTop = laplacianVariance(luma, width, height, 0, 0, width, cy0)
  const borderBottom = laplacianVariance(luma, width, height, 0, cy1, width, height)
  const border = (borderTop + borderBottom) / 2

  return {
    brightness: sum / total,
    overexposed: over / total,
    underexposed: under / total,
    sharpness,
    colorfulness,
    skyTop: skyTop / (topRows * width),
    green: green / total,
    warmLight: warm / total,
    soil: soil / Math.max(1, total - topRows * width),
    brightSmoothTop: smoothTop / (topRows * width),
    edgeDensity: edges / total,
    centerFocusRatio: border > 1e-6 ? center / border : 1,
    histogram,
    dhash: differenceHash(luma, width, height),
  }
}

/** 64-bit difference hash (9×8 luma grid). */
export function differenceHash(luma: Float32Array, width: number, height: number): bigint {
  const cols = 9
  const rows = 8
  const cells = new Float32Array(cols * rows)
  for (let ry = 0; ry < rows; ry += 1) {
    for (let rx = 0; rx < cols; rx += 1) {
      const x0 = Math.floor((rx * width) / cols)
      const x1 = Math.max(x0 + 1, Math.floor(((rx + 1) * width) / cols))
      const y0 = Math.floor((ry * height) / rows)
      const y1 = Math.max(y0 + 1, Math.floor(((ry + 1) * height) / rows))
      let s = 0
      let n = 0
      for (let y = y0; y < y1; y += 1) for (let x = x0; x < x1; x += 1) {
        s += luma[y * width + x]!
        n += 1
      }
      cells[ry * cols + rx] = n ? s / n : 0
    }
  }
  let hash = 0n
  for (let ry = 0; ry < rows; ry += 1) {
    for (let rx = 0; rx < cols - 1; rx += 1) {
      hash = (hash << 1n) | (cells[ry * cols + rx]! > cells[ry * cols + rx + 1]! ? 1n : 0n)
    }
  }
  return hash
}

export function hammingDistance(a: bigint, b: bigint): number {
  let x = a ^ b
  let count = 0
  while (x) {
    x &= x - 1n
    count += 1
  }
  return count
}

/** Chi-squared histogram distance (0 = identical). */
export function histogramDistance(a: Float32Array, b: Float32Array): number {
  let d = 0
  for (let i = 0; i < a.length; i += 1) {
    const s = a[i]! + b[i]!
    if (s > 0) d += ((a[i]! - b[i]!) ** 2) / s
  }
  return d / 2
}

/**
 * Global translation between two luma frames by exhaustive block matching on a
 * small search window (frames are tiny, so this is cheap). Returns pixel shift
 * (dx, dy) that best maps `prev` onto `next`, plus the residual mean abs diff.
 */
export function estimateShift(
  prev: Float32Array,
  next: Float32Array,
  width: number,
  height: number,
  radius = 6,
): { dx: number; dy: number; residual: number; diff: number } {
  let best = { dx: 0, dy: 0, err: Infinity }
  let zeroErr = 0
  const margin = radius
  for (let dy = -radius; dy <= radius; dy += 1) {
    for (let dx = -radius; dx <= radius; dx += 1) {
      let err = 0
      let n = 0
      for (let y = margin; y < height - margin; y += 2) {
        for (let x = margin; x < width - margin; x += 2) {
          const a = prev[y * width + x]!
          const b = next[(y + dy) * width + (x + dx)]!
          err += Math.abs(a - b)
          n += 1
        }
      }
      err /= Math.max(1, n)
      if (dx === 0 && dy === 0) zeroErr = err
      if (err < best.err) best = { dx, dy, err }
    }
  }
  return { dx: best.dx, dy: best.dy, residual: best.err, diff: zeroErr }
}

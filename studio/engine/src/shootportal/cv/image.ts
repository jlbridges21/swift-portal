/**
 * Minimal grayscale image toolkit for Studio's computer vision (stabilization,
 * motion tracking, horizon detection). Float32 luma, row-major.
 */

export interface Gray {
  w: number
  h: number
  data: Float32Array
}

export function grayFromRgba(rgba: Uint8ClampedArray | Uint8Array, w: number, h: number): Gray {
  const data = new Float32Array(w * h)
  for (let i = 0, p = 0; i < data.length; i += 1, p += 4) {
    data[i] = 0.299 * rgba[p]! + 0.587 * rgba[p + 1]! + 0.114 * rgba[p + 2]!
  }
  return { w, h, data }
}

/** 2× downsample with a [1 4 6 4 1]/16 separable blur (Gaussian pyramid level). */
export function pyrDown(img: Gray): Gray {
  const { w, h, data } = img
  const tmp = new Float32Array(w * h)
  const k = [1, 4, 6, 4, 1]
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      let s = 0
      for (let i = -2; i <= 2; i += 1) {
        const xx = Math.min(w - 1, Math.max(0, x + i))
        s += data[y * w + xx]! * k[i + 2]!
      }
      tmp[y * w + x] = s / 16
    }
  }
  const nw = Math.max(1, w >> 1)
  const nh = Math.max(1, h >> 1)
  const out = new Float32Array(nw * nh)
  for (let y = 0; y < nh; y += 1) {
    for (let x = 0; x < nw; x += 1) {
      let s = 0
      const sx = x * 2
      for (let i = -2; i <= 2; i += 1) {
        const yy = Math.min(h - 1, Math.max(0, y * 2 + i))
        s += tmp[yy * w + sx]! * k[i + 2]!
      }
      out[y * nw + x] = s / 16
    }
  }
  return { w: nw, h: nh, data: out }
}

export function buildPyramid(img: Gray, levels: number): Gray[] {
  const out = [img]
  for (let i = 1; i < levels; i += 1) {
    const prev = out[i - 1]!
    if (prev.w < 24 || prev.h < 24) break
    out.push(pyrDown(prev))
  }
  return out
}

/** Bilinear sample with edge clamping. */
export function sample(img: Gray, x: number, y: number): number {
  const { w, h, data } = img
  const cx = Math.min(w - 1.001, Math.max(0, x))
  const cy = Math.min(h - 1.001, Math.max(0, y))
  const x0 = Math.floor(cx)
  const y0 = Math.floor(cy)
  const fx = cx - x0
  const fy = cy - y0
  const i = y0 * w + x0
  const a = data[i]!
  const b = data[i + 1]!
  const c = data[i + w]!
  const d = data[i + w + 1]!
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy
}

/** Central-difference (Scharr-weighted) gradients. */
export function gradients(img: Gray): { gx: Float32Array; gy: Float32Array } {
  const { w, h, data } = img
  const gx = new Float32Array(w * h)
  const gy = new Float32Array(w * h)
  for (let y = 1; y < h - 1; y += 1) {
    for (let x = 1; x < w - 1; x += 1) {
      const i = y * w + x
      gx[i] =
        (3 * (data[i - w + 1]! - data[i - w - 1]!) + 10 * (data[i + 1]! - data[i - 1]!) + 3 * (data[i + w + 1]! - data[i + w - 1]!)) / 32
      gy[i] =
        (3 * (data[i + w - 1]! - data[i - w - 1]!) + 10 * (data[i + w]! - data[i - w]!) + 3 * (data[i + w + 1]! - data[i - w + 1]!)) / 32
    }
  }
  return { gx, gy }
}

/** Warp an image by an inverse affine map (dst → src): src = A·dst + t. Test helper and preview. */
export function warpAffine(img: Gray, a: [number, number, number, number, number, number], outW = img.w, outH = img.h): Gray {
  const out = new Float32Array(outW * outH)
  for (let y = 0; y < outH; y += 1) {
    for (let x = 0; x < outW; x += 1) {
      const sx = a[0] * x + a[1] * y + a[2]
      const sy = a[3] * x + a[4] * y + a[5]
      out[y * outW + x] = sample(img, sx, sy)
    }
  }
  return { w: outW, h: outH, data: out }
}

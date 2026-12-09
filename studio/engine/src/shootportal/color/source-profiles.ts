/**
 * Camera source profiles → Rec.709 display, generated mathematically (no third-party
 * LUT files are shipped).
 *
 * DJI D-Log + D-Gamut: transfer function and D-Gamut→Rec.709 (linear) matrix from
 * DJI's own white paper "D-Log and D-Gamut" (dl.djicdn.com/downloads/zenmuse+x7/
 * 20171010/D-Log_D-Gamut_Whitepaper.pdf, 2017), the same constants used by the
 * colour-science library. Scene-linear values are mapped to display with a
 * filmic shoulder (so highlights roll off instead of clipping) and encoded with
 * the BT.709 OETF.
 *
 * DJI D-Log M: DJI has NOT published its math. Studio does not guess; users import
 * DJI's official D-Log M → Rec.709 .cube once (Studio links to dji.com/lut) and it
 * is applied like any LUT.
 *
 * DJI HLG: Chromium already converts HLG (BT.2100 / BT.2020, ARIB STD-B67) video to
 * SDR when it decodes frames, so applying an HLG transform again would double-convert.
 * The HLG profile therefore only adds a gentle contrast/saturation restore.
 */

export type SourceProfileId = 'standard' | 'dji-dlog' | 'dji-dlog-m' | 'dji-hlg'

export interface SourceProfileInfo {
  id: SourceProfileId
  name: string
  description: string
}

export const SOURCE_PROFILES: SourceProfileInfo[] = [
  { id: 'standard', name: 'Standard / Normal', description: 'Footage recorded in the normal color profile. No conversion.' },
  { id: 'dji-dlog', name: 'DJI D-Log', description: 'Converts D-Log / D-Gamut to Rec.709 using DJI’s published curve.' },
  { id: 'dji-dlog-m', name: 'DJI D-Log M', description: 'Uses DJI’s official D-Log M LUT that you import once (DJI does not publish the math).' },
  { id: 'dji-hlg', name: 'DJI HLG', description: 'Your browser already maps HLG to SDR; Studio restores contrast and color.' },
]

/** DJI D-Log: normalized code value (0..1 of full 10-bit scale) → scene-linear reflectance. */
export function dlogToLinear(x: number): number {
  return x <= 0.14 ? (x - 0.0929) / 6.025 : (10 ** (3.89616 * x - 2.27752) - 0.0108) / 0.9892
}

/** Inverse (linear → D-Log code value), used by tests. */
export function linearToDlog(l: number): number {
  return l <= 0.0078 ? 6.025 * l + 0.0929 : Math.log10(l * 0.9892 + 0.0108) * 0.256663 + 0.584555
}

/** DJI D-Gamut → Rec.709 primaries (linear), from the DJI white paper. */
export const DGAMUT_TO_REC709: readonly [readonly [number, number, number], readonly [number, number, number], readonly [number, number, number]] = [
  [1.6746, -0.5797, -0.0949],
  [-0.0981, 1.334, -0.2359],
  [-0.041, -0.243, 1.284],
]

/** BT.709 OETF (scene light → video signal). */
export function rec709Oetf(l: number): number {
  const v = Math.max(0, l)
  return v < 0.018 ? 4.5 * v : 1.099 * v ** 0.45 - 0.099
}

/**
 * Filmic shoulder (Narkowicz ACES approximation) with an exposure pre-scale chosen so
 * 18 % grey lands near 44 % signal, like typical camera-manufacturer Rec.709 LUTs.
 */
export function toneMap(l: number, exposure = 0.8): number {
  const x = Math.max(0, l * exposure)
  return Math.min(1, (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14))
}

export interface DlogOptions {
  /** Source is flagged limited ("TV") range — DJI's default. */
  limitedRange: boolean
  exposure?: number
}

/** One D-Log RGB triple (0..1 as decoded by the browser) → Rec.709 display RGB (0..1). */
export function dlogPixelToRec709(rgb: [number, number, number], options: DlogOptions): [number, number, number] {
  // Browser output is range-expanded; recover the 10-bit code value DJI's curve expects.
  const code = options.limitedRange ? rgb.map((v) => (v * 876 + 64) / 1023) : rgb
  const lin = code.map((v) => Math.max(0, dlogToLinear(v))) as [number, number, number]
  const m = DGAMUT_TO_REC709
  const r = m[0][0] * lin[0] + m[0][1] * lin[1] + m[0][2] * lin[2]
  const g = m[1][0] * lin[0] + m[1][1] * lin[1] + m[1][2] * lin[2]
  const b = m[2][0] * lin[0] + m[2][1] * lin[1] + m[2][2] * lin[2]
  return [r, g, b].map((v) => rec709Oetf(toneMap(Math.max(0, v), options.exposure))) as [number, number, number]
}

/** rgba8 3D LUT (red fastest, .cube order), `size`³ entries. */
export function buildDlogLut(size: number, options: DlogOptions): Uint8Array {
  const data = new Uint8Array(size * size * size * 4)
  const d = size - 1
  let o = 0
  for (let b = 0; b < size; b += 1) {
    for (let g = 0; g < size; g += 1) {
      for (let r = 0; r < size; r += 1) {
        const out = dlogPixelToRec709([r / d, g / d, b / d], options)
        data[o] = Math.round(out[0] * 255)
        data[o + 1] = Math.round(out[1] * 255)
        data[o + 2] = Math.round(out[2] * 255)
        data[o + 3] = 255
        o += 4
      }
    }
  }
  return data
}

/** HLG restore grade (color-wheels params) — see header for why no HLG decode. */
export const HLG_RESTORE_WHEELS = { contrast: 1.08, saturation: 8, colorBoost: 6, highlights: -6 }

/** Size used for embedded profile LUTs: small enough to embed per clip, smooth for log curves. */
export const PROFILE_LUT_SIZE = 17

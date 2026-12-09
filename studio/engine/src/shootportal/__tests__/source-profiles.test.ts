import { describe, expect, it } from 'vitest'
import { buildDlogLut, dlogPixelToRec709, dlogToLinear, linearToDlog, rec709Oetf, toneMap } from '../color/source-profiles'

describe('DJI D-Log (white paper constants)', () => {
  it('matches the published 10-bit reference points (0% → 95, 18% → 408, 90% → 586)', () => {
    expect(Math.round(linearToDlog(0) * 1023)).toBe(95)
    expect(Math.round(linearToDlog(0.18) * 1023)).toBe(408)
    expect(Math.round(linearToDlog(0.9) * 1023)).toBe(586)
  })
  it('decode inverts encode across the range', () => {
    for (const l of [0, 0.005, 0.0078, 0.05, 0.18, 0.9, 4, 20]) {
      expect(dlogToLinear(linearToDlog(l))).toBeCloseTo(l, 3)
    }
  })
  it('places 18% grey near mid-signal and keeps neutral greys neutral', () => {
    const grey = linearToDlog(0.18)
    const v = (grey * 1023 - 64) / 876 // as the browser delivers limited-range video
    const out = dlogPixelToRec709([v, v, v], { limitedRange: true })
    expect(out[0]).toBeGreaterThan(0.38)
    expect(out[0]).toBeLessThan(0.5)
    expect(Math.abs(out[0] - out[1])).toBeLessThan(0.02)
    expect(Math.abs(out[1] - out[2])).toBeLessThan(0.02)
  })
  it('is monotonic and rolls highlights off instead of clipping early', () => {
    let prev = -1
    for (let i = 0; i <= 50; i += 1) {
      const v = rec709Oetf(toneMap(i / 2))
      expect(v).toBeGreaterThanOrEqual(prev)
      prev = v
    }
    expect(rec709Oetf(toneMap(2))).toBeLessThan(0.97)
  })
  it('builds a 17³ rgba LUT', () => {
    const lut = buildDlogLut(17, { limitedRange: true })
    expect(lut.length).toBe(17 ** 3 * 4)
    expect(lut[3]).toBe(255)
    // Black input stays dark; white input is bright.
    expect(lut[0]).toBeLessThan(20)
    expect(lut[lut.length - 4]).toBeGreaterThan(220)
  })
})

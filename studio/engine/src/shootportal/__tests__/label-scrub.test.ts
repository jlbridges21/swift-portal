import { describe, expect, it } from 'vitest'
import { scrubValue } from '@/shared/ui/property-controls/property-scrub'

describe('drag-the-label scrubbing', () => {
  const px = { step: 1, perPixel: 1, min: -100, max: 100 }
  it('right increases, left decreases', () => {
    expect(scrubValue(px, 4, 10, false)).toBe(14)
    expect(scrubValue(px, 4, -10, false)).toBe(-6)
  })
  it('clamps and snaps to the step', () => {
    expect(scrubValue(px, 90, 50, false)).toBe(100)
    expect(scrubValue({ step: 0.01, perPixel: 0.005, min: 0, max: 1 }, 0.5, 8, false)).toBe(0.54)
  })
  it('Shift gives fine control', () => {
    expect(scrubValue(px, 0, 30, true)).toBe(3)
  })
})

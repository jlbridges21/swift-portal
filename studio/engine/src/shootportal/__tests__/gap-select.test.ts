import { describe, expect, it } from 'vitest'
import { findGapAt } from '@/features/timeline/stores/gap-selection-store'

describe('gap selection', () => {
  const items = [
    { from: 0, durationInFrames: 30 },
    { from: 50, durationInFrames: 20 },
    { from: 70, durationInFrames: 10 },
  ]
  it('finds the gap between two clips', () => {
    expect(findGapAt(items, 40)).toEqual({ start: 30, end: 50 })
  })
  it('ignores frames inside clips and empty space after the last clip', () => {
    expect(findGapAt(items, 10)).toBeNull()
    expect(findGapAt(items, 75)).toBeNull()
    expect(findGapAt(items, 200)).toBeNull()
  })
  it('treats space before the first clip as a gap', () => {
    expect(findGapAt([{ from: 15, durationInFrames: 5 }], 3)).toEqual({ start: 0, end: 15 })
  })
})

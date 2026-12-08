import { describe, expect, it, vi } from 'vitest'

vi.mock('@/features/media-library/stores/media-library-store', () => ({ useMediaLibraryStore: { getState: () => ({}), subscribe: () => () => undefined } }))
vi.mock('@/features/media-library/services/proxy-service', () => ({ proxyService: {} }))
vi.mock('@/features/media-library/services/media-library-service-loader', () => ({ importMediaLibraryService: async () => ({}) }))
vi.mock('@/features/media-library/utils/proxy-key', () => ({ getSharedProxyKey: () => 'k' }))
vi.mock('@/features/timeline/stores/items-store', () => ({ useItemsStore: { getState: () => ({ items: [] }) } }))
vi.mock('@/features/timeline/stores/timeline-actions', () => ({ addKeyframes: () => [], removeKeyframesForProperty: () => undefined, updateItem: () => undefined }))

describe('automatic proxies', async () => {
  const { wantsAutoProxy } = await import('../auto-proxies')
  it('makes proxies for footage above 720p and for H.265, not for small H.264 or photos', () => {
    expect(wantsAutoProxy({ mimeType: 'video/mp4', width: 3840, height: 2160, codec: 'avc1' })).toBe(true)
    expect(wantsAutoProxy({ mimeType: 'video/mp4', width: 1920, height: 1080, codec: 'avc1' })).toBe(true)
    expect(wantsAutoProxy({ mimeType: 'video/mp4', width: 1280, height: 720, codec: 'hvc1' })).toBe(true)
    expect(wantsAutoProxy({ mimeType: 'video/mp4', width: 1280, height: 720, codec: 'avc1' })).toBe(false)
    expect(wantsAutoProxy({ mimeType: 'image/jpeg', width: 6000, height: 4000, codec: '' })).toBe(false)
  })
})

describe('progress bar animation', async () => {
  const { progressKeyframes } = await import('../tools/progress-bar')
  it('grows the fill from the left edge to the percentage', () => {
    const kf = progressKeyframes({ progressId: 'p', left: -800, width: 800, pct: 60, animate: true }, 120)
    const width = kf.filter((k) => k.property === 'width')
    const x = kf.filter((k) => k.property === 'x')
    expect(width[0]!.value).toBeLessThanOrEqual(1)
    expect(width.at(-1)!.value).toBeCloseTo(480)
    // Left edge stays put: centre = left + width / 2 at every keyframe.
    expect(x.at(-1)!.value).toBeCloseTo(-800 + 240)
    expect(x[0]!.value).toBeCloseTo(-800 + 0.5)
    expect(width.at(-1)!.frame).toBeLessThan(120)
  })
  it('fits short bars', () => {
    const kf = progressKeyframes({ progressId: 'p', left: 0, width: 100, pct: 50, animate: true }, 10)
    for (const k of kf) expect(k.frame).toBeLessThan(10)
  })
})

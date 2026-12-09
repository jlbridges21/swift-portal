import { describe, expect, it } from 'vitest'
import type { TimelineItem, TimelineTrack } from '@/types/timeline'
import type { ItemKeyframes } from '@/types/keyframe'
import type { Transition } from '@/types/transition'
import { aspectCanvas, buildVersion, presetSettings, reviewBranding, teaserCutFrame, type TimelineSnapshot } from '../export/versions'

const W = 1920
const H = 1080
const FPS = 30

function track(id: string, order: number): TimelineTrack {
  return { id, name: id, kind: 'video', height: 60, locked: false, visible: true, muted: false, solo: false, order, items: [] } as unknown as TimelineTrack
}

function video(id: string, from: number, duration: number, extra: Record<string, unknown> = {}): TimelineItem {
  return {
    id, type: 'video', trackId: 'v1', from, durationInFrames: duration, label: id, mediaId: `m-${id}`,
    sourceStart: 0, sourceEnd: duration, sourceFps: FPS, speed: 1, sourceWidth: W, sourceHeight: H,
    transform: { x: 0, y: 0, width: W * 1.1, height: H * 1.1, rotation: 0, opacity: 1 },
    ...extra,
  } as unknown as TimelineItem
}

function snapshot(): TimelineSnapshot {
  const clips = [video('a', 0, 150), video('b', 150, 150), video('c', 300, 300), video('d', 600, 300)]
  const logo = {
    id: 'logo', type: 'image', trackId: 'g1', from: 840, durationInFrames: 60, label: 'Logo', mediaId: 'm-logo',
    transform: { x: 0, y: 0, width: 400, height: 200, rotation: 0, opacity: 1 }, sp: { overlay: 'logo-outro', brand: true },
  } as unknown as TimelineItem
  const phone = {
    id: 'phone', type: 'text', trackId: 'g1', from: 30, durationInFrames: 90, label: 'Contact', text: 'Call 555-123-4567',
    fontSize: 48, transform: { x: 600, y: 400, width: 600, height: 80, rotation: 0, opacity: 1 },
  } as unknown as TimelineItem
  const address = {
    id: 'addr', type: 'text', trackId: 'g1', from: 0, durationInFrames: 120, label: 'Address', text: '12 Shoreline Dr',
    fontSize: 64, transform: { x: -500, y: 380, width: 800, height: 100, rotation: 0, opacity: 1 },
  } as unknown as TimelineItem
  const boundary = {
    id: 'bound', type: 'shape', shapeType: 'path', trackId: 'g1', from: 300, durationInFrames: 300, label: 'Boundary',
    transform: { x: 0, y: 0, width: W, height: H, rotation: 0, opacity: 1 },
    pathVertices: [{ position: [0.25, 0.25] }, { position: [0.75, 0.25] }, { position: [0.5, 0.75] }],
  } as unknown as TimelineItem
  const keyframes: ItemKeyframes[] = [
    { itemId: 'c', properties: [{ property: 'x', keyframes: [{ id: 'k1', frame: 0, value: 20, easing: 'linear' }] }] },
    { itemId: 'logo', properties: [{ property: 'opacity', keyframes: [{ id: 'k2', frame: 0, value: 0, easing: 'linear' }] }] },
    { itemId: 'bound', properties: [{ property: 'pathVertex:0:positionX', keyframes: [{ id: 'k3', frame: 0, value: 0.25, easing: 'linear' }] }] },
  ] as unknown as ItemKeyframes[]
  const transitions = [
    { id: 't1', type: 'crossfade', leftClipId: 'a', rightClipId: 'b', trackId: 'v1', durationInFrames: 15 },
  ] as unknown as Transition[]
  return { tracks: [track('v1', 1), track('g1', 0)], items: [...clips, logo, phone, address, boundary], transitions, keyframes, width: W, height: H, fps: FPS }
}

describe('output versions', () => {
  it('unbranded drops tagged and flagged layers with their keyframes, never touching the source', () => {
    const src = snapshot()
    const before = JSON.stringify(src)
    const v = buildVersion(src, { name: 'Unbranded', unbranded: true, dropItemIds: new Set(['phone']) })
    expect(v.items.map((i) => i.label)).toEqual(['a', 'b', 'c', 'd', 'Address', 'Boundary'])
    expect(v.keyframes).toHaveLength(2)
    expect(v.transitions).toHaveLength(1)
    // fresh ids, remapped references
    const ids = new Set(v.items.map((i) => i.id))
    expect(ids.has('a')).toBe(false)
    expect(ids.has(v.transitions[0]!.leftClipId)).toBe(true)
    expect(v.items.every((i) => v.tracks.some((t) => t.id === i.trackId))).toBe(true)
    expect(JSON.stringify(src)).toBe(before)
  })

  it('vertical fills the new canvas, keeps the shot zoom and moves keyframes with it', () => {
    const canvas = aspectCanvas('vertical', W, H)!
    expect(canvas).toEqual({ width: 1080, height: 1920 })
    const v = buildVersion(snapshot(), { name: 'Vertical', ...canvas })
    const clip = v.items.find((i) => i.label === 'c')!
    // cover scale 1920/1080 on a 1.1x zoomed shot
    expect(clip.transform!.height).toBeCloseTo(1920 * 1.1, 3)
    expect(clip.transform!.width! / clip.transform!.height!).toBeCloseTo(W / H, 5)
    const kf = v.keyframes.find((k) => k.itemId === clip.id)!
    expect(kf.properties[0]!.keyframes[0]!.value).toBeCloseTo(20 * (1920 / 1080), 3)
    // graphics stay inside the frame
    for (const item of v.items.filter((i) => i.type === 'text')) {
      const t = item.transform!
      expect(Math.abs(t.x!) + t.width! / 2).toBeLessThanOrEqual(1080 / 2 + 0.5)
      expect(Math.abs(t.y!) + t.height! / 2).toBeLessThanOrEqual(1920 / 2 + 0.5)
    }
  })

  it('maps boundary vertices through the same footage scaling', () => {
    const v = buildVersion(snapshot(), { name: 'Vertical', width: 1080, height: 1920 })
    const bound = v.items.find((i) => i.label === 'Boundary') as unknown as { pathVertices: Array<{ position: [number, number] }> }
    const s = 1920 / 1080
    const [u, vv] = bound.pathVertices[0]!.position
    // canvas offset from centre scales by s
    expect((u - 0.5) * 1080).toBeCloseTo((0.25 - 0.5) * W * s, 3)
    expect((vv - 0.5) * 1920).toBeCloseTo((0.25 - 0.5) * H * s, 3)
  })

  it('teasers end on the nearest clean cut and fade the music', () => {
    const src = snapshot()
    // No cut between 75% and 110% of 15 s (337–495 frames): hard cut at 15 s.
    expect(teaserCutFrame(src, 15)).toBe(450)
    expect(teaserCutFrame(src, 10)).toBe(300)
    const v = buildVersion(src, { name: 'Teaser', teaserSeconds: 10 })
    const end = Math.max(...v.items.map((i) => i.from + i.durationInFrames))
    expect(end).toBe(300)
    // the closing logo card moves to finish with the teaser
    const logo = v.items.find((i) => i.label === 'Logo')!
    expect(logo.from + logo.durationInFrames).toBe(300)
    const unbranded = buildVersion(src, { name: 'Teaser', teaserSeconds: 10, unbranded: true })
    expect(unbranded.items.some((i) => i.label === 'Logo')).toBe(false)
  })

  it('flags possible branding and presets scale to the target size', () => {
    const findings = reviewBranding(snapshot().items, { businessName: 'Coastal Light Media' }, () => undefined)
    expect(findings.find((f) => f.itemId === 'logo')?.tagged).toBe(true)
    expect(findings.find((f) => f.itemId === 'phone')?.tagged).toBe(false)
    expect(findings.some((f) => f.itemId === 'addr')).toBe(false)
    const social = presetSettings('social', 3840, 2160, 30)
    expect(social.resolution).toEqual({ width: 1920, height: 1080 })
    const max = presetSettings('maximum', 3840, 2160, 30)
    expect(max.resolution).toEqual({ width: 3840, height: 2160 })
    expect(max.videoBitrate).toBeGreaterThan(50_000_000)
  })
})

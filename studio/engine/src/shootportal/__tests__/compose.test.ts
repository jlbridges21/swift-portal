import { describe, expect, it } from 'vitest'
import { compose, type ComposeClip } from '../generator/compose'
import { getBuiltInTemplate } from '@sp-catalog/templates'
import { getEditingStyle } from '@sp-catalog/styles'
import type { ClipAnalysis } from '../analysis/clip-analysis'
import type { FootageRole } from '@sp-catalog/types'

function clip(id: string, role: FootageRole, order: number, duration = 20, score = 0.6, hash = BigInt(order * 7919)): ComposeClip {
  const times = Array.from({ length: Math.round(duration * 2) }, (_, i) => i / 2)
  const analysis: ClipAnalysis = {
    id,
    role,
    roleConfidence: 0.7,
    score,
    sampleScores: times.map((t) => (t > duration / 2 ? score + 0.2 : score)),
    times,
    cuts: [],
    motion: 1,
    shake: 0.5,
    brightness: 0.5,
    sharpness: 0.7,
    warnings: [],
    dhash: hash << 20n,
    histogram: new Float32Array(48).map((_, i) => ((i + order) % 7) / 100),
    vertical: false,
    highFrameRate: true,
    focusX: 0.5,
  }
  return { info: { id, fileName: `DJI_${order}.MP4`, duration, fps: 60, width: 3840, height: 2160 }, analysis, order }
}

const footage: ComposeClip[] = [
  clip('a1', 'aerial', 1, 30, 0.8),
  clip('a2', 'aerial', 2, 25, 0.6),
  clip('a3', 'aerial-detail', 3),
  clip('e1', 'exterior', 4),
  clip('e2', 'exterior', 5),
  ...Array.from({ length: 10 }, (_, i) => clip(`i${i}`, 'interior', 10 + i, 15, 0.5 + (i % 3) * 0.1)),
  clip('d1', 'detail', 30, 10),
  clip('d2', 'detail', 31, 10),
  clip('d3', 'detail', 32, 10),
]

describe('compose', () => {
  const template = getBuiltInTemplate('luxury-estate')!

  it('hits the requested duration within 15% and opens on an aerial', () => {
    const plan = compose({ template, clips: footage, targetSeconds: 60, fps: 30, beats: null, seed: 1, text: { 'title-card': '42 Harbor View' }, includeBranding: true })
    expect(Math.abs(plan.totalSeconds - 60) / 60).toBeLessThan(0.15)
    expect(['aerial', 'aerial-detail']).toContain(plan.shots[0]!.role)
    expect(['aerial', 'aerial-detail']).toContain(plan.shots.at(-1)!.role)
  })

  it('keeps one timeline clip per shot: ramped sections become a constant speed', () => {
    const drone = getBuiltInTemplate('cinematic-aerial')!
    const plan = compose({ template: drone, clips: footage, targetSeconds: 60, fps: 30, beats: null, seed: 2, text: {}, includeBranding: false, style: getEditingStyle('cinematic') })
    expect(plan.shots.length).toBeGreaterThan(3)
    for (const s of plan.shots) {
      expect(s.ramp).toBeNull()
      expect(s.sourceSeconds).toBeCloseTo(s.outSeconds * s.speed, 5)
    }
  })

  it('does not reuse clips when there is enough footage and keeps interiors in shooting order', () => {
    const plan = compose({ template, clips: footage, targetSeconds: 60, fps: 30, beats: null, seed: 3, text: {}, includeBranding: false })
    const ids = plan.shots.map((s) => s.clipId)
    expect(new Set(ids).size).toBe(ids.length)
    // Within the interior section ("living"), shots follow shooting order.
    const interiorOrder = plan.shots.filter((s) => s.sectionId === 'living').map((s) => Number(s.clipId.slice(1)))
    expect(interiorOrder.length).toBeGreaterThan(2)
    expect([...interiorOrder].sort((a, b) => a - b)).toEqual(interiorOrder)
  })

  it('is deterministic per seed and varies across seeds', () => {
    const a = compose({ template, clips: footage, targetSeconds: 60, fps: 30, beats: null, seed: 11, text: {}, includeBranding: false })
    const b = compose({ template, clips: footage, targetSeconds: 60, fps: 30, beats: null, seed: 11, text: {}, includeBranding: false })
    const c = compose({ template, clips: footage, targetSeconds: 60, fps: 30, beats: null, seed: 12, text: {}, includeBranding: false })
    expect(JSON.stringify(a.shots)).toBe(JSON.stringify(b.shots))
    expect(JSON.stringify(a.shots.map((s) => [s.clipId, s.outSeconds.toFixed(2)]))).not.toBe(JSON.stringify(c.shots.map((s) => [s.clipId, s.outSeconds.toFixed(2)])))
  })

  it('keeps source windows inside the clip and away from the edges', () => {
    const plan = compose({ template, clips: footage, targetSeconds: 90, fps: 30, beats: null, seed: 5, text: {}, includeBranding: false })
    for (const shot of plan.shots) {
      const c = footage.find((f) => f.info.id === shot.clipId)!
      expect(shot.sourceStart).toBeGreaterThanOrEqual(0.3)
      expect(shot.sourceStart + shot.sourceSeconds).toBeLessThanOrEqual(c.info.duration)
    }
  })

  it('only creates overlays that have text, and drops branding when unbranded', () => {
    const plan = compose({ template, clips: footage, targetSeconds: 60, fps: 30, beats: null, seed: 1, text: { 'title-card': 'Title', 'address-lower-third': '' }, includeBranding: false })
    const kinds = plan.overlays.map((o) => o.kind)
    expect(kinds).toContain('title-card')
    expect(kinds).not.toContain('address-lower-third')
    expect(kinds).not.toContain('logo-outro')
  })

  it('snaps energetic cuts to the beat grid', () => {
    const social = getBuiltInTemplate('social-reel')!
    const beats = Array.from({ length: 120 }, (_, i) => i * 0.5)
    const plan = compose({
      template: social,
      style: getEditingStyle('energetic'),
      clips: footage,
      targetSeconds: 20,
      fps: 30,
      beats: { bpm: 120, beats, downbeats: beats.filter((_, i) => i % 4 === 0), confidence: 0.9, envelope: new Float32Array(), hopSeconds: 0.023 },
      seed: 2,
      text: {},
      includeBranding: false,
    })
    let t = 0
    for (const shot of plan.shots.slice(0, -1)) {
      t += shot.outSeconds
      const off = Math.abs(t / 0.5 - Math.round(t / 0.5)) * 0.5
      expect(off).toBeLessThan(0.02)
    }
  })

  it('never leaves a required section empty, even with only one role available', () => {
    const onlyInteriors = footage.filter((c) => c.analysis.role === 'interior')
    const plan = compose({ template, clips: onlyInteriors, targetSeconds: 45, fps: 30, beats: null, seed: 1, text: {}, includeBranding: false })
    expect(plan.shots.length).toBeGreaterThan(3)
    expect(plan.warnings.length).toBeGreaterThan(0)
  })
})

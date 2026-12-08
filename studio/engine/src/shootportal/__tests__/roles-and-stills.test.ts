import { describe, expect, it } from 'vitest'
import { computeFrameMetrics } from '../analysis/metrics'
import { guessRole, type ClipInfo } from '../analysis/clip-analysis'
import { cameraFromText } from '../analysis/sample-footage'
import { compose, montageShotSeconds, type ComposeClip } from '../generator/compose'
import { getBuiltInTemplate } from '@sp-catalog/templates'
import type { ClipAnalysis } from '../analysis/clip-analysis'
import type { FootageRole } from '@sp-catalog/types'

const W = 160
const H = 90

function frame(fn: (x: number, y: number) => [number, number, number]): Uint8ClampedArray {
  const out = new Uint8ClampedArray(W * H * 4)
  let seed = 7
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296 - 0.5) * 24
  for (let y = 0; y < H; y += 1)
    for (let x = 0; x < W; x += 1) {
      const [r, g, b] = fn(x, y)
      const p = (y * W + x) * 4
      out[p] = r + rnd()
      out[p + 1] = g + rnd()
      out[p + 2] = b + rnd()
      out[p + 3] = 255
    }
  return out
}

const info = (fileName: string, camera: ClipInfo['camera'] = null): ClipInfo => ({ id: fileName, fileName, duration: 10, fps: 30, width: 3840, height: 2160, camera })
const samplesOf = (rgba: Uint8ClampedArray) => [0, 1, 2].map((t) => ({ t, metrics: computeFrameMetrics(rgba, W, H) }))

// Top-down drone shot of a cleared lot: red clay, a little scrub, no sky.
const clayLot = frame((x, y) => ((x * 7 + y * 3) % 23 < 4 ? [70, 110, 50] : [176, 92, 58]))
// Sunset over water: smooth orange sky, dark water.
const sunset = frame((_x, y) => (y < H / 3 ? [250, 170, 110] : y < H / 2 ? [200, 120, 90] : [40, 45, 60]))
// Living room under warm lamps: beige walls, wood floor, no sky.
const livingRoom = frame((x, y) => (y < H * 0.6 ? ((x >> 3) % 5 === 0 ? [120, 90, 60] : [214, 176, 130]) : [150, 100, 60]))
// Classic wide aerial: blue sky over trees and roofs.
const wideAerial = frame((x, y) => (y < H / 3 ? [120, 170, 230] : (x + y) % 9 < 5 ? [60, 120, 50] : [140, 140, 140]))

describe('shot type guesses', () => {
  it('reads metadata camera makes', () => {
    expect(cameraFromText('com.apple.quicktime.make Apple iPhone 15 Pro')).toBe('phone')
    expect(cameraFromText('encoder DJI Mavic3')).toBe('drone')
    expect(cameraFromText('Canon EOS R5')).toBe('camera')
    expect(cameraFromText('Lavf60')).toBeNull()
  })

  it('calls a drone shot of a cleared clay lot construction, never interior', () => {
    const r = guessRole(info('DJI_0013.MP4', 'drone'), samplesOf(clayLot), 1)
    expect(r.role).toBe('construction')
  })

  it('does not call a sunset an interior', () => {
    for (const camera of ['drone', 'phone', null] as const) {
      expect(guessRole(info('sunset.mov', camera), samplesOf(sunset), 1).role).not.toBe('interior')
    }
  })

  it('calls a warm, sky-less phone shot an interior', () => {
    expect(guessRole(info('IMG_2041.MOV', 'phone'), samplesOf(livingRoom), 0.8).role).toBe('interior')
  })

  it('calls a drone shot with sky an aerial, and a phone shot with sky an exterior', () => {
    expect(guessRole(info('DJI_0101.MP4', 'drone'), samplesOf(wideAerial), 1).role).toBe('aerial')
    expect(guessRole(info('IMG_0001.MOV', 'phone'), samplesOf(wideAerial), 1).role).toBe('exterior')
  })
})

function clip(id: string, role: FootageRole, order: number, isImage = false): ComposeClip {
  const duration = isImage ? 4 : 20
  const times = Array.from({ length: duration * 2 }, (_, i) => i / 2)
  const analysis: ClipAnalysis = {
    id, role, roleConfidence: 0.7, score: 0.6, sampleScores: times.map(() => 0.6), times, cuts: [], motion: 1, shake: 0.5, brightness: 0.5,
    sharpness: 0.7, warnings: [], dhash: BigInt(order * 7919) << 20n, histogram: new Float32Array(48).map((_, i) => ((i + order) % 7) / 100),
    vertical: false, highFrameRate: false, focusX: 0.5,
  }
  return { info: { id, fileName: `${id}.${isImage ? 'jpg' : 'mp4'}`, duration, fps: 30, width: 3840, height: 2160, isImage }, analysis, order }
}

const videos = [clip('a1', 'aerial', 1), clip('a2', 'aerial', 2), clip('e1', 'exterior', 3), clip('i1', 'interior', 4), clip('i2', 'interior', 5), clip('d1', 'detail', 6)]
const photos = Array.from({ length: 10 }, (_, i) => clip(`p${i}`, 'interior', 20 + i, true))
const listing = { address: '9560 Co Rd 99, Lillian, AL', specs: '4 bd · 3 ba', price: '$549,000', agent: 'Test Jackson · 251-555-0100', cta: 'Schedule a showing' }
const text = { 'address-lower-third': listing.address, specs: listing.specs, price: listing.price, 'agent-card': listing.agent, cta: listing.cta }

describe('listing details and stills', () => {
  it('places every listing detail the user typed, even when the template has no slot for it', () => {
    const template = getBuiltInTemplate('construction-progress') ?? getBuiltInTemplate('luxury-estate')!
    const plan = compose({ template, clips: videos, targetSeconds: 40, fps: 30, beats: null, seed: 2, text, includeBranding: true })
    const kinds = new Set(plan.overlays.map((o) => o.kind))
    for (const k of ['address-lower-third', 'specs', 'price'] as const) expect(kinds).toContain(k)
    if (template.branding !== 'none') {
      expect(kinds).toContain('agent-card')
      expect(kinds).toContain('cta')
    }
  })

  it('leaves out a progress bar nobody filled in', () => {
    const template = getBuiltInTemplate('construction-progress')
    if (!template) return
    const empty = compose({ template, clips: videos, targetSeconds: 30, fps: 30, beats: null, seed: 2, text: {}, includeBranding: false })
    expect(empty.overlays.some((o) => o.kind === 'progress-bar')).toBe(false)
  })

  it('holds each photo for the chosen length', () => {
    const template = getBuiltInTemplate('luxury-estate')!
    const plan = compose({ template, clips: [...videos, ...photos.slice(0, 3)], targetSeconds: 40, fps: 30, beats: null, seed: 4, text: {}, includeBranding: false, stills: { mode: 'hold', seconds: 2.5 } })
    const stills = plan.shots.filter((s) => s.isImage)
    expect(stills.length).toBeGreaterThan(0)
    for (const s of stills) expect(s.outSeconds).toBeCloseTo(2.5, 1)
  })

  it('cuts a fast photo montage on the beat, in shooting order, after the opening', () => {
    const template = getBuiltInTemplate('luxury-estate')!
    const beats = { bpm: 120, beats: Array.from({ length: 200 }, (_, i) => i * 0.5), downbeats: Array.from({ length: 50 }, (_, i) => i * 2), confidence: 0.9, envelope: new Float32Array(0), hopSeconds: 0.01 }
    const per = montageShotSeconds(beats as never)
    expect(per).toBeCloseTo(0.5, 2) // 120 BPM: a beat is 0.5 s; half a beat (0.25 s) is too fast to read
    const plan = compose({ template, clips: [...videos, ...photos], targetSeconds: 40, fps: 30, beats: beats as never, seed: 4, text: {}, includeBranding: false, stills: { mode: 'montage', seconds: 3 } })
    const montage = plan.shots.filter((s) => s.sectionId === 'photo-montage')
    expect(montage.map((s) => s.clipId)).toEqual(photos.map((p) => p.info.id))
    for (const s of montage) expect(s.outSeconds).toBeLessThanOrEqual(0.75)
    expect(plan.shots[0]!.sectionId).not.toBe('photo-montage')
  })

  it('builds a montage-only video from photos alone', () => {
    const template = getBuiltInTemplate('luxury-estate')!
    const plan = compose({ template, clips: photos, targetSeconds: null, fps: 30, beats: null, seed: 1, text, includeBranding: false, stills: { mode: 'montage', seconds: 3 } })
    expect(plan.shots).toHaveLength(10)
    expect(plan.overlays.some((o) => o.kind === 'price')).toBe(true)
  })
})

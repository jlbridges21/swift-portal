import { describe, expect, it } from 'vitest'
import type { ClipAnalysis } from '../analysis/clip-analysis'
import type { ComposeClip } from '../generator/compose'
import { composeCustom, resolveCustomGraphics } from '../generator/compose-custom'
import { sanitizeCustomTemplateDefinition, type CustomTemplateDefinition } from '@sp-catalog/custom-template'
import type { FootageRole } from '@sp-catalog/types'

function clip(id: string, role: FootageRole, order: number, duration = 20, score = 0.6): ComposeClip {
  const times = Array.from({ length: Math.round(duration * 2) }, (_, i) => i / 2)
  const analysis: ClipAnalysis = {
    id, role, roleConfidence: 0.7, score,
    sampleScores: times.map((t) => (t > duration / 2 ? score + 0.2 : score)),
    times, cuts: [], motion: 1, shake: 0.5, brightness: 0.5, sharpness: 0.7, warnings: [],
    dhash: BigInt(order * 7919) << 20n,
    histogram: new Float32Array(48).map((_, i) => ((i + order) % 7) / 100),
    vertical: false, highFrameRate: true, focusX: 0.5,
  }
  return { info: { id, fileName: `C${order}.MP4`, duration, fps: 30, width: 1920, height: 1080 }, analysis, order }
}

const definition = sanitizeCustomTemplateDefinition({
  version: 1, aspect: '16:9', fps: 30, musicTrackId: 'golden-hour', musicVolumeDb: -8,
  shots: [
    { role: 'aerial', seconds: 4, speed: 1, transitionIn: null, effects: [{ gpuEffectType: 'gpu-vignette', params: { amount: 0.3 } }], motion: 'none' },
    { role: 'exterior', seconds: 3, speed: 0.5, transitionIn: { presentation: 'dipToColorDissolve', seconds: 0.6 }, effects: [], motion: 'push-in' },
    { role: 'interior', seconds: 2.5, speed: 1, transitionIn: { presentation: 'dissolve', seconds: 0.4 }, effects: [], motion: 'none' },
    { role: 'interior', seconds: 2.5, speed: 1, transitionIn: null, effects: [], motion: 'none' },
  ],
  graphics: [
    { kind: 'text', startSeconds: 0.5, seconds: 3, text: '{{address}}', style: { x: 0, y: 400, fontSize: 48 }, overlay: 'address-lower-third' },
    { kind: 'text', startSeconds: 9, seconds: 3, text: '{{agentName}} · {{agentPhone}}', style: {}, overlay: 'agent-card' },
    { kind: 'text', startSeconds: 2, seconds: 2, text: '{{price}}', style: {} },
    { kind: 'shape', startSeconds: 0, seconds: 12, style: { shapeType: 'rectangle', fillColor: '#000' }, overlay: 'progress-bar' },
  ],
})!

describe('saved business templates', () => {
  it('keeps the slot structure and fills each slot with a matching role', () => {
    const clips = [clip('a', 'aerial', 1), clip('e', 'exterior', 2, 2), clip('i1', 'interior', 3), clip('i2', 'interior', 4), clip('x', 'detail', 5)]
    const plan = composeCustom(definition, clips, 7)
    expect(plan.shots.map((s) => s.role)).toEqual(['aerial', 'exterior', 'interior', 'interior'])
    expect(plan.shots.map((s) => s.outSeconds)).toEqual([4, 3, 2.5, 2.5])
    expect(new Set(plan.shots.map((s) => s.clipId)).size).toBe(4)
    expect(plan.shots[0]!.effects).toEqual([{ gpuEffectType: 'gpu-vignette', params: { amount: 0.3 } }])
    expect(plan.shots[1]!.presentation).toBe('dipToColorDissolve')
    // the 2 s exterior clip is shorter than 3 s at half speed (1.5 s source): fits
    expect(plan.shots[1]!.speed).toBe(0.5)
    expect(plan.warnings.join(' ')).toMatch(/1 clip was not needed/)
  })

  it('falls back to a related role and slows short clips to fill the slot', () => {
    const clips = [clip('d', 'aerial-detail', 1), clip('e', 'exterior', 2, 1), clip('i1', 'interior', 3), clip('dt', 'detail', 4)]
    const plan = composeCustom(definition, clips, 1)
    expect(plan.shots[0]!.role).toBe('aerial-detail')
    const ext = plan.shots[1]!
    expect(ext.clipId).toBe('e')
    expect(ext.sourceSeconds).toBeLessThanOrEqual(1)
    expect(ext.outSeconds).toBe(3)
    expect(plan.shots[3]!.clipId).toBe('dt')
  })

  it('is deterministic per seed', () => {
    const clips = Array.from({ length: 8 }, (_, i) => clip(`i${i}`, 'interior', i, 20, 0.6))
    const a = composeCustom(definition, clips, 42).shots.map((s) => s.clipId)
    const b = composeCustom(definition, clips, 42).shots.map((s) => s.clipId)
    expect(a).toEqual(b)
  })

  it('fills tokens, drops empty text and leaves branding out when asked', () => {
    const values = { address: '12 Shoreline Dr', agentName: 'Ava Brooks', agentPhone: '555-0100', price: '' }
    const branded = resolveCustomGraphics(definition as CustomTemplateDefinition, values, true)
    expect(branded.map((g) => g.filledText ?? g.kind)).toEqual(['12 Shoreline Dr', 'Ava Brooks · 555-0100', 'shape'])
    expect(branded.find((g) => g.overlay === 'agent-card')?.brand).toBe(true)
    const unbranded = resolveCustomGraphics(definition as CustomTemplateDefinition, values, false)
    expect(unbranded.some((g) => g.overlay === 'agent-card')).toBe(false)
  })
})

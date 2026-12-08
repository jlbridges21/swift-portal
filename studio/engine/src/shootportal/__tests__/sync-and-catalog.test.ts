import { describe, expect, it } from 'vitest'
import { reconcile, hashDocument } from '../sync-state'
import { planRampSegments, getSpeedPreset, rampSourceSeconds } from '@sp-catalog/speed'
import { sanitizeCustomTemplateDefinition, fillTokens } from '@sp-catalog/custom-template'
import { BUILT_IN_TEMPLATES } from '@sp-catalog/templates'
import { buildManifest, referencedMediaIds } from '../media-manifest'

describe('local/cloud reconcile', () => {
  const base = { hasLocal: true, localUpdatedAt: 100, cloudRevision: 5, cloudHasDocument: true }
  it('opens the cloud copy when nothing is local', () => {
    expect(reconcile({ ...base, hasLocal: false, state: null }).action).toBe('use-cloud')
  })
  it('keeps local when the cloud has not moved', () => {
    expect(reconcile({ ...base, state: { syncedRevision: 5, syncedLocalUpdatedAt: 100 } })).toEqual({ action: 'use-local', reason: 'in-sync' })
    expect(reconcile({ ...base, localUpdatedAt: 200, state: { syncedRevision: 5, syncedLocalUpdatedAt: 100 } })).toEqual({ action: 'use-local', reason: 'local-ahead' })
  })
  it('takes the cloud when only the cloud moved', () => {
    expect(reconcile({ ...base, cloudRevision: 6, state: { syncedRevision: 5, syncedLocalUpdatedAt: 100 } }).action).toBe('use-cloud')
  })
  it('reports a conflict when both moved', () => {
    expect(reconcile({ ...base, cloudRevision: 6, localUpdatedAt: 300, state: { syncedRevision: 5, syncedLocalUpdatedAt: 100 } }).action).toBe('conflict')
  })
  it('hashes documents stably', () => {
    expect(hashDocument('{"a":1}')).toBe(hashDocument('{"a":1}'))
    expect(hashDocument('{"a":1}')).not.toBe(hashDocument('{"a":2}'))
  })
})

describe('speed ramps', () => {
  it('splits a ramp into constant-speed segments that sum to the output duration', () => {
    const preset = getSpeedPreset('slow-to-fast')!
    const segs = planRampSegments(preset.points, 4)
    const out = segs.reduce((a, s) => a + s.outSeconds, 0)
    expect(out).toBeCloseTo(4, 5)
    expect(segs[0]!.speed).toBeLessThan(segs.at(-1)!.speed)
    for (const s of segs) {
      expect(s.speed).toBeGreaterThanOrEqual(0.25)
      expect(s.speed).toBeLessThanOrEqual(4)
      expect(s.sourceSeconds).toBeCloseTo(s.outSeconds * s.speed, 6)
    }
    expect(rampSourceSeconds(preset.points, 4)).toBeCloseTo(segs.reduce((a, s) => a + s.sourceSeconds, 0), 6)
  })
})

describe('catalog', () => {
  it('ships 15 distinct templates', () => {
    expect(BUILT_IN_TEMPLATES).toHaveLength(15)
    const signatures = new Set(BUILT_IN_TEMPLATES.map((t) => JSON.stringify([t.sections.map((s) => s.roles[0]), t.transition, t.grade, t.titleStyle.fontFamily])))
    expect(signatures.size).toBe(15)
    expect(new Set(BUILT_IN_TEMPLATES.map((t) => t.id)).size).toBe(15)
  })
})

describe('custom templates', () => {
  it('keeps structure and drops anything that is not structure', () => {
    const def = sanitizeCustomTemplateDefinition({
      aspect: '9:16',
      fps: 30,
      shots: [{ role: 'aerial', seconds: 4, speed: 1, mediaId: 'secret-media', fileName: 'client.mov', effects: [{ gpuEffectType: 'gpu-color-wheels', params: { contrast: 1.1, evil: '<script>' } }] }],
      graphics: [{ kind: 'text', startSeconds: 0, seconds: 3, text: '{{address}}', style: { fontSize: 60, src: 'blob:x' } }],
      musicTrackId: 'motions',
    })!
    expect(JSON.stringify(def)).not.toContain('secret-media')
    expect(JSON.stringify(def)).not.toContain('client.mov')
    expect(JSON.stringify(def)).not.toContain('blob:')
    expect(def.shots[0]!.effects[0]!.params.contrast).toBe(1.1)
    expect(def.graphics[0]!.text).toBe('{{address}}')
    expect(sanitizeCustomTemplateDefinition({ shots: [] })).toBeNull()
  })
  it('fills tokens and collapses missing ones', () => {
    expect(fillTokens('{{beds}} bd · {{baths}} ba · {{sqft}} sq ft', { beds: '4', baths: '3', sqft: '2,850' })).toBe('4 bd · 3 ba · 2,850 sq ft')
    expect(fillTokens('{{agentName}} · {{agentPhone}}', { agentName: 'Alex' })).toBe('Alex')
  })
})

describe('media manifest', () => {
  it('lists referenced media and keeps device handles out of the manifest', () => {
    const doc = { timeline: { items: [{ mediaId: 'm1' }, { mediaId: 'm2' }, {}], compositions: [{ items: [{ mediaId: 'm3' }] }] } }
    expect(referencedMediaIds(doc).sort()).toEqual(['m1', 'm2', 'm3'])
    const manifest = buildManifest([
      { id: 'm1', storageType: 'handle', fileHandle: {} as FileSystemFileHandle, fileName: 'a.mp4', fileSize: 10, mimeType: 'video/mp4', duration: 1, width: 1, height: 1, fps: 30, codec: 'avc', bitrate: 1, tags: ['sp-asset:abc'], createdAt: 1, updatedAt: 1 },
    ])
    expect(manifest.m1!.source).toEqual({ kind: 'library', assetId: 'abc', fileName: 'a.mp4', fileSize: 10 })
    expect('fileHandle' in manifest.m1!.meta).toBe(false)
  })
})

describe('performance presets', async () => {
  const { playbackSettingsFor, resolvePreset } = await import('../performance')
  it('maps presets to playback settings', () => {
    expect(resolvePreset('auto', { recommendedPerformance: 'best-quality' })).toBe('best-quality')
    expect(resolvePreset('balanced', { recommendedPerformance: 'best-quality' })).toBe('balanced')
    expect(resolvePreset('nonsense', { recommendedPerformance: 'best-performance' })).toBe('best-performance')
    expect(playbackSettingsFor('best-performance', { width: 1920, height: 1080 })).toMatchObject({ useProxy: true, previewQuality: 0.5 })
    expect(playbackSettingsFor('balanced', { width: 1920, height: 1080 }).previewQuality).toBe(1)
    expect(playbackSettingsFor('balanced', { width: 3840, height: 2160 }).previewQuality).toBe(0.5)
    expect(playbackSettingsFor('best-quality', { width: 3840, height: 2160 })).toMatchObject({ useProxy: false, previewQuality: 1 })
  })
})

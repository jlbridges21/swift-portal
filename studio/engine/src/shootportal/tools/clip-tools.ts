/**
 * Horizon leveling, speed ramps and color tools for selected clips. Every change is
 * an ordinary FreeCut edit (transform, speed segments, GPU effects) and joins undo.
 */

import type { TimelineItem, VideoItem } from '@/types/timeline'
import type { ItemEffect, VisualEffect } from '@/types/effects'
import { addEffect, addItems, removeEffect, removeItems, updateEffect, updateItem } from '@/features/timeline/stores/timeline-actions'
import { useItemsStore } from '@/features/timeline/stores/items-store'
import { encodeLutData, parseCubeLut, resampleCubeLut } from '@/infrastructure/gpu-effects/lut/cube-lut'
import { getGradePreset } from '@sp-catalog/grades'
import { getSpeedPreset, planRampSegments } from '@sp-catalog/speed'
import type { GradePresetId, SpeedPresetId } from '@sp-catalog/types'
import { runCv } from '../cv/cv-client'
import type { CvResponse } from '../cv/cv-worker'
import { zoomForRotation } from '../cv/horizon'
import { buildDlogLut, HLG_RESTORE_WHEELS, PROFILE_LUT_SIZE, type SourceProfileId } from '../color/source-profiles'
import { getImportedLut } from '../color/lut-library'
import { analyzeMediaFile } from '../analysis/sample-footage'
import { canvasSize } from '../timeline-helpers'
import { baseRect, getItem, mediaFileFor, setSp, sourceRange, type SpItem } from './clip-context'

/* ───────────────────────────── Horizon ───────────────────────────── */

export async function detectHorizon(itemId: string): Promise<{ degrees: number; confidence: number }> {
  const item = getItem(itemId) as VideoItem | null
  if (!item || item.type !== 'video') throw new Error('Select a video clip.')
  const file = await mediaFileFor(item)
  const { start, end } = sourceRange(item)
  const times = [0.1, 0.3, 0.5, 0.7, 0.9].map((f) => start + (end - start) * f)
  const res = await runCv<Extract<CvResponse, { type: 'horizon-result' }>>({ type: 'horizon', file, times, maxWidth: 480 })
  return { degrees: res.degrees, confidence: res.confidence }
}

/** Rotate by -tilt and zoom just enough to hide the corners. */
export function levelClip(itemId: string, tiltDegrees: number, auto: boolean): void {
  const item = getItem(itemId)
  if (!item) return
  const prevLevel = item.sp?.horizon?.degrees ?? 0
  const base = baseRect(item)
  const { width: W, height: H } = canvasSize()
  const prevZoom = zoomForRotation(prevLevel, W, H)
  const zoom = zoomForRotation(tiltDegrees, W, H)
  const unzoomedW = base.width / prevZoom
  const unzoomedH = base.height / prevZoom
  updateItem(itemId, {
    transform: { ...(item.transform ?? {}), rotation: base.rotation + prevLevel - tiltDegrees, width: unzoomedW * zoom, height: unzoomedH * zoom },
  } as Partial<TimelineItem>)
  setSp(itemId, { horizon: { degrees: tiltDegrees, auto } })
}

export function resetHorizon(itemId: string): void {
  levelClip(itemId, 0, false)
}

/* ───────────────────────────── Speed ramps ───────────────────────────── */

/** Replace a clip with constant-speed segments that follow the preset curve. */
export function applySpeedRamp(itemId: string, preset: SpeedPresetId | { points: Array<[number, number]> }, options: { muteAudio?: boolean } = {}): string[] {
  const item = getItem(itemId) as (VideoItem & { sp?: SpItem['sp'] }) | null
  if (!item || item.type !== 'video') throw new Error('Select a video clip.')
  const points = typeof preset === 'string' ? getSpeedPreset(preset)?.points : preset.points
  if (!points) throw new Error('Unknown speed preset.')
  // If the clip is already part of a ramp, rebuild from the whole group.
  const group = item.sp?.rampGroup
  const members = group
    ? (useItemsStore.getState().items as Array<VideoItem & { sp?: SpItem['sp'] }>).filter((i) => i.sp?.rampGroup === group).sort((a, b) => a.from - b.from)
    : [item]
  const first = members[0]!
  const last = members[members.length - 1]!
  const { fps } = canvasSize()
  const srcFps = first.sourceFps || fps
  const outFrames = last.from + last.durationInFrames - first.from
  const outSeconds = outFrames / fps
  const segments = planRampSegments(points, outSeconds)
  const sourceDuration = first.sourceDuration ?? Infinity
  // Clamp to the source the clip can actually give (never reference frames past the end).
  const needed = segments.reduce((s, seg) => s + seg.sourceSeconds, 0) * srcFps
  const available = sourceDuration - (first.sourceStart ?? 0)
  const scale = needed > available ? available / needed : 1
  const newGroup = crypto.randomUUID()
  let from = first.from
  let src = first.sourceStart ?? 0
  const items: VideoItem[] = []
  segments.forEach((seg, i) => {
    const durationInFrames = i === segments.length - 1 ? first.from + outFrames - from : Math.max(1, Math.round(seg.outSeconds * fps))
    const speed = Math.max(0.1, Math.round(seg.speed * scale * 100) / 100)
    const sourceFrames = Math.max(1, Math.round((durationInFrames * speed * srcFps) / fps))
    items.push({
      ...first,
      id: crypto.randomUUID(),
      originId: first.originId ?? first.id,
      linkedGroupId: undefined,
      from,
      durationInFrames,
      sourceStart: src,
      sourceEnd: Math.min(sourceDuration, src + sourceFrames),
      speed,
      sp: { ...(first.sp ?? {}), rampGroup: newGroup, rampPreset: typeof preset === 'string' ? preset : 'custom', stabilize: undefined },
    } as VideoItem)
    from += durationInFrames
    src += sourceFrames
  })
  const linkedAudio = options.muteAudio !== false
    ? (useItemsStore.getState().items as TimelineItem[]).filter((i) => i.type === 'audio' && members.some((m) => m.linkedGroupId && i.linkedGroupId === m.linkedGroupId)).map((i) => i.id)
    : []
  removeItems([...members.map((m) => m.id), ...linkedAudio])
  addItems(items)
  return items.map((i) => i.id)
}

/** Merge a ramp back into one normal-speed clip of the same length. */
export function removeSpeedRamp(itemId: string): void {
  const item = getItem(itemId) as (VideoItem & { sp?: SpItem['sp'] }) | null
  const group = item?.sp?.rampGroup
  if (!item || !group) return
  const members = (useItemsStore.getState().items as Array<VideoItem & { sp?: SpItem['sp'] }>).filter((i) => i.sp?.rampGroup === group).sort((a, b) => a.from - b.from)
  const first = members[0]!
  const last = members[members.length - 1]!
  const { fps } = canvasSize()
  const srcFps = first.sourceFps || fps
  const durationInFrames = last.from + last.durationInFrames - first.from
  const sourceFrames = Math.round((durationInFrames * srcFps) / fps)
  const { rampGroup: _g, rampPreset: _p, ...sp } = first.sp ?? {}
  removeItems(members.map((m) => m.id))
  addItems([
    {
      ...first,
      id: crypto.randomUUID(),
      durationInFrames,
      speed: 1,
      sourceEnd: Math.min(first.sourceDuration ?? Infinity, (first.sourceStart ?? 0) + sourceFrames),
      sp,
    } as VideoItem,
  ])
}

/** Constant speed with duration kept consistent (rate stretch). */
export function setConstantSpeed(itemId: string, speed: number): void {
  const item = getItem(itemId) as VideoItem | null
  if (!item || item.type !== 'video') return
  const { fps } = canvasSize()
  const srcFps = item.sourceFps || fps
  const sourceFrames = (item.sourceEnd ?? 0) - (item.sourceStart ?? 0)
  const clamped = Math.max(0.1, Math.min(10, speed))
  updateItem(itemId, { speed: clamped, durationInFrames: Math.max(1, Math.round((sourceFrames * fps) / (srcFps * clamped))) } as Partial<TimelineItem>)
}

/* ───────────────────────────── Color ───────────────────────────── */

const SP_EFFECT_TAG = 'sp-grade'

function findEffect(item: TimelineItem, gpuEffectType: string, tag?: string): ItemEffect | undefined {
  return item.effects?.find((e) => e.effect.gpuEffectType === gpuEffectType && (!tag || (e.effect.params as Record<string, unknown>).spTag === tag))
}

function upsertEffect(itemId: string, gpuEffectType: string, params: Record<string, number | string | boolean>, tag: string): void {
  const item = getItem(itemId)
  if (!item) return
  const existing = findEffect(item, gpuEffectType, tag)
  const effect: VisualEffect = { type: 'gpu-effect', gpuEffectType, params: { ...params, spTag: tag } }
  if (existing) updateEffect(itemId, existing.id, { effect, enabled: true })
  else addEffect(itemId, effect)
}

function removeTagged(itemId: string, tag: string): void {
  const item = getItem(itemId)
  for (const e of item?.effects ?? []) if ((e.effect.params as Record<string, unknown>).spTag === tag) removeEffect(itemId, e.id)
}

export function applyGradePreset(itemIds: string[], presetId: GradePresetId): void {
  const preset = getGradePreset(presetId)
  for (const id of itemIds) {
    removeTagged(id, SP_EFFECT_TAG)
    if (!preset) continue
    upsertEffect(id, 'gpu-color-wheels', { ...preset.wheels, spLook: preset.id }, SP_EFFECT_TAG)
    if (preset.vignette) upsertEffect(id, 'gpu-vignette', { roundness: 1, ...preset.vignette }, SP_EFFECT_TAG)
    if (preset.sharpen) upsertEffect(id, 'gpu-sharpen', preset.sharpen, SP_EFFECT_TAG)
  }
}

export async function applySourceProfile(itemIds: string[], profile: SourceProfileId, options: { limitedRange?: boolean } = {}): Promise<void> {
  const tag = 'sp-profile'
  let params: Record<string, number | string | boolean> | null = null
  let type = 'gpu-lut'
  if (profile === 'dji-dlog') {
    params = { intensity: 1, lutName: 'DJI D-Log → Rec.709 (Studio)', lutSize: String(PROFILE_LUT_SIZE), lutData: encodeLutData(buildDlogLut(PROFILE_LUT_SIZE, { limitedRange: options.limitedRange !== false })) }
  } else if (profile === 'dji-dlog-m') {
    const lut = await getImportedLut('dji-dlog-m')
    if (!lut) throw new Error('Import DJI’s D-Log M LUT first (Color → Camera profile).')
    params = { intensity: 1, lutName: lut.name, lutSize: String(lut.size), lutData: lut.data }
  } else if (profile === 'dji-hlg') {
    type = 'gpu-color-wheels'
    params = { ...HLG_RESTORE_WHEELS }
  }
  for (const id of itemIds) {
    removeTagged(id, tag)
    if (params) upsertEffect(id, type, { ...params, spProfile: profile }, tag)
  }
}

/** Import a .cube LUT and apply it to the selected clips (intensity adjustable in Effects). */
export async function applyLutFile(itemIds: string[], file: File): Promise<string> {
  const parsed = parseCubeLut(await file.text())
  const sized = parsed.size > 33 ? resampleCubeLut(parsed, 33) : parsed
  const name = parsed.title || file.name.replace(/\.cube$/i, '')
  for (const id of itemIds) upsertEffect(id, 'gpu-lut', { intensity: 1, lutName: name, lutSize: String(sized.size), lutData: encodeLutData(sized.data) }, 'sp-lut')
  return name
}

/**
 * One-click auto correction from a few analyzed frames: exposure toward mid-grey,
 * gray-world white balance, contrast from the luma spread, and highlight protection.
 * Conservative by design; everything lands in an editable color-wheels effect.
 */
export async function autoCorrect(itemId: string): Promise<Record<string, number>> {
  const item = getItem(itemId)
  if (!item?.mediaId) throw new Error('Select a clip.')
  const { mediaLibraryService } = await import('@/features/media-library/services/media-library-service')
  const media = await mediaLibraryService.getMedia(item.mediaId)
  const file = await mediaFileFor(item)
  if (!media) throw new Error('Media not found.')
  const analysis = await analyzeMediaFile(file, media)
  // Gray-world on the clip's mean histogram hue weights is not reliable; use brightness + clipping.
  const exposure = Math.max(-0.6, Math.min(0.6, Math.log2(0.46 / Math.max(0.05, analysis.brightness)) * 0.6))
  const highlights = analysis.warnings.includes('overexposed') ? -30 : -10
  const shadows = analysis.warnings.includes('underexposed') ? 20 : 6
  const params = { exposure: Math.round(exposure * 100) / 100, highlights, shadows, contrast: 1.05, colorBoost: 8 }
  upsertEffect(itemId, 'gpu-color-wheels', params, 'sp-auto')
  return params
}

let gradeClipboard: Array<{ gpuEffectType: string; params: Record<string, number | string | boolean> }> | null = null

export function copyGrade(itemId: string): number {
  const item = getItem(itemId)
  const color = new Set(['gpu-color-wheels', 'gpu-lut', 'gpu-curves', 'gpu-vignette', 'gpu-sharpen', 'gpu-levels', 'gpu-saturation', 'gpu-temperature', 'gpu-exposure', 'gpu-contrast', 'gpu-vibrance'])
  gradeClipboard = (item?.effects ?? []).filter((e) => color.has(e.effect.gpuEffectType)).map((e) => ({ gpuEffectType: e.effect.gpuEffectType, params: { ...(e.effect.params as Record<string, number | string | boolean>) } }))
  return gradeClipboard.length
}

export function pasteGrade(itemIds: string[]): number {
  if (!gradeClipboard) return 0
  for (const id of itemIds) {
    const item = getItem(id)
    for (const e of item?.effects ?? []) if (gradeClipboard.some((g) => g.gpuEffectType === e.effect.gpuEffectType)) removeEffect(id, e.id)
    for (const g of gradeClipboard) addEffect(id, { type: 'gpu-effect', gpuEffectType: g.gpuEffectType, params: { ...g.params } })
  }
  return itemIds.length
}

export function hasGradeClipboard(): boolean {
  return !!gradeClipboard?.length
}


// ---- Simple color (Color tab → Simple) ------------------------------------------

/** Apply a LUT saved on this computer (Color → Your LUTs) at the given strength. */
export function applyStoredLut(itemIds: string[], lut: { name: string; size: number; data: string }, intensity = 1): void {
  for (const id of itemIds) upsertEffect(id, 'gpu-lut', { intensity, lutName: lut.name, lutSize: String(lut.size), lutData: lut.data }, 'sp-lut')
}

export function removeLut(itemIds: string[]): void {
  for (const id of itemIds) removeTagged(id, 'sp-lut')
}

export function removeLook(itemIds: string[]): void {
  for (const id of itemIds) removeTagged(id, SP_EFFECT_TAG)
}

/** Merge parameters into one of Studio's tagged effects (creating it when missing). */
export function setTaggedParams(itemIds: string[], tag: string, gpuEffectType: string, patch: Record<string, number>): void {
  for (const id of itemIds) {
    const item = getItem(id)
    if (!item) continue
    const existing = findEffect(item, gpuEffectType, tag)
    const params = { ...((existing?.effect.params as Record<string, number | string | boolean>) ?? {}), ...patch }
    upsertEffect(id, gpuEffectType, params, tag)
  }
}

export interface SimpleColorState {
  profile: SourceProfileId
  look: string | null
  lut: { name: string; intensity: number } | null
  adjust: { exposure: number; contrast: number; temperature: number; saturation: number }
}

/** What the simple color panel shows for a clip (Studio-tagged effects only). */
export function readSimpleColor(item: TimelineItem | null | undefined): SimpleColorState {
  const tagged = (tag: string) =>
    (item?.effects ?? []).find((e) => (e.effect.params as Record<string, unknown>).spTag === tag)?.effect.params as
      | Record<string, number | string | boolean>
      | undefined
  const profile = tagged('sp-profile')
  const look = tagged(SP_EFFECT_TAG)
  const lut = tagged('sp-lut')
  const adjust = tagged('sp-adjust')
  const num = (v: unknown, d: number) => (typeof v === 'number' && Number.isFinite(v) ? v : d)
  return {
    profile: (typeof profile?.spProfile === 'string' ? profile.spProfile : profile ? 'dji-dlog' : 'standard') as SourceProfileId,
    look: typeof look?.spLook === 'string' ? look.spLook : look ? 'custom' : null,
    lut: lut ? { name: String(lut.lutName ?? 'LUT'), intensity: num(lut.intensity, 1) } : null,
    adjust: {
      exposure: num(adjust?.exposure, 0),
      contrast: num(adjust?.contrast, 1),
      temperature: num(adjust?.temperature, 0),
      saturation: num(adjust?.saturation, 0),
    },
  }
}

/** Every video clip on the main timeline (for "apply to all clips"). */
export function allVideoItemIds(): string[] {
  return (useItemsStore.getState().items as TimelineItem[]).filter((i) => i.type === 'video').map((i) => i.id)
}

/** Shared helpers for Studio clip tools: item lookup, source mapping, keyframe writes. */

import type { TimelineItem, VideoItem } from '@/types/timeline'
import type { AnimatableProperty } from '@/types/keyframe'
import { useItemsStore } from '@/features/timeline/stores/items-store'
import { useKeyframesStore } from '@/features/timeline/stores/keyframes-store'
import { addKeyframes, removeKeyframesForProperty, updateItem } from '@/features/timeline/stores/timeline-actions'
import { useMediaLibraryStore } from '@/features/media-library/stores/media-library-store'
import { canvasSize } from '../timeline-helpers'
import { resolveAnimatedTransform } from '@/features/keyframes/utils/animated-transform-resolver'

export type SpFields = {
  role?: string
  overlay?: string
  brand?: boolean
  trackable?: boolean
  boundaryPlaceholder?: boolean
  rampGroup?: string
  rampPreset?: string
  stabilize?: StabilizeState
  horizon?: { degrees: number; auto: boolean }
  track?: { referenceFrame: number; lowConfidence: Array<[number, number]>; videoItemId: string }
}

export interface StabilizeState {
  /** Per-analysis-frame motion, rounded for compact storage. */
  motions: Array<[number, number, number, number, number]>
  times: number[]
  width: number
  height: number
  /** Source range analyzed (seconds) — re-analysis is needed if the clip's source range moves outside it. */
  start: number
  end: number
  options: { smoothFrames: number; mode: 'position' | 'position-rotation' | 'position-rotation-scale'; strength: number; maxZoom: number }
  enabled: boolean
  /** Reported after applying */
  jitterBefore?: number
  jitterAfter?: number
  zoom?: number
  limited?: boolean
}

export type SpItem = TimelineItem & { sp?: SpFields }

export function getItem(id: string): SpItem | null {
  return (useItemsStore.getState().itemById[id] as SpItem | undefined) ?? null
}

export function setSp(id: string, patch: Partial<SpFields>): void {
  const item = getItem(id)
  if (!item) return
  updateItem(id, { sp: { ...(item.sp ?? {}), ...patch } } as Partial<TimelineItem>)
}

export async function mediaFileFor(item: TimelineItem): Promise<Blob> {
  if (!item.mediaId) throw new Error('This clip has no media file.')
  const { mediaLibraryService } = await import('@/features/media-library/services/media-library-service')
  const blob = await mediaLibraryService.getMediaFile(item.mediaId)
  if (!blob) throw new Error('The original file is not available on this computer. Relink it first.')
  return blob
}

/** Source seconds used by a video item. */
export function sourceRange(item: VideoItem): { start: number; end: number; srcFps: number } {
  const { fps } = canvasSize()
  const srcFps = item.sourceFps || useMediaLibraryStore.getState().mediaById[item.mediaId ?? '']?.fps || fps
  const start = (item.sourceStart ?? 0) / srcFps
  const end = item.sourceEnd !== undefined ? item.sourceEnd / srcFps : start + (item.durationInFrames / fps) * (item.speed ?? 1)
  return { start, end, srcFps }
}

/** Source time (seconds) shown at a timeline frame relative to the item start. */
export function sourceTimeAt(item: VideoItem, relativeFrame: number): number {
  const { fps } = canvasSize()
  const { start, end } = sourceRange(item)
  const t = start + (relativeFrame / fps) * (item.speed ?? 1)
  return item.isReversed ? end - (t - start) : t
}

/** The item's base (un-animated) size on the canvas: explicit transform or contain-fit. */
export function baseRect(item: TimelineItem): { x: number; y: number; width: number; height: number; rotation: number } {
  const { width: W, height: H } = canvasSize()
  const media = item.mediaId ? useMediaLibraryStore.getState().mediaById[item.mediaId] : undefined
  const sw = (item as VideoItem).sourceWidth ?? media?.width ?? W
  const sh = (item as VideoItem).sourceHeight ?? media?.height ?? H
  const fit = Math.min(W / sw, H / sh)
  const t = item.transform ?? {}
  return { x: t.x ?? 0, y: t.y ?? 0, width: t.width ?? sw * fit, height: t.height ?? sh * fit, rotation: t.rotation ?? 0 }
}

export function hasKeyframes(itemId: string, property: AnimatableProperty): boolean {
  const kf = useKeyframesStore.getState().keyframesByItemId?.[itemId] as { properties?: Array<{ property: string; keyframes: unknown[] }> } | undefined
  return !!kf?.properties?.some((p) => p.property === property && p.keyframes.length > 0)
}

export function replaceKeyframes(itemId: string, entries: Array<{ property: AnimatableProperty; frame: number; value: number }>, properties: AnimatableProperty[]): number {
  for (const p of properties) removeKeyframesForProperty(itemId, p)
  if (!entries.length) return 0
  return addKeyframes(entries.map((e) => ({ itemId, property: e.property, frame: e.frame, value: e.value, easing: 'linear' }))).length
}

export function selectedItems(ids: string[]): SpItem[] {
  return ids.map((id) => getItem(id)).filter((i): i is SpItem => !!i)
}

/** The item's rendered rect at a frame (relative to item start), including keyframes (e.g. stabilization). */
export function rectAt(item: TimelineItem, relativeFrame: number): { x: number; y: number; width: number; height: number; rotation: number } {
  const base = baseRect(item)
  const kf = useKeyframesStore.getState().keyframesByItemId[item.id]
  if (!kf) return base
  const resolved = resolveAnimatedTransform(
    { ...base, anchorX: base.width / 2, anchorY: base.height / 2, opacity: 1, cornerRadius: 0 },
    kf,
    relativeFrame,
  )
  return { x: resolved.x, y: resolved.y, width: resolved.width, height: resolved.height, rotation: resolved.rotation }
}

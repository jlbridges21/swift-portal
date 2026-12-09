/**
 * Construction progress bar: three linked layers (background track, fill, "60% complete"
 * label) that share `sp.progressId`. Edits from the Properties panel keep them in step:
 * percentage, colors, and the grow-from-zero animation of the fill.
 */

import type { ShapeItem, TextItem } from '@/types/timeline'
import { useItemsStore } from '@/features/timeline/stores/items-store'
import { addKeyframes, removeKeyframesForProperty, updateItem } from '@/features/timeline/stores/timeline-actions'
import type { SpItem } from './clip-context'

export interface ProgressInfo {
  progressId: string
  /** Left edge of the bar (canvas coordinates, centered origin) */
  left: number
  width: number
  pct: number
  animate: boolean
}

type ProgressSp = { progressId?: string; progressPart?: 'track' | 'fill' | 'label'; progress?: ProgressInfo }

/** Frames the fill takes to grow, starting shortly after the bar fades in. */
export const PROGRESS_ANIM_START = 6
export const PROGRESS_ANIM_FRAMES = 36

export function progressKeyframes(info: ProgressInfo, durationInFrames: number) {
  const finalW = Math.max(1, (info.width * info.pct) / 100)
  const start = Math.min(PROGRESS_ANIM_START, Math.max(0, durationInFrames - 2))
  const end = Math.min(start + PROGRESS_ANIM_FRAMES, Math.max(start + 1, durationInFrames - 1))
  return [
    { property: 'width' as const, frame: start, value: 1 },
    { property: 'x' as const, frame: start, value: info.left + 0.5 },
    { property: 'width' as const, frame: end, value: finalW },
    { property: 'x' as const, frame: end, value: info.left + finalW / 2 },
  ]
}

export function progressParts(progressId: string): { track?: ShapeItem; fill?: ShapeItem; label?: TextItem } {
  const items = useItemsStore.getState().items as Array<SpItem & { sp?: ProgressSp }>
  const out: { track?: ShapeItem; fill?: ShapeItem; label?: TextItem } = {}
  for (const i of items) {
    if (i.sp?.progressId !== progressId) continue
    if (i.sp.progressPart === 'track') out.track = i as unknown as ShapeItem
    if (i.sp.progressPart === 'fill') out.fill = i as unknown as ShapeItem
    if (i.sp.progressPart === 'label') out.label = i as unknown as TextItem
  }
  return out
}

export function progressInfoOf(item: SpItem | undefined): ProgressInfo | null {
  const sp = item?.sp as ProgressSp | undefined
  if (!sp?.progressId) return null
  const fill = progressParts(sp.progressId).fill as (ShapeItem & { sp?: ProgressSp }) | undefined
  return fill?.sp?.progress ?? null
}

/** Percentage and/or animation change: resize the fill, rewrite its keyframes and the label. */
export function setProgress(progressId: string, patch: { pct?: number; animate?: boolean }): void {
  const { fill, label } = progressParts(progressId)
  const current = (fill as (ShapeItem & { sp?: ProgressSp }) | undefined)?.sp?.progress
  if (!fill || !current) return
  const info: ProgressInfo = {
    ...current,
    ...(patch.pct !== undefined ? { pct: Math.max(0, Math.min(100, Math.round(patch.pct))) } : {}),
    ...(patch.animate !== undefined ? { animate: patch.animate } : {}),
  }
  const finalW = Math.max(1, (info.width * info.pct) / 100)
  updateItem(fill.id, {
    label: `Progress ${info.pct}%`,
    transform: { ...(fill.transform ?? { y: 0, height: 10, rotation: 0, opacity: 1 }), x: info.left + finalW / 2, width: finalW },
    sp: { ...((fill as unknown as SpItem).sp ?? {}), progress: info },
  } as Partial<ShapeItem>)
  removeKeyframesForProperty(fill.id, 'width')
  removeKeyframesForProperty(fill.id, 'x')
  if (info.animate) {
    addKeyframes(progressKeyframes(info, fill.durationInFrames).map((k) => ({ ...k, itemId: fill.id, easing: 'ease-out' as const })))
  }
  if (label && patch.pct !== undefined) {
    const upper = label.text === label.text.toUpperCase()
    const text = `${info.pct}% complete`
    updateItem(label.id, { text: upper ? text.toUpperCase() : text } as Partial<TextItem>)
  }
}

export function setProgressColor(progressId: string, part: 'track' | 'fill' | 'label', color: string): void {
  const parts = progressParts(progressId)
  const item = parts[part]
  if (!item) return
  if (part === 'label') updateItem(item.id, { color } as Partial<TextItem>)
  else updateItem(item.id, { fillColor: color } as Partial<ShapeItem>)
}

/**
 * Progress bars generated before the layers were linked (labels "Progress track",
 * "Progress 60%", "Progress label"): link the three overlapping layers so the panel
 * can edit them. Returns the new progressId, or null when nothing matched.
 */
export function adoptLegacyProgress(selected: SpItem): string | null {
  const sp = selected.sp as (ProgressSp & { overlay?: string }) | undefined
  if (sp?.overlay !== 'progress-bar' || sp.progressId) return null
  const items = useItemsStore.getState().items as Array<SpItem & { sp?: ProgressSp & { overlay?: string } }>
  const group = items.filter(
    (i) =>
      i.sp?.overlay === 'progress-bar' &&
      !i.sp.progressId &&
      i.from < selected.from + selected.durationInFrames &&
      i.from + i.durationInFrames > selected.from,
  )
  const shapes = group.filter((i) => i.type === 'shape') as unknown as ShapeItem[]
  const label = group.find((i) => i.type === 'text') as unknown as TextItem | undefined
  if (shapes.length < 2) return null
  // By layer name first ("Progress track" / "Progress 60%"); width only as a fallback,
  // since some older bars drew the track over just the unfilled part.
  const byWidth = [...shapes].sort((a, b) => (b.transform?.width ?? 0) - (a.transform?.width ?? 0))
  const track = shapes.find((i) => /track|background/i.test(i.label ?? '')) ?? byWidth[0]!
  const fill = shapes.find((i) => i !== track && /\d\s*%/.test(i.label ?? '')) ?? byWidth.find((i) => i !== track)!
  const pctFromText = (label?.text ?? fill.label ?? '').match(/(\d+(?:\.\d+)?)\s*%/)
  // Older bars drew the track over only the unfilled part: the full bar spans both shapes.
  const tx = track.transform ?? { x: 0, width: 0 }
  const fx = fill.transform ?? { x: 0, width: 0 }
  const left = Math.min((tx.x ?? 0) - (tx.width ?? 0) / 2, (fx.x ?? 0) - (fx.width ?? 0) / 2)
  const right = Math.max((tx.x ?? 0) + (tx.width ?? 0) / 2, (fx.x ?? 0) + (fx.width ?? 0) / 2)
  const width = Math.max(1, right - left)
  const pct = pctFromText ? Math.round(Number(pctFromText[1])) : Math.round(((fx.width ?? 0) / width) * 100)
  const progressId = crypto.randomUUID()
  updateItem(track.id, {
    label: 'Progress background',
    transform: { ...(track.transform ?? { y: 0, height: 10, rotation: 0, opacity: 1 }), x: left + width / 2, width },
    sp: { ...((track as unknown as SpItem).sp ?? {}), progressId, progressPart: 'track' },
  } as Partial<ShapeItem>)
  updateItem(fill.id, {
    sp: { ...((fill as unknown as SpItem).sp ?? {}), progressId, progressPart: 'fill', progress: { progressId, left, width, pct, animate: false } },
  } as Partial<ShapeItem>)
  if (label) {
    updateItem(label.id, { sp: { ...((label as unknown as SpItem).sp ?? {}), progressId, progressPart: 'label' } } as Partial<TextItem>)
  }
  setProgress(progressId, { pct })
  return progressId
}

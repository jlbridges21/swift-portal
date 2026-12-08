/**
 * Property boundaries and ground-anchored graphics.
 *
 *  1. "Draw boundary" adds an editable closed path (full-canvas shape) over the clip at
 *     the playhead; the user drags the corners onto the land (FreeCut's path editor).
 *  2. "Track" maps the polygon from canvas space into the clip's source frame, tracks
 *     it with the planar tracker (both directions from the playhead), and writes
 *     per-vertex keyframes (pathVertex:i:position*), one per timeline frame.
 *  3. Frames where tracking confidence is low are reported (and can be hidden with
 *     opacity keyframes) — Studio never shows an untracked outline as if it were
 *     attached to the ground.
 *  Labels/pins/text can follow the tracked boundary's centroid.
 *
 *  These are visual annotations drawn by the user, not surveyed legal boundaries.
 */

import type { AnimatableProperty } from '@/types/keyframe'
import type { MaskVertex } from '@/types/masks'
import type { ShapeItem, TimelineItem, VideoItem, TextItem } from '@/types/timeline'
import { useItemsStore } from '@/features/timeline/stores/items-store'
import { usePlaybackStore } from '@/shared/state/playback'
import { addItem, setTracks, updateItem } from '@/features/timeline/stores/timeline-actions'
import { createClassicTrack } from '@/features/timeline/utils/classic-tracks'
import { runCv } from '../cv/cv-client'
import type { CvResponse } from '../cv/cv-worker'
import type { Point } from '../cv/features'
import { canvasSize } from '../timeline-helpers'
import { baseRect, getItem, mediaFileFor, rectAt, replaceKeyframes, setSp, sourceRange, sourceTimeAt, type SpItem } from './clip-context'

export interface BoundaryStyle {
  color: string
  width: number
  fillOpacity: number
  dashed: boolean
  glow: boolean
}

export const DEFAULT_BOUNDARY_STYLE: BoundaryStyle = { color: '#facc15', width: 4, fillOpacity: 0.16, dashed: false, glow: false }

function hexToRgba(hex: string, alpha: number): string {
  const n = parseInt(hex.replace('#', ''), 16)
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`
}

/** A video track above `trackId` that is free for [from, from+duration); otherwise a new top track. */
function freeTrackAbove(trackId: string, from: number, duration: number): string {
  const tracks = useItemsStore.getState().tracks
  const items = useItemsStore.getState().items as TimelineItem[]
  const base = tracks.find((t) => t.id === trackId)
  const candidates = tracks.filter((t) => (t.kind ?? 'video') === 'video' && !t.isGroup && base && t.order < base.order).sort((a, b) => b.order - a.order)
  for (const t of candidates) {
    const busy = items.some((i) => i.trackId === t.id && i.from < from + duration && i.from + i.durationInFrames > from)
    if (!busy && !t.locked) return t.id
  }
  const orders = tracks.map((t) => t.order)
  const track = createClassicTrack({ tracks, kind: 'video', order: Math.min(0, ...orders) - 1 })
  setTracks([...tracks, track])
  return track.id
}

/** The video clip under a graphic at a timeline frame (lower track, overlapping time). */
export function videoUnder(item: TimelineItem, frame: number): VideoItem | null {
  const tracks = useItemsStore.getState().tracks
  const order = new Map(tracks.map((t) => [t.id, t.order]))
  const myOrder = order.get(item.trackId) ?? 0
  const candidates = (useItemsStore.getState().items as TimelineItem[]).filter(
    (i) => i.type === 'video' && i.from <= frame && i.from + i.durationInFrames > frame && (order.get(i.trackId) ?? 0) > myOrder,
  ) as VideoItem[]
  return candidates.sort((a, b) => (order.get(a.trackId) ?? 0) - (order.get(b.trackId) ?? 0))[0] ?? null
}

export function drawBoundary(videoItemId: string, style: BoundaryStyle = DEFAULT_BOUNDARY_STYLE): string {
  const video = getItem(videoItemId)
  if (!video || video.type !== 'video') throw new Error('Select an aerial video clip first.')
  const { width: W, height: H } = canvasSize()
  // A free track, so the outline starts and ends exactly with its clip.
  const trackId = freeTrackAbove(video.trackId, video.from, video.durationInFrames)
  const id = crypto.randomUUID()
  const vertices: MaskVertex[] = [
    [0.33, 0.36],
    [0.67, 0.33],
    [0.71, 0.66],
    [0.3, 0.69],
  ].map(([x, y]) => ({ position: [x!, y!], inHandle: [0, 0], outHandle: [0, 0], tangentMode: 'corner' }))
  addItem({
    id,
    type: 'shape',
    shapeType: 'path',
    pathVertices: vertices,
    pathClosed: true,
    trackId,
    from: video.from,
    durationInFrames: video.durationInFrames,
    label: 'Property boundary',
    fillColor: hexToRgba(style.color, style.fillOpacity),
    fillEnabled: style.fillOpacity > 0,
    strokeColor: style.color,
    strokeWidth: style.width * (Math.min(W, H) / 1080),
    strokeLineJoin: 'round',
    strokeLineCap: 'round',
    ...(style.dashed ? { strokeDashArray: [18, 12] } : {}),
    transform: { x: 0, y: 0, width: W, height: H, rotation: 0, opacity: 1 },
    sp: { overlay: 'boundary', trackable: true },
  } as ShapeItem & { sp: unknown })
  return id
}

export function styleBoundary(shapeId: string, style: Partial<BoundaryStyle>): void {
  const item = getItem(shapeId) as (ShapeItem & SpItem) | null
  if (!item) return
  const { width: W, height: H } = canvasSize()
  const updates: Partial<ShapeItem> & Record<string, unknown> = {}
  if (style.color !== undefined) {
    updates.strokeColor = style.color
    const alpha = style.fillOpacity ?? (Number(/,([\d.]+)\)$/.exec(item.fillColor ?? '')?.[1]) || 0.16)
    updates.fillColor = hexToRgba(style.color, alpha)
  }
  if (style.fillOpacity !== undefined) {
    updates.fillColor = hexToRgba(style.color ?? item.strokeColor ?? '#facc15', style.fillOpacity)
    updates.fillEnabled = style.fillOpacity > 0
  }
  if (style.width !== undefined) updates.strokeWidth = style.width * (Math.min(W, H) / 1080)
  if (style.dashed !== undefined) updates.strokeDashArray = style.dashed ? [18, 12] : undefined
  updateItem(shapeId, updates as Partial<TimelineItem>)
}

/** Animated reveal: the outline draws itself over `seconds` from the boundary's start. */
export function addRevealAnimation(shapeId: string, seconds = 1.5): void {
  const { fps } = canvasSize()
  replaceKeyframes(
    shapeId,
    [
      { property: 'trimPathEnd', frame: 0, value: 0 },
      { property: 'trimPathEnd', frame: Math.round(seconds * fps), value: 100 },
    ],
    ['trimPathEnd'],
  )
}

type Rect = { x: number; y: number; width: number; height: number; rotation: number }

/** Canvas px → source-analysis px for a video item drawn with `rect` (rotation about its centre). */
function canvasToSource(p: Point, rect: Rect, aw: number, ah: number): Point {
  const { width: W, height: H } = canvasSize()
  const cx = W / 2 + rect.x
  const cy = H / 2 + rect.y
  const t = (-rect.rotation * Math.PI) / 180
  const dx = p.x - cx
  const dy = p.y - cy
  const lx = dx * Math.cos(t) - dy * Math.sin(t)
  const ly = dx * Math.sin(t) + dy * Math.cos(t)
  return { x: (lx / rect.width + 0.5) * aw, y: (ly / rect.height + 0.5) * ah }
}

/** Source-analysis px → canvas px (inverse of canvasToSource). */
function sourceToCanvas(p: Point, rect: Rect, aw: number, ah: number): Point {
  const { width: W, height: H } = canvasSize()
  const lx = (p.x / aw - 0.5) * rect.width
  const ly = (p.y / ah - 0.5) * rect.height
  const t = (rect.rotation * Math.PI) / 180
  return { x: W / 2 + rect.x + lx * Math.cos(t) - ly * Math.sin(t), y: H / 2 + rect.y + lx * Math.sin(t) + ly * Math.cos(t) }
}

export interface TrackReport {
  trackedFrames: number
  totalFrames: number
  lowConfidence: Array<[number, number]>
}

/**
 * Track a boundary (path shape) or a single graphic (pin/label/text) through the clip
 * beneath it, using the playhead frame as the reference the user aligned.
 */
export async function trackGraphic(
  itemId: string,
  options: { hideUnreliable: boolean },
  hooks?: { onProgress?: (pct: number) => void; signal?: AbortSignal },
): Promise<TrackReport> {
  const item = getItem(itemId)
  if (!item) throw new Error('Select the boundary or graphic to track.')
  const { width: W, height: H, fps } = canvasSize()
  const playhead = usePlaybackStore.getState().currentFrame
  const refFrame = Math.min(item.from + item.durationInFrames - 1, Math.max(item.from, playhead))
  const video = videoUnder(item, refFrame)
  if (!video) throw new Error('Place the graphic over a video clip (on a track above it).')
  // Use the clip's rendered transform at each frame (stabilization, leveling, zoom keyframes).
  const refRect = rectAt(video, refFrame - video.from)
  const file = await mediaFileFor(video)

  // Polygon in canvas px at the reference frame.
  const isPath = item.type === 'shape' && (item as ShapeItem).shapeType === 'path' && (item as ShapeItem).pathVertices?.length
  const shapeRect = baseRect(item)
  let canvasPoly: Point[]
  if (isPath) {
    const left = W / 2 + shapeRect.x - shapeRect.width / 2
    const top = H / 2 + shapeRect.y - shapeRect.height / 2
    canvasPoly = (item as ShapeItem).pathVertices!.map((v) => ({ x: left + v.position[0] * shapeRect.width, y: top + v.position[1] * shapeRect.height }))
  } else {
    // Single anchor (pin / label): track a small patch around its centre.
    const cx = W / 2 + shapeRect.x
    const cy = H / 2 + shapeRect.y
    const r = Math.min(W, H) * 0.08
    canvasPoly = [{ x: cx - r, y: cy - r }, { x: cx + r, y: cy - r }, { x: cx + r, y: cy + r }, { x: cx - r, y: cy + r }]
  }

  const { start, end } = sourceRange(video)
  const overlapStart = Math.max(item.from, video.from)
  const overlapEnd = Math.min(item.from + item.durationInFrames, video.from + video.durationInFrames)
  const srcStart = Math.min(sourceTimeAt(video, overlapStart - video.from), sourceTimeAt(video, overlapEnd - 1 - video.from))
  const srcEnd = Math.max(sourceTimeAt(video, overlapStart - video.from), sourceTimeAt(video, overlapEnd - 1 - video.from))
  const refTime = sourceTimeAt(video, refFrame - video.from)
  const probeW = 480
  const aspect = (video.sourceHeight ?? 1080) / (video.sourceWidth ?? 1920)
  const ah = Math.round(probeW * aspect) & ~1
  const sourcePoly = canvasPoly.map((p) => canvasToSource(p, refRect, probeW, ah))

  const res = await runCv<Extract<CvResponse, { type: 'track-result' }>>(
    { type: 'track', file, start: Math.max(start, srcStart - 0.05), end: Math.min(end + 0.05, srcEnd + 0.05), maxWidth: probeW, refTime, polygon: sourcePoly },
    { onProgress: (d, t) => hooks?.onProgress?.(Math.min(99, Math.round((d / Math.max(1, t)) * 100))), signal: hooks?.signal },
  )
  const scaleX = probeW / res.width
  const scaleY = ah / res.height

  const entries: Array<{ property: AnimatableProperty; frame: number; value: number }> = []
  // Confidence is noisy frame to frame; judge reliability on a 7-frame running median
  // and only flag sustained spans (≥ 6 frames). Hiding single frames would flicker.
  const smoothConf = res.frames.map((_, i) => {
    const win = res.frames.slice(Math.max(0, i - 3), i + 4).map((fr) => (fr.polygon ? fr.confidence : 0)).sort((a, b) => a - b)
    return win[Math.floor(win.length / 2)] ?? 0
  })
  const lowRaw: Array<[number, number]> = []
  let tracked = 0
  let ti = 0
  for (let f = overlapStart; f < overlapEnd; f += 1) {
    const t = sourceTimeAt(video, f - video.from)
    while (ti < res.times.length - 1 && Math.abs(res.times[ti + 1]! - t) <= Math.abs(res.times[ti]! - t)) ti += 1
    const frameResult = res.frames[ti]
    const rel = f - item.from
    if (!frameResult?.polygon || (smoothConf[ti] ?? 0) < 0.3) {
      const lastLow = lowRaw[lowRaw.length - 1]
      if (lastLow && lastLow[1] === rel - 1) lastLow[1] = rel
      else lowRaw.push([rel, rel])
      if (!frameResult?.polygon) continue
    }
    tracked += 1
    const frameRect = rectAt(video, f - video.from)
    const canvasPts = frameResult.polygon.map((p) => sourceToCanvas({ x: p.x * scaleX, y: p.y * scaleY }, frameRect, probeW, ah))
    if (isPath) {
      const left = W / 2 + shapeRect.x - shapeRect.width / 2
      const top = H / 2 + shapeRect.y - shapeRect.height / 2
      canvasPts.forEach((p, i) => {
        entries.push(
          { property: `pathVertex:${i}:positionX` as AnimatableProperty, frame: rel, value: (p.x - left) / shapeRect.width },
          { property: `pathVertex:${i}:positionY` as AnimatableProperty, frame: rel, value: (p.y - top) / shapeRect.height },
        )
      })
    } else {
      const cx = canvasPts.reduce((s, p) => s + p.x, 0) / canvasPts.length
      const cy = canvasPts.reduce((s, p) => s + p.y, 0) / canvasPts.length
      entries.push({ property: 'x', frame: rel, value: cx - W / 2 }, { property: 'y', frame: rel, value: cy - H / 2 })
    }
  }
  const low = lowRaw.filter(([a, b]) => b - a + 1 >= 6)
  if (tracked === 0) throw new Error('Tracking failed: there is not enough ground detail in this area. Try a larger outline or a different reference frame.')

  const props: AnimatableProperty[] = isPath
    ? (item as ShapeItem).pathVertices!.flatMap((_, i) => [`pathVertex:${i}:positionX`, `pathVertex:${i}:positionY`] as AnimatableProperty[])
    : ['x', 'y']
  replaceKeyframes(itemId, entries, props)
  if (options.hideUnreliable && low.length) {
    const fade: Array<{ property: AnimatableProperty; frame: number; value: number }> = []
    const lastFrame = item.durationInFrames - 1
    for (const [a, b] of low) {
      fade.push({ property: 'opacity', frame: Math.max(0, a - 1), value: 1 }, { property: 'opacity', frame: a, value: 0 }, { property: 'opacity', frame: b, value: 0 }, { property: 'opacity', frame: Math.min(lastFrame, b + 1), value: 1 })
    }
    replaceKeyframes(itemId, fade, ['opacity'])
  }
  setSp(itemId, { track: { referenceFrame: refFrame - item.from, lowConfidence: low, videoItemId: video.id } })
  void fps
  return { trackedFrames: tracked, totalFrames: overlapEnd - overlapStart, lowConfidence: low }
}

export function resetTracking(itemId: string): void {
  const item = getItem(itemId) as (ShapeItem & SpItem) | null
  if (!item) return
  const props: AnimatableProperty[] =
    item.type === 'shape' && item.shapeType === 'path'
      ? (item.pathVertices ?? []).flatMap((_, i) => [`pathVertex:${i}:positionX`, `pathVertex:${i}:positionY`] as AnimatableProperty[])
      : ['x', 'y']
  replaceKeyframes(item.id, [], [...props, 'opacity'])
  setSp(item.id, { track: undefined })
}

/** A text label (acreage / property name) that follows a tracked boundary's centre. */
export function addFollowingLabel(boundaryId: string, text: string): string | null {
  const boundary = getItem(boundaryId) as (ShapeItem & SpItem) | null
  if (!boundary) return null
  const { width: W, height: H } = canvasSize()
  const tracks = useItemsStore.getState().tracks
  const orders = tracks.map((t) => t.order)
  const track = createClassicTrack({ tracks, kind: 'video', order: Math.min(0, ...orders) - 1 })
  setTracks([...tracks, track])
  const id = crypto.randomUUID()
  const k = Math.min(W, H) / 1080
  addItem({
    id,
    type: 'text',
    trackId: track.id,
    from: boundary.from,
    durationInFrames: boundary.durationInFrames,
    label: 'Boundary label',
    text,
    fontFamily: 'Montserrat',
    fontSize: Math.round(40 * k),
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    verticalAlign: 'middle',
    backgroundColor: 'rgba(0,0,0,0.5)',
    backgroundRadius: Math.round(8 * k),
    textPadding: Math.round(12 * k),
    transform: { x: 0, y: 0, width: W * 0.3, height: 80 * k, rotation: 0, opacity: 1 },
    sp: { overlay: 'acreage-label', trackable: true },
  } as TextItem & { sp: unknown })
  // Follow the boundary centroid frame by frame (computed from its vertex keyframes).
  void import('@/features/timeline/stores/keyframes-store').then(({ useKeyframesStore }) => {
    const kf = useKeyframesStore.getState().keyframesByItemId[boundaryId]
    if (!kf) return
    const verts = boundary.pathVertices ?? []
    const byFrame = new Map<number, { sx: number; sy: number; n: number }>()
    for (const prop of kf.properties) {
      const m = /^pathVertex:(\d+):position([XY])$/.exec(prop.property)
      if (!m) continue
      for (const key of prop.keyframes) {
        const e = byFrame.get(key.frame) ?? { sx: 0, sy: 0, n: 0 }
        if (m[2] === 'X') {
          e.sx += key.value
          e.n += 1
        } else e.sy += key.value
        byFrame.set(key.frame, e)
      }
    }
    const entries: Array<{ property: AnimatableProperty; frame: number; value: number }> = []
    for (const [frame, e] of byFrame) {
      if (e.n !== verts.length) continue
      entries.push({ property: 'x', frame, value: (e.sx / e.n - 0.5) * W }, { property: 'y', frame, value: (e.sy / e.n - 0.5) * H })
    }
    replaceKeyframes(id, entries, ['x', 'y'])
  })
  return id
}

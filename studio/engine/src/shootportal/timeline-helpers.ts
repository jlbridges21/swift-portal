/**
 * Small helpers for Studio panels that act on the live editor timeline. All edits go
 * through FreeCut's timeline actions, so they join the normal undo/redo history.
 */

import type { MediaMetadata } from '@/types/storage'
import type { AudioItem, ImageItem, TimelineItem, TimelineTrack, VideoItem } from '@/types/timeline'
import { useItemsStore } from '@/features/timeline/stores/items-store'
import { useTimelineSettingsStore } from '@/features/timeline/stores/timeline-settings-store'
import { addItem, addItems, removeItems, setTracks, updateItem } from '@/features/timeline/stores/timeline-actions'
import { createClassicTrack } from '@/features/timeline/utils/classic-tracks'
import { useProjectStore } from '@/features/projects/stores/project-store'
import { usePlaybackStore } from '@/shared/state/playback'
import { DEFAULT_PROJECT_HEIGHT, DEFAULT_PROJECT_WIDTH } from '@/shared/projects/defaults'

export function canvasSize(): { width: number; height: number; fps: number } {
  const project = useProjectStore.getState().currentProject
  return {
    width: project?.metadata.width ?? DEFAULT_PROJECT_WIDTH,
    height: project?.metadata.height ?? DEFAULT_PROJECT_HEIGHT,
    fps: useTimelineSettingsStore.getState().fps || project?.metadata.fps || 30,
  }
}

export async function refreshMediaLibrary(): Promise<void> {
  const { useMediaLibraryStore } = await import('@/features/media-library/stores/media-library-store')
  const store = useMediaLibraryStore.getState() as unknown as { loadMediaItems?: () => Promise<void> }
  await store.loadMediaItems?.()
}

function ensureTrack(kind: 'video' | 'audio'): string {
  const tracks = useItemsStore.getState().tracks as TimelineTrack[]
  const existing = tracks
    .filter((t) => (t.kind ?? 'video') === kind && !t.isGroup)
    .sort((a, b) => (kind === 'video' ? b.order - a.order : a.order - b.order))[0]
  if (existing) return existing.id
  const orders = tracks.map((t) => t.order)
  const order = kind === 'video' ? Math.min(0, ...orders) - 1 : Math.max(0, ...orders) + 1
  const track = createClassicTrack({ tracks, kind, order })
  setTracks([...tracks, track])
  return track.id
}

/**
 * A video track with nothing in [from, to), topmost first; creates a new top track when
 * every track is busy (items on one track can't overlap).
 */
export function freeVideoTrack(from: number, to: number): string {
  const tracks = useItemsStore.getState().tracks as TimelineTrack[]
  const items = useItemsStore.getState().items as TimelineItem[]
  const free = tracks
    .filter((t) => (t.kind ?? 'video') === 'video' && !t.isGroup)
    .sort((a, b) => a.order - b.order)
    .find((t) => !items.some((i) => i.trackId === t.id && i.from < to && i.from + i.durationInFrames > from))
  if (free) return free.id
  const orders = tracks.map((t) => t.order)
  const track = createClassicTrack({ tracks, kind: 'video', order: Math.min(0, ...orders) - 1 })
  setTracks([...tracks, track])
  return track.id
}

function trackEnd(trackId: string): number {
  return (useItemsStore.getState().items as TimelineItem[])
    .filter((i) => i.trackId === trackId)
    .reduce((max, i) => Math.max(max, i.from + i.durationInFrames), 0)
}

function fitTransform(width: number, height: number) {
  const canvas = canvasSize()
  if (!width || !height) return undefined
  const scale = Math.max(canvas.width / width, canvas.height / height)
  return { x: 0, y: 0, width: width * scale, height: height * scale, rotation: 0, opacity: 1 }
}

/** Append clips to the end of the main footage track (photos get 4 s each). */
export async function appendMediaToTimeline(media: MediaMetadata[]): Promise<void> {
  const { fps } = canvasSize()
  const trackId = ensureTrack('video')
  let from = trackEnd(trackId)
  const items: TimelineItem[] = []
  for (const m of media) {
    if (m.mimeType.startsWith('audio/')) {
      await addMusicToTimeline(m, { replace: false })
      continue
    }
    if (m.mimeType.startsWith('image/')) {
      const duration = Math.round(4 * fps)
      items.push({
        id: crypto.randomUUID(),
        type: 'image',
        trackId,
        from,
        durationInFrames: duration,
        label: m.fileName,
        mediaId: m.id,
        src: '',
        sourceWidth: m.width || undefined,
        sourceHeight: m.height || undefined,
        transform: fitTransform(m.width, m.height),
      } as ImageItem)
      from += duration
      continue
    }
    const srcFps = m.fps || fps
    const sourceEnd = Math.max(1, Math.round(m.duration * srcFps))
    const durationInFrames = Math.max(1, Math.round((sourceEnd * fps) / srcFps))
    items.push({
      id: crypto.randomUUID(),
      type: 'video',
      trackId,
      from,
      durationInFrames,
      label: m.fileName,
      mediaId: m.id,
      src: '',
      volume: 0,
      sourceStart: 0,
      sourceEnd,
      sourceDuration: sourceEnd,
      sourceFps: srcFps,
      speed: 1,
      sourceWidth: m.width || undefined,
      sourceHeight: m.height || undefined,
      transform: fitTransform(m.width, m.height),
    } as VideoItem)
    from += durationInFrames
  }
  if (items.length) addItems(items)
}

/** Place music from frame 0 (or the playhead), optionally replacing the current soundtrack. */
export async function addMusicToTimeline(
  media: MediaMetadata,
  options: { replace: boolean; atPlayhead?: boolean; volumeDb?: number },
): Promise<string> {
  const { fps } = canvasSize()
  const items = useItemsStore.getState().items as Array<TimelineItem & { sp?: { music?: boolean } }>
  if (options.replace) {
    const existing = items.filter((i) => i.type === 'audio' && i.sp?.music).map((i) => i.id)
    if (existing.length) removeItems(existing)
  }
  const trackId = ensureTrack('audio')
  const videoEnd = items.filter((i) => i.type !== 'audio').reduce((m, i) => Math.max(m, i.from + i.durationInFrames), 0)
  const from = options.atPlayhead ? usePlaybackStore.getState().currentFrame : 0
  const total = Math.round(media.duration * fps)
  const durationInFrames = Math.max(1, Math.min(total, videoEnd > from ? videoEnd - from : total))
  const id = crypto.randomUUID()
  const item: AudioItem & { sp: unknown } = {
    id,
    type: 'audio',
    trackId,
    from,
    durationInFrames,
    label: media.fileName,
    mediaId: media.id,
    src: '',
    volume: options.volumeDb ?? -6,
    sourceStart: 0,
    sourceEnd: durationInFrames,
    sourceDuration: total,
    sourceFps: fps,
    speed: 1,
    audioFadeIn: 0.2,
    audioFadeOut: Math.min(2.5, durationInFrames / fps / 4),
    sp: { music: true },
  }
  addItem(item)
  return id
}

export function itemsWithSp<T extends Record<string, unknown>>(predicate: (sp: T) => boolean): Array<TimelineItem & { sp: T }> {
  return (useItemsStore.getState().items as Array<TimelineItem & { sp?: T }>).filter(
    (i): i is TimelineItem & { sp: T } => !!i.sp && predicate(i.sp),
  )
}

export { updateItem, removeItems }

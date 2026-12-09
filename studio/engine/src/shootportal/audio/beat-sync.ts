/**
 * Music synchronization inside the editor: decode a music item locally, detect beats,
 * show them as timeline markers, and move footage cut points onto beats.
 */

import type { TimelineItem, VideoItem, ImageItem } from '@/types/timeline'
import { useItemsStore } from '@/features/timeline/stores/items-store'
import { addMarker, removeMarker, updateItem } from '@/features/timeline/stores/timeline-actions'
import { useMarkersStore } from '@/features/timeline/stores/markers-store'
import { analyzeBeats, snapToBeat, type BeatAnalysis } from './beats'
import { canvasSize } from '../timeline-helpers'

const cache = new Map<string, Promise<BeatAnalysis>>()
const BEAT_MARKER_COLOR = '#22d3ee'
const DOWNBEAT_MARKER_COLOR = '#f59e0b'

export async function decodeForAnalysis(blob: Blob): Promise<{ channels: Float32Array[]; sampleRate: number }> {
  const buffer = await blob.arrayBuffer()
  // Decode at a low rate: plenty for onset detection and 4x less memory.
  const ctx = new OfflineAudioContext(1, 1, 22050)
  const audio = await ctx.decodeAudioData(buffer)
  const channels: Float32Array[] = []
  for (let c = 0; c < Math.min(2, audio.numberOfChannels); c += 1) channels.push(audio.getChannelData(c))
  return { channels, sampleRate: audio.sampleRate }
}

export function beatsForMedia(mediaId: string): Promise<BeatAnalysis> {
  let pending = cache.get(mediaId)
  if (!pending) {
    pending = (async () => {
      const { mediaLibraryService } = await import('@/features/media-library/services/media-library-service')
      const blob = await mediaLibraryService.getMediaFile(mediaId)
      if (!blob) throw new Error('The music file is not available on this computer.')
      const { channels, sampleRate } = await decodeForAnalysis(blob)
      return analyzeBeats(channels, sampleRate)
    })()
    cache.set(mediaId, pending)
    pending.catch(() => cache.delete(mediaId))
  }
  return pending
}

type MusicItem = TimelineItem & { type: 'audio'; sourceStart?: number; sourceFps?: number; sp?: { music?: boolean } }

export function findMusicItem(): MusicItem | null {
  const items = useItemsStore.getState().items as MusicItem[]
  return items.find((i) => i.type === 'audio' && i.sp?.music) ?? items.find((i) => i.type === 'audio') ?? null
}

/** Beat times on the timeline (seconds) for a music item, honoring its trim and position. */
export function timelineBeats(analysis: BeatAnalysis, item: MusicItem): { beats: number[]; downbeats: number[] } {
  const { fps } = canvasSize()
  const offset = (item.sourceStart ?? 0) / (item.sourceFps ?? fps)
  const start = item.from / fps
  const end = (item.from + item.durationInFrames) / fps
  const map = (t: number) => start + (t - offset)
  const inRange = (t: number) => t >= start - 1e-3 && t <= end + 1e-3
  return { beats: analysis.beats.map(map).filter(inRange), downbeats: analysis.downbeats.map(map).filter(inRange) }
}

export function clearBeatMarkers(): void {
  const markers = useMarkersStore.getState().markers ?? []
  for (const m of markers) if (m.label === 'Beat' || m.label === 'Downbeat') removeMarker(m.id)
}

export function addBeatMarkers(beats: { beats: number[]; downbeats: number[] }, onlyDownbeats: boolean): number {
  clearBeatMarkers()
  const { fps } = canvasSize()
  const down = new Set(beats.downbeats.map((t) => Math.round(t * fps)))
  let count = 0
  for (const t of onlyDownbeats ? beats.downbeats : beats.beats) {
    const frame = Math.round(t * fps)
    addMarker(frame, down.has(frame) ? DOWNBEAT_MARKER_COLOR : BEAT_MARKER_COLOR, down.has(frame) ? 'Downbeat' : 'Beat')
    count += 1
  }
  return count
}

/**
 * Move footage cut points (on the main video track) onto beats.
 * intensity: 'subtle' snaps only nearby cuts (±25% of the shot) to any beat and
 * prefers downbeats; 'energetic' snaps every cut to the nearest beat.
 * Clips keep their order; each clip's source range is extended/shortened from its
 * end, never past the available footage.
 */
export function snapCutsToBeats(beats: { beats: number[]; downbeats: number[] }, intensity: 'subtle' | 'energetic'): number {
  const { fps } = canvasSize()
  const items = (useItemsStore.getState().items as TimelineItem[]).filter((i) => i.type === 'video' || i.type === 'image')
  if (items.length < 2) return 0
  const trackCounts = new Map<string, number>()
  for (const i of items) trackCounts.set(i.trackId, (trackCounts.get(i.trackId) ?? 0) + 1)
  const mainTrack = [...trackCounts.entries()].sort((a, b) => b[1] - a[1])[0]![0]
  const clips = items.filter((i) => i.trackId === mainTrack).sort((a, b) => a.from - b.from) as Array<VideoItem | ImageItem>
  let moved = 0
  let cursor = clips[0]!.from
  for (let i = 0; i < clips.length; i += 1) {
    const clip = clips[i]!
    const isLast = i === clips.length - 1
    let duration = clip.durationInFrames
    if (!isLast) {
      const cut = (cursor + duration) / fps
      const len = duration / fps
      const snapped = snapToBeat(cut, beats, {
        tolerance: intensity === 'energetic' ? Math.max(0.2, len * 0.45) : Math.max(0.12, len * 0.25),
        strength: 1,
        preferDownbeats: intensity === 'subtle',
      })
      let next = Math.max(Math.round(0.4 * fps), Math.round(snapped * fps) - cursor)
      if (clip.type === 'video') {
        const v = clip as VideoItem
        const srcFps = v.sourceFps ?? fps
        const speed = v.speed ?? 1
        const maxFrames = Math.floor((((v.sourceDuration ?? Infinity) - (v.sourceStart ?? 0)) * fps) / (srcFps * speed))
        next = Math.min(next, maxFrames)
      }
      if (next !== duration) moved += 1
      duration = next
    }
    const updates: Partial<VideoItem> = { from: cursor, durationInFrames: duration }
    if (clip.type === 'video') {
      const v = clip as VideoItem
      const srcFps = v.sourceFps ?? fps
      updates.sourceEnd = (v.sourceStart ?? 0) + Math.round((duration * (v.speed ?? 1) * srcFps) / fps)
    }
    updateItem(clip.id, updates as Partial<TimelineItem>)
    cursor += duration
  }
  return moved
}

/**
 * Media manifest: the device-independent description of every media record a
 * project uses, saved to the cloud next to the project document.
 *
 * FreeCut media records live in the local workspace and hold device-specific
 * references (file handles, OPFS paths). When a project is opened on another
 * device the records don't exist there, so the manifest lets Studio recreate
 * them with the same ids: ShootPortal-library, music and brand assets are
 * downloaded again automatically; footage that only ever lived on the other
 * computer is recreated as "missing" so FreeCut's relink flow can reconnect it.
 */

import type { MediaMetadata } from '@/types/storage'
import type { StudioMediaSource } from './host'

export const TAG_ASSET = 'sp-asset:'
export const TAG_MUSIC = 'sp-music:'
export const TAG_BRAND = 'sp-brand:'
export const TAG_BACKUP = 'sp-backup:'

export type PortableMediaMeta = Omit<
  MediaMetadata,
  | 'fileHandle'
  | 'opfsPath'
  | 'aiCaptions'
  | 'thumbnailId'
  | 'previewAudioOpfsPath'
  | 'previewAudioMimeType'
  | 'previewAudioConformedAt'
>

export interface ManifestEntry {
  source: StudioMediaSource
  meta: PortableMediaMeta
}

export type MediaManifest = Record<string, ManifestEntry>

function tagValue(tags: string[] | undefined, prefix: string): string | null {
  const tag = tags?.find((t) => t.startsWith(prefix))
  return tag ? tag.slice(prefix.length) : null
}

export function sourceFromMedia(media: MediaMetadata): StudioMediaSource {
  const assetId = tagValue(media.tags, TAG_ASSET)
  if (assetId) {
    return { kind: 'library', assetId, fileName: media.fileName, fileSize: media.fileSize }
  }
  const trackId = tagValue(media.tags, TAG_MUSIC)
  if (trackId) return { kind: 'music', trackId, fileName: media.fileName }
  const brandUrl = tagValue(media.tags, TAG_BRAND)
  if (brandUrl) return { kind: 'brand', url: brandUrl, fileName: media.fileName }
  const backupAssetId = tagValue(media.tags, TAG_BACKUP) ?? undefined
  return {
    kind: 'local',
    fileName: media.fileName,
    fileSize: media.fileSize,
    lastModified: media.fileLastModified,
    backupAssetId,
  }
}

const MAX_KEYFRAME_TIMESTAMPS = 4000

export function toPortableMeta(media: MediaMetadata): PortableMediaMeta {
  const {
    fileHandle: _fileHandle,
    opfsPath: _opfsPath,
    aiCaptions: _aiCaptions,
    thumbnailId: _thumbnailId,
    previewAudioOpfsPath: _p1,
    previewAudioMimeType: _p2,
    previewAudioConformedAt: _p3,
    ...rest
  } = media
  if (rest.keyframeTimestamps && rest.keyframeTimestamps.length > MAX_KEYFRAME_TIMESTAMPS) {
    rest.keyframeTimestamps = undefined
  }
  return rest
}

export function buildManifest(media: MediaMetadata[]): MediaManifest {
  const manifest: MediaManifest = {}
  for (const item of media) {
    manifest[item.id] = { source: sourceFromMedia(item), meta: toPortableMeta(item) }
  }
  return manifest
}

/** Media ids referenced by a FreeCut project document (main timeline + sub-compositions). */
export function referencedMediaIds(document: Record<string, unknown> | null): string[] {
  const ids = new Set<string>()
  const timeline = (document?.timeline ?? null) as {
    items?: Array<{ mediaId?: string }>
    compositions?: Array<{ items?: Array<{ mediaId?: string }> }>
  } | null
  for (const item of timeline?.items ?? []) if (item.mediaId) ids.add(item.mediaId)
  for (const comp of timeline?.compositions ?? []) {
    for (const item of comp.items ?? []) if (item.mediaId) ids.add(item.mediaId)
  }
  return [...ids]
}

export function isManifestEntry(value: unknown): value is ManifestEntry {
  if (!value || typeof value !== 'object') return false
  const entry = value as Partial<ManifestEntry>
  return (
    !!entry.source &&
    typeof entry.source === 'object' &&
    typeof (entry.source as { kind?: unknown }).kind === 'string' &&
    !!entry.meta &&
    typeof entry.meta === 'object' &&
    typeof (entry.meta as { id?: unknown }).id === 'string'
  )
}

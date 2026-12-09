/**
 * Bringing ShootPortal cloud media into the editor.
 *
 * Library footage is not duplicated in ShootPortal storage: Studio asks the
 * server for a short-lived signed URL (authorization happens there), streams
 * the file straight into this business's OPFS cache (never buffering it in JS
 * memory), and links the cached file into FreeCut exactly like a file on the
 * user's own drive. The cache can be cleared at any time; the timeline keeps a
 * `sp-asset:<id>` tag so the file is fetched again when needed.
 */

import { getWorkspaceRoot } from '@/infrastructure/storage/workspace-fs/root'
import { updateMedia } from '@/infrastructure/storage'
import { mediaLibraryService } from '@/features/media-library/services/media-library-service'
import type { MediaMetadata } from '@/types/storage'
import { hostApi } from './host'
import { TAG_ASSET, TAG_BRAND, TAG_MUSIC, type ManifestEntry } from './media-manifest'

export const CACHE_DIR = 'sp-cache'

export interface SignedSource {
  url: string
  fileName: string
  fileSize: number | null
  mimeType: string | null
}

export type DownloadProgress = (loaded: number, total: number | null) => void

function safeName(name: string): string {
  const cleaned = name.replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_').trim()
  return (cleaned || 'media').slice(0, 120)
}

async function cacheDir(segments: string[]): Promise<FileSystemDirectoryHandle> {
  const root = getWorkspaceRoot()
  if (!root) throw new Error('Studio storage is not ready yet.')
  let dir = await root.getDirectoryHandle(CACHE_DIR, { create: true })
  for (const segment of segments) {
    dir = await dir.getDirectoryHandle(segment.replace(/[^a-zA-Z0-9_-]/g, '_'), { create: true })
  }
  return dir
}

/** Returns the cached file if a complete copy already exists. */
async function findCached(
  dir: FileSystemDirectoryHandle,
  fileName: string,
  expectedSize: number | null,
): Promise<FileSystemFileHandle | null> {
  try {
    const handle = await dir.getFileHandle(safeName(fileName))
    const file = await handle.getFile()
    if (expectedSize === null || file.size === expectedSize) return handle
  } catch {
    /* not cached */
  }
  return null
}

/**
 * Stream `url` into OPFS. Writes to a `.part` file first and renames on
 * success, so a cancelled or failed download never leaves a truncated file
 * that looks complete.
 */
export async function downloadIntoCache(
  source: SignedSource,
  cacheKey: string[],
  options?: { onProgress?: DownloadProgress; signal?: AbortSignal },
): Promise<FileSystemFileHandle> {
  const dir = await cacheDir(cacheKey)
  const cached = await findCached(dir, source.fileName, source.fileSize)
  if (cached) return cached

  const response = await fetch(source.url, { signal: options?.signal, cache: 'no-store' })
  if (!response.ok || !response.body) {
    throw new Error(`Download failed (${response.status}).`)
  }
  const total = Number(response.headers.get('content-length')) || source.fileSize || null
  const partName = `${safeName(source.fileName)}.part`
  const partHandle = await dir.getFileHandle(partName, { create: true })
  const writable = await partHandle.createWritable()
  let loaded = 0
  const progress = new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      loaded += chunk.byteLength
      options?.onProgress?.(loaded, total)
      controller.enqueue(chunk)
    },
  })
  try {
    await response.body.pipeThrough(progress).pipeTo(writable, { signal: options?.signal })
  } catch (error) {
    await dir.removeEntry(partName).catch(() => undefined)
    throw error
  }
  if (total !== null && loaded !== total) {
    await dir.removeEntry(partName).catch(() => undefined)
    throw new Error('The download was incomplete. Try again.')
  }
  // FileSystemHandle.move() renames in place (Chromium); fall back to copy.
  const finalName = safeName(source.fileName)
  const movable = partHandle as FileSystemFileHandle & {
    move?: (name: string) => Promise<void>
  }
  if (typeof movable.move === 'function') {
    await dir.removeEntry(finalName).catch(() => undefined)
    await movable.move(finalName)
    return dir.getFileHandle(finalName)
  }
  const finalHandle = await dir.getFileHandle(finalName, { create: true })
  const out = await finalHandle.createWritable()
  await (await partHandle.getFile()).stream().pipeTo(out)
  await dir.removeEntry(partName).catch(() => undefined)
  return finalHandle
}

export async function signLibraryAsset(assetId: string): Promise<SignedSource> {
  return hostApi<SignedSource>(`/media/${assetId}/source`)
}

async function tagMedia(media: MediaMetadata, tag: string): Promise<MediaMetadata> {
  if (media.tags?.includes(tag)) return media
  return updateMedia(media.id, { tags: [...(media.tags ?? []), tag] })
}

/** Import one ShootPortal library asset into the open project. */
export async function importLibraryAsset(
  assetId: string,
  projectId: string,
  options?: { onProgress?: DownloadProgress; signal?: AbortSignal },
): Promise<MediaMetadata> {
  const source = await signLibraryAsset(assetId)
  const handle = await downloadIntoCache(source, ['asset', assetId], options)
  const media = await mediaLibraryService.importMediaWithHandle(handle, projectId)
  return tagMedia(media, `${TAG_ASSET}${assetId}`)
}

/** Import a built-in music track (served by ShootPortal, same origin). */
export async function importMusicTrack(
  track: { id: string; url: string; fileName: string; fileSize?: number | null },
  projectId: string,
  options?: { onProgress?: DownloadProgress; signal?: AbortSignal },
): Promise<MediaMetadata> {
  const handle = await downloadIntoCache(
    { url: track.url, fileName: track.fileName, fileSize: track.fileSize ?? null, mimeType: null },
    ['music', track.id],
    options,
  )
  const media = await mediaLibraryService.importMediaWithHandle(handle, projectId)
  return tagMedia(media, `${TAG_MUSIC}${track.id}`)
}

/** Import a brand asset (logo, headshot) by URL into the open project. */
export async function importBrandAsset(
  asset: { url: string; fileName: string },
  projectId: string,
): Promise<MediaMetadata> {
  const key = asset.url.replace(/[^a-zA-Z0-9]/g, '').slice(-48) || 'brand'
  const handle = await downloadIntoCache(
    { url: asset.url, fileName: asset.fileName, fileSize: null, mimeType: null },
    ['brand', key],
  )
  const media = await mediaLibraryService.importMediaWithHandle(handle, projectId)
  return tagMedia(media, `${TAG_BRAND}${asset.url}`)
}

/**
 * Re-download media for a record recreated from the cloud manifest (project
 * opened on a different computer) and attach the cached file to it.
 */
export async function restoreCloudMedia(
  mediaId: string,
  entry: ManifestEntry,
  options?: { onProgress?: DownloadProgress; signal?: AbortSignal },
): Promise<boolean> {
  const source = entry.source
  let handle: FileSystemFileHandle | null = null
  if (source.kind === 'library') {
    handle = await downloadIntoCache(await signLibraryAsset(source.assetId), ['asset', source.assetId], options)
  } else if (source.kind === 'local' && source.backupAssetId) {
    handle = await downloadIntoCache(
      await signLibraryAsset(source.backupAssetId),
      ['asset', source.backupAssetId],
      options,
    )
  } else if (source.kind === 'music') {
    const track = await hostApi<{ url: string; fileName: string; fileSize: number | null }>(
      `/music/${encodeURIComponent(source.trackId)}`,
    )
    handle = await downloadIntoCache(
      { url: track.url, fileName: track.fileName, fileSize: track.fileSize, mimeType: null },
      ['music', source.trackId],
      options,
    )
  } else if (source.kind === 'brand') {
    const key = source.url.replace(/[^a-zA-Z0-9]/g, '').slice(-48) || 'brand'
    handle = await downloadIntoCache(
      { url: source.url, fileName: source.fileName, fileSize: null, mimeType: null },
      ['brand', key],
      options,
    )
  }
  if (!handle) return false
  const file = await handle.getFile()
  await updateMedia(mediaId, {
    storageType: 'handle',
    fileHandle: handle,
    fileSize: file.size,
    fileLastModified: file.lastModified,
    updatedAt: Date.now(),
  })
  return true
}

/**
 * Import a File the user picked without a persistent handle (e.g. their own music in
 * browsers without the File System Access API): the bytes are copied into this
 * business's private Studio cache, then linked like any other file.
 */
export async function importLocalFileCopy(file: File, projectId: string): Promise<MediaMetadata> {
  const dir = await cacheDir(['local', crypto.randomUUID()])
  const handle = await dir.getFileHandle(safeName(file.name), { create: true })
  const writable = await handle.createWritable()
  await file.stream().pipeTo(writable)
  return mediaLibraryService.importMediaWithHandle(handle, projectId)
}

/** Ask for files with persistent handles when the browser supports it (originals stay put). */
export async function pickLocalFiles(accept: Record<string, string[]>, multiple = true): Promise<FileSystemFileHandle[] | null> {
  const picker = (window as Window & { showOpenFilePicker?: (o: unknown) => Promise<FileSystemFileHandle[]> }).showOpenFilePicker
  if (!picker) return null
  try {
    return await picker({ multiple, types: [{ description: 'Media', accept }] })
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') return []
    throw error
  }
}

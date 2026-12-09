/**
 * Getting footage into a Studio project from the user's computer: file picker with
 * persistent handles (originals stay where they are), whole-folder import (SD cards,
 * external SSDs), drag-and-drop, and a copy fallback for browsers without the File
 * System Access API.
 */

import type { MediaMetadata } from '@/types/storage'
import { mediaLibraryService } from '@/features/media-library/services/media-library-service'
import { importLocalFileCopy, pickLocalFiles } from '../library-import'

const VIDEO_EXT = /\.(mp4|mov|m4v|mkv|webm|avi|mts|m2ts|lrv|mxf)$/i
const IMAGE_EXT = /\.(jpe?g|png|webp|heic|heif|tiff?|dng|gif)$/i
const AUDIO_EXT = /\.(mp3|m4a|aac|wav|ogg|flac)$/i
const SKIP = /^\.|^thumbs\.db$/i

export const FOOTAGE_ACCEPT: Record<string, string[]> = {
  'video/*': ['.mp4', '.mov', '.m4v', '.mkv', '.webm'],
  'image/*': ['.jpg', '.jpeg', '.png', '.webp'],
}

export interface ImportProgress {
  done: number
  total: number
  current: string
}

export function isMediaFileName(name: string): boolean {
  return !SKIP.test(name) && (VIDEO_EXT.test(name) || IMAGE_EXT.test(name) || AUDIO_EXT.test(name))
}

async function importHandles(
  handles: FileSystemFileHandle[],
  projectId: string,
  onProgress?: (p: ImportProgress) => void,
): Promise<{ media: MediaMetadata[]; failed: Array<{ name: string; reason: string }> }> {
  const media: MediaMetadata[] = []
  const failed: Array<{ name: string; reason: string }> = []
  for (let i = 0; i < handles.length; i += 1) {
    const handle = handles[i]!
    onProgress?.({ done: i, total: handles.length, current: handle.name })
    try {
      media.push(await mediaLibraryService.importMediaWithHandle(handle, projectId))
    } catch (error) {
      failed.push({ name: handle.name, reason: error instanceof Error ? error.message : 'Could not import' })
    }
  }
  onProgress?.({ done: handles.length, total: handles.length, current: '' })
  return { media, failed }
}

export async function importFromPicker(projectId: string, onProgress?: (p: ImportProgress) => void) {
  const handles = await pickLocalFiles(FOOTAGE_ACCEPT, true)
  if (handles === null) {
    const input = document.createElement('input')
    input.type = 'file'
    input.multiple = true
    input.accept = 'video/*,image/*'
    const files = await new Promise<File[]>((resolve) => {
      input.onchange = () => resolve(Array.from(input.files ?? []))
      input.click()
    })
    return importFiles(files, projectId, onProgress)
  }
  return importHandles(handles, projectId, onProgress)
}

async function collectFolder(dir: FileSystemDirectoryHandle, out: FileSystemFileHandle[], depth = 0): Promise<void> {
  if (depth > 6 || out.length > 2000) return
  for await (const [name, entry] of dir.entries()) {
    if (SKIP.test(name)) continue
    if (entry.kind === 'file' && isMediaFileName(name) && !/\.lrv$/i.test(name)) out.push(entry as FileSystemFileHandle)
    else if (entry.kind === 'directory' && !/^(misc|panorama_tmp|\.)/i.test(name)) {
      await collectFolder(entry as FileSystemDirectoryHandle, out, depth + 1)
    }
  }
}

export function canPickFolders(): boolean {
  return typeof (window as Window & { showDirectoryPicker?: unknown }).showDirectoryPicker === 'function'
}

/** Whole folder (e.g. an SD card's DCIM folder). Skips DJI low-res .LRV previews. */
export async function importFromFolder(projectId: string, onProgress?: (p: ImportProgress) => void) {
  const picker = (window as Window & { showDirectoryPicker?: (o: unknown) => Promise<FileSystemDirectoryHandle> }).showDirectoryPicker
  if (!picker) throw new Error('Folder import needs Chrome or Edge.')
  let dir: FileSystemDirectoryHandle
  try {
    dir = await picker({ mode: 'read' })
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') return { media: [], failed: [] }
    throw error
  }
  const handles: FileSystemFileHandle[] = []
  await collectFolder(dir, handles)
  handles.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))
  return importHandles(handles, projectId, onProgress)
}

export async function importFiles(files: File[], projectId: string, onProgress?: (p: ImportProgress) => void) {
  const media: MediaMetadata[] = []
  const failed: Array<{ name: string; reason: string }> = []
  const list = files.filter((f) => isMediaFileName(f.name))
  for (let i = 0; i < list.length; i += 1) {
    const file = list[i]!
    onProgress?.({ done: i, total: list.length, current: file.name })
    try {
      media.push(await importLocalFileCopy(file, projectId))
    } catch (error) {
      failed.push({ name: file.name, reason: error instanceof Error ? error.message : 'Could not import' })
    }
  }
  return { media, failed }
}

/** Drop handler: prefers real file handles (no copy) and expands dropped folders. */
export async function importFromDrop(dataTransfer: DataTransfer, projectId: string, onProgress?: (p: ImportProgress) => void) {
  const items = Array.from(dataTransfer.items ?? [])
  const withHandles = items.filter((i) => typeof (i as DataTransferItem & { getAsFileSystemHandle?: unknown }).getAsFileSystemHandle === 'function')
  if (withHandles.length === items.length && items.length > 0) {
    const handles: FileSystemFileHandle[] = []
    for (const item of withHandles) {
      const handle = await (item as DataTransferItem & { getAsFileSystemHandle: () => Promise<FileSystemHandle | null> }).getAsFileSystemHandle()
      if (!handle) continue
      if (handle.kind === 'file' && isMediaFileName(handle.name)) handles.push(handle as FileSystemFileHandle)
      else if (handle.kind === 'directory') await collectFolder(handle as FileSystemDirectoryHandle, handles)
    }
    return importHandles(handles, projectId, onProgress)
  }
  return importFiles(Array.from(dataTransfer.files ?? []), projectId, onProgress)
}

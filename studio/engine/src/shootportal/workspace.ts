/**
 * Studio workspace root.
 *
 * Upstream FreeCut asks the user to pick a workspace folder on disk. In
 * ShootPortal the workspace is the browser's Origin Private File System
 * (OPFS), one sub-folder per business, so nothing has to be picked and
 * nothing is shared between businesses on a shared computer. Original
 * footage imported from the user's drives is never copied here (FreeCut keeps
 * a FileSystemFileHandle to it); OPFS holds project JSON, thumbnails,
 * waveforms, proxies and ShootPortal-library downloads.
 */

const ROOT_DIR = 'shootportal-studio'

function safeSegment(value: string): string {
  return value.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64) || 'default'
}

export function isOpfsSupported(): boolean {
  return (
    typeof navigator !== 'undefined' &&
    !!navigator.storage &&
    typeof navigator.storage.getDirectory === 'function'
  )
}

export async function getBusinessWorkspaceRoot(
  businessId: string,
): Promise<FileSystemDirectoryHandle> {
  if (!isOpfsSupported()) {
    throw new Error('This browser does not provide private file storage (OPFS).')
  }
  const opfs = await navigator.storage.getDirectory()
  const studio = await opfs.getDirectoryHandle(ROOT_DIR, { create: true })
  return studio.getDirectoryHandle(safeSegment(businessId), { create: true })
}

/** Ask the browser not to evict Studio data under storage pressure (best effort, no prompt in Chrome). */
export async function requestPersistentStorage(): Promise<boolean> {
  try {
    if (!navigator.storage?.persist) return false
    if (await navigator.storage.persisted()) return true
    return await navigator.storage.persist()
  } catch {
    return false
  }
}

export interface StorageEstimateSummary {
  usage: number
  quota: number
  persisted: boolean
}

export async function estimateStorage(): Promise<StorageEstimateSummary | null> {
  try {
    if (!navigator.storage?.estimate) return null
    const [estimate, persisted] = await Promise.all([
      navigator.storage.estimate(),
      navigator.storage.persisted?.() ?? Promise.resolve(false),
    ])
    return { usage: estimate.usage ?? 0, quota: estimate.quota ?? 0, persisted }
  } catch {
    return null
  }
}

/** Sum the bytes of every file under a directory (used by the cache manager). */
export async function directorySize(dir: FileSystemDirectoryHandle): Promise<number> {
  let total = 0
  for await (const [, entry] of dir.entries()) {
    if (entry.kind === 'file') {
      try {
        total += (await (entry as FileSystemFileHandle).getFile()).size
      } catch {
        /* file vanished mid-scan */
      }
    } else {
      total += await directorySize(entry as FileSystemDirectoryHandle)
    }
  }
  return total
}

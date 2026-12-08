/**
 * Cloud autosave for Studio projects.
 *
 * Local first: FreeCut saves the project JSON to the OPFS workspace (we add a
 * short debounced local autosave on top of its interval autosave). Every local
 * save fires `onProjectPersisted`; this module debounces those and uploads the
 * document + media manifest to ShootPortal with the cloud revision it was based
 * on. The server rejects stale revisions (409) so two windows can never silently
 * overwrite each other. While offline, the local copy *is* the queue: nothing is
 * lost, and the next successful push (on reconnect or next open) uploads it.
 */

import { create } from 'zustand'
import { getProject, getMediaForProject } from '@/infrastructure/storage'
import { getHostConfig, HostApiError } from './host'
import { putDocument, putThumbnail } from './document-transport'
import { onProjectPersisted } from './persistence-events'
import { buildManifest } from './media-manifest'
import { hashDocument, readSyncState, writeSyncState } from './sync-state'

export type CloudSyncStatus =
  | 'idle'
  | 'saved'
  | 'pending'
  | 'saving'
  | 'offline'
  | 'conflict'
  | 'error'

interface CloudSyncState {
  status: CloudSyncStatus
  lastSavedAt: number | null
  revision: number
  message: string | null
}

export const useCloudSyncStore = create<CloudSyncState>(() => ({
  status: 'idle',
  lastSavedAt: null,
  revision: 0,
  message: null,
}))

const PUSH_DEBOUNCE_MS = 4000
const PUSH_MAX_WAIT_MS = 30_000
const LOCAL_AUTOSAVE_DEBOUNCE_MS = 2500

interface PushResponse {
  revision: number
  updatedAt: string
}

/** Serializable FreeCut project document (handles never leave the device). */
export async function readLocalDocument(projectId: string): Promise<Record<string, unknown> | null> {
  const project = await getProject(projectId)
  if (!project) return null
  const { rootFolderHandle: _handle, ...rest } = project
  return JSON.parse(JSON.stringify(rest)) as Record<string, unknown>
}

export function documentDurationSeconds(document: Record<string, unknown>): number {
  const meta = document.metadata as { fps?: number } | undefined
  const fps = meta?.fps && meta.fps > 0 ? meta.fps : 30
  const items = ((document.timeline as { items?: Array<{ from?: number; durationInFrames?: number }> })
    ?.items ?? []) as Array<{ from?: number; durationInFrames?: number }>
  let end = 0
  for (const item of items) end = Math.max(end, (item.from ?? 0) + (item.durationInFrames ?? 0))
  return end / fps
}

let started = false
let stopFns: Array<() => void> = []
let debounceTimer: number | undefined
let firstPendingAt = 0
let pushing = false
let pushAgain = false
let forceNext = false

export function startCloudSync(projectId: string, initialRevision: number): () => void {
  if (started) stopCloudSync()
  started = true
  useCloudSyncStore.setState({ status: 'saved', revision: initialRevision, message: null })

  stopFns.push(
    onProjectPersisted((id) => {
      if (id !== projectId) return
      schedulePush(projectId)
    }),
  )

  // Continuous local autosave. FreeCut's own autosave runs on a minutes interval and
  // its save marks the timeline clean when it finishes — edits made *during* a save
  // would then never be written. Studio counts every change to the timeline stores
  // and saves again whenever the counter moved while a save was in flight.
  let changeCounter = 0
  let savedCounter = 0
  let localTimer: number | undefined
  let saving = false
  const scheduleLocalSave = () => {
    if (localTimer !== undefined) window.clearTimeout(localTimer)
    localTimer = window.setTimeout(runLocalSave, LOCAL_AUTOSAVE_DEBOUNCE_MS)
    if (useCloudSyncStore.getState().status === 'saved') useCloudSyncStore.setState({ status: 'pending' })
  }
  const runLocalSave = async () => {
    localTimer = undefined
    if (saving) {
      scheduleLocalSave()
      return
    }
    if (changeCounter === savedCounter) return
    saving = true
    const target = changeCounter
    try {
      const { saveTimeline } = await import('@/features/timeline/stores/timeline-persistence')
      await saveTimeline(projectId)
      savedCounter = target
    } catch {
      useCloudSyncStore.setState({ status: 'error', message: 'Could not save on this device.' })
    } finally {
      saving = false
      if (changeCounter !== savedCounter) scheduleLocalSave()
    }
  }
  const bump = () => {
    changeCounter += 1
    scheduleLocalSave()
  }
  void Promise.all([
    import('@/features/timeline/stores/items-store'),
    import('@/features/timeline/stores/keyframes-store'),
    import('@/features/timeline/stores/transitions-store'),
    import('@/features/timeline/stores/markers-store'),
    import('@/features/timeline/stores/compositions-store'),
    import('@/features/timeline/stores/sequences-store'),
  ]).then(([items, keyframes, transitions, markers, compositions, sequences]) => {
    if (!started) return
    const subs = [
      items.useItemsStore.subscribe((a, b) => (a.items !== b.items || a.tracks !== b.tracks) && bump()),
      keyframes.useKeyframesStore.subscribe((a, b) => a.keyframes !== b.keyframes && bump()),
      transitions.useTransitionsStore.subscribe((a, b) => a.transitions !== b.transitions && bump()),
      markers.useMarkersStore.subscribe((a, b) => a.markers !== b.markers && bump()),
      // Output versions and other sequence tabs live in the compositions registry.
      compositions.useCompositionsStore.subscribe((a, b) => a.compositions !== b.compositions && bump()),
      sequences.useSequencesStore.subscribe((a, b) => a.topLevelSequenceIds !== b.topLevelSequenceIds && bump()),
    ]
    stopFns.push(() => subs.forEach((u) => u()))
  })
  stopFns.push(() => {
    if (localTimer !== undefined) window.clearTimeout(localTimer)
  })

  const handleOnline = () => schedulePush(projectId, 500)
  const handleOffline = () => useCloudSyncStore.setState({ status: 'offline', message: null })
  window.addEventListener('online', handleOnline)
  window.addEventListener('offline', handleOffline)
  stopFns.push(() => {
    window.removeEventListener('online', handleOnline)
    window.removeEventListener('offline', handleOffline)
  })
  if (!navigator.onLine) handleOffline()

  // Push anything saved locally but never uploaded (crash / closed tab / offline).
  schedulePush(projectId, 1500)
  return stopCloudSync
}

export function stopCloudSync(): void {
  for (const fn of stopFns) fn()
  stopFns = []
  if (debounceTimer !== undefined) window.clearTimeout(debounceTimer)
  debounceTimer = undefined
  started = false
}

function schedulePush(projectId: string, delay = PUSH_DEBOUNCE_MS): void {
  const now = Date.now()
  if (!firstPendingAt) firstPendingAt = now
  const remainingMax = Math.max(0, PUSH_MAX_WAIT_MS - (now - firstPendingAt))
  if (debounceTimer !== undefined) window.clearTimeout(debounceTimer)
  const status = useCloudSyncStore.getState().status
  if (status !== 'conflict' && status !== 'saving') {
    useCloudSyncStore.setState({ status: navigator.onLine ? 'pending' : 'offline' })
  }
  debounceTimer = window.setTimeout(
    () => {
      debounceTimer = undefined
      void pushNow(projectId)
    },
    Math.min(delay, remainingMax),
  )
}

/** Upload the local document now. Resolves true when the cloud is up to date. */
export async function pushNow(projectId: string, options?: { force?: boolean }): Promise<boolean> {
  if (options?.force) forceNext = true
  if (pushing) {
    pushAgain = true
    return false
  }
  if (!navigator.onLine) {
    useCloudSyncStore.setState({ status: 'offline' })
    return false
  }
  if (useCloudSyncStore.getState().status === 'conflict' && !forceNext) return false

  pushing = true
  firstPendingAt = 0
  try {
    const document = await readLocalDocument(projectId)
    if (!document) return false
    const json = JSON.stringify(document)
    const hash = hashDocument(json)
    const state = readSyncState(projectId)
    const localUpdatedAt = Number(document.updatedAt) || Date.now()
    if (!forceNext && state?.syncedHash === hash) {
      writeSyncState(projectId, { ...state, syncedLocalUpdatedAt: localUpdatedAt })
      useCloudSyncStore.setState({ status: 'saved' })
      return true
    }

    useCloudSyncStore.setState({ status: 'saving', message: null })
    const media = await getMediaForProject(projectId).catch(() => [])
    const baseRevision = state?.syncedRevision ?? useCloudSyncStore.getState().revision
    const force = forceNext
    forceNext = false
    const result: PushResponse = await putDocument(
      projectId,
      {
        document,
        mediaManifest: buildManifest(media) as Record<string, unknown>,
        durationSeconds: documentDurationSeconds(document),
      },
      { baseRevision, force },
    )
    void maybeUploadThumbnail(projectId)
    writeSyncState(projectId, {
      syncedRevision: result.revision,
      syncedLocalUpdatedAt: localUpdatedAt,
      syncedHash: hash,
    })
    useCloudSyncStore.setState({
      status: 'saved',
      revision: result.revision,
      lastSavedAt: Date.now(),
      message: null,
    })
    return true
  } catch (error) {
    if (error instanceof HostApiError && error.status === 409) {
      useCloudSyncStore.setState({
        status: 'conflict',
        message:
          'This video was saved from another window or computer. Choose which version to keep.',
      })
      return false
    }
    if (error instanceof HostApiError && (error.status === 401 || error.status === 403)) {
      useCloudSyncStore.setState({
        status: 'error',
        message: 'Your session expired. Sign in again in another tab; edits are kept on this device.',
      })
      return false
    }
    useCloudSyncStore.setState({
      status: navigator.onLine ? 'error' : 'offline',
      message: navigator.onLine ? 'Cloud save failed. Edits are kept on this device; retrying.' : null,
    })
    if (navigator.onLine) schedulePush(projectId, 15_000)
    return false
  } finally {
    pushing = false
    if (pushAgain) {
      pushAgain = false
      schedulePush(projectId, 1000)
    }
  }
}

/** Current host config revision helper for components outside React context. */
export function currentProjectId(): string {
  return getHostConfig().projectId
}

let lastThumbnailAt = 0
const THUMBNAIL_INTERVAL_MS = 5 * 60 * 1000

/** Refresh the Studio landing-page card image now and then (FreeCut keeps a project thumbnail locally). */
async function maybeUploadThumbnail(projectId: string): Promise<void> {
  if (Date.now() - lastThumbnailAt < THUMBNAIL_INTERVAL_MS) return
  lastThumbnailAt = Date.now()
  try {
    const { loadProjectThumbnail } = await import('@/infrastructure/storage')
    const blob = (await loadProjectThumbnail(projectId)) as Blob | null | undefined
    if (blob && blob.size > 0 && blob.size < 400 * 1024) await putThumbnail(projectId, blob)
  } catch {
    /* decorative */
  }
}

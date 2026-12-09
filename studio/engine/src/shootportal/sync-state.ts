/**
 * Per-device bookkeeping that ties the local (OPFS) copy of a project to the
 * cloud revision it was last synced with. Stored in localStorage so it
 * survives crashes and reloads; scoped by project id.
 */

export interface ProjectSyncState {
  /** Cloud revision the local copy was last reconciled with. */
  syncedRevision: number
  /** Local project.updatedAt at that moment (FreeCut stamps every save). */
  syncedLocalUpdatedAt: number
  /** Content hash of the last document pushed/pulled, to skip no-op uploads. */
  syncedHash?: string
}

const KEY_PREFIX = 'sp-studio:sync:'

export function readSyncState(projectId: string): ProjectSyncState | null {
  try {
    const raw = localStorage.getItem(KEY_PREFIX + projectId)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<ProjectSyncState>
    if (typeof parsed.syncedRevision !== 'number') return null
    return {
      syncedRevision: parsed.syncedRevision,
      syncedLocalUpdatedAt: Number(parsed.syncedLocalUpdatedAt) || 0,
      syncedHash: typeof parsed.syncedHash === 'string' ? parsed.syncedHash : undefined,
    }
  } catch {
    return null
  }
}

export function writeSyncState(projectId: string, state: ProjectSyncState): void {
  try {
    localStorage.setItem(KEY_PREFIX + projectId, JSON.stringify(state))
  } catch {
    /* storage full / disabled: sync still works, it just re-uploads once */
  }
}

/** Stable, cheap content hash (FNV-1a over the JSON string). */
export function hashDocument(json: string): string {
  let hash = 0x811c9dc5
  for (let i = 0; i < json.length; i += 1) {
    hash ^= json.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return (hash >>> 0).toString(16).padStart(8, '0') + ':' + json.length.toString(36)
}

export type ReconcileDecision =
  | { action: 'use-cloud'; reason: 'no-local' | 'cloud-newer' }
  | { action: 'use-local'; reason: 'in-sync' | 'local-ahead' }
  | { action: 'conflict' }

/**
 * Decide which copy to open. Pure so it can be unit tested.
 *
 * - No local copy → cloud.
 * - Cloud moved past what we last synced and we have no unsynced local edits → cloud.
 * - Cloud unchanged → local (possibly with unsynced edits that will be pushed).
 * - Both moved → conflict (caller keeps both: cloud opens, local is saved as a version).
 */
export function reconcile(input: {
  hasLocal: boolean
  localUpdatedAt: number
  cloudRevision: number
  cloudHasDocument: boolean
  state: ProjectSyncState | null
}): ReconcileDecision {
  if (!input.hasLocal) return { action: 'use-cloud', reason: 'no-local' }
  if (!input.cloudHasDocument) return { action: 'use-local', reason: 'local-ahead' }
  const state = input.state
  if (!state) {
    // Local copy exists but we never recorded a sync (e.g. storage was cleared
    // partially). Trust the cloud; the local copy is preserved as a version.
    return { action: 'conflict' }
  }
  const cloudMoved = input.cloudRevision > state.syncedRevision
  const localMoved = input.localUpdatedAt > state.syncedLocalUpdatedAt
  if (cloudMoved && localMoved) return { action: 'conflict' }
  if (cloudMoved) return { action: 'use-cloud', reason: 'cloud-newer' }
  return { action: 'use-local', reason: localMoved ? 'local-ahead' : 'in-sync' }
}

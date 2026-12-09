/**
 * Fired after FreeCut writes a project's JSON to the local workspace. The
 * ShootPortal cloud-sync layer listens and uploads the new document.
 * Kept dependency-free so the storage layer can import it without cycles.
 */

type ProjectPersistedListener = (projectId: string, updatedAt: number) => void

const listeners = new Set<ProjectPersistedListener>()

export function onProjectPersisted(listener: ProjectPersistedListener): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function emitProjectPersisted(projectId: string, updatedAt: number): void {
  for (const listener of listeners) {
    try {
      listener(projectId, updatedAt)
    } catch {
      /* a listener must never break a local save */
    }
  }
}

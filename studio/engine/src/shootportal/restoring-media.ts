/**
 * Media Studio is downloading from ShootPortal right now (a new computer, a new browser, or
 * a new preview address, where this browser has no copy yet). These are not "missing":
 * the media library must not flag them, or show the Missing Media dialog, while they arrive.
 */
const restoring = new Set<string>()

export function markRestoring(ids: Iterable<string>): void {
  for (const id of ids) restoring.add(id)
}

export function doneRestoring(id: string): void {
  restoring.delete(id)
}

export function isMediaRestoring(id: string): boolean {
  return restoring.has(id)
}

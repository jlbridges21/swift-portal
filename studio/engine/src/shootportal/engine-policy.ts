/**
 * Behavior switches the ShootPortal host flips on upstream FreeCut code paths.
 * Upstream defaults are preserved (all `true`) so the vendored code still
 * behaves like FreeCut when this module is never configured.
 */

const policy = {
  /**
   * Upstream mirrors every imported original (even disk-linked files) into the
   * workspace folder. Studio's workspace is browser storage (OPFS), so copying
   * multi-GB drone originals there would double disk use and exhaust quota.
   * Studio keeps originals on the user's drive and only links to them.
   */
  mirrorLinkedSourcesIntoWorkspace: true,
}

export function configureEnginePolicy(next: Partial<typeof policy>): void {
  Object.assign(policy, next)
}

export function shouldMirrorLinkedSources(): boolean {
  return policy.mirrorLinkedSourcesIntoWorkspace
}

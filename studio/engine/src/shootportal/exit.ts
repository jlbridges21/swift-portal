import { getHostConfig } from './host'

let leaving = false

export function isLeavingStudio(): boolean {
  return leaving
}

/** Leave for ShootPortal Studio. The engine's own project list is never shown: the editor is
 * replaced by a blank screen the moment leaving starts, until the browser navigates away. */
export function exitToShootPortal(): void {
  if (leaving) return
  leaving = true
  window.dispatchEvent(new Event('sp:leaving'))
  window.location.assign(getHostConfig().exitUrl)
}

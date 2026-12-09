/**
 * ShootPortal Studio engine entry.
 *
 * Built by `vite.shootportal.config.ts` into `public/studio-engine/`. The
 * Next.js editor page loads this module on the same origin and calls
 * `window.ShootPortalStudio.mount(element, config)`. No iframe: the editor
 * runs in ShootPortal's own document, session and origin.
 */

import { StrictMode } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import '@/index.css'
import './studio-theme.css'
import { i18nReady } from '@/i18n'
import { configureEnginePolicy } from './engine-policy'
import { setHostConfig, type StudioHostConfig } from './host'
import { stopCloudSync } from './cloud-sync'
import { StudioApp } from './studio-app'

configureEnginePolicy({ mirrorLinkedSourcesIntoWorkspace: false })

let root: Root | null = null

async function mount(element: HTMLElement, config: StudioHostConfig): Promise<() => void> {
  if (root) unmount()
  setHostConfig(config)
  document.documentElement.classList.add('dark', 'sp-studio-engine')
  await i18nReady
  if (config.debug) void import('./debug-hooks').then((m) => m.installDebugHooks())
  root = createRoot(element)
  root.render(
    <StrictMode>
      <StudioApp />
    </StrictMode>,
  )
  return unmount
}

function unmount(): void {
  stopCloudSync()
  root?.unmount()
  root = null
  setHostConfig(null)
  document.documentElement.classList.remove('sp-studio-engine')
}

declare global {
  interface Window {
    ShootPortalStudio?: {
      version: string
      mount: typeof mount
      unmount: typeof unmount
    }
  }
}

window.ShootPortalStudio = { version: __SP_STUDIO_ENGINE_VERSION__, mount, unmount }
window.dispatchEvent(new Event('shootportal-studio:ready'))

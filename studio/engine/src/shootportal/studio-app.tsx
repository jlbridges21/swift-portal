/**
 * Root component of the embedded Studio editor.
 *
 * Replaces FreeCut's App + WorkspaceGate: the workspace is the business's OPFS
 * folder (no folder picker), the router runs on in-memory history pinned to
 * this one project, and leaving the editor hands control back to ShootPortal.
 */

import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react'
import { exitToShootPortal, isLeavingStudio } from './exit'
import { doneRestoring, markRestoring } from './restoring-media'
import { RouterProvider, createMemoryHistory, createRouter } from '@tanstack/react-router'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'
import { GlobalTooltip } from '@/components/ui/global-tooltip'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Toaster } from '@/components/ui/sonner'
import { ErrorBoundary } from '@/components/error-boundary'
import { RouteErrorScreen } from '@/app/route-error'
import { setWorkspaceRoot } from '@/infrastructure/storage/workspace-fs/root'
import { routeTree } from '../routeTree.gen'
import { getHostConfig, hostApi } from './host'
import { applyPerformancePreference } from './performance'
import { getBusinessWorkspaceRoot, requestPersistentStorage } from './workspace'
import { hydrateProject, type HydrateResult } from './project-hydrate'
import { startCloudSync } from './cloud-sync'
import { startAutoProxies } from './auto-proxies'
import { restoreCloudMedia } from './library-import'
import { detectStudioCapabilities, type StudioCapabilities } from './capabilities'
import { UnsupportedBrowser } from './components/unsupported-browser'
import { useStudioSessionStore } from './session-store'

const SetupWizard = lazy(() =>
  import('./wizard/setup-wizard').then((module) => ({ default: module.SetupWizard })),
)

type BootState =
  | { kind: 'booting'; step: string }
  | { kind: 'unsupported'; capabilities: StudioCapabilities }
  | { kind: 'wizard'; hydrate: HydrateResult; regenerate?: boolean }
  | { kind: 'ready'; hydrate: HydrateResult }
  | { kind: 'error'; message: string }


function useEditorRouter(projectId: string) {
  return useMemo(() => {
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: [`/editor/${projectId}`] }),
      defaultErrorComponent: RouteErrorScreen,
    })
    // Leave before the engine renders any other screen (e.g. its projects list).
    router.subscribe('onBeforeNavigate', ({ toLocation }) => {
      if (!toLocation.pathname.startsWith('/editor')) exitToShootPortal()
    })
    router.subscribe('onResolved', ({ toLocation }) => {
      if (!toLocation.pathname.startsWith('/editor')) exitToShootPortal()
    })
    return router
  }, [projectId])
}

async function restoreInBackground(hydrate: HydrateResult): Promise<void> {
  if (hydrate.missingLocal.length > 0) {
    toast.warning(
      `${hydrate.missingLocal.length} file${hydrate.missingLocal.length === 1 ? '' : 's'} added from a computer ${hydrate.missingLocal.length === 1 ? 'is' : 'are'} not in this browser`,
      {
        description:
          'Files added from your computer stay on that computer and browser; only media from your ShootPortal library downloads automatically. Use “Relink” on the red clips to point Studio at your copies.',
        duration: 12_000,
      },
    )
  }
  if (hydrate.downloads.length === 0) return
  const { useMediaLibraryStore } = await import('@/features/media-library/stores/media-library-store')
  const total = hydrate.downloads.length
  const label = (done: number) => `Getting your media from ShootPortal (${done} of ${total})…`
  const toastId = toast.loading(label(0), {
    description: 'This browser has no copy of this video’s files yet. You can keep working while they download.',
  })
  let restored = 0
  let finished = 0
  const queue = [...hydrate.downloads]
  // Two downloads at a time: faster than one by one without starving playback.
  const worker = async () => {
    for (let next = queue.shift(); next; next = queue.shift()) {
      try {
        if (await restoreCloudMedia(next.mediaId, next.entry)) {
          restored += 1
          useMediaLibraryStore.getState().markMediaHealthy(next.mediaId)
        }
      } catch {
        /* counted below */
      }
      doneRestoring(next.mediaId)
      finished += 1
      toast.loading(label(finished), { id: toastId })
    }
  }
  await Promise.all([worker(), worker()])
  const failed = total - restored
  if (failed > 0) {
    toast.error(`${failed} file(s) could not be downloaded`, {
      id: toastId,
      description: 'They may have been deleted from your media library. Reopen to retry.',
    })
  } else {
    toast.success('All media is ready', { id: toastId, description: undefined })
  }
  const store = useMediaLibraryStore.getState() as unknown as { loadMediaItems?: () => Promise<void> }
  await store.loadMediaItems?.().catch(() => undefined)
}

export function StudioApp() {
  const config = getHostConfig()
  const [state, setState] = useState<BootState>({ kind: 'booting', step: 'Checking your browser…' })
  const router = useEditorRouter(config.projectId)
  const booted = useRef(false)

  useEffect(() => {
    if (booted.current) return
    booted.current = true
    let stopSync: (() => void) | null = null
    ;(async () => {
      const capabilities = await detectStudioCapabilities()
      useStudioSessionStore.getState().setCapabilities(capabilities)
      if (!capabilities.canEdit) {
        setState({ kind: 'unsupported', capabilities })
        return
      }
      // Performance preset (Automatic = from the capability check). Never blocks opening.
      void hostApi<{ prefs?: { performance?: string } }>('/preferences')
        .catch(() => ({ prefs: undefined }))
        .then((res) => applyPerformancePreference(res.prefs?.performance ?? 'auto', capabilities, config.project))
        .catch(() => undefined)
      setState({ kind: 'booting', step: 'Opening your Studio workspace…' })
      const root = await getBusinessWorkspaceRoot(config.businessId)
      setWorkspaceRoot(root)
      const { bootstrapWorkspace } = await import('@/infrastructure/storage/workspace-fs/bootstrap')
      await bootstrapWorkspace(root).catch(() => undefined)
      void requestPersistentStorage()

      setState({ kind: 'booting', step: 'Loading your project…' })
      const hydrate = await hydrateProject(config.project)
      if (hydrate.preservedLocalConflict) {
        toast.info('A newer version from another computer was opened', {
          description: 'Your unsynced changes from this computer were saved in Version history.',
          duration: 12_000,
        })
      }
      const stopCloud = startCloudSync(config.projectId, config.project.revision)
      const stopProxies = startAutoProxies()
      stopSync = () => {
        stopCloud()
        stopProxies()
      }
      const needsWizard =
        hydrate.isNewProject &&
        (config.project.creationMode === 'quick' || config.project.creationMode === 'template')
      setState(needsWizard ? { kind: 'wizard', hydrate } : { kind: 'ready', hydrate })
      // Mark before the editor mounts, so its first media check doesn't flag them as missing.
      markRestoring(hydrate.downloads.map((d) => d.mediaId))
      void restoreInBackground(hydrate)
    })().catch((error: unknown) => {
      setState({
        kind: 'error',
        message: error instanceof Error ? error.message : 'Studio could not start.',
      })
    })
    return () => {
      stopSync?.()
    }
  }, [config])

  // Opened from a client's timestamped comment (?t=): move the playhead there once
  // the timeline has loaded.
  const seeked = useRef(false)
  useEffect(() => {
    if (state.kind !== 'ready' || seeked.current || !config.seekSeconds) return
    seeked.current = true
    const seconds = config.seekSeconds
    let tries = 0
    const timer = window.setInterval(async () => {
      tries += 1
      const [{ useItemsStore }, { usePlaybackStore }] = await Promise.all([
        import('@/features/timeline/stores/items-store'),
        import('@/shared/state/playback'),
      ])
      if (useItemsStore.getState().items.length === 0 && tries < 40) return
      window.clearInterval(timer)
      usePlaybackStore.getState().setCurrentFrame(Math.max(0, Math.round(seconds * config.project.fps)))
    }, 250)
    return () => window.clearInterval(timer)
  }, [state.kind, config])

  // "Regenerate" in the editor: back to the setup screens with the same footage.
  useEffect(() => {
    const open = () => setState((s) => (s.kind === 'ready' ? { kind: 'wizard', hydrate: s.hydrate, regenerate: true } : s))
    window.addEventListener('sp:open-wizard', open)
    return () => window.removeEventListener('sp:open-wizard', open)
  }, [])

  const [isLeaving, setIsLeaving] = useState(isLeavingStudio)
  useEffect(() => {
    const onLeave = () => setIsLeaving(true)
    window.addEventListener('sp:leaving', onLeave)
    return () => window.removeEventListener('sp:leaving', onLeave)
  }, [])

  let body: React.ReactNode
  if (isLeaving) {
    body = (
      <div className="flex h-full min-h-screen items-center justify-center bg-background text-muted-foreground">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
        <span>Back to Studio…</span>
      </div>
    )
  } else if (state.kind === 'booting') {
    body = (
      <div className="flex h-full min-h-screen items-center justify-center bg-background text-muted-foreground">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
        <span>{state.step}</span>
      </div>
    )
  } else if (state.kind === 'unsupported') {
    body = <UnsupportedBrowser capabilities={state.capabilities} onExit={exitToShootPortal} />
  } else if (state.kind === 'error') {
    body = (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background p-6 text-center">
        <p className="max-w-md text-sm text-foreground">{state.message}</p>
        <div className="flex gap-2">
          <button
            type="button"
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
            onClick={() => window.location.reload()}
          >
            Try again
          </button>
          <button
            type="button"
            className="rounded-md border border-border px-4 py-2 text-sm"
            onClick={exitToShootPortal}
          >
            Back to Studio
          </button>
        </div>
      </div>
    )
  } else if (state.kind === 'wizard') {
    body = (
      <Suspense fallback={null}>
        <SetupWizard
          regenerate={state.regenerate}
          onDone={() => setState({ kind: 'ready', hydrate: state.hydrate })}
          onSkip={() => setState({ kind: 'ready', hydrate: state.hydrate })}
        />
      </Suspense>
    )
  } else {
    body = <RouterProvider router={router} />
  }

  return (
    <ErrorBoundary level="app">
      <TooltipProvider delayDuration={300}>
        {body}
        <GlobalTooltip />
        <Toaster />
      </TooltipProvider>
    </ErrorBoundary>
  )
}

/**
 * "Deliver" step shown when an export finishes inside ShootPortal Studio.
 *
 * One render, any number of destinations: the finished file (kept by FreeCut in
 * memory/OPFS scratch) can be saved to a ShootPortal project (client visibility is an
 * explicit choice that defaults to Hidden), saved to the Media Library, and/or
 * downloaded — without rendering again. Uploads use ShootPortal's own resumable
 * uploader through the host bridge; each destination carries an idempotency token so a
 * retry can never create a duplicate media record.
 */

import { useEffect, useMemo, useRef, useState } from 'react'
import {
  CheckCircle2,
  Download,
  ExternalLink,
  EyeOff,
  FolderOpen,
  HardDrive,
  ImageIcon,
  Loader2,
  MessageSquareText,
  Users,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/shared/ui/cn'
import { getHostConfig, hostApi } from '../host'
import { useCloudSyncStore } from '../cloud-sync'

export interface DeliverableResult {
  blob: Blob
  mimeType: string
  duration: number
  fileSize: number
}

export interface DeliverableInfo {
  width: number
  height: number
  fps: number
  codec: string
  container: string
  quality: string
  variantLabel?: string | null
}

type Destination = 'project' | 'library' | 'download'

interface PickerProject {
  id: string
  name: string
  address: string | null
  clientName: string | null
}

interface DestinationState {
  status: 'idle' | 'working' | 'done' | 'error'
  progress: number
  message: string | null
  mediaAssetId?: string
  projectId?: string | null
  visibility?: 'client' | 'admin'
}

const SHOOTPORTAL_MIME = new Set(['video/mp4', 'video/quicktime', 'video/x-m4v'])

function formatBytes(bytes: number | null | undefined): string {
  if (!bytes || bytes <= 0) return '0 MB'
  if (bytes >= 1e9) return `${(bytes / 1e9).toFixed(2)} GB`
  return `${(bytes / 1e6).toFixed(1)} MB`
}

function extensionFor(mime: string): string {
  if (mime.includes('quicktime')) return 'mov'
  if (mime.includes('webm')) return 'webm'
  if (mime.includes('matroska')) return 'mkv'
  return 'mp4'
}

function defaultFileName(projectName: string, info: DeliverableInfo, ext: string): string {
  const base = projectName.replace(/[\\/:*?"<>|]+/g, '-').trim() || 'Studio video'
  const suffix = info.variantLabel ? ` - ${info.variantLabel}` : ''
  return `${base}${suffix}.${ext}`
}

function token(): string {
  return `sp-${crypto.randomUUID()}`
}

export function DeliverPanel({
  result,
  info,
  onReturnToEditor,
}: {
  result: DeliverableResult
  info: DeliverableInfo
  onReturnToEditor: () => void
}) {
  const config = getHostConfig()
  const ext = extensionFor(result.mimeType)
  const canUpload = SHOOTPORTAL_MIME.has(result.mimeType.split(';')[0]!.trim())
  const [destination, setDestination] = useState<Destination>(
    config.permissions.saveToProject && canUpload ? 'project' : 'download',
  )
  const [visibility, setVisibility] = useState<'client' | 'admin'>('admin')
  const [fileName, setFileName] = useState(() => defaultFileName(config.project.name, info, ext))
  const [projects, setProjects] = useState<PickerProject[] | null>(null)
  const [projectQuery, setProjectQuery] = useState('')
  const [projectId, setProjectId] = useState<string | null>(config.project.shootportalProjectId)
  const [storage, setStorage] = useState<{ usedBytes: number; limitBytes: number | null } | null>(null)
  const [states, setStates] = useState<Record<Destination, DestinationState>>({
    project: { status: 'idle', progress: 0, message: null },
    library: { status: 'idle', progress: 0, message: null },
    download: { status: 'idle', progress: 0, message: null },
  })
  // One idempotency token per destination+target for this rendered file.
  const tokens = useRef(new Map<string, string>())
  const abort = useRef<AbortController | null>(null)
  const revision = useCloudSyncStore((s) => s.revision)

  useEffect(() => {
    void hostApi<{ projects: PickerProject[] }>('/shootportal-projects')
      .then((data) => setProjects(data.projects))
      .catch(() => setProjects([]))
    void config.bridge
      .storageSummary()
      .then(setStorage)
      .catch(() => setStorage(null))
  }, [config])

  // Leaving the page mid-upload loses it: warn like any upload in ShootPortal.
  const busy = Object.values(states).some((s) => s.status === 'working')
  useEffect(() => {
    if (!busy) return
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault()
      event.returnValue = ''
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [busy])

  const filteredProjects = useMemo(() => {
    const q = projectQuery.trim().toLowerCase()
    const list = projects ?? []
    return q
      ? list.filter((p) =>
          [p.name, p.address ?? '', p.clientName ?? ''].some((v) => v.toLowerCase().includes(q)),
        )
      : list
  }, [projects, projectQuery])
  const selectedProject = projects?.find((p) => p.id === projectId) ?? null

  const overQuota =
    storage?.limitBytes != null && storage.usedBytes + result.fileSize > storage.limitBytes

  const setState = (dest: Destination, next: Partial<DestinationState>) =>
    setStates((prev) => ({ ...prev, [dest]: { ...prev[dest], ...next } }))

  const deliverCloud = async (dest: 'project' | 'library') => {
    const target = dest === 'project' ? `${dest}:${projectId}:${visibility}` : dest
    let clientToken = tokens.current.get(target)
    if (!clientToken) {
      clientToken = token()
      tokens.current.set(target, clientToken)
    }
    const controller = new AbortController()
    abort.current = controller
    setState(dest, { status: 'working', progress: 0, message: 'Preparing upload…' })
    try {
      const file = new File([result.blob], fileName, { type: result.mimeType.split(';')[0] })
      const { mediaAssetId } = await config.bridge.uploadExport({
        file,
        studioProjectId: config.projectId,
        destination: dest,
        projectId: dest === 'project' ? projectId : null,
        visibility: dest === 'project' ? visibility : 'admin',
        clientToken,
        title: fileName.replace(/\.[a-z0-9]+$/i, ''),
        variantLabel: info.variantLabel ?? null,
        projectRevision: revision || null,
        width: info.width,
        height: info.height,
        fps: info.fps,
        durationSeconds: result.duration,
        settings: {
          codec: info.codec,
          container: info.container,
          quality: info.quality,
          variant: info.variantLabel ?? 'Main',
          timelineMappable: !info.variantLabel,
        },
        onProgress: (u) =>
          setState(dest, {
            progress: Math.round(u.progress),
            message:
              u.phase === 'uploading'
                ? `Uploading… ${formatBytes(u.bytesLoaded)} of ${formatBytes(u.bytesTotal)}`
                : u.phase === 'saving' || u.phase === 'finalizing'
                  ? 'Finishing…'
                  : 'Preparing…',
          }),
        signal: controller.signal,
      })
      setState(dest, {
        status: 'done',
        progress: 100,
        message: null,
        mediaAssetId,
        projectId: dest === 'project' ? projectId : null,
        visibility: dest === 'project' ? visibility : 'admin',
      })
    } catch (error) {
      const aborted = error instanceof DOMException && error.name === 'AbortError'
      setState(dest, {
        status: 'error',
        message: aborted
          ? 'Upload cancelled.'
          : error instanceof Error
            ? error.message
            : 'Upload failed. Try again. It will not create a duplicate.',
      })
    } finally {
      abort.current = null
    }
  }

  const downloadToken = () => {
    let value = tokens.current.get('download')
    if (!value) {
      value = token()
      tokens.current.set('download', value)
    }
    return value
  }

  const deliverDownload = async () => {
    setState('download', { status: 'working', progress: 0, message: 'Saving…' })
    try {
      const picker = (window as Window & {
        showSaveFilePicker?: (options: unknown) => Promise<FileSystemFileHandle>
      }).showSaveFilePicker
      if (picker) {
        try {
          const handle = await picker({
            suggestedName: fileName,
            types: [{ description: 'Video', accept: { [result.mimeType.split(';')[0]!]: [`.${ext}`] } }],
          })
          const writable = await handle.createWritable()
          await result.blob.stream().pipeTo(writable)
        } catch (error) {
          if (error instanceof DOMException && error.name === 'AbortError') {
            setState('download', { status: 'idle', progress: 0, message: null })
            return
          }
          throw error
        }
      } else {
        const url = URL.createObjectURL(result.blob)
        const a = document.createElement('a')
        a.href = url
        a.download = fileName
        document.body.appendChild(a)
        a.click()
        a.remove()
        setTimeout(() => URL.revokeObjectURL(url), 60_000)
      }
      // History only — no upload, no media row, no cloud storage used.
      void hostApi('/exports/download', {
        method: 'POST',
        json: {
          studioProjectId: config.projectId,
          clientToken: downloadToken(),
          fileName,
          fileSize: result.fileSize,
          variantLabel: info.variantLabel ?? null,
          projectRevision: revision || null,
          width: info.width,
          height: info.height,
          fps: info.fps,
          durationSeconds: result.duration,
          settings: { codec: info.codec, container: info.container, quality: info.quality },
        },
      }).catch(() => undefined)
      setState('download', { status: 'done', progress: 100, message: null })
    } catch (error) {
      setState('download', {
        status: 'error',
        message: error instanceof Error ? error.message : 'Could not save the file.',
      })
    }
  }

  const run = () => {
    if (destination === 'download') void deliverDownload()
    else void deliverCloud(destination)
  }

  const current = states[destination]
  // Saved to the currently chosen target (same project and visibility, or the library).
  const savedHere =
    destination === 'project'
      ? states.project.status === 'done' && states.project.projectId === projectId && states.project.visibility === visibility
      : destination === 'library' && states.library.status === 'done'
  const doneAny = Object.entries(states).filter(([, s]) => s.status === 'done')
  const canRun =
    current.status !== 'working' &&
    fileName.trim().length > 0 &&
    (destination === 'download' ||
      (canUpload &&
        (destination === 'library' ? config.permissions.saveToLibrary : config.permissions.saveToProject) &&
        (destination !== 'project' || !!projectId)))

  const options: Array<{ id: Destination; title: string; body: string; icon: typeof FolderOpen; disabled?: string }> = [
    {
      id: 'project',
      title: 'Save to a project',
      body: 'Adds the video to a ShootPortal project. You choose whether the client can see it.',
      icon: FolderOpen,
      disabled: !canUpload
        ? 'Export as MP4 or MOV to save to ShootPortal.'
        : !config.permissions.saveToProject
          ? 'Your role cannot add videos to projects.'
          : undefined,
    },
    {
      id: 'library',
      title: 'Save to Media Library',
      body: 'Keeps it in your library without a project. Never shown to clients until you add it to one.',
      icon: ImageIcon,
      disabled: !canUpload
        ? 'Export as MP4 or MOV to save to ShootPortal.'
        : !config.permissions.saveToLibrary
          ? 'Only the account owner can file videos outside a project.'
          : undefined,
    },
    {
      id: 'download',
      title: 'Download to this computer',
      body: 'Saves the file to your computer only. Nothing is uploaded and no cloud storage is used.',
      icon: Download,
    },
  ]

  return (
    <div className="space-y-4" aria-label="Deliver your video">
      <fieldset className="grid gap-2 sm:grid-cols-3">
        <legend className="mb-2 text-sm font-medium">Where should this video go?</legend>
        {options.map((o) => (
          <label
            key={o.id}
            className={cn(
              'flex cursor-pointer flex-col gap-1 rounded-lg border p-3 text-sm transition',
              destination === o.id ? 'border-primary bg-primary/10' : 'border-border hover:bg-accent',
              o.disabled && 'cursor-not-allowed opacity-50',
            )}
            title={o.disabled}
          >
            <input
              type="radio"
              name="sp-destination"
              className="sr-only"
              checked={destination === o.id}
              disabled={!!o.disabled}
              onChange={() => setDestination(o.id)}
            />
            <span className="flex items-center gap-2 font-medium">
              <o.icon className="h-4 w-4" aria-hidden /> {o.title}
              {states[o.id].status === 'done' && (
                <CheckCircle2 className="ml-auto h-4 w-4 text-emerald-400" aria-label="Done" />
              )}
            </span>
            <span className="text-xs text-muted-foreground">{o.disabled ?? o.body}</span>
          </label>
        ))}
      </fieldset>

      {destination === 'project' && (
        <div className="space-y-3 rounded-lg border border-border p-3">
          <div>
            <label className="text-xs font-medium text-muted-foreground" htmlFor="sp-project-search">
              Project
            </label>
            <Input
              id="sp-project-search"
              value={projectQuery}
              onChange={(e) => setProjectQuery(e.target.value)}
              placeholder={selectedProject ? selectedProject.name : 'Search projects by name, address or client'}
              className="mt-1"
            />
            <ul className="mt-2 max-h-36 overflow-y-auto rounded-md border border-border" role="listbox" aria-label="Projects">
              {projects === null ? (
                <li className="flex items-center gap-2 p-2 text-xs text-muted-foreground">
                  <Loader2 className="h-3 w-3 animate-spin" /> Loading…
                </li>
              ) : filteredProjects.length === 0 ? (
                <li className="p-2 text-xs text-muted-foreground">No projects found.</li>
              ) : (
                filteredProjects.slice(0, 60).map((p) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={p.id === projectId}
                      onClick={() => setProjectId(p.id)}
                      className={cn(
                        'flex w-full flex-col px-2 py-1.5 text-left text-xs hover:bg-accent',
                        p.id === projectId && 'bg-primary/15',
                      )}
                    >
                      <span className="font-medium text-foreground">{p.name}</span>
                      <span className="text-muted-foreground">
                        {[p.address !== p.name ? p.address : null, p.clientName].filter(Boolean).join(' · ') || '—'}
                      </span>
                    </button>
                  </li>
                ))
              )}
            </ul>
          </div>
          <fieldset>
            <legend className="text-xs font-medium text-muted-foreground">Can the client see it?</legend>
            <div className="mt-1 grid gap-2 sm:grid-cols-2">
              <label
                className={cn(
                  'flex cursor-pointer items-start gap-2 rounded-md border p-2 text-xs',
                  visibility === 'admin' ? 'border-primary bg-primary/10' : 'border-border',
                )}
              >
                <input type="radio" name="sp-visibility" checked={visibility === 'admin'} onChange={() => setVisibility('admin')} />
                <span>
                  <span className="flex items-center gap-1 font-medium text-foreground">
                    <EyeOff className="h-3.5 w-3.5" /> Hidden from client
                  </span>
                  Saved for your team only. You can show it later from the project.
                </span>
              </label>
              <label
                className={cn(
                  'flex cursor-pointer items-start gap-2 rounded-md border p-2 text-xs',
                  visibility === 'client' ? 'border-primary bg-primary/10' : 'border-border',
                )}
              >
                <input type="radio" name="sp-visibility" checked={visibility === 'client'} onChange={() => setVisibility('client')} />
                <span>
                  <span className="flex items-center gap-1 font-medium text-foreground">
                    <Users className="h-3.5 w-3.5" /> Visible to client
                  </span>
                  Appears in the client's gallery (your delivery and payment settings still apply). They get your usual
                  new-video email if you have it turned on, and can leave timestamped comments.
                </span>
              </label>
            </div>
          </fieldset>
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <label className="text-xs font-medium text-muted-foreground" htmlFor="sp-file-name">
            File name
          </label>
          <Input id="sp-file-name" value={fileName} onChange={(e) => setFileName(e.target.value)} className="mt-1" />
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <HardDrive className="h-4 w-4" />
          {destination === 'download' ? (
            <span>{formatBytes(result.fileSize)} · no cloud storage used</span>
          ) : (
            <span>
              Uses {formatBytes(result.fileSize)} of cloud storage
              {storage?.limitBytes
                ? ` (${formatBytes(storage.usedBytes)} of ${formatBytes(storage.limitBytes)} used)`
                : ''}
            </span>
          )}
        </div>
      </div>
      {destination !== 'download' && overQuota && (
        <p className="rounded-md border border-amber-500/40 bg-amber-500/10 p-2 text-xs text-amber-200">
          This upload would put you over your plan's storage allowance. It will still save; consider
          removing old media or upgrading your plan.
        </p>
      )}

      {current.status === 'working' && (
        <div className="space-y-1" role="status" aria-live="polite">
          <div className="h-1.5 overflow-hidden rounded-full bg-muted">
            <div className="h-full bg-primary transition-all" style={{ width: `${current.progress}%` }} />
          </div>
          <p className="text-xs text-muted-foreground">{current.message}</p>
        </div>
      )}
      {current.status === 'error' && (
        <p role="alert" className="text-xs text-red-400">
          {current.message}
        </p>
      )}

      {doneAny.length > 0 && (
        <ul className="space-y-1 rounded-lg border border-emerald-700/50 bg-emerald-950/40 p-3 text-xs text-emerald-200">
          {doneAny.map(([dest, s]) => (
            <li key={dest} className="flex flex-wrap items-center gap-2">
              <CheckCircle2 className="h-4 w-4" />
              {dest === 'download'
                ? 'Saved to this computer.'
                : dest === 'library'
                  ? 'Saved to your Media Library.'
                  : `Saved to ${projects?.find((p) => p.id === s.projectId)?.name ?? 'the project'}, ${
                      s.visibility === 'client' ? 'visible to the client' : 'hidden from the client'
                    }.`}
              {dest === 'project' && s.projectId && (
                <a className="underline" href={`/admin/projects/${s.projectId}`} target="_blank" rel="noreferrer">
                  Open project
                </a>
              )}
              {dest === 'project' && s.visibility === 'client' && (
                <span className="inline-flex items-center gap-1 text-emerald-300/80">
                  <MessageSquareText className="h-3 w-3" /> Client comments will appear in Studio and the project.
                </span>
              )}
              {dest === 'library' && (
                <a className="underline" href="/admin/media" target="_blank" rel="noreferrer">
                  Open Media Library
                </a>
              )}
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-wrap justify-between gap-2">
        <Button variant="secondary" onClick={onReturnToEditor} disabled={busy}>
          Return to editor
        </Button>
        <div className="flex gap-2">
          {current.status === 'working' && destination !== 'download' && (
            <Button variant="outline" onClick={() => abort.current?.abort()}>
              Cancel upload
            </Button>
          )}
          {savedHere ? (
            // Already delivered to this exact target: the next useful step is to look at it,
            // not to save again.
            <Button
              onClick={() =>
                window.open(destination === 'project' ? `/admin/projects/${projectId}` : '/admin/media', '_blank', 'noopener')
              }
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              {destination === 'project' ? 'Open project' : 'Open Media Library'}
            </Button>
          ) : (
            <Button onClick={run} disabled={!canRun}>
              {current.status === 'working' && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {destination === 'download'
                ? states.download.status === 'done'
                  ? 'Download again'
                  : 'Download'
                : states[destination].status === 'error'
                  ? 'Retry'
                  : destination === 'project'
                    ? visibility === 'client'
                      ? 'Save & show to client'
                      : 'Save (hidden from client)'
                    : 'Save to library'}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

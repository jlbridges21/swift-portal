/**
 * ShootPortal Library tab: the business's media, grouped by ShootPortal project,
 * imported into the open video without duplicating anything in the cloud (files are
 * streamed into this computer's private Studio cache and linked).
 * Also: optional cloud backup of footage that only lives on this computer.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { CheckSquare, CloudUpload, Film, ImageIcon, Loader2, Plus, Search, Square, X } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/shared/ui/cn'
import { getMediaForProject, updateMedia } from '@/infrastructure/storage'
import type { MediaMetadata } from '@/types/storage'
import { getHostConfig, hostApi } from '../host'
import { importLibraryAsset } from '../library-import'
import { TAG_ASSET, TAG_BACKUP, TAG_BRAND, TAG_MUSIC } from '../media-manifest'
import { appendMediaToTimeline, refreshMediaLibrary } from '../timeline-helpers'

interface LibraryAssetView {
  id: string
  kind: 'video' | 'photo'
  title: string
  fileName: string | null
  mimeType: string | null
  fileSize: number | null
  width: number | null
  height: number | null
  durationSeconds: number | null
  projectId: string | null
  projectName: string
  thumbnailUrl: string | null
}

interface ProjectOption {
  id: string
  name: string
  address: string | null
}

function formatBytes(bytes: number | null | undefined): string {
  if (!bytes) return '—'
  if (bytes >= 1e9) return `${(bytes / 1e9).toFixed(1)} GB`
  return `${Math.max(1, Math.round(bytes / 1e6))} MB`
}

function formatDuration(seconds: number | null): string {
  if (!seconds) return ''
  const m = Math.floor(seconds / 60)
  return `${m}:${String(Math.round(seconds % 60)).padStart(2, '0')}`
}

export function LibraryPanel() {
  const config = getHostConfig()
  const [view, setView] = useState<'browse' | 'backup'>('browse')
  return (
    <div className="flex h-full flex-col">
      <div className="flex gap-1 border-b border-border p-2">
        <button
          type="button"
          onClick={() => setView('browse')}
          className={cn('rounded px-2 py-1 text-xs', view === 'browse' ? 'bg-primary/20 text-foreground' : 'text-muted-foreground')}
        >
          Media library
        </button>
        {config.features.cloudBackup && (
          <button
            type="button"
            onClick={() => setView('backup')}
            className={cn('rounded px-2 py-1 text-xs', view === 'backup' ? 'bg-primary/20 text-foreground' : 'text-muted-foreground')}
          >
            Back up footage
          </button>
        )}
      </div>
      {view === 'browse' ? <BrowseView /> : <BackupView />}
    </div>
  )
}

function BrowseView() {
  const config = getHostConfig()
  const [projects, setProjects] = useState<ProjectOption[]>([])
  const [projectId, setProjectId] = useState<string>(config.project.shootportalProjectId ?? 'all')
  const [type, setType] = useState<'video' | 'photo' | 'all'>('video')
  const [query, setQuery] = useState('')
  const [debounced, setDebounced] = useState('')
  const [assets, setAssets] = useState<LibraryAssetView[] | null>(null)
  const [page, setPage] = useState(1)
  const [pages, setPages] = useState(1)
  const [selected, setSelected] = useState<string[]>([])
  const [importing, setImporting] = useState<{ done: number; total: number; current: string; pct: number } | null>(null)
  const [error, setError] = useState<string | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => {
    void hostApi<{ projects: ProjectOption[] }>('/shootportal-projects')
      .then((d) => setProjects(d.projects))
      .catch(() => setProjects([]))
  }, [])
  useEffect(() => {
    const t = setTimeout(() => setDebounced(query.trim()), 300)
    return () => clearTimeout(t)
  }, [query])

  const load = useCallback(
    async (nextPage: number, append: boolean) => {
      setError(null)
      if (!append) setAssets(null)
      try {
        const params = new URLSearchParams({ project: projectId, type, page: String(nextPage) })
        if (debounced) params.set('q', debounced)
        const data = await hostApi<{ assets: LibraryAssetView[]; pages: number }>(`/media?${params}`)
        setAssets((prev) => (append && prev ? [...prev, ...data.assets] : data.assets))
        setPages(data.pages)
        setPage(nextPage)
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Could not load your media.')
        setAssets([])
      }
    },
    [projectId, type, debounced],
  )
  useEffect(() => {
    void load(1, false)
    setSelected([])
  }, [load])

  const toggle = (id: string) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  const allSelected = !!assets?.length && assets.every((a) => selected.includes(a.id))

  const importSelected = async (addToTimeline: boolean) => {
    if (!assets) return
    const chosen = assets.filter((a) => selected.includes(a.id))
    if (chosen.length === 0) return
    const controller = new AbortController()
    abortRef.current = controller
    const imported: MediaMetadata[] = []
    const failures: string[] = []
    for (let i = 0; i < chosen.length; i += 1) {
      const asset = chosen[i]!
      setImporting({ done: i, total: chosen.length, current: asset.title, pct: 0 })
      try {
        const media = await importLibraryAsset(asset.id, config.projectId, {
          signal: controller.signal,
          onProgress: (loaded, total) =>
            setImporting({ done: i, total: chosen.length, current: asset.title, pct: total ? Math.round((loaded / total) * 100) : 0 }),
        })
        imported.push(media)
      } catch (e) {
        if (e instanceof DOMException && e.name === 'AbortError') break
        failures.push(`${asset.title}: ${e instanceof Error ? e.message : 'failed'}`)
      }
    }
    abortRef.current = null
    setImporting(null)
    await refreshMediaLibrary()
    if (addToTimeline && imported.length) await appendMediaToTimeline(imported)
    if (imported.length) {
      toast.success(`${imported.length} file${imported.length === 1 ? '' : 's'} added${addToTimeline ? ' to the timeline' : ' to This video'}`)
    }
    if (failures.length) toast.error('Some files could not be imported', { description: failures.slice(0, 3).join('\n') })
    setSelected([])
  }

  const totalSize = useMemo(
    () => (assets ?? []).filter((a) => selected.includes(a.id)).reduce((s, a) => s + (a.fileSize ?? 0), 0),
    [assets, selected],
  )

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="space-y-2 border-b border-border p-2">
        <select
          aria-label="ShootPortal project"
          value={projectId}
          onChange={(e) => setProjectId(e.target.value)}
          className="h-8 w-full rounded-md border border-border bg-background px-2 text-xs"
        >
          <option value="all">All media</option>
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
        <div className="flex gap-1">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" className="h-8 pl-7 text-xs" aria-label="Search media" />
          </div>
          <select
            aria-label="Type"
            value={type}
            onChange={(e) => setType(e.target.value as typeof type)}
            className="h-8 rounded-md border border-border bg-background px-1 text-xs"
          >
            <option value="video">Videos</option>
            <option value="photo">Photos</option>
            <option value="all">All</option>
          </select>
        </div>
        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
          <button type="button" className="inline-flex items-center gap-1 hover:text-foreground" onClick={() => setSelected(allSelected ? [] : (assets ?? []).map((a) => a.id))}>
            {allSelected ? <CheckSquare className="h-3.5 w-3.5" /> : <Square className="h-3.5 w-3.5" />} Select all
          </button>
          {selected.length > 0 && <span>{selected.length} selected · {formatBytes(totalSize)}</span>}
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-2">
        {error && <p className="p-2 text-xs text-red-400">{error}</p>}
        {assets === null ? (
          <p className="flex items-center gap-2 p-2 text-xs text-muted-foreground">
            <Loader2 className="h-3.5 w-3.5 animate-spin" /> Loading…
          </p>
        ) : assets.length === 0 ? (
          <p className="p-2 text-xs text-muted-foreground">No media here yet. Upload footage to a project in ShootPortal, or import files from your computer in “This video”.</p>
        ) : (
          <ul className="grid grid-cols-2 gap-2">
            {assets.map((a) => {
              const isSelected = selected.includes(a.id)
              return (
                <li key={a.id}>
                  <button
                    type="button"
                    onClick={() => toggle(a.id)}
                    aria-pressed={isSelected}
                    title={`${a.title}\n${a.projectName}${a.width ? `\n${a.width}×${a.height}` : ''}\n${formatBytes(a.fileSize)}`}
                    className={cn(
                      'group relative block w-full overflow-hidden rounded-md border text-left',
                      isSelected ? 'border-primary ring-1 ring-primary' : 'border-border hover:border-muted-foreground',
                    )}
                  >
                    <div className="aspect-video bg-black">
                      {a.thumbnailUrl ? (
                        <img src={a.thumbnailUrl} alt="" loading="lazy" className="h-full w-full object-cover" />
                      ) : (
                        <div className="flex h-full items-center justify-center text-muted-foreground">
                          {a.kind === 'video' ? <Film className="h-5 w-5" /> : <ImageIcon className="h-5 w-5" />}
                        </div>
                      )}
                    </div>
                    {a.durationSeconds ? (
                      <span className="absolute bottom-6 right-1 rounded bg-black/70 px-1 text-[10px] tabular-nums text-white">{formatDuration(a.durationSeconds)}</span>
                    ) : null}
                    {a.width && a.height && Math.max(a.width, a.height) >= 3800 ? (
                      <span className="absolute left-1 top-1 rounded bg-black/70 px-1 text-[10px] font-semibold text-white">4K</span>
                    ) : null}
                    <span className="block truncate px-1.5 py-1 text-[11px] text-foreground">{a.title}</span>
                    {isSelected && <span className="absolute right-1 top-1 h-3 w-3 rounded-full bg-primary" />}
                  </button>
                </li>
              )
            })}
          </ul>
        )}
        {assets && page < pages && (
          <Button variant="ghost" size="sm" className="mt-2 w-full" onClick={() => void load(page + 1, true)}>
            Load more
          </Button>
        )}
      </div>

      <div className="space-y-2 border-t border-border p-2">
        {importing ? (
          <div className="space-y-1" role="status" aria-live="polite">
            <div className="flex items-center justify-between text-[11px] text-muted-foreground">
              <span className="truncate">
                Downloading {importing.done + 1} of {importing.total}: {importing.current}
              </span>
              <button type="button" aria-label="Cancel import" onClick={() => abortRef.current?.abort()}>
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="h-1 overflow-hidden rounded bg-muted">
              <div className="h-full bg-primary transition-all" style={{ width: `${importing.pct}%` }} />
            </div>
          </div>
        ) : (
          <div className="flex gap-1">
            <Button size="sm" className="flex-1" disabled={selected.length === 0} onClick={() => void importSelected(true)}>
              <Plus className="mr-1 h-3.5 w-3.5" /> Add to timeline
            </Button>
            <Button size="sm" variant="outline" disabled={selected.length === 0} onClick={() => void importSelected(false)}>
              Import
            </Button>
          </div>
        )}
        <p className="text-[10px] leading-snug text-muted-foreground">
          Files are cached on this computer for editing; nothing is copied in your ShootPortal storage.
        </p>
      </div>
    </div>
  )
}

function isLocalOnly(media: MediaMetadata): boolean {
  const tags = media.tags ?? []
  return !tags.some((t) => t.startsWith(TAG_ASSET) || t.startsWith(TAG_MUSIC) || t.startsWith(TAG_BRAND) || t.startsWith(TAG_BACKUP))
}

function BackupView() {
  const config = getHostConfig()
  const [media, setMedia] = useState<MediaMetadata[] | null>(null)
  const [selected, setSelected] = useState<string[]>([])
  const [target, setTarget] = useState<'project' | 'library'>(config.project.shootportalProjectId ? 'project' : 'library')
  const [storage, setStorage] = useState<{ usedBytes: number; limitBytes: number | null } | null>(null)
  const [progress, setProgress] = useState<{ name: string; pct: number; done: number; total: number } | null>(null)

  const refresh = useCallback(async () => {
    const list = await getMediaForProject(config.projectId).catch(() => [])
    setMedia(list.filter((m) => isLocalOnly(m) && (m.mimeType.startsWith('video/') || m.mimeType.startsWith('image/'))))
  }, [config.projectId])
  useEffect(() => {
    void refresh()
    void config.bridge.storageSummary().then(setStorage).catch(() => setStorage(null))
  }, [refresh, config])

  const chosen = (media ?? []).filter((m) => selected.includes(m.id))
  const total = chosen.reduce((s, m) => s + m.fileSize, 0)
  const canProject = !!config.project.shootportalProjectId && config.permissions.saveToProject
  const canLibrary = config.permissions.saveToLibrary

  const run = async () => {
    const { mediaLibraryService } = await import('@/features/media-library/services/media-library-service')
    let ok = 0
    for (let i = 0; i < chosen.length; i += 1) {
      const m = chosen[i]!
      setProgress({ name: m.fileName, pct: 0, done: i, total: chosen.length })
      try {
        const blob = await mediaLibraryService.getMediaFile(m)
        if (!blob) throw new Error('The original file is not available on this computer.')
        const file = new File([blob], m.fileName, { type: m.mimeType })
        const { mediaAssetId } = await config.bridge.uploadFootage({
          file,
          projectId: target === 'project' ? config.project.shootportalProjectId : null,
          onProgress: (u) => setProgress({ name: m.fileName, pct: Math.round(u.progress), done: i, total: chosen.length }),
        })
        await updateMedia(m.id, { tags: [...(m.tags ?? []), `${TAG_BACKUP}${mediaAssetId}`] })
        ok += 1
      } catch (e) {
        toast.error(`Backup failed: ${m.fileName}`, { description: e instanceof Error ? e.message : undefined })
      }
    }
    setProgress(null)
    setSelected([])
    if (ok) toast.success(`${ok} file${ok === 1 ? '' : 's'} backed up to ShootPortal`, { description: 'They can now be reopened on any computer.' })
    await refresh()
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="space-y-2 border-b border-border p-2 text-[11px] text-muted-foreground">
        <p>
          Footage you import from your computer stays on your computer. Back it up to keep a copy in ShootPortal and edit this
          video from another computer. Uses your cloud storage.
        </p>
        <div className="flex gap-1">
          <button
            type="button"
            disabled={!canProject}
            onClick={() => setTarget('project')}
            className={cn('flex-1 rounded border px-2 py-1', target === 'project' ? 'border-primary text-foreground' : 'border-border', !canProject && 'opacity-40')}
          >
            {config.project.shootportalProjectName ? `To ${config.project.shootportalProjectName}` : 'To linked project'}
          </button>
          <button
            type="button"
            disabled={!canLibrary}
            onClick={() => setTarget('library')}
            className={cn('flex-1 rounded border px-2 py-1', target === 'library' ? 'border-primary text-foreground' : 'border-border', !canLibrary && 'opacity-40')}
          >
            To Media Library
          </button>
        </div>
        <p className="text-[10px]">Backups are hidden from clients.</p>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto p-2">
        {media === null ? (
          <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
        ) : media.length === 0 ? (
          <p className="text-xs text-muted-foreground">Everything in this video is already in ShootPortal.</p>
        ) : (
          <ul className="space-y-1">
            {media.map((m) => (
              <li key={m.id}>
                <label className="flex cursor-pointer items-center gap-2 rounded px-1 py-1 text-xs hover:bg-accent">
                  <input
                    type="checkbox"
                    checked={selected.includes(m.id)}
                    onChange={() => setSelected((s) => (s.includes(m.id) ? s.filter((x) => x !== m.id) : [...s, m.id]))}
                  />
                  <span className="min-w-0 flex-1 truncate">{m.fileName}</span>
                  <span className="tabular-nums text-muted-foreground">{formatBytes(m.fileSize)}</span>
                </label>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="space-y-2 border-t border-border p-2 text-[11px]">
        {progress ? (
          <div role="status">
            <p className="truncate text-muted-foreground">
              Uploading {progress.done + 1}/{progress.total}: {progress.name} ({progress.pct}%)
            </p>
            <div className="mt-1 h-1 overflow-hidden rounded bg-muted">
              <div className="h-full bg-primary" style={{ width: `${progress.pct}%` }} />
            </div>
          </div>
        ) : (
          <>
            <p className="text-muted-foreground">
              {selected.length ? `${formatBytes(total)} will be uploaded` : 'Select files to back up'}
              {storage?.limitBytes ? ` · ${formatBytes(storage.usedBytes)} of ${formatBytes(storage.limitBytes)} used` : ''}
            </p>
            {storage?.limitBytes != null && storage.usedBytes + total > storage.limitBytes && (
              <p className="text-amber-300">This is more than your plan's remaining storage.</p>
            )}
            <Button size="sm" className="w-full" disabled={!selected.length || (target === 'project' ? !canProject : !canLibrary)} onClick={() => void run()}>
              <CloudUpload className="mr-1 h-3.5 w-3.5" /> Back up {selected.length || ''}
            </Button>
          </>
        )}
      </div>
    </div>
  )
}

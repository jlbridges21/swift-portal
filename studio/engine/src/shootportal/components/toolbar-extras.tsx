/**
 * ShootPortal additions to the editor top bar: cloud-save status (with conflict
 * resolution), version history + named checkpoints, and Save as template.
 */

import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { AlertTriangle, Cloud, CloudOff, History, LayoutTemplate, Loader2, RotateCcw, Save, Wand2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { getMediaForProject, updateProject } from '@/infrastructure/storage'
import { getHostConfig, hostApi } from '../host'
import { pushNow, readLocalDocument, documentDurationSeconds, useCloudSyncStore } from '../cloud-sync'
import { getDocument, postSnapshot } from '../document-transport'
import { buildManifest } from '../media-manifest'
import { hashDocument, writeSyncState } from '../sync-state'
import { buildCustomTemplateFromTimeline } from '../templates/custom-template-builder'

const LazyOutputVersionsDialog = lazy(() =>
  import('../export/output-versions-dialog').then((m) => ({ default: m.OutputVersionsDialog })),
)

function CloudStatus() {
  const { status, message, lastSavedAt } = useCloudSyncStore()
  const [resolving, setResolving] = useState(false)
  const config = getHostConfig()
  const label =
    status === 'saved'
      ? 'Saved'
      : status === 'saving'
        ? 'Saving…'
        : status === 'pending'
          ? 'Unsaved changes'
          : status === 'offline'
            ? 'Offline · saved on this computer'
            : status === 'conflict'
              ? 'Saved elsewhere'
              : status === 'error'
                ? 'Not saved to cloud'
                : ''
  const Icon = status === 'offline' || status === 'error' ? CloudOff : status === 'conflict' ? AlertTriangle : status === 'saving' ? Loader2 : Cloud

  const loadLatest = async () => {
    const { payload, revision } = await getDocument(config.projectId)
    if (payload?.document) {
      const { id: _id, ...rest } = payload.document as { id: string }
      await updateProject(config.projectId, rest as never)
      const local = await readLocalDocument(config.projectId)
      writeSyncState(config.projectId, {
        syncedRevision: revision,
        syncedLocalUpdatedAt: Number(local?.updatedAt) || Date.now(),
        syncedHash: local ? hashDocument(JSON.stringify(local)) : undefined,
      })
    }
    window.location.reload()
  }

  return (
    <>
      <button
        type="button"
        onClick={() => (status === 'conflict' ? setResolving(true) : status === 'error' ? void pushNow(config.projectId) : undefined)}
        className="flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] text-muted-foreground hover:bg-accent"
        title={message ?? (lastSavedAt ? `Saved to ShootPortal at ${new Date(lastSavedAt).toLocaleTimeString()}` : 'Edits save automatically')}
        aria-live="polite"
      >
        <Icon className={`h-3.5 w-3.5 ${status === 'saving' ? 'animate-spin' : ''} ${status === 'conflict' || status === 'error' ? 'text-amber-400' : ''}`} />
        <span className="hidden xl:inline">{label}</span>
      </button>
      <Dialog open={resolving} onOpenChange={setResolving}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>This video was saved somewhere else</DialogTitle>
            <DialogDescription>
              Another window or computer saved a newer version while you were editing. Choose which version to keep — the other one stays in Version history either way.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => void loadLatest()}>
              Open the newer version
            </Button>
            <Button
              onClick={async () => {
                setResolving(false)
                await pushNow(config.projectId, { force: true })
              }}
            >
              Keep my changes
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

interface VersionRow {
  id: string
  revision: number
  kind: 'auto' | 'named' | 'conflict' | 'before-restore'
  label: string | null
  durationSeconds: number | null
  createdAt: string
  createdByName: string | null
}

function VersionsDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const config = getHostConfig()
  const [versions, setVersions] = useState<VersionRow[] | null>(null)
  const [label, setLabel] = useState('')
  const [busy, setBusy] = useState<string | null>(null)
  const load = useCallback(() => {
    setVersions(null)
    void hostApi<{ versions: VersionRow[] }>(`/projects/${config.projectId}/versions`)
      .then((d) => setVersions(d.versions))
      .catch(() => setVersions([]))
  }, [config.projectId])
  useEffect(() => {
    if (open) load()
  }, [open, load])

  const checkpoint = async () => {
    setBusy('checkpoint')
    try {
      await pushNow(config.projectId)
      const doc = await readLocalDocument(config.projectId)
      if (!doc) throw new Error('Nothing to save yet')
      const media = await getMediaForProject(config.projectId).catch(() => [])
      await postSnapshot(config.projectId, { document: doc, mediaManifest: buildManifest(media) as Record<string, unknown>, durationSeconds: documentDurationSeconds(doc) }, { kind: 'named', label: label.trim() || `Checkpoint ${new Date().toLocaleString()}` })
      setLabel('')
      toast.success('Checkpoint saved')
      load()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Could not save the checkpoint')
    } finally {
      setBusy(null)
    }
  }

  const restore = async (v: VersionRow) => {
    if (!window.confirm('Restore this version? Your current version is kept in history first, so you can switch back.')) return
    setBusy(v.id)
    try {
      await pushNow(config.projectId)
      await hostApi(`/projects/${config.projectId}/versions/${v.id}/restore`, { method: 'POST' })
      toast.success('Version restored — reopening…')
      setTimeout(() => window.location.reload(), 600)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Could not restore')
      setBusy(null)
    }
  }

  const kindLabel = { auto: 'Autosave', named: 'Checkpoint', conflict: 'Kept copy', 'before-restore': 'Before restore' } as const
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Version history</DialogTitle>
          <DialogDescription>Studio keeps automatic snapshots while you work. Save a named checkpoint before big changes.</DialogDescription>
        </DialogHeader>
        <div className="flex gap-2">
          <Input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Checkpoint name (optional)" className="h-8 text-xs" />
          <Button size="sm" onClick={() => void checkpoint()} disabled={busy === 'checkpoint'}>
            {busy === 'checkpoint' ? <Loader2 className="mr-1 h-3.5 w-3.5 animate-spin" /> : <Save className="mr-1 h-3.5 w-3.5" />} Save checkpoint
          </Button>
        </div>
        <div className="max-h-80 overflow-y-auto rounded-md border border-border">
          {versions === null ? (
            <p className="flex items-center gap-2 p-3 text-xs text-muted-foreground">
              <Loader2 className="h-3.5 w-3.5 animate-spin" /> Loading…
            </p>
          ) : versions.length === 0 ? (
            <p className="p-3 text-xs text-muted-foreground">No earlier versions yet. Snapshots appear about every 15 minutes of editing.</p>
          ) : (
            <ul className="divide-y divide-border">
              {versions.map((v) => (
                <li key={v.id} className="flex items-center gap-3 px-3 py-2 text-xs">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{v.label || kindLabel[v.kind]}</p>
                    <p className="text-muted-foreground">
                      {new Date(v.createdAt).toLocaleString()} · {kindLabel[v.kind]}
                      {v.createdByName ? ` · ${v.createdByName}` : ''}
                    </p>
                  </div>
                  <Button size="sm" variant="outline" className="h-7 text-[11px]" disabled={busy === v.id} onClick={() => void restore(v)}>
                    <RotateCcw className="mr-1 h-3 w-3" /> Restore
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

function SaveTemplateDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const config = getHostConfig()
  const [name, setName] = useState(`${config.project.name} template`)
  const [description, setDescription] = useState('')
  const [keepText, setKeepText] = useState(false)
  const [saving, setSaving] = useState(false)
  const save = async () => {
    setSaving(true)
    try {
      const { definition, aspect, durationSeconds, shotCount } = await buildCustomTemplateFromTimeline({ keepLiteralText: keepText })
      if (shotCount === 0) throw new Error('Add clips to the timeline first.')
      await hostApi('/templates', {
        method: 'POST',
        json: { name, description: description || undefined, aspect, durationSeconds, sourceStudioProjectId: config.projectId, definition },
      })
      toast.success('Template saved', { description: 'Find it under Templates → Your business templates.' })
      onOpenChange(false)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Could not save the template')
    } finally {
      setSaving(false)
    }
  }
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Save as template</DialogTitle>
          <DialogDescription>
            Saves the structure — shot lengths, shot types, speed, transitions, color, titles and music — so your team can reuse it. Footage and media from this client are never included.
          </DialogDescription>
        </DialogHeader>
        <label className="text-xs">
          Name
          <Input className="mt-1 h-8 text-xs" value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label className="text-xs">
          Description
          <Input className="mt-1 h-8 text-xs" value={description} onChange={(e) => setDescription(e.target.value)} />
        </label>
        <label className="flex items-start gap-2 text-xs text-muted-foreground">
          <input type="checkbox" checked={keepText} onChange={(e) => setKeepText(e.target.checked)} className="mt-0.5" />
          Keep the exact wording of titles that aren't property or agent details. (Addresses, prices, names and contact details always become placeholders.)
        </label>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={() => void save()} disabled={saving || !name.trim()}>
            {saving && <Loader2 className="mr-1 h-3.5 w-3.5 animate-spin" />} Save template
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

/** Regenerate: keep the current edit in Version history, then build a new variation. */
function RegenerateDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const config = getHostConfig()
  const [busy, setBusy] = useState(false)
  const go = async () => {
    setBusy(true)
    try {
      const { saveTimeline } = await import('@/features/timeline/stores/timeline-persistence')
      await saveTimeline(config.projectId)
      const doc = await readLocalDocument(config.projectId)
      if (doc) {
        const media = await getMediaForProject(config.projectId).catch(() => [])
        await postSnapshot(
          config.projectId,
          { document: doc, mediaManifest: buildManifest(media) as Record<string, unknown>, durationSeconds: documentDurationSeconds(doc) },
          { kind: 'named', label: `Before regenerating (${new Date().toLocaleString()})` },
        )
      }
      onOpenChange(false)
      window.dispatchEvent(new CustomEvent('sp:open-wizard'))
    } catch (e) {
      toast.error('Could not save your current edit first, so nothing was changed.', { description: e instanceof Error ? e.message : undefined })
    } finally {
      setBusy(false)
    }
  }
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[440px]">
        <DialogHeader>
          <DialogTitle>Make a new version?</DialogTitle>
          <DialogDescription>
            Studio rebuilds the edit from the same footage with different shot choices. You can change the video type, length, music and text first. Your current edit is saved in Version history, so you can restore it.
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-end gap-2">
          <Button variant="ghost" size="sm" onClick={() => onOpenChange(false)} disabled={busy}>
            Cancel
          </Button>
          <Button size="sm" onClick={() => void go()} disabled={busy}>
            {busy && <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />}
            Continue
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export function StudioToolbarExtras() {
  const config = getHostConfig()
  const [versionsOpen, setVersionsOpen] = useState(false)
  const [templateOpen, setTemplateOpen] = useState(config.initialAction === 'save-template')
  const [outputsOpen, setOutputsOpen] = useState(false)
  const [regenOpen, setRegenOpen] = useState(false)
  const canRegenerate = config.project.creationMode !== 'blank'
  useEffect(() => {
    const open = () => setOutputsOpen(true)
    window.addEventListener('sp:open-output-versions', open)
    return () => window.removeEventListener('sp:open-output-versions', open)
  }, [])
  return (
    <div className="flex items-center gap-1">
      <CloudStatus />
      <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => setVersionsOpen(true)} data-tooltip="Version history" data-tooltip-side="bottom" aria-label="Version history">
        <History className="h-4 w-4" />
      </Button>
      <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => setTemplateOpen(true)} data-tooltip="Save as template" data-tooltip-side="bottom" aria-label="Save as template">
        <LayoutTemplate className="h-4 w-4" />
      </Button>
      {canRegenerate && (
        <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => setRegenOpen(true)} data-tooltip="Regenerate" data-tooltip-side="bottom" aria-label="Regenerate">
          <Wand2 className="h-4 w-4" />
        </Button>
      )}
      <VersionsDialog open={versionsOpen} onOpenChange={setVersionsOpen} />
      {regenOpen && <RegenerateDialog open={regenOpen} onOpenChange={setRegenOpen} />}
      <SaveTemplateDialog open={templateOpen} onOpenChange={setTemplateOpen} />
      {outputsOpen && (
        <Suspense fallback={null}>
          <LazyOutputVersionsDialog open={outputsOpen} onOpenChange={setOutputsOpen} />
        </Suspense>
      )}
    </div>
  )
}

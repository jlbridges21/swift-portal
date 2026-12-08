/**
 * "Deliver" for a file the render queue already saved on this computer: the
 * same three destinations as a finished single export, without re-rendering.
 */

import { useEffect, useState } from 'react'
import { Loader2, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { readExportFile, type ExportFileEntry } from '@/infrastructure/storage'
import { useRenderQueueStore } from '@/features/export/stores/render-queue-store'
import { maybeHostConfig } from '../host'
import { DeliverPanel, type DeliverableInfo, type DeliverableResult } from './deliver-panel'

const VIDEO_EXT = /\.(mp4|mov|webm)$/i

function mimeFor(name: string): string {
  const ext = name.toLowerCase().split('.').pop()
  return ext === 'mov' ? 'video/quicktime' : ext === 'webm' ? 'video/webm' : 'video/mp4'
}

function probe(blob: Blob): Promise<{ duration: number; width: number; height: number }> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(blob)
    const video = document.createElement('video')
    video.preload = 'metadata'
    video.muted = true
    const done = (value: { duration: number; width: number; height: number }) => {
      URL.revokeObjectURL(url)
      resolve(value)
    }
    video.onloadedmetadata = () => done({ duration: Number.isFinite(video.duration) ? video.duration : 0, width: video.videoWidth, height: video.videoHeight })
    video.onerror = () => done({ duration: 0, width: 0, height: 0 })
    video.src = url
  })
}

/** Variant label from the queue's "<project> - <sequence>" file naming. */
function variantLabelFor(fileName: string, projectName: string): string | null {
  const stem = fileName.replace(/\.[^.]+$/, '')
  if (stem === projectName) return null
  if (stem.startsWith(`${projectName} - `)) return stem.slice(projectName.length + 3).trim() || null
  if (stem.startsWith(projectName)) return stem.slice(projectName.length).trim() || null
  return stem
}

export function canDeliverExport(entry: ExportFileEntry): boolean {
  return !!maybeHostConfig() && VIDEO_EXT.test(entry.name)
}

export function DeliverExportButton({ entry }: { entry: ExportFileEntry }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setOpen(true)} aria-label={`Deliver ${entry.name}`} data-tooltip="Save to ShootPortal or download">
        <Send className="h-4 w-4" />
      </Button>
      {open && <DeliverExportDialog entry={entry} onClose={() => setOpen(false)} />}
    </>
  )
}

function DeliverExportDialog({ entry, onClose }: { entry: ExportFileEntry; onClose: () => void }) {
  const config = maybeHostConfig()
  const [loaded, setLoaded] = useState<{ result: DeliverableResult; info: DeliverableInfo } | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    void (async () => {
      const blob = await readExportFile(entry.path)
      if (!blob) {
        if (!cancelled) setError('This file is no longer on this computer.')
        return
      }
      const meta = await probe(blob)
      const job = useRenderQueueStore
        .getState()
        .jobs.find((j) => j.savedPath === entry.path.join('/') || j.fileName === entry.name)
      const mimeType = blob.type || mimeFor(entry.name)
      if (cancelled) return
      setLoaded({
        result: { blob, mimeType, duration: meta.duration || (job ? job.durationFrames / job.clientSettings.fps : 0), fileSize: blob.size },
        info: {
          width: meta.width || job?.clientSettings.resolution.width || 0,
          height: meta.height || job?.clientSettings.resolution.height || 0,
          fps: job?.clientSettings.fps ?? 30,
          codec: job?.clientSettings.codec ?? 'h264',
          container: job?.clientSettings.container ?? entry.name.split('.').pop() ?? 'mp4',
          quality: job?.clientSettings.quality ?? 'high',
          // The queue names a job after its sequence tab ("Vertical 9:16"); the
          // file name has characters replaced, so prefer the job's name.
          variantLabel: job ? (job.name === config?.project.name ? null : job.name) : variantLabelFor(entry.name, config?.project.name ?? ''),
        },
      })
    })().catch(() => !cancelled && setError('Could not open this file.'))
    return () => {
      cancelled = true
    }
  }, [entry, config])

  return (
    <Dialog open onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="sm:max-w-[560px]">
        <DialogHeader>
          <DialogTitle>Deliver {entry.name}</DialogTitle>
          <DialogDescription>Save this finished video to a ShootPortal project or your media library, or download it.</DialogDescription>
        </DialogHeader>
        {error ? (
          <p className="text-sm text-destructive">{error}</p>
        ) : loaded ? (
          <DeliverPanel result={loaded.result} info={loaded.info} onReturnToEditor={onClose} />
        ) : (
          <div className="flex items-center justify-center gap-2 py-8 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Opening the file…
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

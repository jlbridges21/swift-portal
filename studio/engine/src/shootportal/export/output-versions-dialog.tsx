/**
 * "Export versions": pick several outputs from one edit (sizes, teasers,
 * branded/unbranded), review what counts as branding, then either create the
 * versions as tabs to check first, or create and render them all in one queue.
 */

import { useMemo, useState } from 'react'
import { AlertTriangle, Check, Layers, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { useItemsStore } from '@/features/timeline/stores/items-store'
import { useMediaLibraryStore } from '@/features/media-library/stores/media-library-store'
import { getExportableSequence } from '@/features/timeline/stores/actions/export-snapshot'
import { useCompositionNavigationStore } from '@/features/timeline/stores/composition-navigation-store'
import { RenderQueueList } from '@/features/export/components/render-queue-panel'
import { getHostConfig } from '../host'
import { EXPORT_PRESETS, reviewBranding, VERSION_KINDS, type ExportPresetId, type VersionKind } from './versions'
import { createOutputs, planOutputs, queueOutputs, type CreatedOutput } from './create-versions'

type Branding = 'branded' | 'unbranded' | 'both'
type Step = 'choose' | 'review' | 'done'

function Toggle({ checked, onChange, label, description }: { checked: boolean; onChange: (next: boolean) => void; label: string; description: string }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`flex w-full items-start gap-2.5 rounded-md border px-3 py-2 text-left transition-colors ${checked ? 'border-primary/60 bg-primary/10' : 'border-border hover:bg-accent/40'}`}
    >
      <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${checked ? 'border-primary bg-primary text-primary-foreground' : 'border-muted-foreground/50'}`}>
        {checked && <Check className="h-3 w-3" />}
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium">{label}</span>
        <span className="block text-xs text-muted-foreground">{description}</span>
      </span>
    </button>
  )
}

export function OutputVersionsDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const config = getHostConfig()
  const [kinds, setKinds] = useState<Set<VersionKind>>(new Set(['original']))
  const [branding, setBranding] = useState<Branding>('branded')
  const [preset, setPreset] = useState<ExportPresetId>('recommended')
  const [step, setStep] = useState<Step>('choose')
  const [keep, setKeep] = useState<Set<string>>(new Set())
  const [busy, setBusy] = useState(false)
  const [created, setCreated] = useState<CreatedOutput[]>([])
  const items = useItemsStore((s) => s.items)

  const effectiveBranding: Branding = preset === 'mls' ? 'unbranded' : branding
  const outputs = useMemo(() => planOutputs([...kinds], effectiveBranding), [kinds, effectiveBranding])
  const anyUnbranded = outputs.some((o) => o.unbranded)
  const mainSeconds = useMemo(() => {
    const main = getExportableSequence(null)
    return main.durationFrames / main.fps
    // Recompute when the dialog opens or the edit changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, items])

  const findings = useMemo(() => {
    if (!open) return []
    const main = getExportableSequence(null)
    const media = useMediaLibraryStore.getState().mediaById
    return reviewBranding(
      main.items,
      { businessName: config.brand.businessName, website: config.brand.website, phone: config.brand.phone, email: config.brand.email },
      (id) => media[id]?.fileName,
    )
  }, [open, items, config.brand])
  const suspects = findings.filter((f) => !f.tagged)
  const tagged = findings.filter((f) => f.tagged)

  const reset = () => {
    setStep('choose')
    setCreated([])
    setKeep(new Set())
  }

  const toggleKind = (kind: VersionKind, on: boolean) => {
    const next = new Set(kinds)
    if (on) next.add(kind)
    else next.delete(kind)
    setKinds(next)
  }

  const run = async (render: boolean) => {
    if (outputs.length === 0) return
    setBusy(true)
    try {
      const drop = new Set(suspects.filter((f) => !keep.has(f.itemId)).map((f) => f.itemId))
      const made = createOutputs(outputs, drop)
      setCreated(made)
      if (render) {
        await queueOutputs(made, preset)
        toast.success(`${made.length} ${made.length === 1 ? 'render' : 'renders'} queued`)
      } else {
        const first = made.find((m) => m.sequenceId)
        if (first?.sequenceId) useCompositionNavigationStore.getState().switchToSequence(first.sequenceId)
        toast.success('Versions added as tabs above the timeline. Check each one, then export it.')
        onOpenChange(false)
        reset()
        return
      }
      setStep('done')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not create the versions')
    } finally {
      setBusy(false)
    }
  }

  const next = () => (anyUnbranded ? setStep('review') : void run(true))

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        onOpenChange(value)
        if (!value) reset()
      }}
    >
      <DialogContent className="sm:max-w-[640px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Layers className="h-4 w-4" /> Export versions
          </DialogTitle>
          <DialogDescription>
            Make several videos from this edit at once. Your edit is not changed: each version gets its own tab you can preview and adjust.
          </DialogDescription>
        </DialogHeader>

        {step === 'choose' && (
          <div className="space-y-4">
            <div className="grid max-h-[38vh] grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
              {VERSION_KINDS.map((kind) => {
                const tooShort = (kind.id === 'teaser15' && mainSeconds <= 16) || (kind.id === 'teaser30' && mainSeconds <= 31)
                return (
                  <Toggle
                    key={kind.id}
                    checked={kinds.has(kind.id) && !tooShort}
                    onChange={(on) => !tooShort && toggleKind(kind.id, on)}
                    label={kind.label}
                    description={tooShort ? 'Your edit is already this short.' : kind.description}
                  />
                )
              })}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="space-y-1 text-xs text-muted-foreground">
                <span>Branding</span>
                <select
                  className="h-8 w-full rounded-md border border-border bg-background px-2 text-sm text-foreground"
                  value={effectiveBranding}
                  disabled={preset === 'mls'}
                  onChange={(e) => setBranding(e.target.value as Branding)}
                >
                  <option value="branded">Branded</option>
                  <option value="unbranded">Unbranded</option>
                  <option value="both">Both branded and unbranded</option>
                </select>
              </label>
              <label className="space-y-1 text-xs text-muted-foreground">
                <span>Quality preset</span>
                <select
                  className="h-8 w-full rounded-md border border-border bg-background px-2 text-sm text-foreground"
                  value={preset}
                  onChange={(e) => setPreset(e.target.value as ExportPresetId)}
                >
                  {EXPORT_PRESETS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>
                <span className="block">{EXPORT_PRESETS.find((p) => p.id === preset)?.description}</span>
              </label>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
              <span className="text-xs text-muted-foreground">
                {outputs.length === 0 ? 'Pick at least one version.' : `${outputs.length} ${outputs.length === 1 ? 'video' : 'videos'}: ${outputs.map((o) => o.name).join(', ')}`}
              </span>
              <div className="flex shrink-0 gap-2">
                <Button variant="outline" size="sm" disabled={busy || outputs.length === 0} onClick={() => (anyUnbranded ? setStep('review') : void run(false))}>
                  Create to review
                </Button>
                <Button size="sm" disabled={busy || outputs.length === 0} onClick={next}>
                  {busy && <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />}
                  {anyUnbranded ? 'Next: check branding' : 'Create and render'}
                </Button>
              </div>
            </div>
          </div>
        )}

        {step === 'review' && (
          <div className="space-y-3">
            <div className="max-h-[42vh] space-y-3 overflow-y-auto pr-1">
              <section>
                <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Removed from unbranded versions</h3>
                {tagged.length === 0 ? (
                  <p className="text-xs text-muted-foreground">No logo, agent card, watermark or call-to-action layers in this edit.</p>
                ) : (
                  <ul className="space-y-1">
                    {tagged.map((f) => (
                      <li key={f.itemId} className="flex items-center gap-2 rounded-md bg-muted/30 px-2.5 py-1.5 text-xs">
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="truncate font-medium">{f.label}</span>
                        <span className="ml-auto shrink-0 capitalize text-muted-foreground">{f.reason}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
              {suspects.length > 0 && (
                <section>
                  <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Might be branding</h3>
                  <p className="mb-1.5 text-xs text-muted-foreground">These layers are not tagged as branding. Ticked layers are left out of unbranded versions.</p>
                  <div className="space-y-1.5">
                    {suspects.map((f) => (
                      <Toggle
                        key={f.itemId}
                        checked={!keep.has(f.itemId)}
                        onChange={(remove) => {
                          const nextKeep = new Set(keep)
                          if (remove) nextKeep.delete(f.itemId)
                          else nextKeep.add(f.itemId)
                          setKeep(nextKeep)
                        }}
                        label={f.label}
                        description={f.reason}
                      />
                    ))}
                  </div>
                </section>
              )}
              <div className="flex gap-2 rounded-md border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  Branding filmed into the footage itself (yard signs, logos on cars or clothing, a branded intro clip) can&rsquo;t be found automatically. Watch each unbranded version before sending it to an MLS.
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-border pt-3">
              <Button variant="ghost" size="sm" onClick={() => setStep('choose')} disabled={busy}>
                Back
              </Button>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" disabled={busy} onClick={() => void run(false)}>
                  Create to review
                </Button>
                <Button size="sm" disabled={busy} onClick={() => void run(true)}>
                  {busy && <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />}
                  Create and render
                </Button>
              </div>
            </div>
          </div>
        )}

        {step === 'done' && (
          <div className="space-y-3">
            <p className="text-sm">
              {created.length} {created.length === 1 ? 'version is' : 'versions are'} rendering one at a time on this computer. You can keep editing; leave this tab open until they finish.
            </p>
            <div className="max-h-[42vh] overflow-y-auto pr-1">
              <RenderQueueList />
            </div>
            <p className="text-xs text-muted-foreground">
              Finished files are listed under Render queue → Exports, where you can save each one to a ShootPortal project, your media library, or download it.
            </p>
            <div className="flex justify-end border-t border-border pt-3">
              <Button size="sm" onClick={() => onOpenChange(false)}>
                Done
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

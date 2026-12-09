/**
 * "Drone & property tools" for the selected clip(s), above FreeCut's clip inspector:
 * Stabilize, Speed ramp, Color (camera profile, looks, auto, LUT, copy/paste),
 * Level horizon, and Boundary / tracking for graphics. Progressive disclosure: each
 * tool is a collapsible row with sensible defaults; advanced settings appear after use.
 */

import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronDown, Crosshair, Gauge, Loader2, Palette, Ruler, Spline, Waves, X } from 'lucide-react'
import { toast } from 'sonner'
import { useShallow } from 'zustand/react/shallow'
import { Button } from '@/components/ui/button'
import { cn } from '@/shared/ui/cn'
import { useSelectionStore } from '@/shared/state/selection'
import { useItemsStore } from '@/features/timeline/stores/items-store'
import { GRADE_PRESETS } from '@sp-catalog/grades'
import { SPEED_PRESETS } from '@sp-catalog/speed'
import type { GradePresetId, SpeedPresetId } from '@sp-catalog/types'
import { SOURCE_PROFILES, type SourceProfileId } from '../color/source-profiles'
import { DJI_LUT_DOWNLOAD_URL, importLutFile } from '../color/lut-library'
import { analyzeStabilization, applyStabilization, disableStabilization, needsReanalysis, resetStabilization } from '../tools/stabilize-tool'
import {
  applyGradePreset,
  applyLutFile,
  applySourceProfile,
  applySpeedRamp,
  autoCorrect,
  copyGrade,
  detectHorizon,
  hasGradeClipboard,
  levelClip,
  pasteGrade,
  removeSpeedRamp,
  resetHorizon,
  setConstantSpeed,
} from '../tools/clip-tools'
import { adoptLegacyProgress, setProgress, setProgressColor } from '../tools/progress-bar'
import { addFollowingLabel, addRevealAnimation, drawBoundary, resetTracking, styleBoundary, trackGraphic } from '../tools/boundary-tool'
import type { SpItem, StabilizeState } from '../tools/clip-context'

function Section({ icon: Icon, title, children, defaultOpen = false, badge }: { icon: typeof Waves; title: string; children: React.ReactNode; defaultOpen?: boolean; badge?: string }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-border">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs font-medium hover:bg-accent/50">
        <Icon className="h-3.5 w-3.5 text-primary" aria-hidden />
        <span className="flex-1">{title}</span>
        {badge && <span className="rounded bg-primary/15 px-1.5 py-0.5 text-[10px] text-primary">{badge}</span>}
        <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', open && 'rotate-180')} />
      </button>
      {open && <div className="space-y-2 px-3 pb-3">{children}</div>}
    </div>
  )
}

function Slider({ label, value, min, max, step, onChange, format }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; format?: (v: number) => string }) {
  return (
    <label className="block text-[11px] text-muted-foreground">
      <span className="flex justify-between">
        <span>{label}</span>
        <span className="tabular-nums text-foreground">{format ? format(value) : value}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-[var(--primary)]" />
    </label>
  )
}

function useBusy() {
  const [busy, setBusy] = useState<{ key: string; pct: number } | null>(null)
  const abort = useRef<AbortController | null>(null)
  const run = async <T,>(key: string, fn: (hooks: { onProgress: (pct: number) => void; signal: AbortSignal }) => Promise<T>): Promise<T | undefined> => {
    const controller = new AbortController()
    abort.current = controller
    setBusy({ key, pct: 0 })
    try {
      return await fn({ onProgress: (pct) => setBusy({ key, pct }), signal: controller.signal })
    } catch (e) {
      if (!(e instanceof DOMException && e.name === 'AbortError')) toast.error(e instanceof Error ? e.message : 'Something went wrong')
      return undefined
    } finally {
      setBusy(null)
      abort.current = null
    }
  }
  return { busy, run, cancel: () => abort.current?.abort() }
}

function Progress({ busy, onCancel, label }: { busy: { pct: number } | null; onCancel: () => void; label: string }) {
  if (!busy) return null
  return (
    <div className="flex items-center gap-2 text-[11px] text-muted-foreground" role="status">
      <Loader2 className="h-3 w-3 animate-spin" />
      <span className="flex-1">
        {label} {busy.pct ? `${busy.pct}%` : ''}
      </span>
      <button type="button" onClick={onCancel} aria-label="Cancel">
        <X className="h-3 w-3" />
      </button>
    </div>
  )
}

export function StudioClipTools() {
  const selectedIds = useSelectionStore((s) => s.selectedItemIds)
  // useShallow: the selector builds a new array on every read; without it React sees a
  // changed snapshot each render and loops (React error #185) as soon as a clip is selected.
  const items = useItemsStore(
    useShallow((s) => selectedIds.map((id) => s.itemById[id]).filter(Boolean)),
  ) as SpItem[]
  const videos = useMemo(() => items.filter((i) => i.type === 'video'), [items])
  const graphics = useMemo(() => items.filter((i) => i.type === 'shape' || i.type === 'text' || i.type === 'image'), [items])
  const first = videos[0]
  const { busy, run, cancel } = useBusy()
  const stab = first?.sp?.stabilize as StabilizeState | undefined
  const [stabOpts] = useState({ strength: 0.9, smoothFrames: 15, mode: 'position-rotation' as StabilizeState['options']['mode'], maxZoom: 1.12 })
  const [rampPreset, setRampPreset] = useState<SpeedPresetId>('cinematic-reveal')
  const [customPts, setCustomPts] = useState([1, 1, 1, 1, 1])
  const [profile, setProfile] = useState<SourceProfileId>('standard')
  const [tilt, setTilt] = useState(first?.sp?.horizon?.degrees ?? 0)
  const progressItem = graphics.find((g) => (g.sp as { progressId?: string } | undefined)?.progressId)
  const progressId = (progressItem?.sp as { progressId?: string } | undefined)?.progressId ?? null
  const progress = useItemsStore(
    useShallow((s) => {
      if (!progressId) return null
      const parts = (s.items as SpItem[]).filter((i) => (i.sp as { progressId?: string } | undefined)?.progressId === progressId)
      const part = (name: string) => parts.find((i) => (i.sp as { progressPart?: string }).progressPart === name) as
        | (SpItem & { fillColor?: string; color?: string })
        | undefined
      const info = (part('fill')?.sp as { progress?: { pct: number; animate: boolean } } | undefined)?.progress
      return {
        fill: part('fill')?.fillColor ?? '#1d4ed8',
        track: part('track')?.fillColor ?? '#ffffff',
        label: part('label')?.color ?? '#ffffff',
        pct: info?.pct ?? 0,
        animate: info?.animate ?? false,
        ready: !!info,
      }
    }),
  )
  // Bars made before the layers were linked: link them once, when selected.
  const legacyProgress = graphics.find((g) => (g.sp as { overlay?: string; progressId?: string } | undefined)?.overlay === 'progress-bar' && !(g.sp as { progressId?: string }).progressId)
  useEffect(() => {
    if (legacyProgress) adoptLegacyProgress(legacyProgress)
  }, [legacyProgress])
  const boundary = graphics.find((g) => g.type === 'shape' && g.sp?.overlay === 'boundary') ?? graphics.find((g) => g.type === 'shape')

  if (items.length === 0) return null

  return (
    <div className="border-b border-border bg-primary/[0.03]" aria-label="Drone and property tools">
      <p className="px-3 pt-2 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Drone & property tools</p>

      {progressId && progress?.ready && (
        <Section icon={Gauge} title="Progress bar" badge={`${progress.pct}%`} defaultOpen>
          <Slider label="Complete" value={progress.pct} min={0} max={100} step={1} format={(v) => `${v}%`} onChange={(v) => setProgress(progressId, { pct: v })} />
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                ['fill', 'Bar'],
                ['track', 'Background'],
                ['label', 'Text'],
              ] as const
            ).map(([part, label]) => (
              <label key={part} className="flex flex-col items-start gap-1 text-[11px] text-muted-foreground">
                {label}
                <input
                  type="color"
                  aria-label={`${label} color`}
                  value={/^#[0-9a-f]{6}$/i.test(progress[part]) ? progress[part] : '#ffffff'}
                  onChange={(e) => setProgressColor(progressId, part, e.target.value)}
                  className="h-7 w-full cursor-pointer rounded border border-border bg-transparent"
                />
              </label>
            ))}
          </div>
          <label className="flex items-center gap-2 text-[11px] text-muted-foreground">
            <input type="checkbox" checked={progress.animate} onChange={(e) => setProgress(progressId, { animate: e.target.checked })} />
            Animate: fill grows from 0 to {progress.pct}%
          </label>
        </Section>
      )}

      {first && (
        <Section icon={Waves} title="Stabilize" badge={stab?.enabled ? 'On' : undefined} defaultOpen={!!stab}>
          {!stab ? (
            <>
              <p className="text-[11px] text-muted-foreground">Tracks the scene to measure camera shake, smooths it, and crops just enough to hide the edges. Intentional pans and reveals are kept.</p>
              <Button size="sm" className="h-7 w-full text-[11px]" disabled={!!busy} onClick={() => void run('stab', async (h) => {
                const s = await analyzeStabilization(first.id, stabOpts, h)
                const pct = s.jitterBefore ? Math.round((1 - (s.jitterAfter ?? 0) / s.jitterBefore) * 100) : 0
                toast.success('Clip stabilized', { description: `Shake reduced by about ${pct}% · ${Math.round(((s.zoom ?? 1) - 1) * 100)}% crop${s.limited ? ' (limited to your crop setting)' : ''}` })
              })}>
                Auto stabilize
              </Button>
              <Progress busy={busy?.key === 'stab' ? busy : null} onCancel={cancel} label="Analyzing motion…" />
            </>
          ) : (
            <>
              {needsReanalysis(first.id) && <p className="text-[11px] text-amber-300">The clip was trimmed beyond the analyzed range — re-analyze to cover it.</p>}
              <p className="text-[11px] text-muted-foreground">
                Shake reduced {stab.jitterBefore ? Math.round((1 - (stab.jitterAfter ?? 0) / stab.jitterBefore) * 100) : 0}% · crop {Math.round(((stab.zoom ?? 1) - 1) * 100)}%
                {stab.limited ? ' · limited by max crop' : ''}
              </p>
              <Slider label="Strength" value={stab.options.strength} min={0} max={1} step={0.05} format={(v) => `${Math.round(v * 100)}%`} onChange={(v) => applyStabilization(first.id, { strength: v })} />
              <Slider label="Smoothness" value={stab.options.smoothFrames} min={3} max={60} step={1} format={(v) => `${v} frames`} onChange={(v) => applyStabilization(first.id, { smoothFrames: v })} />
              <Slider label="Max crop" value={stab.options.maxZoom} min={1.02} max={1.3} step={0.01} format={(v) => `${Math.round((v - 1) * 100)}%`} onChange={(v) => applyStabilization(first.id, { maxZoom: v })} />
              <label className="block text-[11px] text-muted-foreground">
                Correct
                <select className="mt-0.5 h-7 w-full rounded border border-border bg-background text-xs" value={stab.options.mode} onChange={(e) => applyStabilization(first.id, { mode: e.target.value as StabilizeState['options']['mode'] })}>
                  <option value="position">Position only</option>
                  <option value="position-rotation">Position + rotation</option>
                  <option value="position-rotation-scale">Position + rotation + zoom</option>
                </select>
              </label>
              <div className="grid grid-cols-3 gap-1">
                <Button size="sm" variant="outline" className="h-7 text-[11px]" onClick={() => (stab.enabled ? disableStabilization(first.id) : applyStabilization(first.id))}>
                  {stab.enabled ? 'Show before' : 'Show after'}
                </Button>
                <Button size="sm" variant="outline" className="h-7 text-[11px]" disabled={!!busy} onClick={() => void run('stab', (h) => analyzeStabilization(first.id, stab.options, h))}>
                  Re-analyze
                </Button>
                <Button size="sm" variant="ghost" className="h-7 text-[11px]" onClick={() => resetStabilization(first.id)}>
                  Reset
                </Button>
              </div>
              <Progress busy={busy?.key === 'stab' ? busy : null} onCancel={cancel} label="Analyzing motion…" />
            </>
          )}
        </Section>
      )}

      {first && (
        <Section icon={Gauge} title="Speed & ramps" badge={first.sp?.rampGroup ? 'Ramp' : (first as { speed?: number }).speed && (first as { speed?: number }).speed !== 1 ? `${Math.round(((first as { speed?: number }).speed ?? 1) * 100)}%` : undefined}>
          <div className="grid grid-cols-2 gap-1">
            {SPEED_PRESETS.map((p) => (
              <button key={p.id} type="button" title={p.description} onClick={() => setRampPreset(p.id)} className={cn('rounded border px-2 py-1 text-left text-[11px]', rampPreset === p.id ? 'border-primary bg-primary/10' : 'border-border')}>
                {p.name}
              </button>
            ))}
          </div>
          <Button size="sm" className="h-7 w-full text-[11px]" onClick={() => {
            try {
              applySpeedRamp(first.id, rampPreset)
              toast.success('Speed ramp applied', { description: 'The clip is split into smooth speed segments; audio from this clip is muted.' })
            } catch (e) {
              toast.error(e instanceof Error ? e.message : 'Could not apply')
            }
          }}>
            Apply {SPEED_PRESETS.find((p) => p.id === rampPreset)?.name}
          </Button>
          <details className="text-[11px]">
            <summary className="cursor-pointer text-muted-foreground">Custom curve & constant speed</summary>
            <div className="mt-2 grid grid-cols-5 gap-1">
              {customPts.map((v, i) => (
                <label key={i} className="text-center text-[10px] text-muted-foreground">
                  {i * 25}%
                  <input type="range" min={0.25} max={4} step={0.05} value={v} aria-label={`Speed at ${i * 25}%`} onChange={(e) => setCustomPts((pts) => pts.map((p, j) => (j === i ? Number(e.target.value) : p)))} style={{ writingMode: 'vertical-lr', direction: 'rtl', height: 70 }} className="mx-auto block accent-[var(--primary)]" />
                  <span className="tabular-nums text-foreground">{v.toFixed(2)}×</span>
                </label>
              ))}
            </div>
            <Button size="sm" variant="outline" className="mt-1 h-7 w-full text-[11px]" onClick={() => applySpeedRamp(first.id, { points: customPts.map((v, i) => [i / 4, v] as [number, number]) })}>
              Apply custom curve
            </Button>
            <div className="mt-2 flex items-center gap-1">
              {[0.5, 0.75, 1, 1.5, 2].map((s) => (
                <Button key={s} size="sm" variant="ghost" className="h-6 flex-1 px-1 text-[10px]" onClick={() => setConstantSpeed(first.id, s)}>
                  {s}×
                </Button>
              ))}
            </div>
            <p className="mt-1 text-[10px] text-muted-foreground">Slow motion looks smoothest from 50/60 fps footage. Studio repeats frames rather than inventing new ones.</p>
          </details>
          {first.sp?.rampGroup && (
            <Button size="sm" variant="ghost" className="h-7 w-full text-[11px]" onClick={() => removeSpeedRamp(first.id)}>
              Remove ramp (back to normal speed)
            </Button>
          )}
        </Section>
      )}

      {videos.length > 0 && (
        <Section icon={Palette} title={videos.length > 1 ? `Color (${videos.length} clips)` : 'Color'}>
          <label className="block text-[11px] text-muted-foreground">
            Camera profile
            <select className="mt-0.5 h-7 w-full rounded border border-border bg-background text-xs" value={profile} onChange={(e) => setProfile(e.target.value as SourceProfileId)}>
              {SOURCE_PROFILES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>
          <p className="text-[10px] text-muted-foreground">{SOURCE_PROFILES.find((p) => p.id === profile)?.description}</p>
          {profile === 'dji-dlog-m' && (
            <p className="text-[10px] text-amber-200">
              Needs DJI’s official LUT (not redistributable).{' '}
              <a className="underline" href={DJI_LUT_DOWNLOAD_URL} target="_blank" rel="noreferrer">dji.com/lut</a> →{' '}
              <button type="button" className="underline" onClick={async () => {
                const f = await pickFile('.cube')
                if (!f) return
                try {
                  await importLutFile(f, 'dji-dlog-m')
                  toast.success('D-Log M LUT saved on this computer')
                } catch (e) {
                  toast.error(e instanceof Error ? e.message : 'Invalid LUT')
                }
              }}>import .cube</button>
            </p>
          )}
          <Button size="sm" variant="outline" className="h-7 w-full text-[11px]" onClick={() => void applySourceProfile(videos.map((v) => v.id), profile).then(() => toast.success('Camera profile applied')).catch((e: unknown) => toast.error(e instanceof Error ? e.message : 'Failed'))}>
            Apply camera profile
          </Button>
          <p className="pt-1 text-[11px] text-muted-foreground">Looks</p>
          <div className="grid grid-cols-2 gap-1">
            {GRADE_PRESETS.map((g) => (
              <button key={g.id} type="button" title={g.description} onClick={() => applyGradePreset(videos.map((v) => v.id), g.id as GradePresetId)} className="flex items-center gap-1.5 rounded border border-border px-2 py-1 text-left text-[11px] hover:border-primary">
                <span aria-hidden className="h-3 w-3 shrink-0 rounded-full" style={{ background: `linear-gradient(135deg, ${g.swatch[0]}, ${g.swatch[1]})` }} />
                {g.name}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-1 pt-1">
            <Button size="sm" variant="outline" className="h-7 text-[11px]" disabled={!!busy} onClick={() => void run('auto', async () => {
              await autoCorrect(videos[0]!.id)
              toast.success('Auto correction applied', { description: 'Adjust it in Effects → Color wheels.' })
            })}>
              Auto correct
            </Button>
            <Button size="sm" variant="outline" className="h-7 text-[11px]" onClick={async () => {
              const f = await pickFile('.cube')
              if (!f) return
              try {
                const name = await applyLutFile(videos.map((v) => v.id), f)
                toast.success(`LUT “${name}” applied`)
              } catch (e) {
                toast.error(e instanceof Error ? e.message : 'Invalid LUT')
              }
            }}>
              Import LUT
            </Button>
            <Button size="sm" variant="ghost" className="h-7 text-[11px]" onClick={() => toast.success(`Copied ${copyGrade(videos[0]!.id)} color effect(s)`)}>
              Copy grade
            </Button>
            <Button size="sm" variant="ghost" className="h-7 text-[11px]" disabled={!hasGradeClipboard()} onClick={() => toast.success(`Grade pasted to ${pasteGrade(videos.map((v) => v.id))} clip(s)`)}>
              Paste grade
            </Button>
          </div>
          <p className="text-[10px] text-muted-foreground">Fine-tune in the Color workspace (wheels, curves, scopes).</p>
        </Section>
      )}

      {first && (
        <Section icon={Ruler} title="Level horizon" badge={first.sp?.horizon?.degrees ? `${first.sp.horizon.degrees.toFixed(1)}°` : undefined}>
          <Button size="sm" variant="outline" className="h-7 w-full text-[11px]" disabled={!!busy} onClick={() => void run('horizon', async () => {
            const r = await detectHorizon(first.id)
            if (r.confidence < 0.3) {
              toast.info('No clear horizon found', { description: 'Use the slider to level it by eye.' })
              return
            }
            levelClip(first.id, r.degrees, true)
            setTilt(r.degrees)
            toast.success(`Leveled by ${(-r.degrees).toFixed(1)}°`)
          })}>
            {busy?.key === 'horizon' ? <Loader2 className="mr-1 h-3 w-3 animate-spin" /> : null} Auto level
          </Button>
          <Slider label="Tilt correction" value={tilt} min={-10} max={10} step={0.1} format={(v) => `${(-v).toFixed(1)}°`} onChange={(v) => {
            setTilt(v)
            levelClip(first.id, v, false)
          }} />
          <Button size="sm" variant="ghost" className="h-7 w-full text-[11px]" onClick={() => {
            resetHorizon(first.id)
            setTilt(0)
          }}>
            Reset
          </Button>
        </Section>
      )}

      {first && (
        <Section icon={Spline} title="Property boundary">
          <p className="text-[11px] text-muted-foreground">Pause on a clear frame, draw the outline, drag its corners onto the land, then track it.</p>
          <Button size="sm" className="h-7 w-full text-[11px]" onClick={() => {
            try {
              drawBoundary(first.id)
              toast.success('Boundary added', { description: 'Select it, drag the corners onto the property, then press Track.' })
            } catch (e) {
              toast.error(e instanceof Error ? e.message : 'Could not add')
            }
          }}>
            Draw boundary on this clip
          </Button>
          <p className="text-[10px] text-muted-foreground">Boundaries are your visual annotation, not a survey.</p>
        </Section>
      )}

      {graphics.length > 0 && (
        <Section icon={Crosshair} title="Track to ground" defaultOpen={!!boundary?.sp?.boundaryPlaceholder || boundary?.sp?.overlay === 'boundary'}>
          <p className="text-[11px] text-muted-foreground">Uses the current frame as the reference. Works best on flat ground; hills, tall buildings and strong parallax can drift.</p>
          <Button size="sm" className="h-7 w-full text-[11px]" disabled={!!busy} onClick={() => void run('track', async (h) => {
            const r = await trackGraphic(graphics[0]!.id, { hideUnreliable: true }, h)
            const pct = Math.round((r.trackedFrames / Math.max(1, r.totalFrames)) * 100)
            if (r.lowConfidence.length) toast.warning(`Tracked ${pct}% of the clip`, { description: `${r.lowConfidence.length} uncertain section(s) are hidden. Move the shape on a frame there and track again from that frame.` })
            else toast.success('Tracked through the whole clip')
          })}>
            Track from this frame
          </Button>
          <Progress busy={busy?.key === 'track' ? busy : null} onCancel={cancel} label="Tracking…" />
          {graphics[0]?.sp?.track && (
            <>
              {graphics[0].sp.track.lowConfidence.length > 0 && (
                <p className="text-[11px] text-amber-300">
                  Uncertain: {graphics[0].sp.track.lowConfidence.map(([a, b]) => `${a}–${b}`).slice(0, 4).join(', ')} (frames)
                </p>
              )}
              <Button size="sm" variant="ghost" className="h-7 w-full text-[11px]" onClick={() => resetTracking(graphics[0]!.id)}>
                Reset tracking
              </Button>
            </>
          )}
          {boundary && (
            <div className="space-y-2 border-t border-border pt-2">
              <div className="flex items-center gap-2 text-[11px]">
                <label className="flex items-center gap-1">
                  Color
                  <input type="color" defaultValue={(boundary as { strokeColor?: string }).strokeColor ?? '#facc15'} onChange={(e) => styleBoundary(boundary.id, { color: e.target.value })} className="h-6 w-8 rounded border border-border bg-transparent" />
                </label>
                <label className="flex items-center gap-1">
                  <input type="checkbox" defaultChecked={!!(boundary as { strokeDashArray?: number[] }).strokeDashArray} onChange={(e) => styleBoundary(boundary.id, { dashed: e.target.checked })} /> Dashed
                </label>
              </div>
              <Slider label="Line width" value={Math.round(((boundary as { strokeWidth?: number }).strokeWidth ?? 4) * 10) / 10} min={1} max={16} step={0.5} onChange={(v) => styleBoundary(boundary.id, { width: v })} />
              <Slider label="Fill opacity" value={0.16} min={0} max={0.6} step={0.02} format={(v) => `${Math.round(v * 100)}%`} onChange={(v) => styleBoundary(boundary.id, { fillOpacity: v })} />
              <div className="grid grid-cols-2 gap-1">
                <Button size="sm" variant="outline" className="h-7 text-[11px]" onClick={() => addRevealAnimation(boundary.id)}>
                  Animate reveal
                </Button>
                <Button size="sm" variant="outline" className="h-7 text-[11px]" onClick={() => {
                  const text = window.prompt('Label text (e.g. "12.4 acres" or the property name)')
                  if (text) addFollowingLabel(boundary.id, text)
                }}>
                  Add label
                </Button>
              </div>
            </div>
          )}
        </Section>
      )}
    </div>
  )
}

function pickFile(accept: string): Promise<File | null> {
  return new Promise((resolve) => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = accept
    input.onchange = () => resolve(input.files?.[0] ?? null)
    input.click()
  })
}

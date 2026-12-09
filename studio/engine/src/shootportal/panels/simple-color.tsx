/**
 * Color tab → Simple: the few decisions most people need, in plain words.
 *   1. Camera     — how the footage was shot (Standard, DJI D-Log, D-Log M, HLG)
 *   2. Look       — one-click grades made for real estate
 *   3. LUT        — import a .cube once, reuse it on any video, set its strength
 *   4. Adjust     — brightness, contrast, warmth, saturation
 * Everything applies to every clip or just the selected one, and lands as normal,
 * editable effects (Advanced shows the full controls on the same clips).
 */

import { useEffect, useRef, useState } from 'react'
import { Check, Loader2, Sparkles, Upload, Wand2 } from 'lucide-react'
import { toast } from 'sonner'
import { useShallow } from 'zustand/react/shallow'
import { Button } from '@/components/ui/button'
import { cn } from '@/shared/ui/cn'
import { useSelectionStore } from '@/shared/state/selection'
import { useItemsStore } from '@/features/timeline/stores/items-store'
import type { TimelineItem } from '@/types/timeline'
import { GRADE_PRESETS } from '@sp-catalog/grades'
import type { GradePresetId } from '@sp-catalog/types'
import { SOURCE_PROFILES, type SourceProfileId } from '../color/source-profiles'
import { DJI_LUT_DOWNLOAD_URL, getImportedLut, importLutFile, listImportedLuts, type StoredLut } from '../color/lut-library'
import {
  allVideoItemIds,
  applyGradePreset,
  applySourceProfile,
  applyStoredLut,
  autoCorrect,
  readSimpleColor,
  removeLook,
  removeLut,
  setTaggedParams,
} from '../tools/clip-tools'

type Scope = 'all' | 'selected'

const ADJUSTMENTS = [
  { key: 'exposure', label: 'Brightness', min: -1.5, max: 1.5, step: 0.05, neutral: 0, format: (v: number) => (v > 0 ? `+${v.toFixed(2)}` : v.toFixed(2)) },
  { key: 'contrast', label: 'Contrast', min: 0.5, max: 1.5, step: 0.01, neutral: 1, format: (v: number) => `${Math.round((v - 1) * 100)}` },
  { key: 'temperature', label: 'Warmth', min: -60, max: 60, step: 1, neutral: 0, format: (v: number) => `${Math.round(v)}` },
  { key: 'saturation', label: 'Saturation', min: -60, max: 60, step: 1, neutral: 0, format: (v: number) => `${Math.round(v)}` },
] as const

function pickLutFile(): Promise<File | null> {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = '.cube'
  return new Promise((resolve) => {
    input.onchange = () => resolve(input.files?.[0] ?? null)
    input.click()
  })
}

export function SimpleColorPanel() {
  const [scope, setScope] = useState<Scope>('all')
  const [luts, setLuts] = useState<StoredLut[]>([])
  const [busy, setBusy] = useState<string | null>(null)
  const selectedIds = useSelectionStore((s) => s.selectedItemIds)
  const selectedVideoIds = useItemsStore(useShallow((s) => selectedIds.filter((id) => s.itemById[id]?.type === 'video')))
  // The clip whose settings the panel shows: the selected one, else the first clip.
  const reference = useItemsStore(
    (s) => (selectedVideoIds[0] ? s.itemById[selectedVideoIds[0]] : s.items.find((i) => i.type === 'video')) as TimelineItem | undefined,
  )
  const state = readSimpleColor(reference)
  const videoCount = useItemsStore((s) => s.items.filter((i) => i.type === 'video').length)

  useEffect(() => {
    void listImportedLuts().then(setLuts)
  }, [])

  const targets = (): string[] => {
    const ids = scope === 'all' ? allVideoItemIds() : selectedVideoIds
    if (ids.length === 0) toast.info(scope === 'all' ? 'There are no clips in this video yet.' : 'Select a clip on the timeline first.')
    return ids
  }

  const withBusy = async (key: string, fn: () => Promise<void> | void) => {
    setBusy(key)
    try {
      await fn()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'That did not work')
    } finally {
      setBusy(null)
    }
  }

  const setProfile = (profile: SourceProfileId) =>
    withBusy(`profile-${profile}`, async () => {
      const ids = targets()
      if (!ids.length) return
      if (profile === 'dji-dlog-m' && !(await getImportedLut('dji-dlog-m'))) {
        toast.info('Import DJI’s D-Log M LUT once', {
          description: 'DJI does not allow its LUT to be shared, so download it from dji.com/lut and choose the .cube file.',
          action: { label: 'Choose .cube', onClick: () => void importDlogM(ids) },
        })
        return
      }
      await applySourceProfile(ids, profile)
    })

  const importDlogM = async (ids: string[]) => {
    const file = await pickLutFile()
    if (!file) return
    await withBusy('profile-dji-dlog-m', async () => {
      await importLutFile(file, 'dji-dlog-m')
      await applySourceProfile(ids, 'dji-dlog-m')
      setLuts(await listImportedLuts())
    })
  }

  const importLut = () =>
    withBusy('import-lut', async () => {
      const file = await pickLutFile()
      if (!file) return
      const lut = await importLutFile(file, `user-${crypto.randomUUID()}`)
      setLuts(await listImportedLuts())
      const ids = targets()
      if (ids.length) applyStoredLut(ids, lut, 1)
      toast.success(`“${lut.name}” saved on this computer`, { description: 'It’s in Your LUTs for every video.' })
    })

  const scopeLabel = scope === 'all' ? `all ${videoCount} clips` : 'the selected clip'

  return (
    <div className="flex h-full min-h-0 flex-col gap-3 overflow-y-auto p-1 text-xs">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-muted-foreground">Apply to</span>
        <div className="flex overflow-hidden rounded-md border border-border" role="group" aria-label="Apply to">
          {(['all', 'selected'] as const).map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={scope === s}
              onClick={() => setScope(s)}
              className={cn('px-2.5 py-1', scope === s ? 'bg-primary text-primary-foreground' : 'hover:bg-accent')}
            >
              {s === 'all' ? `All clips (${videoCount})` : 'Selected clip'}
            </button>
          ))}
        </div>
        <Button
          size="sm"
          variant="outline"
          className="ml-auto h-7 text-[11px]"
          disabled={busy === 'auto'}
          onClick={() =>
            void withBusy('auto', async () => {
              const ids = targets()
              for (const id of ids) await autoCorrect(id)
              if (ids.length) toast.success(`Auto fixed ${ids.length === 1 ? 'the clip' : `${ids.length} clips`}`, { description: 'Exposure and highlights balanced per clip.' })
            })
          }
        >
          {busy === 'auto' ? <Loader2 className="mr-1 h-3 w-3 animate-spin" /> : <Wand2 className="mr-1 h-3 w-3" />} Auto fix
        </Button>
      </div>

      <div className="grid gap-3 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="space-y-3">
          <section aria-label="Camera">
            <h3 className="mb-1 font-medium">1. How was it filmed?</h3>
            <div className="flex flex-wrap gap-1">
              {SOURCE_PROFILES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  title={p.description}
                  aria-pressed={state.profile === p.id}
                  disabled={busy === `profile-${p.id}`}
                  onClick={() => void setProfile(p.id)}
                  className={cn('rounded-full border px-2.5 py-1', state.profile === p.id ? 'border-primary bg-primary/15' : 'border-border hover:bg-accent')}
                >
                  {p.name}
                </button>
              ))}
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground">
              Flat, grey-looking DJI footage is D-Log or D-Log M; pick it here first so colors look normal.{' '}
              <a className="underline" href={DJI_LUT_DOWNLOAD_URL} target="_blank" rel="noreferrer">
                DJI LUTs
              </a>
            </p>
          </section>

          <section aria-label="Look">
            <div className="mb-1 flex items-center justify-between">
              <h3 className="font-medium">2. Pick a look</h3>
              {state.look && (
                <button type="button" className="text-[11px] text-muted-foreground hover:text-foreground" onClick={() => { const ids = targets(); if (ids.length) removeLook(ids) }}>
                  Remove look
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 xl:grid-cols-5">
              {GRADE_PRESETS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  title={g.description}
                  aria-pressed={state.look === g.id}
                  onClick={() => {
                    const ids = targets()
                    if (ids.length) applyGradePreset(ids, g.id as GradePresetId)
                  }}
                  className={cn('overflow-hidden rounded-md border text-left', state.look === g.id ? 'border-primary ring-1 ring-primary' : 'border-border hover:border-primary/60')}
                >
                  <span className="block h-7" style={{ background: `linear-gradient(90deg, ${g.swatch[0]}, ${g.swatch[1]})` }} />
                  <span className="flex items-center gap-1 px-1.5 py-1 text-[11px]">
                    {state.look === g.id && <Check className="h-3 w-3 shrink-0 text-primary" />}
                    <span className="truncate">{g.name}</span>
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-3">
          <section aria-label="LUT">
            <div className="mb-1 flex items-center justify-between">
              <h3 className="font-medium">3. Your LUTs</h3>
              <Button size="sm" variant="outline" className="h-6 px-2 text-[11px]" disabled={busy === 'import-lut'} onClick={() => void importLut()}>
                {busy === 'import-lut' ? <Loader2 className="mr-1 h-3 w-3 animate-spin" /> : <Upload className="mr-1 h-3 w-3" />} Import .cube
              </Button>
            </div>
            {luts.filter((l) => l.key !== 'dji-dlog-m').length === 0 ? (
              <p className="text-[11px] text-muted-foreground">Import a .cube LUT once and it’s saved on this computer for every video.</p>
            ) : (
              <div className="flex flex-wrap gap-1">
                {luts
                  .filter((l) => l.key !== 'dji-dlog-m')
                  .map((l) => (
                    <button
                      key={l.key}
                      type="button"
                      aria-pressed={state.lut?.name === l.name}
                      onClick={() => {
                        const ids = targets()
                        if (ids.length) applyStoredLut(ids, l, state.lut?.intensity ?? 1)
                      }}
                      className={cn('max-w-full truncate rounded-full border px-2.5 py-1', state.lut?.name === l.name ? 'border-primary bg-primary/15' : 'border-border hover:bg-accent')}
                    >
                      {l.name}
                    </button>
                  ))}
              </div>
            )}
            {state.lut && (
              <div className="mt-2 space-y-1">
                <Row
                  label={`Strength · ${state.lut.name}`}
                  value={state.lut.intensity}
                  min={0}
                  max={1}
                  step={0.05}
                  format={(v) => `${Math.round(v * 100)}%`}
                  onChange={(v) => {
                    const ids = targets()
                    if (ids.length) setTaggedParams(ids, 'sp-lut', 'gpu-lut', { intensity: v })
                  }}
                />
                <button type="button" className="text-[11px] text-muted-foreground hover:text-foreground" onClick={() => { const ids = targets(); if (ids.length) removeLut(ids) }}>
                  Remove LUT
                </button>
              </div>
            )}
          </section>

          <section aria-label="Adjust">
            <div className="mb-1 flex items-center justify-between">
              <h3 className="font-medium">4. Fine-tune</h3>
              <button
                type="button"
                className="text-[11px] text-muted-foreground hover:text-foreground"
                onClick={() => {
                  const ids = targets()
                  if (ids.length) setTaggedParams(ids, 'sp-adjust', 'gpu-color-wheels', { exposure: 0, contrast: 1, temperature: 0, saturation: 0 })
                }}
              >
                Reset
              </button>
            </div>
            <div className="space-y-1.5">
              {ADJUSTMENTS.map((a) => (
                <Row
                  key={a.key}
                  label={a.label}
                  value={state.adjust[a.key]}
                  min={a.min}
                  max={a.max}
                  step={a.step}
                  format={a.format}
                  onChange={(v) => {
                    const ids = targets()
                    if (ids.length) setTaggedParams(ids, 'sp-adjust', 'gpu-color-wheels', { [a.key]: v })
                  }}
                />
              ))}
            </div>
          </section>
        </div>
      </div>
      <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
        <Sparkles className="h-3 w-3" /> Changes apply to {scopeLabel}. Switch to Advanced for color wheels, curves and keyframes on the same clips.
      </p>
    </div>
  )
}

function Row({ label, value, min, max, step, format, onChange }: { label: string; value: number; min: number; max: number; step: number; format: (v: number) => string; onChange: (v: number) => void }) {
  // Local while dragging; the effect update (possibly on every clip) is throttled.
  const [local, setLocal] = useState(value)
  const timer = useRef<number | null>(null)
  const pending = useRef<number | null>(null)
  useEffect(() => {
    if (timer.current === null) setLocal(value)
  }, [value])
  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current)
  }, [])
  const commit = (v: number) => {
    pending.current = v
    if (timer.current !== null) return
    timer.current = window.setTimeout(() => {
      timer.current = null
      if (pending.current !== null) onChange(pending.current)
      pending.current = null
    }, 90)
  }
  return (
    <label className="grid grid-cols-[6.5rem_1fr_2.5rem] items-center gap-2 text-[11px] text-muted-foreground">
      <span className="truncate">{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={local}
        onChange={(e) => {
          const v = Number(e.target.value)
          setLocal(v)
          commit(v)
        }}
        className="accent-primary"
      />
      <span className="text-right tabular-nums text-foreground">{format(local)}</span>
    </label>
  )
}

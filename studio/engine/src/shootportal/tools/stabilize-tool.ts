/**
 * Stabilize a video clip: analyze its source range in the CV worker, then write
 * per-frame x / y / rotation / size keyframes (relative to the clip's base framing).
 * Analysis is stored on the clip so strength/smoothness/mode changes re-apply
 * instantly without re-analyzing; reset removes everything.
 */

import type { AnimatableProperty } from '@/types/keyframe'
import type { VideoItem } from '@/types/timeline'
import { updateItem } from '@/features/timeline/stores/timeline-actions'
import { runCv } from '../cv/cv-client'
import type { CvResponse } from '../cv/cv-worker'
import { planStabilization, STABILIZE_DEFAULTS, type FrameMotion, type StabilizeOptions } from '../cv/stabilize'
import { canvasSize } from '../timeline-helpers'
import { baseRect, getItem, mediaFileFor, replaceKeyframes, setSp, sourceRange, sourceTimeAt, type StabilizeState } from './clip-context'

const PROPS: AnimatableProperty[] = ['x', 'y', 'rotation', 'width', 'height']

export async function analyzeStabilization(
  itemId: string,
  options: Partial<StabilizeOptions> = {},
  hooks?: { onProgress?: (pct: number) => void; signal?: AbortSignal },
): Promise<StabilizeState> {
  const item = getItem(itemId) as VideoItem | null
  if (!item || item.type !== 'video') throw new Error('Select a video clip to stabilize.')
  const file = await mediaFileFor(item)
  const { start, end } = sourceRange(item)
  const res = await runCv<Extract<CvResponse, { type: 'stabilize-result' }>>(
    { type: 'stabilize', file, start: Math.max(0, start - 0.25), end: end + 0.25, maxWidth: 480 },
    { onProgress: (d, t) => hooks?.onProgress?.(Math.min(99, Math.round((d / Math.max(1, t)) * 100))), signal: hooks?.signal },
  )
  const failed = res.motions.slice(1).filter((m) => m.confidence === 0).length
  if (res.motions.length < 3) throw new Error('This clip is too short to stabilize.')
  if (failed / Math.max(1, res.motions.length - 1) > 0.5) {
    throw new Error('Studio could not find enough stable detail to track (very dark, blurry or featureless footage). The clip was left unchanged.')
  }
  const state: StabilizeState = {
    motions: res.motions.map((m) => [round(m.dx, 3), round(m.dy, 3), round(m.da, 5), round(m.ds, 5), round(m.confidence, 2)]),
    times: res.times.map((t) => round(t, 4)),
    width: res.width,
    height: res.height,
    start,
    end,
    options: { ...STABILIZE_DEFAULTS, ...options },
    enabled: true,
  }
  setSp(itemId, { stabilize: state })
  applyStabilization(itemId)
  return getItem(itemId)?.sp?.stabilize ?? state
}

function round(v: number, d: number): number {
  const f = 10 ** d
  return Math.round(v * f) / f
}

/** (Re)write keyframes from the stored analysis. */
export function applyStabilization(itemId: string, override?: Partial<StabilizeState['options']>): StabilizeState | null {
  const item = getItem(itemId) as (VideoItem & { sp?: { stabilize?: StabilizeState } }) | null
  const state = item?.sp?.stabilize
  if (!item || !state) return null
  const options = { ...state.options, ...override }
  const motions: FrameMotion[] = state.motions.map(([dx, dy, da, ds, confidence]) => ({ dx, dy, da, ds, confidence }))
  const plan = planStabilization(motions, state.width, state.height, options)
  const base = baseRect(item)
  const { fps } = canvasSize()
  const k = base.width / state.width // analysis px → canvas px
  const entries: Array<{ property: AnimatableProperty; frame: number; value: number }> = []
  let ti = 0
  for (let f = 0; f < item.durationInFrames; f += 1) {
    const t = sourceTimeAt(item, f)
    while (ti < state.times.length - 1 && Math.abs(state.times[ti + 1]! - t) <= Math.abs(state.times[ti]! - t)) ti += 1
    const c = plan.corrections[ti]!
    entries.push(
      { property: 'x', frame: f, value: base.x + c.dx * k },
      { property: 'y', frame: f, value: base.y + c.dy * k },
      { property: 'rotation', frame: f, value: base.rotation + (c.da * 180) / Math.PI },
      { property: 'width', frame: f, value: base.width * plan.zoom * c.scale },
      { property: 'height', frame: f, value: base.height * plan.zoom * c.scale },
    )
  }
  replaceKeyframes(itemId, entries, PROPS)
  const next: StabilizeState = { ...state, options, enabled: true, jitterBefore: plan.jitterBefore, jitterAfter: plan.jitterAfter, zoom: plan.zoom, limited: plan.limited }
  setSp(itemId, { stabilize: next })
  void fps
  return next
}

/** Before/after: remove the keyframes but keep the analysis (toggle back with applyStabilization). */
export function disableStabilization(itemId: string): void {
  const item = getItem(itemId)
  if (!item?.sp?.stabilize) return
  replaceKeyframes(itemId, [], PROPS)
  setSp(itemId, { stabilize: { ...item.sp.stabilize, enabled: false } })
}

export function resetStabilization(itemId: string): void {
  const item = getItem(itemId)
  if (!item) return
  replaceKeyframes(itemId, [], PROPS)
  const { stabilize: _s, ...rest } = item.sp ?? {}
  updateItem(itemId, { sp: rest } as never)
}

/** True when the clip was trimmed/re-timed outside the analyzed range. */
export function needsReanalysis(itemId: string): boolean {
  const item = getItem(itemId) as (VideoItem & { sp?: { stabilize?: StabilizeState } }) | null
  const s = item?.sp?.stabilize
  if (!item || !s) return false
  const { start, end } = sourceRange(item)
  return start < s.start - 0.05 || end > s.end + 0.05
}

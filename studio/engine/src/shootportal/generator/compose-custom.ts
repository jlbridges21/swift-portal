/**
 * Fill a saved business template (fixed shot slots) with new footage.
 *
 * Each slot keeps its length, speed, transition, look and camera move; the clip
 * for it is the best unused clip of the same role (then a related role, then any
 * clip), with its best window chosen by the footage analysis. Deterministic for a
 * given seed; a new seed gives a different but equally valid pick ("Regenerate").
 */

import type { CustomTemplateDefinition, CustomTemplateGraphic, TemplateToken } from '@sp-catalog/custom-template'
import { fillTokens } from '@sp-catalog/custom-template'
import type { FootageRole, TemplateDefinition } from '@sp-catalog/types'
import { BUILT_IN_TEMPLATES } from '@sp-catalog/templates'
import { areNearDuplicates, bestWindow } from '../analysis/clip-analysis'
import { createRng, type ComposeClip, type EditPlan, type PlannedShot } from './compose'

const RELATED: Partial<Record<FootageRole, FootageRole[]>> = {
  aerial: ['aerial-detail', 'fpv', 'community', 'exterior'],
  'aerial-detail': ['aerial', 'exterior'],
  fpv: ['aerial', 'interior'],
  exterior: ['aerial-detail', 'community', 'aerial'],
  interior: ['detail', 'people'],
  detail: ['interior'],
  community: ['exterior', 'aerial'],
  construction: ['aerial', 'exterior'],
  people: ['interior', 'detail'],
  other: [],
}

const BRAND_OVERLAYS = new Set(['agent-card', 'cta', 'logo-intro', 'logo-outro', 'watermark'])

export interface ResolvedGraphic extends CustomTemplateGraphic {
  /** Text with tokens filled in (text graphics only). */
  filledText?: string
  brand: boolean
}

export function composeCustom(definition: CustomTemplateDefinition, clips: ComposeClip[], seed: number): EditPlan {
  const rng = createRng(seed)
  const usable = clips.filter((c) => !c.excluded)
  const roleOf = (c: ComposeClip): FootageRole => c.role ?? c.analysis.role
  const uses = new Map<string, number>()
  const windows = new Map<string, Array<[number, number]>>()
  const warnings: string[] = []
  const shots: PlannedShot[] = []
  // Pinned clips must appear: give them a strong head start.
  const noise = new Map(usable.map((c) => [c.info.id, rng() * 0.15 + (c.pinned ? 1 : 0)]))
  let fallbacks = 0

  definition.shots.forEach((slot, index) => {
    const sourceNeed = slot.seconds * slot.speed
    const fits = (c: ComposeClip) => c.info.isImage || c.info.duration >= sourceNeed * 0.95
    const prev = shots[shots.length - 1]
    const prevClip = prev ? usable.find((c) => c.info.id === prev.clipId) : undefined
    const rank = (c: ComposeClip) =>
      c.analysis.score + (noise.get(c.info.id) ?? 0) - (uses.get(c.info.id) ?? 0) * 0.8 - (prevClip && areNearDuplicates(prevClip.analysis, c.analysis) ? 0.5 : 0) - (prevClip?.info.id === c.info.id ? 2 : 0)
    const wanted = slot.role
    const tiers: Array<(c: ComposeClip) => boolean> = [
      (c) => !uses.has(c.info.id) && (!wanted || roleOf(c) === wanted) && fits(c),
      (c) => !uses.has(c.info.id) && !!wanted && (RELATED[wanted] ?? []).includes(roleOf(c)) && fits(c),
      // The right kind of shot, even if short (it is slowed to fill the slot).
      (c) => !uses.has(c.info.id) && !!wanted && roleOf(c) === wanted,
      (c) => (!wanted || roleOf(c) === wanted) && fits(c),
      (c) => !uses.has(c.info.id) && fits(c),
      () => true,
    ]
    let pick: ComposeClip | undefined
    for (let t = 0; t < tiers.length && !pick; t += 1) {
      pick = usable.filter(tiers[t]!).sort((a, b) => rank(b) - rank(a))[0]
      if (pick && t !== 0 && t !== 2 && wanted && roleOf(pick) !== wanted) fallbacks += 1
    }
    if (!pick) return
    uses.set(pick.info.id, (uses.get(pick.info.id) ?? 0) + 1)

    let speed = slot.speed
    let sourceSeconds = sourceNeed
    if (!pick.info.isImage && pick.info.duration < sourceNeed) {
      // Too short for the slot: slow it down to fill (never below quarter speed).
      speed = Math.max(0.25, (pick.info.duration * 0.95) / slot.seconds)
      sourceSeconds = Math.min(pick.info.duration, slot.seconds * speed)
    }
    const avoid = windows.get(pick.info.id) ?? []
    const start = pick.info.isImage ? 0 : bestWindow(pick.analysis, pick.info.duration, sourceSeconds, { avoid }).start
    windows.set(pick.info.id, [...avoid, [start, start + sourceSeconds]])
    shots.push({
      clipId: pick.info.id,
      sectionId: `slot-${index + 1}`,
      role: roleOf(pick),
      sourceStart: start,
      sourceSeconds,
      outSeconds: slot.seconds,
      speed,
      ramp: null,
      transitionIn: slot.transitionIn ? 'dissolve' : null,
      transitionSeconds: slot.transitionIn?.seconds ?? 0,
      motion: slot.motion,
      isImage: !!pick.info.isImage,
      presentation: slot.transitionIn?.presentation,
      effects: slot.effects,
    })
  })

  if (fallbacks > 0) warnings.push(`${fallbacks} ${fallbacks === 1 ? 'slot' : 'slots'} used a different kind of shot than the template asks for. Swap clips in the timeline if needed.`)
  const unused = usable.filter((c) => !uses.has(c.info.id)).length
  if (unused > 0) warnings.push(`${unused} ${unused === 1 ? 'clip was' : 'clips were'} not needed for this template.`)
  return { shots, overlays: [], totalSeconds: shots.reduce((s, x) => s + x.outSeconds, 0), warnings, seed }
}

/** Fill a template's graphics with this video's details; empty text graphics are dropped. */
export function resolveCustomGraphics(
  definition: CustomTemplateDefinition,
  values: Partial<Record<TemplateToken, string | null | undefined>>,
  includeBranding: boolean,
): ResolvedGraphic[] {
  const out: ResolvedGraphic[] = []
  for (const g of definition.graphics) {
    const brand = BRAND_OVERLAYS.has(g.overlay ?? '') || (!!g.text && /\{\{\s*(agentName|agentPhone|agentEmail|brokerage|businessName|website|cta)\s*\}\}/.test(g.text))
    if (brand && !includeBranding) continue
    // Paths need their own vertices (never saved in templates): skip any that slipped in.
    if (g.kind === 'shape' && (g.style.shapeType === 'path' || g.overlay === 'boundary')) continue
    if (g.kind === 'text') {
      const filledText = fillTokens(g.text ?? '', values)
      if (!filledText) continue
      out.push({ ...g, filledText, brand })
    } else out.push({ ...g, brand })
  }
  return out
}

/** A TemplateDefinition-shaped summary of a saved template for the setup screen. */
export function customTemplateShell(id: string, name: string, definition: CustomTemplateDefinition): TemplateDefinition {
  const seconds = Math.round(definition.shots.reduce((s, x) => s + x.seconds, 0))
  const counts = new Map<string, number>()
  for (const s of definition.shots) counts.set(s.role ?? 'any', (counts.get(s.role ?? 'any') ?? 0) + 1)
  const mix = [...counts.entries()].map(([role, n]) => `${n} ${role === 'any' ? 'any' : role.replace('-', ' ')}`).join(', ')
  const base = BUILT_IN_TEMPLATES[0]!
  return {
    ...base,
    id: `custom:${id}`,
    name,
    tagline: 'Your saved template',
    description: `${definition.shots.length} shots, ${seconds} seconds.`,
    category: 'promo',
    aspect: definition.aspect,
    aspects: [definition.aspect],
    durationRange: [seconds, seconds],
    defaultDuration: seconds,
    style: 'professional',
    sections: [],
    transition: 'dissolve',
    transitionSeconds: 0.5,
    beatSync: 'none',
    musicMoods: [],
    branding: definition.graphics.some((g) => BRAND_OVERLAYS.has(g.overlay ?? '')) ? 'optional' : 'none',
    footageTips: [`This template has ${definition.shots.length} shot slots (${mix}). Import at least that many clips; Studio fills each slot with your best matching shot.`],
    preview: { palette: ['#1e293b', '#3b82f6', '#e2e8f0'], motif: 'line' },
  }
}

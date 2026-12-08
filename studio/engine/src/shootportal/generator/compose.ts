/**
 * Automatic composition: template/style recipe + analyzed footage → an edit plan.
 *
 * Deterministic for a given seed ("Generate another variation" = new seed). Pure, so
 * it is unit tested without a browser. The plan is then turned into ordinary,
 * fully editable FreeCut timeline items (see build-ops.ts).
 *
 * Editing rules (real-estate aesthetics over gimmicks):
 *  - open on the strongest establishing shot, end on a calm wide;
 *  - never reuse a clip unless footage runs out, never place near-duplicates;
 *  - pick each shot's best window (sharp, well exposed, stable) away from the
 *    first/last half-second and never across a scene cut;
 *  - interiors keep shooting order (people film room-to-room);
 *  - real slow motion only from high-frame-rate footage (no invented frames);
 *  - cuts move onto beats only within a tolerance, and section changes prefer
 *    downbeats; "energetic" styles quantize shots to whole beats.
 */

import type {
  CameraMotion,
  EditingStyleId,
  FootageRole,
  OverlayKind,
  SpeedPresetId,
  TemplateDefinition,
  TemplateSection,
  TransitionStyle,
} from '@sp-catalog/types'
import { getSpeedPreset, rampSourceSeconds } from '@sp-catalog/speed'
import type { EditingStyle } from '@sp-catalog/styles'
import type { ClipAnalysis, ClipInfo } from '../analysis/clip-analysis'
import { areNearDuplicates, bestWindow } from '../analysis/clip-analysis'
import { snapToBeat, type BeatAnalysis } from '../audio/beats'

export interface ComposeClip {
  info: ClipInfo
  analysis: ClipAnalysis
  /** User-confirmed role (overrides the analysis guess). */
  role?: FootageRole
  /** Excluded by the user. */
  excluded?: boolean
  /** Must appear in the edit. */
  pinned?: boolean
  /** Import order (shooting order), used for interior sequencing. */
  order: number
}

export interface ComposeInput {
  template: TemplateDefinition
  style?: EditingStyle | null
  clips: ComposeClip[]
  /** Target length in seconds; null = automatic. */
  targetSeconds: number | null
  fps: number
  beats: BeatAnalysis | null
  seed: number
  /** Overlay text values (already resolved from property info / brand kit). */
  text: Partial<Record<OverlayKind, string>>
  includeBranding: boolean
  /**
   * Still photos: `hold` shows each photo for `seconds` (with a slow push-in) inside
   * the template's sections; `montage` cuts all photos together as one fast run on
   * the beat (about a beat or half-beat each), right after the opening.
   */
  stills?: { mode: 'hold' | 'montage'; seconds: number }
}

/** Seconds per photo in a montage: half a beat when that is still readable, else a beat. */
export function montageShotSeconds(beats: BeatAnalysis | null): number {
  if (!beats || beats.bpm <= 0) return 0.4
  const beat = 60 / beats.bpm
  const per = beat / 2 >= 0.28 ? beat / 2 : beat
  return Math.max(0.25, Math.min(0.75, per))
}

export interface PlannedShot {
  clipId: string
  sectionId: string
  role: FootageRole
  sourceStart: number
  sourceSeconds: number
  outSeconds: number
  /** Constant speed (1 = normal). Ignored when `ramp` is set. */
  speed: number
  ramp: SpeedPresetId | null
  transitionIn: TransitionStyle | null
  transitionSeconds: number
  motion: CameraMotion
  isImage: boolean
  /** Saved-template slot: exact transition presentation (overrides `transitionIn` mapping). */
  presentation?: string
  /** Saved-template slot: exact effect stack (replaces the template grade). */
  effects?: Array<{ gpuEffectType: string; params: Record<string, number | string | boolean> }>
}

export interface PlannedOverlay {
  kind: OverlayKind
  startSeconds: number
  seconds: number
  text: string
  /** Shot index the overlay belongs to (for tracked overlays like boundaries). */
  shotIndex: number
}

export interface EditPlan {
  shots: PlannedShot[]
  overlays: PlannedOverlay[]
  totalSeconds: number
  warnings: string[]
  seed: number
}

/** mulberry32 — small, fast, deterministic PRNG. */
export function createRng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const OVERLAY_SECONDS: Partial<Record<OverlayKind, number>> = {
  'title-card': 3.5,
  'address-lower-third': 4,
  specs: 3.5,
  price: 3.5,
  cta: 3.5,
  'logo-intro': 2.5,
  'room-label': 2.2,
  'acreage-label': 4,
  'location-pin': 3.5,
  'poi-label': 2.8,
  'date-label': 4,
  'progress-bar': 4,
  'just-listed-badge': 3,
  'sold-badge': 3.5,
  'hook-text': 2,
}

const BRANDING_OVERLAYS = new Set<OverlayKind>(['agent-card', 'logo-intro', 'logo-outro', 'watermark', 'cta'])

function roleWeight(section: TemplateSection, role: FootageRole): number {
  const idx = section.roles.indexOf(role)
  if (idx === -1) return 0
  return 1 - idx * 0.18
}

function effectiveRole(clip: ComposeClip): FootageRole {
  return clip.role ?? clip.analysis.role
}

export function resolveTarget(template: TemplateDefinition, requested: number | null, footageSeconds: number): number {
  const [min, max] = template.durationRange
  if (requested && requested > 0) return Math.max(6, Math.min(600, requested))
  const auto = Math.min(max, Math.max(min, template.defaultDuration))
  // Never ask for much more than the usable footage can fill.
  return Math.max(Math.min(auto, footageSeconds * 0.8), Math.min(min, footageSeconds))
}

export function compose(input: ComposeInput): EditPlan {
  const rng = createRng(input.seed || 1)
  const warnings: string[] = []
  const style = input.style ?? null
  const pace = style?.pace ?? 1
  const template = input.template
  const included = input.clips.filter((c) => !c.excluded)
  const stills = input.stills ?? { mode: 'hold' as const, seconds: 3 }
  const montageClips =
    stills.mode === 'montage' ? included.filter((c) => c.info.isImage).sort((a, b) => a.order - b.order).slice(0, 60) : []
  const usable = stills.mode === 'montage' ? included.filter((c) => !c.info.isImage) : included
  if (usable.length === 0 && montageClips.length === 0) {
    return { shots: [], overlays: [], totalSeconds: 0, warnings: ['No footage selected.'], seed: input.seed }
  }
  const montagePer = montageShotSeconds(input.beats)
  const montageShots: PlannedShot[] = montageClips.map((clip) => ({
    clipId: clip.info.id,
    sectionId: 'photo-montage',
    role: effectiveRole(clip),
    sourceStart: 0,
    sourceSeconds: montagePer,
    outSeconds: montagePer,
    speed: 1,
    ramp: null,
    transitionIn: null,
    transitionSeconds: 0,
    motion: 'none',
    isImage: true,
  }))
  const montageSeconds = montageShots.length * montagePer
  if (usable.length === 0) return finishPlan(montageShots, [], template, input, warnings)
  const footageSeconds = usable.reduce((a, c) => a + (c.info.isImage ? stills.seconds : c.info.duration), 0)
  const requested = input.targetSeconds ? Math.max(6, input.targetSeconds - montageSeconds) : null
  const target = Math.max(6, resolveTarget(template, requested, footageSeconds) - (input.targetSeconds ? 0 : montageSeconds * 0.5))
  const transitionStyle = style?.transition ?? template.transition
  const transitionSeconds = style?.transitionSeconds ?? template.transitionSeconds
  const beatSync = style?.beatSync ?? template.beatSync
  const allowRamps = style ? style.ramps : true

  // 1) Shot counts per section.
  const sections = template.sections
  const mid = (s: TemplateSection) => ((s.shotSeconds[0] + s.shotSeconds[1]) / 2) * pace
  const counts = sections.map((s) => (s.required ? Math.max(1, s.shots[0]) : s.shots[0]))
  const available = (s: TemplateSection) =>
    usable.filter((c) => roleWeight(s, effectiveRole(c)) > 0).length
  let planned = sections.reduce((a, s, i) => a + counts[i]! * mid(s), 0)
  let guard = 0
  while (planned < target && guard < 400) {
    guard += 1
    // Grow the section that is furthest below its max relative to available footage.
    let bestIdx = -1
    let bestNeed = 0
    sections.forEach((s, i) => {
      if (counts[i]! >= s.shots[1]) return
      const avail = available(s)
      const headroom = avail > counts[i]! ? 1 : 0.25 // can reuse windows, but prefer fresh clips
      const need = ((s.shots[1] - counts[i]!) / Math.max(1, s.shots[1])) * headroom + rng() * 0.05
      if (need > bestNeed) {
        bestNeed = need
        bestIdx = i
      }
    })
    if (bestIdx === -1) break
    counts[bestIdx]! += 1
    planned += mid(sections[bestIdx]!)
  }
  // Too long? Trim optional sections from the middle outwards.
  guard = 0
  while (planned > target * 1.15 && guard < 400) {
    guard += 1
    let idx = -1
    let slack = 0
    sections.forEach((s, i) => {
      const floor = s.required ? Math.max(1, s.shots[0]) : 0
      if (counts[i]! > floor && counts[i]! - floor >= slack) {
        slack = counts[i]! - floor
        idx = i
      }
    })
    if (idx === -1) break
    counts[idx]! -= 1
    planned -= mid(sections[idx]!)
  }

  // 2) Assign clips.
  const usedClipIds = new Set<string>()
  const usedWindows = new Map<string, Array<[number, number]>>()
  const picked: Array<{ section: TemplateSection; clip: ComposeClip; weight: number }> = []
  const pinned = new Set(usable.filter((c) => c.pinned).map((c) => c.info.id))

  sections.forEach((section, si) => {
    const want = counts[si]!
    if (want === 0) return
    const ranked = usable
      .map((clip) => {
        const w = roleWeight(section, effectiveRole(clip))
        const reuse = usedClipIds.has(clip.info.id) ? 0.35 : 1
        const pinBoost = pinned.has(clip.info.id) && !usedClipIds.has(clip.info.id) ? 0.5 : 0
        const lowConfidence = clip.role ? 1 : 0.75 + 0.25 * clip.analysis.roleConfidence
        return { clip, weight: w > 0 ? (w * lowConfidence * (0.4 + clip.analysis.score) + pinBoost) * reuse * (0.92 + rng() * 0.16) : 0 }
      })
      .filter((r) => r.weight > 0)
      .sort((a, b) => b.weight - a.weight)
    const chosen: typeof ranked = []
    for (const candidate of ranked) {
      if (chosen.length >= want) break
      const dup = [...picked, ...chosen.map((c) => ({ clip: c.clip }))].some(
        (p) => p.clip.info.id !== candidate.clip.info.id && areNearDuplicates(p.clip.analysis, candidate.clip.analysis),
      )
      if (dup) continue
      if (usedClipIds.has(candidate.clip.info.id) && ranked.some((r) => !usedClipIds.has(r.clip.info.id) && !chosen.includes(r))) continue
      chosen.push(candidate)
      usedClipIds.add(candidate.clip.info.id)
    }
    if (chosen.length === 0 && section.required) {
      // Never leave a required segment empty: fall back to the best unused clip of any role.
      const fallback = usable
        .filter((c) => !usedClipIds.has(c.info.id))
        .sort((a, b) => b.analysis.score - a.analysis.score)[0] ?? usable[0]
      if (fallback) {
        chosen.push({ clip: fallback, weight: 0.1 })
        usedClipIds.add(fallback.info.id)
        warnings.push(`No ${section.roles[0]} footage for “${section.label}”; used the closest match.`)
      }
    } else if (chosen.length < want && section.required) {
      warnings.push(`“${section.label}” has fewer shots than the template prefers.`)
    }
    // Order inside the section.
    const isOpening = si === 0
    const isClosing = si === sections.length - 1
    let ordered = chosen
    if (section.roles[0] === 'interior') {
      ordered = [...chosen].sort((a, b) => a.clip.order - b.clip.order)
    } else if (isOpening) {
      ordered = [...chosen].sort((a, b) => b.clip.analysis.score - a.clip.analysis.score)
    } else if (!isClosing) {
      // Build toward stronger shots.
      ordered = [...chosen].sort((a, b) => a.clip.analysis.score - b.clip.analysis.score)
    }
    for (const c of ordered) picked.push({ section, clip: c.clip, weight: c.weight })
  })

  if (picked.length === 0) {
    return { shots: [], overlays: [], totalSeconds: 0, warnings: [...warnings, 'No usable footage.'], seed: input.seed }
  }

  // 3) Durations: start from section midpoints, scale to the target.
  const desired = picked.map((p) => {
    const [lo, hi] = p.section.shotSeconds
    return (lo + (hi - lo) * (0.35 + rng() * 0.3)) * pace
  })
  const sum = desired.reduce((a, b) => a + b, 0)
  const scale = target / sum
  const durations = desired.map((d, i) => {
    if (picked[i]!.clip.info.isImage) return Math.max(0.5, stills.seconds)
    const [lo, hi] = picked[i]!.section.shotSeconds
    return Math.max(lo * pace * 0.6, Math.min(hi * pace * 1.6, d * scale))
  })

  // 4) Beat alignment of cut points.
  if (input.beats && input.beats.beats.length > 4 && beatSync !== 'none') {
    const strength = beatSync === 'energetic' ? 1 : 0.65
    const beatLen = 60 / Math.max(40, input.beats.bpm)
    let t = 0
    for (let i = 0; i < durations.length - 1; i += 1) {
      let d = durations[i]!
      if (beatSync === 'energetic' && beatLen > 0.2) d = Math.max(beatLen, Math.round(d / beatLen) * beatLen)
      const desiredCut = t + d
      const sectionChange = picked[i + 1]!.section !== picked[i]!.section
      const snapped = snapToBeat(desiredCut, input.beats, {
        tolerance: Math.max(0.12, d * 0.3),
        strength,
        preferDownbeats: sectionChange,
      })
      durations[i] = Math.max(0.6, snapped - t)
      t += durations[i]!
    }
  }

  // 5) Build shots with source windows, speeds and transitions.
  const shots: PlannedShot[] = []
  picked.forEach((p, i) => {
    const clip = p.clip
    const outSeconds = durations[i]!
    const isImage = !!clip.info.isImage
    let speed = 1
    let ramp: SpeedPresetId | null = null
    if (!isImage && allowRamps && p.section.speed && p.section.speed !== 'none' && getSpeedPreset(p.section.speed)) {
      ramp = p.section.speed
    }
    if (!isImage && !ramp && p.section.preferSlowMotion && clip.analysis.highFrameRate && input.fps <= clip.info.fps / 2 + 1) {
      speed = 0.5
    }
    const firstInSection = i === 0 || picked[i - 1]!.section !== p.section
    const transitionIn: TransitionStyle | null =
      i === 0
        ? p.section.transitionIn === 'dip-black'
          ? 'dip-black'
          : null
        : firstInSection && p.section.transitionIn
          ? p.section.transitionIn
          : transitionStyle === 'cut'
            ? null
            : transitionStyle
    const handle = transitionIn ? transitionSeconds / 2 + 0.05 : 0.05
    let sourceSeconds = ramp ? rampSourceSeconds(getSpeedPreset(ramp)!.points, outSeconds) : outSeconds * speed
    let finalOut = outSeconds
    if (!isImage && sourceSeconds + handle * 2 > clip.info.duration) {
      // Clip too short: shorten the shot to what the clip can give.
      const ratio = Math.max(0.1, (clip.info.duration - handle * 2) / sourceSeconds)
      sourceSeconds *= ratio
      finalOut *= ratio
      if (ramp && finalOut < 2) {
        ramp = null
        speed = 1
        sourceSeconds = finalOut
      }
    }
    // One timeline clip per shot: the engine has no variable speed, so a ramp would mean slicing
    // the shot into many short pieces (hard to edit, and every cut costs a decoder seek). Keep the
    // ramp's overall pace as a constant speed; ramps stay available per clip in Speed & ramps.
    if (ramp) {
      speed = Math.round(Math.min(2.5, Math.max(0.4, sourceSeconds / Math.max(0.1, finalOut))) * 100) / 100
      sourceSeconds = finalOut * speed
      ramp = null
    }
    let sourceStart = 0
    if (!isImage) {
      const avoid = usedWindows.get(clip.info.id) ?? []
      const window = bestWindow(clip.analysis, clip.info.duration, sourceSeconds + handle * 2, { edge: 0.4, avoid })
      sourceStart = Math.max(0, window.start + handle)
      avoid.push([window.start, window.start + sourceSeconds + handle * 2])
      usedWindows.set(clip.info.id, avoid)
    }
    shots.push({
      clipId: clip.info.id,
      sectionId: p.section.id,
      role: effectiveRole(clip),
      sourceStart,
      sourceSeconds,
      outSeconds: Math.max(0.5, finalOut),
      speed,
      ramp,
      transitionIn,
      transitionSeconds,
      motion: isImage ? (p.section.motion && p.section.motion !== 'none' ? p.section.motion : 'push-in') : p.section.motion ?? 'none',
      isImage,
    })
  })

  // Photo montage goes right after the opening section.
  if (montageShots.length) {
    const openingId = sections[0]?.id
    let at = 0
    shots.forEach((shot, i) => {
      if (shot.sectionId === openingId) at = i + 1
    })
    shots.splice(at, 0, ...montageShots)
  }
  return finishPlan(shots, sections, template, input, warnings)
}

/** 6) Overlays + listing details on the final shot list. */
function finishPlan(
  shots: PlannedShot[],
  sections: TemplateSection[],
  template: TemplateDefinition,
  input: ComposeInput,
  warnings: string[],
): EditPlan {
  const starts: number[] = []
  let acc = 0
  for (const s of shots) {
    starts.push(acc)
    acc += s.outSeconds
  }
  const total = acc
  const overlays: PlannedOverlay[] = []
  const addOverlay = (kind: OverlayKind, shotIndex: number, atEnd = false) => {
    if (!input.includeBranding && BRANDING_OVERLAYS.has(kind)) return
    if (template.branding === 'none' && BRANDING_OVERLAYS.has(kind)) return
    const text = input.text[kind] ?? ''
    // progress-bar needs a value too: an empty bar reads as a broken graphic.
    const needsText = !['boundary', 'logo-intro', 'logo-outro', 'watermark', 'location-pin'].includes(kind)
    if (needsText && !text.trim()) return
    const shotStart = starts[shotIndex] ?? 0
    const shotLen = shots[shotIndex]?.outSeconds ?? 3
    // Long enough to read: may run over the next couple of shots (fast cuts, photo montages).
    const nextShots = (shots[shotIndex + 1]?.outSeconds ?? 0) + (shots[shotIndex + 2]?.outSeconds ?? 0) + (shots[shotIndex + 3]?.outSeconds ?? 0)
    const seconds =
      kind === 'agent-card' || kind === 'logo-outro' || kind === 'boundary'
        ? shotLen
        : Math.min(shotLen + nextShots, OVERLAY_SECONDS[kind] ?? 3)
    const startSeconds = atEnd ? Math.max(shotStart, shotStart + shotLen - seconds) : shotStart + (kind === 'title-card' ? 0.4 : 0.2)
    overlays.push({ kind, startSeconds, seconds: Math.max(0.8, Math.min(seconds, total - startSeconds)), text, shotIndex })
  }
  const firstShotOfSection = new Map<string, number>()
  shots.forEach((s, i) => {
    if (!firstShotOfSection.has(s.sectionId)) firstShotOfSection.set(s.sectionId, i)
  })
  for (const section of sections) {
    const idx = firstShotOfSection.get(section.id)
    if (idx === undefined) continue
    const isLast = section === sections[sections.length - 1]
    for (const kind of section.overlays ?? []) addOverlay(kind, idx, isLast && kind !== 'boundary')
    if (section.perShotOverlay) {
      shots.forEach((s, i) => {
        if (s.sectionId === section.id) addOverlay(section.perShotOverlay!, i)
      })
    }
  }
  // Listing details the user typed always make it into the video, even when this
  // template's sections don't place them: address early, specs + price a third of the
  // way in (stacked), agent + call to action on the closing shot (branding rules apply).
  if (shots.length > 0) {
    const placed = new Set(overlays.map((o) => o.kind))
    const last = shots.length - 1
    // Titles go on real footage, not on a half-second montage photo (unless that's all there is).
    const candidates = shots.map((_, i) => i).filter((i) => shots[i]!.sectionId !== 'photo-montage')
    const pool = candidates.length ? candidates : shots.map((_, i) => i)
    const at = (fraction: number) => pool[Math.min(pool.length - 1, Math.max(0, Math.round((pool.length - 1) * fraction)))]!
    const titleOnFirst = placed.has('title-card') || placed.has('hook-text')
    const addressShot = titleOnFirst && pool.length >= 2 ? Math.max(pool[1]!, at(0.12)) : pool[0]!
    if (!placed.has('address-lower-third')) addOverlay('address-lower-third', addressShot)
    const after = pool.find((i) => i > addressShot) ?? addressShot
    const detailsShot = Math.max(after, at(0.33))
    if (!placed.has('specs')) addOverlay('specs', detailsShot)
    if (!placed.has('price')) addOverlay('price', detailsShot)
    if (!placed.has('agent-card')) addOverlay('agent-card', last, true)
    if (!placed.has('cta')) addOverlay('cta', last, true)
  }
  if (input.includeBranding && template.branding !== 'none' && input.text.watermark !== undefined) {
    overlays.push({ kind: 'watermark', startSeconds: 0, seconds: total, text: '', shotIndex: 0 })
  }

  return { shots, overlays, totalSeconds: total, warnings, seed: input.seed }
}

/** Template + Quick Edit style → the effective recipe used by compose(). */
export function applyStyle(template: TemplateDefinition, styleId: EditingStyleId | null, style: EditingStyle | null): TemplateDefinition {
  if (!style || !styleId) return template
  return {
    ...template,
    style: styleId,
    grade: style.grade,
    transition: style.transition,
    transitionSeconds: style.transitionSeconds,
    beatSync: style.beatSync,
    titleStyle: { ...template.titleStyle, fontFamily: style.titleFont },
  }
}

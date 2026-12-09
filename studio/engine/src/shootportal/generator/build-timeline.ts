/**
 * EditPlan → real FreeCut timeline.
 *
 * Drives FreeCut's own headless edit operations (the same timeline actions the UI
 * uses: track creation, item insertion, transition repair, keyframes, effects), so a
 * generated video is an ordinary project: every clip, trim, speed segment,
 * transition, grade, keyframe, title and music item stays editable.
 */

import type { MediaMetadata } from '@/types/storage'
import type { AudioItem, ImageItem, ShapeItem, TextItem, TimelineItem, VideoItem } from '@/types/timeline'
import type { Project } from '@/types/project'
import { getProject, updateProject } from '@/infrastructure/storage'
import { migrateProject } from '@/shared/projects/migrations'
import {
  buildTimelineFromStores,
  hydrateTimelineStoresFromProject,
} from '@/features/timeline/stores/timeline-persistence'
import { applyOp } from '@/headless/edit-ops'
import { setEditCanvas, tracks as currentTracks, type EditOp } from '@/headless/edit-op-support'
import { seedMediaLibrary } from '@/headless/seed-media'
import { getGradePreset } from '@sp-catalog/grades'
import { getSpeedPreset, planRampSegments } from '@sp-catalog/speed'
import type { GradePresetId, OverlayKind, TemplateDefinition, TitleStyle, TransitionStyle } from '@sp-catalog/types'
import type { ResolvedGraphic } from './compose-custom'
import type { EditPlan, PlannedOverlay, PlannedShot } from './compose'
import { progressKeyframes, type ProgressInfo } from '../tools/progress-bar'

export interface BuildContext {
  projectId: string
  width: number
  height: number
  fps: number
  template: TemplateDefinition
  grade: GradePresetId
  /** Media records by id (footage, music, logo). */
  media: Record<string, MediaMetadata>
  music: { mediaId: string; startSeconds: number; volumeDb: number } | null
  brand: { primaryColor: string; accentColor: string | null; logoMediaId: string | null; headshotMediaId: string | null }
  /** Optional source-profile LUT effect (e.g. DJI D-Log → Rec.709) applied to every footage clip. */
  profileEffect?: { gpuEffectType: string; params: Record<string, number | string | boolean> } | null
  /** Which camera profile profileEffect implements (shown in Color → Simple). */
  profileId?: string
  /** Clip ids whose source profile should get `profileEffect`. */
  profileClipIds?: Set<string>
  /** Saved business template graphics, already filled with this video's details. */
  customGraphics?: ResolvedGraphic[]
}

const TRANSITION_PRESENTATION: Record<Exclude<TransitionStyle, 'cut'>, { presentation: string; direction?: string; properties?: Record<string, unknown> }> = {
  dissolve: { presentation: 'dissolve' },
  'dip-black': { presentation: 'dipToColorDissolve', properties: { color: [0, 0, 0] } },
  'dip-white': { presentation: 'dipToColorDissolve', properties: { color: [1, 1, 1] } },
  slide: { presentation: 'slide', direction: 'from-right' },
  zoom: { presentation: 'lensWarpZoom' },
  blur: { presentation: 'blurDissolve' },
  'light-leak': { presentation: 'lightLeakBurn' },
}

type Interval = [number, number]

/** Greedy interval packing: graphics that overlap in time go on separate tracks. */
function assignLanes(intervals: Interval[]): number[] {
  const laneEnds: number[] = []
  return intervals.map(([start, end]) => {
    let lane = laneEnds.findIndex((e) => e <= start + 1e-6)
    if (lane === -1) {
      lane = laneEnds.length
      laneEnds.push(end)
    } else laneEnds[lane] = end
    return lane
  })
}

function coverTransform(sourceW: number, sourceH: number, canvasW: number, canvasH: number, focusX = 0.5, zoom = 1) {
  if (!sourceW || !sourceH) return undefined
  const scale = Math.max(canvasW / sourceW, canvasH / sourceH) * zoom
  const width = sourceW * scale
  const height = sourceH * scale
  const overflowX = Math.max(0, width - canvasW)
  const x = Math.max(-overflowX / 2, Math.min(overflowX / 2, (0.5 - focusX) * width))
  return { x, y: 0, width, height, rotation: 0, opacity: 1 }
}

function hexWithAlpha(hex: string, alpha: number): string {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim())
  if (!m) return `rgba(0,0,0,${alpha})`
  const n = parseInt(m[1]!, 16)
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`
}

export async function buildTimelineFromPlan(plan: EditPlan, ctx: BuildContext): Promise<Project> {
  const stored = await getProject(ctx.projectId)
  if (!stored) throw new Error('Project not found on this device')
  const base: Project = {
    ...stored,
    metadata: { ...stored.metadata, width: ctx.width, height: ctx.height, fps: ctx.fps },
    timeline: { tracks: [], items: [], transitions: [], keyframes: [], markers: [] } as unknown as Project['timeline'],
  }
  const { project } = migrateProject(base)
  setEditCanvas({ width: ctx.width, height: ctx.height, fps: ctx.fps })
  await hydrateTimelineStoresFromProject(project)
  seedMediaLibrary(Object.values(ctx.media).map((metadata) => ({ metadata })))

  const fps = ctx.fps
  const f = (seconds: number) => Math.max(0, Math.round(seconds * fps))
  const k = Math.min(ctx.width, ctx.height) / 1080
  const run = (op: EditOp, optional = false): unknown => {
    try {
      return applyOp(op)
    } catch (error) {
      if (optional) return null
      throw error
    }
  }

  // Tracks: footage at the bottom, graphics lanes above, brand on top, music below.
  const existing = currentTracks()
  const footageTrack =
    existing.find((t) => (t.kind ?? 'video') === 'video')?.id ??
    (run({ op: 'addTrack', kind: 'video' }) as { trackId: string }).trackId
  const musicTrack =
    existing.find((t) => t.kind === 'audio')?.id ?? (run({ op: 'addTrack', kind: 'audio' }) as { trackId: string }).trackId

  // ---- Footage --------------------------------------------------------------
  const footageItemIds: Array<{ id: string; shot: PlannedShot }> = []
  let cursor = 0
  const grade = getGradePreset(ctx.grade)
  const addGrade = (itemId: string, clipId: string) => {
    // Tagged like the Color tab's own effects, so Simple color can show and replace them.
    if (ctx.profileEffect && ctx.profileClipIds?.has(clipId)) {
      run({ op: 'addEffect', itemId, gpuEffectType: ctx.profileEffect.gpuEffectType, params: { ...ctx.profileEffect.params, spTag: 'sp-profile', ...(ctx.profileId ? { spProfile: ctx.profileId } : {}) } }, true)
    }
    if (!grade) return
    run({ op: 'addEffect', itemId, gpuEffectType: 'gpu-color-wheels', params: { ...grade.wheels, spTag: 'sp-grade', spLook: grade.id } }, true)
    if (grade.vignette) run({ op: 'addEffect', itemId, gpuEffectType: 'gpu-vignette', params: { roundness: 1, ...grade.vignette, spTag: 'sp-grade' } }, true)
    if (grade.sharpen) run({ op: 'addEffect', itemId, gpuEffectType: 'gpu-sharpen', params: { ...grade.sharpen, spTag: 'sp-grade' } }, true)
  }

  for (const shot of plan.shots) {
    const media = ctx.media[shot.clipId]
    if (!media) continue
    const isImage = media.mimeType.startsWith('image/')
    const srcFps = media.fps && media.fps > 0 ? media.fps : fps
    const sourceDuration = Math.max(1, Math.round((media.duration || 0) * srcFps))
    const zoom = shot.motion === 'drift-left' || shot.motion === 'drift-right' ? 1.06 : 1
    const transform = coverTransform(media.width, media.height, ctx.width, ctx.height, 0.5, zoom)
    const segments =
      shot.ramp && !isImage
        ? planRampSegments(getSpeedPreset(shot.ramp)!.points, shot.outSeconds)
        : [{ outSeconds: shot.outSeconds, sourceSeconds: shot.outSeconds * shot.speed, speed: shot.speed }]
    const rampGroup = segments.length > 1 ? crypto.randomUUID() : undefined
    let sourceCursor = shot.sourceStart
    let first: string | null = null
    for (const seg of segments) {
      const durationInFrames = Math.max(1, f(seg.outSeconds))
      const id = crypto.randomUUID()
      let item: TimelineItem
      if (isImage) {
        item = {
          id,
          type: 'image',
          trackId: footageTrack,
          from: f(cursor),
          durationInFrames,
          label: media.fileName,
          mediaId: media.id,
          src: '',
          sourceWidth: media.width || undefined,
          sourceHeight: media.height || undefined,
          transform: coverTransform(media.width, media.height, ctx.width, ctx.height, 0.5, 1),
          sp: { role: shot.role, section: shot.sectionId },
        } as ImageItem & { sp: unknown }
      } else {
        const sourceStart = Math.max(0, Math.round(sourceCursor * srcFps))
        const sourceFrames = Math.max(1, Math.round((durationInFrames * seg.speed * srcFps) / fps))
        const sourceEnd = Math.min(sourceDuration, sourceStart + sourceFrames)
        item = {
          id,
          type: 'video',
          trackId: footageTrack,
          from: f(cursor),
          durationInFrames,
          label: media.fileName,
          mediaId: media.id,
          src: '',
          volume: 0,
          sourceStart,
          sourceEnd,
          sourceDuration,
          sourceFps: srcFps,
          speed: seg.speed,
          sourceWidth: media.width || undefined,
          sourceHeight: media.height || undefined,
          transform,
          sp: {
            role: shot.role,
            section: shot.sectionId,
            ...(rampGroup ? { rampGroup, rampPreset: shot.ramp } : {}),
          },
        } as VideoItem & { sp: unknown }
        sourceCursor += seg.sourceSeconds
      }
      run({ op: 'addItem', item })
      if (shot.effects) {
        // Saved template slot: its own look, plus the camera profile conversion.
        if (ctx.profileEffect && ctx.profileClipIds?.has(shot.clipId)) {
          run({ op: 'addEffect', itemId: id, gpuEffectType: ctx.profileEffect.gpuEffectType, params: ctx.profileEffect.params }, true)
        }
        for (const e of shot.effects) run({ op: 'addEffect', itemId: id, gpuEffectType: e.gpuEffectType, params: { ...e.params } }, true)
      } else addGrade(id, shot.clipId)
      if (!first) first = id
      footageItemIds.push({ id, shot })
      cursor += durationInFrames / fps
    }
    // Camera motion on stills and slow shots (one keyframe pair over the whole shot).
    if (first && shot.motion !== 'none' && !rampGroup) {
      const t = coverTransform(media.width, media.height, ctx.width, ctx.height, 0.5, zoom)
      if (t) {
        const last = f(shot.outSeconds) - 1
        if (shot.motion === 'push-in' || shot.motion === 'pull-out') {
          const [a, b] = shot.motion === 'push-in' ? [1, 1.07] : [1.07, 1]
          for (const [frame, s] of [[0, a], [last, b]] as Array<[number, number]>) {
            run({ op: 'addKeyframe', itemId: first, property: 'width', frame, value: t.width * s, easing: 'ease-in-out' }, true)
            run({ op: 'addKeyframe', itemId: first, property: 'height', frame, value: t.height * s, easing: 'ease-in-out' }, true)
          }
        } else {
          const travel = (t.width - ctx.width) / 2
          const [a, b] = shot.motion === 'drift-right' ? [-travel, travel] : [travel, -travel]
          run({ op: 'addKeyframe', itemId: first, property: 'x', frame: 0, value: a * 0.9, easing: 'linear' }, true)
          run({ op: 'addKeyframe', itemId: first, property: 'x', frame: last, value: b * 0.9, easing: 'linear' }, true)
        }
      }
    }
  }
  const totalFrames = f(cursor)

  // Transitions at the first segment of each shot (ramp segments stay seamless cuts).
  for (let i = 1; i < footageItemIds.length; i += 1) {
    const cur = footageItemIds[i]!
    const prev = footageItemIds[i - 1]!
    if (cur.shot === prev.shot) continue
    const style = cur.shot.transitionIn
    if (!style || style === 'cut') continue
    const mapping = cur.shot.presentation ? { presentation: cur.shot.presentation } as { presentation: string; direction?: string; properties?: Record<string, unknown> } : TRANSITION_PRESENTATION[style]
    run(
      {
        op: 'addTransition',
        leftClipId: prev.id,
        rightClipId: cur.id,
        type: 'crossfade',
        durationInFrames: Math.max(2, f(cur.shot.transitionSeconds)),
        presentation: mapping.presentation,
        ...(mapping.direction ? { direction: mapping.direction } : {}),
        ...(mapping.properties ? { properties: mapping.properties } : {}),
        alignment: 0.5,
      },
      true,
    )
  }
  // Fade in from / out to black at the very start and end.
  const firstItem = footageItemIds[0]
  const lastItem = footageItemIds[footageItemIds.length - 1]
  if (firstItem && firstItem.shot.transitionIn === 'dip-black') {
    run({ op: 'updateItem', id: firstItem.id, updates: { fadeIn: 0.6 } }, true)
  }
  if (lastItem) run({ op: 'updateItem', id: lastItem.id, updates: { fadeOut: 0.8 } }, true)

  // ---- Music ---------------------------------------------------------------
  if (ctx.music && ctx.media[ctx.music.mediaId] && totalFrames > 0) {
    const media = ctx.media[ctx.music.mediaId]!
    const srcFps = fps
    const sourceStart = Math.round(ctx.music.startSeconds * srcFps)
    const available = Math.max(1, Math.round(media.duration * srcFps) - sourceStart)
    const durationInFrames = Math.min(totalFrames, available)
    const audio: AudioItem & { sp: unknown } = {
      id: crypto.randomUUID(),
      type: 'audio',
      trackId: musicTrack,
      from: 0,
      durationInFrames,
      label: media.fileName,
      mediaId: media.id,
      src: '',
      volume: ctx.music.volumeDb,
      sourceStart,
      sourceEnd: sourceStart + durationInFrames,
      sourceDuration: Math.round(media.duration * srcFps),
      sourceFps: srcFps,
      speed: 1,
      audioFadeIn: 0.3,
      audioFadeOut: Math.min(2.5, durationInFrames / fps / 4),
      sp: { music: true },
    }
    run({ op: 'addItem', item: audio })
  }

  // ---- Graphics --------------------------------------------------------------
  // Lanes per item, not per overlay: one overlay can be several layers at the same time
  // (agent card + headshot, progress bar + label) and items on one track can't overlap.
  const overlayLayers = plan.overlays.flatMap((overlay) => overlayItems(overlay, '', ctx, k).map((item) => ({ overlay, item })))
  const lanes = assignLanes(overlayLayers.map(({ item }) => [item.from, item.from + item.durationInFrames] as Interval))
  const laneTracks: string[] = []
  const laneTrack = (lane: number) => {
    while (laneTracks.length <= lane) {
      laneTracks.push((run({ op: 'addTrack', kind: 'video' }) as { trackId: string }).trackId)
    }
    return laneTracks[lane]!
  }
  overlayLayers.forEach(({ overlay, item: layer }, idx) => {
    const item = { ...layer, trackId: laneTrack(lanes[idx]!) } as TimelineItem
    run({ op: 'addItem', item })
    const progress = (item as { sp?: { progressPart?: string; progress?: ProgressInfo } }).sp
    if (progress?.progressPart === 'fill' && progress.progress?.animate) {
      for (const k of progressKeyframes(progress.progress, item.durationInFrames)) {
        run({ op: 'addKeyframe', itemId: item.id, property: k.property, frame: k.frame, value: k.value, easing: 'ease-out' }, true)
      }
    }
    const fadeFrames = Math.min(Math.round(0.35 * fps), Math.floor(item.durationInFrames / 3))
    if (fadeFrames > 1 && overlay.kind !== 'boundary' && overlay.kind !== 'watermark') {
      run({ op: 'addKeyframe', itemId: item.id, property: 'opacity', frame: 0, value: 0, easing: 'ease-out' }, true)
      run({ op: 'addKeyframe', itemId: item.id, property: 'opacity', frame: fadeFrames, value: item.transform?.opacity ?? 1, easing: 'ease-out' }, true)
      run({ op: 'addKeyframe', itemId: item.id, property: 'opacity', frame: item.durationInFrames - fadeFrames, value: item.transform?.opacity ?? 1, easing: 'ease-in' }, true)
      run({ op: 'addKeyframe', itemId: item.id, property: 'opacity', frame: item.durationInFrames - 1, value: 0, easing: 'ease-in' }, true)
    }
  })

  // ---- Saved template graphics (positions/styles as saved, text filled in) ----
  if (ctx.customGraphics?.length) {
    const gLanes = assignLanes(ctx.customGraphics.map((g) => [g.startSeconds, g.startSeconds + g.seconds] as Interval))
    const gTracks: string[] = []
    ctx.customGraphics.forEach((g, idx) => {
      const lane = gLanes[idx]!
      while (gTracks.length <= lane) gTracks.push((run({ op: 'addTrack', kind: 'video' }) as { trackId: string }).trackId)
      const st = g.style
      const numOr = (v: unknown, d: number) => (typeof v === 'number' && Number.isFinite(v) ? v : d)
      const transform = {
        x: numOr(st.x, 0),
        y: numOr(st.y, 0),
        width: numOr(st.width, ctx.width * 0.6),
        height: numOr(st.height, ctx.height * 0.12),
        rotation: numOr(st.rotation, 0),
        opacity: numOr(st.opacity, 1),
      }
      const styleFields: Record<string, unknown> = {}
      for (const [key, value] of Object.entries(st)) {
        if (['x', 'y', 'width', 'height', 'rotation', 'opacity', 'trackOrder'].includes(key)) continue
        styleFields[key] = value
      }
      const common = {
        id: crypto.randomUUID(),
        trackId: gTracks[lane]!,
        from: f(g.startSeconds),
        durationInFrames: Math.max(1, f(g.seconds)),
        transform,
        sp: { ...(g.overlay ? { overlay: g.overlay } : {}), ...(g.brand ? { brand: true } : {}), template: true },
      }
      const item =
        g.kind === 'text'
          ? ({ ...styleFields, ...common, type: 'text', label: g.overlay ?? 'Text', text: g.filledText ?? '' } as unknown as TimelineItem)
          : ({ shapeType: 'rectangle', fillColor: '#000000', ...styleFields, ...common, type: 'shape', label: g.overlay ?? 'Shape' } as unknown as TimelineItem)
      run({ op: 'addItem', item }, true)
    })
  }

  const timeline = buildTimelineFromStores()
  const next: Partial<Project> = {
    timeline,
    metadata: { ...project.metadata, width: ctx.width, height: ctx.height, fps },
    duration: totalFrames / fps,
  }
  const { id: _id, ...rest } = next as Project
  await updateProject(ctx.projectId, rest)
  return { ...project, ...next } as Project
}

function textItem(params: {
  trackId: string
  overlay: PlannedOverlay
  ctx: BuildContext
  text: string
  x: number
  y: number
  width: number
  height: number
  fontSize: number
  style: TitleStyle
  align?: 'left' | 'center' | 'right'
  color?: string
  background?: string | null
  bold?: boolean
  role: string
}): TextItem & { sp: unknown } {
  const { ctx, overlay, style } = params
  const fps = ctx.fps
  return {
    id: crypto.randomUUID(),
    type: 'text',
    trackId: params.trackId,
    from: Math.round(overlay.startSeconds * fps),
    durationInFrames: Math.max(1, Math.round(overlay.seconds * fps)),
    label: params.role,
    text: style.uppercase ? params.text.toUpperCase() : params.text,
    fontFamily: style.fontFamily,
    fontSize: Math.round(params.fontSize),
    fontWeight: params.bold ? 'bold' : style.fontWeight,
    color: params.color ?? '#ffffff',
    letterSpacing: style.tracking,
    textAlign: params.align ?? style.align,
    verticalAlign: 'middle',
    lineHeight: 1.15,
    ...(params.background
      ? { backgroundColor: params.background, backgroundRadius: Math.round(6 * (params.fontSize / 40)), textPadding: Math.round(params.fontSize * 0.35) }
      : { textShadow: { offsetX: 0, offsetY: 2, blur: 12, color: 'rgba(0,0,0,0.55)' } }),
    transform: { x: params.x, y: params.y, width: params.width, height: params.height, rotation: 0, opacity: 1 },
    sp: { overlay: overlay.kind, brand: ['agent-card', 'cta', 'logo-intro', 'logo-outro', 'watermark'].includes(overlay.kind) },
  }
}

function overlayItems(overlay: PlannedOverlay, trackId: string, ctx: BuildContext, k: number): TimelineItem[] {
  const W = ctx.width
  const H = ctx.height
  const style = ctx.template.titleStyle
  const vertical = H > W
  const bottomSafe = vertical ? H * 0.2 : H * 0.08
  const sideMargin = W * (vertical ? 0.08 : 0.06)
  const leftX = (boxW: number) => -W / 2 + sideMargin + boxW / 2
  const brandColor = ctx.brand.primaryColor || '#1d4ed8'
  const bar = style.backing === 'bar' ? 'rgba(0,0,0,0.45)' : style.backing === 'scrim' ? 'rgba(0,0,0,0.35)' : null
  const fps = ctx.fps
  const from = Math.round(overlay.startSeconds * fps)
  const durationInFrames = Math.max(1, Math.round(overlay.seconds * fps))
  const base = { trackId, overlay, ctx, style }

  switch (overlay.kind) {
    case 'title-card':
    case 'hook-text': {
      const size = style.titleSize * k * (vertical ? 0.9 : 1)
      const y = overlay.kind === 'hook-text' ? -H * 0.22 : 0
      return [textItem({ ...base, text: overlay.text, x: 0, y, width: W * 0.86, height: size * 2.6, fontSize: size, align: 'center', role: overlay.kind === 'title-card' ? 'Title' : 'Hook', background: overlay.kind === 'hook-text' ? bar : null })]
    }
    case 'address-lower-third':
    case 'specs':
    case 'price':
    case 'date-label':
    case 'acreage-label':
    case 'poi-label':
    case 'room-label': {
      const size = (overlay.kind === 'price' ? style.bodySize * 1.25 : overlay.kind === 'room-label' ? style.bodySize * 0.85 : style.bodySize) * k
      const boxW = W * (vertical ? 0.84 : 0.55)
      const lineH = size * 1.9
      const offsets: Partial<Record<OverlayKind, number>> = { 'address-lower-third': 0, specs: 1, price: 1.9, 'poi-label': 0, 'acreage-label': 0 }
      const isTop = overlay.kind === 'room-label' || overlay.kind === 'date-label'
      const y = isTop ? -H / 2 + (vertical ? H * 0.1 : H * 0.09) + lineH / 2 : H / 2 - bottomSafe - lineH / 2 - (offsets[overlay.kind] ?? 0) * lineH
      return [
        textItem({
          ...base,
          text: overlay.text,
          x: style.align === 'center' && !isTop ? 0 : leftX(boxW),
          y,
          width: boxW,
          height: lineH,
          fontSize: size,
          align: style.align === 'center' && !isTop ? 'center' : 'left',
          background: bar,
          bold: overlay.kind === 'price',
          role: overlay.kind === 'room-label' ? 'Room label' : 'Lower third',
        }),
      ]
    }
    case 'agent-card':
    case 'cta': {
      const size = style.bodySize * k * (overlay.kind === 'cta' ? 1.1 : 1)
      const boxW = W * (vertical ? 0.86 : 0.6)
      const lineH = size * 2
      const y = overlay.kind === 'cta' ? H / 2 - bottomSafe - lineH * 2.4 : H / 2 - bottomSafe - lineH / 2
      const items: TimelineItem[] = [
        textItem({ ...base, text: overlay.text, x: 0, y, width: boxW, height: lineH, fontSize: size, align: 'center', background: overlay.kind === 'cta' ? hexWithAlpha(brandColor, 0.85) : bar, role: overlay.kind === 'cta' ? 'Call to action' : 'Agent' }),
      ]
      if (overlay.kind === 'agent-card' && ctx.brand.headshotMediaId) {
        const media = ctx.media[ctx.brand.headshotMediaId]
        if (media) {
          const s = lineH * 2.2
          // Above the call-to-action slot (same math as the cta case) so the two never overlap.
          const ctaLineH = style.bodySize * k * 1.1 * 2
          const ctaY = H / 2 - bottomSafe - ctaLineH * 2.4
          const headY = ctaY - ctaLineH / 2 - lineH * 0.3 - s / 2
          items.push({
            id: crypto.randomUUID(),
            type: 'image',
            trackId,
            from,
            durationInFrames,
            label: 'Headshot',
            mediaId: media.id,
            src: '',
            sourceWidth: media.width || undefined,
            sourceHeight: media.height || undefined,
            transform: { x: 0, y: headY, width: s, height: s, rotation: 0, opacity: 1, cornerRadius: s / 2 },
            sp: { overlay: 'agent-card', brand: true },
          } as ImageItem & { sp: unknown })
        }
      }
      return items
    }
    case 'logo-intro':
    case 'logo-outro':
    case 'watermark': {
      const logo = ctx.brand.logoMediaId ? ctx.media[ctx.brand.logoMediaId] : undefined
      if (logo && logo.width && logo.height) {
        const maxW = overlay.kind === 'watermark' ? W * 0.12 : W * (vertical ? 0.5 : 0.3)
        const maxH = overlay.kind === 'watermark' ? H * 0.08 : H * 0.22
        const s = Math.min(maxW / logo.width, maxH / logo.height)
        const w = logo.width * s
        const h = logo.height * s
        const pos =
          overlay.kind === 'watermark'
            ? { x: W / 2 - sideMargin - w / 2, y: H / 2 - (vertical ? H * 0.12 : H * 0.06) - h / 2 }
            : { x: 0, y: overlay.kind === 'logo-outro' ? -H * 0.12 : 0 }
        return [
          {
            id: crypto.randomUUID(),
            type: 'image',
            trackId,
            from,
            durationInFrames,
            label: overlay.kind === 'watermark' ? 'Watermark' : 'Logo',
            mediaId: logo.id,
            src: '',
            sourceWidth: logo.width,
            sourceHeight: logo.height,
            transform: { ...pos, width: w, height: h, rotation: 0, opacity: overlay.kind === 'watermark' ? 0.75 : 1 },
            sp: { overlay: overlay.kind, brand: true },
          } as ImageItem & { sp: unknown },
        ]
      }
      if (!overlay.text) return []
      const size = (overlay.kind === 'watermark' ? style.bodySize * 0.7 : style.titleSize * 0.7) * k
      return [textItem({ ...base, text: overlay.text, x: overlay.kind === 'watermark' ? W / 2 - sideMargin - W * 0.12 : 0, y: overlay.kind === 'watermark' ? H / 2 - H * 0.07 : 0, width: W * 0.5, height: size * 2, fontSize: size, align: 'center', role: 'Brand' })]
    }
    case 'just-listed-badge':
    case 'sold-badge': {
      const size = style.titleSize * 0.75 * k
      return [
        textItem({ ...base, text: overlay.text, x: vertical ? 0 : -W / 2 + sideMargin + W * 0.14, y: -H / 2 + (vertical ? H * 0.16 : H * 0.14), width: W * (vertical ? 0.7 : 0.3), height: size * 1.8, fontSize: size, align: 'center', background: hexWithAlpha(overlay.kind === 'sold-badge' ? '#dc2626' : brandColor, 0.92), bold: true, role: overlay.kind === 'sold-badge' ? 'Sold badge' : 'Just listed badge' }),
      ]
    }
    case 'progress-bar': {
      const pct = Math.max(0, Math.min(100, Math.round(parseFloat(overlay.text.replace(/[^0-9.]/g, '')) || 0)))
      const barW = W * (vertical ? 0.7 : 0.4)
      const barH = Math.max(6, 10 * k)
      const y = -H / 2 + H * (vertical ? 0.16 : 0.2)
      const labelSize = style.bodySize * 0.85 * k
      const left = -W / 2 + sideMargin
      const progressId = crypto.randomUUID()
      const info: ProgressInfo = { progressId, left, width: barW, pct, animate: true }
      // Three linked layers; the fill is drawn above the track (later lane) and grows
      // from 0 to the percentage (keyframes added with the item, see overlay loop).
      const trackItem: ShapeItem & { sp: unknown } = {
        id: crypto.randomUUID(),
        type: 'shape',
        shapeType: 'rectangle',
        trackId,
        from,
        durationInFrames,
        label: 'Progress background',
        fillColor: '#ffffff',
        cornerRadius: barH / 2,
        transform: { x: left + barW / 2, y, width: barW, height: barH, rotation: 0, opacity: 0.3 },
        sp: { overlay: 'progress-bar', progressId, progressPart: 'track' },
      } as ShapeItem & { sp: unknown }
      const finalW = Math.max(1, (barW * pct) / 100)
      const fill: ShapeItem & { sp: unknown } = {
        ...trackItem,
        id: crypto.randomUUID(),
        label: `Progress ${pct}%`,
        fillColor: brandColor,
        transform: { x: left + finalW / 2, y, width: finalW, height: barH, rotation: 0, opacity: 1 },
        sp: { overlay: 'progress-bar', progressId, progressPart: 'fill', progress: info },
      }
      const label = textItem({
        ...base,
        text: `${pct}% complete`,
        x: left + barW / 2,
        y: y - barH / 2 - labelSize * 0.9,
        width: barW,
        height: labelSize * 1.6,
        fontSize: labelSize,
        align: 'left',
        role: 'Progress label',
      })
      ;(label as unknown as { sp: Record<string, unknown> }).sp = { overlay: 'progress-bar', brand: false, progressId, progressPart: 'label' }
      return [trackItem, fill, label]
    }
    case 'location-pin': {
      const r = 18 * k
      return [
        {
          id: crypto.randomUUID(),
          type: 'shape',
          shapeType: 'circle',
          trackId,
          from,
          durationInFrames,
          label: 'Location pin (track it to the ground)',
          fillColor: brandColor,
          strokeColor: '#ffffff',
          strokeWidth: Math.max(2, 3 * k),
          transform: { x: 0, y: 0, width: r * 2, height: r * 2, rotation: 0, opacity: 1 },
          sp: { overlay: 'location-pin', trackable: true },
        } as ShapeItem & { sp: unknown },
      ]
    }
    case 'boundary': {
      // Placeholder parcel outline — the user drags the corners onto the land and
      // runs Track to attach it to the ground (Boundary tool).
      return [
        {
          id: crypto.randomUUID(),
          type: 'shape',
          shapeType: 'path',
          pathClosed: true,
          pathVertices: [
            { position: [0.32, 0.36], inHandle: [0, 0], outHandle: [0, 0], tangentMode: 'corner' },
            { position: [0.68, 0.33], inHandle: [0, 0], outHandle: [0, 0], tangentMode: 'corner' },
            { position: [0.72, 0.66], inHandle: [0, 0], outHandle: [0, 0], tangentMode: 'corner' },
            { position: [0.3, 0.7], inHandle: [0, 0], outHandle: [0, 0], tangentMode: 'corner' },
          ],
          trackId,
          from,
          durationInFrames,
          label: 'Property boundary (drag corners, then Track)',
          fillColor: hexWithAlpha('#facc15', 0.16),
          fillEnabled: true,
          strokeColor: '#facc15',
          strokeWidth: Math.max(3, 4 * k),
          strokeLineJoin: 'round',
          transform: { x: 0, y: 0, width: W, height: H, rotation: 0, opacity: 1 },
          sp: { overlay: 'boundary', trackable: true, boundaryPlaceholder: true },
        } as ShapeItem & { sp: unknown },
      ]
    }
    default:
      return []
  }
}

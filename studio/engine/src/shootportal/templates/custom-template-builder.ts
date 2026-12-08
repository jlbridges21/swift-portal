/**
 * Current timeline → reusable business template definition (structure only).
 *
 * Privacy: no media ids, file names, thumbnails or source paths are read into the
 * definition. Text layers Studio generated from property/agent details become
 * {{tokens}}; other text becomes a neutral label unless the user opts to keep it.
 * The server re-sanitizes the definition (src/lib/studio/catalog/custom-template.ts).
 */

import type { TimelineItem, TextItem, ShapeItem } from '@/types/timeline'
import { useItemsStore } from '@/features/timeline/stores/items-store'
import { useTransitionsStore } from '@/features/timeline/stores/transitions-store'
import { getMedia } from '@/infrastructure/storage'
import type { CustomTemplateDefinition, CustomTemplateGraphic, CustomTemplateShot } from '@sp-catalog/custom-template'
import type { Aspect, FootageRole } from '@sp-catalog/types'
import { TAG_MUSIC } from '../media-manifest'
import { canvasSize } from '../timeline-helpers'

type SpItem = TimelineItem & { sp?: { role?: FootageRole; overlay?: string; music?: boolean; rampGroup?: string } }

const TOKEN_FOR_OVERLAY: Record<string, string> = {
  'title-card': '{{title}}',
  'hook-text': '{{title}}',
  'address-lower-third': '{{address}}',
  specs: '{{beds}} bd · {{baths}} ba · {{sqft}} sq ft',
  price: '{{price}}',
  'agent-card': '{{agentName}} · {{agentPhone}} · {{brokerage}}',
  cta: '{{cta}}',
  'acreage-label': '{{acreage}}',
  'logo-intro': '{{businessName}}',
  'logo-outro': '{{businessName}}',
}

function aspectOf(w: number, h: number): Aspect {
  const r = w / h
  if (Math.abs(r - 9 / 16) < 0.02) return '9:16'
  if (Math.abs(r - 1) < 0.02) return '1:1'
  if (Math.abs(r - 0.8) < 0.02) return '4:5'
  return '16:9'
}

const STYLE_KEYS = ['fontFamily', 'fontSize', 'fontWeight', 'color', 'textAlign', 'verticalAlign', 'lineHeight', 'letterSpacing', 'backgroundColor', 'backgroundRadius', 'textPadding', 'fillColor', 'strokeColor', 'strokeWidth', 'shapeType', 'cornerRadius'] as const

export async function buildCustomTemplateFromTimeline(options: { keepLiteralText: boolean }): Promise<{
  definition: CustomTemplateDefinition
  aspect: Aspect
  durationSeconds: number
  shotCount: number
}> {
  const { width, height, fps } = canvasSize()
  const items = useItemsStore.getState().items as SpItem[]
  const transitions = useTransitionsStore.getState().transitions
  // Main footage track = the video track with the most clips.
  const counts = new Map<string, number>()
  for (const i of items) if (i.type === 'video' || i.type === 'image') counts.set(i.trackId, (counts.get(i.trackId) ?? 0) + 1)
  const mainTrack = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0]
  const footage = items.filter((i) => i.trackId === mainTrack && (i.type === 'video' || i.type === 'image')).sort((a, b) => a.from - b.from)

  const shots: CustomTemplateShot[] = []
  let lastRamp: string | undefined
  for (const item of footage) {
    // Ramp segments collapse into one slot (the speed curve is part of the clip's edit).
    if (item.sp?.rampGroup && item.sp.rampGroup === lastRamp) {
      shots[shots.length - 1]!.seconds += item.durationInFrames / fps
      continue
    }
    lastRamp = item.sp?.rampGroup
    const t = transitions.find((x) => x.rightClipId === item.id)
    shots.push({
      role: item.sp?.role ?? null,
      seconds: item.durationInFrames / fps,
      speed: (item as { speed?: number }).speed ?? 1,
      transitionIn: t ? { presentation: t.presentation, seconds: t.durationInFrames / fps } : null,
      effects: (item.effects ?? [])
        .filter((e) => e.enabled)
        .map((e) => ({ gpuEffectType: e.effect.gpuEffectType, params: { ...e.effect.params } as Record<string, number | string | boolean> })),
      motion: 'none',
    })
  }

  const graphics: CustomTemplateGraphic[] = []
  for (const item of items) {
    if (item.trackId === mainTrack || (item.type !== 'text' && item.type !== 'shape')) continue
    // Boundaries, pins and other tracked or drawn paths belong to this footage only.
    if (item.type === 'shape' && ((item as ShapeItem).shapeType === 'path' || item.sp?.overlay === 'boundary' || (item.sp as { track?: unknown } | undefined)?.track)) continue
    const style: Record<string, string | number | boolean | null> = {}
    for (const key of STYLE_KEYS) {
      const v = (item as unknown as Record<string, unknown>)[key]
      if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') style[key] = v
    }
    if (item.transform) {
      for (const k of ['x', 'y', 'width', 'height', 'rotation', 'opacity'] as const) {
        const v = item.transform[k]
        if (typeof v === 'number') style[k] = v
      }
    }
    let text: string | undefined
    if (item.type === 'text') {
      const token = item.sp?.overlay ? TOKEN_FOR_OVERLAY[item.sp.overlay] : undefined
      text = token ?? (options.keepLiteralText ? (item as TextItem).text : 'Your text')
    } else {
      style.shapeType = (item as ShapeItem).shapeType
    }
    graphics.push({
      kind: item.type === 'text' ? 'text' : 'shape',
      startSeconds: item.from / fps,
      seconds: item.durationInFrames / fps,
      text,
      style,
      ...(item.sp?.overlay ? { overlay: item.sp.overlay } : {}),
    })
  }

  let musicTrackId: string | null = null
  let musicVolumeDb = -6
  const music = items.find((i) => i.type === 'audio' && i.sp?.music)
  if (music?.mediaId) {
    const media = await getMedia(music.mediaId).catch(() => undefined)
    const tag = media?.tags?.find((t) => t.startsWith(TAG_MUSIC))
    // Only built-in (CC0) music travels with a template; a user's own track is theirs.
    if (tag) musicTrackId = tag.slice(TAG_MUSIC.length)
    musicVolumeDb = (music as { volume?: number }).volume ?? -6
  }

  const end = items.reduce((m, i) => Math.max(m, i.from + i.durationInFrames), 0)
  return {
    definition: { version: 1, aspect: aspectOf(width, height), fps, shots, graphics, musicTrackId, musicVolumeDb },
    aspect: aspectOf(width, height),
    durationSeconds: end / fps,
    shotCount: shots.length,
  }
}

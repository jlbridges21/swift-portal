/**
 * Output versions from one edit (unbranded, vertical/square/portrait, short teasers).
 *
 * Each version becomes its own Sequence tab in the same project (FreeCut sequences
 * carry their own canvas size), built from deep copies of the Main timeline. The
 * original timeline is never modified, every version can be previewed and adjusted
 * before export, and versions render one at a time through the render queue.
 */

import type { ItemKeyframes } from '@/types/keyframe'
import type { TimelineItem, TimelineTrack } from '@/types/timeline'
import type { Transition } from '@/types/transition'

export interface TimelineSnapshot {
  tracks: TimelineTrack[]
  items: TimelineItem[]
  transitions: Transition[]
  keyframes: ItemKeyframes[]
  width: number
  height: number
  fps: number
}

export interface VersionOptions {
  name: string
  /** Source pixel size for a media item (for items with no explicit transform). */
  sourceSize?: (item: TimelineItem) => { width: number; height: number } | undefined
  width?: number
  height?: number
  unbranded?: boolean
  /** Extra layers to leave out (flagged in the branding review). */
  dropItemIds?: ReadonlySet<string>
  /** Keep only the first N seconds, ending on a clean cut with music faded out. */
  teaserSeconds?: number
}

type SpLike = { sp?: { brand?: boolean; overlay?: string; music?: boolean } }

const END_CARDS = new Set(['agent-card', 'cta', 'logo-outro'])
const BRAND_OVERLAYS = new Set(['agent-card', 'cta', 'logo-intro', 'logo-outro', 'watermark'])

export function isBrandItem(item: TimelineItem): boolean {
  const sp = (item as TimelineItem & SpLike).sp
  return !!sp?.brand || BRAND_OVERLAYS.has(sp?.overlay ?? '')
}

/** Branding layers a version would remove (for the review step). */
export function brandingLayers(items: TimelineItem[]): Array<{ id: string; label: string; kind: string }> {
  return items.filter(isBrandItem).map((i) => ({ id: i.id, label: i.label || i.type, kind: (i as TimelineItem & SpLike).sp?.overlay ?? i.type }))
}

function isFullFrameMedia(item: TimelineItem, w: number, h: number): boolean {
  if (item.type !== 'video' && item.type !== 'image') return false
  const t = item.transform
  if (!t?.width || !t?.height) return true
  return t.width >= w * 0.95 && t.height >= h * 0.95
}

/**
 * Where a teaser ends: the last cut on the main picture track between 75% and
 * 110% of the requested length (so it ends on a clean cut), else exactly there.
 */
export function teaserCutFrame(src: TimelineSnapshot, seconds: number): number {
  const target = Math.round(seconds * src.fps)
  // Main picture track = the one carrying the most footage.
  const footage = new Map<string, number>()
  for (const i of src.items) if (i.type === 'video') footage.set(i.trackId, (footage.get(i.trackId) ?? 0) + i.durationInFrames)
  const main = [...footage.entries()].sort((a, b) => b[1] - a[1])[0]?.[0]
  if (!main) return target
  const cuts = src.items
    .filter((i) => i.trackId === main)
    .map((i) => i.from + i.durationInFrames)
    .filter((f) => f >= target * 0.75 && f <= target * 1.1)
    .sort((a, b) => Math.abs(a - target) - Math.abs(b - target))
  return cuts[0] ?? target
}

export function timelineEndFrame(items: TimelineItem[]): number {
  return items.reduce((end, i) => Math.max(end, i.from + i.durationInFrames), 0)
}

/** Pure: transform a timeline snapshot into a version. New ids everywhere. */
export function buildVersion(src: TimelineSnapshot, opts: VersionOptions): TimelineSnapshot {
  const W = src.width
  const H = src.height
  const NW = opts.width ?? W
  const NH = opts.height ?? H
  const fps = src.fps
  const teaserEnd = opts.teaserSeconds ? teaserCutFrame(src, opts.teaserSeconds) : null

  const idMap = new Map<string, string>()
  const groupMap = new Map<string, string>()
  const trackMap = new Map<string, string>()
  const tracks = src.tracks.map((t) => {
    const id = crypto.randomUUID()
    trackMap.set(t.id, id)
    return { ...t, id, items: [] as TimelineItem[] }
  })

  // Footage scale between canvases (cover-fit keeps the frame filled).
  const coverScale = Math.max(NW / W, NH / H)
  const textScale = Math.min(NW, NH) / Math.min(W, H)

  const items: TimelineItem[] = []
  const scaleByItem = new Map<string, { kind: 'media' | 'graphic'; sx: number; sy: number; s: number }>()
  for (const item of src.items) {
    if (opts.unbranded && (isBrandItem(item) || opts.dropItemIds?.has(item.id))) continue
    // Branded teasers keep their closing cards (agent card, logo, call to
    // action), moved so they finish with the teaser.
    let shiftTo: number | null = null
    if (teaserEnd !== null && item.from + item.durationInFrames > teaserEnd) {
      const overlay = (item as TimelineItem & SpLike).sp?.overlay ?? ''
      if (!opts.unbranded && END_CARDS.has(overlay) && item.from >= teaserEnd * 0.5) {
        shiftTo = Math.max(0, teaserEnd - item.durationInFrames)
      } else if (item.from >= teaserEnd) continue
    }
    const id = crypto.randomUUID()
    idMap.set(item.id, id)
    const copy = structuredClone(item) as TimelineItem & SpLike
    copy.id = id
    copy.trackId = trackMap.get(item.trackId) ?? item.trackId
    copy.originId = id
    if (shiftTo !== null) copy.from = shiftTo
    if (copy.linkedGroupId) {
      const group = groupMap.get(copy.linkedGroupId) ?? crypto.randomUUID()
      groupMap.set(copy.linkedGroupId, group)
      copy.linkedGroupId = group
    }

    if (teaserEnd !== null && copy.from + copy.durationInFrames > teaserEnd) {
      const keep = teaserEnd - copy.from
      if (copy.type === 'video' || copy.type === 'audio') {
        const v = copy as TimelineItem & { sourceStart?: number; sourceEnd?: number; speed?: number; sourceFps?: number }
        const srcFps = v.sourceFps ?? fps
        v.sourceEnd = (v.sourceStart ?? 0) + Math.round((keep * (v.speed ?? 1) * srcFps) / fps)
      }
      copy.durationInFrames = Math.max(1, keep)
      if (copy.type === 'audio') (copy as TimelineItem & { audioFadeOut?: number }).audioFadeOut = Math.min(2, keep / fps / 3)
      if (copy.type === 'video' || copy.type === 'image') (copy as TimelineItem & { fadeOut?: number }).fadeOut = 0.6
    }

    if (NW !== W || NH !== H) {
      const t = { ...(copy.transform ?? {}) }
      if (isFullFrameMedia(item, W, H)) {
        // Keep the shot's zoom relative to "fills the frame" (stabilization crop,
        // push-ins) and fill the new canvas around the same centre.
        const src = opts.sourceSize?.(item) ?? { width: t.width ?? W, height: t.height ?? H }
        const fitOld = Math.min(W / src.width, H / src.height)
        const boxW = t.width ?? src.width * fitOld
        const boxH = t.height ?? src.height * fitOld
        const coverOld = Math.max(W / src.width, H / src.height)
        const coverNew = Math.max(NW / src.width, NH / src.height)
        const zoom = Math.max(1, boxW / (src.width * coverOld))
        const s = (coverNew * zoom * src.width) / boxW
        t.width = boxW * s
        t.height = boxH * s
        t.x = (t.x ?? 0) * s
        t.y = (t.y ?? 0) * s
        scaleByItem.set(id, { kind: 'media', sx: s, sy: s, s })
      } else if (copy.type === 'shape' && (copy as { shapeType?: string }).shapeType === 'path' && (t.width ?? 0) >= W * 0.95) {
        // Full-canvas paths (boundaries) follow the footage: same cover mapping.
        t.width = NW
        t.height = NH
        t.x = 0
        t.y = 0
        scaleByItem.set(id, { kind: 'media', sx: coverScale, sy: coverScale, s: coverScale })
        const verts = (copy as { pathVertices?: Array<{ position: [number, number] }> }).pathVertices
        if (verts) {
          for (const v of verts) {
            v.position = [
              ((v.position[0] - 0.5) * W * coverScale) / NW + 0.5,
              ((v.position[1] - 0.5) * H * coverScale) / NH + 0.5,
            ]
          }
        }
      } else {
        // Graphics: keep relative position, scale type with the smaller side, stay on canvas.
        const sx = NW / W
        const sy = NH / H
        const width = Math.min(NW * 0.92, (t.width ?? W * 0.5) * Math.max(sx, textScale))
        const height = (t.height ?? H * 0.1) * textScale
        t.x = Math.max(-NW / 2 + width / 2, Math.min(NW / 2 - width / 2, (t.x ?? 0) * sx))
        t.y = Math.max(-NH / 2 + height / 2, Math.min(NH / 2 - height / 2, (t.y ?? 0) * sy))
        t.width = width
        t.height = height
        const fs = (copy as { fontSize?: number }).fontSize
        if (fs) (copy as { fontSize?: number }).fontSize = Math.round(fs * textScale)
        scaleByItem.set(id, { kind: 'graphic', sx, sy, s: textScale })
      }
      copy.transform = t
    }
    items.push(copy)
  }

  const transitions = src.transitions
    .filter((tr) => idMap.has(tr.leftClipId) && idMap.has(tr.rightClipId))
    .map((tr) => ({ ...tr, id: crypto.randomUUID(), leftClipId: idMap.get(tr.leftClipId)!, rightClipId: idMap.get(tr.rightClipId)!, trackId: trackMap.get(tr.trackId) ?? tr.trackId }))

  const keyframes: ItemKeyframes[] = []
  for (const kf of src.keyframes) {
    const newId = idMap.get(kf.itemId)
    if (!newId) continue
    const copy = structuredClone(kf) as ItemKeyframes
    copy.itemId = newId
    const scale = scaleByItem.get(newId)
    if (scale) {
      for (const prop of copy.properties) {
        const p = prop.property as string
        const pathMatch = /^pathVertex:\d+:position([XY])$/.exec(p)
        for (const key of prop.keyframes) {
          if (p === 'x') key.value *= scale.kind === 'media' ? scale.s : scale.sx
          else if (p === 'y') key.value *= scale.kind === 'media' ? scale.s : scale.sy
          else if (p === 'width' || p === 'height') key.value *= scale.s
          else if (pathMatch) key.value = pathMatch[1] === 'X' ? ((key.value - 0.5) * W * scale.s) / NW + 0.5 : ((key.value - 0.5) * H * scale.s) / NH + 0.5
        }
      }
    }
    keyframes.push(copy)
  }
  return { tracks, items, transitions, keyframes, width: NW, height: NH, fps }
}

/* ─────────────────────── Branding review ─────────────────────── */

export interface BrandingFinding {
  itemId: string
  label: string
  reason: string
  /** Tagged as branding: removed automatically in unbranded versions. */
  tagged: boolean
}

function digits(value: string): string {
  return value.replace(/\D+/g, '')
}

/**
 * Find layers that are, or may be, branding. Tagged layers (agent card, logo,
 * watermark, call to action) are removed automatically; the rest are flagged so
 * the user decides. Branding burned into the footage itself cannot be detected.
 */
export function reviewBranding(
  items: TimelineItem[],
  brand: { businessName?: string | null; website?: string | null; phone?: string | null; email?: string | null; agentName?: string | null },
  mediaName: (mediaId: string) => string | undefined,
): BrandingFinding[] {
  const needles: Array<{ test: (text: string) => boolean; reason: string }> = []
  const plain = (v?: string | null) => (v ?? '').trim().toLowerCase()
  const name = plain(brand.businessName)
  if (name.length >= 3) needles.push({ test: (t) => t.toLowerCase().includes(name), reason: 'Mentions your business name' })
  const agent = plain(brand.agentName)
  if (agent.length >= 3) needles.push({ test: (t) => t.toLowerCase().includes(agent), reason: 'Mentions the agent' })
  const site = plain(brand.website).replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/.*$/, '')
  if (site.length >= 4) needles.push({ test: (t) => t.toLowerCase().includes(site), reason: 'Shows a website' })
  const email = plain(brand.email)
  if (email.includes('@')) needles.push({ test: (t) => t.toLowerCase().includes(email), reason: 'Shows an email address' })
  const phone = digits(brand.phone ?? '')
  if (phone.length >= 7) needles.push({ test: (t) => digits(t).includes(phone.slice(-7)), reason: 'Shows a phone number' })
  // Generic contact details even when they're not this business's.
  needles.push({ test: (t) => /\b\d{3}[\s.-]\d{3}[\s.-]\d{4}\b/.test(t), reason: 'Looks like a phone number' })
  needles.push({ test: (t) => /[\w.+-]+@[\w-]+\.[\w.]+/.test(t), reason: 'Looks like an email address' })
  needles.push({ test: (t) => /\b(www\.|https?:\/\/)\S+|\b[\w-]+\.(com|net|org|realty|homes|io|co)\b/i.test(t), reason: 'Looks like a web address' })
  needles.push({ test: (t) => /\b(realty|realtors?|brokerage|keller williams|re\/max|coldwell|century 21|compass|exp realty|sotheby)/i.test(t), reason: 'Mentions a brokerage' })

  const findings: BrandingFinding[] = []
  for (const item of items) {
    if (isBrandItem(item)) {
      const sp = (item as TimelineItem & SpLike).sp
      findings.push({ itemId: item.id, label: item.label || item.type, reason: sp?.overlay ? `${sp.overlay.replace(/-/g, ' ')} layer` : 'Brand layer', tagged: true })
      continue
    }
    if (item.type === 'text') {
      const text = [(item as { text?: string }).text ?? '', ...(((item as { textSpans?: Array<{ text?: string }> }).textSpans ?? []).map((s) => s.text ?? ''))].join(' ')
      const hit = needles.find((n) => n.test(text))
      if (hit) findings.push({ itemId: item.id, label: text.slice(0, 60) || item.label, reason: hit.reason, tagged: false })
    } else if (item.type === 'image' && item.mediaId) {
      const file = mediaName(item.mediaId) ?? item.label ?? ''
      if (/logo|brand|watermark|headshot|agent/i.test(file)) findings.push({ itemId: item.id, label: file, reason: 'Image named like a logo or headshot', tagged: false })
    }
  }
  return findings
}

/* ─────────────────────── Export presets ─────────────────────── */

export type ExportPresetId = 'recommended' | 'high' | 'maximum' | 'social' | 'web' | 'mls'

export const EXPORT_PRESETS: Array<{ id: ExportPresetId; label: string; description: string; maxShortSide: number | null; quality: 'medium' | 'high' | 'ultra'; bitsPerPixel: number | null }> = [
  { id: 'recommended', label: 'Recommended', description: 'H.264 MP4 at the project size. Plays everywhere.', maxShortSide: null, quality: 'high', bitsPerPixel: null },
  { id: 'high', label: 'High quality', description: 'Higher bitrate for archiving and big screens.', maxShortSide: null, quality: 'ultra', bitsPerPixel: null },
  { id: 'maximum', label: 'Maximum', description: 'Very high bitrate master. Large files.', maxShortSide: null, quality: 'ultra', bitsPerPixel: 0.35 },
  { id: 'social', label: 'Social media', description: '1080p, sized for Instagram, Facebook and TikTok uploads.', maxShortSide: 1080, quality: 'high', bitsPerPixel: null },
  { id: 'web', label: 'Website', description: '1080p at a lighter bitrate for fast page loads.', maxShortSide: 1080, quality: 'medium', bitsPerPixel: null },
  { id: 'mls', label: 'MLS (unbranded)', description: '1080p with branding removed, for MLS virtual tour fields.', maxShortSide: 1080, quality: 'high', bitsPerPixel: null },
]

function even(n: number): number {
  return Math.max(2, Math.round(n / 2) * 2)
}

/** Export settings for a preset at a given canvas size. */
export function presetSettings(id: ExportPresetId, width: number, height: number, fps: number) {
  const preset = EXPORT_PRESETS.find((p) => p.id === id) ?? EXPORT_PRESETS[0]!
  const short = Math.min(width, height)
  const scale = preset.maxShortSide && short > preset.maxShortSide ? preset.maxShortSide / short : 1
  const resolution = { width: even(width * scale), height: even(height * scale) }
  const bitrate = preset.bitsPerPixel ? Math.round(resolution.width * resolution.height * fps * preset.bitsPerPixel) : undefined
  return {
    mode: 'video' as const,
    codec: 'h264' as const,
    quality: preset.quality,
    resolution,
    videoContainer: 'mp4' as const,
    rateControl: bitrate ? ('variable' as const) : ('auto' as const),
    ...(bitrate ? { videoBitrate: Math.min(bitrate, 150_000_000) } : {}),
    smartCopy: false,
    subtitleMode: 'burn' as const,
    renderWholeProject: true,
  }
}

/* ─────────────────────── Version catalogue ─────────────────────── */

export type VersionKind = 'original' | 'vertical' | 'square' | 'portrait' | 'teaser15' | 'teaser30'

export const VERSION_KINDS: Array<{ id: VersionKind; label: string; description: string }> = [
  { id: 'original', label: 'Original size', description: 'The edit as it is, at the project size.' },
  { id: 'vertical', label: 'Vertical 9:16', description: 'Reels, TikTok, Shorts and Stories.' },
  { id: 'square', label: 'Square 1:1', description: 'Feed posts.' },
  { id: 'portrait', label: 'Portrait 4:5', description: 'Instagram and Facebook feed.' },
  { id: 'teaser15', label: '15 second teaser', description: 'Opens the edit and ends on a clean cut with the music faded.' },
  { id: 'teaser30', label: '30 second teaser', description: 'Opens the edit and ends on a clean cut with the music faded.' },
]

/** Canvas size for an aspect version, keeping the project's short side. */
export function aspectCanvas(kind: VersionKind, width: number, height: number): { width: number; height: number } | null {
  const short = Math.min(width, height)
  if (kind === 'vertical') return { width: even(short), height: even((short * 16) / 9) }
  if (kind === 'square') return { width: even(short), height: even(short) }
  if (kind === 'portrait') return { width: even(short), height: even((short * 5) / 4) }
  return null
}

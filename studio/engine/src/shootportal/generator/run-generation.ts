/**
 * Orchestrates Quick Edit / template generation: analyze footage (cached per media),
 * import + beat-analyze music, compose a plan, and build the editable timeline.
 */

import type { MediaMetadata } from '@/types/storage'
import { mediaLibraryService } from '@/features/media-library/services/media-library-service'
import { encodeLutData } from '@/infrastructure/gpu-effects/lut/cube-lut'
import type { FootageRole, OverlayKind, TemplateDefinition } from '@sp-catalog/types'
import type { EditingStyle } from '@sp-catalog/styles'
import { getMusicTrack } from '@sp-catalog/music'
import { analyzeMediaFile } from '../analysis/sample-footage'
import type { ClipAnalysis } from '../analysis/clip-analysis'
import { beatsForMedia } from '../audio/beat-sync'
import { importBrandAsset, importMusicTrack } from '../library-import'
import { buildDlogLut, HLG_RESTORE_WHEELS, PROFILE_LUT_SIZE, type SourceProfileId } from '../color/source-profiles'
import { getImportedLut } from '../color/lut-library'
import { compose, type ComposeClip, type EditPlan } from './compose'
import { composeCustom, type ResolvedGraphic } from './compose-custom'
import type { CustomTemplateDefinition } from '@sp-catalog/custom-template'
import { buildTimelineFromPlan } from './build-timeline'

const analysisCache = new Map<string, ClipAnalysis>()

export async function analyzeClips(
  media: MediaMetadata[],
  onProgress: (done: number, total: number, name: string) => void,
  signal?: AbortSignal,
): Promise<Map<string, { analysis: ClipAnalysis | null; error: string | null }>> {
  const results = new Map<string, { analysis: ClipAnalysis | null; error: string | null }>()
  const visual = media.filter((m) => m.mimeType.startsWith('video/') || m.mimeType.startsWith('image/'))
  for (let i = 0; i < visual.length; i += 1) {
    const m = visual[i]!
    onProgress(i, visual.length, m.fileName)
    if (signal?.aborted) break
    const cached = analysisCache.get(m.id)
    if (cached) {
      results.set(m.id, { analysis: cached, error: null })
      continue
    }
    try {
      const blob = await mediaLibraryService.getMediaFile(m)
      if (!blob) throw new Error('File not available on this computer')
      const analysis = await analyzeMediaFile(blob, m, signal)
      analysisCache.set(m.id, analysis)
      results.set(m.id, { analysis, error: null })
    } catch (error) {
      results.set(m.id, { analysis: null, error: error instanceof Error ? error.message : 'Could not analyze' })
    }
  }
  onProgress(visual.length, visual.length, '')
  return results
}

export interface GenerationOptions {
  projectId: string
  template: TemplateDefinition
  style: EditingStyle | null
  width: number
  height: number
  fps: number
  targetSeconds: number | null
  seed: number
  clips: Array<{ media: MediaMetadata; analysis: ClipAnalysis; role?: FootageRole; excluded?: boolean; pinned?: boolean; order: number }>
  musicTrackId: string | null
  ownMusicMediaId: string | null
  text: Partial<Record<OverlayKind, string>>
  includeBranding: boolean
  brand: { primaryColor: string; accentColor: string | null; logoUrl: string | null; headshotUrl: string | null }
  sourceProfile: SourceProfileId
  dlogLimitedRange: boolean
  /** Still photos: hold each for N seconds, or cut them as a fast montage on the beat. */
  stills?: { mode: 'hold' | 'montage'; seconds: number }
  /** Saved business template: fixed shot slots + graphics (replaces automatic composition). */
  custom?: { definition: CustomTemplateDefinition; graphics: ResolvedGraphic[] } | null
}

export interface GenerationResult {
  plan: EditPlan
  warnings: string[]
}

export async function generateVideo(options: GenerationOptions, onStep: (step: string) => void): Promise<GenerationResult> {
  const media: Record<string, MediaMetadata> = {}
  for (const c of options.clips) media[c.media.id] = c.media
  const warnings: string[] = []

  // Music
  let music: { mediaId: string; startSeconds: number; volumeDb: number } | null = null
  let beats = null
  const track = getMusicTrack(options.musicTrackId)
  if (track || options.ownMusicMediaId) {
    onStep('Preparing music…')
    let musicMedia: MediaMetadata | null = null
    if (options.ownMusicMediaId) {
      musicMedia = (await mediaLibraryService.getMedia(options.ownMusicMediaId)) ?? null
    } else if (track) {
      musicMedia = await importMusicTrack({ id: track.id, url: track.url, fileName: `${track.title}.mp3`, fileSize: track.fileBytes }, options.projectId)
    }
    if (musicMedia) {
      media[musicMedia.id] = musicMedia
      onStep('Finding the beat…')
      try {
        const analysis = await beatsForMedia(musicMedia.id)
        if (analysis.confidence >= 0.25) beats = analysis
        else warnings.push('The music has no steady beat, so cuts follow the template pacing instead.')
        // Start on the first downbeat so the edit opens on the music's pulse.
        const start = analysis.confidence >= 0.25 ? (analysis.downbeats[0] ?? 0) : 0
        music = { mediaId: musicMedia.id, startSeconds: start < 4 ? start : 0, volumeDb: options.custom?.definition.musicVolumeDb ?? -4 }
        if (beats && music.startSeconds > 0) {
          const shift = music.startSeconds
          beats = { ...beats, beats: beats.beats.map((b) => b - shift).filter((b) => b >= 0), downbeats: beats.downbeats.map((b) => b - shift).filter((b) => b >= 0) }
        }
      } catch {
        music = { mediaId: musicMedia.id, startSeconds: 0, volumeDb: options.custom?.definition.musicVolumeDb ?? -4 }
        warnings.push('The music could not be analyzed; cuts follow the template pacing.')
      }
    }
  }

  // Brand images
  let logoMediaId: string | null = null
  let headshotMediaId: string | null = null
  if (options.includeBranding && options.template.branding !== 'none') {
    onStep('Adding your branding…')
    try {
      if (options.brand.logoUrl) {
        const logo = await importBrandAsset({ url: options.brand.logoUrl, fileName: 'logo.png' }, options.projectId)
        media[logo.id] = logo
        logoMediaId = logo.id
      }
      if (options.brand.headshotUrl) {
        const head = await importBrandAsset({ url: options.brand.headshotUrl, fileName: 'headshot.jpg' }, options.projectId)
        media[head.id] = head
        headshotMediaId = head.id
      }
    } catch {
      warnings.push('Your logo could not be loaded; text branding was used instead.')
    }
  }

  onStep('Choosing the best moments…')
  const composeClips: ComposeClip[] = options.clips.map((c) => ({
    info: {
      id: c.media.id,
      fileName: c.media.fileName,
      duration: c.media.duration,
      fps: c.media.fps || 30,
      width: c.media.width,
      height: c.media.height,
      isImage: c.media.mimeType.startsWith('image/'),
    },
    analysis: c.analysis,
    role: c.role,
    excluded: c.excluded,
    pinned: c.pinned,
    order: c.order,
  }))
  const plan = options.custom
    ? composeCustom(options.custom.definition, composeClips, options.seed)
    : compose({
    template: options.template,
    style: options.style,
    clips: composeClips,
    targetSeconds: options.targetSeconds,
    fps: options.fps,
    beats,
    seed: options.seed,
    text: { ...options.text, ...(options.includeBranding && logoMediaId ? { watermark: '' } : {}) },
    includeBranding: options.includeBranding,
    stills: options.stills,
  })
  warnings.push(...plan.warnings)
  if (plan.shots.length === 0) throw new Error(plan.warnings[0] ?? 'No usable footage.')

  // Source color profile
  let profileEffect: { gpuEffectType: string; params: Record<string, number | string | boolean> } | null = null
  if (options.sourceProfile === 'dji-dlog') {
    profileEffect = {
      gpuEffectType: 'gpu-lut',
      params: {
        intensity: 1,
        lutName: 'DJI D-Log → Rec.709 (Studio)',
        lutSize: String(PROFILE_LUT_SIZE),
        lutData: encodeLutData(buildDlogLut(PROFILE_LUT_SIZE, { limitedRange: options.dlogLimitedRange })),
      },
    }
  } else if (options.sourceProfile === 'dji-dlog-m') {
    const lut = await getImportedLut('dji-dlog-m')
    if (lut) profileEffect = { gpuEffectType: 'gpu-lut', params: { intensity: 1, lutName: lut.name, lutSize: String(lut.size), lutData: lut.data } }
    else warnings.push('Import DJI’s D-Log M LUT once (Color tools) to convert D-Log M footage.')
  } else if (options.sourceProfile === 'dji-hlg') {
    profileEffect = { gpuEffectType: 'gpu-color-wheels', params: { ...HLG_RESTORE_WHEELS } }
  }

  onStep('Building your timeline…')
  await buildTimelineFromPlan(plan, {
    projectId: options.projectId,
    width: options.width,
    height: options.height,
    fps: options.fps,
    template: options.template,
    grade: options.style?.grade ?? options.template.grade,
    media,
    music,
    brand: { primaryColor: options.brand.primaryColor, accentColor: options.brand.accentColor, logoMediaId, headshotMediaId },
    profileEffect,
    profileId: options.sourceProfile,
    profileClipIds: new Set(options.clips.filter((c) => c.media.mimeType.startsWith('video/')).map((c) => c.media.id)),
    customGraphics: options.custom?.graphics,
  })
  return { plan, warnings }
}

/**
 * Adds output versions to the open project as sequence tabs, built from the
 * Main timeline (never modified), and queues their renders.
 */

import type { TimelineItem } from '@/types/timeline'
import { useCompositionsStore, type SubComposition } from '@/features/timeline/stores/compositions-store'
import { useSequencesStore } from '@/features/timeline/stores/sequences-store'
import { useTimelineSettingsStore } from '@/features/timeline/stores/timeline-settings-store'
import { execute } from '@/features/timeline/stores/actions/shared'
import { getExportableSequence, type ExportableSequence } from '@/features/timeline/stores/actions/export-snapshot'
import { useMediaLibraryStore } from '@/features/media-library/stores/media-library-store'
import { buildRenderJob } from '@/features/export/utils/build-render-job'
import { useRenderQueueStore, type RenderJob } from '@/features/export/stores/render-queue-store'
import type { ExtendedExportSettings } from '@/types/export'
import {
  aspectCanvas,
  buildVersion,
  presetSettings,
  timelineEndFrame,
  VERSION_KINDS,
  type ExportPresetId,
  type VersionKind,
} from './versions'

export interface PlannedOutput {
  kind: VersionKind
  unbranded: boolean
  name: string
}

export function planOutputs(kinds: VersionKind[], branding: 'branded' | 'unbranded' | 'both'): PlannedOutput[] {
  const variants = branding === 'both' ? [false, true] : [branding === 'unbranded']
  const out: PlannedOutput[] = []
  for (const kind of kinds) {
    const label = VERSION_KINDS.find((k) => k.id === kind)?.label ?? kind
    for (const unbranded of variants) {
      const base = kind === 'original' ? 'Original' : label
      out.push({ kind, unbranded, name: unbranded ? `${base} · Unbranded` : base })
    }
  }
  return out
}

function sourceSize(item: TimelineItem): { width: number; height: number } | undefined {
  const own = item as TimelineItem & { sourceWidth?: number; sourceHeight?: number }
  if (own.sourceWidth && own.sourceHeight) return { width: own.sourceWidth, height: own.sourceHeight }
  const media = item.mediaId ? useMediaLibraryStore.getState().mediaById[item.mediaId] : undefined
  return media?.width && media?.height ? { width: media.width, height: media.height } : undefined
}

function uniqueName(name: string): string {
  const taken = new Set(useCompositionsStore.getState().compositions.map((c) => c.name))
  if (!taken.has(name)) return name
  for (let n = 2; ; n++) if (!taken.has(`${name} (${n})`)) return `${name} (${n})`
}

/** Create one version tab. Returns null for the plain original (Main is used as is). */
export function createVersionSequence(main: ExportableSequence, output: PlannedOutput, dropItemIds: ReadonlySet<string>): string | null {
  const canvas = aspectCanvas(output.kind, main.width, main.height)
  const teaserSeconds = output.kind === 'teaser15' ? 15 : output.kind === 'teaser30' ? 30 : undefined
  if (!canvas && !teaserSeconds && !output.unbranded) return null
  const version = buildVersion(
    { tracks: main.tracks, items: main.items, transitions: main.transitions, keyframes: main.keyframes, width: main.width, height: main.height, fps: main.fps },
    { name: output.name, width: canvas?.width, height: canvas?.height, unbranded: output.unbranded, dropItemIds, teaserSeconds, sourceSize },
  )
  const id = crypto.randomUUID()
  const sequence: SubComposition = {
    id,
    name: uniqueName(output.name),
    editorKind: 'sequence',
    items: version.items,
    tracks: version.tracks,
    transitions: version.transitions,
    keyframes: version.keyframes,
    fps: version.fps,
    width: version.width,
    height: version.height,
    durationInFrames: timelineEndFrame(version.items),
    ...(main.backgroundColor ? { backgroundColor: main.backgroundColor } : {}),
    ...(main.busAudioEq ? { busAudioEq: main.busAudioEq } : {}),
  }
  execute(
    'CREATE_SEQUENCE',
    () => {
      useCompositionsStore.getState().addComposition(sequence)
      useSequencesStore.getState().addTopLevelSequence(id)
    },
    { sequenceId: id },
  )
  useTimelineSettingsStore.getState().markDirty()
  return id
}

export interface CreatedOutput {
  output: PlannedOutput
  /** null = Main timeline. */
  sequenceId: string | null
}

export function createOutputs(outputs: PlannedOutput[], dropItemIds: ReadonlySet<string>): CreatedOutput[] {
  const main = getExportableSequence(null)
  return outputs.map((output) => ({ output, sequenceId: createVersionSequence(main, output, dropItemIds) }))
}

/** Queue one render per output. The queue renders one job at a time. */
export async function queueOutputs(created: CreatedOutput[], preset: ExportPresetId): Promise<RenderJob[]> {
  const jobs: RenderJob[] = []
  for (const { output, sequenceId } of created) {
    const sequence = getExportableSequence(sequenceId)
    const settings = presetSettings(preset, sequence.width, sequence.height, sequence.fps) as ExtendedExportSettings
    jobs.push(await buildRenderJob({ settings, sequence, name: output.name, inPoint: null, outPoint: null }))
  }
  useRenderQueueStore.getState().enqueueJobs(jobs)
  return jobs
}

/**
 * Dev-harness-only hooks (enabled by config.debug, which only /dev/studio-harness sets):
 * lets automated browser checks drive Studio tools and read timeline state.
 */
import { useItemsStore } from '@/features/timeline/stores/items-store'
import { useKeyframesStore } from '@/features/timeline/stores/keyframes-store'
import { useSelectionStore } from '@/shared/state/selection'
import { usePlaybackStore } from '@/shared/state/playback'
import { analyzeStabilization, resetStabilization } from './tools/stabilize-tool'
import { drawBoundary, trackGraphic } from './tools/boundary-tool'
import { applySpeedRamp, detectHorizon } from './tools/clip-tools'
import { smartApplyTransition } from '@/features/timeline/stores/actions/smart-transition'
import { useTransitionsStore } from '@/features/timeline/stores/transitions-store'
import { useTimelineCommandStore } from '@/features/timeline/stores/timeline-command-store'
import { trimItemEnd } from '@/features/timeline/stores/actions/edit/trim-actions'

export function installDebugHooks(): void {
  ;(window as unknown as { __spStudioDebug: unknown }).__spStudioDebug = {
    items: () => (useItemsStore.getState().items as Array<{ id: string; type: string; label: string; from: number; durationInFrames: number; speed?: number; sourceStart?: number; sourceEnd?: number; sp?: unknown }>).map((i) => ({ id: i.id, type: i.type, label: i.label, from: i.from, dur: i.durationInFrames, speed: i.speed, sourceStart: i.sourceStart, sourceEnd: i.sourceEnd, sp: i.sp })),
    keyframes: (id: string, property: string) => useKeyframesStore.getState().keyframesByItemId[id]?.properties.find((p) => p.property === property)?.keyframes.map((k) => [k.frame, k.value]) ?? [],
    keyframeCount: (id: string) => (useKeyframesStore.getState().keyframesByItemId[id]?.properties ?? []).reduce((n, p) => n + p.keyframes.length, 0),
    select: (ids: string[]) => useSelectionStore.getState().selectItems?.(ids),
    seek: (frame: number) => usePlaybackStore.getState().setCurrentFrame(frame),
    stabilize: (id: string) => analyzeStabilization(id),
    resetStabilize: (id: string) => resetStabilization(id),
    horizon: (id: string) => detectHorizon(id),
    ramp: (id: string, preset: string) => applySpeedRamp(id, preset as never),
    boundary: (id: string) => drawBoundary(id),
    track: (id: string) => trackGraphic(id, { hideUnreliable: true }),
    transition: (leftClipId: string, rightClipId: string, presentation = 'fade') =>
      smartApplyTransition({ leftClipId, rightClipId, presentation: presentation as never }),
    transitions: () => useTransitionsStore.getState().transitions.map((t) => ({ left: t.leftClipId, right: t.rightClipId, dur: t.durationInFrames, presentation: t.presentation })),
    trimEnd: (id: string, frames: number) => trimItemEnd(id, frames),
    clearTransitions: () => useTransitionsStore.getState()._removeTransitionsForItems(useItemsStore.getState().items.map((i) => i.id)),
    patch: (id: string, updates: Record<string, unknown>) => useItemsStore.getState()._updateItem(id, updates as never),
    undo: () => useTimelineCommandStore.getState().undo(),
    undoDepth: () => useTimelineCommandStore.getState().undoStack.length,
  }
}

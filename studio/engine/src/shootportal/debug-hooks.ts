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
  }
}

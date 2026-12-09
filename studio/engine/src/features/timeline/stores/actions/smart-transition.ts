/**
 * ShootPortal: drop a transition on any cut and have it work, like DaVinci Resolve.
 *
 * - A cut that already has a transition: the new one replaces it.
 * - Enough spare footage ("handles") past the cut: added at full length, or as long as
 *   the handles allow.
 * - Not enough: the clips are trimmed at the cut just enough to make room and the rest
 *   of the track slides left so no gap is left behind (other tracks are untouched).
 * Everything is one undo step.
 */
import { TRANSITION_CONFIGS } from '@/types/transition'
import type { TimelineItem } from '@/types/timeline'
import { calculateTransitionPortions } from '@/shared/timeline/transitions/transition-planner'
import { useItemsStore } from '../items-store'
import { useTransitionsStore } from '../transitions-store'
import { useTimelineSettingsStore } from '../timeline-settings-store'
import { useTimelineCommandStore } from '../timeline-command-store'
import { addTransition, updateTransition } from './transition-actions'
import { trimItemEnd, trimItemStart } from './edit/trim-actions'
import { closeGap } from '../gap-selection-store'
import { getAvailableHandle, getMaxTransitionDurationForHandles } from '../../utils/transition-utils'

/** Shorter than this, a transition is not worth showing: make room instead. */
export const MIN_SMART_TRANSITION_FRAMES = 6

type Direction = Parameters<typeof addTransition>[5]
type Presentation = NonNullable<Parameters<typeof addTransition>[4]>

export interface SmartTransitionRequest {
  leftClipId: string
  rightClipId: string
  presentation: Presentation
  direction?: Direction
  alignment?: number
  durationInFrames?: number
}

function isVisual(item: TimelineItem | undefined): item is TimelineItem {
  return !!item && (item.type === 'video' || item.type === 'image' || item.type === 'composition')
}

/** Whether a transition can go on this cut at all (both clips long enough to give room). */
export function canSmartApplyTransition(leftClip: TimelineItem | undefined, rightClip: TimelineItem | undefined): boolean {
  if (!isVisual(leftClip) || !isVisual(rightClip)) return false
  return Math.min(leftClip.durationInFrames, rightClip.durationInFrames) > MIN_SMART_TRANSITION_FRAMES * 2
}

/** Collapse every undo entry pushed since `startLength` into one. */
function squashHistory(startLength: number, type: string): void {
  const { undoStack } = useTimelineCommandStore.getState()
  if (undoStack.length - startLength <= 1) return
  const first = undoStack[startLength]!
  useTimelineCommandStore.setState({
    undoStack: [...undoStack.slice(0, startLength), { ...first, command: { type } }],
  })
}

export function smartApplyTransition(request: SmartTransitionRequest): boolean {
  const alignment = request.alignment ?? 0.5
  const fps = useTimelineSettingsStore.getState().fps
  const preferred = request.durationInFrames ?? TRANSITION_CONFIGS.crossfade.defaultDuration
  const itemById = () => useItemsStore.getState().itemById
  let left = itemById()[request.leftClipId]
  let right = itemById()[request.rightClipId]
  if (!isVisual(left) || !isVisual(right)) return false

  const existing = useTransitionsStore
    .getState()
    .transitions.find((t) => t.leftClipId === left!.id && t.rightClipId === right!.id)
  if (existing) {
    updateTransition(existing.id, { presentation: request.presentation, direction: request.direction })
    return true
  }

  const available = getMaxTransitionDurationForHandles(left, right, alignment, fps)
  if (available >= Math.min(preferred, MIN_SMART_TRANSITION_FRAMES)) {
    addTransition(left.id, right.id, 'crossfade', Math.min(preferred, available), request.presentation, request.direction, alignment)
    return useTransitionsStore.getState().transitions.some((t) => t.leftClipId === left!.id && t.rightClipId === right!.id)
  }

  if (!canSmartApplyTransition(left, right)) return false
  // Make room: keep each clip at least twice the transition long.
  const duration = Math.max(
    MIN_SMART_TRANSITION_FRAMES,
    Math.min(preferred, Math.floor(Math.min(left.durationInFrames, right.durationInFrames) / 2)),
  )
  const { leftPortion, rightPortion } = calculateTransitionPortions(duration, alignment)
  const tailShort = Math.max(0, rightPortion - getAvailableHandle(left, 'end', fps))
  const headShort = Math.max(0, leftPortion - getAvailableHandle(right, 'start', fps))

  const startLength = useTimelineCommandStore.getState().undoStack.length
  const redoBefore = useTimelineCommandStore.getState().redoStack
  if (tailShort > 0) trimItemEnd(left.id, -tailShort)
  if (headShort > 0) trimItemStart(right.id, headShort)
  left = itemById()[left.id]
  right = itemById()[right.id]
  if (left && right) {
    const leftEnd = left.from + left.durationInFrames
    if (right.from > leftEnd) closeGap({ trackId: right.trackId, start: leftEnd, end: right.from })
    left = itemById()[left.id]
    right = itemById()[right.id]
  }
  const fits = left && right ? getMaxTransitionDurationForHandles(left, right, alignment, fps) : 0
  if (left && right && fits >= 1) {
    addTransition(left.id, right.id, 'crossfade', Math.min(duration, fits), request.presentation, request.direction, alignment)
  }
  const added =
    !!left && !!right && useTransitionsStore.getState().transitions.some((t) => t.leftClipId === left!.id && t.rightClipId === right!.id)
  if (!added) {
    // Roll back the trims.
    while (useTimelineCommandStore.getState().undoStack.length > startLength) useTimelineCommandStore.getState().undo()
    useTimelineCommandStore.setState({ redoStack: redoBefore, canRedo: redoBefore.length > 0 })
    return false
  }
  squashHistory(startLength, 'ADD_TRANSITION')
  return true
}

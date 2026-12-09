import { create } from 'zustand'
import { useSelectionStore } from '@/shared/state/selection'
import { useItemsStore } from './items-store'
import { useTimelineSettingsStore } from './timeline-settings-store'
import { execute, applyTransitionRepairs } from './actions/shared'
import { getLinkedItems } from '../utils/linked-items'

/**
 * A selected gap (empty space between two clips on one track), as in DaVinci Resolve:
 * click the gap to select it, press Delete to close it and slide later clips left.
 * ShootPortal addition.
 */
export interface SelectedGap {
  trackId: string
  start: number
  end: number
}

interface GapSelectionState {
  gap: SelectedGap | null
  setGap: (gap: SelectedGap | null) => void
}

export const useGapSelectionStore = create<GapSelectionState>((set) => ({
  gap: null,
  setGap: (gap) => set({ gap }),
}))

/** The gap containing `frame` on a track, or null (inside a clip, or empty space after the last clip). */
export function findGapAt(
  trackItems: ReadonlyArray<{ from: number; durationInFrames: number }>,
  frame: number,
): { start: number; end: number } | null {
  const sorted = [...trackItems].sort((a, b) => a.from - b.from)
  let start = 0
  for (const item of sorted) {
    if (frame >= item.from && frame < item.from + item.durationInFrames) return null
    if (frame < item.from) return item.from > start ? { start, end: item.from } : null
    start = Math.max(start, item.from + item.durationInFrames)
  }
  return null
}

// Selecting anything else (a clip, transition or marker) drops the gap selection.
useSelectionStore.subscribe((state, prev) => {
  if (!useGapSelectionStore.getState().gap) return
  if (
    (state.selectedItemIds !== prev.selectedItemIds && state.selectedItemIds.length > 0) ||
    (state.selectedTransitionId && state.selectedTransitionId !== prev.selectedTransitionId) ||
    (state.selectedMarkerId && state.selectedMarkerId !== prev.selectedMarkerId)
  ) {
    useGapSelectionStore.getState().setGap(null)
  }
})

/**
 * Close a gap: clips after it on that track (and clips linked to them) slide left by the
 * gap's length. Other tracks are left alone, so a music bed or full-length watermark is
 * never cut. One undo step.
 */
export function closeGap(gap: SelectedGap): void {
  const size = gap.end - gap.start
  if (size <= 0) return
  execute(
    'CLOSE_GAP',
    () => {
      const items = useItemsStore.getState().items
      const ids = new Set<string>()
      for (const item of items) {
        if (item.trackId !== gap.trackId || item.from < gap.end) continue
        ids.add(item.id)
        for (const linked of getLinkedItems(items, item.id)) ids.add(linked.id)
      }
      if (ids.size === 0) return
      const byId = new Map(items.map((i) => [i.id, i]))
      const updates = [...ids].map((id) => ({ id, from: Math.max(0, byId.get(id)!.from - size) }))
      useItemsStore.getState()._moveItems(updates)
      applyTransitionRepairs(updates.map((u) => u.id))
      useTimelineSettingsStore.getState().markDirty()
    },
    { trackId: gap.trackId, frame: gap.start },
  )
}

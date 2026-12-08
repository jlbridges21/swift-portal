import { createContext, useContext, useLayoutEffect, useRef } from 'react'

/**
 * Drag-the-label scrubbing (ShootPortal): a PropertyRow's label drags the value of the
 * number or slider control inside it — right increases, left decreases, Shift for fine steps.
 * The control registers itself here; the row owns the pointer handling.
 */
export interface ScrubTarget {
  value: number | 'mixed'
  min?: number
  max?: number
  step: number
  /** Value change per pixel dragged. */
  perPixel: number
  disabled?: boolean
  onLive?: (value: number) => void
  onCommit: (value: number) => void
  /** Lets the control show the value while the label is dragged. */
  show?: (value: number) => void
}

export type ScrubTargetRef = { current: ScrubTarget }
export type RegisterScrubTarget = (target: ScrubTargetRef, active: boolean) => void

export const PropertyScrubContext = createContext<RegisterScrubTarget | null>(null)

/** Registers the calling control as its row's scrub target (the first control in a row wins). */
export function useScrubTarget(target: ScrubTarget): void {
  const register = useContext(PropertyScrubContext)
  const ref = useRef<ScrubTarget>(target)
  useLayoutEffect(() => {
    ref.current = target
  })
  useLayoutEffect(() => {
    if (!register) return
    register(ref, true)
    return () => register(ref, false)
  }, [register])
}

function decimals(step: number): number {
  const s = String(step)
  const dot = s.indexOf('.')
  return dot === -1 ? 0 : s.length - dot - 1
}

/** The value after dragging `dx` pixels from `start` (pure; exported for tests). */
export function scrubValue(target: Pick<ScrubTarget, 'min' | 'max' | 'step' | 'perPixel'>, start: number, dx: number, fine: boolean): number {
  const raw = start + dx * target.perPixel * (fine ? 0.1 : 1)
  const stepped = target.step > 0 ? Math.round(raw / target.step) * target.step : raw
  let v = parseFloat(stepped.toFixed(Math.max(decimals(target.step), 0)))
  if (target.min !== undefined) v = Math.max(target.min, v)
  if (target.max !== undefined) v = Math.min(target.max, v)
  return v
}

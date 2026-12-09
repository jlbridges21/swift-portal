import { useCallback, useRef, useState } from 'react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/shared/ui/cn'
import { PropertyScrubContext, scrubValue, type ScrubTargetRef } from './property-scrub'

interface PropertyRowProps {
  label: string
  children: React.ReactNode
  tooltip?: string
  className?: string
}

const LIVE_THROTTLE_MS = 16
const DRAG_THRESHOLD_PX = 2

/**
 * Consistent two-column layout for property controls.
 * Label on left, control on right. When the control is a number or slider, dragging the
 * label left/right changes the value (ShootPortal).
 */
export function PropertyRow({ label, children, tooltip, className }: PropertyRowProps) {
  const [target, setTarget] = useState<ScrubTargetRef | null>(null)
  const register = useCallback((ref: ScrubTargetRef, active: boolean) => {
    setTarget((prev) => (active ? (prev ?? ref) : prev === ref ? null : prev))
  }, [])
  const [dragging, setDragging] = useState(false)
  const drag = useRef<{ x: number; start: number; moved: boolean; last: number; lastLive: number } | null>(null)

  const scrubbable = !!target && !target.current.disabled

  const onPointerDown = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (!target || target.current.disabled || e.button !== 0) return
    const t = target.current
    const start = t.value === 'mixed' ? (t.min !== undefined && t.max !== undefined ? (t.min + t.max) / 2 : 0) : t.value
    drag.current = { x: e.clientX, start, moved: false, last: start, lastLive: 0 }
    e.currentTarget.setPointerCapture(e.pointerId)
    e.preventDefault()
  }
  const onPointerMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    const d = drag.current
    if (!d || !target) return
    const dx = e.clientX - d.x
    if (!d.moved && Math.abs(dx) < DRAG_THRESHOLD_PX) return
    if (!d.moved) {
      d.moved = true
      setDragging(true)
    }
    const t = target.current
    const v = scrubValue(t, d.start, dx, e.shiftKey)
    if (v === d.last) return
    d.last = v
    t.show?.(v)
    const now = performance.now()
    if (now - d.lastLive >= LIVE_THROTTLE_MS) {
      d.lastLive = now
      ;(t.onLive ?? t.onCommit)(v)
    }
  }
  const onPointerUp = (e: React.PointerEvent<HTMLSpanElement>) => {
    const d = drag.current
    drag.current = null
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
    setDragging(false)
    if (d?.moved && target) target.current.onCommit(d.last)
  }

  const labelContent = (
    <span
      className={cn(
        'text-xs text-muted-foreground min-w-[56px]',
        scrubbable && 'cursor-ew-resize select-none touch-none hover:text-foreground',
        dragging && 'text-foreground',
      )}
      onPointerDown={scrubbable ? onPointerDown : undefined}
      onPointerMove={scrubbable ? onPointerMove : undefined}
      onPointerUp={scrubbable ? onPointerUp : undefined}
      onPointerCancel={scrubbable ? onPointerUp : undefined}
      title={scrubbable && !tooltip ? 'Drag left or right to change' : undefined}
    >
      {label}
    </span>
  )

  return (
    <PropertyScrubContext.Provider value={register}>
      <div className={cn('flex items-center justify-between gap-2 min-w-0 py-1', className)}>
        {tooltip ? (
          <Tooltip>
            <TooltipTrigger asChild>{labelContent}</TooltipTrigger>
            <TooltipContent side="left" className="max-w-[200px]">
              {tooltip}
            </TooltipContent>
          </Tooltip>
        ) : (
          labelContent
        )}
        <div className="flex-1 min-w-0 flex items-center">{children}</div>
      </div>
    </PropertyScrubContext.Provider>
  )
}

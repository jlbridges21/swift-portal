"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type DragEvent as ReactDragEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Shared horizontal-scroll helpers for the Kanban boards (Projects pipeline + the Classic board).
 *
 * - The board fills the rest of the window, so its horizontal scrollbar is always on screen and
 *   each column scrolls its own cards (`data-column-scroll`).
 * - Floating arrows (click = one column, press and hold = keep going).
 * - Drag the empty board background to pan sideways (mouse only; touch already swipes).
 * - While a card is being dragged, hovering near an edge scrolls the board / the column.
 */

/** Pointer-downs on these never start a background pan. */
const NO_PAN =
  'a, button, input, textarea, select, label, summary, [role="button"], [role="menuitem"], [draggable="true"], [contenteditable=""], [contenteditable="true"], [data-board-no-pan]';

/** Always-visible horizontal scrollbar that is easy to grab (WebKit/Blink). Firefox keeps its default (auto) width. */
export const BOARD_SCROLLBAR_CLASS = cn(
  "[&::-webkit-scrollbar]:h-3.5 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent",
  "[&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:border-[4px] [&::-webkit-scrollbar-thumb]:border-solid [&::-webkit-scrollbar-thumb]:border-transparent [&::-webkit-scrollbar-thumb]:bg-muted/45 [&::-webkit-scrollbar-thumb]:bg-clip-padding",
  "hover:[&::-webkit-scrollbar-track]:bg-muted/10 hover:[&::-webkit-scrollbar-thumb]:border-[2px] hover:[&::-webkit-scrollbar-thumb]:bg-muted/65",
  "[&::-webkit-scrollbar-thumb:active]:bg-muted/80"
);

/** A column's own card list: scrolls vertically inside the column. */
export const COLUMN_SCROLL_CLASS = "min-h-0 flex-1 overflow-y-auto overscroll-y-contain [scrollbar-width:thin]";

/** Before the first measurement (server render), a sensible guess for "rest of the window". */
export const BOARD_FALLBACK_HEIGHT_CLASS = "h-[calc(100dvh-13rem)] min-h-[420px]";

export const SHIFT_WHEEL_TIP = "Tip: Shift + mouse wheel scrolls sideways";

/** Center a stage column inside the board scroller (only scrolls the board, never the page). */
export function scrollStageIntoView(scroller: HTMLElement | null, status: string, behavior: ScrollBehavior = "smooth") {
  if (!scroller) return;
  const column = scroller.querySelector<HTMLElement>(`[data-stage="${CSS.escape(status)}"]`);
  if (!column) return;
  const s = scroller.getBoundingClientRect();
  const c = column.getBoundingClientRect();
  const left = scroller.scrollLeft + (c.left - s.left) - (s.width - c.width) / 2;
  scroller.scrollTo({ left: Math.max(0, left), behavior });
}

function isProjectDrag(e: ReactDragEvent) {
  return Array.from(e.dataTransfer?.types ?? []).some((t) => t.toLowerCase() === "projectid");
}

/** Edge speed in px per frame: faster the closer to the edge. */
function edgeSpeed(depth: number) {
  return Math.round(4 + 18 * Math.min(1, Math.max(0, depth)));
}

export function useBoardScroll({ minHeight = 420, bottomGap = 24 }: { minHeight?: number; bottomGap?: number } = {}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | null>(null);
  const [edges, setEdges] = useState({ left: false, right: false });
  const [panning, setPanning] = useState(false);

  const updateEdges = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const left = el.scrollLeft > 4;
    const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
    setEdges((prev) => (prev.left === left && prev.right === right ? prev : { left, right }));
  }, []);

  // Fill the window: height = viewport minus everything above the board (measured, since the
  // header/toolbar/chips rows wrap differently per width) minus the page's bottom padding.
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const top = el.getBoundingClientRect().top + window.scrollY;
        const next = Math.max(minHeight, Math.floor(window.innerHeight - top - bottomGap));
        setHeight((prev) => (prev === next ? prev : next));
        updateEdges();
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    const parent = el.parentElement;
    if (parent) ro.observe(parent);
    if (parent?.parentElement) ro.observe(parent.parentElement);
    window.addEventListener("resize", measure);
    el.addEventListener("scroll", updateEdges, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("resize", measure);
      el.removeEventListener("scroll", updateEdges);
    };
  }, [minHeight, bottomGap, updateEdges]);

  // ── Arrow buttons: click = one column, press and hold = keep scrolling ──
  const hold = useRef<{ timer: number; frame: number } | null>(null);
  const stopHold = useCallback(() => {
    if (!hold.current) return;
    window.clearTimeout(hold.current.timer);
    cancelAnimationFrame(hold.current.frame);
    hold.current = null;
  }, []);

  const step = useCallback((dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const column = el.querySelector<HTMLElement>("[data-stage]");
    const row = column?.parentElement;
    const gap = row ? parseFloat(getComputedStyle(row).columnGap) || 12 : 12;
    const width = (column?.getBoundingClientRect().width ?? 272) + gap;
    el.scrollBy({ left: dir * width, behavior: "smooth" });
  }, []);

  const startHold = useCallback(
    (dir: -1 | 1) => {
      stopHold();
      step(dir);
      const h = { timer: 0, frame: 0 };
      h.timer = window.setTimeout(() => {
        const tick = () => {
          const el = scrollerRef.current;
          if (!el) return stopHold();
          const atEnd = dir < 0 ? el.scrollLeft <= 0 : el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
          if (atEnd) return stopHold();
          el.scrollLeft += dir * 14;
          h.frame = requestAnimationFrame(tick);
        };
        h.frame = requestAnimationFrame(tick);
      }, 380);
      hold.current = h;
      window.addEventListener("pointerup", stopHold, { once: true });
      window.addEventListener("blur", stopHold, { once: true });
    },
    [step, stopHold]
  );

  // ── Drag the background to pan ──
  const pan = useRef<{ id: number; x: number; left: number } | null>(null);

  const onPointerDown = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = scrollerRef.current;
    const target = e.target as Element | null;
    if (!el || !target || target.closest(NO_PAN)) return;
    // A press on a native scrollbar (the board's or a column's) belongs to that scrollbar.
    if (target instanceof HTMLElement && (e.nativeEvent.offsetX > target.clientWidth || e.nativeEvent.offsetY > target.clientHeight)) return;
    if (el.scrollWidth <= el.clientWidth) return;
    pan.current = { id: e.pointerId, x: e.clientX, left: el.scrollLeft };
    el.setPointerCapture(e.pointerId);
    window.getSelection()?.removeAllRanges();
    e.preventDefault();
    setPanning(true);
  }, []);

  const onPointerMove = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    const p = pan.current;
    const el = scrollerRef.current;
    if (!p || !el || p.id !== e.pointerId) return;
    el.scrollLeft = p.left - (e.clientX - p.x);
  }, []);

  const endPan = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    const p = pan.current;
    if (!p || p.id !== e.pointerId) return;
    pan.current = null;
    const el = scrollerRef.current;
    if (el?.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    setPanning(false);
  }, []);

  // ── Auto-scroll while dragging a card near an edge ──
  const auto = useRef<{ vx: number; vy: number; list: HTMLElement | null; last: number; frame: number }>({
    vx: 0,
    vy: 0,
    list: null,
    last: 0,
    frame: 0,
  });

  const stopAuto = useCallback(() => {
    cancelAnimationFrame(auto.current.frame);
    auto.current.frame = 0;
    auto.current.vx = 0;
    auto.current.vy = 0;
    auto.current.list = null;
  }, []);

  const onDragOver = useCallback(
    (e: ReactDragEvent<HTMLElement>) => {
      const el = scrollerRef.current;
      if (!el || !isProjectDrag(e)) return;
      const r = el.getBoundingClientRect();
      const zone = Math.min(88, r.width / 5);
      let vx = 0;
      if (e.clientX < r.left + zone) vx = -edgeSpeed((r.left + zone - e.clientX) / zone);
      else if (e.clientX > r.right - zone) vx = edgeSpeed((e.clientX - (r.right - zone)) / zone);

      const column = (e.target as Element | null)?.closest?.("[data-stage]");
      const list = column?.querySelector<HTMLElement>("[data-column-scroll]") ?? null;
      let vy = 0;
      if (list && list.scrollHeight > list.clientHeight) {
        const lr = list.getBoundingClientRect();
        const z = Math.min(64, lr.height / 4);
        if (e.clientY < lr.top + z) vy = -edgeSpeed((lr.top + z - e.clientY) / z);
        else if (e.clientY > lr.bottom - z) vy = edgeSpeed((e.clientY - (lr.bottom - z)) / z);
      }

      const a = auto.current;
      a.vx = vx;
      a.vy = vy;
      a.list = list;
      a.last = performance.now();
      if ((vx || vy) && !a.frame) {
        const tick = () => {
          const s = scrollerRef.current;
          // dragover fires continuously while hovering; silence means the drag left or ended.
          if (!s || performance.now() - a.last > 160 || (!a.vx && !a.vy)) return stopAuto();
          if (a.vx) s.scrollLeft += a.vx;
          if (a.vy && a.list) a.list.scrollTop += a.vy;
          a.frame = requestAnimationFrame(tick);
        };
        a.frame = requestAnimationFrame(tick);
      }
    },
    [stopAuto]
  );

  useEffect(() => () => {
    stopHold();
    stopAuto();
  }, [stopHold, stopAuto]);

  return {
    scrollerRef,
    height,
    edges,
    panning,
    /** Spread on the horizontal scroller element (and pass `ref={scrollerRef}`). */
    scrollerProps: {
      style: height ? { height } : undefined,
      onPointerDown,
      onPointerMove,
      onPointerUp: endPan,
      onPointerCancel: endPan,
      onLostPointerCapture: endPan,
    },
    /** Spread on the positioned wrapper around the scroller (also receives drags over the arrows). */
    frameProps: {
      onDragOver,
      onDrop: stopAuto,
      onDragEnd: stopAuto,
    },
    arrowProps: { edges, startHold, stopHold, step },
  };
}

export function BoardScrollArrows({
  edges,
  startHold,
  stopHold,
  step,
}: {
  edges: { left: boolean; right: boolean };
  startHold: (dir: -1 | 1) => void;
  stopHold: () => void;
  step: (dir: -1 | 1) => void;
}) {
  const button = (dir: -1 | 1) => {
    const visible = dir < 0 ? edges.left : edges.right;
    const label = dir < 0 ? "Scroll left" : "Scroll right";
    const Icon = dir < 0 ? ChevronLeft : ChevronRight;
    return (
      <button
        type="button"
        aria-label={label}
        title={`${label}. ${SHIFT_WHEEL_TIP}`}
        aria-hidden={visible ? undefined : true}
        tabIndex={visible ? 0 : -1}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          startHold(dir);
        }}
        onPointerUp={stopHold}
        onPointerLeave={stopHold}
        onPointerCancel={stopHold}
        // Keyboard activation (Enter / Space) arrives as a click with detail 0.
        onClick={(e: ReactMouseEvent) => {
          if (e.detail === 0) step(dir);
        }}
        onContextMenu={(e) => e.preventDefault()}
        className={cn(
          "absolute top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 touch-manipulation select-none items-center justify-center rounded-full border border-border bg-card/95 text-heading shadow-md backdrop-blur-sm transition-opacity duration-150 hover:bg-subtle hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50",
          dir < 0 ? "left-1.5 sm:left-2" : "right-1.5 sm:right-2",
          visible ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <Icon className="h-5 w-5" aria-hidden />
      </button>
    );
  };
  return (
    <>
      {button(-1)}
      {button(1)}
    </>
  );
}

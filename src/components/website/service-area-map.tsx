"use client";

/**
 * Service Areas map — drawn automatically from the business's cities, in the template's style.
 *
 * - Land/coastline: Census cartographic boundary outlines (public/geo), fetched for just the
 *   states in view and cached by the CDN. Water is the map background. No tiles, no API key,
 *   no per-view cost.
 * - Pins: real links to each city page, positioned from Census coordinates. They are rendered on
 *   the server too (positions don't depend on the outlines), so the map never jumps.
 * - Labels show where they fit and hide where they would collide; hovering a pin — or a city in
 *   the directory below — lifts the pin and shows a card that links to the page.
 * - The map is decorative for assistive tech: every city is already a link in the directory, so
 *   the pins are mouse/touch shortcuts (tabIndex −1) and the figure has a text summary.
 */

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import type { SiteAreaSummary, SiteView } from "@/lib/website/view";
import type { WebsiteTemplateId } from "@/lib/website/settings";
import {
  borderTileUrl,
  bordersPath,
  borderTilesInFrame,
  frameFor,
  graticule,
  landPath,
  project,
  scaleBar,
  stateShapeUrl,
  statesInFrame,
  type BorderTile,
  type MapFrame,
  type StateShape,
} from "@/lib/website/area-map";
import { formatCoords } from "@/lib/website/local-geo";
import { cn } from "@/lib/utils";
import { SITE_THEMES, SiteLink } from "@/components/website/site-ui";
import { useAreaHighlight } from "@/components/website/site-local-shared";

// ---------------------------------------------------------------------------
// Template skins
// ---------------------------------------------------------------------------

type Skin = {
  /** Outer frame (border, radius); its background is the water. */
  frame: string;
  water: string;
  land: string;
  coast: string;
  /** Coastline width in px (drawn as a halo under the land fill, so shared borders stay hidden). */
  coastWidth: number;
  border: string;
  borderDash: string;
  grid?: string;
  hatch?: string;
  /** Pin: the dot itself, and its look when lifted (hover / directory focus). */
  pin: string;
  pinOn: string;
  label: string;
  labelStyle?: CSSProperties;
  /** Distance (px) from the pin's centre to its label — clears the dot and its ring. */
  labelGap: number;
  tip: string;
  tipTitleStyle?: CSSProperties;
  tipCta: string;
  /** Corner details. */
  meta: string;
  scaleLine: string;
  compass?: boolean;
  coords?: boolean;
  count?: boolean;
};

const HALO_LIGHT = "0 0 3px #fff, 0 0 3px #fff, 0 0 6px #fff";
const HALO_DARK = "0 0 3px rgba(0,0,0,.9), 0 0 8px rgba(0,0,0,.8)";

const SKINS: Record<WebsiteTemplateId, Skin> = {
  modern: {
    frame: "rounded-[28px] border border-[#E7E8EC] shadow-[0_30px_60px_-40px_rgba(11,13,18,0.35)]",
    water: "#EEF1F5",
    land: "#FFFFFF",
    coast: "#D3D8E1",
    coastWidth: 1.5,
    border: "#C3C8D2",
    borderDash: "4 4",
    pin: "h-3.5 w-3.5 rounded-full bg-[var(--site-accent)] ring-[3px] ring-white shadow-[0_4px_12px_-2px_rgba(11,13,18,0.45)]",
    pinOn: "scale-[1.45] shadow-[0_0_0_8px_color-mix(in_srgb,var(--site-accent)_22%,transparent)]",
    label: "text-[12px] font-semibold text-[#0B0D12]",
    labelGap: 14,
    labelStyle: { textShadow: HALO_LIGHT },
    tip: "rounded-2xl bg-white px-4 py-3 text-[#0B0D12] shadow-[0_18px_40px_-12px_rgba(11,13,18,0.35)] ring-1 ring-black/5",
    tipCta: "text-[12px] font-semibold text-[var(--site-accent)]",
    meta: "text-[11px] font-medium text-[#5B6170]",
    scaleLine: "border-[#5B6170]",
    count: true,
  },
  luxury: {
    frame: "border border-white/10",
    water: "#0B0A09",
    land: "#1A1816",
    coast: "color-mix(in srgb, var(--site-accent) 45%, transparent)",
    coastWidth: 0.8,
    border: "rgba(237,231,222,0.14)",
    borderDash: "1 5",
    pin: "h-2.5 w-2.5 rotate-45 bg-[var(--site-accent)] ring-1 ring-[var(--site-accent)]/40 ring-offset-2 ring-offset-transparent",
    pinOn: "scale-150 shadow-[0_0_18px_var(--site-accent)]",
    label: "text-[10px] uppercase tracking-[0.22em] text-[#EDE7DE]/80",
    labelGap: 13,
    labelStyle: { textShadow: HALO_DARK },
    tip: "border border-[var(--site-accent)]/40 bg-[#0E0D0C]/95 px-4 py-3 text-[#EDE7DE] backdrop-blur",
    tipTitleStyle: { fontFamily: SITE_THEMES.luxury.displayFont, fontSize: "1.25rem" },
    tipCta: "text-[10px] uppercase tracking-[0.24em] text-[var(--site-accent)]",
    meta: "text-[10px] uppercase tracking-[0.24em] text-[#A59F95]",
    scaleLine: "border-[#A59F95]/70",
    coords: true,
  },
  minimal: {
    frame: "border border-[#171717]/10",
    water: "#FFFFFF",
    land: "#F1F1F1",
    coast: "rgba(23,23,23,0.28)",
    coastWidth: 1,
    border: "rgba(23,23,23,0.22)",
    borderDash: "2 4",
    pin: "h-2.5 w-2.5 bg-[#171717] ring-2 ring-white",
    pinOn: "scale-150 bg-[var(--site-accent)]",
    label: "text-[12px] text-[#171717]",
    labelGap: 11,
    labelStyle: { textShadow: HALO_LIGHT },
    tip: "bg-[#171717] px-3.5 py-2.5 text-white",
    tipCta: "text-[11px] font-semibold text-white/75",
    meta: "text-[11px] text-[#171717]/55",
    scaleLine: "border-[#171717]/60",
  },
  cinematic: {
    frame: "border border-white/10",
    water: "#08080A",
    land: "#151518",
    coast: "rgba(255,255,255,0.22)",
    coastWidth: 1,
    border: "rgba(255,255,255,0.12)",
    borderDash: "3 6",
    grid: "rgba(255,255,255,0.045)",
    pin: "h-3 w-3 rounded-full bg-[var(--site-accent)] shadow-[0_0_0_5px_color-mix(in_srgb,var(--site-accent)_18%,transparent),0_0_22px_var(--site-accent)]",
    pinOn: "scale-[1.6] shadow-[0_0_0_9px_color-mix(in_srgb,var(--site-accent)_25%,transparent),0_0_34px_var(--site-accent)]",
    label: "text-[11px] font-semibold uppercase tracking-[0.16em] text-white/75",
    labelGap: 15,
    labelStyle: { textShadow: HALO_DARK },
    tip: "border border-white/15 bg-black/80 px-4 py-3 text-white backdrop-blur-md",
    tipTitleStyle: { textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 700 },
    tipCta: "text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--site-accent)]",
    meta: "text-[10px] font-semibold uppercase tracking-[0.24em] text-white/45 tabular-nums",
    scaleLine: "border-white/45",
    coords: true,
    count: true,
  },
  studio: {
    frame: "rounded-[32px] border-2 border-[#121212]",
    water: "color-mix(in srgb, var(--site-accent) 20%, #F3F0EA)",
    land: "#FFFFFF",
    coast: "#121212",
    coastWidth: 1.6,
    border: "rgba(18,18,18,0.35)",
    borderDash: "5 5",
    pin: "h-4 w-4 rounded-full bg-[#121212] ring-[3px] ring-white",
    pinOn: "scale-[1.35] bg-[var(--site-accent)] ring-[#121212]",
    label: "text-[13px] font-bold tracking-[-0.01em] text-[#121212]",
    labelGap: 17,
    labelStyle: { textShadow: HALO_LIGHT },
    tip: "rounded-2xl border-2 border-[#121212] bg-white px-4 py-3 text-[#121212] shadow-[4px_4px_0_#121212]",
    tipTitleStyle: { fontWeight: 800, letterSpacing: "-0.02em" },
    tipCta: "text-[12px] font-bold",
    meta: "text-[12px] font-bold text-[#121212]",
    scaleLine: "border-[#121212]",
    count: true,
  },
  architectural: {
    frame: "border border-[#2A2622]/20",
    water: "#E6DDCE",
    land: "#F4EFE7",
    coast: "rgba(42,38,34,0.55)",
    coastWidth: 0.9,
    border: "rgba(42,38,34,0.38)",
    borderDash: "7 4 1 4",
    grid: "rgba(42,38,34,0.09)",
    hatch: "rgba(42,38,34,0.07)",
    pin: "h-3 w-3 rounded-full border border-[#2A2622] bg-[#F4EFE7] after:absolute after:inset-[3px] after:rounded-full after:bg-[#2A2622]",
    pinOn: "scale-[1.5] border-[var(--site-accent)] after:bg-[var(--site-accent)]",
    label: "text-[15px] italic text-[#2A2622]",
    labelGap: 13,
    labelStyle: { fontFamily: SITE_THEMES.architectural.displayFont, textShadow: "0 0 3px #F4EFE7, 0 0 3px #F4EFE7, 0 0 6px #F4EFE7" },
    tip: "border border-[#2A2622]/25 bg-[#F4EFE7] px-4 py-3 text-[#2A2622] shadow-[0_14px_30px_-18px_rgba(42,38,34,0.6)]",
    tipTitleStyle: { fontFamily: SITE_THEMES.architectural.displayFont, fontSize: "1.3rem" },
    tipCta: "text-[12px] font-medium tracking-[0.04em]",
    meta: "text-[11px] tracking-[0.08em] text-[#2A2622]/60 tabular-nums",
    scaleLine: "border-[#2A2622]/70",
    compass: true,
    coords: true,
  },
};

// ---------------------------------------------------------------------------
// Outline loading (module cache: one fetch per file per page view)
// ---------------------------------------------------------------------------

const fileCache = new Map<string, Promise<unknown>>();
function load<T>(url: string): Promise<T | null> {
  let p = fileCache.get(url);
  if (!p) {
    p = fetch(url)
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null);
    fileCache.set(url, p);
  }
  return p as Promise<T | null>;
}

function useOutlines(frame: MapFrame | null) {
  const [paths, setPaths] = useState<{ key: string; land: string; borders: string } | null>(null);
  const key = frame ? frame.bounds.join(",") : "";
  useEffect(() => {
    if (!frame) return;
    let live = true;
    void Promise.all([
      Promise.all(statesInFrame(frame).map((a) => load<StateShape>(stateShapeUrl(a)))),
      Promise.all(borderTilesInFrame(frame).map((t) => load<BorderTile>(borderTileUrl(t)))),
    ]).then(([states, tiles]) => {
      if (!live) return;
      setPaths({
        key,
        land: landPath(frame, states.filter((s): s is StateShape => Boolean(s))),
        borders: bordersPath(frame, tiles.filter((t): t is BorderTile => Boolean(t))),
      });
    });
    return () => {
      live = false;
    };
    // frame is derived from `key`'s inputs; re-run only when the bounds change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return paths && paths.key === key ? paths : null;
}

// ---------------------------------------------------------------------------
// Map
// ---------------------------------------------------------------------------

type Pin = { a: SiteAreaSummary; x: number; y: number };

type Located = SiteAreaSummary & { lat: number; lng: number };

/**
 * Two framings of the same map — landscape for wide layouts, taller for phones — switched with a
 * container query, so server and browser render identically and nothing jumps.
 */
export function ServiceAreaMap({
  view,
  visible = () => true,
  className,
  caption,
}: {
  view: SiteView;
  /** Directory search: pins of hidden cities fade out. */
  visible?: (slug: string) => boolean;
  className?: string;
  /** Optional element under the map (Architectural's figure caption). */
  caption?: ReactNode;
}) {
  const areas = view.serviceAreas;
  const located = useMemo(() => (areas?.areas ?? []).filter((a): a is Located => a.lat != null && a.lng != null), [areas]);
  const wide = useMemo(() => frameFor(located, { minAspect: 1.8, maxAspect: 2.4 }), [located]);
  const tall = useMemo(() => frameFor(located, { minAspect: 1.05, maxAspect: 1.5 }), [located]);
  if (!areas?.showMap || !wide || !tall) return null;
  const n = located.length;
  const summary = `Map of ${n} service area${n === 1 ? "" : "s"}: ${located.map((a) => `${a.city}, ${a.stateAbbr}`).join("; ")}.`;
  return (
    <figure className={cn("relative", className)} aria-label={summary}>
      <div className="hidden @2xl:block">
        <MapCanvas view={view} located={located} frame={wide} visible={visible} />
      </div>
      <div className="@2xl:hidden">
        <MapCanvas view={view} located={located} frame={tall} visible={visible} />
      </div>
      {caption}
      <style>{`@keyframes sa-tip{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}`}</style>
    </figure>
  );
}

function MapCanvas({ view, located, frame, visible }: { view: SiteView; located: Located[]; frame: MapFrame; visible: (slug: string) => boolean }) {
  const skin = SKINS[view.template];
  const outlines = useOutlines(frame);
  const active = useAreaHighlight();
  const [hover, setHover] = useState<string | null>(null);
  const lifted = hover ?? active;

  const pins: Pin[] = useMemo(() => {
    return located.map((a) => {
      const [x, y] = project(frame, a.lng, a.lat);
      return { a, x, y };
    });
  }, [frame, located]);

  // Label collision: keep labels in order (first-added cities first) while they fit.
  const boxRef = useRef<HTMLDivElement>(null);
  /** Where each label sits: right or left of its pin, or hidden when neither side fits. */
  const [labelSide, setLabelSide] = useState<Record<string, "l" | "r" | null>>({});
  const showLabels = pins.length <= 60;
  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box || !showLabels) return;
    const measure = () => {
      const outer = box.getBoundingClientRect();
      type Box = { left: number; right: number; top: number; bottom: number };
      const dots = new Map<string, DOMRect>();
      for (const el of box.querySelectorAll<HTMLElement>("[data-pin-dot]")) dots.set(el.dataset.pinDot!, el.getBoundingClientRect());
      const taken: Box[] = [...dots.values()];
      const fits = (b: Box, own: DOMRect) =>
        b.left >= outer.left + 6 &&
        b.right <= outer.right - 6 &&
        b.top >= outer.top + 4 &&
        b.bottom <= outer.bottom - 22 && // keep clear of the scale bar row
        !taken.some((t) => t !== own && !(b.right + 4 < t.left || b.left - 4 > t.right || b.bottom + 1 < t.top || b.top - 1 > t.bottom));
      const next: Record<string, "l" | "r" | null> = {};
      for (const el of box.querySelectorAll<HTMLElement>("[data-pin-label]")) {
        const slug = el.dataset.pinLabel!;
        const dot = dots.get(slug);
        if (!dot) continue;
        const w = el.offsetWidth, h = el.offsetHeight;
        const cx = (dot.left + dot.right) / 2, cy = (dot.top + dot.bottom) / 2;
        const gap = skin.labelGap;
        const right = { left: cx + gap, right: cx + gap + w, top: cy - h / 2, bottom: cy + h / 2 };
        const left = { left: cx - gap - w, right: cx - gap, top: cy - h / 2, bottom: cy + h / 2 };
        const order: ["r" | "l", Box][] = el.dataset.prefer === "l" ? [["l", left], ["r", right]] : [["r", right], ["l", left]];
        const pick = order.find(([, b]) => fits(b, dot));
        next[slug] = pick ? pick[0] : null;
        if (pick) taken.push(pick[1]);
      }
      setLabelSide((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    return () => ro.disconnect();
  }, [pins, showLabels, skin.labelGap]);

  const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(3)}%`;
  const bar = scaleBar(frame);
  const grid = skin.grid ? graticule(frame) : null;
  const n = located.length;

  return (
      <div
        ref={boxRef}
        className={cn("relative isolate w-full overflow-hidden", skin.frame)}
        style={{ aspectRatio: `${frame.w} / ${frame.h}`, background: skin.water }}
        aria-hidden
        onMouseLeave={() => setHover(null)}
      >
        <svg viewBox={`0 0 ${frame.w} ${frame.h}`} className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden>
          {skin.hatch ? (
            <defs>
              <pattern id="sa-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="9" stroke={skin.hatch} strokeWidth="1.2" />
              </pattern>
            </defs>
          ) : null}
          {skin.hatch ? <rect width={frame.w} height={frame.h} fill="url(#sa-hatch)" /> : null}
          <g className={cn("transition-opacity duration-700 motion-reduce:transition-none", outlines ? "opacity-100" : "opacity-0")}>
            {outlines ? (
              <>
                {/* Coastline: a halo under the land; shared state edges are covered by both fills. */}
                <path d={outlines.land} fill="none" stroke={skin.coast} strokeWidth={skin.coastWidth * 2} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                <path d={outlines.land} fill={skin.land} fillRule="evenodd" />
                <path d={outlines.borders} fill="none" stroke={skin.border} strokeWidth="1" strokeDasharray={skin.borderDash} vectorEffect="non-scaling-stroke" />
              </>
            ) : null}
          </g>
          {grid ? (
            <g stroke={skin.grid} strokeWidth="1">
              {grid.x.map((x) => <line key={`gx${x}`} x1={x} y1={0} x2={x} y2={frame.h} vectorEffect="non-scaling-stroke" />)}
              {grid.y.map((y) => <line key={`gy${y}`} x1={0} y1={y} x2={frame.w} y2={y} vectorEffect="non-scaling-stroke" />)}
            </g>
          ) : null}
        </svg>

        {/* Pins */}
        <div className="absolute inset-0" aria-hidden>
          {pins.map(({ a, x, y }) => {
            const on = lifted === a.slug;
            const shown = visible(a.slug);
            const right = x / frame.w < 0.72;
            const below = y / frame.h < 0.3;
            return (
              <div
                key={a.slug}
                className={cn("absolute transition-opacity duration-300", on ? "z-20" : "z-10", shown ? "opacity-100" : "pointer-events-none opacity-15")}
                style={{ left: pct(x, frame.w), top: pct(y, frame.h) }}
                onMouseEnter={() => setHover(a.slug)}
                onMouseLeave={() => setHover((h) => (h === a.slug ? null : h))}
              >
                <SiteLink href={a.href} tabIndex={-1} ariaLabel={`${a.city}, ${a.stateAbbr}`} className="absolute -translate-x-1/2 -translate-y-1/2 p-2.5">
                  <span data-pin-dot={a.slug} className={cn("relative block transition duration-300 ease-out motion-reduce:transition-none", skin.pin, on && skin.pinOn)} />
                </SiteLink>
                {showLabels ? (
                  <span
                    data-pin-label={a.slug}
                    data-prefer={right ? "r" : "l"}
                    className={cn(
                      "pointer-events-none absolute top-0 -translate-y-1/2 whitespace-nowrap transition-opacity",
                      skin.label,
                      (!(a.slug in labelSide) || labelSide[a.slug] === null || on) && "opacity-0"
                    )}
                    style={{ ...skin.labelStyle, ...((labelSide[a.slug] ?? (right ? "r" : "l")) === "r" ? { left: skin.labelGap } : { right: skin.labelGap }) }}
                  >
                    {a.city}
                  </span>
                ) : null}
                {on && shown ? (
                  <SiteLink
                    href={a.href}
                    tabIndex={-1}
                    className={cn(
                      "absolute w-max max-w-[16rem] -translate-x-1/2 animate-[sa-tip_180ms_ease-out] motion-reduce:animate-none",
                      below ? "top-5" : "bottom-5",
                      skin.tip
                    )}
                  >
                    <span className="block leading-tight" style={skin.tipTitleStyle}>
                      {a.city}, {a.stateAbbr}
                    </span>
                    <span className={cn("mt-1.5 inline-flex items-center gap-1.5", skin.tipCta)}>
                      View area <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </span>
                  </SiteLink>
                ) : null}
              </div>
            );
          })}
        </div>

        {/* Corner details */}
        <div className={cn("pointer-events-none absolute inset-x-4 bottom-3 flex items-end gap-2 @3xl:inset-x-5 @3xl:bottom-4", skin.meta)} aria-hidden>
          <span className={cn("block h-1.5 shrink-0 border-x border-b", skin.scaleLine)} style={{ width: `${bar.pct.toFixed(2)}%` }} />
          <span className="leading-none">{bar.miles} mi</span>
        </div>
        {skin.coords ? (
          <p className={cn("pointer-events-none absolute top-3 left-4 hidden @3xl:block @3xl:top-4 @3xl:left-5", skin.meta)} aria-hidden>
            {formatCoords(frame.center)}
          </p>
        ) : null}
        {skin.count ? (
          <p className={cn("pointer-events-none absolute right-4 bottom-3 @3xl:right-5 @3xl:bottom-4", skin.meta)} aria-hidden>
            {n} {n === 1 ? "area" : "areas"}
          </p>
        ) : null}
        {skin.compass ? (
          <svg className="pointer-events-none absolute top-4 right-5 h-9 w-6 text-[#2A2622]/70" viewBox="0 0 24 36" aria-hidden>
            <path d="M12 2 L18 22 L12 18 L6 22 Z" fill="currentColor" />
            <text x="12" y="34" textAnchor="middle" fontSize="9" fill="currentColor" style={{ fontFamily: SITE_THEMES.architectural.displayFont }}>
              N
            </text>
          </svg>
        ) : null}
      </div>
  );
}

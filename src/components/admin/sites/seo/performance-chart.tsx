"use client";

import { useEffect, useRef, useState } from "react";
import type { Metrics } from "@/lib/google-seo/metrics";
import { fmtInt, fmtPct, fmtPos } from "@/lib/google-seo/metrics";
import { cn } from "@/lib/utils";

export type ChartMetric = "clicks" | "impressions" | "ctr" | "position";

export const METRIC_META: Record<ChartMetric, { label: string; color: string; format: (n: number | null) => string }> = {
  clicks: { label: "Clicks", color: "#2563eb", format: fmtInt },
  impressions: { label: "Impressions", color: "#7c3aed", format: fmtInt },
  ctr: { label: "Click rate", color: "#059669", format: (n) => fmtPct(n) },
  position: { label: "Average search position", color: "#ea580c", format: fmtPos },
};

type Point = Metrics & { date: string; endDate: string };

function niceMax(max: number): number {
  if (!(max > 0)) return 1;
  const pow = 10 ** Math.floor(Math.log10(max));
  const n = max / pow;
  const nice = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return nice * pow;
}

function dayLabel(d: string, withYear = false): string {
  return new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", ...(withYear ? { year: "numeric" } : {}), timeZone: "UTC" });
}

/**
 * One metric at a time on its own scale (no misleading shared axes). Position is drawn with the
 * axis inverted — a lower number is a more prominent result. Days with no impressions have no
 * CTR/position, so those lines show gaps rather than zeros.
 */
export function PerformanceChart({ points, metric, bucket }: { points: Point[]; metric: ChartMetric; bucket: "day" | "week" }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(720);
  const [hover, setHover] = useState<number | null>(null);
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const update = () => setWidth(Math.max(280, Math.round(el.getBoundingClientRect().width)));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const H = 220;
  const PAD = { l: 44, r: 12, t: 12, b: 26 };
  const meta = METRIC_META[metric];
  const values = points.map((p) => p[metric] as number | null);
  const present = values.filter((v): v is number => v != null);
  const invert = metric === "position";
  const { lo, hi } = (() => {
    if (!present.length) return { lo: 0, hi: 1 };
    if (invert) {
      const min = Math.max(1, Math.floor(Math.min(...present)));
      const max = Math.ceil(Math.max(...present));
      return { lo: min, hi: Math.max(min + 1, max) };
    }
    const max = Math.max(...present);
    if (metric === "ctr") return { lo: 0, hi: niceMax(max * 1.05) };
    // Counts: whole-number gridlines (4 steps).
    const step = Math.max(1, niceMax(Math.ceil(max / 4)));
    return { lo: 0, hi: step * 4 };
  })();

  const n = points.length;
  const plotW = width - PAD.l - PAD.r;
  const plotH = H - PAD.t - PAD.b;
  const x = (i: number) => PAD.l + (n <= 1 ? plotW / 2 : (i / (n - 1)) * plotW);
  const y = (v: number) => {
    const t = (v - lo) / (hi - lo || 1);
    return PAD.t + (invert ? t : 1 - t) * plotH;
  };

  const segments: string[] = [];
  let cur = "";
  values.forEach((v, i) => {
    if (v == null) {
      if (cur) segments.push(cur);
      cur = "";
      return;
    }
    cur += `${cur ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`;
  });
  if (cur) segments.push(cur);

  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => lo + t * (hi - lo));
  const labelEvery = Math.max(1, Math.ceil(n / Math.max(2, Math.floor(plotW / 70))));

  const onMove = (clientX: number) => {
    const rect = boxRef.current?.getBoundingClientRect();
    if (!rect || n === 0) return;
    const px = clientX - rect.left;
    const i = Math.round(((px - PAD.l) / (plotW || 1)) * (n - 1));
    setHover(Math.max(0, Math.min(n - 1, i)));
  };

  const hp = hover != null ? points[hover] : null;

  return (
    <div ref={boxRef} className="relative w-full select-none" onMouseLeave={() => setHover(null)}>
      <svg
        width={width}
        height={H}
        role="img"
        aria-label={`${meta.label} ${bucket === "week" ? "by week" : "by day"}`}
        className="block touch-pan-y"
        onMouseMove={(e) => onMove(e.clientX)}
        onTouchStart={(e) => e.touches[0] && onMove(e.touches[0].clientX)}
        onTouchMove={(e) => e.touches[0] && onMove(e.touches[0].clientX)}
      >
        {ticks.map((t, i) => (
          <g key={i}>
            <line x1={PAD.l} x2={width - PAD.r} y1={y(t)} y2={y(t)} className="stroke-border" strokeDasharray={i === 0 ? undefined : "3 4"} />
            <text x={PAD.l - 8} y={y(t) + 4} textAnchor="end" className="fill-muted text-[10px] tabular-nums">
              {metric === "ctr" ? fmtPct(t, 1) : metric === "position" ? t.toFixed(0) : fmtInt(t)}
            </text>
          </g>
        ))}
        {!invert && segments.length ? (
          <path d={`${segments.join("")}`} fill="none" stroke={meta.color} strokeOpacity={0.08} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" />
        ) : null}
        {segments.map((d, i) => (
          <path key={i} d={d} fill="none" stroke={meta.color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
        ))}
        {points.map((p, i) =>
          (i % labelEvery === 0 && n - 1 - i >= labelEvery / 2) || i === n - 1 ? (
            <text key={p.date} x={x(i)} y={H - 6} textAnchor={i === 0 && n > 1 ? "start" : i === n - 1 && n > 1 ? "end" : "middle"} className="fill-muted text-[10px]">
              {dayLabel(p.date)}
            </text>
          ) : null
        )}
        {hp && hover != null ? (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={PAD.t} y2={PAD.t + plotH} className="stroke-heading/30" />
            {values[hover] != null ? <circle cx={x(hover)} cy={y(values[hover]!)} r={4} fill={meta.color} stroke="white" strokeWidth={2} /> : null}
          </g>
        ) : null}
      </svg>
      {hp && hover != null ? (
        <div
          className={cn("pointer-events-none absolute top-2 z-10 w-52 rounded-lg border border-border bg-card px-3 py-2 text-xs shadow-lg")}
          style={{ left: Math.min(Math.max(0, x(hover) - 104), width - 210) }}
        >
          <p className="font-semibold text-heading">{bucket === "week" && hp.endDate !== hp.date ? `${dayLabel(hp.date)} – ${dayLabel(hp.endDate, true)}` : dayLabel(hp.date, true)}</p>
          <dl className="mt-1 grid grid-cols-2 gap-x-2 gap-y-0.5 text-muted">
            <dt>Clicks</dt>
            <dd className="text-right font-medium text-heading tabular-nums">{fmtInt(hp.clicks)}</dd>
            <dt>Impressions</dt>
            <dd className="text-right font-medium text-heading tabular-nums">{fmtInt(hp.impressions)}</dd>
            <dt>CTR</dt>
            <dd className="text-right font-medium text-heading tabular-nums">{fmtPct(hp.ctr)}</dd>
            <dt>Avg. position</dt>
            <dd className="text-right font-medium text-heading tabular-nums">{fmtPos(hp.position)}</dd>
          </dl>
        </div>
      ) : null}
      {invert ? <p className="mt-1 text-[11px] text-muted">Lower is better — position 1 is the top result.</p> : null}
    </div>
  );
}

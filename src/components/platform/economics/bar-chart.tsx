"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { dayLabels, monthLabels } from "@/lib/platform-format";

export { dayLabels, monthLabels };

/**
 * Grouped column chart for the Money pages. Plain HTML (not a scaled SVG), so axis labels stay
 * at a readable 11–12px on every screen width. Has a y-axis with three gridlines and a value
 * readout for the hovered / focused column.
 */

export type BarSeries = {
  key: string;
  label: string;
  color: string;
  type?: "money" | "number" | "gb";
};
export type BarPoint = { key: string; label: string; title?: string } & Record<
  string,
  number | string | undefined
>;

function fmt(v: number, type: BarSeries["type"], compact = false): string {
  if (type === "money") {
    const d = v / 100;
    if (compact && Math.abs(d) >= 1000)
      return `$${(d / 1000).toFixed(Math.abs(d) >= 10000 ? 0 : 1)}k`;
    return d.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: compact || Number.isInteger(d) ? 0 : 2,
    });
  }
  if (type === "gb") return `${v >= 100 ? Math.round(v) : v.toFixed(1)} GB`;
  return compact && Math.abs(v) >= 1000
    ? `${(v / 1000).toFixed(1)}k`
    : v.toLocaleString("en-US");
}

/** A "nice" axis maximum (1, 2, 2.5 or 5 × 10^n) at or above `max`. */
function niceMax(max: number): number {
  if (max <= 0) return 1;
  const p = 10 ** Math.floor(Math.log10(max));
  for (const m of [1, 2, 2.5, 5, 10]) if (m * p >= max) return m * p;
  return 10 * p;
}

export function BarChart({
  points,
  series,
  height = 180,
  empty = "Nothing to chart yet.",
  ariaLabel,
}: {
  points: BarPoint[];
  series: BarSeries[];
  height?: number;
  empty?: string;
  ariaLabel: string;
}) {
  const [active, setActive] = useState<number | null>(null);
  const values = points.flatMap((p) =>
    series.map((s) => Number(p[s.key] ?? 0)),
  );
  if (!points.length || values.every((v) => !v)) {
    return (
      <p className="rounded-lg border border-dashed border-border px-4 py-8 text-center text-sm text-muted">
        {empty}
      </p>
    );
  }
  const top = niceMax(Math.max(...values, 0));
  const ticks = [top, top / 2, 0];
  const labelEvery = Math.max(1, Math.ceil(points.length / 6));
  const shown = active ?? points.length - 1;
  const cur = points[shown]!;

  return (
    <div>
      {/* Legend + readout */}
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-xs">
        <div className="flex flex-wrap gap-3 text-muted">
          {series.map((s) => (
            <span key={s.key} className="inline-flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 rounded-sm"
                style={{ background: s.color }}
                aria-hidden
              />
              {s.label}
            </span>
          ))}
        </div>
        <p className="tabular-nums text-heading" aria-live="polite">
          <span className="font-medium">{cur.title ?? cur.label}:</span>{" "}
          {series.map((s, i) => (
            <span key={s.key}>
              {i ? " · " : ""}
              {series.length > 1 ? `${s.label} ` : ""}
              {fmt(Number(cur[s.key] ?? 0), s.type)}
            </span>
          ))}
        </p>
      </div>

      <div className="flex gap-2">
        {/* Y axis */}
        <div
          className="relative w-12 shrink-0 text-right text-[11px] tabular-nums text-muted"
          style={{ height }}
          aria-hidden
        >
          {ticks.map((t, i) => (
            <span
              key={i}
              className="absolute right-0 -translate-y-1/2"
              style={{ top: `${(i / (ticks.length - 1)) * 100}%` }}
            >
              {fmt(t, series[0]?.type, true)}
            </span>
          ))}
        </div>

        <div className="min-w-0 flex-1">
          <div
            className="relative"
            style={{ height }}
            role="group"
            aria-label={ariaLabel}
          >
            {ticks.map((_, i) => (
              <span
                key={i}
                className={cn(
                  "absolute inset-x-0 border-t",
                  i === ticks.length - 1
                    ? "border-border"
                    : "border-dashed border-border/70",
                )}
                style={{ top: `${(i / (ticks.length - 1)) * 100}%` }}
                aria-hidden
              />
            ))}
            <div className="absolute inset-0 flex items-end gap-1 sm:gap-1.5">
              {points.map((p, i) => (
                <button
                  key={p.key}
                  type="button"
                  className={cn(
                    "flex h-full min-w-0 flex-1 items-end justify-center gap-px rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-accent/50",
                    active === i && "bg-subtle/80",
                  )}
                  aria-label={`${p.title ?? p.label}: ${series.map((s) => `${s.label} ${fmt(Number(p[s.key] ?? 0), s.type)}`).join(", ")}`}
                  onPointerEnter={() => setActive(i)}
                  onPointerLeave={() => setActive(null)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  onClick={() => setActive(i)}
                >
                  {series.map((s) => {
                    const v = Math.max(0, Number(p[s.key] ?? 0));
                    return (
                      <span
                        key={s.key}
                        className="block w-full max-w-[28px] rounded-t-sm"
                        style={{
                          height: `${(v / top) * 100}%`,
                          minHeight: v ? 2 : 0,
                          background: s.color,
                          opacity: active === null || active === i ? 1 : 0.55,
                        }}
                      />
                    );
                  })}
                </button>
              ))}
            </div>
          </div>
          {/* X axis */}
          <div
            className="mt-1.5 flex gap-1 text-[11px] text-muted sm:gap-1.5"
            aria-hidden
          >
            {points.map((p, i) => (
              <span key={p.key} className="min-w-0 flex-1 truncate text-center">
                {i % labelEvery === 0 || i === points.length - 1 ? p.label : ""}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}




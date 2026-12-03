/**
 * Search metrics math (pure, unit-tested). Rules:
 * - CTR is always clicks / impressions of the same rows (never an average of CTRs).
 * - Position across rows is impression-weighted (never an average of averages).
 * - Google's own range aggregates (summary query) are preferred over summing breakdowns.
 * - No impressions → CTR and position are null ("no data"), not 0.
 */

export type Metrics = { clicks: number; impressions: number; ctr: number | null; position: number | null };
export type Row<K extends string = "key"> = Metrics & { [P in K]: string };

export function fromGoogle(r: { clicks: number; impressions: number; ctr: number; position: number }): Metrics {
  const clicks = Number(r.clicks) || 0;
  const impressions = Number(r.impressions) || 0;
  return { clicks, impressions, ctr: impressions ? clicks / impressions : null, position: impressions ? Number(r.position) || null : null };
}

export function combine(rows: Metrics[]): Metrics {
  let clicks = 0;
  let impressions = 0;
  let posWeight = 0;
  for (const r of rows) {
    clicks += r.clicks;
    impressions += r.impressions;
    if (r.position != null && r.impressions > 0) posWeight += r.position * r.impressions;
  }
  return { clicks, impressions, ctr: impressions ? clicks / impressions : null, position: impressions ? posWeight / impressions : null };
}

export type Change = {
  /** current - previous; null when either side is unavailable. */
  abs: number | null;
  /** Fractional change; null when the baseline is 0 or unavailable (never Infinity). */
  pct: number | null;
  /** "better" | "worse" | "flat" — position: lower is better. Small changes are "flat". */
  direction: "better" | "worse" | "flat" | "none";
};

export function change(metric: keyof Metrics, cur: Metrics | null, prev: Metrics | null): Change {
  const a = cur?.[metric] ?? null;
  const b = prev?.[metric] ?? null;
  if (a == null || b == null) return { abs: null, pct: null, direction: "none" };
  const abs = a - b;
  const pct = b === 0 ? null : abs / Math.abs(b);
  // Avoid calling noise a trend: tiny samples or tiny relative moves are "flat".
  const curImpr = cur?.impressions ?? 0;
  const prevImpr = prev?.impressions ?? 0;
  let significant: boolean;
  if (metric === "position") significant = Math.abs(abs) >= 0.5 && curImpr >= 20 && prevImpr >= 20;
  else if (metric === "ctr") significant = Math.abs(abs) >= 0.005 && curImpr >= 50 && prevImpr >= 50;
  else significant = Math.abs(abs) >= 3 && (pct == null || Math.abs(pct) >= 0.1);
  if (!significant) return { abs, pct, direction: "flat" };
  const up = abs > 0;
  const better = metric === "position" ? !up : up;
  return { abs, pct, direction: better ? "better" : "worse" };
}

export type SeriesPoint = Metrics & { date: string };

/**
 * Daily points → buckets for long ranges (week for > 120 days). Days Google has no row for are
 * real zero-impression days inside the reported range; the range already ends on Google's latest day.
 */
export function bucketSeries(points: SeriesPoint[], range: { start: string; end: string }): (Metrics & { date: string; endDate: string })[] {
  const byDay = new Map(points.map((p) => [p.date, p]));
  const days: string[] = [];
  for (let d = range.start; d <= range.end; d = new Date(Date.parse(`${d}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10)) days.push(d);
  const size = days.length > 120 ? 7 : 1;
  const out: (Metrics & { date: string; endDate: string })[] = [];
  for (let i = 0; i < days.length; i += size) {
    const chunk = days.slice(i, i + size);
    const m = combine(chunk.map((d) => byDay.get(d) ?? { clicks: 0, impressions: 0, ctr: null, position: null }));
    out.push({ ...m, date: chunk[0]!, endDate: chunk[chunk.length - 1]! });
  }
  return out;
}

export function fmtInt(n: number | null | undefined): string {
  return n == null ? "—" : Math.round(n).toLocaleString("en-US");
}
export function fmtPct(n: number | null | undefined, digits = 1): string {
  return n == null ? "—" : `${(n * 100).toFixed(digits)}%`;
}
export function fmtPos(n: number | null | undefined): string {
  return n == null ? "—" : n.toFixed(1);
}

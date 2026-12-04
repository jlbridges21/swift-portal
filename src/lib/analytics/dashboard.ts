import { buildLifecycles } from "@/lib/analytics/aggregate";
import { parseReportRange, previousRange } from "@/lib/analytics/range";
import { loadReport } from "@/lib/analytics/report-data";

export type DashboardSearchParams = {
  range?: string;
  from?: string;
  to?: string;
  model?: string;
  q?: string;
  /** "1" includes comped, demo and placeholder businesses. */
  internal?: string;
  /** Signups list filters (see signups-filter.ts). */
  event?: string;
  date?: string;
  channel?: string;
  article?: string;
  partner?: string;
  /** Traffic tab: "1" shows zero rows too. */
  all?: string;
};

/** Shared server loader for /platform/analytics pages (callers must be super-admin gated). */
export async function loadDashboard(sp: DashboardSearchParams, opts: { withPrevious?: boolean } = {}) {
  const range = parseReportRange(sp);
  const prev = opts.withPrevious ? previousRange(range) : null;
  const loaded = await loadReport(range, prev, new Date(), { includeInternal: sp.internal === "1" });
  const lifecycles = buildLifecycles(loaded.current);
  const model: "first" | "last" = sp.model === "last" ? "last" : "first";
  return { range, prev, loaded, lifecycles, model };
}

/** "?range=30d" (+ custom from/to), for links between analytics pages. */
export function rangeQuery(range: { preset: string; startDay: string; endDay: string }, extra?: Record<string, string | null | undefined>): string {
  const p = new URLSearchParams({ range: range.preset });
  if (range.preset === "custom") {
    p.set("from", range.startDay);
    p.set("to", range.endDay);
  }
  for (const [k, v] of Object.entries(extra ?? {})) if (v) p.set(k, v);
  return `?${p.toString()}`;
}

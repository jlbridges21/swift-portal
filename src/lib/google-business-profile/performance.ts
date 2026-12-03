/**
 * Business Profile Performance API: daily listing metrics + monthly search keywords.
 * Separate from Search Console on purpose: these count interactions with the Google LISTING
 * (Search + Maps), not visits to the website, and are never added to Search Console numbers.
 */
import type { FetchLike } from "@/lib/google-seo/oauth";
import { addDays, addMonths, daysBetweenInclusive, isIsoDay, pacificToday, RANGE_PRESETS } from "@/lib/google-seo/dates";
import { GBP_CACHE_TTL_MIN, GBP_DOCUMENTED_LIMITS } from "@/lib/google-business-profile/config";
import { loadGbpConnection, readGbpCache, takeGbpBudget, writeGbpCache } from "@/lib/google-business-profile/connection-store";
import * as api from "@/lib/google-business-profile/api";
import { apiCtx, fail, gbpCtx, googleFail, type GbpFail } from "@/lib/google-business-profile/service";
import type { PerfTotals, PerformanceView } from "@/lib/google-business-profile/types";

/** Google's listing data arrives with a delay; ranges end 3 days ago so recent days aren't shown as zero. */
export function perfLatest(now = new Date()): string {
  return addDays(pacificToday(now), -3);
}

export function perfEarliest(latest: string): string {
  return addDays(addMonths(latest, -GBP_DOCUMENTED_LIMITS.performanceHistoryMonths), 1);
}

export type PerfRange = { start: string; end: string; previous: { start: string; end: string } | null };

export function resolvePerfRange(input: { preset?: string | null; start?: string | null; end?: string | null }, latest = perfLatest()): PerfRange | { error: string } {
  const earliest = perfEarliest(latest);
  let start: string;
  let end = latest;
  if (input.preset === "custom") {
    if (!isIsoDay(input.start) || !isIsoDay(input.end)) return { error: "Choose a start and end date." };
    if (input.start > input.end) return { error: "The start date must be before the end date." };
    start = input.start < earliest ? earliest : input.start;
    end = input.end > latest ? latest : input.end;
    if (start > end) return { error: "Google has no listing data for those dates yet." };
  } else {
    const preset = RANGE_PRESETS.find((p) => p.key === input.preset)?.key ?? "28d";
    start =
      preset === "7d" ? addDays(end, -6) : preset === "90d" ? addDays(end, -89) : preset === "6m" ? addDays(addMonths(end, -6), 1) : preset === "12m" ? addDays(addMonths(end, -12), 1) : addDays(end, -27);
    if (start < earliest) start = earliest;
  }
  const days = daysBetweenInclusive(start, end);
  const pEnd = addDays(start, -1);
  const pStart = addDays(pEnd, -(days - 1));
  return { start, end, previous: pStart >= earliest ? { start: pStart, end: pEnd } : null };
}

const EMPTY: PerfTotals = { impressions: 0, searchImpressions: 0, mapsImpressions: 0, websiteClicks: 0, calls: 0, directions: 0, bookings: 0 };

type DayRow = { date: string } & PerfTotals;

/** Google omits `value` for zero; dates outside the response simply don't appear. */
export function seriesFromGoogle(ts: api.GTimeSeries, start: string, end: string): { series: DayRow[]; desktop: number; mobile: number } {
  const days = new Map<string, DayRow>();
  for (let d = start; d <= end; d = addDays(d, 1)) days.set(d, { date: d, ...EMPTY });
  let desktop = 0;
  let mobile = 0;
  for (const multi of ts.multiDailyMetricTimeSeries ?? []) {
    for (const m of multi.dailyMetricTimeSeries ?? []) {
      for (const dv of m.timeSeries?.datedValues ?? []) {
        if (!dv.date?.year || !dv.date.month || !dv.date.day) continue;
        const iso = `${dv.date.year}-${String(dv.date.month).padStart(2, "0")}-${String(dv.date.day).padStart(2, "0")}`;
        const row = days.get(iso);
        if (!row) continue;
        const v = Number(dv.value ?? 0) || 0;
        switch (m.dailyMetric) {
          case "BUSINESS_IMPRESSIONS_DESKTOP_MAPS":
            row.mapsImpressions! += v;
            desktop += v;
            break;
          case "BUSINESS_IMPRESSIONS_MOBILE_MAPS":
            row.mapsImpressions! += v;
            mobile += v;
            break;
          case "BUSINESS_IMPRESSIONS_DESKTOP_SEARCH":
            row.searchImpressions! += v;
            desktop += v;
            break;
          case "BUSINESS_IMPRESSIONS_MOBILE_SEARCH":
            row.searchImpressions! += v;
            mobile += v;
            break;
          case "WEBSITE_CLICKS":
            row.websiteClicks! += v;
            break;
          case "CALL_CLICKS":
            row.calls! += v;
            break;
          case "BUSINESS_DIRECTION_REQUESTS":
            row.directions! += v;
            break;
          case "BUSINESS_BOOKINGS":
            row.bookings! += v;
            break;
        }
      }
    }
  }
  const series = [...days.values()].map((r) => ({ ...r, impressions: (r.searchImpressions ?? 0) + (r.mapsImpressions ?? 0) }));
  return { series, desktop, mobile };
}

export function totalsOf(series: DayRow[]): PerfTotals {
  const t: PerfTotals = { ...EMPTY };
  for (const r of series) for (const k of Object.keys(t) as (keyof PerfTotals)[]) t[k] = (t[k] ?? 0) + (r[k] ?? 0);
  return t;
}

function monthOf(iso: string): { year: number; month: number } {
  const [y, m] = iso.split("-").map(Number);
  return { year: y!, month: m! };
}

export async function getPerformance(businessId: string, input: { preset?: string | null; start?: string | null; end?: string | null; refresh?: boolean; transport?: FetchLike }): Promise<{ ok: true; performance: PerformanceView } | GbpFail | { ok: false; code: "invalid"; message: string }> {
  const range = resolvePerfRange(input);
  if ("error" in range) return fail("invalid", range.error);
  const key = `perf:${range.start}:${range.end}`;
  const row = await loadGbpConnection(businessId);
  if (!input.refresh && row?.location_name) {
    const hit = await readGbpCache<PerformanceView>(businessId, row.location_name, key);
    if (hit) return { ok: true, performance: hit.payload };
  }
  const c = await gbpCtx(businessId, "read", { transport: input.transport, cost: range.previous ? 2 : 1 });
  if (!c.ok) return c;
  const ctx = apiCtx(c.ctx);
  try {
    const fetchStart = range.previous ? range.previous.start : range.start;
    const ts = await api.withReadRetry(() => api.fetchDailyMetrics(ctx, c.ctx.locationName, api.DAILY_METRICS, fetchStart, range.end));
    const cur = seriesFromGoogle(ts, range.start, range.end);
    const prev = range.previous ? seriesFromGoogle(ts, range.previous.start, range.previous.end) : null;

    // Keywords are monthly and only for complete months: last 3 complete months inside the range.
    let keywords: PerformanceView["keywords"] = [];
    let keywordMonths: PerformanceView["keywordMonths"] = null;
    const lastFull = addDays(`${pacificToday().slice(0, 7)}-01`, -1);
    const kEnd = lastFull < range.end ? lastFull : range.end;
    const kStartDay = addMonths(`${kEnd.slice(0, 7)}-01`, -2);
    if (kEnd >= range.start && (await takeGbpBudget(businessId, "read", c.ctx.locationName))) {
      try {
        const rows = await api.listSearchKeywords(ctx, c.ctx.locationName, monthOf(kStartDay), monthOf(kEnd), 1);
        keywords = rows
          .filter((r) => r.searchKeyword)
          .map((r) => ({ keyword: r.searchKeyword!.slice(0, 120), value: r.insightsValue?.value != null ? Number(r.insightsValue.value) : null, threshold: r.insightsValue?.threshold != null ? Number(r.insightsValue.threshold) : null }))
          .sort((a, b) => (b.value ?? b.threshold ?? 0) - (a.value ?? a.threshold ?? 0))
          .slice(0, 50);
        keywordMonths = { start: kStartDay.slice(0, 7), end: kEnd.slice(0, 7) };
      } catch {
        keywords = [];
      }
    }
    const curTotals = totalsOf(cur.series);
    const view: PerformanceView = {
      fetchedAt: new Date().toISOString(),
      range,
      totals: curTotals,
      previous: prev ? totalsOf(prev.series) : null,
      series: cur.series,
      devices: cur.desktop + cur.mobile > 0 ? { desktop: cur.desktop, mobile: cur.mobile } : null,
      platforms: (curTotals.searchImpressions ?? 0) + (curTotals.mapsImpressions ?? 0) > 0 ? { search: curTotals.searchImpressions ?? 0, maps: curTotals.mapsImpressions ?? 0 } : null,
      keywords,
      keywordMonths,
      latestDate: range.end,
    };
    await writeGbpCache(businessId, c.ctx.locationName, key, view, GBP_CACHE_TTL_MIN.performance);
    return { ok: true, performance: view };
  } catch (err) {
    return googleFail(businessId, err);
  }
}

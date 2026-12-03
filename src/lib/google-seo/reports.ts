/**
 * Search Analytics reports with a per-tenant cache (search_console_reports).
 *
 * Strategy: Google computes every range's aggregates itself (exact CTR / position), so we cache
 * whole report responses per (property, report, range) instead of re-aggregating daily rows.
 * The daily sync pre-warms the default 28-day reports (~9 small requests per business per day);
 * other ranges are fetched on first view, deduplicated in-process and in the DB, metered by
 * quota buckets, and cached until the next day. Recent ranges are re-fetched daily, which picks
 * up Google's late revisions; old ranges keep for a week. Rows are pruned after 35 days.
 */
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { quotaBudgets } from "@/lib/google-seo/config";
import { GoogleApiError, searchAnalyticsQuery, type SearchAnalyticsRow } from "@/lib/google-seo/google-api";
import { scopeFilterGroups, type PropertyType } from "@/lib/google-seo/property";
import { accessTokenFor, propertyKey, takeQuota, updateConnection, type ConnectionRow } from "@/lib/google-seo/store";
import { addDays, assumedLatest, pacificToday, resolveRange, DEFAULT_RANGE, type DateRange, type RangePair } from "@/lib/google-seo/dates";
import { fromGoogle, type Metrics } from "@/lib/google-seo/metrics";
import type { FetchLike } from "@/lib/google-seo/oauth";

export type ReportKind = "summary" | "chart" | "queries" | "pages" | "devices" | `page_queries:${string}` | `page_chart:${string}`;

export type ReportRow = Metrics & { keys: string[] };
export type Report = { rows: ReportRow[]; truncated: boolean; fetchedAt: string };

export type ReportResult = { state: "ok"; report: Report } | { state: "missing" } | { state: "error"; reason: "quota" | "reconnect" | "unavailable" | "permission" };

const ROW_LIMITS: Record<string, number> = { summary: 1, chart: 500, queries: 1000, pages: 1000, devices: 10, page_queries: 200, page_chart: 500 };

type PropertyRef = { siteUrl: string; type: PropertyType; origin: string };

export function propertyRef(row: Pick<ConnectionRow, "property_url" | "property_type" | "site_origin">): PropertyRef | null {
  if (!row.property_url || !row.property_type || !row.site_origin) return null;
  return { siteUrl: row.property_url, type: row.property_type, origin: row.site_origin };
}

function baseKind(kind: ReportKind): string {
  return kind.split(":")[0]!;
}

function hashKey(s: string): string {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = (Math.imul(h, 33) ^ s.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

/** Report cache key: page-filtered reports carry a hash of the page URL, not the URL itself. */
export function pageReportKind(kind: "page_queries" | "page_chart", url: string): ReportKind {
  return `${kind}:${hashKey(url)}` as ReportKind;
}

export function buildQueryBody(kind: ReportKind, range: DateRange, prop: PropertyRef, pageUrl?: string): Record<string, unknown> {
  const groups = scopeFilterGroups(prop, prop.origin);
  const filters: Record<string, unknown>[] = [];
  if (pageUrl) filters.push({ dimension: "page", operator: "equals", expression: pageUrl });
  const allGroups = [...groups];
  if (filters.length) allGroups.push({ groupType: "and", filters });
  const b = baseKind(kind);
  const dims: Record<string, string[]> = {
    summary: [],
    chart: ["date"],
    queries: ["query"],
    pages: ["page"],
    devices: ["device"],
    page_queries: ["query"],
    page_chart: ["date"],
  };
  return {
    startDate: range.start,
    endDate: range.end,
    type: "web",
    dataState: "final",
    ...(dims[b]!.length ? { dimensions: dims[b] } : {}),
    ...(allGroups.length ? { dimensionFilterGroups: allGroups } : {}),
    rowLimit: ROW_LIMITS[b] ?? 1000,
  };
}

function toReport(rows: SearchAnalyticsRow[], kind: ReportKind): Report {
  const limit = ROW_LIMITS[baseKind(kind)] ?? 1000;
  return {
    rows: rows.map((r) => ({ keys: r.keys ?? [], ...fromGoogle(r) })),
    truncated: rows.length >= limit && limit > 1,
    fetchedAt: new Date().toISOString(),
  };
}

function expiryFor(range: DateRange, latest: string): Date {
  const recent = range.end >= addDays(latest, -3);
  return new Date(Date.now() + (recent ? 20 * 3600_000 : 7 * 86_400_000));
}

async function readCache(businessId: string, siteUrl: string, kind: ReportKind, range: DateRange, allowStale: boolean): Promise<(Report & { expired: boolean }) | null> {
  const db = await createTenantServiceClient(businessId);
  const { data } = await db
    .from("search_console_reports")
    .select("payload, truncated, fetched_at, expires_at")
    .eq("property_url", siteUrl)
    .eq("report_key", kind)
    .eq("start_date", range.start)
    .eq("end_date", range.end)
    .maybeSingle();
  if (!data) return null;
  const r = data as { payload: { rows?: ReportRow[] }; truncated: boolean; fetched_at: string; expires_at: string };
  const expired = Date.parse(r.expires_at) < Date.now();
  if (expired && !allowStale) return null;
  return { rows: r.payload?.rows ?? [], truncated: r.truncated, fetchedAt: r.fetched_at, expired };
}

async function writeCache(businessId: string, siteUrl: string, kind: ReportKind, range: DateRange, report: Report, latest: string): Promise<void> {
  const db = await createTenantServiceClient(businessId);
  await db.from("search_console_reports").upsert({
    property_url: siteUrl,
    report_key: kind,
    start_date: range.start,
    end_date: range.end,
    payload: { rows: report.rows },
    row_count: report.rows.length,
    truncated: report.truncated,
    fetched_at: report.fetchedAt,
    expires_at: expiryFor(range, latest).toISOString(),
  });
}

const inflight = new Map<string, Promise<ReportResult>>();

async function meter(siteUrl: string): Promise<boolean> {
  const b = quotaBudgets();
  if (!(await takeQuota(`sa:prop:${propertyKey(siteUrl)}`, b.analyticsPerPropertyPerDay))) return false;
  return takeQuota("sa:platform", b.analyticsPlatformPerDay);
}

/**
 * Cached report, fetching from Google when missing/expired and `fetch` is allowed.
 * Expired cache is still returned (marked stale by fetchedAt) if Google can't be reached.
 */
export async function getReport(
  businessId: string,
  row: ConnectionRow,
  kind: ReportKind,
  range: DateRange,
  opts: { fetch: boolean; pageUrl?: string; token?: string; transport?: FetchLike } = { fetch: false }
): Promise<ReportResult> {
  const prop = propertyRef(row);
  if (!prop) return { state: "missing" };
  const fresh = await readCache(businessId, prop.siteUrl, kind, range, false);
  if (fresh) return { state: "ok", report: fresh };
  if (!opts.fetch) {
    const stale = await readCache(businessId, prop.siteUrl, kind, range, true);
    return stale ? { state: "ok", report: stale } : { state: "missing" };
  }
  const key = `${businessId}|${prop.siteUrl}|${kind}|${range.start}|${range.end}`;
  const existing = inflight.get(key);
  if (existing) return existing;
  const p = (async (): Promise<ReportResult> => {
    let token = opts.token;
    if (!token) {
      const t = await accessTokenFor(businessId, opts.transport);
      if (!t.ok) return { state: "error", reason: t.reason === "needs_reconnect" ? "reconnect" : "unavailable" };
      token = t.token;
    }
    if (!(await meter(prop.siteUrl))) {
      const stale = await readCache(businessId, prop.siteUrl, kind, range, true);
      return stale ? { state: "ok", report: stale } : { state: "error", reason: "quota" };
    }
    try {
      const rows = await searchAnalyticsQuery({ token, transport: opts.transport }, prop.siteUrl, buildQueryBody(kind, range, prop, opts.pageUrl));
      const report = toReport(rows, kind);
      await writeCache(businessId, prop.siteUrl, kind, range, report, row.latest_data_date ?? assumedLatest());
      return { state: "ok", report };
    } catch (err) {
      const stale = await readCache(businessId, prop.siteUrl, kind, range, true);
      if (err instanceof GoogleApiError && err.kind === "auth") {
        await updateConnection(businessId, { status: "needs_reconnect", status_reason: "reconnect_required" });
        return { state: "error", reason: "reconnect" };
      }
      if (stale) return { state: "ok", report: stale };
      if (err instanceof GoogleApiError && err.kind === "permission") return { state: "error", reason: "permission" };
      if (err instanceof GoogleApiError && err.kind === "quota") return { state: "error", reason: "quota" };
      return { state: "error", reason: "unavailable" };
    }
  })();
  inflight.set(key, p);
  try {
    return await p;
  } finally {
    inflight.delete(key);
  }
}

/** Latest day Google has final data for (null when the property has no data in the last 10 days). */
export async function probeLatestDate(token: string, row: ConnectionRow, transport?: FetchLike): Promise<string | null> {
  const prop = propertyRef(row);
  if (!prop) return null;
  const end = pacificToday();
  const start = addDays(end, -10);
  const body = buildQueryBody("chart", { start, end, days: 11, label: "" }, prop);
  const rows = await searchAnalyticsQuery({ token, transport }, prop.siteUrl, body);
  const dates = rows.map((r) => r.keys?.[0]).filter((d): d is string => typeof d === "string").sort();
  return dates.length ? dates[dates.length - 1]! : null;
}

export function rangeFor(row: Pick<ConnectionRow, "latest_data_date">, input: { preset?: string | null; start?: string | null; end?: string | null }): RangePair | { error: string } {
  return resolveRange(input, row.latest_data_date ?? assumedLatest());
}

const SYNC_BACKOFF_MIN = [15, 60, 240, 720];

/**
 * Daily (or manual) sync: measure Google's latest final day, then warm the default range's
 * reports. Serialized per business with a lease (sync_lock_until); errors back off.
 */
export async function syncReports(businessId: string, row: ConnectionRow, opts: { transport?: FetchLike } = {}): Promise<{ ok: boolean; reason?: string }> {
  const prop = propertyRef(row);
  if (!prop || (row.status !== "connected" && row.status !== "limited")) return { ok: false, reason: "not_ready" };
  const db = await createTenantServiceClient(businessId);
  const nowIso = new Date().toISOString();
  const { data: leased } = await db
    .from("search_console_connections")
    .update({ sync_lock_until: new Date(Date.now() + 120_000).toISOString() })
    .eq("business_id", businessId)
    .or(`sync_lock_until.is.null,sync_lock_until.lt.${nowIso}`)
    .select("business_id");
  if (!leased?.length) return { ok: false, reason: "already_running" };

  const fail = async (reason: string, permanent = false) => {
    const attempts = row.sync_attempts + 1;
    await updateConnection(businessId, {
      sync_lock_until: null,
      last_sync_error: reason,
      sync_attempts: attempts,
      sync_next_attempt_at: permanent ? null : new Date(Date.now() + SYNC_BACKOFF_MIN[Math.min(attempts - 1, SYNC_BACKOFF_MIN.length - 1)]! * 60_000).toISOString(),
    });
    return { ok: false, reason };
  };

  const tok = await accessTokenFor(businessId, opts.transport);
  if (!tok.ok) return fail(tok.reason, tok.reason === "needs_reconnect");
  let latest: string | null;
  try {
    if (!(await meter(prop.siteUrl))) return fail("quota");
    latest = await probeLatestDate(tok.token, row, opts.transport);
  } catch (err) {
    if (err instanceof GoogleApiError && err.kind === "auth") {
      await updateConnection(businessId, { status: "needs_reconnect", status_reason: "reconnect_required", sync_lock_until: null });
      return { ok: false, reason: "reconnect" };
    }
    if (err instanceof GoogleApiError && err.kind === "permission") {
      await updateConnection(businessId, { status: "review_required", status_reason: "property_access_lost", sync_lock_until: null });
      return { ok: false, reason: "permission" };
    }
    return fail(err instanceof GoogleApiError && err.kind === "quota" ? "quota" : "unavailable");
  }

  const updated: ConnectionRow = { ...row, latest_data_date: latest ?? row.latest_data_date };
  if (latest) {
    const pair = resolveRange({ preset: DEFAULT_RANGE }, latest);
    if (!("error" in pair)) {
      const jobs: [ReportKind, DateRange][] = [
        ["summary", pair.current],
        ["chart", pair.current],
        ["queries", pair.current],
        ["pages", pair.current],
        ["devices", pair.current],
      ];
      if (pair.previous) jobs.push(["summary", pair.previous], ["queries", pair.previous], ["pages", pair.previous]);
      for (const [kind, range] of jobs) {
        const r = await getReport(businessId, updated, kind, range, { fetch: true, token: tok.token, transport: opts.transport });
        if (r.state === "error" && r.reason === "reconnect") return { ok: false, reason: "reconnect" };
      }
    }
  }
  await updateConnection(businessId, {
    sync_lock_until: null,
    last_sync_at: new Date().toISOString(),
    last_sync_error: null,
    sync_attempts: 0,
    sync_next_attempt_at: null,
    latest_data_date: latest ?? row.latest_data_date,
  });
  return { ok: true };
}

/**
 * URL Inspection queue + workers.
 *
 * search_console_inspections holds one row per current public page (the inventory), and doubles
 * as the queue: next_due_at + priority. Scheduling:
 *   new pages → due now (homepage 100, city pages 90, others 70)
 *   sitemap lastModified newer than the last inspection → due (60), at most every 3 days
 *   afterwards by result: indexed 21d, issues 7d, not-yet-indexed 5d; errors back off.
 * Budgets (config.ts): per-property daily budget with a reserve kept for manual checks, a
 * platform-wide daily budget, and a per-business cap per worker run for fairness.
 * Inspection never requests indexing — it reports Google's last-known state.
 */
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { MANUAL_INSPECTION_REUSE_MIN, quotaBudgets } from "@/lib/google-seo/config";
import { GoogleApiError, inspectUrl } from "@/lib/google-seo/google-api";
import { accessTokenFor, propertyKey, takeQuota, updateConnection, type ConnectionRow } from "@/lib/google-seo/store";
import { classifyInspection, nextInspectionDays } from "@/lib/google-seo/inspection-status";
import { isUrlInWebsite } from "@/lib/google-seo/property";
import type { InventoryPage } from "@/lib/google-seo/site-scope";
import type { FetchLike } from "@/lib/google-seo/oauth";

export type InspectionRow = {
  url: string;
  property_url: string;
  page_type: string | null;
  status: "queued" | "done" | "error";
  priority: number;
  next_due_at: string;
  attempts: number;
  last_error: string | null;
  verdict: string | null;
  coverage_state: string | null;
  indexing_state: string | null;
  robots_txt_state: string | null;
  page_fetch_state: string | null;
  last_crawl_time: string | null;
  google_canonical: string | null;
  user_canonical: string | null;
  result: Record<string, unknown> | null;
  inspected_at: string | null;
  content_marker: string | null;
  manual_requested_at: string | null;
};

const SELECT =
  "url, property_url, page_type, status, priority, next_due_at, attempts, last_error, verdict, coverage_state, indexing_state, robots_txt_state, page_fetch_state, last_crawl_time, google_canonical, user_canonical, result, inspected_at, content_marker, manual_requested_at";

export async function loadInspections(businessId: string): Promise<InspectionRow[]> {
  const db = await createTenantServiceClient(businessId);
  const { data } = await db.from("search_console_inspections").select(SELECT).limit(5000);
  return (data ?? []) as InspectionRow[];
}

function initialPriority(p: InventoryPage): number {
  if (p.type === "home") return 100;
  if (p.type === "city") return 90;
  if (p.type === "service_areas" || p.type === "services") return 80;
  return 70;
}

/**
 * Bring the queue in line with the current page inventory: add new pages, drop pages that no
 * longer exist (or moved off the connected property/origin), and re-queue materially changed pages.
 */
export async function syncInspectionQueue(businessId: string, row: ConnectionRow, pages: InventoryPage[]): Promise<void> {
  if (!row.property_url || !row.site_origin) return;
  const origin = row.site_origin;
  const eligible = pages.filter((p) => isUrlInWebsite(p.url, origin));
  const db = await createTenantServiceClient(businessId);
  const existing = await loadInspections(businessId);
  const byUrl = new Map(existing.map((r) => [r.url, r]));
  const wanted = new Set(eligible.map((p) => p.url));

  const stale = existing.filter((r) => !wanted.has(r.url) || r.property_url !== row.property_url).map((r) => r.url);
  for (let i = 0; i < stale.length; i += 200) {
    await db.from("search_console_inspections").delete().in("url", stale.slice(i, i + 200));
  }

  const now = Date.now();
  const inserts: Record<string, unknown>[] = [];
  for (const p of eligible) {
    const r = byUrl.get(p.url);
    if (!r || r.property_url !== row.property_url) {
      inserts.push({ url: p.url, property_url: row.property_url, page_type: p.type, status: "queued", priority: initialPriority(p), next_due_at: new Date(now).toISOString(), content_marker: p.lastModified });
      continue;
    }
    const changed = p.lastModified && r.content_marker !== p.lastModified;
    const inspectedLongAgo = !r.inspected_at || Date.parse(r.inspected_at) < now - 3 * 86_400_000;
    if (changed && inspectedLongAgo && Date.parse(r.next_due_at) > now) {
      await db
        .from("search_console_inspections")
        .update({ next_due_at: new Date(now).toISOString(), priority: Math.max(r.priority, 60), content_marker: p.lastModified, page_type: p.type })
        .eq("url", p.url);
    }
  }
  for (let i = 0; i < inserts.length; i += 200) {
    await db.from("search_console_inspections").upsert(inserts.slice(i, i + 200), { onConflict: "business_id,url" });
  }
}

async function reserve(siteUrl: string, manual: boolean): Promise<boolean> {
  const b = quotaBudgets();
  const prop = propertyKey(siteUrl);
  // Background work may only use the budget minus the manual reserve.
  const propLimit = manual ? b.inspectionsPerPropertyPerDay : Math.max(1, b.inspectionsPerPropertyPerDay - b.inspectionsManualReservePerProperty);
  const bucket = manual ? `insp:prop:${prop}:manual` : `insp:prop:${prop}:bg`;
  const limit = manual ? b.inspectionsManualReservePerProperty : propLimit;
  if (!(await takeQuota(bucket, limit))) return false;
  return takeQuota("insp:platform", b.inspectionsPlatformPerDay);
}

async function inspectOne(
  businessId: string,
  row: ConnectionRow,
  r: Pick<InspectionRow, "url" | "attempts">,
  token: string,
  transport?: FetchLike
): Promise<"done" | "auth" | "quota" | "error"> {
  const db = await createTenantServiceClient(businessId);
  try {
    const res = await inspectUrl({ token, transport }, row.property_url!, r.url);
    const s = res.indexStatusResult ?? {};
    const fields = {
      verdict: s.verdict ?? null,
      coverage_state: s.coverageState ? s.coverageState.slice(0, 300) : null,
      indexing_state: s.indexingState ?? null,
      robots_txt_state: s.robotsTxtState ?? null,
      page_fetch_state: s.pageFetchState ?? null,
      google_canonical: s.googleCanonical ? s.googleCanonical.slice(0, 1000) : null,
      user_canonical: s.userCanonical ? s.userCanonical.slice(0, 1000) : null,
    };
    const { key } = classifyInspection(fields);
    const days = nextInspectionDays(key) + Math.random() * 2;
    await db
      .from("search_console_inspections")
      .update({
        ...fields,
        status: "done",
        last_crawl_time: s.lastCrawlTime && Number.isFinite(Date.parse(s.lastCrawlTime)) ? s.lastCrawlTime : null,
        result: {
          sitemap: (s.sitemap ?? []).slice(0, 5),
          referringUrls: (s.referringUrls ?? []).slice(0, 5),
          crawledAs: s.crawledAs ?? null,
          link: res.inspectionResultLink ?? null,
        },
        inspected_at: new Date().toISOString(),
        attempts: 0,
        last_error: null,
        priority: 50,
        next_due_at: new Date(Date.now() + days * 86_400_000).toISOString(),
      })
      .eq("url", r.url);
    return "done";
  } catch (err) {
    if (err instanceof GoogleApiError && err.kind === "auth") {
      await updateConnection(businessId, { status: "needs_reconnect", status_reason: "reconnect_required" });
      return "auth";
    }
    const quota = err instanceof GoogleApiError && err.kind === "quota";
    const attempts = r.attempts + 1;
    const backoffH = quota ? Math.max(1, (err as GoogleApiError).retryAfterSec ? (err as GoogleApiError).retryAfterSec! / 3600 : 6) : Math.min(48, 2 ** attempts);
    await db
      .from("search_console_inspections")
      .update({
        status: "error",
        attempts,
        last_error: err instanceof GoogleApiError ? err.kind : "error",
        next_due_at: new Date(Date.now() + backoffH * 3600_000).toISOString(),
      })
      .eq("url", r.url);
    return quota ? "quota" : "error";
  }
}

/** Process this business's due inspections, bounded by `limit` and the quota budgets. */
export async function runInspectionBatch(businessId: string, row: ConnectionRow, limit: number, transport?: FetchLike): Promise<number> {
  if (!row.property_url || limit <= 0) return 0;
  const db = await createTenantServiceClient(businessId);
  const { data } = await db
    .from("search_console_inspections")
    .select("url, attempts")
    .eq("property_url", row.property_url)
    .lte("next_due_at", new Date().toISOString())
    .order("priority", { ascending: false })
    .order("next_due_at", { ascending: true })
    .limit(limit);
  const due = (data ?? []) as { url: string; attempts: number }[];
  if (!due.length) return 0;
  const tok = await accessTokenFor(businessId, transport);
  if (!tok.ok) return 0;
  let done = 0;
  for (const r of due) {
    if (!(await reserve(row.property_url, false))) break;
    const out = await inspectOne(businessId, row, r, tok.token, transport);
    if (out === "auth" || out === "quota") break;
    done++;
  }
  return done;
}

export type ManualInspectResult = { ok: true; reused: boolean } | { ok: false; reason: "not_eligible" | "quota" | "reconnect" | "unavailable" | "not_connected" };

/**
 * "Check index status" for one page. The URL must be a current public page of this business's
 * website on the connected property (never an arbitrary URL). Recent results are reused.
 */
export async function inspectNow(businessId: string, row: ConnectionRow, url: string, pages: InventoryPage[], transport?: FetchLike): Promise<ManualInspectResult> {
  if (!row.property_url || !row.site_origin || (row.status !== "connected" && row.status !== "limited")) return { ok: false, reason: "not_connected" };
  const page = pages.find((p) => p.url === url);
  if (!page || !isUrlInWebsite(url, row.site_origin)) return { ok: false, reason: "not_eligible" };
  const db = await createTenantServiceClient(businessId);
  const { data } = await db.from("search_console_inspections").select("url, attempts, inspected_at, property_url").eq("url", url).maybeSingle();
  const existing = data as { url: string; attempts: number; inspected_at: string | null; property_url: string } | null;
  if (existing?.inspected_at && existing.property_url === row.property_url && Date.parse(existing.inspected_at) > Date.now() - MANUAL_INSPECTION_REUSE_MIN * 60_000) {
    return { ok: true, reused: true };
  }
  if (!existing || existing.property_url !== row.property_url) {
    await db.from("search_console_inspections").upsert(
      { url, property_url: row.property_url, page_type: page.type, status: "queued", priority: 100, next_due_at: new Date().toISOString(), content_marker: page.lastModified },
      { onConflict: "business_id,url" }
    );
  }
  await db.from("search_console_inspections").update({ manual_requested_at: new Date().toISOString() }).eq("url", url);
  if (!(await reserve(row.property_url, true))) return { ok: false, reason: "quota" };
  const tok = await accessTokenFor(businessId, transport);
  if (!tok.ok) return { ok: false, reason: tok.reason === "needs_reconnect" ? "reconnect" : "unavailable" };
  const out = await inspectOne(businessId, row, { url, attempts: existing?.attempts ?? 0 }, tok.token, transport);
  if (out === "done") return { ok: true, reused: false };
  return { ok: false, reason: out === "auth" ? "reconnect" : out === "quota" ? "quota" : "unavailable" };
}

/**
 * After the owner requests indexing, re-check those pages with Google sooner than the normal
 * schedule (Google typically takes a few days or more). Only ever moves a check earlier.
 */
export async function scheduleRecheck(businessId: string, propertyUrl: string, urls: string[], days = 3): Promise<void> {
  if (!urls.length) return;
  const db = await createTenantServiceClient(businessId);
  const due = new Date(Date.now() + days * 86_400_000).toISOString();
  for (let i = 0; i < urls.length; i += 200) {
    await db
      .from("search_console_inspections")
      .update({ next_due_at: due, priority: 80 })
      .eq("property_url", propertyUrl)
      .in("url", urls.slice(i, i + 200))
      .gt("next_due_at", due);
  }
}

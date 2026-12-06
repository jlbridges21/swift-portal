/**
 * Search discovery worker (run by /api/cron/search-discovery every 10 minutes).
 *
 *   1. Enroll  — live websites without a discovery row get one, a few per run (gradual
 *                initialization of existing websites: no submission storm).
 *   2. Sweep   — for a bounded number of sites (dirty first, then any not swept in 24 h, which
 *                catches projects that stopped being eligible without a website save): rebuild the
 *                page inventory, compare fingerprints, mark only new / changed / removed URLs pending.
 *   3. Submit  — per site and hostname, POST pending URLs to IndexNow with the hostname's key.
 *                Exponential backoff, Retry-After, a per-run request cap, and permanent errors stop
 *                retrying the same batch.
 *   4. Google  — Google has no IndexNow and no general "request indexing" API, so for websites
 *                connected to Search Console, resubmit the sitemap (whose <lastmod> values come from
 *                the same fingerprints) when pages changed since the last submission. At most once
 *                an hour per website; a change inside that hour goes out on a later run.
 *   5. Prune   — log rows after 60 days; removed URLs 30 days after their removal was submitted.
 *
 * Concurrency: each site is claimed with a short lease (conditional update), so overlapping runs
 * never process the same site twice. Every step is idempotent: re-running a sweep with unchanged
 * content changes nothing; re-submitting is harmless.
 */
import { createServiceClient } from "@/lib/supabase/server";
import { resolveRequestHost } from "@/lib/host-resolution";
import { placeFacts } from "@/lib/geo/place-facts";
import { diffUrls, googleResubmitsDue, websitePages, type UrlRow } from "@/lib/website/discovery/pages";
import { submitWebsiteSitemap } from "@/lib/google-seo/connection";
import { loadDiscoverySite } from "@/lib/website/discovery/site";
import { DISCOVERY_TABLES as T, isMissingTableError } from "@/lib/website/discovery/store";
import { backoffMs, generateIndexNowKey, INDEXNOW_BATCH_MAX, isSubmittableHost, submitIndexNow, type IndexNowOutcome } from "@/lib/website/discovery/indexnow";

type Db = Awaited<ReturnType<typeof createServiceClient>>;

export type DiscoveryRunOptions = {
  fetchImpl?: typeof fetch;
  now?: Date;
  /** Sites swept per run. */
  maxSites?: number;
  /** New sites enrolled per run (existing-website initialization). */
  maxEnroll?: number;
  /** IndexNow requests per run. */
  maxRequests?: number;
  /** false → sweep and record, but never call IndexNow (non-production, dry runs). */
  submit: boolean;
  /** Resubmit changed websites' sitemaps to Google Search Console (production only). */
  notifyGoogle?: boolean;
  /** Google sitemap resubmissions per run. */
  maxGoogle?: number;
};

export type DiscoveryRunResult = {
  available: boolean;
  enrolled: number;
  swept: number;
  changedUrls: number;
  requests: number;
  accepted: number;
  failed: number;
  googleSitemaps: number;
  skipped: string[];
};

const LEASE_MS = 5 * 60_000;
const RESWEEP_MS = 24 * 3600_000;
const CONFIG_MIN_RETRY_MS = 6 * 3600_000;
const MAX_CONFIG_ATTEMPTS = 6;

async function claim(db: Db, businessId: string, now: Date): Promise<boolean> {
  const nowIso = now.toISOString();
  const { data, error } = await db
    .from(T.sites)
    .update({ lease_until: new Date(now.getTime() + LEASE_MS).toISOString() })
    .eq("business_id", businessId)
    .or(`lease_until.is.null,lease_until.lt.${nowIso}`)
    .select("business_id");
  return !error && Boolean(data?.length);
}

async function release(db: Db, businessId: string) {
  await db.from(T.sites).update({ lease_until: null }).eq("business_id", businessId);
}

async function enroll(db: Db, now: Date, max: number): Promise<number> {
  const [launched, domains] = await Promise.all([
    db.from("business_settings").select("business_id").eq("settings->website->>launched", "true").limit(2000),
    db.from("businesses").select("id").eq("website_domain_status", "connected").is("deleted_at", null).limit(2000),
  ]);
  const ids = new Set<string>([
    ...((launched.data ?? []) as { business_id: string }[]).map((r) => r.business_id),
    ...(domains.error ? [] : ((domains.data ?? []) as { id: string }[]).map((r) => r.id)),
  ]);
  if (!ids.size) return 0;
  const known = await db.from(T.sites).select("business_id").in("business_id", [...ids]);
  const have = new Set(((known.data ?? []) as { business_id: string }[]).map((r) => r.business_id));
  const fresh = [...ids].filter((id) => !have.has(id)).sort().slice(0, max);
  if (!fresh.length) return 0;
  const iso = now.toISOString();
  const { error } = await db.from(T.sites).upsert(
    fresh.map((business_id) => ({ business_id, dirty_at: iso, updated_at: iso })),
    { onConflict: "business_id", ignoreDuplicates: true }
  );
  return error ? 0 : fresh.length;
}

async function sweep(db: Db, businessId: string, now: Date): Promise<number> {
  const startIso = now.toISOString();
  const load = await loadDiscoverySite(businessId);
  const current = new Map<string, string>();
  if (load.live) {
    for (const p of websitePages(load.site, placeFacts)) current.set(`${load.site.canonicalOrigin}${p.path === "/" ? "/" : p.path}`, p.fingerprint);
  }
  const existing = await db.from(T.urls).select("url, fingerprint, removed, pending").eq("business_id", businessId).limit(20000);
  if (existing.error) throw new Error(existing.error.message);
  const changes = diffUrls((existing.data ?? []) as UrlRow[], current, startIso);
  for (let i = 0; i < changes.length; i += 500) {
    const { error } = await db.from(T.urls).upsert(
      changes.slice(i, i + 500).map((c) => ({ business_id: businessId, ...c })),
      { onConflict: "business_id,url" }
    );
    if (error) throw new Error(error.message);
  }
  await db
    .from(T.sites)
    .update({
      canonical_origin: load.live ? load.site.canonicalOrigin : null,
      last_swept_at: startIso,
      updated_at: startIso,
      ...(load.live ? {} : { last_status: "not_live" }),
    })
    .eq("business_id", businessId);
  // Clear the dirty mark only if nothing newer arrived while sweeping.
  await db.from(T.sites).update({ dirty_at: null }).eq("business_id", businessId).lte("dirty_at", startIso);
  return changes.length;
}

async function keyFor(db: Db, businessId: string, hostname: string): Promise<string | null> {
  const got = await db.from(T.keys).select("indexnow_key, business_id").eq("hostname", hostname).maybeSingle();
  const row = got.data as { indexnow_key: string; business_id: string } | null;
  if (row) return row.business_id === businessId ? row.indexnow_key : null;
  const key = generateIndexNowKey();
  const ins = await db.from(T.keys).insert({ hostname, business_id: businessId, indexnow_key: key });
  if (!ins.error) return key;
  const again = await db.from(T.keys).select("indexnow_key, business_id").eq("hostname", hostname).maybeSingle();
  const r2 = again.data as { indexnow_key: string; business_id: string } | null;
  return r2 && r2.business_id === businessId ? r2.indexnow_key : null;
}

/** A hostname is only notified while the platform still serves it for THIS business. */
async function hostBelongsTo(hostname: string, businessId: string): Promise<boolean> {
  try {
    const r = await resolveRequestHost({ hostname, pathname: "/", pathCookie: null });
    return r.kind === "tenant" && r.business?.id === businessId && r.source !== "listing_domain";
  } catch {
    return false;
  }
}

function statusFor(o: IndexNowOutcome): string {
  if (o.kind === "accepted") return "ok";
  if (o.kind === "transient") return o.status === 429 ? "rate_limited" : "retrying";
  if (o.kind === "config") return o.status === 403 ? "key_error" : "config_error";
  return "error";
}

async function submitSite(db: Db, businessId: string, now: Date, opts: DiscoveryRunOptions, budget: { left: number }, result: DiscoveryRunResult) {
  const site = await db.from(T.sites).select("attempts, next_attempt_at").eq("business_id", businessId).maybeSingle();
  const s = site.data as { attempts: number; next_attempt_at: string | null } | null;
  if (s?.next_attempt_at && Date.parse(s.next_attempt_at) > now.getTime()) return;
  const hostsRes = await db.from(T.urls).select("hostname").eq("business_id", businessId).eq("pending", true).limit(5000);
  const hosts = [...new Set(((hostsRes.data ?? []) as { hostname: string }[]).map((r) => r.hostname))];
  for (const hostname of hosts) {
    if (budget.left <= 0) return;
    const nowIso = now.toISOString();
    const drop = async (reason: string) => {
      await db.from(T.urls).update({ pending: false }).eq("business_id", businessId).eq("hostname", hostname).eq("pending", true);
      await db.from(T.log).insert({ business_id: businessId, hostname, url_count: 0, status_code: null, outcome: "skipped", detail: reason });
      result.skipped.push(`${hostname}: ${reason}`);
    };
    if (!isSubmittableHost(hostname)) {
      await drop("host is not a public production hostname");
      continue;
    }
    if (!(await hostBelongsTo(hostname, businessId))) {
      await drop("hostname no longer served for this website");
      continue;
    }
    const pending = await db.from(T.urls).select("url").eq("business_id", businessId).eq("hostname", hostname).eq("pending", true).order("url").limit(INDEXNOW_BATCH_MAX);
    const urls = ((pending.data ?? []) as { url: string }[]).map((r) => r.url);
    if (!urls.length) continue;
    if (!opts.submit) {
      result.skipped.push(`${hostname}: ${urls.length} pending (submission disabled in this environment)`);
      continue;
    }
    const key = await keyFor(db, businessId, hostname);
    if (!key) {
      await drop("hostname key belongs to another business");
      continue;
    }
    budget.left -= 1;
    result.requests += 1;
    const outcome = await submitIndexNow({ hostname, key, urls }, opts.fetchImpl);
    const attempts = outcome.kind === "accepted" ? 0 : (s?.attempts ?? 0) + 1;
    await db.from(T.log).insert({
      business_id: businessId,
      hostname,
      url_count: urls.length,
      status_code: outcome.status,
      outcome: outcome.kind,
      detail: outcome.kind === "accepted" ? null : outcome.detail.slice(0, 300),
    });
    if (outcome.kind === "accepted") {
      result.accepted += urls.length;
      await db.from(T.urls).update({ pending: false, submitted_at: nowIso }).eq("business_id", businessId).in("url", urls);
      await db.from(T.sites).update({ last_submitted_at: nowIso, last_status: "ok", last_status_code: outcome.status, last_error: null, attempts: 0, next_attempt_at: null, updated_at: nowIso }).eq("business_id", businessId);
      continue;
    }
    result.failed += urls.length;
    if (outcome.kind === "rejected" || (outcome.kind === "config" && attempts >= MAX_CONFIG_ATTEMPTS)) {
      // Never retry the same batch forever: the next real content change queues the URLs again.
      await db.from(T.urls).update({ pending: false }).eq("business_id", businessId).in("url", urls);
    }
    const wait = outcome.kind === "config" ? Math.max(CONFIG_MIN_RETRY_MS, backoffMs(attempts)) : backoffMs(attempts, outcome.kind === "transient" ? outcome.retryAfterSec : null);
    await db
      .from(T.sites)
      .update({
        last_status: statusFor(outcome),
        last_status_code: outcome.status,
        last_error: outcome.detail.slice(0, 300),
        attempts,
        next_attempt_at: new Date(now.getTime() + wait).toISOString(),
        updated_at: nowIso,
      })
      .eq("business_id", businessId);
    return; // back off the whole site after a failure
  }
}

/** Step 4: resubmit sitemaps to Google for connected websites with changes since the last send. */
async function notifyGoogle(db: Db, now: Date, max: number): Promise<number> {
  const conns = await db
    .from("search_console_connections")
    .select("business_id, sitemap_submitted_at")
    .in("status", ["connected", "limited"])
    .eq("sitemap_status", "submitted")
    .limit(2000);
  if (conns.error || !conns.data?.length) return 0;
  const rows = (conns.data as { business_id: string; sitemap_submitted_at: string | null }[]).map((r) => ({ businessId: r.business_id, submittedAt: r.sitemap_submitted_at }));
  // One query: the newest content change per connected website within the last week.
  const since = new Date(now.getTime() - 7 * 86_400_000).toISOString();
  const changes = await db
    .from(T.urls)
    .select("business_id, content_changed_at")
    .in("business_id", rows.map((r) => r.businessId))
    .gt("content_changed_at", since)
    .order("content_changed_at", { ascending: false })
    .limit(5000);
  if (changes.error) return 0;
  const latest = new Map<string, string>();
  for (const r of (changes.data ?? []) as { business_id: string; content_changed_at: string }[]) if (!latest.has(r.business_id)) latest.set(r.business_id, r.content_changed_at);
  let sent = 0;
  for (const businessId of googleResubmitsDue(rows, latest, now).slice(0, max)) {
    try {
      const r = await submitWebsiteSitemap(businessId, { force: true });
      if (r.status === "submitted") sent++;
      else console.warn("[discovery] google sitemap not submitted", businessId, r.reason ?? r.status);
    } catch (err) {
      console.error("[discovery] google sitemap failed", businessId, err instanceof Error ? err.message : err);
    }
  }
  return sent;
}

export async function runSearchDiscovery(opts: DiscoveryRunOptions): Promise<DiscoveryRunResult> {
  const now = opts.now ?? new Date();
  const result: DiscoveryRunResult = { available: true, enrolled: 0, swept: 0, changedUrls: 0, requests: 0, accepted: 0, failed: 0, googleSitemaps: 0, skipped: [] };
  const db = await createServiceClient();
  const probe = await db.from(T.sites).select("business_id").limit(1);
  if (probe.error) {
    if (isMissingTableError(probe.error)) return { ...result, available: false };
    throw new Error(probe.error.message);
  }

  result.enrolled = await enroll(db, now, opts.maxEnroll ?? 15);

  // Dirty sites first, then the least recently swept (daily re-check).
  const maxSites = opts.maxSites ?? 6;
  const dirty = await db.from(T.sites).select("business_id").not("dirty_at", "is", null).order("dirty_at").limit(maxSites);
  const ids = ((dirty.data ?? []) as { business_id: string }[]).map((r) => r.business_id);
  if (ids.length < maxSites) {
    const stale = await db
      .from(T.sites)
      .select("business_id")
      .or(`last_swept_at.is.null,last_swept_at.lt.${new Date(now.getTime() - RESWEEP_MS).toISOString()}`)
      .order("last_swept_at", { ascending: true, nullsFirst: true })
      .limit(maxSites - ids.length);
    for (const r of (stale.data ?? []) as { business_id: string }[]) if (!ids.includes(r.business_id)) ids.push(r.business_id);
  }
  for (const id of ids) {
    if (!(await claim(db, id, now))) continue;
    try {
      result.changedUrls += await sweep(db, id, now);
      result.swept += 1;
    } catch (err) {
      console.error("[discovery] sweep failed", id, err instanceof Error ? err.message : err);
    } finally {
      await release(db, id);
    }
  }

  // Submit pending URLs (bounded).
  const budget = { left: opts.maxRequests ?? 20 };
  const pendingSites = await db.from(T.urls).select("business_id").eq("pending", true).limit(2000);
  const siteIds = [...new Set(((pendingSites.data ?? []) as { business_id: string }[]).map((r) => r.business_id))];
  for (const id of siteIds) {
    if (budget.left <= 0) break;
    if (!(await claim(db, id, now))) continue;
    try {
      await submitSite(db, id, now, opts, budget, result);
    } catch (err) {
      console.error("[discovery] submit failed", id, err instanceof Error ? err.message : err);
    } finally {
      await release(db, id);
    }
  }

  if (opts.notifyGoogle) result.googleSitemaps = await notifyGoogle(db, now, opts.maxGoogle ?? 5);

  // Retention.
  await db.from(T.log).delete().lt("created_at", new Date(now.getTime() - 60 * 86_400_000).toISOString());
  await db.from(T.urls).delete().eq("removed", true).eq("pending", false).lt("submitted_at", new Date(now.getTime() - 30 * 86_400_000).toISOString());
  return result;
}

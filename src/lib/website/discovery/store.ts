/**
 * Search discovery state (migration v147). Every function tolerates the migration not being
 * applied yet: it does nothing / returns null, and websites keep working exactly as before.
 */
import { createServiceClient } from "@/lib/supabase/server";

export const DISCOVERY_TABLES = {
  sites: "website_discovery_sites",
  keys: "website_discovery_keys",
  urls: "website_discovery_urls",
  log: "website_discovery_log",
} as const;

export function isMissingTableError(error: { code?: string; message?: string } | null | undefined): boolean {
  if (!error) return false;
  return error.code === "42P01" || error.code === "PGRST205" || /does not exist|could not find the table/i.test(error.message ?? "");
}

/**
 * Public content of this business's website may have changed (Save Website, portfolio publish /
 * remove, domain change…). One small upsert; the worker re-checks fingerprints and only notifies
 * search engines about pages whose public content actually changed. Never throws.
 */
export async function markWebsiteDiscoveryDirty(businessId: string): Promise<void> {
  try {
    const db = await createServiceClient();
    const now = new Date().toISOString();
    const { error } = await db.from(DISCOVERY_TABLES.sites).upsert({ business_id: businessId, dirty_at: now, updated_at: now }, { onConflict: "business_id" });
    if (error && !isMissingTableError(error)) console.warn("[discovery] mark dirty failed:", error.message);
  } catch (err) {
    console.warn("[discovery] mark dirty failed:", err instanceof Error ? err.message : err);
  }
}

/**
 * "Request indexing for all pages": queue every current URL of this website for IndexNow again.
 * Existing URLs are marked pending; the dirty mark makes the next worker run (every 10 minutes)
 * re-sweep the site first, which also adds any page not tracked yet. Returns the number of URLs
 * re-queued, or null when discovery isn't available (migration v147 missing).
 */
export async function queueAllForIndexNow(businessId: string): Promise<number | null> {
  try {
    const db = await createServiceClient();
    const { data, error } = await db.from(DISCOVERY_TABLES.urls).update({ pending: true }).eq("business_id", businessId).eq("removed", false).select("url");
    if (error) return isMissingTableError(error) ? null : 0;
    await markWebsiteDiscoveryDirty(businessId);
    return (data ?? []).length;
  } catch {
    return null;
  }
}

/** path → last content change, for the sitemap's <lastmod> (null when unavailable). */
export async function loadContentChangedAt(businessId: string, origin: string): Promise<Map<string, string> | null> {
  try {
    const db = await createServiceClient();
    const { data, error } = await db
      .from(DISCOVERY_TABLES.urls)
      .select("url, content_changed_at")
      .eq("business_id", businessId)
      .eq("removed", false)
      .like("url", `${origin}/%`)
      .limit(20000);
    if (error) return null;
    const out = new Map<string, string>();
    for (const r of (data ?? []) as { url: string; content_changed_at: string }[]) out.set(r.url.slice(origin.length) || "/", r.content_changed_at);
    return out;
  } catch {
    return null;
  }
}

/** The IndexNow key for a hostname, if this hostname belongs to that business (key file route). */
export async function lookupIndexNowKey(hostname: string, key: string): Promise<{ businessId: string } | null> {
  try {
    const db = await createServiceClient();
    const { data, error } = await db.from(DISCOVERY_TABLES.keys).select("business_id").eq("hostname", hostname).eq("indexnow_key", key).maybeSingle();
    if (error || !data) return null;
    return { businessId: (data as { business_id: string }).business_id };
  } catch {
    return null;
  }
}

export type DiscoveryStatus = {
  available: boolean;
  canonicalOrigin: string | null;
  keyConfigured: boolean;
  lastSweptAt: string | null;
  lastSubmittedAt: string | null;
  lastStatus: string | null;
  nextAttemptAt: string | null;
  pendingCount: number;
  dirty: boolean;
  urlCount: number;
};

export async function loadDiscoveryStatus(businessId: string): Promise<DiscoveryStatus> {
  const empty: DiscoveryStatus = { available: false, canonicalOrigin: null, keyConfigured: false, lastSweptAt: null, lastSubmittedAt: null, lastStatus: null, nextAttemptAt: null, pendingCount: 0, dirty: false, urlCount: 0 };
  try {
    const db = await createServiceClient();
    const site = await db.from(DISCOVERY_TABLES.sites).select("canonical_origin, dirty_at, last_swept_at, last_submitted_at, last_status, next_attempt_at").eq("business_id", businessId).maybeSingle();
    if (site.error) return empty;
    const s = (site.data ?? null) as { canonical_origin: string | null; dirty_at: string | null; last_swept_at: string | null; last_submitted_at: string | null; last_status: string | null; next_attempt_at: string | null } | null;
    const [pending, total, keys] = await Promise.all([
      db.from(DISCOVERY_TABLES.urls).select("url", { count: "exact", head: true }).eq("business_id", businessId).eq("pending", true),
      db.from(DISCOVERY_TABLES.urls).select("url", { count: "exact", head: true }).eq("business_id", businessId).eq("removed", false),
      s?.canonical_origin
        ? db.from(DISCOVERY_TABLES.keys).select("hostname").eq("business_id", businessId).eq("hostname", new URL(s.canonical_origin).hostname).limit(1)
        : Promise.resolve({ data: [] as unknown[], error: null }),
    ]);
    return {
      available: true,
      canonicalOrigin: s?.canonical_origin ?? null,
      keyConfigured: Boolean((keys.data ?? []).length),
      lastSweptAt: s?.last_swept_at ?? null,
      lastSubmittedAt: s?.last_submitted_at ?? null,
      lastStatus: s?.last_status ?? null,
      nextAttemptAt: s?.next_attempt_at ?? null,
      pendingCount: pending.count ?? 0,
      dirty: Boolean(s?.dirty_at),
      urlCount: total.count ?? 0,
    };
  } catch {
    return empty;
  }
}

/**
 * Search Console connection rows + token access (server only).
 *
 * Every query goes through createTenantServiceClient(businessId), which stamps/filters
 * business_id, so a manipulated id can never reach another business's row. Tokens are
 * decrypted only inside accessTokenFor() and never returned to route handlers.
 */
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { createServiceClient } from "@/lib/supabase/server";
import {
  decryptSeoToken,
  encryptSeoToken,
  isPermanentOAuthFailure,
  OAuthError,
  redactSecrets,
  refreshSeoAccessToken,
  type FetchLike,
} from "@/lib/google-seo/oauth";
import type { PropertyType } from "@/lib/google-seo/property";

export type ConnectionStatus =
  | "disconnected"
  | "authorized"
  | "property_required"
  | "verification_pending"
  | "verification_failed"
  | "connected"
  | "limited"
  | "review_required"
  | "needs_reconnect";

export type ConnectionRow = {
  business_id: string;
  pending_oauth_nonce: string | null;
  pending_oauth_expires_at: string | null;
  connected_by: string | null;
  google_sub: string | null;
  google_email: string | null;
  scopes: string[] | null;
  access_token_ciphertext: string | null;
  refresh_token_ciphertext: string | null;
  token_expires_at: string | null;
  refresh_lock_until: string | null;
  status: ConnectionStatus;
  status_reason: string | null;
  property_url: string | null;
  property_type: PropertyType | null;
  permission_level: string | null;
  site_origin: string | null;
  verification_status: "none" | "not_needed" | "pending" | "verified" | "failed" | "unsupported";
  verification_error: string | null;
  verified_at: string | null;
  sitemap_url: string | null;
  sitemap_status: "none" | "submitted" | "failed" | "invalid" | "unavailable";
  sitemap_error: string | null;
  sitemap_submitted_at: string | null;
  sitemap_info: Record<string, unknown> | null;
  sitemap_attempts: number;
  sitemap_next_attempt_at: string | null;
  last_sync_at: string | null;
  last_sync_error: string | null;
  latest_data_date: string | null;
  first_data_date: string | null;
  sync_lock_until: string | null;
  sync_attempts: number;
  sync_next_attempt_at: string | null;
  manual_refresh_at: string | null;
  connected_at: string | null;
  updated_at: string;
};

export class SeoSetupRequiredError extends Error {
  constructor() {
    super("SEO & Visibility needs database migration v146.");
  }
}

export function isMissingTable(error: { code?: string; message?: string } | null | undefined): boolean {
  if (!error) return false;
  return error.code === "42P01" || error.code === "PGRST205" || error.code === "PGRST202" || /does not exist|schema cache/i.test(error.message ?? "");
}

export async function loadConnection(businessId: string): Promise<ConnectionRow | null> {
  const db = await createTenantServiceClient(businessId);
  const { data, error } = await db.from("search_console_connections").select("*").maybeSingle();
  if (error) {
    if (isMissingTable(error)) throw new SeoSetupRequiredError();
    throw new Error(redactSecrets(error.message));
  }
  return (data as ConnectionRow | null) ?? null;
}

export async function updateConnection(businessId: string, patch: Partial<ConnectionRow>): Promise<void> {
  const db = await createTenantServiceClient(businessId);
  const { error } = await db.from("search_console_connections").update(patch).eq("business_id", businessId);
  if (error) throw new Error(redactSecrets(error.message));
}

export async function upsertConnection(businessId: string, row: Partial<ConnectionRow>): Promise<void> {
  const db = await createTenantServiceClient(businessId);
  const { error } = await db.from("search_console_connections").upsert({ ...row, business_id: businessId });
  if (error) {
    if (isMissingTable(error)) throw new SeoSetupRequiredError();
    throw new Error(redactSecrets(error.message));
  }
}

export async function markNeedsReconnect(businessId: string, reason: string): Promise<void> {
  await updateConnection(businessId, { status: "needs_reconnect", status_reason: redactSecrets(reason) });
}

/** Statuses where a Google token exists and background work may use it. */
export function hasUsableGrant(row: ConnectionRow | null): row is ConnectionRow {
  return Boolean(row && row.refresh_token_ciphertext && row.status !== "disconnected" && row.status !== "needs_reconnect");
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * A valid access token for this business's Search Console grant.
 * Refresh is serialized with a 30s lease (refresh_lock_until) so concurrent workers don't race
 * Google's token endpoint; a refresh response without refresh_token keeps the stored one.
 * Permanent failures (invalid_grant: revoked / expired testing-mode token) → needs_reconnect.
 */
export async function accessTokenFor(
  businessId: string,
  transport: FetchLike = fetch
): Promise<{ ok: true; token: string; row: ConnectionRow } | { ok: false; reason: "not_connected" | "needs_reconnect" | "temporary" }> {
  for (let attempt = 0; attempt < 3; attempt++) {
    const row = await loadConnection(businessId);
    if (!row || !row.refresh_token_ciphertext || row.status === "disconnected") return { ok: false, reason: "not_connected" };
    if (row.status === "needs_reconnect") return { ok: false, reason: "needs_reconnect" };
    const exp = row.token_expires_at ? Date.parse(row.token_expires_at) : 0;
    if (row.access_token_ciphertext && exp > Date.now() + 90_000) {
      try {
        return { ok: true, token: decryptSeoToken(row.access_token_ciphertext), row };
      } catch {
        // fall through to refresh
      }
    }
    // Acquire the refresh lease.
    const db = await createTenantServiceClient(businessId);
    const nowIso = new Date().toISOString();
    const { data: leased } = await db
      .from("search_console_connections")
      .update({ refresh_lock_until: new Date(Date.now() + 30_000).toISOString() })
      .eq("business_id", businessId)
      .or(`refresh_lock_until.is.null,refresh_lock_until.lt.${nowIso}`)
      .select("business_id");
    if (!leased?.length) {
      await sleep(1200);
      continue; // someone else is refreshing; re-read
    }
    try {
      const refreshed = await refreshSeoAccessToken(decryptSeoToken(row.refresh_token_ciphertext), transport);
      const patch: Partial<ConnectionRow> = {
        access_token_ciphertext: encryptSeoToken(refreshed.accessToken),
        token_expires_at: refreshed.expiresAt,
        refresh_lock_until: null,
      };
      if (refreshed.refreshToken) patch.refresh_token_ciphertext = encryptSeoToken(refreshed.refreshToken);
      await updateConnection(businessId, patch);
      return { ok: true, token: refreshed.accessToken, row: { ...row, ...patch } };
    } catch (err) {
      await updateConnection(businessId, { refresh_lock_until: null }).catch(() => {});
      const code = err instanceof OAuthError ? err.code : undefined;
      if (isPermanentOAuthFailure(code)) {
        await markNeedsReconnect(businessId, "Google access was removed or expired. Reconnect to continue.");
        return { ok: false, reason: "needs_reconnect" };
      }
      return { ok: false, reason: "temporary" };
    }
  }
  return { ok: false, reason: "temporary" };
}

// ── Quota ───────────────────────────────────────────────────────────────────

/** Google quotas reset at midnight Pacific Time. */
export function pacificDay(d = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
}

/**
 * Atomically reserve `n` units from a daily budget (google_api_quota_take). Returns false when
 * the budget is spent — or when the function is missing, so nothing runs unmetered.
 */
export async function takeQuota(bucket: string, limit: number, n = 1): Promise<boolean> {
  const raw = await createServiceClient();
  const { data, error } = await raw.rpc("google_api_quota_take", { p_bucket: bucket.slice(0, 200), p_day: pacificDay(), p_limit: limit, p_n: n });
  if (error) return false;
  return data === true;
}

export async function quotaUsed(buckets: string[]): Promise<Record<string, number>> {
  const raw = await createServiceClient();
  const { data } = await raw.from("google_api_quota_usage").select("bucket, used").eq("day", pacificDay()).in("bucket", buckets);
  const out: Record<string, number> = {};
  for (const r of (data ?? []) as { bucket: string; used: number }[]) out[r.bucket] = r.used;
  return out;
}

/** Stable short id for a property in quota bucket names (no raw URLs in keys). */
export function propertyKey(siteUrl: string): string {
  let h = 2166136261;
  for (let i = 0; i < siteUrl.length; i++) {
    h ^= siteUrl.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

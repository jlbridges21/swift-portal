/**
 * gbp_connections rows, token access, the Google-content cache and the change log (server only).
 *
 * Every query goes through createTenantServiceClient(businessId), which stamps/filters
 * business_id, so a manipulated id can never reach another business's rows. Tokens are decrypted
 * only inside gbpAccessToken() and never returned to route handlers or the browser.
 */
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { createServiceClient } from "@/lib/supabase/server";
import { isPermanentOAuthFailure, OAuthError, redactSecrets, type FetchLike } from "@/lib/google-seo/oauth";
import { isMissingTable, takeQuota } from "@/lib/google-seo/store";
import { decryptGbpToken, encryptGbpToken, refreshGbpToken } from "@/lib/google-business-profile/oauth";
import { GBP_CONTENT_MAX_DAYS, gbpBudgets } from "@/lib/google-business-profile/config";

export type GbpStatus = "disconnected" | "authorized" | "connected" | "needs_reconnect" | "api_unavailable";

export type GbpConnectionRow = {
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
  status: GbpStatus;
  status_reason: string | null;
  account_name: string | null;
  location_name: string | null;
  location_title: string | null;
  connected_at: string | null;
  location_selected_at: string | null;
  last_refresh_at: string | null;
  last_refresh_error: string | null;
  manual_refresh_at: string | null;
  updated_at: string;
};

export class GbpSetupRequiredError extends Error {
  constructor() {
    super("Google Business Profile management needs database migration v148.");
  }
}

export async function loadGbpConnection(businessId: string): Promise<GbpConnectionRow | null> {
  const db = await createTenantServiceClient(businessId);
  const { data, error } = await db.from("gbp_connections").select("*").maybeSingle();
  if (error) {
    if (isMissingTable(error)) throw new GbpSetupRequiredError();
    throw new Error(redactSecrets(error.message));
  }
  return (data as GbpConnectionRow | null) ?? null;
}

export async function updateGbpConnection(businessId: string, patch: Partial<GbpConnectionRow>): Promise<void> {
  const db = await createTenantServiceClient(businessId);
  const { error } = await db.from("gbp_connections").update(patch).eq("business_id", businessId);
  if (error) throw new Error(redactSecrets(error.message));
}

export async function upsertGbpConnection(businessId: string, row: Partial<GbpConnectionRow>): Promise<void> {
  const db = await createTenantServiceClient(businessId);
  const { error } = await db.from("gbp_connections").upsert({ ...row, business_id: businessId });
  if (error) {
    if (isMissingTable(error)) throw new GbpSetupRequiredError();
    throw new Error(redactSecrets(error.message));
  }
}

/** A token exists and the owner hasn't lost access. */
export function hasGbpGrant(row: GbpConnectionRow | null): row is GbpConnectionRow {
  return Boolean(row && row.refresh_token_ciphertext && row.status !== "disconnected" && row.status !== "needs_reconnect");
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export type GbpTokenResult = { ok: true; token: string; row: GbpConnectionRow } | { ok: false; reason: "not_connected" | "needs_reconnect" | "temporary" };

/** Valid access token (30s refresh lease; invalid_grant → needs_reconnect, never retried). */
export async function gbpAccessToken(businessId: string, transport: FetchLike = fetch): Promise<GbpTokenResult> {
  for (let attempt = 0; attempt < 3; attempt++) {
    const row = await loadGbpConnection(businessId);
    if (!row || !row.refresh_token_ciphertext || row.status === "disconnected") return { ok: false, reason: "not_connected" };
    if (row.status === "needs_reconnect") return { ok: false, reason: "needs_reconnect" };
    const exp = row.token_expires_at ? Date.parse(row.token_expires_at) : 0;
    if (row.access_token_ciphertext && exp > Date.now() + 90_000) {
      try {
        return { ok: true, token: decryptGbpToken(row.access_token_ciphertext), row };
      } catch {
        // fall through to refresh
      }
    }
    const db = await createTenantServiceClient(businessId);
    const nowIso = new Date().toISOString();
    const { data: leased } = await db
      .from("gbp_connections")
      .update({ refresh_lock_until: new Date(Date.now() + 30_000).toISOString() })
      .eq("business_id", businessId)
      .or(`refresh_lock_until.is.null,refresh_lock_until.lt.${nowIso}`)
      .select("business_id");
    if (!leased?.length) {
      await sleep(1200);
      continue;
    }
    try {
      const refreshed = await refreshGbpToken(decryptGbpToken(row.refresh_token_ciphertext), transport);
      const patch: Partial<GbpConnectionRow> = {
        access_token_ciphertext: encryptGbpToken(refreshed.accessToken),
        token_expires_at: refreshed.expiresAt,
        refresh_lock_until: null,
      };
      if (refreshed.refreshToken) patch.refresh_token_ciphertext = encryptGbpToken(refreshed.refreshToken);
      await updateGbpConnection(businessId, patch);
      return { ok: true, token: refreshed.accessToken, row: { ...row, ...patch } };
    } catch (err) {
      await updateGbpConnection(businessId, { refresh_lock_until: null }).catch(() => {});
      const code = err instanceof OAuthError ? err.code : undefined;
      if (isPermanentOAuthFailure(code)) {
        await updateGbpConnection(businessId, { status: "needs_reconnect", status_reason: "grant_revoked" });
        return { ok: false, reason: "needs_reconnect" };
      }
      return { ok: false, reason: "temporary" };
    }
  }
  return { ok: false, reason: "temporary" };
}

// ── Budgets ─────────────────────────────────────────────────────────────────

export type BudgetKind = "read" | "write";

function minuteStamp(d = new Date()): string {
  return d.toISOString().slice(0, 16);
}

/**
 * Reserve one request from every budget that applies (platform per-minute + per-day, business
 * per-day, and for writes the per-location per-minute edit limit). False = over budget.
 * Buckets never contain raw ids beyond the business UUID / numeric location id.
 */
export async function takeGbpBudget(businessId: string, kind: BudgetKind, locationName: string | null, n = 1): Promise<boolean> {
  const b = gbpBudgets();
  const minute = minuteStamp();
  const checks: [string, number][] = [
    [`gbp:platform:min:${minute}`, b.platformPerMinute],
    ["gbp:platform:day", b.platformPerDay],
    [`gbp:biz:${businessId}:${kind}`, kind === "read" ? b.readsPerBusinessPerDay : b.writesPerBusinessPerDay],
  ];
  if (kind === "write" && locationName) checks.push([`gbp:loc:${locationName.replace(/\D/g, "")}:w:${minute}`, b.writesPerLocationPerMinute]);
  for (const [bucket, limit] of checks) {
    if (!(await takeQuota(bucket, limit, n))) return false;
  }
  return true;
}

// ── Google-content cache (≤ 30 days, display only) ──────────────────────────

export type CacheHit<T> = { payload: T; fetchedAt: string; expiresAt: string };

export async function readGbpCache<T>(businessId: string, locationName: string, key: string, opts: { allowStale?: boolean } = {}): Promise<CacheHit<T> | null> {
  const db = await createTenantServiceClient(businessId);
  const { data, error } = await db.from("gbp_cache").select("payload, fetched_at, expires_at, location_name").eq("cache_key", key).maybeSingle();
  if (error || !data) return null;
  const r = data as { payload: T; fetched_at: string; expires_at: string; location_name: string };
  if (r.location_name !== locationName) return null;
  // allowStale: show the last copy while a refresh runs — still never past expires_at's hard cap.
  const hardCap = Date.parse(r.fetched_at) + GBP_CONTENT_MAX_DAYS * 86_400_000;
  if (Date.now() > hardCap) return null;
  if (!opts.allowStale && Date.parse(r.expires_at) < Date.now()) return null;
  return { payload: r.payload, fetchedAt: r.fetched_at, expiresAt: r.expires_at };
}

export async function writeGbpCache(businessId: string, locationName: string, key: string, payload: unknown, ttlMinutes: number): Promise<{ fetchedAt: string }> {
  const db = await createTenantServiceClient(businessId);
  const now = Date.now();
  const ttl = Math.min(ttlMinutes, GBP_CONTENT_MAX_DAYS * 24 * 60 - 1);
  const fetchedAt = new Date(now).toISOString();
  await db.from("gbp_cache").upsert(
    { cache_key: key, location_name: locationName, payload, fetched_at: fetchedAt, expires_at: new Date(now + ttl * 60_000).toISOString() },
    { onConflict: "business_id,cache_key" }
  );
  return { fetchedAt };
}

export async function deleteGbpCache(businessId: string, keyPrefix?: string): Promise<void> {
  const db = await createTenantServiceClient(businessId);
  if (keyPrefix) await db.from("gbp_cache").delete().like("cache_key", `${keyPrefix.replace(/[%_]/g, "")}%`);
  else await db.from("gbp_cache").delete().neq("cache_key", "");
}

/** Daily cleanup: Google-derived rows past expires_at or the 30-day cap, platform-wide. */
export async function pruneExpiredGbpCache(): Promise<number> {
  const raw = await createServiceClient();
  const cutoff = new Date(Date.now() - GBP_CONTENT_MAX_DAYS * 86_400_000).toISOString();
  // Keep stale copies for at most 3 days past expiry (shown as "last refreshed …"), never past the cap.
  const staleCutoff = new Date(Date.now() - 3 * 86_400_000).toISOString();
  const { data } = await raw.from("gbp_cache").delete().or(`expires_at.lt.${staleCutoff},fetched_at.lt.${cutoff}`).select("cache_key");
  return (data ?? []).length;
}

// ── Change log (owner-approved writes) ──────────────────────────────────────

export type ChangeAction =
  | "profile_update"
  | "review_reply"
  | "review_reply_delete"
  | "media_upload"
  | "media_delete"
  | "post_create"
  | "post_update"
  | "post_delete"
  | "place_action_create"
  | "place_action_delete";

/**
 * Records the approval BEFORE calling Google. The unique (business_id, idempotency_key) makes a
 * replayed or double-submitted approval fail here instead of writing to Google twice.
 */
export async function beginChange(
  businessId: string,
  input: { actorId: string; locationName: string; action: ChangeAction; target?: string | null; fields?: string[]; submitted?: unknown; consentText: string; idempotencyKey: string }
): Promise<{ ok: true; id: string } | { ok: false; reason: "duplicate" | "error" }> {
  const db = await createTenantServiceClient(businessId);
  const { data, error } = await db
    .from("gbp_change_log")
    .insert({
      actor_id: input.actorId,
      location_name: input.locationName,
      action: input.action,
      target: input.target?.slice(0, 300) ?? null,
      fields: (input.fields ?? []).slice(0, 30),
      submitted: input.submitted ?? null,
      consent_text: input.consentText.slice(0, 2000),
      idempotency_key: input.idempotencyKey,
    })
    .select("id")
    .maybeSingle();
  if (error) return { ok: false, reason: error.code === "23505" ? "duplicate" : "error" };
  return { ok: true, id: (data as { id: string }).id };
}

export async function finishChange(businessId: string, id: string, status: "succeeded" | "failed" | "pending_review", error?: string | null): Promise<void> {
  const db = await createTenantServiceClient(businessId);
  await db.from("gbp_change_log").update({ status, error: error ? redactSecrets(error).slice(0, 300) : null, completed_at: new Date().toISOString() }).eq("id", id);
}

export type ChangeLogEntry = { id: string; action: ChangeAction; target: string | null; fields: string[]; status: string; error: string | null; createdAt: string };

export async function recentChanges(businessId: string, limit = 20): Promise<ChangeLogEntry[]> {
  const db = await createTenantServiceClient(businessId);
  const { data } = await db.from("gbp_change_log").select("id, action, target, fields, status, error, created_at").order("created_at", { ascending: false }).limit(limit);
  return ((data ?? []) as { id: string; action: ChangeAction; target: string | null; fields: string[]; status: string; error: string | null; created_at: string }[]).map((r) => ({
    id: r.id,
    action: r.action,
    target: r.target,
    fields: r.fields ?? [],
    status: r.status,
    error: r.error,
    createdAt: r.created_at,
  }));
}

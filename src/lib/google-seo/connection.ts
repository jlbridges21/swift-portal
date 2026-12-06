/**
 * Search Console connection lifecycle: OAuth callback → property discovery → (automatic META
 * verification when no usable property exists) → sitemap submission → initial sync.
 * Plus custom-domain change detection and disconnect.
 *
 * Every step inspects Google's actual response; nothing is marked verified/submitted on assumption.
 */
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { getPlatformRootDomain } from "@/lib/site-metadata";
import { SCOPE_SITEVERIFICATION, SCOPE_VERIFY_ONLY, SCOPE_WEBMASTERS, searchConsoleClient } from "@/lib/google-seo/config";
import {
  decryptSeoToken,
  encryptSeoToken,
  exchangeSeoAuthCode,
  newPkce,
  OAUTH_STATE_TTL_MS,
  openOAuthState,
  redactSecrets,
  revokeSeoToken,
  sealOAuthState,
  searchConsoleAuthUrl,
  type FetchLike,
} from "@/lib/google-seo/oauth";
import {
  accessTokenFor,
  loadConnection,
  updateConnection,
  upsertConnection,
  type ConnectionRow,
} from "@/lib/google-seo/store";
import { addSite, getSite, getSitemap, getVerificationToken, GoogleApiError, insertVerification, listSites, submitSitemap } from "@/lib/google-seo/google-api";
import { matchProperties, urlPrefixPropertyFor, WRITE_PERMISSIONS, READ_PERMISSIONS, type PropertyCandidate } from "@/lib/google-seo/property";
import { loadWebsiteScope, type WebsiteScope } from "@/lib/google-seo/site-scope";
import { homepageHasToken, markVerificationToken, saveVerificationToken } from "@/lib/google-seo/verification-tokens";
import { safeFetchOwnUrl } from "@/lib/google-seo/safe-fetch";
import { checkLiveSitemap, sitemapUrlFor } from "@/lib/google-seo/sitemap-check";

// ── OAuth start / callback ───────────────────────────────────────────────────

export async function beginConnect(args: { businessId: string; userId: string; returnOrigin: string; loginHint?: string | null }): Promise<string> {
  const pkce = newPkce();
  const sealed = sealOAuthState({ businessId: args.businessId, userId: args.userId, returnOrigin: args.returnOrigin, verifier: pkce.verifier });
  const existing = await loadConnection(args.businessId);
  if (existing) {
    await updateConnection(args.businessId, { pending_oauth_nonce: sealed.nonce, pending_oauth_expires_at: new Date(sealed.exp).toISOString() });
  } else {
    await upsertConnection(args.businessId, { pending_oauth_nonce: sealed.nonce, pending_oauth_expires_at: new Date(sealed.exp).toISOString(), status: "disconnected" });
  }
  return searchConsoleAuthUrl({ state: sealed.state, challenge: pkce.challenge, loginHint: args.loginHint });
}

export type CallbackOutcome =
  | { ok: true; businessId: string; returnOrigin: string }
  | { ok: false; reason: string; businessId: string | null; returnOrigin: string | null };

/**
 * Validates state (sealed, unexpired, single-use nonce), exchanges the code (PKCE), checks the
 * granted scopes and stores the encrypted tokens. Property setup then runs in the background.
 */
export async function completeConnect(args: { state: string; code: string | null; error: string | null; transport?: FetchLike }): Promise<CallbackOutcome> {
  const st = openOAuthState(args.state);
  if (!st) return { ok: false, reason: "invalid_state", businessId: null, returnOrigin: null };
  const fail = (reason: string): CallbackOutcome => ({ ok: false, reason, businessId: st.businessId, returnOrigin: st.returnOrigin });

  const row = await loadConnection(st.businessId);
  // Single use: the nonce must be the one issued for this authorization, and is cleared now.
  if (!row || !row.pending_oauth_nonce || row.pending_oauth_nonce !== st.nonce || !row.pending_oauth_expires_at || Date.parse(row.pending_oauth_expires_at) < Date.now()) {
    return fail("invalid_state");
  }
  await updateConnection(st.businessId, { pending_oauth_nonce: null, pending_oauth_expires_at: null });

  if (args.error) return fail(args.error === "access_denied" ? "cancelled" : "google_error");
  if (!args.code) return fail("missing_code");

  let tokens;
  try {
    tokens = await exchangeSeoAuthCode(args.code, st.verifier, args.transport);
  } catch {
    return fail("exchange_failed");
  }

  const scopes = tokens.scopes;
  if (!scopes.includes(SCOPE_WEBMASTERS)) {
    // Granular consent: the user unticked Search Console access. Keep nothing.
    if (tokens.refreshToken) await revokeSeoToken(tokens.refreshToken, args.transport);
    await updateConnection(st.businessId, { status: row.refresh_token_ciphertext ? row.status : "disconnected", status_reason: "insufficient_scopes" });
    return fail("insufficient_scopes");
  }

  const sameAccount = Boolean(row.google_sub && tokens.sub && row.google_sub === tokens.sub);
  let refreshCipher = tokens.refreshToken ? encryptSeoToken(tokens.refreshToken) : null;
  // Never drop a valid stored refresh token just because Google omitted one this time.
  if (!refreshCipher && sameAccount && row.refresh_token_ciphertext) refreshCipher = row.refresh_token_ciphertext;
  if (!refreshCipher) return fail("no_refresh_token");

  const accountChanged = Boolean(row.google_sub && tokens.sub && row.google_sub !== tokens.sub);
  if (accountChanged) await clearGoogleDerivedData(st.businessId);

  await updateConnection(st.businessId, {
    connected_by: st.userId,
    google_sub: tokens.sub,
    google_email: tokens.email,
    scopes,
    access_token_ciphertext: encryptSeoToken(tokens.accessToken),
    refresh_token_ciphertext: refreshCipher,
    token_expires_at: tokens.expiresAt,
    refresh_lock_until: null,
    status: "authorized",
    status_reason: null,
    connected_at: new Date().toISOString(),
    ...(accountChanged || row.status === "disconnected"
      ? {
          property_url: null,
          property_type: null,
          permission_level: null,
          site_origin: null,
          verification_status: "none",
          verification_error: null,
          verified_at: null,
          sitemap_url: null,
          sitemap_status: "none",
          sitemap_error: null,
          sitemap_submitted_at: null,
          sitemap_info: null,
          last_sync_at: null,
          last_sync_error: null,
          latest_data_date: null,
          first_data_date: null,
        }
      : {}),
  });
  return { ok: true, businessId: st.businessId, returnOrigin: st.returnOrigin };
}

export function hasVerifyScope(row: Pick<ConnectionRow, "scopes">): boolean {
  const s = row.scopes ?? [];
  return s.includes(SCOPE_VERIFY_ONLY) || s.includes(SCOPE_SITEVERIFICATION);
}

// ── Property discovery + automatic verification ──────────────────────────────

export type SetupResult = { status: ConnectionRow["status"]; reason?: string | null; candidates?: PropertyCandidate[] };

function friendlyGoogleReason(err: unknown): string {
  if (err instanceof GoogleApiError) {
    if (err.kind === "auth") return "reconnect_required";
    if (err.kind === "permission") return "permission_denied";
    if (err.kind === "quota") return "rate_limited";
    if (err.kind === "transient") return "google_unavailable";
    return "google_rejected";
  }
  return "unexpected_error";
}

async function handleAuthError(businessId: string, err: unknown): Promise<boolean> {
  if (err instanceof GoogleApiError && err.kind === "auth") {
    await updateConnection(businessId, { status: "needs_reconnect", status_reason: "reconnect_required" });
    return true;
  }
  return false;
}

/** Google properties that can show this website (for the "Change property" picker). */
export async function listCandidateProperties(businessId: string, transport?: FetchLike): Promise<{ origin: string | null; candidates: PropertyCandidate[] }> {
  const scope = await loadWebsiteScope(businessId);
  const tok = await accessTokenFor(businessId, transport);
  if (!tok.ok || !scope.origin) return { origin: scope.origin, candidates: [] };
  const sites = await listSites({ token: tok.token, transport });
  return { origin: scope.origin, candidates: matchProperties(sites, scope.origin, getPlatformRootDomain()) };
}

/**
 * Automatic setup. Reuses an existing property the Google account can read for this exact
 * website; otherwise verifies the website with a META tag (when the website scope is safe) and
 * adds a URL-prefix property. Never creates a duplicate property.
 */
export async function runPropertySetup(businessId: string, opts: { siteUrl?: string; transport?: FetchLike } = {}): Promise<SetupResult> {
  const transport = opts.transport;
  const scope = await loadWebsiteScope(businessId);
  if (!scope.published || !scope.origin) {
    await updateConnection(businessId, { status: "property_required", status_reason: "website_not_published" });
    return { status: "property_required", reason: "website_not_published" };
  }
  const tok = await accessTokenFor(businessId, transport);
  if (!tok.ok) return { status: tok.reason === "needs_reconnect" ? "needs_reconnect" : "authorized", reason: tok.reason };
  const ctx = { token: tok.token, transport };

  let candidates: PropertyCandidate[];
  try {
    candidates = matchProperties(await listSites(ctx), scope.origin, getPlatformRootDomain());
  } catch (err) {
    if (await handleAuthError(businessId, err)) return { status: "needs_reconnect" };
    const reason = friendlyGoogleReason(err);
    await updateConnection(businessId, { status_reason: reason });
    return { status: tok.row.status, reason };
  }

  const usable = candidates.filter((c) => c.readable);
  const chosen = opts.siteUrl ? usable.find((c) => c.siteUrl === opts.siteUrl) : usable[0];
  if (opts.siteUrl && !chosen) return { status: tok.row.status, reason: "property_not_available", candidates };

  if (chosen) {
    await updateConnection(businessId, {
      property_url: chosen.siteUrl,
      property_type: chosen.type,
      permission_level: chosen.permissionLevel,
      site_origin: scope.origin,
      verification_status: "not_needed",
      verification_error: null,
      status: chosen.writable ? "connected" : "limited",
      status_reason: chosen.writable ? null : "restricted_permission",
    });
    if (chosen.writable) await submitWebsiteSitemap(businessId, { transport }).catch(() => {});
    return { status: chosen.writable ? "connected" : "limited", candidates };
  }

  return verifyWebsite(businessId, { scope, transport, candidates });
}

/** META-tag verification of the website's own origin, then sites.add. */
export async function verifyWebsite(
  businessId: string,
  opts: { scope?: WebsiteScope; transport?: FetchLike; candidates?: PropertyCandidate[] } = {}
): Promise<SetupResult> {
  const transport = opts.transport;
  const scope = opts.scope ?? (await loadWebsiteScope(businessId));
  if (!scope.published || !scope.origin) {
    await updateConnection(businessId, { status: "property_required", status_reason: "website_not_published" });
    return { status: "property_required", reason: "website_not_published" };
  }
  if (!scope.verification.ok) {
    await updateConnection(businessId, { status: "property_required", verification_status: "unsupported", status_reason: scope.verification.reason });
    return { status: "property_required", reason: scope.verification.reason };
  }
  const tok = await accessTokenFor(businessId, transport);
  if (!tok.ok) return { status: tok.reason === "needs_reconnect" ? "needs_reconnect" : "authorized", reason: tok.reason };
  if (!hasVerifyScope(tok.row)) {
    await updateConnection(businessId, { status: "verification_failed", verification_status: "failed", verification_error: "missing_verify_permission" });
    return { status: "verification_failed", reason: "missing_verify_permission" };
  }
  const ctx = { token: tok.token, transport };
  const identifier = scope.verification.identifier;
  const origin = scope.verification.origin;

  let token: string;
  try {
    const res = await getVerificationToken(ctx, identifier);
    token = await saveVerificationToken(businessId, origin, res.token);
  } catch (err) {
    if (await handleAuthError(businessId, err)) return { status: "needs_reconnect" };
    const reason = err instanceof GoogleApiError ? friendlyGoogleReason(err) : "token_rejected";
    await updateConnection(businessId, { status: "verification_failed", verification_status: "failed", verification_error: reason });
    return { status: "verification_failed", reason };
  }
  await updateConnection(businessId, { status: "verification_pending", verification_status: "pending", verification_error: null, site_origin: origin });

  // Pre-flight: is the tag live on the homepage yet? (Our own check is advisory — some hosts
  // challenge server-side fetches — Google's response below is what counts.)
  let liveSeen = false;
  for (let i = 0; i < 3 && !liveSeen; i++) {
    if (i) await new Promise((r) => setTimeout(r, 1500));
    const page = await safeFetchOwnUrl(`${origin}/`);
    liveSeen = page.ok && page.status === 200 && homepageHasToken(page.body, token);
  }

  try {
    await insertVerification(ctx, identifier);
  } catch (err) {
    if (await handleAuthError(businessId, err)) return { status: "needs_reconnect" };
    const reason = err instanceof GoogleApiError && err.kind === "invalid" ? (liveSeen ? "google_could_not_confirm" : "tag_not_found") : friendlyGoogleReason(err);
    await markVerificationToken(businessId, origin, token, "failed").catch(() => {});
    await updateConnection(businessId, { status: "verification_failed", verification_status: "failed", verification_error: reason });
    return { status: "verification_failed", reason };
  }
  await markVerificationToken(businessId, origin, token, "verified").catch(() => {});
  await updateConnection(businessId, { verification_status: "verified", verified_at: new Date().toISOString(), verification_error: null });

  // Add (or reuse) the URL-prefix property, then confirm Google reports access to it.
  const siteUrl = urlPrefixPropertyFor(origin);
  try {
    await addSite(ctx, siteUrl);
    const site = await getSite(ctx, siteUrl);
    if (!READ_PERMISSIONS.has(site.permissionLevel)) throw new GoogleApiError(403, "permission", "No access to the new property", null, null);
    const writable = WRITE_PERMISSIONS.has(site.permissionLevel);
    await updateConnection(businessId, {
      property_url: siteUrl,
      property_type: "url_prefix",
      permission_level: site.permissionLevel,
      site_origin: origin,
      status: writable ? "connected" : "limited",
      status_reason: writable ? null : "restricted_permission",
    });
    if (writable) await submitWebsiteSitemap(businessId, { transport }).catch(() => {});
    return { status: writable ? "connected" : "limited" };
  } catch (err) {
    if (await handleAuthError(businessId, err)) return { status: "needs_reconnect" };
    const reason = friendlyGoogleReason(err);
    await updateConnection(businessId, { status: "property_required", status_reason: `property_${reason}` });
    return { status: "property_required", reason };
  }
}

// ── Sitemap ──────────────────────────────────────────────────────────────────

const SITEMAP_BACKOFF_MIN = [30, 120, 480, 1440, 2880];

function sitemapInfoForStorage(info: Awaited<ReturnType<typeof getSitemap>>): Record<string, unknown> {
  return {
    lastSubmitted: info.lastSubmitted ?? null,
    lastDownloaded: info.lastDownloaded ?? null,
    isPending: info.isPending ?? null,
    warnings: Number(info.warnings ?? 0),
    errors: Number(info.errors ?? 0),
    submittedUrls: (info.contents ?? []).filter((c) => c.type === "web").reduce((n, c) => n + Number(c.submitted ?? 0), 0) || null,
  };
}

/**
 * Submit the website's canonical sitemap once per (property, sitemap URL). Without `force`, an
 * already-submitted sitemap only gets its status info refreshed. `force` resubmits — used by
 * "Request indexing for all pages" and by the discovery worker when public pages changed since the
 * last submission (at most hourly), so Google re-reads the updated <lastmod> values promptly.
 */
export async function submitWebsiteSitemap(businessId: string, opts: { force?: boolean; transport?: FetchLike } = {}): Promise<{ status: ConnectionRow["sitemap_status"]; reason?: string }> {
  const row = await loadConnection(businessId);
  if (!row?.property_url || !row.site_origin) return { status: "none", reason: "no_property" };
  if (!row.permission_level || !WRITE_PERMISSIONS.has(row.permission_level)) return { status: row.sitemap_status, reason: "restricted_permission" };
  const scope = await loadWebsiteScope(businessId);
  if (!scope.origin || scope.origin !== row.site_origin) return { status: row.sitemap_status, reason: "origin_changed" };
  const sitemapUrl = sitemapUrlFor(scope.origin);
  const tok = await accessTokenFor(businessId, opts.transport);
  if (!tok.ok) return { status: row.sitemap_status, reason: tok.reason };
  const ctx = { token: tok.token, transport: opts.transport };

  if (!opts.force && row.sitemap_status === "submitted" && row.sitemap_url === sitemapUrl) {
    try {
      const info = await getSitemap(ctx, row.property_url, sitemapUrl);
      await updateConnection(businessId, { sitemap_info: sitemapInfoForStorage(info) });
    } catch {
      // info refresh is best-effort
    }
    return { status: "submitted" };
  }

  const check = await checkLiveSitemap(scope.origin);
  if (!check.ok) {
    const attempts = row.sitemap_attempts + 1;
    await updateConnection(businessId, {
      sitemap_url: sitemapUrl,
      sitemap_status: check.problem === "unreachable" || check.problem === "bad_status" ? "unavailable" : "invalid",
      sitemap_error: check.detail,
      sitemap_attempts: attempts,
      sitemap_next_attempt_at: new Date(Date.now() + SITEMAP_BACKOFF_MIN[Math.min(attempts - 1, SITEMAP_BACKOFF_MIN.length - 1)]! * 60_000).toISOString(),
    });
    return { status: "invalid", reason: check.problem };
  }

  try {
    await submitSitemap(ctx, row.property_url, sitemapUrl);
    let info: Record<string, unknown> | null = null;
    try {
      info = sitemapInfoForStorage(await getSitemap(ctx, row.property_url, sitemapUrl));
    } catch {
      info = null;
    }
    await updateConnection(businessId, {
      sitemap_url: sitemapUrl,
      sitemap_status: "submitted",
      sitemap_error: null,
      sitemap_submitted_at: new Date().toISOString(),
      sitemap_info: info,
      sitemap_attempts: 0,
      sitemap_next_attempt_at: null,
    });
    return { status: "submitted" };
  } catch (err) {
    if (await handleAuthError(businessId, err)) return { status: row.sitemap_status, reason: "reconnect_required" };
    const permanent = err instanceof GoogleApiError && (err.kind === "permission" || err.kind === "invalid");
    const attempts = row.sitemap_attempts + 1;
    await updateConnection(businessId, {
      sitemap_url: sitemapUrl,
      sitemap_status: "failed",
      sitemap_error: friendlyGoogleReason(err),
      sitemap_attempts: attempts,
      sitemap_next_attempt_at: permanent ? null : new Date(Date.now() + SITEMAP_BACKOFF_MIN[Math.min(attempts - 1, SITEMAP_BACKOFF_MIN.length - 1)]! * 60_000).toISOString(),
    });
    return { status: "failed", reason: friendlyGoogleReason(err) };
  }
}

// ── Custom domain changes ────────────────────────────────────────────────────

/**
 * When the canonical website address no longer matches the connected property's website, stop
 * showing that property's data as this website's and ask the owner to review. Domain properties
 * that still cover the new address just get re-scoped.
 */
export async function reconcileWebsiteAddress(businessId: string, row: ConnectionRow, scope: WebsiteScope): Promise<ConnectionRow> {
  if (!row.property_url || !row.site_origin || !scope.origin || row.site_origin === scope.origin) return row;
  if (row.status !== "connected" && row.status !== "limited") return row;
  if (row.property_type === "domain") {
    const still = matchProperties([{ siteUrl: row.property_url, permissionLevel: row.permission_level ?? "" }], scope.origin, getPlatformRootDomain());
    if (still.length) {
      const patch: Partial<ConnectionRow> = { site_origin: scope.origin, sitemap_status: "none", sitemap_url: null, sitemap_attempts: 0 };
      await updateConnection(businessId, patch);
      return { ...row, ...patch };
    }
  }
  const patch: Partial<ConnectionRow> = { status: "review_required", status_reason: "origin_changed" };
  await updateConnection(businessId, patch);
  return { ...row, ...patch };
}

// ── Disconnect ───────────────────────────────────────────────────────────────

/** Remove cached Google data for this business (reports + inspection results). */
export async function clearGoogleDerivedData(businessId: string): Promise<void> {
  const db = await createTenantServiceClient(businessId);
  await Promise.all([
    db.from("search_console_reports").delete().eq("business_id", businessId),
    db.from("search_console_inspections").delete().eq("business_id", businessId),
  ]);
}

/**
 * Stops all Search Console work for this business, deletes tokens and cached Google data, and
 * revokes the grant at Google (only with a dedicated OAuth client — a shared Calendar client's
 * grant is left alone so Calendar keeps working). Business Profile info, website settings and
 * published verification tags (the business's Google ownership) are untouched.
 */
export async function disconnectSearchConsole(businessId: string, transport?: FetchLike): Promise<{ revoked: boolean }> {
  const row = await loadConnection(businessId);
  let revoked = false;
  const client = searchConsoleClient();
  if (row?.refresh_token_ciphertext && client && !client.sharedWithCalendar) {
    try {
      revoked = await revokeSeoToken(decryptSeoToken(row.refresh_token_ciphertext), transport);
    } catch {
      revoked = false;
    }
  }
  await clearGoogleDerivedData(businessId);
  if (row) {
    await updateConnection(businessId, {
      status: "disconnected",
      status_reason: null,
      access_token_ciphertext: null,
      refresh_token_ciphertext: null,
      token_expires_at: null,
      refresh_lock_until: null,
      google_sub: null,
      google_email: null,
      scopes: [],
      property_url: null,
      property_type: null,
      permission_level: null,
      site_origin: null,
      verification_status: "none",
      verification_error: null,
      verified_at: null,
      sitemap_url: null,
      sitemap_status: "none",
      sitemap_error: null,
      sitemap_submitted_at: null,
      sitemap_info: null,
      sitemap_attempts: 0,
      sitemap_next_attempt_at: null,
      last_sync_at: null,
      last_sync_error: null,
      latest_data_date: null,
      first_data_date: null,
      sync_lock_until: null,
      sync_attempts: 0,
      sync_next_attempt_at: null,
      pending_oauth_nonce: null,
      pending_oauth_expires_at: null,
    });
  }
  return { revoked };
}

export const OAUTH_TTL_MINUTES = OAUTH_STATE_TTL_MS / 60_000;
export { redactSecrets };

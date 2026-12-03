/**
 * Business Profile connection lifecycle + profile read / compare / approved write (server only).
 *
 * Principles:
 *   - The selected location is stored server-side; the browser never supplies account/location ids
 *     for reads or writes (selection re-checks the id against Google's own list for this grant).
 *   - Writes require an explicit approval (consent text + idempotency key), are logged before Google
 *     is called, use an updateMask containing only the approved fields, and are rejected when
 *     Google's current value no longer matches what the owner reviewed (stale approval).
 *   - Nothing Google changes is ever reverted automatically; nothing is written in the background.
 */
import { createHash, randomBytes } from "node:crypto";
import { revokeSeoToken, type FetchLike } from "@/lib/google-seo/oauth";
import { newPkce } from "@/lib/google-seo/oauth";
import { getAppSettings, saveAppSettings } from "@/lib/app-settings";
import { customerBusinessName } from "@/lib/google-business-profile/business-name";
import { loadWebsiteScope } from "@/lib/google-seo/site-scope";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { loadBusinessProfile, saveBusinessProfile } from "@/lib/google-business-profile/store";
import { validateProfileUrl, validateReviewUrl } from "@/lib/google-business-profile/links";
import { GBP_CACHE_TTL_MIN, GBP_MANUAL_REFRESH_COOLDOWN_MIN, gbpClient, gbpConfigured, SCOPE_BUSINESS_MANAGE } from "@/lib/google-business-profile/config";
import { decryptGbpToken, encryptGbpToken, exchangeGbpCode, gbpAuthUrl, openGbpState, sealGbpState } from "@/lib/google-business-profile/oauth";
import {
  beginChange,
  deleteGbpCache,
  finishChange,
  gbpAccessToken,
  loadGbpConnection,
  readGbpCache,
  takeGbpBudget,
  updateGbpConnection,
  upsertGbpConnection,
  writeGbpCache,
  type BudgetKind,
  type GbpConnectionRow,
} from "@/lib/google-business-profile/connection-store";
import * as api from "@/lib/google-business-profile/api";
import { buildPatch, describeChange, fieldDigests, normArea, profileView, validateChange, type ApprovedChange } from "@/lib/google-business-profile/model";
import type { GbpConnectionView, GbpProfileView, LocationChoice, SyncField } from "@/lib/google-business-profile/types";
import { placesLookupAvailable } from "@/lib/google-business-profile/api";

// ── Results ─────────────────────────────────────────────────────────────────

export type GbpFailCode =
  | "not_configured"
  | "not_connected"
  | "no_location"
  | "needs_reconnect"
  | "api_disabled"
  | "api_not_approved"
  | "permission"
  | "quota"
  | "budget"
  | "transient"
  | "invalid"
  | "not_found"
  | "stale"
  | "duplicate"
  | "not_eligible";

export type GbpFail = { ok: false; code: GbpFailCode; message: string };

export const FAIL_MESSAGES: Record<GbpFailCode, string> = {
  not_configured: "Google Business Profile management isn’t available yet.",
  not_connected: "Connect your Google Business Profile first.",
  no_location: "Choose which Business Profile to manage first.",
  needs_reconnect: "Google access expired or was removed. Reconnect your Google account to continue.",
  api_disabled: "Google’s Business Profile API isn’t enabled for ShootPortal yet. Your profile wasn’t changed.",
  api_not_approved: "Google hasn’t approved ShootPortal’s Business Profile access yet. Your profile wasn’t changed.",
  permission: "This Google account no longer has permission to manage that Business Profile.",
  quota: "Google is limiting requests right now. Please try again in a minute.",
  budget: "You’ve reached today’s limit for Google requests from ShootPortal. Please try again later.",
  transient: "Google didn’t respond. Please try again.",
  invalid: "Google didn’t accept that change.",
  not_found: "Google couldn’t find that item — it may have been removed.",
  stale: "This information changed on Google since you reviewed it. Review the latest values and approve again.",
  duplicate: "That change was already submitted.",
  not_eligible: "That item can’t be published.",
};

export function fail(code: GbpFailCode, message?: string): GbpFail {
  return { ok: false, code, message: message ?? FAIL_MESSAGES[code] };
}

/** Map a Google error to a result; side effects keep the connection state honest. */
export async function googleFail(businessId: string, err: unknown): Promise<GbpFail> {
  const s = api.gbpErrorState(err);
  if (s === "auth") {
    await updateGbpConnection(businessId, { status: "needs_reconnect", status_reason: "reconnect_required" }).catch(() => {});
    return fail("needs_reconnect");
  }
  if (s === "api_disabled" || s === "api_not_approved") {
    await updateGbpConnection(businessId, { status_reason: s }).catch(() => {});
    return fail(s);
  }
  if (s === "invalid") {
    const msg = err instanceof api.GoogleApiError ? err.message : "";
    return fail("invalid", msg ? `Google didn’t accept that change: ${msg.slice(0, 220)}` : undefined);
  }
  if (s === "permission") return fail("permission");
  if (s === "not_found") return fail("not_found");
  if (s === "quota") return fail("quota");
  return fail("transient");
}

export type GbpCtx = { businessId: string; row: GbpConnectionRow; token: string; locationName: string; accountName: string; parent: string; transport?: FetchLike };

/** Connected + location selected + budget reserved. */
export async function gbpCtx(businessId: string, kind: BudgetKind, opts: { transport?: FetchLike; cost?: number } = {}): Promise<{ ok: true; ctx: GbpCtx } | GbpFail> {
  if (!gbpConfigured(businessId)) return fail("not_configured");
  const tok = await gbpAccessToken(businessId, opts.transport);
  if (!tok.ok) return fail(tok.reason === "needs_reconnect" ? "needs_reconnect" : tok.reason === "not_connected" ? "not_connected" : "transient");
  const row = tok.row;
  if (row.status !== "connected" || !row.location_name || !row.account_name) return fail("no_location");
  if (!(await takeGbpBudget(businessId, kind, row.location_name, opts.cost ?? 1))) return fail("budget");
  return { ok: true, ctx: { businessId, row, token: tok.token, locationName: row.location_name, accountName: row.account_name, parent: api.v4Parent(row.account_name, row.location_name), transport: opts.transport } };
}

export function apiCtx(c: GbpCtx): api.ApiCtx {
  return { token: c.token, transport: c.transport };
}

// ── Connection view ─────────────────────────────────────────────────────────

export function connectionView(row: GbpConnectionRow | null, setupRequired = false, businessId?: string): GbpConnectionView {
  const configured = gbpConfigured(row?.business_id ?? businessId);
  const refreshAt = row?.manual_refresh_at ? new Date(Date.parse(row.manual_refresh_at) + GBP_MANUAL_REFRESH_COOLDOWN_MIN * 60_000).toISOString() : null;
  let status: GbpConnectionView["status"] = setupRequired ? "setup_required" : row?.status ?? "disconnected";
  if (!configured && (!row || row.status === "disconnected")) status = "unavailable";
  if (row?.status === "connected" && (row.status_reason === "api_disabled" || row.status_reason === "api_not_approved")) status = "api_unavailable";
  return {
    configured,
    status,
    statusReason: row?.status_reason ?? null,
    email: row?.google_email ?? null,
    location: row?.location_name && row.account_name ? { name: row.location_name, accountName: row.account_name, title: row.location_title } : null,
    connectedAt: row?.connected_at ?? null,
    lastRefreshAt: row?.last_refresh_at ?? null,
    lastRefreshError: row?.last_refresh_error ?? null,
    refreshAvailableAt: refreshAt && Date.parse(refreshAt) > Date.now() ? refreshAt : null,
    canAddServiceAreas: placesLookupAvailable(),
  };
}

// ── OAuth ───────────────────────────────────────────────────────────────────

export async function beginGbpConnect(args: { businessId: string; userId: string; returnOrigin: string }): Promise<string> {
  const pkce = newPkce();
  const sealed = sealGbpState({ businessId: args.businessId, userId: args.userId, returnOrigin: args.returnOrigin, verifier: pkce.verifier });
  const existing = await loadGbpConnection(args.businessId);
  const patch = { pending_oauth_nonce: sealed.nonce, pending_oauth_expires_at: new Date(sealed.exp).toISOString() };
  if (existing) await updateGbpConnection(args.businessId, patch);
  else await upsertGbpConnection(args.businessId, { ...patch, status: "disconnected" });
  return gbpAuthUrl({ state: sealed.state, challenge: pkce.challenge, loginHint: existing?.google_email ?? null });
}

export type GbpCallbackOutcome = { ok: true; businessId: string; returnOrigin: string } | { ok: false; reason: string; businessId: string | null; returnOrigin: string | null };

export async function completeGbpConnect(args: { state: string; code: string | null; error: string | null; transport?: FetchLike }): Promise<GbpCallbackOutcome> {
  const st = openGbpState(args.state);
  if (!st) return { ok: false, reason: "invalid_state", businessId: null, returnOrigin: null };
  const failOut = (reason: string): GbpCallbackOutcome => ({ ok: false, reason, businessId: st.businessId, returnOrigin: st.returnOrigin });

  const row = await loadGbpConnection(st.businessId);
  if (!row || !row.pending_oauth_nonce || row.pending_oauth_nonce !== st.nonce || !row.pending_oauth_expires_at || Date.parse(row.pending_oauth_expires_at) < Date.now()) {
    return failOut("invalid_state");
  }
  await updateGbpConnection(st.businessId, { pending_oauth_nonce: null, pending_oauth_expires_at: null });

  if (args.error) return failOut(args.error === "access_denied" ? "cancelled" : "google_error");
  if (!args.code) return failOut("missing_code");

  let tokens;
  try {
    tokens = await exchangeGbpCode(args.code, st.verifier, args.transport);
  } catch {
    return failOut("exchange_failed");
  }
  if (!tokens.scopes.includes(SCOPE_BUSINESS_MANAGE)) {
    if (tokens.refreshToken) await revokeSeoToken(tokens.refreshToken, args.transport);
    await updateGbpConnection(st.businessId, { status_reason: "insufficient_scopes" });
    return failOut("insufficient_scopes");
  }
  const sameAccount = Boolean(row.google_sub && tokens.sub && row.google_sub === tokens.sub);
  let refreshCipher = tokens.refreshToken ? encryptGbpToken(tokens.refreshToken) : null;
  if (!refreshCipher && sameAccount && row.refresh_token_ciphertext) refreshCipher = row.refresh_token_ciphertext;
  if (!refreshCipher) return failOut("no_refresh_token");

  const keepLocation = sameAccount && row.location_name && row.account_name;
  if (!keepLocation) await deleteGbpCache(st.businessId);
  await updateGbpConnection(st.businessId, {
    connected_by: st.userId,
    google_sub: tokens.sub,
    google_email: tokens.email,
    scopes: tokens.scopes,
    access_token_ciphertext: encryptGbpToken(tokens.accessToken),
    refresh_token_ciphertext: refreshCipher,
    token_expires_at: tokens.expiresAt,
    refresh_lock_until: null,
    // Reconnecting the same Google account keeps the chosen location; a different account must
    // choose again (never auto-connect a profile).
    status: keepLocation ? "connected" : "authorized",
    status_reason: null,
    connected_at: new Date().toISOString(),
    ...(keepLocation ? {} : { account_name: null, location_name: null, location_title: null, location_selected_at: null, last_refresh_at: null, last_refresh_error: null }),
  });
  return { ok: true, businessId: st.businessId, returnOrigin: st.returnOrigin };
}

// ── Location selection ──────────────────────────────────────────────────────

const CHOICES_KEY = "choices";
const CHOICES_LOCATION = "pending";

function placeOf(l: api.GLocation): string | null {
  const a = l.storefrontAddress;
  const p = [a?.locality, a?.administrativeArea].filter(Boolean).join(", ");
  return p || null;
}

function matchHints(l: api.GLocation, biz: { name: string; website: string | null; phone: string }): string[] {
  const hints: string[] = [];
  const n = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  if (biz.name && l.title && n(l.title) === n(biz.name)) hints.push("Same business name");
  else if (biz.name && l.title && (n(l.title).includes(n(biz.name)) || n(biz.name).includes(n(l.title)))) hints.push("Similar business name");
  if (biz.website && l.websiteUri) {
    const h = (u: string) => {
      try {
        return new URL(u).hostname.replace(/^www\./, "");
      } catch {
        return "";
      }
    };
    if (h(biz.website) && h(biz.website) === h(l.websiteUri)) hints.push("Links to your ShootPortal website");
  }
  const digits = (s: string) => s.replace(/\D/g, "").slice(-10);
  if (biz.phone && l.phoneNumbers?.primaryPhone && digits(biz.phone).length === 10 && digits(biz.phone) === digits(l.phoneNumbers.primaryPhone)) hints.push("Same phone number");
  return hints;
}

/** Every location this Google grant can manage (cached 10 minutes; picker fields only). */
export async function listLocationChoices(businessId: string, opts: { refresh?: boolean; transport?: FetchLike; website?: string | null } = {}): Promise<{ ok: true; choices: LocationChoice[]; email: string | null } | GbpFail> {
  if (!gbpConfigured(businessId)) return fail("not_configured");
  const tok = await gbpAccessToken(businessId, opts.transport);
  if (!tok.ok) return fail(tok.reason === "needs_reconnect" ? "needs_reconnect" : tok.reason === "not_connected" ? "not_connected" : "transient");
  if (!opts.refresh) {
    const hit = await readGbpCache<LocationChoice[]>(businessId, CHOICES_LOCATION, CHOICES_KEY);
    if (hit) return { ok: true, choices: hit.payload, email: tok.row.google_email };
  }
  if (!(await takeGbpBudget(businessId, "read", null, 3))) return fail("budget");
  const ctx = { token: tok.token, transport: opts.transport };
  try {
    const accounts = await api.withReadRetry(() => api.listAccounts(ctx));
    const settings = await getAppSettings(businessId);
    const scope = await loadWebsiteScope(businessId, settings).catch(() => null);
    const biz = { name: customerBusinessName({ settingsName: settings.business.businessName, portalName: settings.business.portalName, tenantName: scope?.tenantName }), website: opts.website ?? null, phone: settings.business.phoneNumber || "" };
    const choices: LocationChoice[] = [];
    for (const a of accounts.slice(0, 10)) {
      const locs = await api.withReadRetry(() => api.listLocations(ctx, a.name, 3));
      for (const l of locs) {
        choices.push({
          accountName: a.name,
          accountLabel: a.accountName || (a.type === "PERSONAL" ? "Personal account" : "Business group"),
          name: l.name!,
          title: l.title || "Untitled profile",
          place: placeOf(l),
          serviceAreaBusiness: l.serviceArea?.businessType === "CUSTOMER_LOCATION_ONLY",
          website: l.websiteUri ?? null,
          primaryCategory: l.categories?.primaryCategory?.displayName ?? null,
          verified: typeof l.metadata?.hasVoiceOfMerchant === "boolean" ? l.metadata.hasVoiceOfMerchant : null,
          hasPendingEdits: Boolean(l.metadata?.hasPendingEdits),
          mapsUri: l.metadata?.mapsUri ?? null,
          matchHints: matchHints(l, biz),
        });
      }
    }
    // Same location reachable through two accounts → keep the first.
    const seen = new Set<string>();
    const unique = choices.filter((c) => (seen.has(c.name) ? false : (seen.add(c.name), true)));
    await writeGbpCache(businessId, CHOICES_LOCATION, CHOICES_KEY, unique, 10);
    if (tok.row.status_reason === "api_disabled" || tok.row.status_reason === "api_not_approved") await updateGbpConnection(businessId, { status_reason: null });
    return { ok: true, choices: unique, email: tok.row.google_email };
  } catch (err) {
    return googleFail(businessId, err);
  }
}

/**
 * Connect ONE location. The (account, location) pair must be in the list Google returned for this
 * grant — a manipulated id from the browser is rejected. Fills the saved profile/review links only
 * when the owner hasn't saved their own.
 */
export async function selectLocation(businessId: string, userId: string, accountName: string, locationName: string, transport?: FetchLike): Promise<{ ok: true } | GbpFail> {
  if (!api.isAccountName(accountName) || !api.isLocationName(locationName)) return fail("not_found");
  const listed = await listLocationChoices(businessId, { transport });
  if (!listed.ok) return listed;
  let choice = listed.choices.find((c) => c.name === locationName && c.accountName === accountName);
  if (!choice) {
    const fresh = await listLocationChoices(businessId, { refresh: true, transport });
    if (!fresh.ok) return fresh;
    choice = fresh.choices.find((c) => c.name === locationName && c.accountName === accountName);
  }
  if (!choice) return fail("not_found", "That Business Profile isn’t available to this Google account.");
  const row = await loadGbpConnection(businessId);
  if (row?.location_name && row.location_name !== locationName) await deleteGbpCache(businessId);
  await updateGbpConnection(businessId, {
    account_name: accountName,
    location_name: locationName,
    location_title: choice.title.slice(0, 200),
    location_selected_at: new Date().toISOString(),
    status: "connected",
    status_reason: null,
    last_refresh_error: null,
  });
  const snap = await getProfile(businessId, { refresh: true, transport });
  if (snap.ok && snap.profile) await adoptGoogleLinks(businessId, userId, snap.profile).catch(() => {});
  return { ok: true };
}

/** Saved links are first-party settings — fill them from Google only when empty. */
async function adoptGoogleLinks(businessId: string, userId: string, p: GbpProfileView): Promise<void> {
  const current = await loadBusinessProfile(businessId);
  const patch: { profileUrl?: string; reviewUrl?: string } = {};
  if (!current.profileUrl && p.mapsUri) {
    const v = validateProfileUrl(p.mapsUri);
    if (v.ok) patch.profileUrl = v.url;
  }
  if (!current.reviewUrl && p.newReviewUri) {
    const v = validateReviewUrl(p.newReviewUri);
    if (v.ok) patch.reviewUrl = v.url;
  }
  if (patch.profileUrl || patch.reviewUrl) await saveBusinessProfile(businessId, userId, patch);
}

// ── Profile snapshot ────────────────────────────────────────────────────────

const PROFILE_KEY = "profile";

export type ProfileResult = { ok: true; profile: GbpProfileView | null; stale: boolean } | GbpFail;

/** Cached profile (display only). refresh → 4 reads: location, Google-updated, verification, booking links. */
export async function getProfile(businessId: string, opts: { refresh?: boolean; transport?: FetchLike; cacheOnly?: boolean } = {}): Promise<ProfileResult> {
  const row = await loadGbpConnection(businessId);
  if (!row || row.status === "disconnected" || row.status === "authorized" || !row.location_name) return { ok: true, profile: null, stale: false };
  if (!opts.refresh) {
    const hit = await readGbpCache<GbpProfileView>(businessId, row.location_name, PROFILE_KEY, { allowStale: true });
    if (hit && (opts.cacheOnly || Date.parse(hit.expiresAt) > Date.now())) return { ok: true, profile: hit.payload, stale: Date.parse(hit.expiresAt) < Date.now() };
    if (opts.cacheOnly) return { ok: true, profile: null, stale: true };
  }
  const c = await gbpCtx(businessId, "read", { transport: opts.transport, cost: 4 });
  if (!c.ok) return c;
  const ctx = apiCtx(c.ctx);
  try {
    const loc = await api.withReadRetry(() => api.getLocation(ctx, c.ctx.locationName));
    const [updated, vom, links] = await Promise.all([
      loc.metadata?.hasGoogleUpdated || loc.metadata?.hasPendingEdits ? api.getGoogleUpdated(ctx, c.ctx.locationName).catch(() => null) : Promise.resolve(null),
      api.getVoiceOfMerchantState(ctx, c.ctx.locationName).catch(() => null),
      api.listPlaceActionLinks(ctx, c.ctx.locationName).catch(() => null),
    ]);
    const fetchedAt = new Date().toISOString();
    const view = profileView(loc, { googleUpdated: updated, vom, links, fetchedAt });
    await writeGbpCache(businessId, c.ctx.locationName, PROFILE_KEY, view, GBP_CACHE_TTL_MIN.location);
    await updateGbpConnection(businessId, { last_refresh_at: fetchedAt, last_refresh_error: null, location_title: (loc.title ?? "").slice(0, 200) || row.location_title, ...(row.status_reason?.startsWith("api_") ? { status_reason: null } : {}) });
    return { ok: true, profile: view, stale: false };
  } catch (err) {
    const f = await googleFail(businessId, err);
    await updateGbpConnection(businessId, { last_refresh_error: f.code }).catch(() => {});
    return f;
  }
}

/** Manual "Refresh" (cooldown per business). */
export async function manualRefresh(businessId: string, transport?: FetchLike): Promise<ProfileResult> {
  const row = await loadGbpConnection(businessId);
  if (row?.manual_refresh_at && Date.parse(row.manual_refresh_at) + GBP_MANUAL_REFRESH_COOLDOWN_MIN * 60_000 > Date.now()) {
    return getProfile(businessId, { transport });
  }
  await updateGbpConnection(businessId, { manual_refresh_at: new Date().toISOString() });
  await deleteGbpCache(businessId, "reviews");
  await deleteGbpCache(businessId, "media");
  await deleteGbpCache(businessId, "posts");
  return getProfile(businessId, { refresh: true, transport });
}

// ── Approved changes → Google ───────────────────────────────────────────────

export type ApplyResult =
  | { ok: true; results: { field: SyncField; status: "published" | "pending_review" | "failed"; error?: string }[]; profile: GbpProfileView | null }
  | (GbpFail & { profile?: GbpProfileView | null; staleFields?: SyncField[] });

export function idempotencyKeyOk(k: unknown): k is string {
  return typeof k === "string" && /^[A-Za-z0-9_-]{8,80}$/.test(k);
}

export function newIdempotencyKey(): string {
  return randomBytes(12).toString("base64url");
}

/**
 * Publish the owner-approved changes. `expected` holds the digests of the Google values the owner
 * reviewed; any mismatch against a fresh read rejects the whole approval (no stale overwrite).
 * One PATCH with all fields; if Google rejects it, each field is retried alone so one bad field
 * doesn't block the others (partial success is reported per field).
 */
export async function applyApprovedChanges(
  businessId: string,
  userId: string,
  input: { changes: ApprovedChange[]; expected: Partial<Record<SyncField, string>>; consentText: string; idempotencyKey: string; transport?: FetchLike }
): Promise<ApplyResult> {
  if (!input.changes.length) return fail("invalid", "Choose at least one change.");
  if (input.changes.length > 8) return fail("invalid", "Too many changes at once.");
  for (const ch of input.changes) {
    const err = validateChange(ch);
    if (err) return fail("invalid", err);
  }
  const fields = [...new Set(input.changes.map((c) => c.field))];
  const c = await gbpCtx(businessId, "write", { transport: input.transport, cost: 1 });
  if (!c.ok) return c;
  const ctx = apiCtx(c.ctx);

  let current: api.GLocation;
  try {
    current = await api.getLocation(ctx, c.ctx.locationName);
  } catch (err) {
    return googleFail(businessId, err);
  }
  const now = fieldDigests(current);
  const staleFields = fields.filter((f) => input.expected[f] !== undefined && input.expected[f] !== now[f]);
  if (staleFields.length || fields.some((f) => input.expected[f] === undefined)) {
    const fresh = await getProfile(businessId, { refresh: true, transport: input.transport });
    return { ...fail("stale"), staleFields: staleFields.length ? staleFields : fields, profile: fresh.ok ? fresh.profile : null };
  }

  const consent = `${input.consentText.slice(0, 600)} | ${input.changes.map(describeChange).join("; ")}`;
  const logged = await beginChange(businessId, {
    actorId: userId,
    locationName: c.ctx.locationName,
    action: "profile_update",
    fields,
    submitted: input.changes.map((ch) => ({ ...ch, ...(ch.field === "description" ? { value: ch.value.slice(0, 800) } : {}) })),
    consentText: consent,
    idempotencyKey: input.idempotencyKey,
  });
  if (!logged.ok) return logged.reason === "duplicate" ? fail("duplicate") : fail("transient");

  const results: { field: SyncField; status: "published" | "pending_review" | "failed"; error?: string }[] = [];
  const doPatch = async (chs: ApprovedChange[]) => {
    const { body, mask } = buildPatch(current, chs);
    return api.patchLocation(ctx, c.ctx.locationName, body, mask);
  };
  let succeeded: SyncField[] = [];
  try {
    await doPatch(input.changes);
    succeeded = fields;
  } catch (err) {
    const state = api.gbpErrorState(err);
    if (state === "invalid" && input.changes.length > 1) {
      for (const ch of input.changes) {
        if (!(await takeGbpBudget(businessId, "write", c.ctx.locationName))) {
          results.push({ field: ch.field, status: "failed", error: FAIL_MESSAGES.budget });
          continue;
        }
        try {
          await doPatch([ch]);
          succeeded.push(ch.field);
        } catch (e) {
          const f = await googleFail(businessId, e);
          results.push({ field: ch.field, status: "failed", error: f.message });
        }
      }
    } else {
      const f = await googleFail(businessId, err);
      await finishChange(businessId, logged.id, "failed", f.message);
      return f;
    }
  }

  // Re-read so the owner sees what Google actually has (Google may hold edits for review).
  const fresh = await getProfile(businessId, { refresh: true, transport: input.transport });
  const pending = new Set(fresh.ok && fresh.profile ? fresh.profile.pendingFields : []);
  for (const f of succeeded) results.push({ field: f, status: pending.has(f) || (fresh.ok && fresh.profile?.hasPendingEdits && pending.size === 0) ? "pending_review" : "published" });
  const anyFailed = results.some((r) => r.status === "failed");
  await finishChange(businessId, logged.id, anyFailed && !succeeded.length ? "failed" : results.some((r) => r.status === "pending_review") ? "pending_review" : "succeeded", anyFailed ? results.filter((r) => r.error).map((r) => `${r.field}: ${r.error}`).join("; ") : null);
  return { ok: true, results, profile: fresh.ok ? fresh.profile : null };
}

// ── Google → ShootPortal (first-party settings, owner-approved) ─────────────

export type ToShootPortal = { title?: boolean; phone?: boolean; description?: boolean; categories?: boolean; serviceAreas?: boolean };

/**
 * Copies selected Google values into ShootPortal's own settings. Only business name/phone (business
 * settings) and the Business Profile drafts (description, categories, chosen areas) change —
 * website drafts, publishing state and Service Area pages are untouched.
 */
export async function copyToShootPortal(businessId: string, userId: string, pick: ToShootPortal, transport?: FetchLike): Promise<{ ok: true; updated: string[] } | GbpFail> {
  const snap = await getProfile(businessId, { refresh: true, transport });
  if (!snap.ok) return snap;
  const g = snap.profile;
  if (!g) return fail("no_location");
  const updated: string[] = [];
  const business: Record<string, string> = {};
  if (pick.title && g.title) business.businessName = g.title.slice(0, 120);
  if (pick.phone && g.phone) business.phoneNumber = g.phone.slice(0, 40);
  if (Object.keys(business).length) {
    try {
      await saveAppSettings({ business } as never, userId, businessId);
      updated.push(...Object.keys(business));
    } catch (e) {
      return fail("invalid", e instanceof Error && /entitle|plan/i.test(e.message) ? "Changing your business name needs a plan with custom branding." : "Couldn’t save your business settings.");
    }
  }
  if (pick.description || pick.categories || pick.serviceAreas) {
    const current = await loadBusinessProfile(businessId);
    const wizard = { ...current.wizard };
    if (pick.description && g.description) {
      wizard.description = g.description.slice(0, 1000);
      updated.push("description");
    }
    if (pick.categories && g.primaryCategory) {
      wizard.primaryCategory = g.primaryCategory.name.slice(0, 80);
      wizard.secondaryCategories = g.additionalCategories.map((c) => c.name.slice(0, 80)).slice(0, 9);
      updated.push("categories");
    }
    if (pick.serviceAreas && g.serviceAreas.length) {
      const settings = await getAppSettings(businessId);
      const cities = settings.website.serviceAreas.cities.filter((c) => c.enabled);
      const names = new Set(g.serviceAreas.map((a) => normArea(a.name)));
      const slugs = cities.filter((c) => names.has(normArea(`${c.city}, ${c.stateAbbr}`)) || names.has(normArea(c.city))).map((c) => c.slug);
      wizard.areaSlugs = slugs.slice(0, 20);
      updated.push("serviceAreas");
    }
    await saveBusinessProfile(businessId, userId, { wizard });
  }
  return { ok: true, updated };
}

// ── Disconnect ──────────────────────────────────────────────────────────────

/**
 * Stops all Business Profile work: revokes this grant at Google (dedicated client → Calendar and
 * Search Console grants are untouched), deletes tokens and every cached Google item, cancels
 * unfinished photo uploads. Keeps: the owner's saved links, checklist, wizard, website, portfolio,
 * Service Areas, testimonials, the audit log and published-photo records (duplicate prevention).
 * Never changes anything on Google itself (profile, reviews and photos stay as they are).
 */
export async function disconnectGbp(businessId: string, transport?: FetchLike): Promise<{ revoked: boolean }> {
  const row = await loadGbpConnection(businessId);
  let revoked = false;
  if (row?.refresh_token_ciphertext && gbpClient()) {
    try {
      revoked = await revokeSeoToken(decryptGbpToken(row.refresh_token_ciphertext), transport);
    } catch {
      revoked = false;
    }
  }
  await deleteGbpCache(businessId);
  const db = await createTenantServiceClient(businessId);
  await db.from("gbp_media_publications").delete().neq("status", "published");
  if (row) {
    await updateGbpConnection(businessId, {
      status: "disconnected",
      status_reason: null,
      access_token_ciphertext: null,
      refresh_token_ciphertext: null,
      token_expires_at: null,
      refresh_lock_until: null,
      google_sub: null,
      google_email: null,
      scopes: [],
      account_name: null,
      location_name: null,
      location_title: null,
      location_selected_at: null,
      last_refresh_at: null,
      last_refresh_error: null,
      manual_refresh_at: null,
      pending_oauth_nonce: null,
      pending_oauth_expires_at: null,
    });
  }
  return { revoked };
}

/** Short stable hash for logs (never log raw Google ids with tokens). */
export function shortHash(s: string): string {
  return createHash("sha256").update(s).digest("base64url").slice(0, 10);
}

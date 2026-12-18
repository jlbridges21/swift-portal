/**
 * App-level email verification for self-serve email+password signups.
 *
 * Supabase "Confirm email" is off for this project (owners get straight into their portal), so
 * auth.users.email_confirmed_at is set at creation and proves nothing. Instead each new signup
 * gets a signup_email_verifications row (migration v160) and one verification email. Until the
 * owner clicks it, the business is HELD: the lifecycle engine (trial drips, the founder "New
 * signup" alert, referral notices) and the legacy daily lifecycle job skip it. Portal access is
 * unchanged.
 *
 * Businesses with no row are never held: every account from before this shipped, Google
 * sign-ups (Google verified the address), and accounts created from /platform.
 *
 * The emailed link opens an interstitial page with a button (POST), so mail scanners that
 * pre-fetch links can't verify a bot's third-party address on its behalf.
 */
import { createServiceClient } from "@/lib/supabase/server";
import { safeEqual, signupHmac } from "@/lib/signup-bot-secrets";
import { getSiteUrl } from "@/lib/site-metadata";

const PURPOSE = "signup-email-verify";
export const SIGNUP_VERIFY_TTL_MS = 14 * 24 * 60 * 60 * 1000;
const RESEND_COOLDOWN_MS = 60_000;
const MAX_SENDS = 6;

export type VerificationRow = {
  business_id: string;
  email: string;
  created_at: string;
  last_sent_at: string | null;
  send_count: number;
  verified_at: string | null;
};

// ---------------------------------------------------------------------------------------------
// Tokens (pure)

export function issueVerificationToken(businessId: string, email: string, nowMs: number = Date.now()): string {
  const exp = String(nowMs + SIGNUP_VERIFY_TTL_MS);
  return `${businessId}.${exp}.${signupHmac(PURPOSE, `${businessId}|${email.trim().toLowerCase()}|${exp}`)}`;
}

export function parseVerificationToken(token: unknown): { businessId: string; exp: number; sig: string } | null {
  if (typeof token !== "string") return null;
  const m = /^([0-9a-f-]{36})\.(\d{10,16})\.([A-Za-z0-9_-]{20,})$/i.exec(token.trim());
  if (!m) return null;
  return { businessId: m[1].toLowerCase(), exp: Number(m[2]), sig: m[3] };
}

export function checkVerificationToken(
  token: unknown,
  email: string,
  nowMs: number = Date.now()
): { ok: true; businessId: string } | { ok: false; reason: "invalid" | "expired" } {
  const parsed = parseVerificationToken(token);
  if (!parsed) return { ok: false, reason: "invalid" };
  const expected = signupHmac(PURPOSE, `${parsed.businessId}|${email.trim().toLowerCase()}|${parsed.exp}`);
  if (!safeEqual(parsed.sig, expected)) return { ok: false, reason: "invalid" };
  if (parsed.exp < nowMs) return { ok: false, reason: "expired" };
  return { ok: true, businessId: parsed.businessId };
}

export function verificationUrl(token: string): string {
  return `${getSiteUrl()}/signup/verify-email?t=${encodeURIComponent(token)}`;
}

// ---------------------------------------------------------------------------------------------
// DB (best-effort; every failure leaves the business un-held, i.e. today's behaviour)

let tableMissingUntil = 0;
function missingTable(err: { code?: string; message?: string } | null | undefined): boolean {
  return Boolean(err) && (err!.code === "42P01" || err!.code === "PGRST205" || /signup_email_verifications/.test(err!.message ?? ""));
}
function noteError(where: string, err: { code?: string; message?: string } | null | undefined) {
  if (missingTable(err)) {
    if (tableMissingUntil === 0) console.warn("[signup-verify] signup_email_verifications missing (apply migration v160); signups are not held");
    tableMissingUntil = Date.now() + 10 * 60_000;
    return;
  }
  console.error(`[signup-verify] ${where} failed`, err?.message ?? err);
}

async function loadRow(businessId: string): Promise<VerificationRow | null> {
  if (Date.now() < tableMissingUntil) return null;
  const db = await createServiceClient();
  const { data, error } = await db
    .from("signup_email_verifications")
    .select("business_id, email, created_at, last_sent_at, send_count, verified_at")
    .eq("business_id", businessId)
    .maybeSingle();
  if (error) {
    noteError("load", error);
    return null;
  }
  return (data as VerificationRow | null) ?? null;
}

/** Create the pending row for a brand-new signup. Returns false when it couldn't (not held). */
export async function createPendingVerification(businessId: string, email: string): Promise<boolean> {
  if (Date.now() < tableMissingUntil) return false;
  try {
    const db = await createServiceClient();
    const { error } = await db
      .from("signup_email_verifications")
      .upsert({ business_id: businessId, email: email.trim().toLowerCase() }, { onConflict: "business_id", ignoreDuplicates: true });
    if (error) {
      noteError("create", error);
      return false;
    }
    return true;
  } catch (err) {
    noteError("create", err as Error);
    return false;
  }
}

export type SendVerificationResult = { sent: boolean; reason?: "verified" | "no_row" | "cooldown" | "limit" | "send_failed" };

/** Send (or resend) the verification email. Throttled per business. */
export async function sendSignupVerificationEmail(
  businessId: string,
  opts: { businessName?: string | null } = {}
): Promise<SendVerificationResult> {
  const row = await loadRow(businessId);
  if (!row) return { sent: false, reason: "no_row" };
  if (row.verified_at) return { sent: false, reason: "verified" };
  if (row.send_count >= MAX_SENDS) return { sent: false, reason: "limit" };
  if (row.last_sent_at && Date.now() - new Date(row.last_sent_at).getTime() < RESEND_COOLDOWN_MS) {
    return { sent: false, reason: "cooldown" };
  }

  const { sendPlatformEmail } = await import("@/lib/platform-email");
  const url = verificationUrl(issueVerificationToken(businessId, row.email));
  const name = opts.businessName?.trim();
  const result = await sendPlatformEmail({
    to: row.email,
    subject: "Confirm your email for ShootPortal",
    title: "Confirm your email",
    body: `Thanks for starting your ShootPortal trial${name ? ` for ${name}` : ""}. Confirm this is your email address so we can send your account updates and setup tips.\n\nIf you didn’t sign up for ShootPortal, ignore this email and nothing else will be sent to you.`,
    ctaLabel: "Confirm my email",
    ctaUrl: url,
    secondaryInfo: "This link works for 14 days.",
    // Carries a verification token: don't keep a copy in /platform → Sent emails.
    keepCopy: false,
  });

  const db = await createServiceClient();
  await db
    .from("signup_email_verifications")
    .update({ last_sent_at: new Date().toISOString(), send_count: row.send_count + 1 })
    .eq("business_id", businessId);

  if (!result.sent) {
    console.error("[signup-verify] verification email not sent", { businessId, error: result.error ?? result.skipReason ?? null });
    return { sent: false, reason: "send_failed" };
  }
  return { sent: true };
}

/** Mark verified from a link token. */
export async function confirmSignupEmail(
  token: unknown
): Promise<{ ok: true; businessId: string; alreadyVerified: boolean } | { ok: false; reason: "invalid" | "expired" | "unavailable" }> {
  const parsed = parseVerificationToken(token);
  if (!parsed) return { ok: false, reason: "invalid" };
  const row = await loadRow(parsed.businessId);
  if (!row) return { ok: false, reason: Date.now() < tableMissingUntil ? "unavailable" : "invalid" };
  const check = checkVerificationToken(token, row.email);
  if (!check.ok) return check;
  if (row.verified_at) return { ok: true, businessId: row.business_id, alreadyVerified: true };
  const db = await createServiceClient();
  const { error } = await db
    .from("signup_email_verifications")
    .update({ verified_at: new Date().toISOString() })
    .eq("business_id", row.business_id)
    .is("verified_at", null);
  if (error) {
    noteError("confirm", error);
    return { ok: false, reason: "unavailable" };
  }
  return { ok: true, businessId: row.business_id, alreadyVerified: false };
}

/** Pending row for the admin banner (null when none, verified, or unavailable). */
export async function pendingSignupVerification(businessId: string): Promise<{ email: string; lastSentAt: string | null } | null> {
  try {
    const row = await loadRow(businessId);
    if (!row || row.verified_at) return null;
    return { email: row.email, lastSentAt: row.last_sent_at };
  } catch {
    return null;
  }
}

/**
 * Businesses whose automated email is held (pending verification).
 * - Table missing (v160 not applied): empty set, i.e. nobody held (today's behaviour).
 * - Any other read failure: "unknown". Callers then hold every business created in the last
 *   HOLD_WINDOW_ON_ERROR_MS, so a DB hiccup can't release a bot's drip; real owners just get it
 *   on the next run.
 */
export const HOLD_WINDOW_ON_ERROR_MS = 30 * 24 * 60 * 60 * 1000;

export async function loadHeldBusinessIds(): Promise<Set<string> | "unknown"> {
  if (Date.now() < tableMissingUntil) return new Set();
  try {
    const db = await createServiceClient();
    const { data, error } = await db.from("signup_email_verifications").select("business_id").is("verified_at", null).limit(20000);
    if (error) {
      noteError("held list", error);
      return missingTable(error) ? new Set() : "unknown";
    }
    return new Set((data ?? []).map((r) => r.business_id as string));
  } catch (err) {
    noteError("held list", err as Error);
    return "unknown";
  }
}

/** Held, given loadHeldBusinessIds' answer. Pure. */
export function isHeld(
  held: Set<string> | "unknown",
  business: { id: string; created_at?: string | null },
  nowMs: number = Date.now()
): boolean {
  if (held !== "unknown") return held.has(business.id);
  const created = business.created_at ? new Date(business.created_at).getTime() : NaN;
  return Number.isFinite(created) && nowMs - created < HOLD_WINDOW_ON_ERROR_MS;
}

export async function isBusinessHeldForVerification(businessId: string): Promise<boolean> {
  try {
    const row = await loadRow(businessId);
    return Boolean(row && !row.verified_at);
  } catch {
    return false;
  }
}

/** Throws on a non-"missing table" read error so callers can choose to hold. */
async function loadRowStrict(businessId: string): Promise<VerificationRow | null> {
  if (Date.now() < tableMissingUntil) return null;
  const db = await createServiceClient();
  const { data, error } = await db
    .from("signup_email_verifications")
    .select("business_id, email, created_at, last_sent_at, send_count, verified_at")
    .eq("business_id", businessId)
    .maybeSingle();
  if (error) {
    noteError("load", error);
    if (missingTable(error)) return null;
    throw new Error(error.message);
  }
  return (data as VerificationRow | null) ?? null;
}

/** For the legacy per-business lifecycle job: held, failing closed for recent businesses. */
export async function isHeldForLifecycle(business: { id: string; created_at?: string | null }): Promise<boolean> {
  try {
    const row = await loadRowStrict(business.id);
    return Boolean(row && !row.verified_at);
  } catch {
    return isHeld("unknown", business);
  }
}

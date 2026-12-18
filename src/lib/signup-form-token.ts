import { safeEqual, signupHmac } from "@/lib/signup-bot-secrets";

/**
 * Signed "form loaded at" timestamp for the signup form.
 *
 * The signup page issues `<issuedAtMs>.<hmac>` at render time. The API rejects a submission that
 * comes back faster than MIN_FILL_MS (a script posting straight away), with a token older than
 * MAX_AGE_MS, or with a token that doesn't verify (forged/tampered). 2 s keeps password-manager
 * autofill users well clear: nobody reads the page, autofills and clicks submit in under two
 * seconds, but scripted bots do.
 */
export const SIGNUP_FORM_MIN_FILL_MS = 2_000;
export const SIGNUP_FORM_MAX_AGE_MS = 24 * 60 * 60 * 1000;
const PURPOSE = "signup-form-ts";

export function issueSignupFormToken(nowMs: number = Date.now()): string {
  const ts = String(Math.floor(nowMs));
  return `${ts}.${signupHmac(PURPOSE, ts)}`;
}

export type SignupFormTokenCheck =
  | { ok: true; elapsedMs: number }
  | { ok: false; reason: "too_fast" | "form_token_invalid"; detail: string; elapsedMs?: number };

export function checkSignupFormToken(token: unknown, nowMs: number = Date.now()): SignupFormTokenCheck {
  if (typeof token !== "string" || !token) return { ok: false, reason: "form_token_invalid", detail: "missing" };
  const m = /^(\d{10,16})\.([A-Za-z0-9_-]{20,})$/.exec(token);
  if (!m) return { ok: false, reason: "form_token_invalid", detail: "malformed" };
  const [, ts, sig] = m;
  if (!safeEqual(sig, signupHmac(PURPOSE, ts))) return { ok: false, reason: "form_token_invalid", detail: "bad_signature" };
  const elapsedMs = nowMs - Number(ts);
  // A little clock slack between instances; anything further in the future is forged.
  if (elapsedMs < -5_000) return { ok: false, reason: "form_token_invalid", detail: "future", elapsedMs };
  if (elapsedMs > SIGNUP_FORM_MAX_AGE_MS) return { ok: false, reason: "form_token_invalid", detail: "expired", elapsedMs };
  if (elapsedMs < SIGNUP_FORM_MIN_FILL_MS) return { ok: false, reason: "too_fast", detail: `${Math.max(0, elapsedMs)}ms`, elapsedMs };
  return { ok: true, elapsedMs };
}

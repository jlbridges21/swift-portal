/**
 * Bot checks for POST /api/signup, cheapest first:
 *   1. per-IP rate limit (5/hour, 2/minute)          → 429 rate_limited
 *   2. honeypot field filled                          → honeypot
 *   3. signed form-timing token (≥ 2 s, ≤ 24 h, valid) → too_fast | form_token_invalid
 *   4. SMS-gateway / disposable email domain          → blocked_email_domain
 *   5. Cloudflare Turnstile                           → turnstile_failed
 *
 * Every attempt is recorded (signup_attempts, or memory before v160) and every block is logged
 * with its reason, IP and user agent. No name heuristics: real businesses have odd names too.
 */
import { checkSignupFormToken } from "@/lib/signup-form-token";
import { blockedEmailDomainKind, emailDomain } from "@/lib/signup-email-domains";
import { hashIp } from "@/lib/signup-bot-secrets";
import {
  rateLimitDecision,
  type SignupAttemptStore,
  type SignupBlockReason,
} from "@/lib/signup-attempts";
import type { TurnstileResult } from "@/lib/turnstile";

/** Hidden field name: nothing a browser or password manager would autofill. */
export const SIGNUP_HONEYPOT_FIELD = "contact_fax_ext";

export type SignupGuardInput = {
  ip: string;
  userAgent: string | null;
  email: string;
  honeypot: unknown;
  formToken: unknown;
  turnstileToken: unknown;
  requestId: string;
  nowMs?: number;
};

export type SignupGuardDeps = {
  store: SignupAttemptStore;
  verifyTurnstile: (token: unknown, ip: string, idempotencyKey: string) => Promise<TurnstileResult>;
};

export type SignupGuardResult =
  | { ok: true; ipHash: string; turnstile: TurnstileResult }
  | {
      ok: false;
      reason: SignupBlockReason;
      status: number;
      message: string;
      detail: string;
      retryAfterSec?: number;
      ipHash: string;
    };

export const SIGNUP_BLOCK_MESSAGES: Record<SignupBlockReason, string> = {
  rate_limited: "Too many signup attempts from your network. Please wait a few minutes and try again.",
  honeypot: "We couldn’t verify this signup. Please refresh the page and try again.",
  too_fast: "That was quick! Please wait a moment, then submit again.",
  form_token_invalid: "This signup page has expired. Please refresh the page and try again.",
  blocked_email_domain: "Please use a permanent email address you check regularly.",
  turnstile_failed: "We couldn’t confirm you’re human. Please complete the security check and try again.",
};

const SMS_GATEWAY_MESSAGE =
  "That looks like a phone (text message) address. Please use a regular email address you check regularly.";

export async function runSignupBotGuard(input: SignupGuardInput, deps: SignupGuardDeps): Promise<SignupGuardResult> {
  const nowMs = input.nowMs ?? Date.now();
  const ipHash = hashIp(input.ip);
  const domain = emailDomain(input.email) || null;

  const block = async (
    reason: SignupBlockReason,
    detail: string,
    extra?: { retryAfterSec?: number; message?: string }
  ): Promise<SignupGuardResult> => {
    logSignupBlocked({ reason, detail, ip: input.ip, userAgent: input.userAgent, emailDomain: domain, requestId: input.requestId });
    await deps.store.record({ ipHash, outcome: reason, detail, userAgent: input.userAgent, emailDomain: domain, requestId: input.requestId });
    return {
      ok: false,
      reason,
      status: reason === "rate_limited" ? 429 : 400,
      message: extra?.message ?? SIGNUP_BLOCK_MESSAGES[reason],
      detail,
      retryAfterSec: extra?.retryAfterSec,
      ipHash,
    };
  };

  // 1. Rate limit (counts earlier attempts of any outcome except rate_limited itself).
  const times = await deps.store.recentAttempts(ipHash, nowMs - 3_600_000);
  const rate = rateLimitDecision(times, nowMs);
  if (!rate.allowed) return block("rate_limited", `per_${rate.window}`, { retryAfterSec: rate.retryAfterSec });

  // 2. Honeypot.
  if (typeof input.honeypot === "string" ? input.honeypot.trim() !== "" : input.honeypot != null && input.honeypot !== false) {
    return block("honeypot", "filled");
  }

  // 3. Timing token.
  const timing = checkSignupFormToken(input.formToken, nowMs);
  if (!timing.ok) return block(timing.reason, timing.detail);

  // 4. Email domain.
  const kind = blockedEmailDomainKind(input.email);
  if (kind) return block("blocked_email_domain", kind, kind === "sms_gateway" ? { message: SMS_GATEWAY_MESSAGE } : undefined);

  // 5. Turnstile (network call last).
  const turnstile = await deps.verifyTurnstile(input.turnstileToken, input.ip, input.requestId);
  if (!turnstile.ok) return block("turnstile_failed", turnstile.detail);

  await deps.store.record({
    ipHash,
    outcome: "allowed",
    detail: turnstile.skipped ? `turnstile_${turnstile.skipped}` : null,
    userAgent: input.userAgent,
    emailDomain: domain,
    requestId: input.requestId,
  });
  return { ok: true, ipHash, turnstile };
}

export function logSignupBlocked(fields: {
  reason: SignupBlockReason;
  detail: string;
  ip: string;
  userAgent: string | null;
  emailDomain: string | null;
  requestId: string;
}) {
  console.warn(`[signup-blocked] reason=${fields.reason} ip=${fields.ip} requestId=${fields.requestId}`, {
    event: "signup_blocked",
    reason: fields.reason,
    detail: fields.detail,
    ip: fields.ip,
    userAgent: fields.userAgent?.slice(0, 300) ?? null,
    emailDomain: fields.emailDomain,
    requestId: fields.requestId,
  });
}

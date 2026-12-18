/**
 * Signup bot protection: guard layers, email-domain rules, Turnstile verification, the
 * email-verification hold in the lifecycle engine, and that existing accounts/flows are untouched.
 * Pure: no database reads or writes, no network, no email.
 *
 *   npx tsx scripts/verify-signup-bot-protection.ts
 *
 * Against a running dev server, scripts/verify-signup-bot-protection-http.ts drives the real
 * /api/signup route through every rejection path (it never creates an account).
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

process.env.SIGNUP_FORM_SECRET = "verify-script-secret";
delete process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
delete process.env.TURNSTILE_SECRET_KEY;

import { runSignupBotGuard, SIGNUP_HONEYPOT_FIELD, type SignupGuardInput } from "@/lib/signup-bot-guard";
import { createMemoryAttemptStore, rateLimitDecision } from "@/lib/signup-attempts";
import { issueSignupFormToken, checkSignupFormToken, SIGNUP_FORM_MIN_FILL_MS } from "@/lib/signup-form-token";
import { blockedEmailDomainKind } from "@/lib/signup-email-domains";
import { isDisposableEmail, isPlausibleEmail } from "@/lib/signup-validation";
import { verifyTurnstileToken, type TurnstileResult } from "@/lib/turnstile";
import { signupClientIp } from "@/lib/signup-client-ip";
import { checkVerificationToken, issueVerificationToken, isHeld } from "@/lib/signup-email-verification";
import { findTriggerCandidates, type SnapshotBusiness, type TriggerSnapshot } from "@/lib/lifecycle/triggers";
import { getSequence } from "@/lib/lifecycle/registry";
import { DEFAULT_PRICE_SCHEDULE } from "@/lib/pricing-schedule";

let failures = 0;
const check = (ok: boolean, label: string) => {
  console.log(`${ok ? "ok  " : "FAIL"} ${label}`);
  if (!ok) failures += 1;
};

const NOW = Date.UTC(2026, 11, 18, 15, 0, 0);
const pass: (t: unknown) => Promise<TurnstileResult> = async (t) => (t === "good-token" ? { ok: true } : { ok: false, detail: "invalid-input-response" });

function human(overrides: Partial<SignupGuardInput> = {}): SignupGuardInput {
  return {
    ip: "203.0.113.7",
    userAgent: "Mozilla/5.0 (Macintosh) Safari/605",
    email: "sam@gulfairmedia.com",
    honeypot: "",
    formToken: issueSignupFormToken(NOW - 45_000),
    turnstileToken: "good-token",
    requestId: "req12345",
    nowMs: NOW,
    ...overrides,
  };
}

async function guard(input: SignupGuardInput, store = createMemoryAttemptStore()) {
  return runSignupBotGuard(input, { store, verifyTurnstile: (t) => pass(t) });
}

async function main() {
  // 1. A normal person gets through every layer.
  {
    const store = createMemoryAttemptStore();
    const r = await guard(human(), store);
    check(r.ok, "1. valid human signup passes all bot checks");
    check(store.rows.length === 1 && store.rows[0].outcome === "allowed", "1. allowed attempt is recorded");
    check(!JSON.stringify(store.rows).includes("203.0.113.7"), "1. raw IP is not stored (hashed)");
    const autofill = await guard(human({ formToken: issueSignupFormToken(NOW - 2_500) }));
    check(autofill.ok, "1. password-manager speed (2.5 s) still passes");
  }

  // 2. Turnstile.
  {
    const missing = await guard(human({ turnstileToken: "" }));
    check(!missing.ok && missing.reason === "turnstile_failed" && missing.status === 400, "2. missing Turnstile token rejected");
    const bad = await guard(human({ turnstileToken: "forged" }));
    check(!bad.ok && bad.reason === "turnstile_failed", "2. invalid Turnstile token rejected");

    // Real verifier with a stubbed siteverify.
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY = "0x4AAAAAAAsitekey";
    process.env.TURNSTILE_SECRET_KEY = "0x4AAAAAAAsecretkeyvalue";
    const stub = (body: object, status = 200) => (async () => new Response(JSON.stringify(body), { status })) as unknown as typeof fetch;
    const ok = await verifyTurnstileToken("tok", { fetchImpl: stub({ success: true, hostname: "shootportal.app", action: "signup" }) });
    check(ok.ok && !("skipped" in ok && ok.skipped), "2. siteverify success + right hostname/action accepted");
    const no = await verifyTurnstileToken("tok", { fetchImpl: stub({ success: false, "error-codes": ["invalid-input-response"] }) });
    check(!no.ok && no.detail.includes("invalid-input-response"), "2. siteverify failure rejected with its error code");
    const host = await verifyTurnstileToken("tok", { fetchImpl: stub({ success: true, hostname: "evil.example", action: "signup" }) });
    check(!host.ok && host.detail.startsWith("hostname"), "2. token minted on another hostname rejected");
    const act = await verifyTurnstileToken("tok", { fetchImpl: stub({ success: true, hostname: "shootportal.app", action: "login" }) });
    check(!act.ok && act.detail.startsWith("action"), "2. token for another action rejected");
    const empty = await verifyTurnstileToken("", { fetchImpl: stub({ success: true }) });
    check(!empty.ok && empty.detail === "missing_token", "2. empty token rejected without calling Cloudflare");
    const down = await verifyTurnstileToken("tok", { fetchImpl: stub({}, 503) });
    check(down.ok && "skipped" in down && down.skipped === "unavailable", "2. Cloudflare outage fails open (logged), other layers still apply");
    process.env.TURNSTILE_SECRET_KEY = "1x0000000000000000000000000000000AA";
    const testKey = await verifyTurnstileToken("XXXX.DUMMY.TOKEN.XXXX", { fetchImpl: stub({ success: true, hostname: "example.com", action: "" }) });
    check(testKey.ok, "2. Cloudflare test secret works locally (hostname/action not enforced)");
    delete process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
    delete process.env.TURNSTILE_SECRET_KEY;
    const off = await verifyTurnstileToken(undefined);
    check(off.ok && "skipped" in off && off.skipped === "not_configured", "2. no keys (dev/CI) → Turnstile skipped, not a hard failure");
  }

  // 3. Honeypot.
  {
    const r = await guard(human({ honeypot: "555-0100" }));
    check(!r.ok && r.reason === "honeypot", "3. filled honeypot rejected");
    check(SIGNUP_HONEYPOT_FIELD === "contact_fax_ext", "3. honeypot field has a non-autofill name");
    const form = readFileSync(resolve("src/components/auth/signup-form.tsx"), "utf8");
    check(/const HONEYPOT_FIELD = "contact_fax_ext"/.test(form), "3. form uses the same honeypot field name");
    check(/aria-hidden="true"/.test(form) && /tabIndex=\{-1\}/.test(form) && /autoComplete="off"/.test(form), "3. honeypot is aria-hidden, untabbable, autocomplete off");
  }

  // 4. Timing token.
  {
    const fast = await guard(human({ formToken: issueSignupFormToken(NOW - 900) }));
    check(!fast.ok && fast.reason === "too_fast", "4. submission under 2 s rejected");
    check(SIGNUP_FORM_MIN_FILL_MS === 2_000, "4. threshold is exactly 2 s");
    const tok = issueSignupFormToken(NOW - 60_000);
    const tampered = tok.replace(/^\d+/, String(NOW - 600_000));
    const t = await guard(human({ formToken: tampered }));
    check(!t.ok && t.reason === "form_token_invalid", "4. tampered timestamp rejected");
    const expired = checkSignupFormToken(issueSignupFormToken(NOW - 25 * 3_600_000), NOW);
    check(!expired.ok && expired.reason === "form_token_invalid" && expired.detail === "expired", "4. token older than 24 h rejected");
    const none = await guard(human({ formToken: undefined }));
    check(!none.ok && none.reason === "form_token_invalid", "4. missing token rejected");
  }

  // 5. Rate limit.
  {
    // The memory store stamps rows with the real clock, so this block runs on it too.
    const live = () => ({ nowMs: Date.now(), formToken: issueSignupFormToken(Date.now() - 30_000) });
    const store = createMemoryAttemptStore();
    const a = await guard(human(live()), store);
    const b = await guard(human(live()), store);
    const c = await guard(human(live()), store);
    check(a.ok && b.ok, "5. two attempts in a minute allowed");
    check(!c.ok && c.reason === "rate_limited" && c.status === 429 && (c.retryAfterSec ?? 0) > 0, "5. third attempt in a minute → 429 with Retry-After");
    const other = await guard(human({ ip: "198.51.100.9", ...live() }), store);
    check(other.ok, "5. a different IP is unaffected");
    const hour = [0, 15, 30, 45, 55].map((m) => NOW - 60 * 60_000 + m * 60_000 + 30_000);
    const h = rateLimitDecision(hour, NOW);
    check(!h.allowed && h.window === "hour", "5. sixth attempt within an hour → limited");
    check(rateLimitDecision(hour.slice(0, 4), NOW).allowed, "5. four in an hour, spaced out → allowed");
    const ip = (hdrs: Record<string, string>) => signupClientIp(new Headers(hdrs));
    check(ip({ "x-vercel-forwarded-for": "1.1.1.1", "x-forwarded-for": "9.9.9.9" }) === "1.1.1.1", "5. Vercel client IP header preferred");
    check(ip({ "cf-connecting-ip": "6.6.6.6", "x-real-ip": "2.2.2.2" }) === "2.2.2.2", "5. spoofable CF-Connecting-IP ignored unless TRUST_CF_CONNECTING_IP=1");
    process.env.TRUST_CF_CONNECTING_IP = "1";
    check(ip({ "cf-connecting-ip": "6.6.6.6", "x-real-ip": "2.2.2.2" }) === "6.6.6.6", "5. CF-Connecting-IP used when behind Cloudflare");
    delete process.env.TRUST_CF_CONNECTING_IP;
  }

  // 6. Email domains.
  {
    for (const e of ["9176678299@tmomail.net", "5551234567@vtext.com", "x@vzwpix.com", "x@txt.att.net", "x@mms.att.net", "x@messaging.sprintpcs.com", "x@pm.sprint.com", "x@msg.fi.google.com"]) {
      check(blockedEmailDomainKind(e) === "sms_gateway", `6. SMS gateway blocked: ${e.split("@")[1]}`);
    }
    for (const e of ["a@mailinator.com", "a@yopmail.com", "a@guerrillamail.com", "a@10minutemail.com", "a@sub.mailinator.com"]) {
      check(blockedEmailDomainKind(e) === "disposable", `6. disposable blocked: ${e.split("@")[1]}`);
    }
    for (const e of ["a@gmail.com", "a@googlemail.com", "a@outlook.com", "a@hotmail.com", "a@live.com", "a@icloud.com", "a@me.com", "a@yahoo.com", "a@aol.com", "a@proton.me", "a@gmx.de", "owner@gulfairmedia.com", "info@skyline-aerials.co.uk", "a@att.net", "a@verizon.net", "a@comcast.net", "a@sprint.com", "a@google.com"]) {
      check(blockedEmailDomainKind(e) === null && !isDisposableEmail(e) && isPlausibleEmail(e), `6. allowed: ${e.split("@")[1]}`);
    }
    const r = await guard(human({ email: "9176678299@tmomail.net" }));
    check(!r.ok && r.reason === "blocked_email_domain" && /phone/.test(r.message), "6. SMS gateway signup rejected with a clear message");
  }

  // 7. Lifecycle emails + founder alert held until the email is confirmed.
  {
    check(getSequence("founder_new_signup")?.trigger === "business_signed_up", "7. founder alert fires on business_signed_up");
    const biz = (id: string, createdAt: string): SnapshotBusiness => ({
      id,
      name: id,
      status: "active",
      deleted_at: null,
      subscription_status: "trialing",
      trial_ends_at: new Date(NOW + 10 * 86_400_000).toISOString(),
      comped_until: null,
      comped_reason: null,
      subscription_current_period_end: null,
      subscription_cancel_at_period_end: null,
      billing_email: null,
      lifecycle_emails_suppressed: null,
      owner_user_id: null,
      created_at: createdAt,
    });
    const recent = new Date(NOW - 3_600_000).toISOString();
    const old = new Date(NOW - 200 * 86_400_000).toISOString();
    const HELD = "11111111-1111-4111-8111-111111111111";
    const VERIFIED = "22222222-2222-4222-8222-222222222222";
    const LEGACY = "33333333-3333-4333-8333-333333333333";
    const snap = (held: Set<string> | "unknown" | undefined): TriggerSnapshot => ({
      now: new Date(NOW),
      businesses: [biz(HELD, recent), biz(VERIFIED, recent), biz(LEGACY, old)],
      journey: new Map(),
      firstPaidAt: new Map(),
      lastFailedAt: new Map(),
      firstDelivery: new Map(),
      partners: [],
      priceSchedule: DEFAULT_PRICE_SCHEDULE,
      heldForVerification: held,
    });
    const ids = async (trigger: "business_signed_up" | "trial_started", s: TriggerSnapshot) =>
      (await findTriggerCandidates(trigger, s)).map((c) => c.subjectId).sort();
    const heldSet = new Set([HELD]);
    check(!(await ids("business_signed_up", snap(heldSet))).includes(HELD), "7. founder alert (business_signed_up) skips an unverified signup");
    check(!(await ids("trial_started", snap(heldSet))).includes(HELD), "7. trial drip (trial_started) skips an unverified signup");
    check((await ids("business_signed_up", snap(heldSet))).includes(VERIFIED), "7. verified signup still triggers the founder alert");
    check((await ids("trial_started", snap(new Set()))).includes(HELD), "7. once confirmed (no pending row) the drip starts");
    const paidSnap = snap(heldSet);
    paidSnap.firstPaidAt.set(HELD, new Date(NOW - 60_000).toISOString());
    paidSnap.businesses[0].subscription_status = "active";
    check((await findTriggerCandidates("became_paying", paidSnap)).some((c) => c.subjectId === HELD), "7. a paying account is never held (O2 new-customer alert still fires)");
    const unknown = await ids("trial_started", snap("unknown"));
    check(!unknown.includes(HELD) && !unknown.includes(VERIFIED) && unknown.includes(LEGACY), "7. DB read error holds recent accounts only (fails closed for new signups)");
    const route = readFileSync(resolve("src/app/api/signup/route.ts"), "utf8");
    check(/holdEmailUntilVerified: true/.test(route), "7. /api/signup creates the hold row with the business");
    const onboard = readFileSync(resolve("src/lib/platform-onboard.ts"), "utf8");
    const holdAt = onboard.indexOf("if (input.holdEmailUntilVerified)");
    const bizAt = onboard.indexOf("const businessId = business.id as string;");
    const attribAt = onboard.indexOf("// Attribution is creation-only");
    check(holdAt > bizAt && holdAt < attribAt, "7. hold row is written immediately after the business row (no cron race)");
    const legacy = readFileSync(resolve("src/lib/platform-lifecycle.ts"), "utf8");
    check(/isHeldForLifecycle\(business\)/.test(legacy), "7. legacy daily lifecycle job also skips held businesses");
    const tok = issueVerificationToken(HELD, "Sam@GulfAir.com", NOW);
    check(checkVerificationToken(tok, "sam@gulfair.com", NOW + 86_400_000).ok, "7. verification link valid for the owner's address");
    check(!checkVerificationToken(tok, "other@gulfair.com", NOW).ok, "7. verification link bound to the email it was sent to");
    check(!checkVerificationToken(tok.replace(HELD, VERIFIED), "sam@gulfair.com", NOW).ok, "7. verification link can't be moved to another business");
    const exp = checkVerificationToken(tok, "sam@gulfair.com", NOW + 15 * 86_400_000);
    check(!exp.ok && exp.reason === "expired", "7. verification link expires after 14 days");
    const page = readFileSync(resolve("src/app/signup/verify-email/page.tsx"), "utf8");
    check(/method="POST"/.test(page) && !/requestSubmit|useEffect/.test(page), "7. link page needs a click (mail scanners can't confirm)");
  }

  // 8. Existing accounts and flows.
  {
    const existing = { id: "44444444-4444-4444-8444-444444444444", created_at: "2025-06-01T00:00:00Z" };
    check(!isHeld(new Set(), existing), "8. existing business (no verification row) is never held");
    check(!isHeld("unknown", existing, NOW), "8. existing business not held even on a DB read error");
    const untouched = [
      "src/app/login/login-form.tsx",
      "src/app/api/auth/finish-setup/route.ts",
      "src/app/auth/callback/route.ts",
      "src/app/auth/confirm/page.tsx",
      "src/app/partner-invite/[token]/page.tsx",
    ];
    for (const f of untouched) {
      const src = readFileSync(resolve(f), "utf8");
      check(!/signup-bot-guard|signup-email-verification|turnstile|holdEmailUntilVerified/.test(src), `8. ${f} unchanged by bot protection`);
    }
    const mw = readFileSync(resolve("src/lib/supabase/middleware.ts"), "utf8");
    check(!/api\/admin\/email-verification/.test(mw), "8. resend endpoint lives under /api/admin (works on tenant hosts)");
    const page = readFileSync(resolve("src/app/signup/page.tsx"), "utf8");
    check(/turnstileEnabled\(\) \? turnstileSiteKey\(\) : null/.test(page), "8. no Turnstile keys → form works exactly as before");
  }

  console.log(failures ? `\n${failures} check(s) FAILED` : "\nAll signup bot protection checks passed.");
  process.exit(failures ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

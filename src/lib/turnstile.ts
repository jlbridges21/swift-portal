/**
 * Cloudflare Turnstile for the public signup form.
 *
 * Env:
 *   NEXT_PUBLIC_TURNSTILE_SITE_KEY   widget key (browser). Set the widget to "Managed" or
 *                                    "Invisible" in the Cloudflare dashboard.
 *   TURNSTILE_SECRET_KEY             server key for siteverify.
 *   TURNSTILE_ALLOWED_HOSTNAMES      optional, comma-separated; defaults to the platform root
 *                                    domain, its www., and localhost.
 *
 * Turnstile is ON only when both keys are set. With neither set (local dev, CI, or a deploy
 * before the keys are added) the check is skipped and logged once; honeypot, timing, rate limit
 * and the email-domain rules still run. Cloudflare's published test keys work for local testing:
 *   site 1x00000000000000000000AA + secret 1x0000000000000000000000000000000AA  → always passes
 *   site 2x00000000000000000000AB + secret 2x0000000000000000000000000000000AA  → always fails
 */
import { getPlatformRootDomain } from "@/lib/site-metadata";

export const TURNSTILE_SIGNUP_ACTION = "signup";
const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export function turnstileSiteKey(): string | null {
  return process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || null;
}

function turnstileSecret(): string | null {
  return process.env.TURNSTILE_SECRET_KEY?.trim() || null;
}

/** Both keys present. A site key without a secret (or the reverse) is a config error: logged, treated as off. */
export function turnstileEnabled(): boolean {
  const site = turnstileSiteKey();
  const secret = turnstileSecret();
  if (Boolean(site) !== Boolean(secret)) {
    warnOnce("turnstile_half_configured", "Only one of NEXT_PUBLIC_TURNSTILE_SITE_KEY / TURNSTILE_SECRET_KEY is set; Turnstile is OFF");
  }
  return Boolean(site && secret);
}

/** Cloudflare's dummy secrets ("1x…", "2x…", "3x…") return placeholder hostname/action values. */
function isTestSecret(secret: string): boolean {
  return /^[123]x0{30,}AA$/.test(secret);
}

function allowedHostnames(): Set<string> {
  const fromEnv = (process.env.TURNSTILE_ALLOWED_HOSTNAMES ?? "")
    .split(",")
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean);
  if (fromEnv.length) return new Set(fromEnv);
  const root = getPlatformRootDomain().toLowerCase();
  return new Set([root, `www.${root}`, "localhost", "127.0.0.1"]);
}

export type TurnstileResult =
  | { ok: true; skipped?: "not_configured" | "unavailable"; detail?: string }
  | { ok: false; detail: string };

type SiteverifyResponse = {
  success?: boolean;
  hostname?: string;
  action?: string;
  "error-codes"?: string[];
};

export async function verifyTurnstileToken(
  token: unknown,
  opts: { remoteIp?: string | null; idempotencyKey?: string; fetchImpl?: typeof fetch } = {}
): Promise<TurnstileResult> {
  if (!turnstileEnabled()) {
    warnOnce("turnstile_off", "Turnstile keys not set; signup Turnstile check skipped");
    return { ok: true, skipped: "not_configured" };
  }
  const secret = turnstileSecret()!;
  if (typeof token !== "string" || !token.trim()) return { ok: false, detail: "missing_token" };
  if (token.length > 2048) return { ok: false, detail: "token_too_long" };

  const form = new URLSearchParams({ secret, response: token });
  if (opts.remoteIp && opts.remoteIp !== "unknown") form.set("remoteip", opts.remoteIp);
  if (opts.idempotencyKey) form.set("idempotency_key", opts.idempotencyKey);

  let data: SiteverifyResponse;
  try {
    const res = await (opts.fetchImpl ?? fetch)(SITEVERIFY_URL, {
      method: "POST",
      body: form,
      signal: AbortSignal.timeout(8_000),
    });
    if (res.status >= 500) throw new Error(`siteverify ${res.status}`);
    data = (await res.json()) as SiteverifyResponse;
  } catch (err) {
    // Cloudflare unreachable: let people through (the other layers still apply) rather than
    // closing signups for everyone during an outage. Logged so it's visible.
    console.error("[signup-guard] turnstile siteverify unavailable", err instanceof Error ? err.message : err);
    return { ok: true, skipped: "unavailable", detail: err instanceof Error ? err.message : String(err) };
  }

  if (!data.success) return { ok: false, detail: (data["error-codes"] ?? ["unsuccessful"]).join(",") || "unsuccessful" };
  if (!isTestSecret(secret)) {
    const host = (data.hostname ?? "").toLowerCase();
    if (!allowedHostnames().has(host)) return { ok: false, detail: `hostname:${host || "none"}` };
    if (data.action !== TURNSTILE_SIGNUP_ACTION) return { ok: false, detail: `action:${data.action ?? "none"}` };
  }
  return { ok: true };
}

const warned = new Set<string>();
function warnOnce(key: string, message: string) {
  if (warned.has(key)) return;
  warned.add(key);
  console.warn(`[signup-guard] ${message}`);
}

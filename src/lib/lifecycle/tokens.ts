/**
 * Signed tokens for one-click links in lifecycle emails (extend trial, reopen, answer a question,
 * unsubscribe). The token carries who it is for and what it does, so the link works without a login
 * and can't be edited to act on someone else. HMAC-SHA256 with PLATFORM_SESSION_SECRET.
 */
import { createHmac, timingSafeEqual } from "node:crypto";

export type LifecycleTokenPayload = {
  /** Action: "extend" | "reopen" | "reason" | "nps" | "keepPosted" | "stop" | "prefs" | "keepAccount" | "click". */
  a: string;
  /** Subject id (business or partner id). */
  s: string;
  /** Recipient email, lowercase. */
  e: string;
  /** Optional value (reason key, nps score, target link key). */
  v?: string;
  /** Optional enrollment id, for click attribution. */
  n?: string;
  /** Optional step key, for click attribution. */
  k?: string;
  /** Issued at, seconds. */
  t: number;
};

/** Links stay valid for 180 days. */
const MAX_AGE_SECONDS = 180 * 24 * 60 * 60;

function secret(): string {
  const s = process.env.PLATFORM_SESSION_SECRET?.trim() || process.env.CRON_SECRET?.trim() || "";
  if (!s) throw new Error("PLATFORM_SESSION_SECRET is not set");
  return s;
}

function b64url(buf: Buffer | string): string {
  return Buffer.from(buf).toString("base64url");
}

export function signLifecycleToken(payload: Omit<LifecycleTokenPayload, "t"> & { t?: number }): string {
  const body: LifecycleTokenPayload = { ...payload, e: payload.e.trim().toLowerCase(), t: payload.t ?? Math.floor(Date.now() / 1000) };
  const data = b64url(JSON.stringify(body));
  const sig = b64url(createHmac("sha256", secret()).update(`lifecycle.${data}`).digest());
  return `${data}.${sig}`;
}

export function verifyLifecycleToken(token: string | null | undefined, now: number = Date.now()): LifecycleTokenPayload | null {
  if (!token || token.length > 2000) return null;
  const [data, sig] = token.split(".");
  if (!data || !sig) return null;
  let expected: Buffer;
  try {
    expected = createHmac("sha256", secret()).update(`lifecycle.${data}`).digest();
  } catch {
    return null;
  }
  const given = Buffer.from(sig, "base64url");
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  try {
    const payload = JSON.parse(Buffer.from(data, "base64url").toString("utf8")) as LifecycleTokenPayload;
    if (!payload?.a || !payload.s || !payload.e || !payload.t) return null;
    if (Math.floor(now / 1000) - payload.t > MAX_AGE_SECONDS) return null;
    return payload;
  } catch {
    return null;
  }
}

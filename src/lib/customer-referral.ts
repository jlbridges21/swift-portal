/**
 * Customer referral program ("give $25, get a free month"): referral codes and the signed
 * referral cookie. Mirrors the partner cookie (partner-referral.ts): HMAC-SHA256 with
 * PLATFORM_SESSION_SECRET, httpOnly, 90 days, last-touch. A partner referral always wins when a
 * browser carries both cookies (see captureCustomerReferralAtSignup).
 *
 * No DB here. Server side (codes, capture, discounts, rewards): customer-referral-server.ts.
 */

import { createHmac, randomInt, timingSafeEqual } from "node:crypto";

export const CUSTOMER_REF_COOKIE = "sp_customer_ref";
export const CUSTOMER_REF_TTL_SECONDS = 90 * 24 * 60 * 60;

/** Where the visitor found the link: a referral link the business shared, or a client gallery footer. */
export type CustomerReferralSource = "link" | "gallery";

export type CustomerRefClaims = {
  code: string;
  src: CustomerReferralSource;
  /** Unix seconds when the cookie was set. */
  ts: number;
  exp: number;
};

/** What the referred business gets off its first payment. */
export const CUSTOMER_REFERRAL_DISCOUNT_CENTS = 2500;
export const CUSTOMER_REFERRAL_OFFER_VERSION = "v1";
/** Subscription / Checkout Session metadata key marking the referral discount as used. */
export const CUSTOMER_REFERRAL_META_KEY = "sp_friend_offer";

export function customerReferralCouponId(): string {
  return `sp_friend_${CUSTOMER_REFERRAL_DISCOUNT_CENTS}_once_${CUSTOMER_REFERRAL_OFFER_VERSION}`;
}

/** Code grammar: lowercase slug words, a dash, then 4 random characters. */
const CODE_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const CODE_MAX = 40;
/** No 0/o, 1/l/i: easy to read aloud and type. */
const SUFFIX_ALPHABET = "abcdefghjkmnpqrstuvwxyz23456789";

export function normalizeReferralCode(raw: string | null | undefined): string | null {
  const code = (raw ?? "").trim().toLowerCase();
  if (!code || code.length > CODE_MAX || !CODE_RE.test(code)) return null;
  return code;
}

/** "coastal-light-media" → "coastal-light-k7pq". Short, readable, unique enough with retries. */
export function generateReferralCode(businessSlug: string | null | undefined): string {
  const base =
    (businessSlug ?? "")
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 20)
      .replace(/-$/g, "") || "studio";
  let suffix = "";
  for (let i = 0; i < 4; i += 1) suffix += SUFFIX_ALPHABET[randomInt(SUFFIX_ALPHABET.length)];
  return `${base}-${suffix}`;
}

export function parseReferralSource(raw: string | null | undefined): CustomerReferralSource {
  return raw === "gallery" ? "gallery" : "link";
}

function signingSecret(): string | null {
  return process.env.PLATFORM_SESSION_SECRET?.trim() || process.env.CRON_SECRET?.trim() || null;
}

function hmacHex(secret: string, payload: string): string {
  return createHmac("sha256", secret).update(payload).digest("hex");
}

function safeEqualHex(a: string, b: string): boolean {
  const left = Buffer.from(a, "utf8");
  const right = Buffer.from(b, "utf8");
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

/** Version tag "c1" keeps these from ever verifying as a partner cookie ("v1") and vice versa. */
export function signCustomerRefCookie(claims: CustomerRefClaims): string | null {
  const secret = signingSecret();
  const code = normalizeReferralCode(claims.code);
  if (!secret || !code) return null;
  const body = Buffer.from(
    JSON.stringify({ code, src: parseReferralSource(claims.src), ts: claims.ts, exp: claims.exp }),
    "utf8"
  ).toString("base64url");
  const payload = `c1.${body}`;
  return `${payload}.${hmacHex(secret, payload)}`;
}

/** Tampered / expired / unsigned values return null. */
export function verifyCustomerRefCookie(raw: string | null | undefined): CustomerRefClaims | null {
  const secret = signingSecret();
  const value = raw?.trim() ?? "";
  if (!secret || !value) return null;
  const parts = value.split(".");
  if (parts.length !== 3 || parts[0] !== "c1") return null;
  const payload = `${parts[0]}.${parts[1]}`;
  if (!parts[2] || !safeEqualHex(hmacHex(secret, payload), parts[2])) return null;
  try {
    const parsed = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8")) as Partial<CustomerRefClaims>;
    const code = normalizeReferralCode(typeof parsed.code === "string" ? parsed.code : null);
    if (!code || typeof parsed.ts !== "number" || typeof parsed.exp !== "number") return null;
    if (parsed.exp * 1000 < Date.now()) return null;
    return { code, src: parseReferralSource(parsed.src), ts: parsed.ts, exp: parsed.exp };
  } catch {
    return null;
  }
}

export function buildCustomerRefCookieValue(code: string, src: CustomerReferralSource): string | null {
  const now = Math.floor(Date.now() / 1000);
  return signCustomerRefCookie({ code, src, ts: now, exp: now + CUSTOMER_REF_TTL_SECONDS });
}

export function customerRefCookieOptions(maxAge = CUSTOMER_REF_TTL_SECONDS) {
  return {
    path: "/",
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    maxAge,
  };
}

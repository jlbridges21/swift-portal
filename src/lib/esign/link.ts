import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Signed, login-free signing links: `/sign/{requestId}.{signature}`.
 *
 * Same trust model as pay links (src/lib/pay-link.ts): the signature binds the request id to its
 * business, holding the link is the credential, and the page shows only the document to sign.
 * No column is needed; the token is recomputed from the row.
 */

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SIG_LEN = 32;

function candidateSecrets(): string[] {
  const all = [process.env.PAY_LINK_SECRET, process.env.PLATFORM_SESSION_SECRET, process.env.CRON_SECRET]
    .map((s) => s?.trim() || "")
    .filter(Boolean);
  return [...new Set(all)];
}

function signature(requestId: string, businessId: string, secret: string): string {
  return createHmac("sha256", secret)
    .update(`shootportal-sign-link:v1:${businessId.toLowerCase()}:${requestId.toLowerCase()}`)
    .digest("hex")
    .slice(0, SIG_LEN);
}

export function signSignLinkToken(requestId: string, businessId: string): string {
  const secret = candidateSecrets()[0];
  if (!secret) throw new Error("PAY_LINK_SECRET (or PLATFORM_SESSION_SECRET) is required to sign signing links.");
  if (!UUID_RE.test(requestId) || !UUID_RE.test(businessId)) throw new Error("Invalid signing link ids");
  return `${requestId.toLowerCase()}.${signature(requestId, businessId, secret)}`;
}

export function parseSignLinkToken(token: string | null | undefined): { requestId: string; sig: string } | null {
  if (!token || token.length > 120) return null;
  const [requestId, sig, extra] = token.split(".");
  if (extra !== undefined || !requestId || !sig) return null;
  if (!UUID_RE.test(requestId) || !/^[0-9a-f]+$/.test(sig) || sig.length !== SIG_LEN) return null;
  return { requestId: requestId.toLowerCase(), sig };
}

export function verifySignLinkToken(token: string, businessId: string | null | undefined): boolean {
  const parsed = parseSignLinkToken(token);
  if (!parsed || !businessId) return false;
  const a = Buffer.from(parsed.sig, "utf8");
  return candidateSecrets().some((secret) => {
    const b = Buffer.from(signature(parsed.requestId, businessId, secret), "utf8");
    return a.length === b.length && timingSafeEqual(a, b);
  });
}

export function signLinkPath(token: string): string {
  return `/sign/${token}`;
}

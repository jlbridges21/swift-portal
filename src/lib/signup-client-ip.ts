/**
 * The signup client's IP, for rate limits and logs.
 *
 * Production runs on Vercel, which sets x-vercel-forwarded-for / x-real-ip and overwrites any
 * client-sent X-Forwarded-For, so those are trustworthy there. CF-Connecting-IP is only read when
 * TRUST_CF_CONNECTING_IP=1 (i.e. traffic really is proxied through Cloudflare); otherwise anyone
 * could send that header and pick their own rate-limit bucket.
 */
export function signupClientIp(h: Headers): string {
  const first = (v: string | null) => v?.split(",")[0]?.trim() || "";
  if (process.env.TRUST_CF_CONNECTING_IP === "1") {
    const cf = first(h.get("cf-connecting-ip"));
    if (cf) return cf;
  }
  return first(h.get("x-vercel-forwarded-for")) || first(h.get("x-real-ip")) || first(h.get("x-forwarded-for")) || "unknown";
}

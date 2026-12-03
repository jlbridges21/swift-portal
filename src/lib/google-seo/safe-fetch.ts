/**
 * Fetch one of the business's OWN public URLs (homepage, sitemap.xml) for pre-flight checks.
 * Only URLs derived server-side from the website scope reach here — never user input — and it
 * still refuses non-https, IP literals, internal names and hosts resolving to private ranges,
 * doesn't follow redirects, times out quickly and caps the body size (SSRF hardening).
 */
import { lookup } from "node:dns/promises";
import { isIpOrLocalHost } from "@/lib/google-seo/property";

function isPrivateAddress(addr: string): boolean {
  const a = addr.toLowerCase();
  if (a.includes(":")) {
    return a === "::1" || a === "::" || a.startsWith("fc") || a.startsWith("fd") || a.startsWith("fe80") || a.startsWith("::ffff:127.") || a.startsWith("::ffff:10.") || a.startsWith("::ffff:192.168.");
  }
  const p = a.split(".").map(Number);
  if (p.length !== 4 || p.some((n) => !Number.isFinite(n))) return true;
  const [x, y] = p as [number, number, number, number];
  return x === 10 || x === 127 || x === 0 || (x === 169 && y === 254) || (x === 172 && y >= 16 && y <= 31) || (x === 192 && y === 168) || (x === 100 && y >= 64 && y <= 127) || x >= 224;
}

export type SafeFetchResult = { ok: true; status: number; contentType: string; body: string; location: string | null } | { ok: false; error: string };

export async function safeFetchOwnUrl(url: string, opts: { maxBytes?: number; timeoutMs?: number; accept?: string } = {}): Promise<SafeFetchResult> {
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return { ok: false, error: "invalid_url" };
  }
  if (u.protocol !== "https:" || u.username || u.password || u.port) return { ok: false, error: "refused_url" };
  if (isIpOrLocalHost(u.hostname)) return { ok: false, error: "refused_host" };
  try {
    const addrs = await lookup(u.hostname, { all: true });
    if (!addrs.length || addrs.some((a) => isPrivateAddress(a.address))) return { ok: false, error: "refused_address" };
  } catch {
    return { ok: false, error: "dns_failed" };
  }
  try {
    const res = await fetch(u.toString(), {
      redirect: "manual",
      cache: "no-store",
      headers: { "User-Agent": "ShootPortal-SiteCheck/1.0 (+https://www.shootportal.app)", Accept: opts.accept ?? "text/html,application/xml;q=0.9,*/*;q=0.5" },
      signal: AbortSignal.timeout(opts.timeoutMs ?? 8000),
    });
    const max = opts.maxBytes ?? 1_000_000;
    let body = "";
    if (res.body) {
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let total = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        total += value.byteLength;
        body += decoder.decode(value, { stream: true });
        if (total > max) {
          await reader.cancel().catch(() => {});
          break;
        }
      }
    }
    return { ok: true, status: res.status, contentType: res.headers.get("content-type") ?? "", body, location: res.headers.get("location") };
  } catch (err) {
    return { ok: false, error: err instanceof Error && err.name === "TimeoutError" ? "timeout" : "fetch_failed" };
  }
}

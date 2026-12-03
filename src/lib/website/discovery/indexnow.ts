/**
 * IndexNow protocol client (https://www.indexnow.org/documentation). Pure apart from `fetch`,
 * which callers inject (tests use a mock — no live submissions from tests or development).
 *
 * Participating search engines (indexnow.org/searchengines.json, checked 2026-12-02): Bing,
 * Yandex, Seznam, Naver, Yep, Internet Archive, Amazonbot. They share submissions, so one POST
 * to api.indexnow.org reaches all of them. Google does NOT participate; Google discovery relies on
 * the sitemap, crawlable links and the pages themselves.
 *
 * A 200/202 means the URLs were RECEIVED for discovery — never that they were crawled, indexed
 * or ranked.
 */
import { randomBytes } from "node:crypto";

export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
/** Protocol maximum is 10,000; we send smaller batches. */
export const INDEXNOW_BATCH_MAX = 500;

export function generateIndexNowKey(): string {
  return randomBytes(16).toString("hex");
}

export function isIndexNowKey(k: string): boolean {
  return /^[a-f0-9]{32}$/.test(k);
}

export function keyLocation(hostname: string, key: string): string {
  return `https://${hostname}/${key}.txt`;
}

/** Hosts we never notify search engines about (development, previews, non-public). */
export function isSubmittableHost(hostname: string): boolean {
  const h = hostname.toLowerCase();
  if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(h)) return false;
  if (h === "localhost" || h.endsWith(".localhost") || h.endsWith(".test") || h.endsWith(".local") || h.endsWith(".internal")) return false;
  if (h.endsWith(".vercel.app") || h.endsWith(".ngrok.io") || h.endsWith(".ngrok-free.app")) return false;
  if (/^(staging|preview|dev|qa)\./.test(h)) return false;
  return true;
}

export type IndexNowOutcome =
  /** Received (200) or received with key validation pending (202). */
  | { kind: "accepted"; status: number }
  /** 429 / 5xx / network: try again later. */
  | { kind: "transient"; status: number | null; retryAfterSec: number | null; detail: string }
  /** 403 key not valid / 422 URLs don't match host or key: configuration, retry much later. */
  | { kind: "config"; status: number; detail: string }
  /** 400 malformed request: our bug — don't retry the same batch. */
  | { kind: "rejected"; status: number; detail: string };

export function classifyIndexNowResponse(status: number | null, retryAfter: string | null, detail = ""): IndexNowOutcome {
  if (status === 200 || status === 202) return { kind: "accepted", status };
  if (status === 403 || status === 422) return { kind: "config", status, detail: detail || (status === 403 ? "key not valid" : "URLs don't belong to the host or key mismatch") };
  if (status === 400) return { kind: "rejected", status, detail: detail || "bad request" };
  let retryAfterSec: number | null = null;
  if (retryAfter) {
    const n = Number(retryAfter);
    if (Number.isFinite(n) && n >= 0) retryAfterSec = Math.min(n, 86_400);
    else {
      const t = Date.parse(retryAfter);
      if (Number.isFinite(t)) retryAfterSec = Math.max(0, Math.min(86_400, Math.round((t - Date.now()) / 1000)));
    }
  }
  return { kind: "transient", status, retryAfterSec, detail: detail || (status === 429 ? "rate limited" : status == null ? "network error" : `HTTP ${status}`) };
}

export async function submitIndexNow(
  input: { hostname: string; key: string; urls: string[] },
  fetchImpl: typeof fetch = fetch
): Promise<IndexNowOutcome> {
  const urls = input.urls.filter((u) => {
    try {
      return new URL(u).hostname === input.hostname;
    } catch {
      return false;
    }
  });
  if (!urls.length) return { kind: "rejected", status: 400, detail: "no URLs for this host" };
  try {
    const res = await fetchImpl(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: input.hostname, key: input.key, keyLocation: keyLocation(input.hostname, input.key), urlList: urls.slice(0, INDEXNOW_BATCH_MAX) }),
      signal: AbortSignal.timeout(15_000),
    });
    const text = res.status >= 400 ? (await res.text().catch(() => "")).slice(0, 200) : "";
    return classifyIndexNowResponse(res.status, res.headers.get("retry-after"), text);
  } catch (err) {
    return classifyIndexNowResponse(null, null, err instanceof Error ? err.message.slice(0, 200) : "network error");
  }
}

/** Exponential backoff: 15 min, 30, 60 … capped at 24 h (Retry-After wins when longer). */
export function backoffMs(attempts: number, retryAfterSec: number | null = null): number {
  const base = Math.min(24 * 3600_000, 15 * 60_000 * 2 ** Math.max(0, attempts - 1));
  return Math.max(base, (retryAfterSec ?? 0) * 1000);
}

/**
 * Thin, typed wrappers over the official Google endpoints used by SEO & Visibility:
 *   Search Console API (webmasters/v3 + searchconsole/v1) and Site Verification API v1.
 * Every non-2xx response becomes a GoogleApiError with a coarse `kind` so callers can decide:
 *   auth → needs reconnect (never retried), permission → property access lost,
 *   quota/transient → back off (honoring Retry-After), invalid/not_found → surface, don't retry.
 */
import { redactSecrets, type FetchLike } from "@/lib/google-seo/oauth";

export type GoogleErrorKind = "auth" | "permission" | "quota" | "transient" | "invalid" | "not_found";

export class GoogleApiError extends Error {
  status: number;
  kind: GoogleErrorKind;
  retryAfterSec: number | null;
  reason: string | null;
  constructor(status: number, kind: GoogleErrorKind, message: string, retryAfterSec: number | null, reason: string | null) {
    super(redactSecrets(message));
    this.status = status;
    this.kind = kind;
    this.retryAfterSec = retryAfterSec;
    this.reason = reason;
  }
}

export function classifyStatus(status: number, reason: string | null): GoogleErrorKind {
  if (status === 401) return "auth";
  if (status === 429) return "quota";
  if (status === 403) {
    if (reason && /rateLimit|quota|userRateLimitExceeded|dailyLimitExceeded/i.test(reason)) return "quota";
    if (reason && /insufficientPermissions|ACCESS_TOKEN_SCOPE_INSUFFICIENT/i.test(reason)) return "auth";
    return "permission";
  }
  if (status === 404) return "not_found";
  if (status >= 500 || status === 408) return "transient";
  return "invalid";
}

export type ApiCtx = { token: string; transport?: FetchLike; timeoutMs?: number };

/** Shared JSON request helper (also used by the Business Profile client). */
export async function call<T>(ctx: ApiCtx, method: string, url: string, body?: unknown): Promise<T> {
  const transport = ctx.transport ?? fetch;
  let res: Response;
  try {
    res = await transport(url, {
      method,
      headers: {
        Authorization: `Bearer ${ctx.token}`,
        ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(ctx.timeoutMs ?? 20_000),
    });
  } catch (err) {
    throw new GoogleApiError(0, "transient", err instanceof Error ? err.message : "network error", null, null);
  }
  const text = await res.text();
  let json: unknown = null;
  if (text) {
    try {
      json = JSON.parse(text);
    } catch {
      json = null;
    }
  }
  if (!res.ok) {
    const err = (json as { error?: { message?: string; status?: string; errors?: { reason?: string }[]; details?: { reason?: string; metadata?: Record<string, string> }[] } } | null)?.error;
    const baseReason = err?.errors?.[0]?.reason ?? err?.details?.[0]?.reason ?? err?.status ?? null;
    // Google puts the quota limit in ErrorInfo metadata; 0 means the project isn't approved for the API.
    const quotaLimit = err?.details?.map((d) => d.metadata?.quota_limit_value).find((v) => typeof v === "string") ?? null;
    const reason = baseReason && quotaLimit !== null ? `${baseReason} quota_limit_value=${quotaLimit}` : baseReason;
    const ra = Number(res.headers.get("retry-after"));
    throw new GoogleApiError(
      res.status,
      classifyStatus(res.status, reason),
      err?.message || `Google request failed (${res.status})`,
      Number.isFinite(ra) && ra > 0 ? ra : null,
      reason
    );
  }
  return (json ?? {}) as T;
}

const WM = "https://www.googleapis.com/webmasters/v3";
const enc = encodeURIComponent;

export async function listSites(ctx: ApiCtx): Promise<{ siteUrl: string; permissionLevel: string }[]> {
  const json = await call<{ siteEntry?: { siteUrl?: string; permissionLevel?: string }[] }>(ctx, "GET", `${WM}/sites`);
  return (json.siteEntry ?? [])
    .filter((s): s is { siteUrl: string; permissionLevel: string } => typeof s.siteUrl === "string" && typeof s.permissionLevel === "string")
    .slice(0, 1000);
}

export async function getSite(ctx: ApiCtx, siteUrl: string): Promise<{ siteUrl: string; permissionLevel: string }> {
  return call(ctx, "GET", `${WM}/sites/${enc(siteUrl)}`);
}

export async function addSite(ctx: ApiCtx, siteUrl: string): Promise<void> {
  await call(ctx, "PUT", `${WM}/sites/${enc(siteUrl)}`);
}

export type SitemapInfo = {
  path?: string;
  lastSubmitted?: string;
  lastDownloaded?: string;
  isPending?: boolean;
  isSitemapsIndex?: boolean;
  type?: string;
  warnings?: string | number;
  errors?: string | number;
  contents?: { type?: string; submitted?: string | number }[];
};

export async function submitSitemap(ctx: ApiCtx, siteUrl: string, feedpath: string): Promise<void> {
  await call(ctx, "PUT", `${WM}/sites/${enc(siteUrl)}/sitemaps/${enc(feedpath)}`);
}

export async function getSitemap(ctx: ApiCtx, siteUrl: string, feedpath: string): Promise<SitemapInfo> {
  return call(ctx, "GET", `${WM}/sites/${enc(siteUrl)}/sitemaps/${enc(feedpath)}`);
}

export type SearchAnalyticsRow = { keys?: string[]; clicks: number; impressions: number; ctr: number; position: number };

export async function searchAnalyticsQuery(ctx: ApiCtx, siteUrl: string, body: Record<string, unknown>): Promise<SearchAnalyticsRow[]> {
  const json = await call<{ rows?: SearchAnalyticsRow[] }>(ctx, "POST", `${WM}/sites/${enc(siteUrl)}/searchAnalytics/query`, body);
  return json.rows ?? [];
}

export type IndexStatusResult = {
  verdict?: string;
  coverageState?: string;
  robotsTxtState?: string;
  indexingState?: string;
  lastCrawlTime?: string;
  pageFetchState?: string;
  googleCanonical?: string;
  userCanonical?: string;
  sitemap?: string[];
  referringUrls?: string[];
  crawledAs?: string;
};

export async function inspectUrl(ctx: ApiCtx, siteUrl: string, inspectionUrl: string): Promise<{ indexStatusResult: IndexStatusResult | null; inspectionResultLink: string | null }> {
  const json = await call<{ inspectionResult?: { indexStatusResult?: IndexStatusResult; inspectionResultLink?: string } }>(
    ctx,
    "POST",
    "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect",
    { inspectionUrl, siteUrl, languageCode: "en-US" }
  );
  return {
    indexStatusResult: json.inspectionResult?.indexStatusResult ?? null,
    inspectionResultLink: json.inspectionResult?.inspectionResultLink ?? null,
  };
}

const SV = "https://www.googleapis.com/siteVerification/v1";

export async function getVerificationToken(ctx: ApiCtx, identifier: string): Promise<{ method: string; token: string }> {
  return call(ctx, "POST", `${SV}/token`, { site: { type: "SITE", identifier }, verificationMethod: "META" });
}

export async function insertVerification(ctx: ApiCtx, identifier: string): Promise<{ id?: string; owners?: string[]; site?: { identifier?: string } }> {
  return call(ctx, "POST", `${SV}/webResource?verificationMethod=META`, { site: { type: "SITE", identifier } });
}

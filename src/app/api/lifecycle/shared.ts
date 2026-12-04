/**
 * Helpers shared by the lifecycle email routes (one-click actions, click redirect, unsubscribe,
 * preferences).
 */
import { NextResponse, type NextRequest } from "next/server";
import { getPlatformRootDomain } from "@/lib/site-metadata";
import { getPlatformApexOrigin } from "@/lib/portal-url";
import type { DoneMessageKey } from "@/app/email-preferences/done/messages";

/** Link scanners and unfurlers: never let them act on a one-click link. */
const BOT_UA_RE =
  /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|quora link|whatsapp|telegram|discord|slack|vkshare|w3c_validator|headless|lighthouse|pingdom|uptime|monitor|curl|wget|python-requests|axios|node-fetch|go-http-client|java\/|okhttp|barracuda|proofpoint|mimecast/i;

export function isAutomatedRequest(request: NextRequest): boolean {
  if (request.method === "HEAD") return true;
  const ua = request.headers.get("user-agent") ?? "";
  if (!ua || BOT_UA_RE.test(ua)) return true;
  const purpose = request.headers.get("purpose") ?? request.headers.get("sec-purpose") ?? "";
  return /prefetch|prerender/i.test(purpose);
}

function noStore(response: NextResponse): NextResponse {
  response.headers.set("Cache-Control", "no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Referrer-Policy", "no-referrer");
  return response;
}

/** 303 to the branded confirmation page. */
export function redirectToDone(
  request: NextRequest,
  message: DoneMessageKey,
  extra: { date?: string | null; token?: string | null } = {}
): NextResponse {
  const url = new URL("/email-preferences/done", request.nextUrl.origin);
  url.searchParams.set("m", message);
  if (extra.date) url.searchParams.set("d", extra.date);
  if (extra.token) url.searchParams.set("t", extra.token);
  return noStore(NextResponse.redirect(url, 303));
}

export function redirectTo(url: string | URL, status: 302 | 303 = 302): NextResponse {
  return noStore(NextResponse.redirect(url, status));
}

/** Hostnames a click may land on: ShootPortal's own domain and its subdomains, plus the app URL host. */
function isOwnHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  const root = getPlatformRootDomain().toLowerCase();
  if (host === root || host.endsWith(`.${root}`)) return true;
  try {
    return host === new URL(getPlatformApexOrigin()).hostname.toLowerCase();
  } catch {
    return false;
  }
}

/**
 * Same-site destination for the click redirect, or null. Relative paths resolve against the
 * platform origin. Rejects other hosts, protocol-relative and backslash tricks, credentials and
 * non-http(s) schemes, so /api/lifecycle/c can never be used as an open redirect.
 */
export function safeDestination(raw: string | null | undefined): string | null {
  const value = (raw ?? "").trim();
  if (!value || value.length > 2000) return null;
  if (/[\u0000-\u001f\\]/.test(value)) return null;
  const origin = getPlatformApexOrigin();
  let url: URL;
  try {
    if (value.startsWith("/")) {
      if (value.startsWith("//")) return null;
      url = new URL(value, origin);
    } else {
      url = new URL(value);
    }
  } catch {
    return null;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  if (url.protocol === "http:" && process.env.NODE_ENV === "production") return null;
  if (url.username || url.password) return null;
  if (!isOwnHost(url.hostname)) return null;
  return url.toString();
}

export function platformHomeUrl(): string {
  return `${getPlatformApexOrigin()}/`;
}

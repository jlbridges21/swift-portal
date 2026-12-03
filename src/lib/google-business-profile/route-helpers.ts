/**
 * Shared guard + response mapping for /api/seo/gbp/* routes.
 * Owner admin of the current tenant only (requireSeoOwner); mutating requests must also come from
 * the same origin (CSRF defense on top of JSON-only bodies). The business id always comes from the
 * server-resolved tenant.
 */
import { NextResponse } from "next/server";
import { noStore, requireSeoOwner, type SeoAuth } from "@/lib/google-seo/api-auth";
import { GbpSetupRequiredError } from "@/lib/google-business-profile/connection-store";
import type { GbpFail, GbpFailCode } from "@/lib/google-business-profile/service";

export function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // same-origin fetches from older browsers / server calls
  const host = (request.headers.get("x-forwarded-host") || request.headers.get("host") || "").split(",")[0]!.trim().toLowerCase();
  try {
    return new URL(origin).host.toLowerCase() === host;
  } catch {
    return false;
  }
}

export async function gbpRouteAuth(request: Request, opts: { mutating?: boolean } = {}): Promise<SeoAuth> {
  if (opts.mutating && !sameOrigin(request)) {
    return { ok: false, response: NextResponse.json({ error: "Cross-site request refused." }, { status: 403 }) };
  }
  return requireSeoOwner();
}

const STATUS: Record<GbpFailCode, number> = {
  not_configured: 503,
  not_connected: 409,
  no_location: 409,
  needs_reconnect: 409,
  api_disabled: 503,
  api_not_approved: 503,
  permission: 403,
  quota: 429,
  budget: 429,
  transient: 502,
  invalid: 400,
  not_found: 404,
  stale: 409,
  duplicate: 409,
  not_eligible: 400,
};

export function failResponse(f: GbpFail, extra: Record<string, unknown> = {}): NextResponse {
  return noStore(NextResponse.json({ error: f.message, code: f.code, ...extra }, { status: STATUS[f.code] ?? 400 }));
}

export function ok(body: Record<string, unknown>): NextResponse {
  return noStore(NextResponse.json(body));
}

export function caught(e: unknown, what: string): NextResponse {
  if (e instanceof GbpSetupRequiredError) return NextResponse.json({ error: e.message, code: "setup_required" }, { status: 503 });
  console.error(`[gbp] ${what} failed`, e instanceof Error ? e.message.slice(0, 160) : "error");
  return NextResponse.json({ error: `Could not ${what}.` }, { status: 500 });
}

export const CONSENT_MAX = 600;

import { NextResponse } from "next/server";
import { getBusinessPortalOriginById, getPlatformApexOrigin, isPlatformApexHostname } from "@/lib/portal-url";
import { completeGbpConnect } from "@/lib/google-business-profile/service";
import { gbpRedirectUri } from "@/lib/google-business-profile/config";

const DASHBOARD_PATH = "/admin/sites/seo";

function callbackHostAllowed(host: string): boolean {
  const h = host.toLowerCase().split(":")[0] ?? "";
  if (isPlatformApexHostname(h)) return true;
  try {
    return process.env.NODE_ENV !== "production" && new URL(gbpRedirectUri()).hostname === h;
  } catch {
    return false;
  }
}

/** Only ever send the browser back to this business's own portal origin (or localhost in dev). */
function returnUrl(requested: string | null, portalOrigin: string, query: string): string {
  let origin = portalOrigin;
  try {
    if (requested) {
      const r = new URL(requested);
      const p = new URL(portalOrigin);
      if (r.origin === p.origin) origin = r.origin;
      else if (process.env.NODE_ENV !== "production" && (r.hostname === "localhost" || r.hostname.endsWith(".localhost"))) origin = r.origin;
    }
  } catch {
    origin = portalOrigin;
  }
  return `${origin.replace(/\/$/, "")}${DASHBOARD_PATH}?tab=profile&${query}`;
}

/**
 * GET /api/integrations/google-business-profile/callback — Google redirects here after consent.
 * Validates the sealed single-use state, exchanges the code (PKCE) and stores encrypted tokens.
 * The owner then chooses which Business Profile to manage — nothing is selected automatically.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const host = (request.headers.get("x-forwarded-host") || request.headers.get("host") || url.host).split(",")[0]!.trim();
  if (!callbackHostAllowed(host)) {
    return NextResponse.json({ error: "This callback is only accepted on the ShootPortal domain." }, { status: 400 });
  }
  const outcome = await completeGbpConnect({ state: url.searchParams.get("state") || "", code: url.searchParams.get("code"), error: url.searchParams.get("error") }).catch(() => ({
    ok: false as const,
    reason: "unexpected_error",
    businessId: null,
    returnOrigin: null,
  }));
  if (!outcome.businessId) return NextResponse.redirect(`${getPlatformApexOrigin()}/`);
  const portalOrigin = await getBusinessPortalOriginById(outcome.businessId);
  if (!outcome.ok) return NextResponse.redirect(returnUrl(outcome.returnOrigin, portalOrigin, `gbp=error&reason=${encodeURIComponent(outcome.reason)}`));
  return NextResponse.redirect(returnUrl(outcome.returnOrigin, portalOrigin, "gbp=connected"));
}

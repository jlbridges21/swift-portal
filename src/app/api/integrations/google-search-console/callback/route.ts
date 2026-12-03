import { NextResponse, after } from "next/server";
import { getBusinessPortalOriginById, getPlatformApexOrigin, isPlatformApexHostname } from "@/lib/portal-url";
import { completeConnect, runPropertySetup } from "@/lib/google-seo/connection";
import { loadConnection } from "@/lib/google-seo/store";
import { syncReports } from "@/lib/google-seo/reports";
import { searchConsoleRedirectUri } from "@/lib/google-seo/config";

const DASHBOARD_PATH = "/admin/sites/seo";

function callbackHostAllowed(host: string): boolean {
  const h = host.toLowerCase().split(":")[0] ?? "";
  if (isPlatformApexHostname(h)) return true;
  try {
    // Local development with GOOGLE_SEARCH_CONSOLE_REDIRECT_URI=http://localhost:PORT/...
    return process.env.NODE_ENV !== "production" && new URL(searchConsoleRedirectUri()).hostname === h;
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
  return `${origin.replace(/\/$/, "")}${DASHBOARD_PATH}?${query}`;
}

/**
 * GET /api/integrations/google-search-console/callback — Google redirects here after consent.
 * Exchanges the code (PKCE, single-use state), then runs property discovery / verification /
 * sitemap submission / first sync in the background so the user lands back quickly.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const host = (request.headers.get("x-forwarded-host") || request.headers.get("host") || url.host).split(",")[0]!.trim();
  if (!callbackHostAllowed(host)) {
    return NextResponse.json({ error: "This callback is only accepted on the ShootPortal domain." }, { status: 400 });
  }
  const outcome = await completeConnect({ state: url.searchParams.get("state") || "", code: url.searchParams.get("code"), error: url.searchParams.get("error") }).catch(() => ({
    ok: false as const,
    reason: "unexpected_error",
    businessId: null,
    returnOrigin: null,
  }));
  if (!outcome.businessId) {
    return NextResponse.redirect(`${getPlatformApexOrigin()}/`);
  }
  const portalOrigin = await getBusinessPortalOriginById(outcome.businessId);
  if (!outcome.ok) {
    return NextResponse.redirect(returnUrl(outcome.returnOrigin, portalOrigin, `gsc=error&reason=${encodeURIComponent(outcome.reason)}`));
  }
  const businessId = outcome.businessId;
  after(async () => {
    try {
      const setup = await runPropertySetup(businessId);
      if (setup.status === "connected" || setup.status === "limited") {
        const row = await loadConnection(businessId);
        if (row) await syncReports(businessId, row);
      }
    } catch (err) {
      console.error("[search-console] background setup failed", { businessId, error: err instanceof Error ? err.message.slice(0, 160) : "error" });
    }
  });
  return NextResponse.redirect(returnUrl(outcome.returnOrigin, portalOrigin, "gsc=connected"));
}

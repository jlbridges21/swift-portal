import { NextResponse } from "next/server";
import { getBusinessPortalOriginById } from "@/lib/portal-url";
import { requireSeoOwner } from "@/lib/google-seo/api-auth";
import { searchConsoleConfigured } from "@/lib/google-seo/config";
import { beginConnect } from "@/lib/google-seo/connection";
import { SeoSetupRequiredError } from "@/lib/google-seo/store";

/**
 * Starts Google OAuth for Search Console (owner only). Separate from Google Calendar's grant.
 * GET /api/integrations/google-search-console/start
 */
export async function GET(request: Request) {
  const auth = await requireSeoOwner();
  if (!auth.ok) return auth.response;
  if (!searchConsoleConfigured()) {
    return NextResponse.json({ error: "Google Search Console isn’t available yet." }, { status: 503 });
  }
  const portalOrigin = await getBusinessPortalOriginById(auth.businessId);
  const host = (request.headers.get("x-forwarded-host") || request.headers.get("host") || "").split(",")[0]!.trim();
  const proto = (request.headers.get("x-forwarded-proto") || "https").split(",")[0]!.trim();
  let returnOrigin = portalOrigin;
  try {
    if (host && new URL(`${proto}://${host}`).hostname === new URL(portalOrigin).hostname) returnOrigin = `${proto}://${host}`;
    else if (process.env.NODE_ENV !== "production" && host) returnOrigin = `${proto}://${host}`;
  } catch {
    returnOrigin = portalOrigin;
  }
  try {
    const url = await beginConnect({ businessId: auth.businessId, userId: auth.profile.id, returnOrigin });
    return NextResponse.redirect(url);
  } catch (e) {
    if (e instanceof SeoSetupRequiredError) return NextResponse.json({ error: e.message }, { status: 503 });
    return NextResponse.json({ error: "Could not start Google sign-in." }, { status: 500 });
  }
}

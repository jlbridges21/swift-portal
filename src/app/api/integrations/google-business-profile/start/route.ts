import { NextResponse } from "next/server";
import { getBusinessPortalOriginById } from "@/lib/portal-url";
import { requireSeoOwner } from "@/lib/google-seo/api-auth";
import { gbpConfigured } from "@/lib/google-business-profile/config";
import { beginGbpConnect } from "@/lib/google-business-profile/service";
import { GbpSetupRequiredError } from "@/lib/google-business-profile/connection-store";

/**
 * Starts Google OAuth for Business Profile (owner only). Independent of Calendar / Search Console.
 * GET /api/integrations/google-business-profile/start
 */
export async function GET(request: Request) {
  const auth = await requireSeoOwner();
  if (!auth.ok) return auth.response;
  if (!gbpConfigured(auth.businessId)) return NextResponse.json({ error: "Google Business Profile management isn’t available yet." }, { status: 503 });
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
    return NextResponse.redirect(await beginGbpConnect({ businessId: auth.businessId, userId: auth.profile.id, returnOrigin }));
  } catch (e) {
    if (e instanceof GbpSetupRequiredError) return NextResponse.json({ error: e.message }, { status: 503 });
    return NextResponse.json({ error: "Could not start Google sign-in." }, { status: 500 });
  }
}

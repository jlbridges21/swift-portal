import { NextResponse, type NextRequest } from "next/server";
import {
  buildCustomerRefCookieValue,
  CUSTOMER_REF_COOKIE,
  customerRefCookieOptions,
  normalizeReferralCode,
  parseReferralSource,
} from "@/lib/customer-referral";
import { lookupReferrerByCode } from "@/lib/customer-referral-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Customer referral link: /r/<code>[?src=gallery]. A valid code sets the signed sp_customer_ref
 * cookie (last-touch, 90 days); every visit lands on /signup. Unknown codes, or a database
 * without migration v150, just land on /signup with no cookie.
 */
export async function GET(request: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const { code: raw } = await params;
  const target = new URL("/signup", request.nextUrl.origin);
  const response = NextResponse.redirect(target, 302);
  response.headers.set("Cache-Control", "no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");

  const code = normalizeReferralCode(raw);
  if (!code) return response;
  try {
    const referrer = await lookupReferrerByCode(code);
    if (!referrer) return response;
    const signed = buildCustomerRefCookieValue(referrer.referral_code, parseReferralSource(request.nextUrl.searchParams.get("src")));
    if (signed) response.cookies.set(CUSTOMER_REF_COOKIE, signed, customerRefCookieOptions());
  } catch (err) {
    console.error("[customer-referral] cookie set failed", { detail: err instanceof Error ? err.message : String(err) });
  }
  return response;
}

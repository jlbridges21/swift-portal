import { NextResponse, type NextRequest } from "next/server";
import { verifyLifecycleToken } from "@/lib/lifecycle/tokens";
import { saveEmailPreferences } from "@/lib/lifecycle/actions-db";
import { redirectTo } from "@/app/api/lifecycle/shared";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * RFC 8058 one-click unsubscribe (List-Unsubscribe-Post: List-Unsubscribe=One-Click). Mail
 * providers POST here with the token in the URL; we unsubscribe that address from marketing.
 * Billing and account mail are unaffected. Always answers 200 for a valid token so providers
 * don't retry; 400 for a bad one.
 */
export async function POST(request: NextRequest) {
  const payload = verifyLifecycleToken(request.nextUrl.searchParams.get("t"));
  if (!payload) return NextResponse.json({ ok: false, error: "invalid_token" }, { status: 400 });
  const saved = await saveEmailPreferences(payload.e, { unsubscribed: true });
  if (!saved.ok && saved.reason === "error") {
    return NextResponse.json({ ok: false, error: "try_again" }, { status: 500 });
  }
  return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}

/**
 * A person clicking "Unsubscribe" in an email: the preferences page opens on a one-click
 * "Unsubscribe from marketing emails?" confirmation. GET never unsubscribes by itself, so security
 * scanners that open every link in an email can't unsubscribe anyone.
 */
export async function GET(request: NextRequest) {
  const t = request.nextUrl.searchParams.get("t") ?? "";
  const url = new URL("/email-preferences", request.nextUrl.origin);
  if (t) url.searchParams.set("t", t);
  url.searchParams.set("confirm", "unsubscribe");
  return redirectTo(url, 302);
}

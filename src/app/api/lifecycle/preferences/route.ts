import { NextResponse, type NextRequest } from "next/server";
import { verifyLifecycleToken } from "@/lib/lifecycle/tokens";
import { loadEmailPreferences, saveEmailPreferences } from "@/lib/lifecycle/actions-db";
import { redirectTo } from "@/app/api/lifecycle/shared";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type JsonBody = { t?: unknown; tips?: unknown; offers?: unknown; unsubscribed?: unknown };

const noStore = { "Cache-Control": "no-store" };

/**
 * Saves email preferences for the address in a signed lifecycle token.
 *
 * - JSON (the /email-preferences page, saves on every toggle): { t, tips?, offers?, unsubscribed? }
 *   → { ok, prefs: { tips, offers, unsubscribed } }. Only the fields sent change.
 * - Form post (works without JavaScript): tips / offers checkboxes and unsubscribe_all; unchecked
 *   boxes aren't sent, so a missing field means off. Redirects back to the page.
 */
export async function POST(request: NextRequest) {
  if ((request.headers.get("content-type") ?? "").includes("application/json")) {
    const body = (await request.json().catch(() => ({}))) as JsonBody;
    const payload = verifyLifecycleToken(typeof body.t === "string" ? body.t : "");
    if (!payload) return NextResponse.json({ ok: false, error: "expired" }, { status: 401, headers: noStore });
    const patch: { tips?: boolean; offers?: boolean; unsubscribed?: boolean } = {};
    if (typeof body.tips === "boolean") patch.tips = body.tips;
    if (typeof body.offers === "boolean") patch.offers = body.offers;
    if (typeof body.unsubscribed === "boolean") patch.unsubscribed = body.unsubscribed;
    // Turning a topic back on is a resubscribe.
    if (patch.unsubscribed === undefined && (patch.tips === true || patch.offers === true)) patch.unsubscribed = false;
    const saved = await saveEmailPreferences(payload.e, patch);
    if (!saved.ok) return NextResponse.json({ ok: false, error: saved.reason }, { status: saved.reason === "unavailable" ? 503 : 500, headers: noStore });
    const prefs = await loadEmailPreferences(payload.e);
    return NextResponse.json(
      { ok: true, prefs: { tips: prefs.tips, offers: prefs.offers, unsubscribed: Boolean(prefs.unsubscribedAt) } },
      { headers: noStore }
    );
  }

  const form = await request.formData().catch(() => null);
  const t = typeof form?.get("t") === "string" ? (form?.get("t") as string) : "";
  const payload = verifyLifecycleToken(t);
  const back = new URL("/email-preferences", request.nextUrl.origin);
  if (t) back.searchParams.set("t", t);
  if (!payload || !form) {
    back.searchParams.set("error", "invalid");
    return redirectTo(back, 303);
  }
  const unsubscribeAll = form.get("unsubscribe_all") === "1";
  const saved = await saveEmailPreferences(payload.e, {
    tips: !unsubscribeAll && form.get("tips") === "1",
    offers: !unsubscribeAll && form.get("offers") === "1",
    unsubscribed: unsubscribeAll,
  });
  back.searchParams.set(saved.ok ? "saved" : "error", saved.ok ? "1" : saved.reason);
  return redirectTo(back, 303);
}

import type { NextRequest } from "next/server";
import { verifyLifecycleToken } from "@/lib/lifecycle/tokens";
import { saveEmailPreferences } from "@/lib/lifecycle/actions-db";
import { redirectTo } from "@/app/api/lifecycle/shared";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Saves the /email-preferences form (plain HTML form post, works without JavaScript) and returns
 * to the page. Unchecked boxes aren't sent, so a missing field means off.
 */
export async function POST(request: NextRequest) {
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

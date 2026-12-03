import { z } from "zod";
import { caught, failResponse, gbpRouteAuth, ok } from "@/lib/google-business-profile/route-helpers";
import { loadGbpConnection } from "@/lib/google-business-profile/connection-store";
import { connectionView, copyToShootPortal, disconnectGbp, getProfile, listLocationChoices, manualRefresh, selectLocation } from "@/lib/google-business-profile/service";
import { loadWebsiteScope } from "@/lib/google-seo/site-scope";

/**
 * GET /api/seo/gbp?section=status|locations|profile[&refresh=1]
 * Connection status, the location picker list, or the (cached) profile snapshot.
 */
export async function GET(request: Request) {
  const auth = await gbpRouteAuth(request);
  if (!auth.ok) return auth.response;
  const url = new URL(request.url);
  const section = url.searchParams.get("section") ?? "status";
  const refresh = url.searchParams.get("refresh") === "1";
  try {
    if (section === "locations") {
      const scope = await loadWebsiteScope(auth.businessId);
      const r = await listLocationChoices(auth.businessId, { refresh, website: scope.published ? scope.origin : null });
      return r.ok ? ok({ choices: r.choices, email: r.email }) : failResponse(r);
    }
    if (section === "profile") {
      const r = await getProfile(auth.businessId, { refresh });
      return r.ok ? ok({ profile: r.profile, stale: r.stale }) : failResponse(r);
    }
    return ok({ connection: connectionView(await loadGbpConnection(auth.businessId), false, auth.businessId) });
  } catch (e) {
    return caught(e, "load Business Profile");
  }
}

const Body = z.discriminatedUnion("action", [
  z.object({ action: z.literal("select"), accountName: z.string().max(60), locationName: z.string().max(60) }),
  z.object({ action: z.literal("refresh") }),
  z.object({ action: z.literal("disconnect") }),
  z.object({
    action: z.literal("to_shootportal"),
    fields: z.object({ title: z.boolean().optional(), phone: z.boolean().optional(), description: z.boolean().optional(), categories: z.boolean().optional(), serviceAreas: z.boolean().optional() }),
  }),
]);

/** POST /api/seo/gbp — select location, refresh, disconnect, copy Google values into ShootPortal. */
export async function POST(request: Request) {
  const auth = await gbpRouteAuth(request, { mutating: true });
  if (!auth.ok) return auth.response;
  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return failResponse({ ok: false, code: "invalid", message: "Invalid request." });
  const b = parsed.data;
  try {
    if (b.action === "select") {
      const r = await selectLocation(auth.businessId, auth.profile.id, b.accountName, b.locationName);
      return r.ok ? ok({ connection: connectionView(await loadGbpConnection(auth.businessId), false, auth.businessId) }) : failResponse(r);
    }
    if (b.action === "refresh") {
      const r = await manualRefresh(auth.businessId);
      return r.ok ? ok({ profile: r.profile }) : failResponse(r);
    }
    if (b.action === "disconnect") {
      const r = await disconnectGbp(auth.businessId);
      return ok({ disconnected: true, revoked: r.revoked });
    }
    const r = await copyToShootPortal(auth.businessId, auth.profile.id, b.fields);
    return r.ok ? ok({ updated: r.updated }) : failResponse(r);
  } catch (e) {
    return caught(e, "update Business Profile");
  }
}

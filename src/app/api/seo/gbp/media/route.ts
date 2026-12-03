import { z } from "zod";
import { caught, CONSENT_MAX, failResponse, gbpRouteAuth, ok } from "@/lib/google-business-profile/route-helpers";
import { deleteBusinessPhoto, getMedia, loadPublishables, publishLogo, publishPortfolioPhoto } from "@/lib/google-business-profile/content";
import { loadGbpConnection } from "@/lib/google-business-profile/connection-store";

/**
 * GET /api/seo/gbp/media?section=google|candidates[&refresh=1]
 * google: photos on the Google profile (business + customer). candidates: published portfolio photos.
 */
export async function GET(request: Request) {
  const auth = await gbpRouteAuth(request);
  if (!auth.ok) return auth.response;
  const url = new URL(request.url);
  try {
    if (url.searchParams.get("section") === "candidates") {
      const row = await loadGbpConnection(auth.businessId);
      const r = await loadPublishables(auth.businessId, row?.status === "connected" ? row.location_name : null);
      return ok({ candidates: r.candidates, projects: r.projects });
    }
    const r = await getMedia(auth.businessId, { refresh: url.searchParams.get("refresh") === "1" });
    return r.ok ? ok({ media: r.media }) : failResponse(r);
  } catch (e) {
    return caught(e, "load photos");
  }
}

const Key = z.string().regex(/^[A-Za-z0-9_-]{8,80}$/);
const Uuid = z.string().regex(/^[0-9a-f-]{36}$/i);
const Body = z.discriminatedUnion("action", [
  z.object({ action: z.literal("publish"), mediaId: Uuid, projectId: Uuid, category: z.string().max(20), consentText: z.string().min(10).max(CONSENT_MAX), batchKey: z.string().regex(/^[A-Za-z0-9_-]{8,40}$/) }),
  z.object({ action: z.literal("logo"), consentText: z.string().min(10).max(CONSENT_MAX), idempotencyKey: Key }),
  z.object({ action: z.literal("delete"), key: z.string().max(200), consentText: z.string().min(10).max(CONSENT_MAX), idempotencyKey: Key }),
]);

/** POST /api/seo/gbp/media — publish ONE approved portfolio photo / the logo, or remove a business photo. */
export async function POST(request: Request) {
  const auth = await gbpRouteAuth(request, { mutating: true });
  if (!auth.ok) return auth.response;
  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return failResponse({ ok: false, code: "invalid", message: "Invalid request." });
  const b = parsed.data;
  try {
    if (b.action === "publish") {
      const r = await publishPortfolioPhoto(auth.businessId, auth.profile.id, b);
      return r.ok ? ok({ status: r.status, media: r.media }) : failResponse(r);
    }
    if (b.action === "logo") {
      const r = await publishLogo(auth.businessId, auth.profile.id, b);
      return r.ok ? ok({ published: true }) : failResponse(r);
    }
    const r = await deleteBusinessPhoto(auth.businessId, auth.profile.id, b);
    return r.ok ? ok({ deleted: true }) : failResponse(r);
  } catch (e) {
    return caught(e, "publish the photo");
  }
}

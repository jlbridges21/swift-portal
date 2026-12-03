import { z } from "zod";
import { caught, CONSENT_MAX, failResponse, gbpRouteAuth, ok } from "@/lib/google-business-profile/route-helpers";
import { deleteReviewReply, getReviews, replyToReview } from "@/lib/google-business-profile/content";

/** GET /api/seo/gbp/reviews[?refresh=1] — the connected location's Google reviews (cached ≤ 1 h). */
export async function GET(request: Request) {
  const auth = await gbpRouteAuth(request);
  if (!auth.ok) return auth.response;
  try {
    const r = await getReviews(auth.businessId, { refresh: new URL(request.url).searchParams.get("refresh") === "1" });
    return r.ok ? ok({ reviews: r.reviews }) : failResponse(r);
  } catch (e) {
    return caught(e, "load reviews");
  }
}

const Key = z.string().regex(/^[A-Za-z0-9_-]{8,80}$/);
const Body = z.discriminatedUnion("action", [
  z.object({ action: z.literal("reply"), reviewId: z.string().max(200), comment: z.string().min(1).max(4200), consentText: z.string().min(10).max(CONSENT_MAX), idempotencyKey: Key }),
  z.object({ action: z.literal("delete_reply"), reviewId: z.string().max(200), consentText: z.string().min(10).max(CONSENT_MAX), idempotencyKey: Key }),
]);

/** POST /api/seo/gbp/reviews — publish / remove an owner-approved reply. Never automatic. */
export async function POST(request: Request) {
  const auth = await gbpRouteAuth(request, { mutating: true });
  if (!auth.ok) return auth.response;
  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return failResponse({ ok: false, code: "invalid", message: "Invalid request." });
  const b = parsed.data;
  try {
    const r = b.action === "reply" ? await replyToReview(auth.businessId, auth.profile.id, b) : await deleteReviewReply(auth.businessId, auth.profile.id, b);
    return r.ok ? ok({ review: r.review }) : failResponse(r);
  } catch (e) {
    return caught(e, "update the reply");
  }
}

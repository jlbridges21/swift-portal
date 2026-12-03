import { z } from "zod";
import { caught, CONSENT_MAX, failResponse, gbpRouteAuth, ok } from "@/lib/google-business-profile/route-helpers";
import { createPost, getPosts, removePost } from "@/lib/google-business-profile/content";

/** GET /api/seo/gbp/posts[?refresh=1] — the location's Google posts. */
export async function GET(request: Request) {
  const auth = await gbpRouteAuth(request);
  if (!auth.ok) return auth.response;
  try {
    const r = await getPosts(auth.businessId, { refresh: new URL(request.url).searchParams.get("refresh") === "1" });
    return r.ok ? ok({ posts: r.posts, fetchedAt: r.fetchedAt }) : failResponse(r);
  } catch (e) {
    return caught(e, "load posts");
  }
}

const Key = z.string().regex(/^[A-Za-z0-9_-]{8,80}$/);
const Uuid = z.string().regex(/^[0-9a-f-]{36}$/i);
const Body = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("create"),
    summary: z.string().min(1).max(1600),
    cta: z.enum(["LEARN_MORE", "BOOK", "CALL", "NONE"]),
    ctaTarget: z.enum(["website", "project", "booking"]).nullable(),
    projectId: Uuid.nullable(),
    mediaId: Uuid.nullable(),
    consentText: z.string().min(10).max(CONSENT_MAX),
    idempotencyKey: Key,
  }),
  z.object({ action: z.literal("delete"), key: z.string().max(200), consentText: z.string().min(10).max(CONSENT_MAX), idempotencyKey: Key }),
]);

/** POST /api/seo/gbp/posts — publish or delete an owner-approved post. No scheduling, no automation. */
export async function POST(request: Request) {
  const auth = await gbpRouteAuth(request, { mutating: true });
  if (!auth.ok) return auth.response;
  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return failResponse({ ok: false, code: "invalid", message: "Invalid request." });
  const b = parsed.data;
  try {
    if (b.action === "create") {
      const r = await createPost(auth.businessId, auth.profile.id, b);
      return r.ok ? ok({ post: r.post }) : failResponse(r);
    }
    const r = await removePost(auth.businessId, auth.profile.id, b);
    return r.ok ? ok({ deleted: true }) : failResponse(r);
  } catch (e) {
    return caught(e, "update posts");
  }
}

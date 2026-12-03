import { z } from "zod";
import { caught, CONSENT_MAX, failResponse, gbpRouteAuth, ok } from "@/lib/google-business-profile/route-helpers";
import { applyApprovedChanges } from "@/lib/google-business-profile/service";
import { addBookingLink, removeBookingLink } from "@/lib/google-business-profile/content";
import { DAYS } from "@/lib/google-business-profile/types";
import type { ApprovedChange } from "@/lib/google-business-profile/model";

const Cat = z.object({ id: z.string().max(140), name: z.string().max(140) });
const Change = z.discriminatedUnion("field", [
  z.object({ field: z.literal("title"), value: z.string().max(120) }),
  z.object({ field: z.literal("phone"), value: z.string().max(40) }),
  z.object({ field: z.literal("website"), value: z.string().max(300) }),
  z.object({ field: z.literal("description"), value: z.string().max(900) }),
  z.object({ field: z.literal("categories"), primary: Cat, additional: z.array(Cat).max(9) }),
  z.object({ field: z.literal("serviceAreas"), places: z.array(z.object({ placeId: z.string().max(300), name: z.string().max(160) })).max(20) }),
  z.object({ field: z.literal("hours"), hours: z.array(z.object({ day: z.enum(DAYS as [string, ...string[]]), open: z.string().max(5), close: z.string().max(5) })).max(28) }),
  z.object({ field: z.literal("services"), add: z.array(z.object({ name: z.string().max(140), description: z.string().max(300) })).min(1).max(20) }),
]);
const Digest = z.string().max(20);

const Body = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("apply"),
    changes: z.array(Change).min(1).max(8),
    expected: z.record(z.string(), Digest),
    consentText: z.string().min(10).max(CONSENT_MAX),
    idempotencyKey: z.string().regex(/^[A-Za-z0-9_-]{8,80}$/),
  }),
  z.object({ action: z.literal("add_booking_link"), consentText: z.string().min(10).max(CONSENT_MAX), idempotencyKey: z.string().regex(/^[A-Za-z0-9_-]{8,80}$/) }),
  z.object({ action: z.literal("remove_booking_link"), key: z.string().max(200), consentText: z.string().min(10).max(CONSENT_MAX), idempotencyKey: z.string().regex(/^[A-Za-z0-9_-]{8,80}$/) }),
]);

/** POST /api/seo/gbp/profile — publish owner-approved profile changes / booking link to Google. */
export async function POST(request: Request) {
  const auth = await gbpRouteAuth(request, { mutating: true });
  if (!auth.ok) return auth.response;
  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return failResponse({ ok: false, code: "invalid", message: "Invalid request." });
  const b = parsed.data;
  try {
    if (b.action === "add_booking_link") {
      const r = await addBookingLink(auth.businessId, auth.profile.id, b);
      return r.ok ? ok({ uri: r.uri }) : failResponse(r);
    }
    if (b.action === "remove_booking_link") {
      const r = await removeBookingLink(auth.businessId, auth.profile.id, b);
      return r.ok ? ok({ removed: true }) : failResponse(r);
    }
    const r = await applyApprovedChanges(auth.businessId, auth.profile.id, {
      changes: b.changes as ApprovedChange[],
      expected: b.expected,
      consentText: b.consentText,
      idempotencyKey: b.idempotencyKey,
    });
    if (!r.ok) return failResponse(r, { profile: "profile" in r ? r.profile ?? null : null, staleFields: "staleFields" in r ? r.staleFields ?? [] : [] });
    return ok({ results: r.results, profile: r.profile });
  } catch (e) {
    return caught(e, "publish to Google");
  }
}

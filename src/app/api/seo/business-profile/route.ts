import { NextResponse } from "next/server";
import { z } from "zod";
import { noStore, requireSeoOwner } from "@/lib/google-seo/api-auth";
import { SeoSetupRequiredError } from "@/lib/google-seo/store";
import { loadBusinessProfile, saveBusinessProfile, type BusinessProfilePatch } from "@/lib/google-business-profile/store";
import { validateProfileUrl, validateReviewUrl } from "@/lib/google-business-profile/links";
import { sanitizeWizard } from "@/lib/google-business-profile/wizard";

const Body = z.object({
  profileUrl: z.string().max(600).nullable().optional(),
  reviewUrl: z.string().max(600).nullable().optional(),
  wizard: z.unknown().optional(),
  setupConfirmed: z.boolean().optional(),
  verificationConfirmed: z.boolean().optional(),
  dismiss: z.string().max(160).optional(),
  undismiss: z.string().max(160).optional(),
});

/** GET /api/seo/business-profile — the owner's saved Google links (for the website testimonials link). */
export async function GET() {
  const auth = await requireSeoOwner();
  if (!auth.ok) return auth.response;
  try {
    const p = await loadBusinessProfile(auth.businessId);
    return noStore(NextResponse.json({ profileUrl: p.profileUrl, reviewUrl: p.reviewUrl }));
  } catch (e) {
    if (e instanceof SeoSetupRequiredError) return noStore(NextResponse.json({ profileUrl: null, reviewUrl: null }));
    return NextResponse.json({ error: "Could not load." }, { status: 500 });
  }
}

/** PATCH /api/seo/business-profile — save links, wizard progress, confirmations, dismissals. */
export async function PATCH(request: Request) {
  const auth = await requireSeoOwner();
  if (!auth.ok) return auth.response;
  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const b = parsed.data;
  const patch: BusinessProfilePatch = {};
  if (b.profileUrl !== undefined) {
    if (b.profileUrl === null || b.profileUrl.trim() === "") patch.profileUrl = null;
    else {
      const v = validateProfileUrl(b.profileUrl);
      if (!v.ok) return NextResponse.json({ error: v.error, field: "profileUrl" }, { status: 400 });
      patch.profileUrl = v.url;
    }
  }
  if (b.reviewUrl !== undefined) {
    if (b.reviewUrl === null || b.reviewUrl.trim() === "") patch.reviewUrl = null;
    else {
      const v = validateReviewUrl(b.reviewUrl);
      if (!v.ok) return NextResponse.json({ error: v.error, field: "reviewUrl" }, { status: 400 });
      patch.reviewUrl = v.url;
    }
  }
  if (b.wizard !== undefined) patch.wizard = sanitizeWizard(b.wizard);
  if (b.setupConfirmed !== undefined) patch.setupConfirmed = b.setupConfirmed;
  if (b.verificationConfirmed !== undefined) patch.verificationConfirmed = b.verificationConfirmed;
  try {
    if (b.dismiss || b.undismiss) {
      const current = await loadBusinessProfile(auth.businessId);
      const next = { ...current.dismissed };
      if (b.dismiss) next[b.dismiss] = new Date().toISOString().slice(0, 10);
      if (b.undismiss) delete next[b.undismiss];
      patch.dismissed = next;
    }
    const saved = await saveBusinessProfile(auth.businessId, auth.profile.id, patch);
    return noStore(NextResponse.json({ profile: saved }));
  } catch (e) {
    if (e instanceof SeoSetupRequiredError) return NextResponse.json({ error: e.message }, { status: 503 });
    return NextResponse.json({ error: "Could not save." }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import {
  deletePartner,
  getPartnerById,
  getPartnerDeleteBlockers,
  updatePartner,
} from "@/lib/partners";

type RouteParams = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: RouteParams) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const { id } = await params;
  const partner = await getPartnerById(id);
  if (!partner) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ partner: { ...partner, invite_token_hash: undefined } });
}

export async function PATCH(request: Request, { params }: RouteParams) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const { id } = await params;

  try {
    const body = await request.json();
    const partner = await updatePartner(
      id,
      {
        name: body.name,
        email: body.email,
        brandName: body.brandName ?? body.brand_name,
        website: body.website,
        referralCode: body.referralCode ?? body.referral_code,
        commissionRatePct:
          body.commissionRatePct != null
            ? Number(body.commissionRatePct)
            : body.commission_rate_pct != null
              ? Number(body.commission_rate_pct)
              : undefined,
        status: body.status,
        notes: body.notes,
        referralDiscountEnabled:
          body.referralDiscountEnabled !== undefined
            ? body.referralDiscountEnabled
            : body.referral_discount_enabled !== undefined
              ? body.referral_discount_enabled
              : undefined,
        referralDiscountAmountCents:
          body.referralDiscountAmountCents !== undefined
            ? body.referralDiscountAmountCents
            : body.referral_discount_amount_cents !== undefined
              ? body.referral_discount_amount_cents
              : undefined,
        referralDiscountDurationMonths:
          body.referralDiscountDurationMonths !== undefined
            ? body.referralDiscountDurationMonths
            : body.referral_discount_duration_months !== undefined
              ? body.referral_discount_duration_months
              : undefined,
        clearReferralDiscountOverride: Boolean(body.clearReferralDiscountOverride),
      },
      { id: auth.profile.id, email: auth.profile.email }
    );
    return NextResponse.json({ partner: { ...partner, invite_token_hash: undefined } });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to update partner" },
      { status: 400 }
    );
  }
}

/**
 * DELETE ?dryRun=1 → { blockers } (what deleting would touch / why it's refused).
 * DELETE → permanently removes the partner (refused when money history exists).
 */
export async function DELETE(request: Request, { params }: RouteParams) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const { id } = await params;

  try {
    if (new URL(request.url).searchParams.get("dryRun") === "1") {
      const partner = await getPartnerById(id);
      if (!partner) return NextResponse.json({ error: "Not found" }, { status: 404 });
      const blockers = await getPartnerDeleteBlockers(id);
      const blocked = blockers.commissions + blockers.payouts + blockers.payoutRunItems > 0;
      return NextResponse.json({ blockers, blocked });
    }
    const result = await deletePartner(id, { id: auth.profile.id, email: auth.profile.email });
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to delete partner" },
      { status: 409 }
    );
  }
}

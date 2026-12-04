import { notFound } from "next/navigation";
import { requireSuperAdminPage } from "@/lib/admin-access";
import { getPartnerById } from "@/lib/partners";
import { PartnerLandingEditor } from "@/components/platform/partner-landing-editor";
import {
  buildPartnerLandingDefaultsWithOffer,
  getPartnerLandingByPartnerId,
  getPartnerLandingUpdatedByLabel,
} from "@/lib/partner-landing";
import { partnerLandingPublicUrl } from "@/lib/partner-urls";

export const dynamic = "force-dynamic";

/** Full-screen landing page editor (Profile → Landing page → Edit). */
export default async function PlatformPartnerLandingEditorPage({ params }: { params: Promise<{ id: string }> }) {
  await requireSuperAdminPage();
  const { id } = await params;
  const partner = await getPartnerById(id);
  if (!partner) notFound();

  const [landing, landingDefaults] = await Promise.all([
    getPartnerLandingByPartnerId(id),
    buildPartnerLandingDefaultsWithOffer(id, partner.brand_name),
  ]);
  const landingUpdatedByLabel = landing?.updated_by ? await getPartnerLandingUpdatedByLabel(landing.updated_by) : null;

  return (
    <PartnerLandingEditor
      partnerId={partner.id}
      brandName={partner.brand_name}
      partnerName={partner.name}
      partnerEmail={partner.email}
      referralCode={partner.referral_code}
      status={partner.status}
      commissionRatePct={partner.commission_rate_pct}
      initial={landing}
      defaults={landingDefaults}
      suggestedSlug={partner.referral_code}
      previewUrl={landing?.slug ? partnerLandingPublicUrl(landing.slug) : null}
      updatedAt={landing?.updated_at ?? null}
      updatedByLabel={landingUpdatedByLabel}
    />
  );
}

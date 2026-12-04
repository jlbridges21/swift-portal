import { notFound } from "next/navigation";
import { requireSuperAdminPage } from "@/lib/admin-access";
import { getPartnerById } from "@/lib/partners";
import { isPartnerCommissionEligible } from "@/lib/partner-commissions";
import { loadPartnerReferralRemovals, loadPlatformPartnerReferralRows } from "@/lib/partner-referral-admin";
import { ConsoleSection } from "@/components/platform/console/page-header";
import { PlatformPartnerReferralsManager } from "@/components/platform/platform-partner-referrals-manager";

export const dynamic = "force-dynamic";

export default async function PlatformPartnerReferralsPage({ params }: { params: Promise<{ id: string }> }) {
  await requireSuperAdminPage();
  const { id } = await params;
  const partner = await getPartnerById(id);
  if (!partner) notFound();

  const [rows, removals] = await Promise.all([loadPlatformPartnerReferralRows(partner.id), loadPartnerReferralRemovals(partner.id)]);

  return (
    <ConsoleSection
      title="Referred businesses"
      description="Businesses that signed up through this partner. Open one to see its account. Remove a referral only if it was made by mistake (for example, during a demo); the business itself isn't affected."
    >
      <PlatformPartnerReferralsManager
        partnerId={partner.id}
        partnerName={partner.brand_name || partner.name}
        commissionEligible={isPartnerCommissionEligible(partner)}
        rows={rows}
        removals={removals}
      />
    </ConsoleSection>
  );
}

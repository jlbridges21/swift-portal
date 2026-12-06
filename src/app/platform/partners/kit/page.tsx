import { requireSuperAdminPage } from "@/lib/admin-access";
import { samplePartnerKitContext } from "@/lib/partner-kit";
import { PartnerMarketingKit } from "@/components/partner/partner-marketing-kit";
import { ConsolePage, ConsolePageHeader } from "@/components/platform/console/page-header";

export const dynamic = "force-dynamic";

const HELP_EMAIL = process.env.LIFECYCLE_FOUNDER_EMAIL?.trim() || "jackson@shootportal.app";

/** The partner marketing kit with a sample partner, for super admins (partner emails link to /partner/kit). */
export default async function PlatformPartnerKitSamplePage() {
  await requireSuperAdminPage();
  const ctx = await samplePartnerKitContext();
  return (
    <ConsolePage>
      <ConsolePageHeader
        crumbs={[{ label: "Partners", href: "/platform/partners" }, { label: "Marketing kit" }]}
        title="Partner marketing kit"
        description="What every partner sees at /partner/kit, shown here with a sample partner. Open a partner and choose Marketing kit to see theirs with their real link and discount."
      />
      <PartnerMarketingKit ctx={ctx} helpEmail={HELP_EMAIL} cardQuery="sample=1" preview />
    </ConsolePage>
  );
}

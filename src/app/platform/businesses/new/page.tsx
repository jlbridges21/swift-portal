import { cookies } from "next/headers";
import { requireSuperAdminPage } from "@/lib/admin-access";
import { listActivePlans } from "@/lib/entitlements";
import { listActivePartnersForSelect } from "@/lib/partners";
import { PARTNER_REF_COOKIE, verifyPartnerRefCookie } from "@/lib/partner-referral";
import { NewBusinessForm } from "@/components/platform/new-business-form";
import { AdminDemoSignupTools } from "@/components/platform/admin-demo-signup-tools";
import { ConsolePage, ConsolePageHeader } from "@/components/platform/console/page-header";

export const dynamic = "force-dynamic";

export default async function NewBusinessPage() {
  await requireSuperAdminPage();
  const [plans, partners, jar] = await Promise.all([listActivePlans(), listActivePartnersForSelect(), cookies()]);
  const browserReferralCode = verifyPartnerRefCookie(jar.get(PARTNER_REF_COOKIE)?.value)?.code ?? null;

  return (
    <ConsolePage width="narrow">
      <ConsolePageHeader
        crumbs={[{ label: "Businesses", href: "/platform/businesses" }, { label: "New business" }]}
        title="New business"
        description="Set up a studio and email its first admin an invite."
      />
      <NewBusinessForm plans={plans} partners={partners} />

      <section aria-labelledby="demo-signups" className="space-y-2 pt-2">
        <h2 id="demo-signups" className="text-sm font-semibold text-heading">
          Demo sign-ups
        </h2>
        <p className="text-sm text-muted">Walk through the public sign-up yourself, for demos and testing.</p>
        <AdminDemoSignupTools browserReferralCode={browserReferralCode} />
      </section>
    </ConsolePage>
  );
}

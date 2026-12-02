import { redirect } from "next/navigation";
import { getProfile } from "@/lib/auth";
import {
  loadCalculatorPlans,
  loadPartnerClickStats,
  loadPartnerDashboardSummary,
  loadPartnerMonthlyEarnings,
  partnerLandingPublicUrl,
  resolvePartnerAccess,
} from "@/lib/partner-dashboard";
import { getPartnerLandingForAccess } from "@/lib/partner-landing";
import { PartnerOverview } from "@/components/partner/partner-overview";

export const dynamic = "force-dynamic";

export default async function PartnerOverviewPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const profile = await getProfile();
  if (!profile) redirect("/login?redirect=/partner/dashboard");

  const access = await resolvePartnerAccess(profile.id);
  if (access.kind !== "active") return null;

  const [summary, monthly, plans, landing, clicks, params] = await Promise.all([
    loadPartnerDashboardSummary(access),
    loadPartnerMonthlyEarnings(access, 12),
    loadCalculatorPlans(),
    getPartnerLandingForAccess(access),
    loadPartnerClickStats(access),
    searchParams,
  ]);

  return (
    <PartnerOverview
      summary={summary}
      monthly={monthly}
      plans={plans}
      clicks={clicks}
      landingUrl={
        landing?.slug && landing.is_active ? partnerLandingPublicUrl(landing.slug) : null
      }
      payoutsReady={Boolean(access.partner.stripe_connect_payouts_enabled)}
      welcome={params.welcome === "1"}
    />
  );
}

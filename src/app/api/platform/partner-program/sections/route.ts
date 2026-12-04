import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { listPartnerApplications, listPartners } from "@/lib/partners";
import { loadPartnerProgramCharts, loadPartnerProgramMetrics } from "@/lib/partner-program";
import {
  loadPartnerProgramSettings,
  loadReferralDiscountStripeCoupons,
  listPartnerReferralDiscountWarnings,
} from "@/lib/partner-referral-discount";
import { loadPartnerPayoutAutomationSettings } from "@/lib/partner-payout-automation";
import { listActivePlans } from "@/lib/entitlements";
import { getStripeMode } from "@/lib/stripe";
import { PARTNER_REF_COOKIE, verifyPartnerRefCookie } from "@/lib/partner-referral";

/**
 * Read-only data for one tab of /platform/partners, fetched when that tab is first opened so the
 * page doesn't run every tab's loaders on each visit. Same loaders the page used to call.
 */
export async function GET(request: Request) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;

  const section = new URL(request.url).searchParams.get("section");
  try {
    switch (section) {
      case "overview": {
        const [metrics, charts] = await Promise.all([loadPartnerProgramMetrics(), loadPartnerProgramCharts(12)]);
        return NextResponse.json({ metrics, charts });
      }
      case "applications": {
        const [applications, partners, settings] = await Promise.all([
          listPartnerApplications("all"),
          listPartners("all"),
          loadPartnerProgramSettings(),
        ]);
        return NextResponse.json({
          applications,
          partners,
          defaultCommissionRatePct: Number(settings.default_commission_rate_pct ?? 30),
        });
      }
      case "payouts": {
        const settings = await loadPartnerPayoutAutomationSettings();
        return NextResponse.json({ settings, deployMode: getStripeMode() });
      }
      case "referral_discount": {
        const [settings, coupons, warnings, plans] = await Promise.all([
          loadPartnerProgramSettings(),
          loadReferralDiscountStripeCoupons(),
          listPartnerReferralDiscountWarnings(),
          listActivePlans(),
        ]);
        const primaryPlan = plans[0];
        return NextResponse.json({
          settings,
          coupons,
          warnings,
          deployMode: getStripeMode(),
          planTrialDays: primaryPlan?.trial_days ?? 14,
          planTrialName: primaryPlan?.name ?? null,
        });
      }
      case "program_settings": {
        const settings = await loadPartnerProgramSettings();
        const browserReferralCode = verifyPartnerRefCookie((await cookies()).get(PARTNER_REF_COOKIE)?.value)?.code ?? null;
        return NextResponse.json({ settings, browserReferralCode });
      }
      default:
        return NextResponse.json({ error: "Unknown section." }, { status: 400 });
    }
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Load failed." }, { status: 500 });
  }
}

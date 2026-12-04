"use client";

import { useEffect, useState, type ComponentProps, type ReactNode } from "react";
import { Info, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConsoleSection } from "@/components/platform/console/page-header";
import type { PartnerProgramChartBucket, PartnerProgramMetrics } from "@/lib/partner-program";
import { PARTNER_COMMISSION_HOLD_DAYS } from "@/lib/partner-payout-constants";
import { PartnersManager } from "@/components/platform/partners-manager";
import { PartnerPayoutAutomationPanel } from "@/components/platform/partner-payout-automation-panel";
import { PartnerReferralDiscountSettings } from "@/components/platform/partner-referral-discount-settings";
import { PartnerReferralDiscountOverrideWarnings } from "@/components/platform/partner-referral-discount-override-warnings";
import { PartnerProgramCommissionSettings } from "@/components/platform/partner-program-commission-settings";
import { PartnerProgramCharts } from "@/components/platform/partner-program-charts";
import { AdminDemoSignupTools } from "@/components/platform/admin-demo-signup-tools";
import { usd } from "@/components/platform/partner-owner-copy";

export type LazyPartnersSection = "overview" | "applications" | "payouts" | "referral_discount" | "program_settings";

type OverviewData = { metrics: PartnerProgramMetrics; charts: PartnerProgramChartBucket[] };
type ManagerProps = ComponentProps<typeof PartnersManager>;
type ApplicationsData = {
  applications: ManagerProps["initialApplications"];
  partners: ManagerProps["initialPartners"];
  defaultCommissionRatePct: number;
};
type PayoutsData = { settings: ComponentProps<typeof PartnerPayoutAutomationPanel>["initial"]; deployMode: "test" | "live" };
type DiscountProps = ComponentProps<typeof PartnerReferralDiscountSettings>;
type ReferralDiscountData = {
  settings: DiscountProps["initial"];
  coupons: DiscountProps["initialCoupons"];
  warnings: ComponentProps<typeof PartnerReferralDiscountOverrideWarnings>["warnings"];
  deployMode: "test" | "live";
  planTrialDays: number;
  planTrialName: string | null;
};
type ProgramSettingsData = { settings: ComponentProps<typeof PartnerProgramCommissionSettings>["initial"]; browserReferralCode: string | null };

/**
 * One hash tab of /platform/partners. Its data is fetched the first time the tab is opened (the
 * shell mounts it on first activation), not on every page visit.
 */
export function LazyPartnersSectionPanel({ section }: { section: LazyPartnersSection }) {
  const [data, setData] = useState<unknown>(null);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setError(null);
    fetch(`/api/platform/partner-program/sections?section=${section}`)
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Couldn't load this tab.");
        if (!cancelled) setData(json);
      })
      .catch((e) => !cancelled && setError(e instanceof Error ? e.message : "Couldn't load this tab."));
    return () => {
      cancelled = true;
    };
  }, [section, attempt]);

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
        <p>{error}</p>
        <Button type="button" variant="outline" className="mt-3 min-h-10" onClick={() => setAttempt((n) => n + 1)}>
          Try again
        </Button>
      </div>
    );
  }
  if (!data) {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-10 text-sm text-muted" role="status">
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
        Loading…
      </div>
    );
  }

  switch (section) {
    case "overview":
      return <OverviewPanel {...(data as OverviewData)} />;
    case "applications": {
      const d = data as ApplicationsData;
      return <PartnersManager initialApplications={d.applications} initialPartners={d.partners} defaultCommissionRatePct={d.defaultCommissionRatePct} />;
    }
    case "payouts": {
      const d = data as PayoutsData;
      return <PartnerPayoutAutomationPanel initial={d.settings} deployMode={d.deployMode} />;
    }
    case "referral_discount": {
      const d = data as ReferralDiscountData;
      return (
        <div className="space-y-4">
          <PartnerReferralDiscountOverrideWarnings warnings={d.warnings} />
          <ConsoleSection>
            <PartnerReferralDiscountSettings
              initial={d.settings}
              initialCoupons={d.coupons}
              deployMode={d.deployMode}
              planTrialDays={d.planTrialDays}
              planTrialName={d.planTrialName ?? undefined}
            />
          </ConsoleSection>
        </div>
      );
    }
    case "program_settings": {
      const d = data as ProgramSettingsData;
      return (
        <div className="space-y-4">
          <ConsoleSection title="Commission and approvals">
            <PartnerProgramCommissionSettings initial={d.settings} />
          </ConsoleSection>
          <ConsoleSection title="Demo sign-ups" description="Try a partner referral sign-up yourself without earning anyone a commission.">
            <AdminDemoSignupTools browserReferralCode={d.browserReferralCode} />
          </ConsoleSection>
        </div>
      );
    }
  }
}

function OverviewPanel({ metrics, charts }: OverviewData) {
  const groups: Array<{ title: string; tiles: Array<{ label: string; value: string; info?: string }> }> = [
    {
      title: "Partners",
      tiles: [
        { label: "Partners", value: String(metrics.totalPartners), info: "Everyone in the program, active or suspended." },
        { label: "Active partners", value: String(metrics.activePartners) },
        { label: "Applications waiting", value: String(metrics.pendingApplications), info: "Applications you haven't approved or declined yet." },
      ],
    },
    {
      title: "Referred businesses",
      tiles: [
        { label: "Businesses referred", value: String(metrics.totalCustomersGenerated), info: "Every business that signed up through a partner." },
        { label: "Paying now", value: String(metrics.activePartnerReferredCustomers), info: "Referred businesses with an active paid subscription." },
        { label: "Revenue from referrals", value: usd(metrics.revenueGeneratedCents), info: "ShootPortal subscription payments collected from referred businesses." },
        { label: "Monthly revenue from referrals", value: usd(metrics.partnerGeneratedMrrCents), info: metrics.mrrDefinition },
      ],
    },
    {
      title: "Commissions",
      tiles: [
        { label: "Earned", value: usd(metrics.totalCommissionsEarnedCents), info: "All commissions partners have earned, before refunds." },
        { label: "On hold", value: usd(metrics.pendingCommissionsCents), info: `Commissions still inside the ${PARTNER_COMMISSION_HOLD_DAYS}-day hold. They become owed when it ends.` },
        { label: "Paid", value: usd(metrics.totalCommissionsPaidCents) },
      ],
    },
    {
      title: "Referral discount",
      tiles: [
        { label: "Discounts running", value: String(metrics.activeDiscountedReferrals), info: "Referred businesses still inside their discount period." },
        {
          label: "Discount given",
          value: usd(metrics.totalReferralDiscountGivenCents),
          info: "Estimate: list price minus what was actually collected on discounted invoices, in the current Stripe mode.",
        },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      {groups.map((g) => (
        <section key={g.title} aria-label={g.title}>
          <h3 className="mb-2 text-sm font-semibold text-heading">{g.title}</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {g.tiles.map((t) => (
              <div key={t.label} className="min-w-0 rounded-xl border border-border bg-card p-4">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted">{t.label}</p>
                  {t.info ? <InfoTip label={t.label}>{t.info}</InfoTip> : null}
                </div>
                <p className="mt-1 text-xl font-semibold tabular-nums text-heading">{t.value}</p>
              </div>
            ))}
          </div>
        </section>
      ))}
      <ConsoleSection title="Monthly trends" description="Last 12 months (last 6 on a phone).">
        <PartnerProgramCharts buckets={charts} />
      </ConsoleSection>
    </div>
  );
}

/** (i) button that shows a definition on hover, focus or tap. */
function InfoTip({ label, children }: { label: string; children: ReactNode }) {
  return (
    <span className="group relative inline-flex shrink-0">
      <button
        type="button"
        aria-label={`What does “${label}” mean?`}
        className="inline-flex h-6 w-6 items-center justify-center rounded-full text-muted hover:bg-subtle hover:text-heading focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
      >
        <Info className="h-3.5 w-3.5" aria-hidden />
      </button>
      <span
        role="tooltip"
        className="pointer-events-none absolute right-0 top-7 z-30 hidden w-72 max-w-[calc(100vw-3rem)] rounded-lg border border-border bg-card p-3 text-xs font-normal normal-case leading-relaxed tracking-normal text-foreground shadow-lg group-focus-within:block group-hover:block"
      >
        {children}
      </span>
    </span>
  );
}

import Link from "next/link";
import { requireSuperAdminPage } from "@/lib/admin-access";
import { listPartners } from "@/lib/partners";
import { isPartnerCommissionEligible } from "@/lib/partner-commissions";
import { loadPartnerTableRows } from "@/lib/partner-program";
import { loadPartnerPayoutAutomationSettings, nextScheduledPayoutRunDate } from "@/lib/partner-payout-automation";
import { ConsolePage, ConsolePageHeader, EmptyLine } from "@/components/platform/console/page-header";
import { ConsoleBadge } from "@/components/platform/console/status-badge";
import { DataTable, type TableColumn, type TableRow } from "@/components/platform/console/data-table";
import { PlatformPartnersProgramShell } from "@/components/platform/platform-partners-program-shell";
import { partnerStatusLabel, payoutAccountLabel, payoutAccountState, usd } from "@/components/platform/partner-owner-copy";
import { plural } from "@/lib/platform-labels";
import { consoleDate } from "@/lib/platform-time";

export const dynamic = "force-dynamic";

const COLUMNS: TableColumn[] = [
  { key: "partner", header: "Partner", type: "link", className: "min-w-[12rem]" },
  { key: "status", header: "Status", type: "badge" },
  { key: "referrals", header: "Referrals", type: "number", hint: "Businesses that signed up through this partner" },
  { key: "paying", header: "Paying referrals", type: "number", hint: "Referred businesses with an active paid subscription" },
  { key: "earned", header: "Earned", type: "money", hint: "All commissions earned, before refunds" },
  { key: "paid", header: "Paid", type: "money" },
  { key: "owed", header: "Owed now", type: "money", hint: "Past the 30-day hold and not yet paid" },
  { key: "hold", header: "On hold", type: "money", hint: "Still inside the 30-day hold" },
  {
    key: "next",
    header: "Next payout",
    type: "date",
    hint: "Next automatic monthly run, shown when automation is on and this partner would be paid. Blank = pay manually, or nothing to pay.",
  },
  { key: "account", header: "Payout account", type: "badge", defaultHidden: true },
  { key: "rate", header: "Commission %", type: "number", defaultHidden: true },
  { key: "revenue", header: "Revenue from referrals", type: "money", defaultHidden: true },
  { key: "monthly", header: "Monthly commission", type: "money", defaultHidden: true },
  { key: "code", header: "Referral code", defaultHidden: true },
];

export default async function PlatformPartnersPage() {
  await requireSuperAdminPage();
  // Only the partner table loads here; every other tab fetches its own data when opened.
  const [tableRows, partners, automation] = await Promise.all([
    loadPartnerTableRows(),
    listPartners("all"),
    loadPartnerPayoutAutomationSettings(),
  ]);
  const byId = new Map(partners.map((p) => [p.id, p]));
  const nextRunIso = nextScheduledPayoutRunDate().toISOString();

  const rows: TableRow[] = tableRows.map((r) => {
    const p = byId.get(r.id);
    const connectStatus = p?.stripe_connect_account_status ?? null;
    const accountReady = connectStatus === "ready" && p?.stripe_connect_payouts_enabled !== false;
    const willAutoPay =
      automation.automated_payouts_enabled &&
      r.status === "active" &&
      (!p || isPartnerCommissionEligible(p)) &&
      accountReady &&
      r.payableCents > 0 &&
      r.payableCents >= automation.automated_payouts_minimum_cents;
    return {
      _id: r.id,
      _href: `/platform/partners/${r.id}`,
      partner: { label: r.brandName || r.name, href: `/platform/partners/${r.id}`, sub: r.brandName && r.name !== r.brandName ? r.name : r.email },
      status: partnerStatusLabel(r.status),
      referrals: r.referredCustomers,
      paying: r.activeCustomers,
      earned: r.commissionEarnedCents,
      paid: r.amountPaidCents,
      owed: r.payableCents,
      hold: r.pendingCents,
      next: willAutoPay ? nextRunIso : null,
      account: payoutAccountLabel(payoutAccountState(connectStatus)),
      rate: r.commissionRatePct,
      revenue: r.revenueGeneratedCents,
      monthly: r.currentRecurringCommissionCents,
      code: r.referralCode,
      owedFlag: r.payableCents > 0 ? "yes" : "no",
    };
  });

  const owedTotal = tableRows.reduce((s, r) => s + r.payableCents, 0);
  const owedCount = tableRows.filter((r) => r.payableCents > 0).length;
  const holdTotal = tableRows.reduce((s, r) => s + r.pendingCents, 0);

  return (
    <ConsolePage>
      <ConsolePageHeader
        title="Partners"
        description="People who refer businesses to ShootPortal, and the commissions you owe them."
        meta={
          <>
            <ConsoleBadge tone={owedTotal > 0 ? "warn" : "neutral"}>
              Owed {usd(owedTotal)}
              {owedCount ? ` · ${plural(owedCount, "partner")}` : ""}
            </ConsoleBadge>
            <ConsoleBadge tone="neutral">On hold {usd(holdTotal)}</ConsoleBadge>
            <ConsoleBadge tone={automation.automated_payouts_enabled ? "good" : "neutral"}>
              {automation.automated_payouts_enabled ? `Automatic payouts on · next ${consoleDate(nextRunIso)}` : "Automatic payouts off"}
            </ConsoleBadge>
          </>
        }
        actions={
          <>
            <Link
              href="/platform/partners/kit"
              className="inline-flex min-h-10 items-center rounded-lg border border-border bg-card px-4 text-sm font-semibold text-heading hover:bg-accent-subtle"
            >
              Marketing kit
            </Link>
            {owedTotal > 0 ? (
              // Plain anchor: a hash-only change must fire "hashchange" so the tab switches.
              <a
                href="#partners-payouts"
                className="inline-flex min-h-10 items-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
              >
                Pay partners
              </a>
            ) : null}
          </>
        }
      />

      <PlatformPartnersProgramShell
        partners={
          rows.length ? (
            <DataTable
              id="platform-partners"
              columns={COLUMNS}
              rows={rows}
              defaultSort={{ key: "owed", dir: "desc" }}
              searchPlaceholder="Search partners"
              exportName="partners"
              filters={[
                { id: "owed", label: "Owed money", field: "owedFlag", values: ["yes"] },
                { id: "active", label: "Active", field: "status", values: ["Active"] },
                { id: "suspended", label: "Suspended", field: "status", values: ["Suspended"] },
              ]}
            />
          ) : (
            <EmptyLine>No partners yet. Approve an application or add one from the Applications tab.</EmptyLine>
          )
        }
      />
    </ConsolePage>
  );
}

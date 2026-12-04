import Link from "next/link";
import { notFound } from "next/navigation";
import { requireSuperAdminPage } from "@/lib/admin-access";
import { loadPlatformPartnerDetail } from "@/lib/partner-program";
import { ConsoleSection } from "@/components/platform/console/page-header";
import { PartnerEarningsChart } from "@/components/partner/partner-earnings-chart";
import { PartnerPayoutSummary } from "@/components/platform/partner-payout-summary";
import { usd } from "@/components/platform/partner-owner-copy";
import { loadPartnerPayoutSummary } from "./_lib/payout-summary";
import { loadSentEmails } from "@/lib/platform-email-log";
import { SentEmailsActivity } from "@/components/platform/emails/sent-emails-activity";

export const dynamic = "force-dynamic";

export default async function PlatformPartnerSummaryPage({ params }: { params: Promise<{ id: string }> }) {
  await requireSuperAdminPage();
  const { id } = await params;
  const detail = await loadPlatformPartnerDetail(id);
  if (!detail) notFound();

  const [summary, emails] = await Promise.all([
    loadPartnerPayoutSummary(detail, { live: true }),
    loadSentEmails({ partnerId: id, limit: 200 }).catch(() => ({ rows: [], truncated: false })),
  ]);
  const { balance } = detail;
  const owed = summary.owedCents > 0;

  const numbers: Array<{ label: string; value: string; sub?: string; href?: string }> = [
    { label: "Referrals", value: detail.totalReferredCustomers.toLocaleString("en-US"), href: `/platform/partners/${id}/referrals` },
    { label: "Paying referrals", value: detail.activePayingReferrals.toLocaleString("en-US") },
    { label: "Revenue from referrals", value: usd(detail.totalRevenueGeneratedCents) },
    {
      label: "Earned",
      value: usd(balance.lifetimeEarnedCents),
      sub: balance.reversedCents > 0 ? `${usd(balance.reversedCents)} reversed by refunds` : undefined,
    },
    { label: "Paid", value: usd(balance.paidCents), href: `/platform/partners/${id}/payouts#payout-history` },
    { label: "Monthly commission", value: usd(balance.recurringMonthlyEstimateCents), sub: "Latest commission from each paying referral" },
  ];

  return (
    <>
      <PartnerPayoutSummary
        data={summary}
        actions={
          <div className="flex flex-wrap items-center gap-3">
            {owed ? (
              <Link
                href={`/platform/partners/${id}/payouts`}
                className="inline-flex min-h-11 items-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
              >
                Pay {usd(summary.owedCents)}
              </Link>
            ) : (
              <span className="inline-flex min-h-11 cursor-not-allowed items-center rounded-lg border border-border px-4 text-sm font-medium text-muted" aria-disabled="true">
                Nothing to pay
              </span>
            )}
            <Link href={`/platform/partners/${id}/payouts`} className="text-sm text-muted hover:text-heading hover:underline">
              Commissions, payouts and adjustments
            </Link>
          </div>
        }
      />

      <section aria-label="Key numbers" className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-6">
        {numbers.map((n) => {
          const body = (
            <>
              <p className="text-xs font-medium uppercase tracking-wide text-muted">{n.label}</p>
              <p className="mt-1 text-xl font-semibold tabular-nums text-heading">{n.value}</p>
              {n.sub ? <p className="mt-0.5 text-xs text-muted">{n.sub}</p> : null}
            </>
          );
          return n.href ? (
            <Link key={n.label} href={n.href} className="min-w-0 rounded-xl border border-border bg-card p-4 hover:border-accent/40 hover:bg-subtle/50">
              {body}
            </Link>
          ) : (
            <div key={n.label} className="min-w-0 rounded-xl border border-border bg-card p-4">
              {body}
            </div>
          );
        })}
      </section>

      <ConsoleSection title="Earnings by month" description="Commissions earned and refund reversals, last 12 months.">
        <PartnerEarningsChart buckets={detail.monthly} />
      </ConsoleSection>

      <ConsoleSection
        title="Emails from ShootPortal"
        description="Approval, payout and other emails this partner was sent. Open one to see it exactly as it arrived."
        actions={
          <Link href="/platform/emails" className="text-sm font-medium text-accent hover:underline">
            All sent emails →
          </Link>
        }
      >
        <SentEmailsActivity
          rows={emails.rows}
          pageSize={5}
          showWho={false}
          showFilters={emails.rows.length > 5}
          emptyText="ShootPortal hasn't emailed this partner yet."
        />
      </ConsoleSection>
    </>
  );
}

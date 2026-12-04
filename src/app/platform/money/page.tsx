import Link from "next/link";
import { requireSuperAdminPage } from "@/lib/admin-access";
import { parsePeriod, periodQuery } from "@/lib/platform-period";
import { changeLabel, plural } from "@/lib/platform-labels";
import { loadEconomicsDataset } from "@/lib/platform-economics";
import { listClientPaymentsProcessed } from "@/lib/platform-revenue";
import { loadMoneyOverview } from "@/lib/platform-money";
import { formatPct } from "@/lib/economics/assumptions";
import {
  ConsolePage,
  ConsolePageHeader,
  ConsoleSection,
  EmptyLine,
} from "@/components/platform/console/page-header";
import { PeriodPicker } from "@/components/platform/console/period-picker";
import { DataTable } from "@/components/platform/console/data-table";
import { BarChart } from "@/components/platform/economics/bar-chart";
import { MoneyTile, invertTone, usd } from "@/components/platform/economics/ui";
import { monthLabels } from "@/lib/platform-format";

export const dynamic = "force-dynamic";

const DAYS_PER_MONTH = 30.4375;
const dollars = (cents: number) => usd(cents / 100);

export default async function MoneyOverviewPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireSuperAdminPage();
  const sp = await searchParams;
  const period = parsePeriod(
    sp as { period?: string; from?: string; to?: string },
  );
  const pq = periodQuery(period);

  const [ds, gmv] = await Promise.all([
    loadEconomicsDataset(),
    listClientPaymentsProcessed({ status: "paid" }),
  ]);
  const o = await loadMoneyOverview(period, gmv.lines);
  const a = ds.settings.assumptions;
  const p = ds.platform;

  const inWin = (iso: string | null, from: Date | null, to: Date | null) => {
    if (!iso || !to) return false;
    const t = new Date(iso).getTime();
    return (!from || t >= from.getTime()) && t < to.getTime();
  };
  const gmvCur = gmv.lines
    .filter((l) => inWin(l.paidAt ?? l.createdAt, period.from, period.to))
    .reduce((s, l) => s + l.amountCents, 0);
  const gmvPrev = period.prevFrom
    ? gmv.lines
        .filter((l) =>
          inWin(l.paidAt ?? l.createdAt, period.prevFrom, period.prevTo),
        )
        .reduce((s, l) => s + l.amountCents, 0)
    : null;

  // Contribution for the period, in cents: collected − Stripe fees − infrastructure (prorated) − partner commissions.
  const feeCents = (amount: number, count: number) =>
    Math.round(
      amount * (a.stripePercent + a.stripeBillingPercent) +
        count * a.stripeFixedCents,
    );
  const infraCents = (days: number) =>
    Math.round(((p.cost.total * days) / DAYS_PER_MONTH) * 100);
  const contribution = (
    collected: number,
    count: number,
    days: number,
    commissions: number,
  ) => collected - feeCents(collected, count) - infraCents(days) - commissions;
  const contribCur = contribution(
    o.collected.current,
    o.collectedCount.current,
    o.days,
    o.commissions.current.netCents,
  );
  const contribPrev =
    o.collected.previous != null && o.prevDays != null && o.commissions.previous
      ? contribution(
          o.collected.previous,
          o.collectedCount.previous ?? 0,
          o.prevDays,
          o.commissions.previous.netCents,
        )
      : null;

  const mrrValue = o.periodEndsToday ? Math.round(p.mrr * 100) : o.mrrEndCents;
  const payingValue = o.periodEndsToday ? p.paying : o.payingEnd;
  const pastDueNow = ds.rows.filter(
    (r) => r.subscriptionStatus === "past_due",
  ).length;
  const rangeQuery = period.fromDay
    ? `?range=custom&from=${period.fromDay}&to=${period.toDay}`
    : "";
  const toDollars = (c: number | null) =>
    c == null ? null : Math.round(c / 100);

  return (
    <ConsolePage>
      <ConsolePageHeader
        title="Money overview"
        description="Recurring revenue, what came in, what was lost and what is left after costs, for the period you pick. Click any figure to see the rows behind it."
        actions={
          <PeriodPicker
            value={period.key}
            fromDay={period.fromDay}
            toDay={period.toDay}
          />
        }
      />

      <section
        aria-label="Key figures"
        className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-3"
      >
        <MoneyTile
          accent
          label="Monthly recurring revenue"
          value={dollars(mrrValue)}
          change={changeLabel(
            toDollars(o.mrrEndCents)!,
            toDollars(o.mrrStartCents),
          )}
          hint={
            o.periodEndsToday ? "today, at list price" : "at the end of the period"
          }
          href={`/platform/revenue/subscriptions?${pq}`}
          definition="Each paying subscription's monthly price (annual plans ÷ 12). The change compares paid invoices at the start and end of the period."
        />
        <MoneyTile
          label="Net new MRR"
          value={`${o.netNewMrr.current >= 0 ? "+" : "−"}${dollars(Math.abs(o.netNewMrr.current))}`}
          change={changeLabel(
            toDollars(o.netNewMrr.current)!,
            toDollars(o.netNewMrr.previous),
          )}
          hint="new + expansion − lost"
          href={`/platform/revenue/subscriptions?${pq}`}
          definition="Recurring revenue at the end of the period minus at the start, from paid invoices."
        />
        <MoneyTile
          label="Churned"
          value={
            o.churnAvailable
              ? plural(o.churnCount.current, "cancellation")
              : "Not tracked"
          }
          change={
            o.churnAvailable
              ? invertTone(
                  changeLabel(o.churnCount.current, o.churnCount.previous),
                )
              : null
          }
          hint={
            o.churnAvailable
              ? `${dollars(o.churnMrr.current)}/mo lost`
              : "needs billing history"
          }
          href="#churn"
          definition="Subscriptions canceled in the period (Stripe), and the monthly revenue they were paying."
        />
        <MoneyTile
          label="Paying customers"
          value={payingValue.toLocaleString("en-US")}
          change={changeLabel(o.payingEnd, o.payingStart)}
          hint="vs start of period"
          href="/platform/economics/businesses?view=paying"
          definition="Businesses on an active or past-due subscription that is not free access."
        />
        <MoneyTile
          label="Trials converted to paid"
          value={
            o.conversionsAvailable
              ? o.trialConversions.current.toLocaleString("en-US")
              : "Not tracked"
          }
          change={
            o.conversionsAvailable
              ? changeLabel(
                  o.trialConversions.current,
                  o.trialConversions.previous,
                )
              : null
          }
          href={`/platform/analytics/conversions${rangeQuery}`}
          definition="First paid invoice after a free trial, in the period."
        />
        <MoneyTile
          label="Failed payments"
          value={
            o.churnAvailable
              ? o.failedPayments.current.toLocaleString("en-US")
              : "Not tracked"
          }
          change={
            o.churnAvailable
              ? invertTone(
                  changeLabel(
                    o.failedPayments.current,
                    o.failedPayments.previous,
                  ),
                )
              : null
          }
          hint={`${plural(pastDueNow, "business", "businesses")} past due now`}
          href={`/platform/revenue/subscriptions?${pq}&status=failed`}
          definition="Subscription charges that failed in the period. Past due = still unpaid today."
        />
        <MoneyTile
          label="Cash collected"
          value={dollars(o.collected.current)}
          change={changeLabel(
            Math.round(o.collected.current / 100),
            toDollars(o.collected.previous),
          )}
          hint={plural(o.collectedCount.current, "invoice")}
          href={`/platform/revenue/subscriptions?${pq}&status=paid`}
          definition="ShootPortal subscription invoices paid in the period (after discounts)."
        />
        <MoneyTile
          label="Client payments processed"
          value={dollars(gmvCur)}
          change={changeLabel(Math.round(gmvCur / 100), toDollars(gmvPrev))}
          hint="collected by your customers"
          href={`/platform/revenue/client-payments?${pq}`}
          definition="Money your customers collected from their own clients through ShootPortal (paid only)."
        />
        <MoneyTile
          label="Contribution margin"
          value={dollars(contribCur)}
          change={changeLabel(
            Math.round(contribCur / 100),
            toDollars(contribPrev),
          )}
          hint={
            o.collected.current > 0
              ? `${formatPct(contribCur / o.collected.current)} of collected`
              : undefined
          }
          href={`/platform/economics?${pq}`}
          definition="Cash collected − Stripe fees − estimated infrastructure for the period − partner commissions earned. Not net profit: payroll, marketing and taxes are outside it."
        />
      </section>

      {!o.commissions.current.available ? (
        <EmptyLine>
          Partner commissions are not included in the contribution figure yet
          (the commission ledger could not be read).
        </EmptyLine>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-2">
        <ConsoleSection
          title="Subscription revenue by month"
          description="ShootPortal invoices paid each month, last 12 months."
        >
          <BarChart
            ariaLabel="Subscription revenue by month"
            series={[
              {
                key: "collected",
                label: "Collected",
                color: "#10B981",
                type: "money",
              },
            ]}
            points={o.months.map((m) => ({
              key: m.month,
              ...monthLabels(m.month),
              collected: m.collectedCents,
            }))}
            empty="No subscription payments in the last 12 months."
          />
        </ConsoleSection>
        <ConsoleSection
          title="Client payments by month"
          description="Paid client payments through ShootPortal, last 12 months."
        >
          <BarChart
            ariaLabel="Client payments by month"
            series={[
              {
                key: "gmv",
                label: "Client payments",
                color: "#6366F1",
                type: "money",
              },
            ]}
            points={o.months.map((m) => ({
              key: m.month,
              ...monthLabels(m.month),
              gmv: m.gmvCents,
            }))}
            empty="No client payments in the last 12 months."
          />
        </ConsoleSection>
      </div>

      <ConsoleSection
        id="churn"
        title="Cancellations in this period"
        description="Each canceled subscription and the monthly revenue it was paying just before it ended."
      >
        {!o.churnAvailable ? (
          <EmptyLine>Cancellation history is not available yet.</EmptyLine>
        ) : (
          <DataTable
            id="money-churn"
            exportName={`cancellations-${period.fromDay ?? "all"}-${period.toDay}`}
            emptyText="No cancellations in this period."
            defaultSort={{ key: "date", dir: "desc" }}
            searchPlaceholder="Search businesses"
            pageSize={20}
            columns={[
              { key: "date", header: "Canceled", type: "date" },
              { key: "business", header: "Business", type: "link" },
              { key: "lost", header: "Monthly revenue lost", type: "money" },
            ]}
            rows={o.churnRows.map((c, i) => ({
              _id: `${c.businessId}-${i}`,
              date: c.occurredAt,
              business: {
                label: c.businessName,
                href: `/platform/businesses/${c.businessId}`,
              },
              lost: c.mrrLostCents,
            }))}
          />
        )}
      </ConsoleSection>

      <p className="text-xs text-muted">
        Costs and margin detail:{" "}
        <Link
          className="underline hover:text-heading"
          href={`/platform/economics?${pq}`}
        >
          Costs &amp; margin
        </Link>
        . Partner payouts:{" "}
        <Link
          className="underline hover:text-heading"
          href="/platform/partners"
        >
          Partners
        </Link>
        .
      </p>
    </ConsolePage>
  );
}

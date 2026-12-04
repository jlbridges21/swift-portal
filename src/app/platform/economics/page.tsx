import Link from "next/link";
import { requireSuperAdminPage } from "@/lib/admin-access";
import {
  loadEconomicsDataset,
  loadEconomicsHistory,
  listExpenseEntries,
} from "@/lib/platform-economics";
import {
  bytesToGb,
  formatBytes,
  formatPct,
  fixedMonthlyTotal,
} from "@/lib/economics/assumptions";
import { parsePeriod, periodQuery } from "@/lib/platform-period";
import {
  allowanceSummary,
  referralDiscountMonthly,
  sumPartnerCommissions,
} from "@/lib/platform-money";
import {
  ConsolePage,
  ConsolePageHeader,
  ConsoleSection,
  EmptyLine,
} from "@/components/platform/console/page-header";
import { PeriodPicker } from "@/components/platform/console/period-picker";
import { DataTable } from "@/components/platform/console/data-table";
import { BarChart } from "@/components/platform/economics/bar-chart";
import { DataStatus } from "@/components/platform/economics/data-status";
import {
  MoneyTile,
  SegmentLinks,
  SourceTag,
  StatLine,
  UtilizationBar,
  marginTone,
  minusUsd,
  usd,
} from "@/components/platform/economics/ui";
import { monthLabels } from "@/lib/platform-format";

export const dynamic = "force-dynamic";

const DAYS_PER_MONTH = 30.4375;

export default async function EconomicsOverviewPage({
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
  const scope =
    (Array.isArray(sp.scope) ? sp.scope[0] : sp.scope) === "all"
      ? "all"
      : "paying";

  const ds = await loadEconomicsDataset();
  const [history, expenses, commissions] = await Promise.all([
    loadEconomicsHistory(ds.settings, 12),
    listExpenseEntries().catch(() => null),
    sumPartnerCommissions(period.from, period.to),
  ]);
  const p = ds.platform;
  const a = ds.settings.assumptions;
  const pts = history.points;

  // Partner commissions are averaged per month over the selected period.
  const periodDays = period.from
    ? Math.max(
        1,
        (period.to.getTime() - period.from.getTime()) / 86_400_000,
      )
    : null;

  // Monthly run-rate cost lines.
  const commissionsMonthly =
    commissions.available && periodDays
      ? (commissions.netCents / 100) * (DAYS_PER_MONTH / periodDays)
      : null;
  const referral = referralDiscountMonthly(ds.rows);
  const fixed = fixedMonthlyTotal(a);
  const beforeFixed =
    p.mrr -
    p.cost.usage -
    p.stripeFees -
    (commissionsMonthly ?? 0) -
    referral.dollars;
  const afterFixed = beforeFixed - fixed;
  const marginAfter = p.mrr > 0 ? afterFixed / p.mrr : null;
  const allCosts =
    p.cost.total + p.stripeFees + (commissionsMonthly ?? 0) + referral.dollars;

  const allowance = allowanceSummary(ds.rows, scope);
  const scopeHref = (s: "paying" | "all") =>
    `/platform/economics?${pq}${s === "all" ? "&scope=all" : ""}`;

  const lastInvoiceMonth = expenses?.length ? expenses[0]!.month : null;
  const lastInvoiceTotal = lastInvoiceMonth
    ? expenses!
        .filter((e) => e.month === lastInvoiceMonth)
        .reduce((s, e) => s + e.amountCents, 0) / 100
    : null;

  const paying = ds.rows.filter((r) => r.isPaying);
  const lowMargin = [...paying]
    .sort((x, y) => (x.margin ?? 0) - (y.margin ?? 0))
    .slice(0, 8);

  return (
    <ConsolePage>
      <ConsolePageHeader
        title="Costs & margin"
        description="What ShootPortal earns each month, what it costs to run, and what is left. Not net profit: payroll, marketing, support and taxes are outside it."
        actions={
          <PeriodPicker
            value={period.key}
            fromDay={period.fromDay}
            toDay={period.toDay}
          />
        }
      />

      <DataStatus
        migrated={ds.settings.migrated}
        source={ds.snapshot.source}
        computedAt={ds.snapshot.computedAt}
        trackingStartedAt={ds.settings.trackingStartedAt}
        meteredDays={ds.egressWindow.meteredDays}
        windowDays={ds.egressWindow.windowDays}
      />

      <section
        aria-label="Key figures"
        className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-4"
      >
        <MoneyTile
          accent
          label="Monthly recurring revenue"
          value={usd(p.mrr)}
          hint={`${p.paying} paying · ${usd(p.arr, { cents: false })} a year`}
          href={`/platform/revenue/subscriptions?${pq}`}
          definition="Each paying subscription's list price per month (annual plans ÷ 12)."
        />
        <MoneyTile
          label="All costs / month"
          value={usd(allCosts)}
          hint={
            p.mrr > 0 ? `${formatPct(allCosts / p.mrr, 1)} of MRR` : undefined
          }
          definition="Infrastructure (incl. fixed fees) + Stripe fees + partner commissions + referral discounts."
        />
        <MoneyTile
          label="Contribution / month"
          value={
            <span className={marginTone(marginAfter)}>{usd(afterFixed)}</span>
          }
          hint={`${formatPct(marginAfter, 1)} margin`}
        />
        <MoneyTile
          label="Revenue per paying business"
          value={usd(p.avgRevenuePerPaying)}
          hint="MRR ÷ paying businesses"
        />
      </section>

      <ConsoleSection
        title="Monthly economics"
        description="Monthly run rate. Revenue at list price, then everything that comes off it."
        actions={<SourceTag kind="estimated" />}
      >
        <div className="grid gap-x-8 md:grid-cols-2">
          <div>
            <StatLine
              label={
                <span className="font-medium text-heading">
                  Monthly recurring revenue
                </span>
              }
              value={usd(p.mrr)}
            />
            <StatLine
              label="Storage (beyond included)"
              value={minusUsd(p.cost.storage)}
              hint={`${bytesToGb(p.storageBytes).toFixed(0)} of ${a.storageIncludedGb} GB included`}
            />
            <StatLine
              label="Supabase downloads"
              value={minusUsd(p.cost.supabaseEgress)}
              hint={`${p.cost.gb.uncachedGb.toFixed(0)} GB uncached`}
            />
            <StatLine
              label="Vercel transfer"
              value={minusUsd(p.cost.vercelTransfer)}
              hint={`${p.cost.gb.proxiedGb.toFixed(0)} of ${a.vercelTransferIncludedGb} GB included`}
            />
            <StatLine
              label="Image resizing"
              value={minusUsd(p.cost.imageTransforms)}
              hint={`${p.imageTransforms.toLocaleString("en-US")} images`}
            />
            <StatLine label="Stripe fees" value={minusUsd(p.stripeFees)} />
            <StatLine
              label={
                <>
                  Partner commissions{" "}
                  <SourceTag
                    kind="actual"
                    title="From the partner commission ledger: earned minus reversals in the period, as a monthly average."
                  />
                </>
              }
              value={
                commissionsMonthly != null ? (
                  minusUsd(commissionsMonthly)
                ) : (
                  <span className="text-amber-700">not included yet</span>
                )
              }
              hint={
                commissionsMonthly != null
                  ? `${usd(commissions.netCents / 100)} in ${period.label.toLowerCase()}`
                  : commissions.available
                    ? "pick a period with a start date"
                    : "ledger unavailable"
              }
            />
            <StatLine
              label="Referral discounts"
              value={minusUsd(referral.dollars)}
              hint={
                referral.businesses
                  ? `${referral.businesses} referred ${referral.businesses === 1 ? "business" : "businesses"} below list price`
                  : "none right now"
              }
            />
          </div>
          <div>
            <StatLine
              label={
                <span className="font-medium text-heading">
                  Contribution before fixed costs
                </span>
              }
              value={
                <span
                  className={marginTone(p.mrr ? beforeFixed / p.mrr : null)}
                >
                  {usd(beforeFixed)}
                </span>
              }
            />
            <StatLine
              label="Fixed platform costs"
              value={minusUsd(fixed)}
              hint="Supabase, Vercel and other plans"
            />
            <StatLine
              label={
                <span className="font-medium text-heading">
                  Contribution after fixed costs
                </span>
              }
              value={
                <span className={marginTone(marginAfter)}>
                  {usd(afterFixed)}
                </span>
              }
              hint={formatPct(marginAfter, 1)}
            />
            <StatLine
              label="Average infrastructure per live business"
              value={usd(p.avgCostPerBusiness)}
            />
            <StatLine
              label="Last recorded provider invoices"
              value={lastInvoiceTotal != null ? usd(lastInvoiceTotal) : "—"}
              hint={
                lastInvoiceMonth ? (
                  lastInvoiceMonth.slice(0, 7)
                ) : (
                  <Link className="underline" href="/platform/economics/costs">
                    record one
                  </Link>
                )
              }
            />
          </div>
        </div>
        <p className="mt-3 text-xs text-muted">
          Provider quotas (e.g. {a.storageIncludedGb} GB storage,{" "}
          {a.uncachedEgressIncludedGb} GB uncached downloads) are applied once
          for the whole platform. Referral discounts compare each referred
          business&apos;s list price with its last invoice. Unit prices:{" "}
          <Link className="underline" href="/platform/economics/costs">
            Assumptions
          </Link>{" "}
          (checked {a.pricesVerifiedOn}).
        </p>
      </ConsoleSection>

      <ConsoleSection
        title="Storage allowance"
        description={
          scope === "paying"
            ? "Paying businesses only."
            : "Every live business, including trials and free access."
        }
        actions={
          <SegmentLinks
            label="Which businesses"
            options={[
              {
                key: "paying",
                label: "Paying",
                href: scopeHref("paying"),
                active: scope === "paying",
              },
              {
                key: "all",
                label: "All live",
                href: scopeHref("all"),
                active: scope === "all",
              },
            ]}
          />
        }
      >
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <p className="text-xs font-medium text-muted">Allowance sold</p>
            <p className="mt-1 text-xl font-semibold tabular-nums text-heading">
              {formatBytes(allowance.allowanceBytes)}
            </p>
            <p className="text-xs text-muted">
              {allowance.businesses} businesses
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted">Used</p>
            <p className="mt-1 text-xl font-semibold tabular-nums text-heading">
              {formatBytes(allowance.usedBytes)}
            </p>
            <p className="text-xs text-muted">
              {formatBytes(p.storageBytes)} stored on the platform in total
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted">Allowance used</p>
            <p className="mt-1 text-xl font-semibold tabular-nums text-heading">
              {formatPct(allowance.consumed, 1)}
            </p>
            <UtilizationBar value={allowance.consumed} className="mt-2" />
          </div>
        </div>
        <p className="mt-3 text-xs text-muted">
          Biggest and most expensive accounts are on{" "}
          <Link
            className="underline hover:text-heading"
            href={`/platform/economics/storage?${pq}`}
          >
            Usage
          </Link>
          .
        </p>
      </ConsoleSection>

      {history.available ? (
        <div className="grid gap-4 lg:grid-cols-2">
          <ConsoleSection
            title="Revenue vs estimated infrastructure"
            description="Collected subscription revenue against the platform cost estimate, last 12 months."
          >
            <BarChart
              ariaLabel="Revenue and costs by month"
              series={[
                {
                  key: "revenue",
                  label: "Collected",
                  color: "#10B981",
                  type: "money",
                },
                {
                  key: "cost",
                  label: "Est. infrastructure",
                  color: "#F59E0B",
                  type: "money",
                },
                {
                  key: "recorded",
                  label: "Recorded invoices",
                  color: "#64748B",
                  type: "money",
                },
              ]}
              points={pts.map((m) => ({
                key: m.month,
                ...monthLabels(m.month),
                revenue: Math.round(m.revenue * 100),
                cost: Math.round(m.estimatedInfraCost * 100),
                recorded: Math.round(m.recordedExpenses * 100),
              }))}
            />
          </ConsoleSection>
          <ConsoleSection
            title="Media stored over time"
            description="Measured where daily snapshots exist; earlier months rebuilt from upload dates of media still stored."
            actions={<SourceTag kind="estimated" />}
          >
            <BarChart
              ariaLabel="GB stored by month"
              series={[
                {
                  key: "stored",
                  label: "Stored",
                  color: "#4F46E5",
                  type: "gb",
                },
              ]}
              points={pts.map((m) => ({
                key: m.month,
                ...monthLabels(m.month),
                stored: +bytesToGb(
                  m.snapshotStorageBytes ?? m.reconstructedStorageBytes,
                ).toFixed(2),
              }))}
            />
          </ConsoleSection>
        </div>
      ) : (
        <EmptyLine>
          Monthly history is not available yet. Current figures above are live.
        </EmptyLine>
      )}

      <ConsoleSection
        title="Lowest-margin paying businesses"
        description="After their own infrastructure and Stripe fees."
        actions={
          <Link
            href="/platform/economics/businesses?view=paying"
            className="text-sm font-medium text-accent underline"
          >
            All businesses
          </Link>
        }
      >
        {lowMargin.length ? (
          <DataTable
            id="economics-low-margin"
            searchable={false}
            pageSize={8}
            defaultSort={{ key: "margin", dir: "asc" }}
            columns={[
              { key: "business", header: "Business", type: "link" },
              { key: "mrr", header: "MRR", type: "money" },
              { key: "stored", header: "Stored", type: "bytes" },
              { key: "cost", header: "Cost / month", type: "money" },
              {
                key: "margin",
                header: "Margin",
                type: "number",
                hint: "Contribution ÷ MRR, in %",
              },
            ]}
            rows={lowMargin.map((r) => ({
              _id: r.id,
              _href: `/platform/economics/businesses?focus=${r.id}`,
              business: {
                label: r.name,
                href: `/platform/economics/businesses?focus=${r.id}`,
                sub: r.planName,
              },
              mrr: Math.round(r.mrr * 100),
              stored: r.storageBytes,
              cost: Math.round((r.cost.total + r.stripeFees) * 100),
              margin:
                r.margin == null ? null : Math.round(r.margin * 1000) / 10 + 0,
            }))}
          />
        ) : (
          <EmptyLine>No paying businesses yet.</EmptyLine>
        )}
        <p className="mt-3 text-xs text-muted">
          One GB stored costs {usd(a.storagePerGbMonth)} a month; one GB
          downloaded costs {usd(a.uncachedEgressPerGb)}–
          {usd(a.uncachedEgressPerGb + a.vercelTransferPerGb)} depending on
          route.
        </p>
      </ConsoleSection>
    </ConsolePage>
  );
}

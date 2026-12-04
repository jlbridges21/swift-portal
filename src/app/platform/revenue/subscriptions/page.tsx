import Link from "next/link";
import { requireSuperAdminPage } from "@/lib/admin-access";
import { parsePeriod, periodQuery } from "@/lib/platform-period";
import { changeLabel, paymentLabel, plural } from "@/lib/platform-labels";
import { loadEconomicsDataset } from "@/lib/platform-economics";
import {
  listSubscriptionLedger,
  loadMoneyOverview,
} from "@/lib/platform-money";
import {
  ConsolePage,
  ConsolePageHeader,
  EmptyLine,
} from "@/components/platform/console/page-header";
import { PeriodPicker } from "@/components/platform/console/period-picker";
import { DataTable, type TableColumn, type TableFilter } from "@/components/platform/console/data-table";
import { MoneyTile, invertTone, usd } from "@/components/platform/economics/ui";

export const dynamic = "force-dynamic";

const dollars = (cents: number) => usd(cents / 100);

export default async function PlatformSubscriptionRevenuePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireSuperAdminPage();
  const sp = await searchParams;
  const first = (v: string | string[] | undefined) =>
    Array.isArray(v) ? v[0] : v;
  const period = parsePeriod(
    sp as { period?: string; from?: string; to?: string },
  );
  const businessFilter = first(sp.business) || null;
  const status = first(sp.status);

  const [{ rows: allRows, failedAvailable }, overview, ds] = await Promise.all([
    listSubscriptionLedger(period),
    loadMoneyOverview(period, []),
    loadEconomicsDataset().catch(() => null),
  ]);
  const rows = businessFilter
    ? allRows.filter((r) => r.businessId === businessFilter)
    : allRows;
  const hasTest = rows.some((r) => r.stripeMode === "test");
  const paidRows = rows.filter((r) => r.status === "paid");
  const collected = paidRows.reduce((s, r) => s + r.amountPaidCents, 0);
  const failedCount = rows.filter((r) => r.status === "failed").length;
  const mrrCents =
    ds && overview.periodEndsToday
      ? Math.round(ds.platform.mrr * 100)
      : overview.mrrEndCents;

  const columns: TableColumn[] = [
    { key: "date", header: "Date", type: "date" },
    {
      key: "business",
      header: "Business",
      type: "link",
      className: "min-w-[12rem]",
    },
    { key: "plan", header: "Plan", defaultHidden: true },
    {
      key: "billing",
      header: "Billing",
      hint: "Annual invoices are charged once for 12 months, so they look large in the month paid and nothing in the 11 months after.",
    },
    {
      key: "charged",
      header: "Charged",
      type: "money",
      hint: "What Stripe actually charged on the invoice (after discounts).",
    },
    {
      key: "monthly",
      header: "Monthly equivalent",
      type: "money",
      hint: "Charged ÷ months covered (annual ÷ 12). Comparable across monthly and annual plans.",
    },
    {
      key: "catalog",
      header: "List price / mo",
      type: "money",
      defaultHidden: true,
      hint: "The plan's current list price. Older subscribers may still pay a previous price.",
    },
    { key: "status", header: "Status", type: "badge" },
    { key: "invoice", header: "Invoice", type: "link", sortable: false },
    ...(hasTest
      ? [{ key: "mode", header: "Mode", type: "badge" as const }]
      : []),
  ];

  const filters: TableFilter[] = [
    { id: "paid", label: "Paid", field: "status", values: ["Paid"] },
    ...(failedAvailable
      ? [{ id: "failed", label: "Failed", field: "status", values: ["Failed"] }]
      : []),
    {
      id: "monthly",
      label: "Monthly",
      field: "billingKind",
      values: ["monthly"],
    },
    { id: "annual", label: "Annual", field: "billingKind", values: ["annual"] },
    ...(hasTest
      ? [{ id: "test", label: "Test mode", field: "modeKey", values: ["test"] }]
      : []),
  ];

  const pq = periodQuery(period);
  const businessName = businessFilter
    ? (allRows.find((r) => r.businessId === businessFilter)?.businessName ??
      "one business")
    : null;

  return (
    <ConsolePage>
      <ConsolePageHeader
        title="Subscription revenue"
        description="Every ShootPortal subscription invoice businesses paid, plus charges that failed."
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
        className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-3"
      >
        <MoneyTile
          accent
          label="Monthly recurring revenue"
          value={dollars(mrrCents)}
          change={changeLabel(
            Math.round(overview.mrrEndCents / 100),
            Math.round(overview.mrrStartCents / 100),
          )}
          hint="vs start of period"
          href={`/platform/money?${pq}`}
        />
        <MoneyTile
          label="Collected"
          value={dollars(collected)}
          change={
            businessFilter
              ? null
              : changeLabel(
                  Math.round(overview.collected.current / 100),
                  overview.collected.previous == null
                    ? null
                    : Math.round(overview.collected.previous / 100),
                )
          }
          hint={plural(paidRows.length, "invoice")}
        />
        <MoneyTile
          label="Failed payments"
          value={
            failedAvailable
              ? failedCount.toLocaleString("en-US")
              : "Not tracked"
          }
          change={
            failedAvailable && !businessFilter
              ? invertTone(
                  changeLabel(
                    overview.failedPayments.current,
                    overview.failedPayments.previous,
                  ),
                )
              : null
          }
        />
      </section>

      {businessName ? (
        <p className="text-sm text-muted">
          Showing {businessName} only ·{" "}
          <Link
            href={`/platform/revenue/subscriptions?${pq}`}
            className="text-accent underline"
          >
            Show all businesses
          </Link>
        </p>
      ) : null}

      {!rows.length && !businessFilter ? (
        <EmptyLine>
          No subscription payments in {period.label.toLowerCase()}.
        </EmptyLine>
      ) : null}

      <DataTable
        id="revenue-subscriptions"
        exportName={`subscription-revenue-${period.fromDay ?? "all"}-${period.toDay}`}
        searchPlaceholder="Search business, plan or invoice"
        emptyText="No subscription payments in this period."
        defaultSort={{ key: "date", dir: "desc" }}
        defaultFilter={
          status === "failed" || status === "paid" ? status : undefined
        }
        filters={filters}
        columns={columns}
        rows={rows.map((r) => {
          const label = paymentLabel(r.status);
          return {
            _id: r.id,
            date: r.paidAt,
            business: {
              label: r.businessName,
              href: `/platform/businesses/${r.businessId}`,
            },
            plan: r.plan,
            billing:
              r.billing === "annual" ? "Annual (covers 12 months)" : "Monthly",
            billingKind: r.billing,
            charged: r.amountPaidCents,
            monthly: r.monthlyEquivalentCents,
            catalog: r.catalogMonthlyCents,
            status: { label: label.label, tone: label.tone },
            invoice: r.invoiceUrl
              ? {
                  label: "View in Stripe",
                  href: r.invoiceUrl,
                  sub: r.stripeInvoiceId,
                }
              : r.stripeInvoiceId || null,
            mode:
              r.stripeMode === "test"
                ? { label: "Test", tone: "warn" }
                : { label: "Live", tone: "neutral" },
            modeKey: r.stripeMode,
          };
        })}
      />
      <p className="text-xs text-muted">
        Free-access (comped) businesses never pay, so they do not appear here.
        Failed charges come from Stripe&apos;s payment-failed notices; the
        amount is what was due.
      </p>
    </ConsolePage>
  );
}

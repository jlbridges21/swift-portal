import Link from "next/link";
import { requireSuperAdminPage } from "@/lib/admin-access";
import { parsePeriod, periodQuery } from "@/lib/platform-period";
import { listClientPaymentsProcessed } from "@/lib/platform-revenue";
import {
  ConsolePage,
  ConsolePageHeader,
} from "@/components/platform/console/page-header";
import { PeriodPicker } from "@/components/platform/console/period-picker";
import {
  ClientPaymentsView,
  type ClientPaymentItem,
} from "@/components/platform/economics/client-payments-view";

export const dynamic = "force-dynamic";

export default async function PlatformClientPaymentsPage({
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
  // Paid is the default view (matches the home dashboard headline); every status is loaded so the
  // status chips can switch without a reload.
  const status = first(sp.status) || "paid";

  const { lines: all } = await listClientPaymentsProcessed({
    status: "all",
    businessId: businessFilter,
  });
  const from = period.from?.getTime() ?? Number.NEGATIVE_INFINITY;
  const to = period.to.getTime();
  const lines: ClientPaymentItem[] = all
    .map((l) => ({
      id: l.id,
      businessId: l.businessId,
      businessName: l.businessName,
      clientId: l.clientId,
      clientName: l.clientName,
      clientEmail: l.clientEmail,
      amountCents: l.amountCents,
      status: l.status,
      // Paid rows are dated when paid; others when created (same rule as before).
      date: (l.status === "paid" ? l.paidAt : null) ?? l.createdAt,
      description: l.description,
    }))
    .filter((l) => {
      const t = new Date(l.date).getTime();
      return t >= from && t < to;
    });
  const businessName = businessFilter
    ? (lines[0]?.businessName ?? all[0]?.businessName ?? "one business")
    : null;

  return (
    <ConsolePage>
      <ConsolePageHeader
        title="Client payments"
        description="Money your customers collected through ShootPortal."
        actions={
          <PeriodPicker
            value={period.key}
            fromDay={period.fromDay}
            toDay={period.toDay}
          />
        }
      />
      {businessName ? (
        <p className="text-sm text-muted">
          Showing {businessName} only ·{" "}
          <Link
            href={`/platform/revenue/client-payments?${periodQuery(period)}`}
            className="text-accent underline"
          >
            Show all businesses
          </Link>
        </p>
      ) : null}
      <ClientPaymentsView
        lines={lines}
        exportName={`client-payments-${period.fromDay ?? "all"}-${period.toDay}`}
        defaultStatus={status}
      />
    </ConsolePage>
  );
}

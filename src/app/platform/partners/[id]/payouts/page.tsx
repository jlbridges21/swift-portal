import { notFound } from "next/navigation";
import { requireSuperAdminPage } from "@/lib/admin-access";
import { loadPlatformPartnerDetail } from "@/lib/partner-program";
import { consoleDayKey } from "@/lib/platform-time";
import { ConsoleSection, EmptyLine } from "@/components/platform/console/page-header";
import { DataTable, type TableColumn, type TableRow } from "@/components/platform/console/data-table";
import { PartnerPayoutSummary } from "@/components/platform/partner-payout-summary";
import { PartnerPayoutAdjustForms } from "@/components/platform/partner-payout-adjust-forms";
import { PartnerPayThisPartnerButton } from "@/components/platform/partner-pay-this-partner-button";
import { commissionStatusLabel } from "@/components/platform/partner-owner-copy";
import { loadPartnerPayoutSummary } from "../_lib/payout-summary";

export const dynamic = "force-dynamic";

const LEDGER_COLUMNS: TableColumn[] = [
  { key: "earned", header: "Date", type: "date" },
  { key: "business", header: "Business", type: "link", className: "min-w-[12rem]" },
  { key: "kind", header: "Type" },
  { key: "payment", header: "Payment", type: "money", hint: "The subscription payment the commission was earned on" },
  { key: "rate", header: "Rate", type: "number", defaultHidden: true },
  { key: "amount", header: "Commission", type: "money" },
  { key: "status", header: "Status", type: "badge" },
  { key: "releases", header: "Owed from", type: "date", hint: "When the 30-day hold ends and it can be paid" },
];

const PAYOUT_COLUMNS: TableColumn[] = [
  { key: "paidAt", header: "Paid", type: "date" },
  { key: "amount", header: "Amount", type: "money" },
  { key: "how", header: "How", type: "badge" },
  { key: "method", header: "Method" },
  { key: "reference", header: "Reference" },
  { key: "note", header: "Note", defaultHidden: true },
];

export default async function PlatformPartnerMoneyPage({ params }: { params: Promise<{ id: string }> }) {
  await requireSuperAdminPage();
  const { id } = await params;
  const detail = await loadPlatformPartnerDetail(id);
  if (!detail) notFound();

  const { partner, balance } = detail;
  const name = partner.brand_name || partner.name;
  const summary = await loadPartnerPayoutSummary(detail, { live: false });

  const ledgerRows: TableRow[] = detail.commissions.rows.map((r) => ({
    _id: r.id,
    earned: r.earnedAt,
    business: r.businessId ? { label: r.businessName || "Business", href: `/platform/businesses/${r.businessId}` } : r.businessName || null,
    kind: r.kind === "commission" ? "Commission" : r.kind === "reversal" ? "Refund reversal" : r.kind === "adjustment" ? "Adjustment" : r.kind,
    payment: r.kind === "commission" ? r.sourceAmountCents : null,
    rate: r.kind === "commission" ? r.commissionRatePct : null,
    amount: r.amountCents,
    status: commissionStatusLabel(r.status),
    releases: r.status === "pending" ? r.payableAt : null,
  }));

  const payoutRows: TableRow[] = detail.payouts.map((p) => ({
    _id: p.id,
    paidAt: p.paid_at,
    amount: p.amount_cents,
    how: p.source === "automated" ? { label: "Stripe transfer", tone: "accent" } : { label: "Recorded by you", tone: "neutral" },
    method: p.method,
    reference: p.reference,
    note: p.note,
  }));

  return (
    <>
      <PartnerPayoutSummary
        data={summary}
        actions={
          <div className="space-y-2">
            <h2 className="text-sm font-semibold text-heading">Pay through Stripe</h2>
            <PartnerPayThisPartnerButton partnerId={partner.id} partnerLabel={name} owedCents={summary.owedCents} />
          </div>
        }
      />

      <ConsoleSection
        id="commissions"
        title="Commissions"
        description={
          detail.commissions.total > detail.commissions.rows.length
            ? `Newest ${detail.commissions.rows.length} of ${detail.commissions.total} entries. Commissions are held 30 days, then owed.`
            : "Every commission, refund reversal and adjustment. Commissions are held 30 days, then owed."
        }
      >
        {ledgerRows.length ? (
          <DataTable
            id="partner-commissions"
            columns={LEDGER_COLUMNS}
            rows={ledgerRows}
            pageSize={25}
            exportName={`partner-commissions-${partner.referral_code}`}
            searchPlaceholder="Search business"
            filters={[
              { id: "held", label: "On hold", field: "status", values: ["On hold"] },
              { id: "owed", label: "Owed", field: "status", values: ["Owed"] },
              { id: "paid", label: "Paid", field: "status", values: ["Paid"] },
            ]}
          />
        ) : (
          <EmptyLine>No commissions yet.</EmptyLine>
        )}
      </ConsoleSection>

      <ConsoleSection id="payout-history" title="Payout history">
        {payoutRows.length ? (
          <DataTable id="partner-payouts" columns={PAYOUT_COLUMNS} rows={payoutRows} pageSize={25} searchable={false} exportName={`partner-payouts-${partner.referral_code}`} />
        ) : (
          <EmptyLine>No payouts yet.</EmptyLine>
        )}
      </ConsoleSection>

      <ConsoleSection id="adjust" title="Record or adjust" description="Bookkeeping only: neither of these sends money.">
        <PartnerPayoutAdjustForms
          partnerId={partner.id}
          partnerName={name}
          payableCents={balance.payableCents}
          openNetCents={balance.openNetCents}
          currency={balance.currency}
          today={consoleDayKey(new Date()) ?? new Date().toISOString().slice(0, 10)}
        />
      </ConsoleSection>
    </>
  );
}

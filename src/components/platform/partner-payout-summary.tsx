import Link from "next/link";
import type { ReactNode } from "react";
import { ConsoleBadge } from "@/components/platform/console/status-badge";
import { consoleDate } from "@/lib/platform-time";
import {
  ownerSkipReason,
  payoutAccountLabel,
  payoutAccountState,
  taxStatusLabel,
  usd,
} from "@/components/platform/partner-owner-copy";

export type PartnerPayoutSummaryData = {
  partnerId: string;
  /** max(0, open balance past the hold). */
  owedCents: number;
  /** Open balance past the hold; negative when refunds exceed new earnings. */
  openNetCents: number;
  onHoldCents: number;
  /** Earliest / latest release dates of commissions still on hold (ISO). */
  holdFirstRelease: string | null;
  holdLastRelease: string | null;
  nextRun: {
    dateIso: string;
    automationOn: boolean;
    eligible: boolean;
    skipReason?: string;
    minimumCents: number;
  } | null;
  connectStatus: string | null;
  requirementsSummary?: string | null;
  taxStatus?: "complete" | "action_required" | "pending" | "unavailable" | null;
};

/** The four numbers the owner needs before paying a partner. Server component. */
export function PartnerPayoutSummary({ data, actions }: { data: PartnerPayoutSummaryData; actions?: ReactNode }) {
  const account = payoutAccountLabel(payoutAccountState(data.connectStatus));
  const tax = data.taxStatus ? taxStatusLabel(data.taxStatus) : null;
  const holdUntil =
    data.onHoldCents > 0 && data.holdLastRelease
      ? data.holdFirstRelease && data.holdFirstRelease.slice(0, 10) !== data.holdLastRelease.slice(0, 10)
        ? `Releases ${consoleDate(data.holdFirstRelease)} – ${consoleDate(data.holdLastRelease)}`
        : `Until ${consoleDate(data.holdLastRelease)}`
      : data.onHoldCents > 0
        ? "Waiting out the 30-day hold"
        : "Nothing waiting";

  let nextValue = "Manual only";
  let nextSub = "Automatic payouts are off. Pay from the Money tab.";
  if (data.nextRun?.automationOn) {
    nextValue = consoleDate(data.nextRun.dateIso);
    nextSub = data.nextRun.eligible
      ? `Would send ${usd(data.owedCents)}`
      : `Won't be paid: ${ownerSkipReason(data.nextRun.skipReason, { minimumCents: data.nextRun.minimumCents }).replace(/\.$/, "").toLowerCase()}`;
  }

  return (
    <section aria-label="Payout summary" className="rounded-xl border border-border bg-card p-4 sm:p-5">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat
          label="Owed now"
          value={usd(data.openNetCents < 0 ? data.openNetCents : data.owedCents)}
          sub={data.openNetCents < 0 ? "Negative: refunds exceed new earnings" : data.owedCents > 0 ? "Past the hold, not yet paid" : "Nothing to pay"}
          strong
        />
        <Stat label="On hold" value={usd(data.onHoldCents)} sub={holdUntil} />
        <Stat label="Next automatic run" value={nextValue} sub={nextSub} />
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wide text-muted">Payout account</p>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            <ConsoleBadge tone={account.tone}>{account.label}</ConsoleBadge>
            {tax ? (
              <ConsoleBadge tone={tax.tone} title="W-9 / tax info, as Stripe reports it">
                W-9: {tax.label}
              </ConsoleBadge>
            ) : null}
          </div>
          {data.requirementsSummary ? <p className="mt-1 text-xs text-muted">Stripe needs: {data.requirementsSummary}</p> : null}
          <Link href={`/platform/partners/${data.partnerId}/settings#payout-account`} className="mt-1 inline-block text-xs text-muted hover:text-heading hover:underline">
            Account details
          </Link>
        </div>
      </div>
      {actions ? <div className="mt-4 border-t border-border pt-4">{actions}</div> : null}
    </section>
  );
}

function Stat({ label, value, sub, strong }: { label: string; value: string; sub?: string; strong?: boolean }) {
  return (
    <div className="min-w-0">
      <p className="text-xs font-medium uppercase tracking-wide text-muted">{label}</p>
      <p className={`mt-1 tabular-nums text-heading ${strong ? "text-2xl font-semibold" : "text-xl font-semibold"}`}>{value}</p>
      {sub ? <p className="mt-0.5 text-xs text-muted">{sub}</p> : null}
    </div>
  );
}

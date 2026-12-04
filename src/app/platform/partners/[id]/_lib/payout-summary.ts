import type { PlatformPartnerDetail } from "@/lib/partner-program";
import { loadPartnerNextPayoutInfo } from "@/lib/partner-payout-run";
import { getLivePartnerConnectStatus, loadPartnerConnectByPartnerId } from "@/lib/partner-stripe-connect";
import type { PartnerPayoutSummaryData } from "@/components/platform/partner-payout-summary";

/**
 * Numbers for the payout summary at the top of a partner's Summary and Money tabs.
 * Reads only; every figure comes from the existing balance / payout helpers.
 *
 * `live` asks Stripe for the current account and tax status (Summary); otherwise the stored
 * snapshot is used (Money), which saves a Stripe call.
 */
export async function loadPartnerPayoutSummary(detail: PlatformPartnerDetail, opts: { live: boolean }): Promise<PartnerPayoutSummaryData> {
  const partnerId = detail.partner.id;
  const [next, connect] = await Promise.all([
    loadPartnerNextPayoutInfo(partnerId).catch(() => null),
    opts.live
      ? getLivePartnerConnectStatus(partnerId)
          .then((c) => ({ status: c.status as string, requirementsSummary: c.requirementsDue ? c.requirementsSummary : null, taxStatus: c.taxDocumentStatus }))
          .catch(() => null)
      : loadPartnerConnectByPartnerId(partnerId)
          .then((c) => (c ? { status: c.status as string, requirementsSummary: c.requirementsDue ? c.requirementsSummary : null, taxStatus: null } : null))
          .catch(() => null),
  ]);

  const holdDates = detail.commissions.rows
    .filter((r) => r.status === "pending" && r.payableAt)
    .map((r) => r.payableAt as string)
    .sort();

  return {
    partnerId,
    owedCents: detail.balance.payableCents,
    openNetCents: detail.balance.openNetCents,
    onHoldCents: detail.balance.pendingCents,
    holdFirstRelease: holdDates[0] ?? null,
    holdLastRelease: holdDates[holdDates.length - 1] ?? null,
    nextRun: next
      ? {
          dateIso: next.nextRunDate,
          automationOn: next.automationEnabled,
          eligible: next.eligible,
          skipReason: next.skipReason,
          minimumCents: next.minimumCents,
        }
      : null,
    connectStatus: connect?.status ?? (detail.partner.stripe_connect_account_status ?? null),
    requirementsSummary: connect?.requirementsSummary ?? null,
    taxStatus: connect?.taxStatus ?? null,
  };
}

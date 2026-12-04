"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmAction } from "@/components/platform/console/confirm-action";
import { money } from "@/components/platform/console/data-table";
import { PARTNER_PAYOUT_MINIMUM_CENTS } from "@/lib/partner-payout-constants";
import { ownerSkipReason } from "@/components/platform/partner-owner-copy";

type PreviewPartner = {
  partnerId: string;
  partnerName: string;
  eligible: boolean;
  skipReason?: string;
  amountCents: number;
  openNetCents: number;
  details: Record<string, unknown>;
};

type Props = {
  partnerId: string;
  partnerLabel: string;
  /** What the ledger says is owed right now (cents). At 0 or less the buttons are disabled. */
  owedCents: number;
};

/**
 * Pay one partner through Stripe: check first (no money moves), then send exactly the checked
 * amount after typing it. Uses the same payout run as the bulk send, with the expected-total guard.
 */
export function PartnerPayThisPartnerButton({ partnerId, partnerLabel, owedCents }: Props) {
  const router = useRouter();
  const [busy, setBusy] = useState<"check" | "send" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [checked, setChecked] = useState<{ partner: PreviewPartner; minimumCents: number; balanceCents: number | null } | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const nothingOwed = owedCents <= 0;

  async function check() {
    setBusy("check");
    setError(null);
    setNotice(null);
    try {
      const res = await fetch(`/api/platform/partner-payouts/preview?partnerId=${encodeURIComponent(partnerId)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Check failed");
      const partner = (data.partners as PreviewPartner[] | undefined)?.[0];
      if (!partner) throw new Error("This partner isn't active, so they can't be paid.");
      setChecked({
        partner,
        minimumCents: data.minimumCents ?? PARTNER_PAYOUT_MINIMUM_CENTS,
        balanceCents: typeof data.platformBalanceAvailableCents === "number" ? data.platformBalanceAvailableCents : null,
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Check failed");
    } finally {
      setBusy(null);
    }
  }

  async function send() {
    if (!checked?.partner.eligible) return;
    setBusy("send");
    setError(null);
    try {
      const res = await fetch("/api/platform/partner-payouts/runs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          dryRun: false,
          executeTransfers: true,
          partnerId,
          skipAutomationGate: true,
          expectedTotalCents: checked.partner.amountCents,
        }),
      });
      const data = await res.json();
      setConfirmOpen(false);
      setChecked(null);
      if (!res.ok) throw new Error(data.error || "Sending failed");
      if (!data.executeTransfers) setError("Real transfers are turned off in Partners → Payouts, so nothing was sent.");
      else if (data.totalPaid > 0) setNotice(`${money(data.totalAmountCents)} sent to ${partnerLabel}.`);
      else {
        const item = (data.partners as Array<{ skipReason?: string; error?: string }> | undefined)?.[0];
        setError(item?.error || ownerSkipReason(item?.skipReason) || "Nothing was sent.");
      }
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Sending failed");
    } finally {
      setBusy(null);
    }
  }

  const p = checked?.partner;
  const pendingCents = typeof p?.details.pendingCents === "number" ? (p.details.pendingCents as number) : null;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" disabled={busy !== null || nothingOwed} onClick={() => void check()} className="min-h-11">
          {busy === "check" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
          {checked ? "Check again" : "Check what would be sent"}
        </Button>
        <Button
          type="button"
          variant="destructive"
          disabled={busy !== null || nothingOwed || !p?.eligible}
          onClick={() => setConfirmOpen(true)}
          className="min-h-11"
        >
          {p?.eligible ? `Send ${money(p.amountCents)}…` : "Send payout…"}
        </Button>
      </div>
      {nothingOwed ? <p className="text-sm text-muted">Nothing is owed right now, so there&apos;s nothing to send.</p> : null}
      {!nothingOwed && !checked ? <p className="text-xs text-muted">Check first. Nothing moves until you confirm the amount.</p> : null}

      {p ? (
        <div className="space-y-1 rounded-lg border border-border bg-subtle/40 px-3 py-3 text-sm">
          <p className="font-medium text-heading">
            {p.eligible ? `Ready: ${money(p.amountCents)} would be sent.` : "Can't pay right now."}
          </p>
          {!p.eligible ? (
            <p className="text-amber-900">
              {ownerSkipReason(p.skipReason, {
                minimumCents: checked?.minimumCents,
                requirementsSummary: p.details.requirementsSummary != null ? String(p.details.requirementsSummary) : null,
              })}
            </p>
          ) : null}
          <p className="text-xs text-muted">
            Owed now {money(p.openNetCents)}
            {pendingCents ? ` · ${money(pendingCents)} still on hold` : ""}
            {checked?.balanceCents != null ? ` · Stripe balance ${money(checked.balanceCents)}` : ""}
          </p>
        </div>
      ) : null}

      {notice ? <p className="text-sm text-emerald-700">{notice}</p> : null}
      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      <ConfirmAction
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => void send()}
        busy={busy === "send"}
        destructive
        title={p ? `Send ${money(p.amountCents)} to ${partnerLabel}` : "Send payout"}
        confirmLabel={p ? `Send ${money(p.amountCents)}` : "Send"}
        typeToConfirm={p ? (p.amountCents / 100).toFixed(2) : undefined}
        description={
          checked?.balanceCents != null ? (
            <p>
              Stripe balance available: <strong>{money(checked.balanceCents)}</strong>
              {p && checked.balanceCents < p.amountCents ? <span className="text-amber-800"> (less than this payout)</span> : null}
            </p>
          ) : null
        }
        consequences={[
          `A real Stripe transfer goes to ${partnerLabel}'s payout account. It can't be undone from ShootPortal.`,
          "If the amount owed changed since you checked, nothing is sent.",
        ]}
      />
    </div>
  );
}

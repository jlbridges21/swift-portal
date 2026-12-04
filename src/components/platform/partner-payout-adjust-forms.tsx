"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ConfirmAction } from "@/components/platform/console/confirm-action";
import { money } from "@/components/platform/console/data-table";
import { PARTNER_ADJUST_DEBIT_CONFIRM, PARTNER_PAYOUT_DISCREPANCY_ACK } from "@/lib/partner-payout-constants";

type Props = {
  partnerId: string;
  partnerName: string;
  payableCents: number;
  openNetCents: number;
  currency: string;
  /** Today in the console zone (YYYY-MM-DD), passed from the server so both renders agree. */
  today: string;
};

function dollarsFromCents(cents: number): string {
  return (cents / 100).toFixed(2);
}

/** "Record a payout" (bookkeeping) and "Add adjustment" (ledger credit/debit), each behind a confirm. */
export function PartnerPayoutAdjustForms({ partnerId, partnerName, payableCents, openNetCents, today }: Props) {
  const router = useRouter();
  const formId = useId();
  const [busy, setBusy] = useState<"payout" | "adjust" | null>(null);
  const [confirm, setConfirm] = useState<"payout" | "adjust" | null>(null);

  const [amount, setAmount] = useState(dollarsFromCents(Math.max(0, payableCents)));
  const [paidAt, setPaidAt] = useState(today);
  const [method, setMethod] = useState("");
  const [reference, setReference] = useState("");
  const [note, setNote] = useState("");
  const [ackDiscrepancy, setAckDiscrepancy] = useState(false);
  // One key per form session so a double submit can't record the payout twice.
  const [requestKey] = useState(() =>
    typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `payout-${Date.now()}-${Math.random().toString(36).slice(2)}`
  );

  const [adjAmount, setAdjAmount] = useState("");
  const [adjNote, setAdjNote] = useState("");

  const amountCents = Math.round(Number(amount) * 100);
  const mismatch = Number.isFinite(amountCents) && amountCents !== payableCents && payableCents > 0;
  const blockedNegative = openNetCents < 0;
  const nothingPayable = openNetCents <= 0;
  const adjCents = Math.round(Number(adjAmount) * 100);
  const adjValid = Number.isFinite(adjCents) && adjCents !== 0 && adjNote.trim().length > 0;

  function askPayout() {
    if (nothingPayable) return toast.error("Nothing is owed right now.");
    if (!Number.isFinite(amountCents) || amountCents <= 0) return toast.error("Enter the amount you paid.");
    if (mismatch && !ackDiscrepancy) return toast.error("Tick the box to confirm the amount is different from what's owed.");
    setConfirm("payout");
  }

  async function submitPayout() {
    setBusy("payout");
    try {
      const res = await fetch(`/api/platform/partners/${partnerId}/payouts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amountCents,
          paidAt,
          method: method || null,
          reference: reference || null,
          note: note || null,
          idempotencyKey: requestKey,
          discrepancyAck: ackDiscrepancy ? PARTNER_PAYOUT_DISCREPANCY_ACK : undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Couldn't record the payout");
      toast.success(data.reusedExisting ? "That payout was already recorded." : `Payout of ${money(data.amountCents)} recorded for ${partnerName}.`);
      setConfirm(null);
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Couldn't record the payout");
    } finally {
      setBusy(null);
    }
  }

  async function submitAdjust() {
    setBusy("adjust");
    try {
      const res = await fetch(`/api/platform/partners/${partnerId}/adjustments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amountCents: adjCents,
          note: adjNote,
          confirm: adjCents < 0 ? PARTNER_ADJUST_DEBIT_CONFIRM : undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Couldn't add the adjustment");
      toast.success(`${adjCents < 0 ? "Debit" : "Credit"} of ${money(Math.abs(adjCents))} added for ${partnerName}.`);
      setAdjAmount("");
      setAdjNote("");
      setConfirm(null);
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Couldn't add the adjustment");
    } finally {
      setBusy(null);
    }
  }

  const disabledPayout = blockedNegative || nothingPayable;

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="space-y-3 rounded-lg border border-border p-4">
        <div>
          <h3 className="text-sm font-semibold text-heading">Record a payout you made yourself</h3>
          <p className="mt-1 text-sm text-muted">
            For money you already sent outside ShootPortal (bank transfer, check). It marks everything owed as paid; it doesn&apos;t send money.
          </p>
        </div>
        {blockedNegative ? (
          <p className="rounded-md border border-amber-300 bg-amber-50 p-3 text-sm text-amber-950">
            The balance is <strong>{money(openNetCents)}</strong> because refunds exceed new earnings. It carries forward, and a payout can&apos;t be recorded until it&apos;s above $0.
          </p>
        ) : nothingPayable ? (
          <p className="rounded-md border border-dashed border-border px-3 py-2 text-sm text-muted">Nothing is owed right now.</p>
        ) : null}
        <fieldset disabled={disabledPayout} className="grid gap-3 disabled:opacity-60 sm:grid-cols-2">
          <div className="space-y-1">
            <Label htmlFor={`${formId}-amount`}>Amount paid ($)</Label>
            <Input
              id={`${formId}-amount`}
              type="number"
              step="0.01"
              min="0"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                setAckDiscrepancy(false);
              }}
              className="min-h-11"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor={`${formId}-paid`}>Date paid</Label>
            <Input id={`${formId}-paid`} type="date" value={paidAt} onChange={(e) => setPaidAt(e.target.value)} className="min-h-11" />
          </div>
          <div className="space-y-1">
            <Label htmlFor={`${formId}-method`}>How you paid</Label>
            <Input id={`${formId}-method`} placeholder="Bank transfer, check…" value={method} onChange={(e) => setMethod(e.target.value)} className="min-h-11" />
          </div>
          <div className="space-y-1">
            <Label htmlFor={`${formId}-ref`}>Reference</Label>
            <Input id={`${formId}-ref`} placeholder="Transaction or check number" value={reference} onChange={(e) => setReference(e.target.value)} className="min-h-11" />
          </div>
          <div className="space-y-1 sm:col-span-2">
            <Label htmlFor={`${formId}-note`}>Note</Label>
            <Textarea id={`${formId}-note`} value={note} onChange={(e) => setNote(e.target.value)} rows={2} />
          </div>
        </fieldset>
        {mismatch && !disabledPayout ? (
          <label className="flex items-start gap-2 rounded-md border border-border bg-subtle/40 p-3 text-sm">
            <input type="checkbox" className="mt-1" checked={ackDiscrepancy} onChange={(e) => setAckDiscrepancy(e.target.checked)} />
            <span>
              This is different from the {money(payableCents)} owed. Record it anyway; the difference is added as an adjustment so the books still balance.
            </span>
          </label>
        ) : null}
        <Button type="button" variant="accent" className="min-h-11" disabled={busy !== null || disabledPayout} onClick={askPayout}>
          Record payout…
        </Button>
      </div>

      <div className="space-y-3 rounded-lg border border-border p-4">
        <div>
          <h3 className="text-sm font-semibold text-heading">Adjust the balance</h3>
          <p className="mt-1 text-sm text-muted">
            Adds a credit or debit to what {partnerName} is owed. Use a negative amount to take money off. Existing commissions are never edited.
          </p>
        </div>
        <div className="space-y-1">
          <Label htmlFor={`${formId}-adj-amt`}>Amount ($, negative to debit)</Label>
          <Input id={`${formId}-adj-amt`} type="number" step="0.01" value={adjAmount} onChange={(e) => setAdjAmount(e.target.value)} className="min-h-11" />
        </div>
        <div className="space-y-1">
          <Label htmlFor={`${formId}-adj-note`}>Reason (required)</Label>
          <Textarea id={`${formId}-adj-note`} value={adjNote} onChange={(e) => setAdjNote(e.target.value)} rows={2} />
        </div>
        <Button type="button" variant="outline" className="min-h-11" disabled={busy !== null || !adjValid} onClick={() => setConfirm("adjust")}>
          Add adjustment…
        </Button>
      </div>

      <ConfirmAction
        open={confirm === "payout"}
        onClose={() => setConfirm(null)}
        onConfirm={() => void submitPayout()}
        busy={busy === "payout"}
        title={`Record a ${money(amountCents)} payout to ${partnerName}?`}
        confirmLabel="Record payout"
        consequences={[
          `Everything ${partnerName} is owed is marked paid on ${paidAt}.`,
          "No money is sent. Only record money you already paid.",
          ...(mismatch ? [`The ${money(amountCents - payableCents)} difference from what's owed is added as an adjustment.`] : []),
          "There's no undo. To correct it later, add an adjustment.",
        ]}
      />
      <ConfirmAction
        open={confirm === "adjust"}
        onClose={() => setConfirm(null)}
        onConfirm={() => void submitAdjust()}
        busy={busy === "adjust"}
        destructive={adjCents < 0}
        title={adjCents < 0 ? `Take ${money(Math.abs(adjCents))} off ${partnerName}'s balance?` : `Add ${money(adjCents)} to ${partnerName}'s balance?`}
        confirmLabel={adjCents < 0 ? "Add debit" : "Add credit"}
        typeToConfirm={adjCents < 0 ? dollarsFromCents(adjCents) : undefined}
        description={adjNote ? <p>Reason: {adjNote}</p> : null}
        consequences={[
          adjCents < 0 ? `What ${partnerName} is owed goes down by ${money(Math.abs(adjCents))}.` : `What ${partnerName} is owed goes up by ${money(adjCents)}.`,
          "There's no undo. To reverse it, add an adjustment for the opposite amount.",
        ]}
      />
    </div>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Link2, RotateCcw } from "lucide-react";
import { trackEngagement } from "@/lib/analytics/engagement";
import {
  CARD_FEE_DEFAULTS,
  RATES_CHECKED,
  compareFees,
  money,
  pct,
  sanitizeCardFee,
  shootPortalCardFeeCents,
  type CardFeeState,
} from "@/lib/tools/card-fee-calc";
import { useToolState } from "@/components/tools/use-tool-state";
import { NumberField, Segmented, Toggle } from "@/components/tools/controls";
import { Step } from "@/components/tools/studio";
import { cn } from "@/lib/utils";


export function CardFeeCalculator() {
  const { state: st, setState, reset, shareUrl } = useToolState<CardFeeState>({
    storageKey: "sp:tool:card-fee:v1",
    defaults: CARD_FEE_DEFAULTS,
    sanitize: sanitizeCardFee,
  });
  const set = (patch: Partial<CardFeeState>) => setState((s) => ({ ...s, ...patch }));
  const rows = useMemo(() => compareFees(st), [st]);
  const cardRows = rows.filter((r) => r.kind !== "bank");
  const bankRows = rows.filter((r) => r.kind === "bank");
  const cheapestCard = cardRows.reduce((a, b) => (b.feeCents < a.feeCents ? b : a), cardRows[0]);
  const spFee = shootPortalCardFeeCents(st.amount);
  const amountCents = Math.round(st.amount * 100);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl());
      setCopied(true);
      trackEngagement("tool:card-fee:share");
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10">
      <div className="min-w-0 space-y-5">
        <Step n={1} title="The invoice" hint="One US payment in US dollars, from a US client.">
          <NumberField label="Invoice amount" prefix="$" value={st.amount} onChange={(amount) => set({ amount })} max={100_000} wide />
        </Step>

        <Step n={2} title="Your plans" hint={`Standard published rates, checked ${RATES_CHECKED}.`}>
          <div className="grid gap-4">
            <Segmented
              label="Square plan"
              value={st.squarePlan}
              onChange={(squarePlan) => set({ squarePlan })}
              options={[
                { value: "free", label: "Free" },
                { value: "plus", label: "Plus or Premium" },
              ]}
            />
            <Toggle
              checked={st.stripeInvoicing}
              onChange={(stripeInvoicing) => set({ stripeInvoicing })}
              label="I send invoices with Stripe Invoicing"
              description="Adds Stripe Invoicing Starter's 0.4% per paid invoice. Leave off for Stripe Checkout or payment links, which don't carry it."
            />
          </div>
        </Step>

        <Step n={3} title="Passing the fee on" hint="Card networks and some states limit surcharges. Read the rules below first.">
          <Toggle
            checked={st.passFee}
            onChange={(passFee) => set({ passFee })}
            label="Show what to add so I keep the full amount"
            description="The fee is charged on the total, including the added line, so the line has to be a bit more than the fee itself."
          />
        </Step>
      </div>

      <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        <div className="space-y-4 rounded-3xl bg-[#E9EDF5] p-2 sm:p-5">
          <div className="rounded-2xl bg-[#0B1124] p-5 text-white" aria-live="polite">
            <p className="text-sm text-slate-300">Lowest card fee on {money(amountCents)}</p>
            <p className="mt-1 text-4xl font-bold tracking-tight tabular-nums">{cheapestCard ? money(cheapestCard.feeCents) : "$0.00"}</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {cheapestCard && amountCents > 0
                ? `${cheapestCard.label}: you keep ${money(cheapestCard.keepCents)}. By bank (ACH) the fee is ${money(Math.min(...bankRows.map((b) => b.feeCents)))} to ${money(Math.max(...bankRows.map((b) => b.feeCents)))}.`
                : "Enter an invoice amount."}
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl bg-white">
            <table className="w-full min-w-[30rem] text-sm">
              <caption className="px-5 pt-4 text-left text-base font-semibold text-[#0F172A]">Fees by processor and method</caption>
              <thead>
                <tr className="text-left text-xs text-[#64748B]">
                  <th scope="col" className="px-5 py-2 font-medium">
                    How the client pays
                  </th>
                  <th scope="col" className="px-3 py-2 text-right font-medium">
                    Fee
                  </th>
                  <th scope="col" className="px-3 py-2 text-right font-medium">
                    You keep
                  </th>
                  {st.passFee ? (
                    <th scope="col" className="px-5 py-2 text-right font-medium">
                      Add to keep it all
                    </th>
                  ) : (
                    <th scope="col" className="px-5 py-2 text-right font-medium">
                      Share
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9] tabular-nums">
                {rows.map((r) => (
                  <tr key={r.id} className={r.kind === "bank" ? "bg-[#F8FAFC]" : undefined}>
                    <th scope="row" className="px-5 py-2.5 text-left font-medium text-[#0F172A]">
                      {r.label}
                      <span className="block text-xs font-normal text-[#64748B]">{r.rateText}</span>
                    </th>
                    <td className="px-3 py-2.5 text-right text-[#334155]">{money(r.feeCents)}</td>
                    <td className="px-3 py-2.5 text-right text-[#334155]">{money(r.keepCents)}</td>
                    {st.passFee ? (
                      <td className="px-5 py-2.5 text-right">
                        {r.passCents == null ? (
                          <span className="text-xs text-[#64748B]">Not a card</span>
                        ) : (
                          <>
                            <span className={cn(r.overCap ? "text-amber-700" : "text-[#334155]")}>{money(r.passCents)}</span>
                            <span className="block text-xs text-[#64748B]">
                              {r.passPct != null ? pct(r.passPct) : ""}
                              {r.overCap ? ", over 3%" : ""}
                            </span>
                          </>
                        )}
                      </td>
                    ) : (
                      <td className="px-5 py-2.5 text-right text-[#64748B]">{pct(r.effectivePct)}</td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="border-t border-[#E2E8F0] px-5 py-2.5 text-xs leading-relaxed text-[#64748B]">
              Domestic, standard published rates. International cards, keyed-in cards, in-person payments and negotiated pricing cost differently. Shaded rows
              are bank payments.
            </p>
          </div>

          {st.passFee ? (
            <div className="rounded-2xl bg-white p-5">
              <h2 className="text-base font-semibold text-[#0F172A]">Before you add a card fee</h2>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#334155]">
                <li>Visa says a surcharge can&apos;t be more than your cost of accepting the card or 3%, applies to credit cards only (not debit or prepaid), and needs 30 days&apos; notice to your processor.</li>
                <li>Some states ban or limit surcharges. Rules change, so check your state and your processor&apos;s terms first.</li>
                <li>
                  In ShootPortal the optional card fee on a {money(amountCents)} payment would be <strong>{money(spFee)}</strong>: Stripe&apos;s 2.9% + 30¢ grossed up, capped at
                  3%, and never added to ACH payments.
                </li>
              </ul>
            </div>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#475569]">
            <span>Runs in your browser. Nothing is sent to us.</span>
            <span className="flex gap-1">
              <button
                type="button"
                onClick={copyLink}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2 font-medium hover:bg-white/70 hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden /> : <Link2 className="h-3.5 w-3.5" aria-hidden />}
                {copied ? "Link copied" : "Copy link"}
              </button>
              <button
                type="button"
                onClick={reset}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2 font-medium hover:bg-white/70 hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Start over
              </button>
            </span>
            <span className="sr-only" aria-live="polite">
              {copied ? "Link copied to the clipboard." : ""}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}


"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { Check, Copy, Plus, RotateCcw, Trash2 } from "lucide-react";
import { trackEngagement } from "@/lib/analytics/engagement";
import {
  MAX_TIERS,
  TRAVEL_CALC_DEFAULTS,
  describeQuote,
  exampleRows,
  money,
  policyText,
  quoteTravel,
  sanitizeTravelCalc,
  tierError,
  type TierInput,
  type TravelCalcState,
} from "@/lib/tools/travel-fee-calc";
import { useToolState } from "@/components/tools/use-tool-state";
import { NumberField, Segmented, TextField, Toggle } from "@/components/tools/controls";
import { Step } from "@/components/tools/studio";
import { cn } from "@/lib/utils";

/** Small numeric input for the tier rows. Keeps in-progress text; shows the used value on blur. */
function TierNumber({ label, value, onChange, prefix, suffix, min = 0, max = 100_000 }: { label: string; value: number; onChange: (n: number) => void; prefix?: string; suffix?: string; min?: number; max?: number }) {
  const id = useId();
  const [text, setText] = useState(String(value));
  useEffect(() => {
    setText((t) => (Number(t.replace(/[$,\s]/g, "")) === value ? t : String(value)));
  }, [value]);
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="block text-xs font-medium text-[#64748B]">
        {label}
      </label>
      <div className="relative mt-1">
        {prefix ? <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-sm text-[#64748B]">{prefix}</span> : null}
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            const n = Number(e.target.value.replace(/[$,\s]/g, ""));
            if (e.target.value.trim() !== "" && Number.isFinite(n)) onChange(Math.min(max, Math.max(min, n)));
          }}
          onBlur={() => setText(String(value))}
          className={cn(
            "w-full min-w-0 rounded-xl border border-[#E2E8F0] bg-white py-2 text-[0.95rem] tabular-nums text-[#0F172A] outline-none focus-visible:border-[#818CF8] focus-visible:ring-4 focus-visible:ring-[#4F46E5]/12",
            prefix ? "pl-6 pr-2" : "px-2.5",
            suffix && "pr-12"
          )}
        />
        {suffix ? <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-sm text-[#64748B]">{suffix}</span> : null}
      </div>
    </div>
  );
}

export function TravelFeeCalculator() {
  const { state: st, setState, reset } = useToolState<TravelCalcState>({
    storageKey: "sp:tool:travel-fee:v1",
    defaults: TRAVEL_CALC_DEFAULTS,
    sanitize: sanitizeTravelCalc,
  });
  const set = (patch: Partial<TravelCalcState>) => setState((s) => ({ ...s, ...patch }));
  const setTier = (i: number, patch: Partial<TierInput>) => set({ tiers: st.tiers.map((t, n) => (n === i ? { ...t, ...patch } : t)) });

  const error = tierError(st);
  const quote = useMemo(() => quoteTravel(st), [st]);
  const rows = useMemo(() => exampleRows(st), [st]);
  const policy = useMemo(() => policyText(st), [st]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  function addTier() {
    if (st.tiers.length >= MAX_TIERS) return;
    const tiers = st.tiers.slice();
    const last = tiers[tiers.length - 1];
    const prevEnd = tiers.length > 1 ? (tiers[tiers.length - 2].toMiles ?? 0) : 0;
    // The open-ended tier gets an end, and a new open-ended tier follows it.
    tiers[tiers.length - 1] = { ...last, toMiles: prevEnd + 25 };
    tiers.push({ toMiles: null, fee: last.fee + 25 });
    set({ tiers });
  }

  function removeTier(i: number) {
    if (st.tiers.length <= 1) return;
    const tiers = st.tiers.filter((_, n) => n !== i);
    tiers[tiers.length - 1] = { ...tiers[tiers.length - 1], toMiles: null };
    set({ tiers });
  }

  async function copyPolicy() {
    try {
      await navigator.clipboard.writeText(policy);
      setCopied(true);
      trackEngagement("tool:travel-fee:copy-policy");
    } catch {
      setCopied(false);
    }
  }

  useEffect(() => {
    if (quote.outcome === "fee") trackEngagement("tool:travel-fee:calculated");
  }, [quote.outcome]);

  let from = 0;
  const tierRows = st.tiers.map((t, i) => {
    const start = from;
    if (t.toMiles != null) from = t.toMiles;
    return { ...t, start, last: i === st.tiers.length - 1 };
  });

  const headline =
    error != null ? "Fix the tiers" : quote.outcome === "fee" ? money(quote.feeCents) : quote.outcome === "over_cap" ? "Quote by hand" : quote.outcome === "no_fee" ? "$0" : "Enter a distance";

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-10">
      <div className="min-w-0 space-y-5">
        <Step n={1} title="How you charge travel" hint="The two ways ShootPortal prices travel on an estimate.">
          <Segmented
            label="Travel fee model"
            value={st.model}
            onChange={(model) => set({ model })}
            options={[
              { value: "tiers", label: "Distance tiers" },
              { value: "per_mile", label: "Free miles + per mile" },
            ]}
          />
        </Step>

        <Step n={2} title="Your numbers" hint="Miles are one-way driving miles from where you start.">
          {st.model === "tiers" ? (
            <div>
              <ol className="space-y-3" aria-label="Distance tiers">
                {tierRows.map((t, i) => (
                  <li key={i} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-end gap-2 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                    <div className="col-span-3 text-xs font-semibold text-[#334155]">
                      {t.last ? `${t.start} miles and beyond` : `From ${t.start} miles`}
                    </div>
                    {t.last ? (
                      <p className="self-center text-sm text-[#64748B]">No end</p>
                    ) : (
                      <TierNumber label={`Tier ${i + 1}: up to`} suffix="miles" value={t.toMiles ?? 0} onChange={(toMiles) => setTier(i, { toMiles: Math.round(toMiles) })} min={1} max={10_000} />
                    )}
                    <TierNumber label={`Tier ${i + 1}: fee`} prefix="$" value={t.fee} onChange={(fee) => setTier(i, { fee })} />
                    <button
                      type="button"
                      onClick={() => removeTier(i)}
                      disabled={st.tiers.length <= 1}
                      aria-label={`Remove tier ${i + 1}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#94A3B8] hover:bg-white hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] disabled:opacity-30"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden />
                    </button>
                  </li>
                ))}
              </ol>
              {error ? (
                <p className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700" role="alert">
                  {error}
                </p>
              ) : null}
              <button
                type="button"
                onClick={addTier}
                disabled={st.tiers.length >= MAX_TIERS}
                className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[#C7D2FE] px-3 text-sm font-medium text-[#4F46E5] hover:bg-[#EEF2FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] disabled:opacity-40"
              >
                <Plus className="h-4 w-4" aria-hidden /> Add a tier
              </button>
              <p className="mt-2 text-xs leading-relaxed text-[#64748B]">A job exactly on a boundary uses the higher tier: with a tier that ends at 25 miles, a 25-mile job is in the next one.</p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              <NumberField label="Free miles" suffix="miles" value={st.freeMiles} onChange={(freeMiles) => set({ freeMiles })} max={1000} hint="One-way miles included before charging." />
              <NumberField label="Rate per mile" prefix="$" value={st.perMile} onChange={(perMile) => set({ perMile })} max={1000} />
              <div className="sm:col-span-2">
                <Toggle
                  checked={st.roundTrip}
                  onChange={(roundTrip) => set({ roundTrip })}
                  label="Charge the round trip"
                  description="On: miles past your free miles count twice, there and back. Off: one way only."
                />
              </div>
            </div>
          )}
          <div className="mt-5 grid gap-4 border-t border-[#E2E8F0] pt-5 sm:grid-cols-2">
            <NumberField
              label="Maximum travel fee"
              prefix="$"
              value={st.maxFee}
              onChange={(maxFee) => set({ maxFee })}
              max={100_000}
              hint="Above this, no fee is added and you quote the trip yourself. 0 means no maximum."
            />
            <TextField label="Your base (optional)" value={st.base} onChange={(base) => set({ base })} placeholder="e.g. Mobile, AL" maxLength={60} />
          </div>
        </Step>

        <Step n={3} title="Distance to the job" hint="Look up the one-way driving distance in your maps app and type it here.">
          <NumberField label="One-way driving distance" suffix="miles" value={st.miles} onChange={(miles) => set({ miles })} max={10_000} wide />
        </Step>
      </div>

      <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        <div className="space-y-4 rounded-3xl bg-[#E9EDF5] p-2 sm:p-5">
          <div className="rounded-2xl bg-[#0B1124] p-5 text-white" aria-live="polite">
            <p className="text-sm text-slate-300">Travel fee for a job {st.miles.toLocaleString("en-US", { maximumFractionDigits: 1 })} miles away</p>
            <p className="mt-1 text-4xl font-bold tracking-tight tabular-nums">{headline}</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {error != null
                ? "Each tier must start where the previous one ends."
                : quote.outcome === "over_cap"
                  ? `The fee would be ${money(quote.computedCents)}, more than your ${money(Math.round(st.maxFee * 100))} maximum, so it isn't added automatically.`
                  : quote.outcome === "no_fee"
                    ? "Inside your free area."
                    : st.model === "per_mile" && quote.outcome === "fee"
                      ? `${Math.max(0, st.miles - st.freeMiles).toLocaleString("en-US", { maximumFractionDigits: 1 })} miles past your free miles${st.roundTrip ? ", counted both ways" : ""}.`
                      : quote.outcome === "fee"
                        ? "From your distance tiers."
                        : ""}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-base font-semibold text-[#0F172A]">Your travel policy</h2>
              <button
                type="button"
                onClick={copyPolicy}
                disabled={error != null}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[#E2E8F0] px-3 text-sm font-medium text-[#334155] hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] disabled:opacity-40"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-600" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#334155]">{error != null ? "Fix the tiers to see your policy." : policy}</p>
            <p className="sr-only" aria-live="polite">
              {copied ? "Policy copied to the clipboard." : ""}
            </p>
            <p className="mt-2 text-xs text-[#64748B]">Paste it on your website, price sheet or booking page.</p>
          </div>

          <div className="overflow-x-auto rounded-2xl bg-white">
            <table className="w-full text-sm">
              <caption className="px-5 pt-4 text-left text-base font-semibold text-[#0F172A]">Examples by distance</caption>
              <thead>
                <tr className="text-left text-xs text-[#64748B]">
                  <th scope="col" className="px-5 py-2 font-medium">
                    One-way miles
                  </th>
                  <th scope="col" className="px-5 py-2 font-medium">
                    Travel fee
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9] tabular-nums">
                {rows.map((r) => (
                  <tr key={r.miles}>
                    <th scope="row" className="px-5 py-2.5 text-left font-medium text-[#0F172A]">
                      {r.miles}
                    </th>
                    <td className="px-5 py-2.5 text-[#334155]">
                      {error != null ? "" : r.quote.outcome === "fee" ? money(r.quote.feeCents) : describeQuote(r.quote)}
                      {r.note && error == null ? <span className="block text-xs text-[#64748B]">{r.note}</span> : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#475569]">
            <span>Saved on this device only. Nothing is sent to us.</span>
            <button
              type="button"
              onClick={reset}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2 font-medium hover:bg-white/70 hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Start over
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

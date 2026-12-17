"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Link2, RotateCcw } from "lucide-react";
import { trackEngagement } from "@/lib/analytics/engagement";
import {
  COST_LABELS,
  PROFIT_DEFAULTS,
  hoursText,
  profitPerShoot,
  sanitizeProfit,
  sensitivity,
  signedUsd,
  usd,
  type CostKey,
  type ProfitState,
} from "@/lib/tools/profit-calc";
import { useToolState } from "@/components/tools/use-tool-state";
import { NumberField, Segmented, Toggle } from "@/components/tools/controls";
import { Step } from "@/components/tools/studio";
import { cn } from "@/lib/utils";

const COST_COLORS: Record<CostKey, string> = {
  mileage: "#F59E0B",
  card: "#EC4899",
  editing: "#0EA5E9",
  software: "#8B5CF6",
  other: "#64748B",
};
const PROFIT_COLOR = "#10B981";

export function ProfitCalculator() {
  const { state: st, setState, reset, shareUrl } = useToolState<ProfitState>({
    storageKey: "sp:tool:profit-per-shoot:v1",
    defaults: PROFIT_DEFAULTS,
    sanitize: sanitizeProfit,
  });
  const set = (patch: Partial<ProfitState>) => setState((s) => ({ ...s, ...patch }));
  const r = useMemo(() => profitPerShoot(st), [st]);
  const sens = useMemo(() => sensitivity(st), [st]);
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
      trackEngagement("tool:profit-per-shoot:share");
    } catch {
      setCopied(false);
    }
  }

  const segments = [
    ...(Object.keys(r.costs) as CostKey[]).filter((k) => r.costs[k] > 0).map((k) => ({ key: k as string, label: COST_LABELS[k], value: r.costs[k], color: COST_COLORS[k] })),
    ...(r.profit > 0 ? [{ key: "profit", label: "Your profit", value: r.profit, color: PROFIT_COLOR }] : []),
  ];
  const barTotal = Math.max(r.revenue, r.totalCosts, 0.01);
  const maxSens = Math.max(...sens.map((x) => Math.abs(x.hourlyDelta ?? 0)), 0.01);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-10">
      <div className="min-w-0 space-y-5">
        <Step n={1} title="What the client pays" hint="The price for this shoot and any travel fee you charge on top.">
          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField label="Shoot price" prefix="$" value={st.price} onChange={(price) => set({ price })} max={100_000} />
            <NumberField label="Travel fee charged" prefix="$" value={st.travelFee} onChange={(travelFee) => set({ travelFee })} max={10_000} hint="0 if none." />
          </div>
        </Step>

        <Step n={2} title="Your time" hint="Everything you spend on this one job.">
          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField label="Time on site" suffix="hours" value={st.shootHours} onChange={(shootHours) => set({ shootHours })} max={24} />
            <NumberField label="Round-trip drive time" suffix="min" value={st.driveMinutes} onChange={(driveMinutes) => set({ driveMinutes })} max={1_440} />
            <NumberField
              label="Booking, messages and delivery"
              suffix="min"
              value={st.adminMinutes}
              onChange={(adminMinutes) => set({ adminMinutes })}
              max={1_440}
              wide
              hint="Admin time per job: replying, scheduling, uploading, invoicing."
            />
            <Segmented
              label="Editing"
              value={st.editMode}
              onChange={(editMode) => set({ editMode })}
              options={[
                { value: "self", label: "I edit it myself" },
                { value: "outsourced", label: "I pay an editor" },
              ]}
              wide
            />
            {st.editMode === "self" ? (
              <NumberField label="Your editing time" suffix="hours" value={st.editHours} onChange={(editHours) => set({ editHours })} max={100} wide />
            ) : (
              <NumberField label="Editor's charge for this job" prefix="$" value={st.editCost} onChange={(editCost) => set({ editCost })} max={10_000} wide />
            )}
          </div>
        </Step>

        <Step n={3} title="Your costs" hint="Example defaults. Replace them with your own numbers.">
          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField label="Round-trip miles" suffix="miles" value={st.driveMiles} onChange={(driveMiles) => set({ driveMiles })} max={2_000} />
            <NumberField
              label="Cost per mile"
              prefix="$"
              value={st.mileageRate}
              onChange={(mileageRate) => set({ mileageRate })}
              max={10}
              hint="Example: the IRS rate from July 1, 2026, $0.76."
            />
            <div className="sm:col-span-2">
              <Toggle
                checked={st.byCard}
                onChange={(byCard) => set({ byCard })}
                label="Client pays by card"
                description="Off if they pay by check or cash, or you pass the card fee on."
              />
            </div>
            {st.byCard ? (
              <>
                <NumberField label="Card fee percent" suffix="%" value={st.cardPct} onChange={(cardPct) => set({ cardPct })} max={10} hint="Example: Stripe's 2.9%." />
                <NumberField label="Card fee per payment" prefix="$" value={st.cardFixed} onChange={(cardFixed) => set({ cardFixed })} max={5} hint="Example: Stripe's $0.30." />
              </>
            ) : null}
            <NumberField
              label="Software per shoot"
              prefix="$"
              value={st.software}
              onChange={(software) => set({ software })}
              max={10_000}
              hint="Monthly subscriptions divided by shoots a month."
            />
            <NumberField label="Other costs" prefix="$" value={st.other} onChange={(other) => set({ other })} max={10_000} hint="Parking, an assistant, tolls." />
          </div>
        </Step>
      </div>

      <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        <div className="space-y-4 rounded-3xl bg-[#E9EDF5] p-2 sm:p-5">
          <div className="rounded-2xl bg-[#0B1124] p-5 text-white" aria-live="polite">
            <p className="text-sm text-slate-300">Profit on this shoot</p>
            <p className={cn("mt-1 text-4xl font-bold tracking-tight tabular-nums", r.profit < 0 && "text-rose-300")}>{usd(r.profit, { cents: true })}</p>
            <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-white/10 pt-4 text-sm">
              <div>
                <dt className="text-slate-400">Your hourly pay</dt>
                <dd className="mt-0.5 text-lg font-semibold tabular-nums">{r.hourly == null ? "No time entered" : `${usd(r.hourly, { cents: true })}/hr`}</dd>
              </div>
              <div>
                <dt className="text-slate-400">Hours on the job</dt>
                <dd className="mt-0.5 text-lg font-semibold tabular-nums">{hoursText(r.hours)}</dd>
              </div>
              <div>
                <dt className="text-slate-400">Margin</dt>
                <dd className="mt-0.5 text-lg font-semibold tabular-nums">{r.margin == null ? "None" : `${Math.round(r.margin * 100)}%`}</dd>
              </div>
            </dl>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">Before income and self-employment tax.</p>
          </div>

          <div className="rounded-2xl bg-white p-5">
            <h2 className="text-base font-semibold text-[#0F172A]">Where the {usd(r.revenue, { cents: true })} goes</h2>
            <div className="mt-3 flex h-4 w-full overflow-hidden rounded-full bg-[#F1F5F9]" aria-hidden>
              {segments.map((s) => (
                <span key={s.key} style={{ width: `${(s.value / barTotal) * 100}%`, background: s.color }} />
              ))}
            </div>
            <table className="mt-3 w-full text-sm">
              <caption className="sr-only">Revenue split into costs and profit</caption>
              <tbody className="divide-y divide-[#F1F5F9] tabular-nums">
                {(Object.keys(r.costs) as CostKey[]).map((k) => (
                  <tr key={k}>
                    <th scope="row" className="py-2 text-left font-normal text-[#334155]">
                      <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full align-middle" style={{ background: COST_COLORS[k] }} aria-hidden />
                      {COST_LABELS[k]}
                    </th>
                    <td className="py-2 text-right text-[#0F172A]">{usd(r.costs[k], { cents: true })}</td>
                  </tr>
                ))}
                <tr>
                  <th scope="row" className="py-2 text-left font-semibold text-[#0F172A]">
                    <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full align-middle" style={{ background: PROFIT_COLOR }} aria-hidden />
                    Profit
                  </th>
                  <td className="py-2 text-right font-semibold text-[#0F172A]">{usd(r.profit, { cents: true })}</td>
                </tr>
              </tbody>
            </table>
            <p className="mt-2 text-xs text-[#64748B]">
              Time: {hoursText(r.hoursBreakdown.shoot)} on site, {hoursText(r.hoursBreakdown.drive)} driving
              {r.hoursBreakdown.edit > 0 ? `, ${hoursText(r.hoursBreakdown.edit)} editing` : ""}, {hoursText(r.hoursBreakdown.admin)} admin.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5">
            <h2 className="text-base font-semibold text-[#0F172A]">What changes your hourly pay the most</h2>
            <ul className="mt-3 space-y-3">
              {sens.map((x) => {
                const d = x.hourlyDelta ?? 0;
                return (
                  <li key={x.id} className="text-sm">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-[#334155]">{x.label}</span>
                      <span className={cn("shrink-0 font-semibold tabular-nums", d > 0 ? "text-emerald-700" : d < 0 ? "text-rose-700" : "text-[#64748B]")}>
                        {x.hourlyDelta == null ? "" : `${signedUsd(x.hourlyDelta)}/hr`}
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 w-full rounded-full bg-[#F1F5F9]" aria-hidden>
                      <div className={cn("h-1.5 rounded-full", d >= 0 ? "bg-emerald-500" : "bg-rose-500")} style={{ width: `${(Math.abs(d) / maxSens) * 100}%` }} />
                    </div>
                    <span className="mt-0.5 block text-xs text-[#64748B]">Profit {signedUsd(x.profitDelta)}</span>
                  </li>
                );
              })}
            </ul>
          </div>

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

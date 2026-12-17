"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Link2, RotateCcw } from "lucide-react";
import { trackEngagement } from "@/lib/analytics/engagement";
import { HOURLY_DEFAULTS, requiredRate, sanitizeHourly, usd0, usd2, type HourlyRateState } from "@/lib/tools/hourly-rate-calc";
import { useToolState } from "@/components/tools/use-tool-state";
import { NumberField, Toggle } from "@/components/tools/controls";
import { Step } from "@/components/tools/studio";

const fmtNum = (n: number, d = 1) => n.toLocaleString("en-US", { maximumFractionDigits: d });

export function HourlyRateCalculator() {
  const { state: st, setState, reset, shareUrl } = useToolState<HourlyRateState>({
    storageKey: "sp:tool:hourly-rate:v1",
    defaults: HOURLY_DEFAULTS,
    sanitize: sanitizeHourly,
  });
  const set = (patch: Partial<HourlyRateState>) => setState((s) => ({ ...s, ...patch }));
  const r = useMemo(() => requiredRate(st), [st]);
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
      trackEngagement("tool:hourly-rate:share");
    } catch {
      setCopied(false);
    }
  }

  const rows = [
    { label: "Your take-home", value: st.takeHome, color: "#10B981" },
    { label: "Self-employment tax", value: r.seTax, color: "#F59E0B" },
    { label: "Income tax (your rate)", value: r.incomeTax, color: "#EC4899" },
    { label: "Business costs", value: r.businessCosts, color: "#6366F1" },
  ];
  const total = Math.max(r.revenue, 0.01);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-10">
      <div className="min-w-0 space-y-5">
        <Step n={1} title="What you want to keep" hint="A year's pay for you, after business costs and taxes.">
          <NumberField label="Take-home goal a year" prefix="$" value={st.takeHome} onChange={(takeHome) => set({ takeHome })} max={5_000_000} wide />
        </Step>

        <Step n={2} title="Business costs a year" hint="Example defaults. Replace them with your own numbers.">
          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField label="Gear to replace" prefix="$" value={st.gearCost} onChange={(gearCost) => set({ gearCost })} max={1_000_000} hint="Camera, lenses, drone, computer." />
            <NumberField label="Years it lasts" suffix="years" value={st.gearYears} onChange={(gearYears) => set({ gearYears })} min={1} max={20} />
            <NumberField label="Insurance" prefix="$" value={st.insurance} onChange={(insurance) => set({ insurance })} max={1_000_000} hint="Liability, equipment, drone." />
            <NumberField label="Software and subscriptions" prefix="$" value={st.software} onChange={(software) => set({ software })} max={1_000_000} />
            <NumberField label="Vehicle" prefix="$" value={st.vehicle} onChange={(vehicle) => set({ vehicle })} max={1_000_000} hint="Business share of fuel, upkeep, insurance." />
            <NumberField label="Everything else" prefix="$" value={st.other} onChange={(other) => set({ other })} max={1_000_000} hint="Marketing, phone, training, accounting." />
          </div>
        </Step>

        <Step n={3} title="Taxes" hint="Not tax advice. Ask a tax professional for your real rate.">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Toggle
                checked={st.includeSeTax}
                onChange={(includeSeTax) => set({ includeSeTax })}
                label="Include self-employment tax"
                description="15.3% on 92.35% of net earnings, per the IRS. Off if your business pays you a salary instead."
              />
            </div>
            <NumberField
              label="Your income tax rate"
              suffix="%"
              value={st.incomeTaxPct}
              onChange={(incomeTaxPct) => set({ incomeTaxPct })}
              max={60}
              wide
              hint="Federal plus state, as a share of profit. Your number: the default is only a placeholder."
            />
          </div>
        </Step>

        <Step n={4} title="Hours you can bill" hint="Billable hours are the ones a client pays for: shooting, driving to the job, editing.">
          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField label="Working hours a week" suffix="hours" value={st.hoursPerWeek} onChange={(hoursPerWeek) => set({ hoursPerWeek })} min={1} max={100} />
            <NumberField label="Working weeks a year" suffix="weeks" value={st.weeksPerYear} onChange={(weeksPerYear) => set({ weeksPerYear })} min={1} max={52} integer hint="After vacation, holidays and sick days." />
            <NumberField
              label="Time you can't bill"
              suffix="%"
              value={st.nonBillablePct}
              onChange={(nonBillablePct) => set({ nonBillablePct })}
              max={95}
              hint="Marketing, admin, quotes, gear upkeep."
            />
            <NumberField
              label="Billable hours in one shoot"
              suffix="hours"
              value={st.hoursPerShoot}
              onChange={(hoursPerShoot) => set({ hoursPerShoot })}
              min={0.25}
              max={24}
              hint="On site plus drive plus editing."
            />
          </div>
        </Step>
      </div>

      <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        <div className="space-y-4 rounded-3xl bg-[#E9EDF5] p-2 sm:p-5">
          <div className="rounded-2xl bg-[#0B1124] p-5 text-white" aria-live="polite">
            <p className="text-sm text-slate-300">Hourly rate you need</p>
            <p className="mt-1 text-4xl font-bold tracking-tight tabular-nums">{usd2(r.hourly)}/hr</p>
            <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-sm">
              <div>
                <dt className="text-slate-400">Price for a {fmtNum(st.hoursPerShoot, 2)}-hour shoot</dt>
                <dd className="mt-0.5 text-lg font-semibold tabular-nums">{usd0(r.perShoot)}</dd>
              </div>
              <div>
                <dt className="text-slate-400">Revenue needed a year</dt>
                <dd className="mt-0.5 text-lg font-semibold tabular-nums">{usd0(r.revenue)}</dd>
              </div>
            </dl>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              {fmtNum(r.billableHoursPerWeek)} billable hours a week, {fmtNum(r.billableHoursPerYear, 0)} a year: about {fmtNum(r.shootsPerWeek)} shoots a week at
              this length.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5">
            <h2 className="text-base font-semibold text-[#0F172A]">What the {usd0(r.revenue)} pays for</h2>
            <div className="mt-3 flex h-4 w-full overflow-hidden rounded-full bg-[#F1F5F9]" aria-hidden>
              {rows.map((x) => (
                <span key={x.label} style={{ width: `${(Math.max(0, x.value) / total) * 100}%`, background: x.color }} />
              ))}
            </div>
            <table className="mt-3 w-full text-sm">
              <caption className="sr-only">Revenue needed, split into take-home, taxes and costs</caption>
              <tbody className="divide-y divide-[#F1F5F9] tabular-nums">
                {rows.map((x) => (
                  <tr key={x.label}>
                    <th scope="row" className="py-2 text-left font-normal text-[#334155]">
                      <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full align-middle" style={{ background: x.color }} aria-hidden />
                      {x.label}
                    </th>
                    <td className="py-2 text-right text-[#0F172A]">{usd0(x.value)}</td>
                    <td className="w-16 py-2 text-right text-xs text-[#64748B]">{Math.round((x.value / total) * 100)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
              Gear counts {usd0(r.gearPerYear)} a year ({usd0(st.gearCost)} over {fmtNum(st.gearYears)} years). Net profit before tax: {usd0(r.netProfit)}.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5">
            <h2 className="text-base font-semibold text-[#0F172A]">Rate by billable hours</h2>
            <table className="mt-3 w-full text-sm">
              <caption className="sr-only">Required hourly rate at other billable shares</caption>
              <thead>
                <tr className="text-left text-xs text-[#64748B]">
                  <th scope="col" className="py-1.5 font-medium">
                    Time you can&apos;t bill
                  </th>
                  <th scope="col" className="py-1.5 text-right font-medium">
                    Hourly rate
                  </th>
                  <th scope="col" className="py-1.5 text-right font-medium">
                    Per shoot
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9] tabular-nums">
                {[20, 30, 40, 50, 60].map((p) => {
                  const x = requiredRate({ ...st, nonBillablePct: p });
                  return (
                    <tr key={p} className={p === Math.round(st.nonBillablePct) ? "bg-[#EEF2FF]/60" : undefined}>
                      <th scope="row" className="py-2 text-left font-medium text-[#0F172A]">
                        {p}%
                      </th>
                      <td className="py-2 text-right text-[#334155]">{usd2(x.hourly)}</td>
                      <td className="py-2 text-right text-[#334155]">{usd0(x.perShoot)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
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

"use client";

import { useId, useMemo, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * "What it replaces" calculator. Categories only, no competitor brand prices: the amounts are
 * editable examples the visitor overwrites with what they actually pay.
 */
const CATEGORIES = [
  { key: "website", label: "Website builder", hint: "Hosting a portfolio website", example: 25, on: true },
  { key: "booking", label: "Booking and scheduling", hint: "Online booking or a scheduling link", example: 15, on: true },
  { key: "crm", label: "CRM, proposals and invoices", hint: "Client records, quotes, invoicing", example: 39, on: true },
  { key: "delivery", label: "Gallery and file delivery", hint: "Client galleries or cloud storage links", example: 25, on: true },
  { key: "review", label: "Video review", hint: "Time-stamped client feedback", example: 15, on: true },
  { key: "property", label: "Property websites and flyers", hint: "Single-property sites, social graphics", example: 30, on: true },
  { key: "seo", label: "Local SEO tool", hint: "City pages, rank or listing tools", example: 30, on: false },
  { key: "editing", label: "Photo editing app", hint: "Only if the built-in editor covers your edits", example: 12, on: false },
] as const;

const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

/** `planMonthly`: the Studio list price in dollars, from the live plan or the price schedule. */
export function SavingsCalculator({ planMonthly, className }: { planMonthly: number; className?: string }) {
  const id = useId();
  const [state, setState] = useState(() => Object.fromEntries(CATEGORIES.map((c) => [c.key, { on: c.on, amount: String(c.example) }])) as Record<string, { on: boolean; amount: string }>);
  const total = useMemo(
    () => CATEGORIES.reduce((sum, c) => (state[c.key].on ? sum + Math.max(0, Number.parseFloat(state[c.key].amount) || 0) : sum), 0),
    [state]
  );
  const yearly = Math.max(0, (total - planMonthly) * 12);

  return (
    <div className={cn("rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm sm:p-7", className)}>
      <p className="text-sm text-[#64748B]">The amounts are examples. Enter what you pay each month and untick what you&apos;d keep.</p>
      <ul className="mt-4 divide-y divide-[#E2E8F0]">
        {CATEGORIES.map((c) => {
          const s = state[c.key];
          return (
            <li key={c.key} className="grid grid-cols-[auto_minmax(0,1fr)_7rem] items-center gap-3 py-3">
              <input
                id={`${id}-${c.key}-on`}
                type="checkbox"
                checked={s.on}
                onChange={(e) => setState((p) => ({ ...p, [c.key]: { ...p[c.key], on: e.target.checked } }))}
                className="h-4 w-4 accent-[#4F46E5]"
              />
              <label htmlFor={`${id}-${c.key}-on`} className="min-w-0 cursor-pointer">
                <span className="block text-sm font-medium text-[#0F172A]">{c.label}</span>
                <span className="block text-xs text-[#64748B]">{c.hint}</span>
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-sm text-[#64748B]">$</span>
                <input
                  id={`${id}-${c.key}-amt`}
                  aria-label={`${c.label}, monthly cost in dollars`}
                  type="number"
                  inputMode="decimal"
                  min={0}
                  disabled={!s.on}
                  value={s.amount}
                  onChange={(e) => setState((p) => ({ ...p, [c.key]: { ...p[c.key], amount: e.target.value } }))}
                  className="h-10 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] pl-6 pr-9 text-right text-sm tabular-nums text-[#0F172A] disabled:opacity-40"
                />
                <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#64748B]">/mo</span>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="mt-4 grid gap-4 border-t-2 border-[#0F172A] pt-5 sm:grid-cols-3" aria-live="polite">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#64748B]">You pay now</p>
          <p className="mt-1 text-3xl font-bold tabular-nums text-[#0F172A]">{usd(total)}<span className="text-base font-medium text-[#64748B]">/mo</span></p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#64748B]">ShootPortal</p>
          <p className="mt-1 text-3xl font-bold tabular-nums text-[#0F172A]">{usd(planMonthly)}<span className="text-base font-medium text-[#64748B]">/mo</span></p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#64748B]">Difference</p>
          <p className="mt-1 text-3xl font-bold tabular-nums text-[#047857]">{usd(yearly)}<span className="text-base font-medium text-[#64748B]">/yr</span></p>
        </div>
      </div>
    </div>
  );
}

/** Per-listing add-on earnings: listings a month x price x share who buy. */
/** `planMonthly`: the Studio list price in dollars, from the live plan or the price schedule. */
export function AddOnEarnings({ planMonthly, className }: { planMonthly: number; className?: string }) {
  const id = useId();
  const [listings, setListings] = useState("10");
  const [price, setPrice] = useState("49");
  const [share, setShare] = useState("50");
  const n = Math.max(0, Number.parseFloat(listings) || 0);
  const p = Math.max(0, Number.parseFloat(price) || 0);
  const s = Math.min(100, Math.max(0, Number.parseFloat(share) || 0));
  const monthly = n * p * (s / 100);
  const fields = [
    { key: "l", label: "Listings you shoot a month", value: listings, set: setListings, suffix: "" },
    { key: "p", label: "Property website price", value: price, set: setPrice, suffix: "$" },
    { key: "s", label: "Agents who buy it", value: share, set: setShare, suffix: "%" },
  ];
  return (
    <div className={cn("rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-7", className)}>
      <div className="grid gap-4 sm:grid-cols-3">
        {fields.map((f) => (
          <div key={f.key}>
            <label htmlFor={`${id}-${f.key}`} className="block text-sm text-slate-300">
              {f.label}
            </label>
            <div className="relative mt-1.5">
              {f.suffix === "$" ? <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span> : null}
              <input
                id={`${id}-${f.key}`}
                type="number"
                inputMode="decimal"
                min={0}
                value={f.value}
                onChange={(e) => f.set(e.target.value)}
                className={cn("h-11 w-full rounded-lg border border-white/15 bg-[#0B1124] text-right text-base tabular-nums text-white", f.suffix === "$" ? "pl-7 pr-3" : f.suffix === "%" ? "pl-3 pr-8" : "px-3")}
              />
              {f.suffix === "%" ? <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">%</span> : null}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-white/10 pt-5" aria-live="polite">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#A5B4FC]">Extra revenue a month</p>
          <p className="mt-1 text-4xl font-bold tabular-nums text-white">{usd(monthly)}</p>
        </div>
        <p className="max-w-xs text-sm text-slate-300">
          {monthly >= planMonthly
            ? `That covers your ${usd(planMonthly)} plan ${Math.floor(monthly / planMonthly) > 1 ? `${Math.floor(monthly / planMonthly)} times over` : "for the month"}.`
            : p >= planMonthly
              ? `One sale at ${usd(p)} covers your ${usd(planMonthly)} plan.`
              : `${Math.ceil(planMonthly / Math.max(p, 1))} sales cover your ${usd(planMonthly)} plan.`}{" "}
          Payments go to your Stripe account. ShootPortal takes no cut.
        </p>
      </div>
    </div>
  );
}

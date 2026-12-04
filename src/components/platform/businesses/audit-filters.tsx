"use client";

import { useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Loader2, Search } from "lucide-react";

type Option = { value: string; label: string };

const FIELD = "h-10 w-full rounded-lg border border-border bg-card px-3 text-sm text-heading focus:outline-none focus:ring-2 focus:ring-accent/40";

/** Audit log filters. Every change updates the URL (server does the filtering) and resets to page 1. */
export function AuditFilters({
  initial,
  actions,
  businesses,
  ranges,
}: {
  initial: { q: string; action: string; business: string; range: string; from: string; to: string; hideViews: boolean };
  actions: Option[];
  businesses: Option[];
  ranges: Option[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();
  const [state, setState] = useState(initial);

  function apply(next: typeof state) {
    setState(next);
    const p = new URLSearchParams();
    p.set("f", "1");
    if (next.q.trim()) p.set("q", next.q.trim());
    if (next.action) p.set("action", next.action);
    if (next.business) p.set("business", next.business);
    if (next.range && next.range !== "all") p.set("range", next.range);
    if (next.range === "custom") {
      if (next.from) p.set("from", next.from);
      if (next.to) p.set("to", next.to);
    }
    if (next.hideViews) p.set("hideViews", "1");
    startTransition(() => router.push(`${pathname}?${p.toString()}`, { scroll: false }));
  }

  const set = <K extends keyof typeof state>(key: K, value: (typeof state)[K]) => apply({ ...state, [key]: value });

  return (
    <div className="space-y-3">
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        <form
          role="search"
          className="relative sm:col-span-2 lg:col-span-1"
          onSubmit={(e) => {
            e.preventDefault();
            apply(state);
          }}
        >
          <label htmlFor="audit-q" className="sr-only">
            Search
          </label>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
          <input
            id="audit-q"
            type="search"
            value={state.q}
            onChange={(e) => setState({ ...state, q: e.target.value })}
            onBlur={() => state.q !== initial.q && apply(state)}
            placeholder="Search business, person or event"
            className={`${FIELD} pl-9`}
          />
        </form>
        <label className="block">
          <span className="sr-only">Action</span>
          <select value={state.action} onChange={(e) => set("action", e.target.value)} className={FIELD}>
            <option value="">All events</option>
            {actions.map((a) => (
              <option key={a.value} value={a.value}>
                {a.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="sr-only">Business</span>
          <select value={state.business} onChange={(e) => set("business", e.target.value)} className={FIELD}>
            <option value="">All businesses</option>
            {businesses.map((b) => (
              <option key={b.value} value={b.value}>
                {b.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="sr-only">Dates</span>
          <select value={state.range} onChange={(e) => set("range", e.target.value)} className={FIELD}>
            {ranges.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        {state.range === "custom" ? (
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <label className="flex items-center gap-1.5">
              <span className="text-muted">From</span>
              <input type="date" value={state.from} onChange={(e) => set("from", e.target.value)} className={`${FIELD} w-auto`} />
            </label>
            <label className="flex items-center gap-1.5">
              <span className="text-muted">To</span>
              <input type="date" value={state.to} onChange={(e) => set("to", e.target.value)} className={`${FIELD} w-auto`} />
            </label>
          </div>
        ) : null}
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-heading">
          <input type="checkbox" checked={state.hideViews} onChange={(e) => set("hideViews", e.target.checked)} />
          Hide &lsquo;viewed as&rsquo; page views
        </label>
        {pending ? <Loader2 className="h-4 w-4 animate-spin text-muted" aria-label="Loading" /> : null}
      </div>
    </div>
  );
}

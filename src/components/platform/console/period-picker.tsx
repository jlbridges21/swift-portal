"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { CalendarRange } from "lucide-react";
import { PERIOD_PRESETS, type PeriodKey } from "@/lib/platform-period";

/**
 * Period control for console pages that read `parsePeriod(searchParams)`. Presets apply at once;
 * Custom shows two date inputs. Other query keys (filters, tabs) are kept.
 */
export function PeriodPicker({ value, fromDay, toDay, allowAll = true }: { value: PeriodKey; fromDay: string | null; toDay: string; allowAll?: boolean }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [custom, setCustom] = useState(value === "custom");
  const [from, setFrom] = useState(fromDay ?? "");
  const [to, setTo] = useState(toDay);

  const go = (next: Record<string, string | null>) => {
    const q = new URLSearchParams(params?.toString() ?? "");
    for (const [k, v] of Object.entries(next)) {
      if (v == null) q.delete(k);
      else q.set(k, v);
    }
    router.replace(`${pathname}?${q.toString()}`, { scroll: false });
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <label className="relative">
        <span className="sr-only">Period</span>
        <CalendarRange className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
        <select
          value={custom ? "custom" : value}
          onChange={(e) => {
            const v = e.target.value as PeriodKey;
            if (v === "custom") {
              setCustom(true);
              return;
            }
            setCustom(false);
            go({ period: v, from: null, to: null });
          }}
          className="h-10 rounded-lg border border-border bg-card pl-9 pr-8 text-sm font-medium text-heading focus:outline-none focus:ring-2 focus:ring-accent/40"
        >
          {PERIOD_PRESETS.filter((p) => allowAll || p.key !== "all").map((p) => (
            <option key={p.key} value={p.key}>
              {p.label}
            </option>
          ))}
          <option value="custom">Custom range…</option>
        </select>
      </label>
      {custom ? (
        <form
          className="flex flex-wrap items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (from && to) go({ period: "custom", from, to });
          }}
        >
          <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} aria-label="From" className="h-10 rounded-lg border border-border bg-card px-2 text-sm" />
          <span className="text-sm text-muted">to</span>
          <input type="date" value={to} onChange={(e) => setTo(e.target.value)} aria-label="To" className="h-10 rounded-lg border border-border bg-card px-2 text-sm" />
          <button type="submit" className="h-10 rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover">
            Apply
          </button>
        </form>
      ) : null}
    </div>
  );
}

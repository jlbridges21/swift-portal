"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

/** 7 / 30 / 90-day window for every number on the automation pages (`?range=`). Other query keys are kept. */
export function WindowToggle({ value }: { value: 7 | 30 | 90 }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, start] = useTransition();
  return (
    <div className="inline-flex items-center gap-2">
      {pending ? <Loader2 className="h-4 w-4 animate-spin text-muted" aria-label="Updating" /> : null}
      <div role="radiogroup" aria-label="Time window" className="inline-flex rounded-lg border border-border bg-card p-0.5">
        {([7, 30, 90] as const).map((d) => (
          <button
            key={d}
            type="button"
            role="radio"
            aria-checked={value === d}
            onClick={() => {
              if (d === value) return;
              const q = new URLSearchParams(params?.toString() ?? "");
              if (d === 30) q.delete("range");
              else q.set("range", String(d));
              const qs = q.toString();
              start(() => router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false }));
            }}
            className={cn("min-h-8 rounded-md px-3 text-sm font-medium tabular-nums", value === d ? "bg-slate-800 text-white" : "text-muted hover:text-heading")}
          >
            {d} days
          </button>
        ))}
      </div>
    </div>
  );
}

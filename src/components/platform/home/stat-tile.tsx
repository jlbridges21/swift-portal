import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** A key number that opens the list behind it. */
export function StatTile({
  label,
  value,
  sub,
  href,
  tone = "neutral",
}: {
  label: string;
  value: ReactNode;
  sub?: ReactNode;
  href: string;
  tone?: "neutral" | "warn" | "bad";
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group block min-w-0 rounded-xl border bg-card p-4 transition-colors hover:border-accent/50 hover:bg-subtle/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
        tone === "warn" ? "border-amber-200" : tone === "bad" ? "border-red-200" : "border-border"
      )}
    >
      <p className="truncate text-xs font-medium uppercase tracking-wide text-muted group-hover:text-heading">{label}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums text-heading">{value}</p>
      {sub ? <p className="mt-0.5 truncate text-xs text-muted">{sub}</p> : null}
    </Link>
  );
}

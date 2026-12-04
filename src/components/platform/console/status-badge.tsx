import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { ConsoleTone } from "@/lib/platform-labels";

const TONES: Record<ConsoleTone, string> = {
  neutral: "bg-slate-100 text-slate-700 ring-slate-200",
  good: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  warn: "bg-amber-50 text-amber-800 ring-amber-200",
  bad: "bg-red-50 text-red-700 ring-red-200",
  info: "bg-sky-50 text-sky-800 ring-sky-200",
  accent: "bg-accent-subtle text-accent ring-accent/20",
};

/** Small pill for a status. Pair with the helpers in @/lib/platform-labels for the words. */
export function ConsoleBadge({
  tone = "neutral",
  children,
  title,
  className,
}: {
  tone?: ConsoleTone;
  children: ReactNode;
  title?: string;
  className?: string;
}) {
  return (
    <span
      title={title}
      className={cn("inline-flex items-center whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset", TONES[tone], className)}
    >
      {children}
    </span>
  );
}

/** Coloured text for a change figure (e.g. "+12% vs prior"). */
export function ChangeText({ tone, children }: { tone: ConsoleTone; children: ReactNode }) {
  const color = tone === "good" ? "text-emerald-700" : tone === "bad" ? "text-red-700" : "text-muted";
  return <span className={cn("text-xs font-medium tabular-nums", color)}>{children}</span>;
}

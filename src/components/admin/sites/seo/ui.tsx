"use client";

import { useState, type ReactNode } from "react";
import { Check, Copy, Info } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export type Tone = "good" | "info" | "warn" | "issue" | "muted" | "accent";

const TONE_PILL: Record<Tone, string> = {
  good: "bg-emerald-50 text-emerald-700 ring-emerald-600/15 surface-dark:bg-emerald-500/10 surface-dark:text-emerald-300",
  info: "bg-sky-50 text-sky-700 ring-sky-600/15 surface-dark:bg-sky-500/10 surface-dark:text-sky-300",
  warn: "bg-amber-50 text-amber-800 ring-amber-600/20 surface-dark:bg-amber-500/10 surface-dark:text-amber-300",
  issue: "bg-red-50 text-red-700 ring-red-600/15 surface-dark:bg-red-500/10 surface-dark:text-red-300",
  muted: "bg-subtle text-muted ring-border",
  accent: "bg-accent-subtle text-accent ring-accent/20",
};

const TONE_DOT: Record<Tone, string> = {
  good: "bg-emerald-500",
  info: "bg-sky-500",
  warn: "bg-amber-500",
  issue: "bg-red-500",
  muted: "bg-slate-300 surface-dark:bg-slate-600",
  accent: "bg-accent",
};

export function StatusPill({ tone, children, className, dot = true }: { tone: Tone; children: ReactNode; className?: string; dot?: boolean }) {
  return (
    <span className={cn("inline-flex max-w-full items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset", TONE_PILL[tone], className)}>
      {dot ? <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", TONE_DOT[tone])} aria-hidden /> : null}
      <span className="truncate">{children}</span>
    </span>
  );
}

export function Section({
  id,
  title,
  description,
  actions,
  children,
  className,
}: {
  id?: string;
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("min-w-0 rounded-xl border border-border bg-card shadow-sm", className)}>
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-4 py-3.5 sm:px-5">
        <div className="min-w-0">
          <h2 className="text-[15px] font-semibold text-heading">{title}</h2>
          {description ? <p className="mt-0.5 text-sm text-muted">{description}</p> : null}
        </div>
        {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
      </header>
      <div className="min-w-0 p-4 sm:p-5">{children}</div>
    </section>
  );
}

export function HelpTip({ text, label = "What is this?" }: { text: string; label?: string }) {
  return (
    <span className="group relative inline-flex align-middle">
      <button type="button" aria-label={`${label} ${text}`} className="rounded-full text-muted hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40">
        <Info className="h-3.5 w-3.5" aria-hidden />
      </button>
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 hidden w-60 -translate-x-1/2 rounded-lg border border-border bg-card px-3 py-2 text-xs font-normal leading-relaxed text-foreground shadow-lg group-focus-within:block group-hover:block"
      >
        {text}
      </span>
    </span>
  );
}

export async function copyText(text: string, what = "Copied"): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(what);
    return true;
  } catch {
    toast.error("Couldn’t copy — select the text and copy it instead.");
    return false;
  }
}

export function CopyButton({ text, label = "Copy", copiedLabel = "Copied", className, disabled }: { text: string; label?: string; copiedLabel?: string; className?: string; disabled?: boolean }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      disabled={disabled || !text}
      onClick={async () => {
        if (await copyText(text, copiedLabel)) {
          setDone(true);
          setTimeout(() => setDone(false), 1600);
        }
      }}
      className={cn(
        "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-accent-subtle disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
        className
      )}
    >
      {done ? <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
      {done ? copiedLabel : label}
    </button>
  );
}

export function ExternalLinkText({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cn("font-medium text-accent underline-offset-4 hover:underline", className)}>
      {children}
    </a>
  );
}

export function displayUrl(url: string | null | undefined): string {
  return (url ?? "").replace(/^https?:\/\//, "").replace(/\/$/, "");
}

export function fmtDate(iso: string | null | undefined, withTime = false): string {
  if (!iso) return "—";
  const d = new Date(iso.length === 10 ? `${iso}T12:00:00Z` : iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", ...(withTime ? { hour: "numeric", minute: "2-digit" } : {}), ...(iso.length === 10 ? { timeZone: "UTC" } : {}) });
}

export function relTime(iso: string | null | undefined): string {
  if (!iso) return "never";
  const ms = Date.now() - Date.parse(iso);
  if (!Number.isFinite(ms)) return "—";
  const m = Math.round(ms / 60_000);
  if (m < 1) return "just now";
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} hr ago`;
  const d = Math.round(h / 24);
  return `${d} day${d === 1 ? "" : "s"} ago`;
}

export function SkeletonRows({ rows = 4 }: { rows?: number }) {
  return (
    <div className="space-y-2" aria-hidden>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-9 animate-pulse rounded-lg bg-subtle" />
      ))}
    </div>
  );
}

export function Notice({ tone = "info", title, children, action }: { tone?: Tone; title?: ReactNode; children?: ReactNode; action?: ReactNode }) {
  const bar: Record<Tone, string> = {
    good: "border-emerald-200 bg-emerald-50/60 surface-dark:border-emerald-500/30 surface-dark:bg-emerald-500/5",
    info: "border-sky-200 bg-sky-50/60 surface-dark:border-sky-500/30 surface-dark:bg-sky-500/5",
    warn: "border-amber-200 bg-amber-50/70 surface-dark:border-amber-500/30 surface-dark:bg-amber-500/5",
    issue: "border-red-200 bg-red-50/60 surface-dark:border-red-500/30 surface-dark:bg-red-500/5",
    muted: "border-border bg-subtle",
    accent: "border-accent/30 bg-accent-subtle",
  };
  return (
    <div className={cn("flex flex-col gap-3 rounded-lg border px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between", bar[tone])}>
      <div className="min-w-0">
        {title ? <p className="font-medium text-heading">{title}</p> : null}
        {children ? <div className={cn("text-muted", title ? "mt-0.5" : "")}>{children}</div> : null}
      </div>
      {action ? <div className="flex shrink-0 flex-wrap gap-2">{action}</div> : null}
    </div>
  );
}

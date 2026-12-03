"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Loader2, ShieldCheck, Star, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSurfacePortalTarget } from "@/components/brand/brand-provider";
import { cn } from "@/lib/utils";

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: string; code?: string; data: Record<string, unknown> };

export async function gbpFetch<T = Record<string, unknown>>(url: string, init?: { method?: string; body?: unknown }): Promise<ApiResult<T>> {
  try {
    const res = await fetch(url, {
      method: init?.method ?? "GET",
      headers: init?.body !== undefined ? { "Content-Type": "application/json" } : undefined,
      body: init?.body !== undefined ? JSON.stringify(init.body) : undefined,
      cache: "no-store",
    });
    const json = (await res.json().catch(() => ({}))) as Record<string, unknown>;
    if (!res.ok) return { ok: false, error: typeof json.error === "string" ? json.error : "Something went wrong.", code: typeof json.code === "string" ? json.code : undefined, data: json };
    return { ok: true, data: json as T };
  } catch {
    return { ok: false, error: "Network error — please try again.", data: {} };
  }
}

/** Fresh approval id per dialog: the server rejects a reused one (no replayed approvals). */
export function newApprovalKey(): string {
  const a = new Uint8Array(12);
  crypto.getRandomValues(a);
  return Array.from(a, (b) => b.toString(16).padStart(2, "0")).join("");
}

export function GbpModal({
  title,
  eyebrow,
  onClose,
  children,
  footer,
  wide,
}: {
  title: string;
  eyebrow?: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
  wide?: boolean;
}) {
  const portal = useSurfacePortalTarget();
  const id = useId();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  if (!portal) return null;
  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-end justify-center p-0 safe-area-x sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-labelledby={id}>
      <div className="absolute inset-0 bg-black/40" onClick={onClose} aria-hidden />
      <div className={cn("relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-2xl bg-card shadow-2xl sm:rounded-2xl", wide ? "max-w-4xl" : "max-w-2xl")}>
        <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3.5">
          <div className="min-w-0">
            {eyebrow ? <p className="text-xs font-medium text-muted">{eyebrow}</p> : null}
            <h2 id={id} className="text-lg font-semibold text-heading">{title}</h2>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg p-2 text-muted hover:bg-subtle hover:text-heading" aria-label="Close">
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer ? <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border px-5 py-3 safe-area-bottom">{footer}</div> : null}
      </div>
    </div>,
    portal
  );
}

/**
 * The explicit approval step required by Google's policies for profile edits, replies and uploads:
 * shows exactly what will change and on which profile, and needs a deliberate tick + click.
 */
export function ApprovalBox({
  profileTitle,
  lines,
  verb = "Publish to Google",
  busy,
  onApprove,
  onCancel,
  note,
}: {
  profileTitle: string;
  lines: string[];
  verb?: string;
  busy?: boolean;
  onApprove: (consentText: string) => void;
  onCancel?: () => void;
  note?: ReactNode;
}) {
  const [checked, setChecked] = useState(false);
  const id = useId();
  const consentText = `I approve ShootPortal sending these changes to my Google Business Profile “${profileTitle}”.`;
  return (
    <div className="rounded-xl border border-accent/30 bg-accent-subtle/40 p-4">
      <div className="flex items-center gap-2 text-sm font-semibold text-heading">
        <ShieldCheck className="h-4 w-4 text-accent" aria-hidden /> Review before publishing
      </div>
      <p className="mt-1 text-xs text-muted">
        Google profile: <span className="font-medium text-heading">{profileTitle}</span>
      </p>
      <ul className="mt-2 space-y-1 text-sm text-foreground">
        {lines.map((l) => (
          <li key={l} className="flex gap-2">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
            <span className="min-w-0 break-words">{l}</span>
          </li>
        ))}
      </ul>
      {note ? <div className="mt-2 text-xs text-muted">{note}</div> : null}
      <label htmlFor={id} className="mt-3 flex cursor-pointer items-start gap-2 text-sm text-foreground">
        <input id={id} type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 rounded border-border" />
        <span>{consentText}</span>
      </label>
      <div className="mt-3 flex flex-wrap justify-end gap-2">
        {onCancel ? (
          <Button variant="ghost" size="sm" onClick={onCancel} disabled={busy}>
            Cancel
          </Button>
        ) : null}
        <Button variant="accent" size="sm" disabled={!checked || busy} onClick={() => onApprove(consentText)}>
          {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
          {verb}
        </Button>
      </div>
    </div>
  );
}

export function Stars({ value, size = "sm" }: { value: number; size?: "sm" | "md" }) {
  const cls = size === "md" ? "h-4 w-4" : "h-3.5 w-3.5";
  return (
    <span className="inline-flex items-center gap-0.5" role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={cn(cls, i <= Math.round(value) ? "fill-amber-400 text-amber-400" : "text-slate-300 surface-dark:text-slate-600")} aria-hidden />
      ))}
    </span>
  );
}

export function SectionTabs<K extends string>({ tabs, value, onChange, label }: { tabs: { key: K; label: string; badge?: number | null }[]; value: K; onChange: (k: K) => void; label: string }) {
  return (
    <div role="tablist" aria-label={label} className="-mx-1 flex gap-1 overflow-x-auto px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {tabs.map((t) => (
        <button
          key={t.key}
          type="button"
          role="tab"
          aria-selected={value === t.key}
          onClick={() => onChange(t.key)}
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
            value === t.key ? "bg-heading text-card" : "text-muted hover:bg-subtle hover:text-heading"
          )}
        >
          {t.label}
          {t.badge ? <span className={cn("rounded-full px-1.5 text-[11px] tabular-nums", value === t.key ? "bg-card/20" : "bg-accent-subtle text-accent")}>{t.badge}</span> : null}
        </button>
      ))}
    </div>
  );
}

export function Fresh({ at, label = "Updated" }: { at: string | null | undefined; label?: string }) {
  if (!at) return null;
  const d = new Date(at);
  return (
    <span className="text-xs text-muted" title={d.toLocaleString()} suppressHydrationWarning>
      {label} {d.toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}
    </span>
  );
}

export const FIELD_LABEL: Record<string, string> = {
  title: "Business name",
  phone: "Phone",
  website: "Website",
  description: "Description",
  categories: "Categories",
  serviceAreas: "Service areas",
  hours: "Business hours",
  services: "Services",
};

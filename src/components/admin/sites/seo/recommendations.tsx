"use client";

import Link from "next/link";
import { AlertTriangle, ArrowRight, CheckCircle2, ExternalLink, Lightbulb, MapPin, Rocket, ScanSearch, Store, TrendingUp, X } from "lucide-react";
import type { Recommendation } from "@/lib/google-seo/types";
import { Drawer, displayUrl } from "@/components/admin/sites/seo/ui";
import { cn } from "@/lib/utils";

/** Three plain-language groups over the engine's severities (the engine itself is unchanged). */
export const REC_GROUPS = [
  { key: "critical", title: "Needs attention", description: "Problems that stop something from working." },
  { key: "important", title: "Recommended actions", description: "Worth doing soon." },
  { key: "opportunity", title: "Growth opportunities", description: "Optional improvements whenever you have time." },
] as const;

const CATEGORY_ICON: Record<Recommendation["category"], typeof Rocket> = {
  setup: Rocket,
  technical: AlertTriangle,
  indexing: ScanSearch,
  local: MapPin,
  performance: TrendingUp,
};

function iconFor(r: Recommendation) {
  if (r.action?.target === "gbp") return Store;
  return CATEGORY_ICON[r.category] ?? Lightbulb;
}

export function RecRow({ r, onAction, onDismiss }: { r: Recommendation; onAction: (r: Recommendation) => void; onDismiss?: (r: Recommendation) => void }) {
  const Icon = iconFor(r);
  const tone = r.severity === "critical" ? "bg-red-50 text-red-600 surface-dark:bg-red-500/10 surface-dark:text-red-300" : r.severity === "important" ? "bg-amber-50 text-amber-700 surface-dark:bg-amber-500/10 surface-dark:text-amber-300" : "bg-accent-subtle text-accent";
  const action = r.action ? (
    r.action.href ? (
      r.action.external ? (
        <a href={r.action.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium text-accent hover:underline">
          {r.action.label} <ExternalLink className="h-3.5 w-3.5" aria-hidden />
        </a>
      ) : (
        <Link href={r.action.href} className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium text-accent hover:underline">
          {r.action.label} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
      )
    ) : (
      <button type="button" onClick={() => onAction(r)} className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium text-accent hover:underline">
        {r.action.label} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
      </button>
    )
  ) : null;
  return (
    <li className="flex items-start gap-3 py-3">
      <span className={cn("mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg", tone)}>
        <Icon className="h-4 w-4" aria-hidden />
        <span className="sr-only">{r.severity === "critical" ? "Needs attention" : r.severity === "important" ? "Recommended" : "Opportunity"}</span>
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-heading">{r.title}</p>
        <p className="mt-0.5 line-clamp-2 text-sm text-muted">{r.body}</p>
        {r.page ? (
          <a href={r.page.url} target="_blank" rel="noopener noreferrer" className="mt-0.5 inline-flex max-w-full items-center gap-1 truncate text-xs text-muted hover:text-accent">
            {displayUrl(r.page.url)} <ExternalLink className="h-3 w-3 shrink-0" aria-hidden />
          </a>
        ) : null}
        {r.facts?.length ? <p className="mt-0.5 text-xs text-muted">{r.facts.join(" · ")}</p> : null}
        {action ? <div className="mt-1.5 sm:hidden">{action}</div> : null}
      </div>
      {action ? <div className="hidden shrink-0 pt-1 sm:block">{action}</div> : null}
      {r.dismissible && onDismiss ? (
        <button type="button" onClick={() => onDismiss(r)} className="shrink-0 rounded-md p-1 text-muted hover:bg-subtle hover:text-heading" aria-label={`Dismiss: ${r.title}`}>
          <X className="h-4 w-4" aria-hidden />
        </button>
      ) : null}
    </li>
  );
}

export function AllRecommendations({ open, onClose, recs, onAction, onDismiss }: { open: boolean; onClose: () => void; recs: Recommendation[]; onAction: (r: Recommendation) => void; onDismiss: (r: Recommendation) => void }) {
  return (
    <Drawer open={open} onClose={onClose} title="All recommendations" subtitle={`${recs.length} based on your website and real Google data`}>
      {recs.length ? (
        <div className="space-y-6">
          {REC_GROUPS.map((g) => {
            const items = recs.filter((r) => r.severity === g.key);
            if (!items.length) return null;
            return (
              <section key={g.key} aria-labelledby={`rec-${g.key}`}>
                <h3 id={`rec-${g.key}`} className="text-sm font-semibold text-heading">
                  {g.title} <span className="font-normal text-muted">· {items.length}</span>
                </h3>
                <p className="text-xs text-muted">{g.description}</p>
                <ul className="mt-1 divide-y divide-border">
                  {items.map((r) => (
                    <RecRow
                      key={r.id}
                      r={r}
                      onAction={(x) => {
                        onClose();
                        onAction(x);
                      }}
                      onDismiss={onDismiss}
                    />
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      ) : (
        <p className="flex items-center gap-2 text-sm text-muted">
          <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden /> Nothing to do right now.
        </p>
      )}
    </Drawer>
  );
}

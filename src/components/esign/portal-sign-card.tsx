"use client";

import { useEffect, useState } from "react";
import { ChevronRight, Signature } from "lucide-react";
import { cn } from "@/lib/utils";

type PendingSign = { id: string; title: string; sentAt: string | null; signUrl: string };

/**
 * "Documents to sign" in the client portal. Loads on its own, renders nothing when there's
 * nothing to sign, and shows whatever the Documents section setting is.
 */
export function PortalSignCard({ projectId, preview = false, className }: { projectId: string; preview?: boolean; className?: string }) {
  const [items, setItems] = useState<PendingSign[]>([]);
  useEffect(() => {
    let cancelled = false;
    void fetch(`/api/projects/${projectId}/signatures`, { credentials: "include" })
      .then((r) => (r.ok ? r.json() : null))
      .then((j: { requests?: PendingSign[] } | null) => {
        if (!cancelled && j?.requests) setItems(j.requests);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [projectId]);

  if (items.length === 0) return null;

  return (
    <section
      aria-label="Documents to sign"
      className={cn("overflow-hidden rounded-2xl border border-amber-200 bg-amber-50/70 shadow-sm surface-dark:bg-card", className)}
    >
      <div className="flex items-center gap-3 px-4 pt-4 sm:px-5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700">
          <Signature className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-heading">
            {items.length === 1 ? "A document is waiting for your signature" : `${items.length} documents are waiting for your signature`}
          </p>
          <p className="text-xs text-muted">Takes about a minute. Sign with your mouse or finger.</p>
        </div>
      </div>
      <ul className="mt-3 divide-y divide-amber-200/70 border-t border-amber-200/70">
        {items.map((item) =>
          preview ? (
            <li key={item.id} className="flex items-center gap-3 px-4 py-3 sm:px-5">
              <span className="min-w-0 flex-1 truncate text-sm font-medium text-heading">{item.title}</span>
              <span className="text-xs text-muted">Your client signs here</span>
            </li>
          ) : (
            <li key={item.id}>
              <a href={item.signUrl} className="flex min-h-12 items-center gap-3 px-4 py-3 hover:bg-amber-100/60 sm:px-5">
                <span className="min-w-0 flex-1 truncate text-sm font-medium text-heading">{item.title}</span>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground">
                  Review &amp; sign <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </li>
          )
        )}
      </ul>
    </section>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, X } from "lucide-react";
import { Cell, type TableColumn, type TableRow } from "@/components/platform/console/data-table";

/**
 * The console's drill-down panel: click a number, a bar or a funnel step and the rows behind it
 * slide in from the right (full screen on phones), with "Open full list" for the filtered page.
 *
 * Rows are passed in (pages already hold them), so opening the panel is instant. Keep the
 * open/closed state in the URL (`?drill=…`) with useDrillParam so Back and shared links work.
 */
export function DrillSheet({
  open,
  onClose,
  title,
  subtitle,
  columns,
  rows,
  fullListHref,
  fullListLabel = "Open full list",
  emptyText = "Nothing here.",
  limit = 50,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  columns: TableColumn[];
  rows: TableRow[];
  fullListHref?: string;
  fullListLabel?: string;
  emptyText?: string;
  limit?: number;
}) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    panelRef.current?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;
  const shown = rows.slice(0, limit);
  const [head, ...rest] = columns;

  return createPortal(
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label={title}>
      <button type="button" className="absolute inset-0 bg-slate-950/40" aria-label="Close" onClick={onClose} />
      <div
        ref={panelRef}
        tabIndex={-1}
        className="absolute inset-y-0 right-0 flex w-full flex-col bg-card shadow-2xl outline-none sm:w-[30rem] sm:max-w-[92vw]"
      >
        <header className="flex items-start gap-3 border-b border-border px-5 py-4">
          <div className="min-w-0 flex-1">
            <h2 className="text-base font-semibold text-heading">{title}</h2>
            <p className="mt-0.5 text-sm text-muted">
              {rows.length.toLocaleString("en-US")} {rows.length === 1 ? "row" : "rows"}
              {subtitle ? ` · ${subtitle}` : ""}
            </p>
          </div>
          <button type="button" onClick={onClose} className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted hover:bg-subtle hover:text-heading" aria-label="Close panel">
            <X className="h-5 w-5" aria-hidden />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto">
          {shown.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-muted">{emptyText}</p>
          ) : (
            <ul className="divide-y divide-border">
              {shown.map((r, i) => (
                <li key={r._id ?? i} className="px-5 py-3">
                  {head ? <div className="text-sm font-medium text-heading">{head.render ? head.render(r) : <Cell value={r[head.key]} type={head.type} />}</div> : null}
                  {rest.length ? (
                    <dl className="mt-1.5 grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                      {rest.map((c) => (
                        <div key={c.key} className="min-w-0">
                          <dt className="text-muted">{c.header}</dt>
                          <dd className="truncate text-heading">{c.render ? c.render(r) : <Cell value={r[c.key]} type={c.type} />}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
          {rows.length > shown.length ? <p className="px-5 py-3 text-xs text-muted">Showing the first {shown.length}. Open the full list to see all.</p> : null}
        </div>

        {fullListHref ? (
          <footer className="border-t border-border px-5 py-3">
            <Link href={fullListHref} className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary-hover">
              {fullListLabel}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </footer>
        ) : null}
      </div>
    </div>,
    document.body
  );
}

/**
 * Keeps one drill-down key in the URL (`?drill=trials:2026-12-03`) without a navigation, so Back
 * closes the panel and a copied link reopens it. The value is read after mount (null on the
 * server and on the first client render), so server and browser HTML always match.
 */
export function useDrillParam(param = "drill"): [string | null, (value: string | null) => void] {
  const [value, setValue] = useState<string | null>(null);
  useEffect(() => {
    const sync = () => setValue(new URLSearchParams(window.location.search).get(param));
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, [param]);
  const set = (next: string | null) => {
    const url = new URL(window.location.href);
    const had = url.searchParams.has(param);
    if (next) url.searchParams.set(param, next);
    else url.searchParams.delete(param);
    if (next && !had) window.history.pushState(window.history.state, "", url);
    else window.history.replaceState(window.history.state, "", url);
    setValue(next);
  };
  return [value, set];
}

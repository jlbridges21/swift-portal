"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Building2, CornerDownLeft, FileText, Handshake, Loader2, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { CONSOLE_PAGES } from "@/lib/platform-console-nav";
import { subscriptionLabel } from "@/lib/platform-labels";

type SearchIndex = {
  businesses: { id: string; name: string; slug: string; domain: string | null; subscription: string | null; status: string | null; emails: string[] }[];
  partners: { id: string; name: string; person: string; email: string; code: string; status: string }[];
};

type Item = { id: string; kind: "business" | "partner" | "page"; title: string; sub: string; href: string; haystack: string };

/** Opens with Cmd-K / Ctrl-K (or the search button in the top bar) and jumps anywhere in the console. */
export function CommandPalette({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState<SearchIndex | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  // Global shortcut.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  // Load the index the first time it opens (and refresh on later opens).
  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActive(0);
    setTimeout(() => inputRef.current?.focus(), 0);
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetch("/api/platform/search", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`Search unavailable (${r.status})`))))
      .then((d: SearchIndex) => !cancelled && setIndex(d))
      .catch((e: Error) => !cancelled && setError(e.message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [open]);

  const items = useMemo<Item[]>(() => {
    const pages: Item[] = CONSOLE_PAGES.map((p) => ({ id: `page:${p.href}`, kind: "page", title: p.label, sub: p.group, href: p.href, haystack: `${p.label} ${p.group} ${p.keywords ?? ""}`.toLowerCase() }));
    const biz: Item[] = (index?.businesses ?? []).map((b) => ({
      id: `b:${b.id}`,
      kind: "business",
      title: b.name,
      sub: [b.slug, subscriptionLabel(b.subscription).label, b.emails[0]].filter(Boolean).join(" · "),
      href: `/platform/businesses/${b.id}`,
      haystack: [b.name, b.slug, b.domain, ...b.emails].filter(Boolean).join(" ").toLowerCase(),
    }));
    const partners: Item[] = (index?.partners ?? []).map((p) => ({
      id: `p:${p.id}`,
      kind: "partner",
      title: p.name,
      sub: [p.person !== p.name ? p.person : null, p.email, p.code].filter(Boolean).join(" · "),
      href: `/platform/partners/${p.id}`,
      haystack: [p.name, p.person, p.email, p.code].filter(Boolean).join(" ").toLowerCase(),
    }));
    return [...biz, ...partners, ...pages];
  }, [index]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      // No query: recent businesses first, then pages.
      return [...items.filter((i) => i.kind === "business").slice(0, 6), ...items.filter((i) => i.kind === "page")];
    }
    const words = q.split(/\s+/);
    return items
      .map((i) => {
        if (!words.every((w) => i.haystack.includes(w))) return null;
        const title = i.title.toLowerCase();
        const score = (title.startsWith(q) ? 0 : title.includes(q) ? 1 : 2) + (i.kind === "page" ? 0.5 : 0);
        return { i, score };
      })
      .filter((x): x is { i: Item; score: number } => x !== null)
      .sort((a, b) => a.score - b.score)
      .slice(0, 30)
      .map((x) => x.i);
  }, [items, query]);

  useEffect(() => setActive(0), [query]);
  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const go = useCallback(
    (item: Item | undefined, newTab = false) => {
      if (!item) return;
      onOpenChange(false);
      if (newTab) window.open(item.href, "_blank");
      else router.push(item.href);
    },
    [onOpenChange, router]
  );

  if (!open || typeof document === "undefined") return null;

  const Icon = { business: Building2, partner: Handshake, page: FileText };
  const kindLabel = { business: "Business", partner: "Partner", page: "Page" };

  return createPortal(
    <div className="fixed inset-0 z-[90] flex items-start justify-center px-3 pt-[12vh]" role="dialog" aria-modal="true" aria-label="Search the console">
      <button type="button" className="absolute inset-0 bg-slate-950/50" aria-label="Close search" onClick={() => onOpenChange(false)} />
      <div className="relative w-full max-w-xl overflow-hidden rounded-xl border border-border bg-card shadow-2xl">
        <div className="flex items-center gap-2 border-b border-border px-4">
          <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((a) => Math.min(results.length - 1, a + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((a) => Math.max(0, a - 1));
              } else if (e.key === "Enter") {
                e.preventDefault();
                go(results[active], e.metaKey || e.ctrlKey);
              } else if (e.key === "Escape") {
                onOpenChange(false);
              }
            }}
            placeholder="Find a business, partner or page…"
            aria-label="Search"
            role="combobox"
            aria-expanded="true"
            aria-controls="console-search-results"
            aria-activedescendant={results[active] ? `cs-${active}` : undefined}
            className="h-12 w-full bg-transparent text-sm text-heading placeholder:text-muted focus:outline-none"
          />
          {loading ? <Loader2 className="h-4 w-4 animate-spin text-muted" aria-hidden /> : null}
        </div>
        <ul ref={listRef} id="console-search-results" role="listbox" className="max-h-[50vh] overflow-y-auto py-1">
          {error ? <li className="px-4 py-3 text-sm text-red-700">{error}</li> : null}
          {!loading && results.length === 0 ? <li className="px-4 py-6 text-center text-sm text-muted">No matches for “{query}”.</li> : null}
          {results.map((r, i) => {
            const I = Icon[r.kind];
            return (
              <li
                key={r.id}
                id={`cs-${i}`}
                data-index={i}
                role="option"
                aria-selected={i === active}
                onMouseEnter={() => setActive(i)}
                onClick={(e) => go(r, e.metaKey || e.ctrlKey)}
                className={cn("flex cursor-pointer items-center gap-3 px-4 py-2.5", i === active ? "bg-accent-subtle" : "")}
              >
                <I className={cn("h-4 w-4 shrink-0", i === active ? "text-accent" : "text-muted")} aria-hidden />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-heading">{r.title}</span>
                  {r.sub ? <span className="block truncate text-xs text-muted">{r.sub}</span> : null}
                </span>
                <span className="shrink-0 text-[11px] uppercase tracking-wide text-muted">{kindLabel[r.kind]}</span>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-3 border-t border-border px-4 py-2 text-[11px] text-muted">
          <span className="inline-flex items-center gap-1">
            <CornerDownLeft className="h-3 w-3" aria-hidden /> open
          </span>
          <span>⌘ + Enter new tab</span>
          <span>↑↓ move</span>
          <span className="ml-auto">Esc close</span>
        </div>
      </div>
    </div>,
    document.body
  );
}

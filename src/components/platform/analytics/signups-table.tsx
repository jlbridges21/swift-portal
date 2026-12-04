"use client";

import Link from "next/link";
import { Fragment, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronDown, ChevronLeft, ChevronRight, Download, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { ConsoleBadge } from "@/components/platform/console/status-badge";
import { money } from "@/components/platform/console/data-table";
import type { JourneyStep } from "@/lib/analytics/drill";
import { subscriptionLabel } from "@/lib/platform-labels";
import { consoleDateTime } from "@/lib/platform-time";

export type SignupRow = {
  id: string;
  name: string;
  slug: string;
  internal: boolean;
  /** The date the current filter matched (signup, trial start, first payment…). */
  at: string;
  /** Extra note for the match, e.g. "From trial · Annual". */
  detail: string | null;
  source: string;
  sourceDetail: string | null;
  /** Last-touch source when it differs from the first. */
  lastSource: string | null;
  status: string | null;
  revenueCents: number;
  journey: JourneyStep[];
};

type SortKey = "at" | "name" | "source" | "status" | "revenueCents";
const PAGE = 50;

/**
 * The Signups list: one row per business with an expanding journey (visits → button → sign-up →
 * trial → first project → paid). Search, sort, paging, CSV, sticky header and phone cards.
 */
export function SignupsTable({ rows, dateHeader, exportName }: { rows: SignupRow[]; dateHeader: string; exportName: string }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<{ key: SortKey; dir: "asc" | "desc" }>({ key: "at", dir: "desc" });
  const [page, setPage] = useState(0);
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? rows.filter((r) => [r.name, r.slug, r.source, r.sourceDetail, r.lastSource, subscriptionLabel(r.status ?? "none").label].some((v) => v?.toLowerCase().includes(q)))
      : rows;
    const dir = sort.dir === "asc" ? 1 : -1;
    const val = (r: SignupRow): string | number =>
      sort.key === "revenueCents" ? r.revenueCents : sort.key === "status" ? subscriptionLabel(r.status ?? "none").label : sort.key === "at" ? Date.parse(r.at) : r[sort.key].toLowerCase();
    return [...list].sort((a, b) => {
      const va = val(a);
      const vb = val(b);
      return (typeof va === "number" && typeof vb === "number" ? va - vb : String(va).localeCompare(String(vb))) * dir;
    });
  }, [rows, query, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE));
  const current = Math.min(page, pages - 1);
  const shown = filtered.slice(current * PAGE, current * PAGE + PAGE);
  const toggle = (id: string) =>
    setOpenIds((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  const clickSort = (key: SortKey) => {
    setPage(0);
    setSort((s) => (s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: key === "at" || key === "revenueCents" ? "desc" : "asc" }));
  };

  const exportCsv = () => {
    const head = ["Business", dateHeader, "Note", "Source (first touch)", "Source detail", "Last touch", "Plan status", "Revenue to date"];
    const lines = filtered.map((r) =>
      [r.name, consoleDateTime(r.at), r.detail ?? "", r.source, r.sourceDetail ?? "", r.lastSource ?? "", subscriptionLabel(r.status ?? "none").label, (r.revenueCents / 100).toFixed(2)]
        .map((c) => (/[",\n]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c))
        .join(",")
    );
    const blob = new Blob([[head.join(","), ...lines].join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${exportName}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const th = (k: SortKey, children: string, right?: boolean) => {
    const active = sort.key === k;
    const Icon = active ? (sort.dir === "asc" ? ArrowUp : ArrowDown) : ArrowUpDown;
    return (
      <th key={k} scope="col" aria-sort={active ? (sort.dir === "asc" ? "ascending" : "descending") : undefined} className={cn("whitespace-nowrap px-3 py-2.5", right ? "text-right" : "text-left")}>
        <button type="button" onClick={() => clickSort(k)} className={cn("inline-flex items-center gap-1 uppercase hover:text-heading", active && "text-heading")}>
          {children}
          <Icon className={cn("h-3 w-3", !active && "opacity-40")} aria-hidden />
        </button>
      </th>
    );
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <label className="relative min-w-[12rem] flex-1 sm:max-w-xs">
          <span className="sr-only">Search businesses</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(0);
            }}
            placeholder="Search businesses or sources"
            className="h-10 w-full rounded-lg border border-border bg-card pl-9 pr-3 text-sm text-heading placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent/40"
          />
        </label>
        <button
          type="button"
          onClick={exportCsv}
          className="ml-auto inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-sm font-medium text-heading hover:bg-subtle"
        >
          <Download className="h-4 w-4" aria-hidden />
          Export CSV
        </button>
      </div>
      <p className="text-xs text-muted" aria-live="polite">
        {filtered.length === rows.length ? `${rows.length.toLocaleString("en-US")} businesses` : `${filtered.length} of ${rows.length} businesses`}
      </p>

      {/* Desktop / tablet */}
      <div className="hidden max-h-[75vh] overflow-auto rounded-xl border border-border bg-card sm:block">
        <table className="w-full table-fixed text-left text-sm">
          <colgroup>
            <col className="w-[30%]" />
            <col className="w-[20%]" />
            <col className="w-[24%]" />
            <col className="w-[12%]" />
            <col className="w-[14%]" />
          </colgroup>
          <thead className="sticky top-0 z-10 bg-subtle text-xs font-semibold uppercase tracking-wide text-muted">
            <tr>
              {th("name", "Business")}
              {th("at", dateHeader)}
              {th("source", "Source")}
              {th("status", "Plan")}
              {th("revenueCents", "Revenue to date", true)}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {shown.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-3 py-10 text-center text-sm text-muted">
                  No businesses match these filters.
                </td>
              </tr>
            ) : (
              shown.map((r) => {
                const open = openIds.has(r.id);
                const st = subscriptionLabel(r.status ?? "none");
                return (
                  <Fragment key={r.id}>
                    <tr className={cn("align-top", open && "bg-subtle/50")}>
                      <td className="px-3 py-2.5">
                        <div className="flex min-w-0 items-start gap-1.5">
                          <button
                            type="button"
                            onClick={() => toggle(r.id)}
                            aria-expanded={open}
                            aria-label={`${open ? "Hide" : "Show"} the journey for ${r.name}`}
                            className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-muted hover:bg-subtle hover:text-heading"
                          >
                            <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} aria-hidden />
                          </button>
                          <span className="min-w-0">
                            <Link href={`/platform/businesses/${r.id}`} className="block truncate font-medium text-heading hover:text-accent hover:underline">
                              {r.name}
                            </Link>
                            <span className="block truncate text-xs text-muted">
                              {r.slug}
                              {r.internal ? " · Internal" : ""}
                            </span>
                          </span>
                        </div>
                      </td>
                      <td className="px-3 py-2.5">
                        <span className="block">{consoleDateTime(r.at)}</span>
                        {r.detail ? <span className="block truncate text-xs text-muted">{r.detail}</span> : null}
                      </td>
                      <td className="px-3 py-2.5">
                        <span className="block truncate text-heading">{r.source}</span>
                        <span className="block truncate text-xs text-muted">
                          {[r.sourceDetail, r.lastSource ? `then ${r.lastSource}` : null].filter(Boolean).join(" · ") || " "}
                        </span>
                      </td>
                      <td className="px-3 py-2.5">
                        <ConsoleBadge tone={st.tone}>{st.label}</ConsoleBadge>
                      </td>
                      <td className="px-3 py-2.5 text-right tabular-nums">{money(r.revenueCents)}</td>
                    </tr>
                    {open ? (
                      <tr className="bg-subtle/50">
                        <td colSpan={5} className="px-3 pb-4 pt-1">
                          <Journey steps={r.journey} />
                        </td>
                      </tr>
                    ) : null}
                  </Fragment>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Phone */}
      <ul className="space-y-2 sm:hidden">
        {shown.length === 0 ? <li className="rounded-xl border border-border bg-card px-4 py-8 text-center text-sm text-muted">No businesses match these filters.</li> : null}
        {shown.map((r) => {
          const open = openIds.has(r.id);
          const st = subscriptionLabel(r.status ?? "none");
          return (
            <li key={r.id} className="rounded-xl border border-border bg-card p-3">
              <div className="flex items-start justify-between gap-2">
                <Link href={`/platform/businesses/${r.id}`} className="min-w-0 truncate font-medium text-heading hover:underline">
                  {r.name}
                </Link>
                <ConsoleBadge tone={st.tone}>{st.label}</ConsoleBadge>
              </div>
              <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs">
                <div className="min-w-0">
                  <dt className="text-muted">{dateHeader}</dt>
                  <dd className="truncate text-heading">{consoleDateTime(r.at)}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-muted">Source</dt>
                  <dd className="truncate text-heading">{r.source}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-muted">Revenue to date</dt>
                  <dd className="tabular-nums text-heading">{money(r.revenueCents)}</dd>
                </div>
                {r.detail ? (
                  <div className="min-w-0">
                    <dt className="text-muted">Note</dt>
                    <dd className="truncate text-heading">{r.detail}</dd>
                  </div>
                ) : null}
              </dl>
              <button type="button" onClick={() => toggle(r.id)} aria-expanded={open} className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-indigo-600">
                {open ? "Hide journey" : "Show journey"}
                <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} aria-hidden />
              </button>
              {open ? (
                <div className="mt-2">
                  <Journey steps={r.journey} />
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>

      {pages > 1 ? (
        <nav className="flex items-center justify-between gap-2 text-sm" aria-label="Pages">
          <span className="text-muted">
            Page {current + 1} of {pages}
          </span>
          <div className="flex gap-1">
            <button type="button" disabled={current === 0} onClick={() => setPage(current - 1)} className="inline-flex h-9 items-center gap-1 rounded-lg border border-border bg-card px-3 disabled:opacity-40">
              <ChevronLeft className="h-4 w-4" aria-hidden /> Previous
            </button>
            <button type="button" disabled={current >= pages - 1} onClick={() => setPage(current + 1)} className="inline-flex h-9 items-center gap-1 rounded-lg border border-border bg-card px-3 disabled:opacity-40">
              Next <ChevronRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </nav>
      ) : null}
    </div>
  );
}

function Journey({ steps }: { steps: JourneyStep[] }) {
  return (
    <ol className="relative ml-3 space-y-2 border-l border-border pl-4 text-sm">
      {steps.map((s, i) => (
        <li key={`${s.label}-${i}`} className="relative">
          <span
            className={cn("absolute -left-[1.4rem] top-1.5 h-2.5 w-2.5 rounded-full ring-2 ring-card", s.done ? "bg-indigo-600" : "bg-slate-300")}
            aria-hidden
          />
          <p className={cn("font-medium", s.done ? "text-heading" : "text-muted")}>
            {s.label}
            {s.at ? <span className="ml-2 font-normal text-muted">{consoleDateTime(s.at)}</span> : null}
          </p>
          {s.detail ? <p className="break-words text-xs text-muted">{s.detail}</p> : null}
        </li>
      ))}
    </ol>
  );
}

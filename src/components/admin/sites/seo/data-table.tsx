"use client";

import { useMemo, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { change, fmtInt, fmtPct, fmtPos, type Metrics } from "@/lib/google-seo/metrics";
import { cn } from "@/lib/utils";

export type Column<T> = {
  key: string;
  label: ReactNode;
  /** Sort value (omit → not sortable). */
  sort?: (row: T) => number | string | null;
  render: (row: T) => ReactNode;
  align?: "left" | "right";
  className?: string;
  /** Hidden below this breakpoint. */
  hideBelow?: "sm" | "md" | "lg";
};

const HIDE: Record<NonNullable<Column<unknown>["hideBelow"]>, string> = { sm: "hidden sm:table-cell", md: "hidden md:table-cell", lg: "hidden lg:table-cell" };

export function DataTable<T>({
  rows,
  columns,
  rowKey,
  searchText,
  searchPlaceholder = "Search",
  initialSort,
  pageSize = 25,
  empty,
  toolbar,
  onRowClick,
}: {
  rows: T[];
  columns: Column<T>[];
  rowKey: (row: T) => string;
  searchText?: (row: T) => string;
  searchPlaceholder?: string;
  initialSort?: { key: string; dir: "asc" | "desc" };
  pageSize?: number;
  empty: ReactNode;
  toolbar?: ReactNode;
  onRowClick?: (row: T) => void;
}) {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState(initialSort ?? null);
  const [page, setPage] = useState(0);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let out = needle && searchText ? rows.filter((r) => searchText(r).toLowerCase().includes(needle)) : rows;
    if (sort) {
      const col = columns.find((c) => c.key === sort.key);
      if (col?.sort) {
        const dir = sort.dir === "asc" ? 1 : -1;
        out = [...out].sort((a, b) => {
          const va = col.sort!(a);
          const vb = col.sort!(b);
          if (va == null && vb == null) return 0;
          if (va == null) return 1;
          if (vb == null) return -1;
          return (va < vb ? -1 : va > vb ? 1 : 0) * dir;
        });
      }
    }
    return out;
  }, [rows, q, sort, columns, searchText]);

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, pages - 1);
  const visible = filtered.slice(safePage * pageSize, safePage * pageSize + pageSize);

  return (
    <div className="min-w-0">
      {searchText || toolbar ? (
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {searchText ? (
            <label className="relative min-w-0 flex-1 sm:max-w-xs">
              <span className="sr-only">{searchPlaceholder}</span>
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
              <input
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setPage(0);
                }}
                placeholder={searchPlaceholder}
                className="h-9 w-full rounded-lg border border-border bg-card pl-8 pr-3 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent/30"
              />
            </label>
          ) : null}
          {toolbar}
        </div>
      ) : null}
      {filtered.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border px-4 py-8 text-center text-sm text-muted">{q ? "Nothing matches your search." : empty}</div>
      ) : (
        <div className="-mx-4 overflow-x-auto sm:mx-0">
          <table className="w-full min-w-[520px] border-separate border-spacing-0 text-sm">
            <thead>
              <tr>
                {columns.map((c) => {
                  const active = sort?.key === c.key;
                  return (
                    <th
                      key={c.key}
                      scope="col"
                      aria-sort={active ? (sort!.dir === "asc" ? "ascending" : "descending") : undefined}
                      className={cn("border-b border-border bg-subtle/60 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-muted first:rounded-tl-lg first:pl-4 last:rounded-tr-lg last:pr-4", c.align === "right" ? "text-right" : "text-left", c.hideBelow && HIDE[c.hideBelow])}
                    >
                      {c.sort ? (
                        <button
                          type="button"
                          className={cn("inline-flex items-center gap-1 hover:text-heading", active && "text-heading")}
                          onClick={() => setSort(active ? { key: c.key, dir: sort!.dir === "asc" ? "desc" : "asc" } : { key: c.key, dir: c.align === "right" ? "desc" : "asc" })}
                        >
                          {c.label}
                          {active ? sort!.dir === "asc" ? <ArrowUp className="h-3 w-3" aria-hidden /> : <ArrowDown className="h-3 w-3" aria-hidden /> : null}
                        </button>
                      ) : (
                        c.label
                      )}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {visible.map((r) => (
                <tr key={rowKey(r)} className={cn("group", onRowClick && "cursor-pointer hover:bg-subtle/50")} onClick={onRowClick ? () => onRowClick(r) : undefined}>
                  {columns.map((c) => (
                    <td key={c.key} className={cn("border-b border-border px-3 py-2.5 align-middle first:pl-4 last:pr-4", c.align === "right" ? "text-right tabular-nums" : "text-left", c.hideBelow && HIDE[c.hideBelow], c.className)}>
                      {c.render(r)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {pages > 1 ? (
        <div className="mt-3 flex items-center justify-between text-xs text-muted">
          <span>
            {safePage * pageSize + 1}–{Math.min(filtered.length, (safePage + 1) * pageSize)} of {filtered.length.toLocaleString()}
          </span>
          <div className="flex gap-1">
            <button type="button" aria-label="Previous page" disabled={safePage === 0} onClick={() => setPage(safePage - 1)} className="rounded-md border border-border p-1.5 hover:bg-subtle disabled:opacity-40">
              <ChevronLeft className="h-4 w-4" aria-hidden />
            </button>
            <button type="button" aria-label="Next page" disabled={safePage >= pages - 1} onClick={() => setPage(safePage + 1)} className="rounded-md border border-border p-1.5 hover:bg-subtle disabled:opacity-40">
              <ChevronRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/** Compact change indicator; "flat"/"none" stay neutral (no red/green on noise). */
export function ChangeBadge({ metric, cur, prev, className }: { metric: keyof Metrics; cur: Metrics | null; prev: Metrics | null; className?: string }) {
  const c = change(metric, cur, prev);
  if (c.direction === "none" || c.abs == null) return <span className={cn("text-[11px] text-muted", className)}>—</span>;
  const sign = c.abs > 0 ? "+" : c.abs < 0 ? "−" : "";
  const absVal = Math.abs(c.abs);
  const text =
    metric === "ctr" ? `${sign}${(absVal * 100).toFixed(1)} pts` : metric === "position" ? `${sign}${absVal.toFixed(1)}` : c.pct != null ? `${sign}${Math.abs(c.pct * 100).toFixed(0)}%` : `${sign}${fmtInt(absVal)}`;
  const color = c.direction === "better" ? "text-emerald-600 surface-dark:text-emerald-400" : c.direction === "worse" ? "text-red-600 surface-dark:text-red-400" : "text-muted";
  return <span className={cn("text-[11px] font-medium tabular-nums", color, className)}>{text}</span>;
}

export function metricColumns<T>(get: (r: T) => Metrics | null, getPrev?: (r: T) => Metrics | null): Column<T>[] {
  const withChange = (m: keyof Metrics, fmt: (n: number | null) => string) =>
    function MetricCell(r: T) {
    const cur = get(r);
    return (
      <div className="flex flex-col items-end leading-tight">
        <span className="font-medium text-heading">{fmt(cur ? (cur[m] as number | null) : null)}</span>
        {getPrev ? <ChangeBadge metric={m} cur={cur} prev={getPrev(r)} /> : null}
      </div>
    );
  };
  return [
    { key: "clicks", label: "Clicks", align: "right", sort: (r) => get(r)?.clicks ?? null, render: withChange("clicks", fmtInt) },
    { key: "impressions", label: "Impressions", align: "right", sort: (r) => get(r)?.impressions ?? null, render: withChange("impressions", fmtInt) },
    { key: "ctr", label: "Click rate", align: "right", hideBelow: "lg", sort: (r) => get(r)?.ctr ?? null, render: withChange("ctr", (n) => fmtPct(n)) },
    { key: "position", label: "Avg. position", align: "right", hideBelow: "lg", sort: (r) => get(r)?.position ?? null, render: withChange("position", fmtPos) },
  ];
}

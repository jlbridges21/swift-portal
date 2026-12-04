"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, Columns3, Download, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ConsoleTone } from "@/lib/platform-labels";
import { consoleDate, consoleDateTime } from "@/lib/platform-time";
import { ConsoleBadge } from "@/components/platform/console/status-badge";
import { bytes, money } from "@/lib/platform-format";

export { bytes, money };

/**
 * The console's one table. Columns are plain data, so server pages can pass them directly;
 * client components may add a `render` function for anything special.
 *
 * Cell values by column type:
 *   text / number      string | number | null
 *   money              cents (number) — shown as $1,234.00
 *   bytes              bytes (number) — shown as 1.2 GB
 *   date / datetime    ISO string — shown in the console time zone
 *   badge              { label, tone } — a status pill (sort/search/CSV use the label)
 *   link               { label, href, sub? } — first column usually; sub = muted second line
 *   list               string[] — joined with commas
 *
 * A row may carry `_href` (whole row clickable) and `_id` (stable key; defaults to index).
 */

export type CellBadge = { label: string; tone?: ConsoleTone; title?: string };
export type CellLink = { label: string; href: string; sub?: string | null };
export type CellValue = string | number | null | undefined | CellBadge | CellLink | string[] | boolean;
export type TableRow = Record<string, CellValue> & { _href?: string; _id?: string };

export type ColumnType = "text" | "number" | "money" | "bytes" | "date" | "datetime" | "badge" | "link" | "list";

export type TableColumn = {
  key: string;
  header: string;
  type?: ColumnType;
  align?: "left" | "right" | "center";
  /** Hidden until switched on in the column picker. */
  defaultHidden?: boolean;
  /** Defaults to true. */
  sortable?: boolean;
  /** Short help shown as a tooltip on the header. */
  hint?: string;
  /** Tailwind width/min-width classes, e.g. "min-w-[12rem]". */
  className?: string;
  /** Client components only. */
  render?: (row: TableRow) => ReactNode;
};

export type TableFilter = {
  id: string;
  label: string;
  /** Row matches when row[field] (or its badge/link label) equals one of `values`. */
  field: string;
  values: (string | number | boolean)[];
};

type SortState = { key: string; dir: "asc" | "desc" } | null;

export function DataTable({
  id,
  columns,
  rows,
  searchPlaceholder = "Search",
  searchable = true,
  filters,
  defaultFilter,
  defaultSort,
  pageSize = 50,
  exportName,
  emptyText = "Nothing to show.",
  caption,
  toolbar,
  dense = false,
}: {
  /** Stable id: remembers hidden columns per table in this browser. */
  id: string;
  columns: TableColumn[];
  rows: TableRow[];
  searchPlaceholder?: string;
  searchable?: boolean;
  filters?: TableFilter[];
  defaultFilter?: string;
  defaultSort?: SortState;
  pageSize?: number;
  /** File name for "Export CSV" (no extension). Omit to hide the button. */
  exportName?: string;
  emptyText?: string;
  caption?: string;
  /** Extra controls on the right of the toolbar. */
  toolbar?: ReactNode;
  dense?: boolean;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<string>(defaultFilter ?? "all");
  const [sort, setSort] = useState<SortState>(defaultSort ?? null);
  const [page, setPage] = useState(0);
  const [hidden, setHidden] = useState<Set<string>>(() => new Set(columns.filter((c) => c.defaultHidden).map((c) => c.key)));
  const [pickerOpen, setPickerOpen] = useState(false);

  // Remember hidden columns per table (per browser). Read after mount to keep server/client HTML equal.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(`console-table:${id}:hidden`);
      if (saved) setHidden(new Set(JSON.parse(saved) as string[]));
    } catch {
      /* storage blocked */
    }
  }, [id]);
  const toggleColumn = (key: string) => {
    setHidden((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      try {
        window.localStorage.setItem(`console-table:${id}:hidden`, JSON.stringify([...next]));
      } catch {
        /* storage blocked */
      }
      return next;
    });
  };

  const visible = columns.filter((c) => !hidden.has(c.key));

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const f = filters?.find((x) => x.id === filter);
    return rows.filter((r) => {
      if (f && !f.values.some((v) => plain(r[f.field]) === String(v) || r[f.field] === v)) return false;
      if (!q) return true;
      return columns.some((c) => plain(r[c.key]).toLowerCase().includes(q) || (isLink(r[c.key]) && (r[c.key] as CellLink).sub?.toLowerCase().includes(q)));
    });
  }, [rows, query, filter, filters, columns]);

  const sorted = useMemo(() => {
    if (!sort) return filtered;
    const col = columns.find((c) => c.key === sort.key);
    if (!col) return filtered;
    const dir = sort.dir === "asc" ? 1 : -1;
    return [...filtered].sort((a, b) => compare(sortValue(a[col.key], col.type), sortValue(b[col.key], col.type)) * dir);
  }, [filtered, sort, columns]);

  useEffect(() => setPage(0), [query, filter, sort]);
  const pages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const pageRows = sorted.slice(page * pageSize, page * pageSize + pageSize);

  const clickSort = (c: TableColumn) => {
    if (c.sortable === false) return;
    setSort((s) => (s?.key !== c.key ? { key: c.key, dir: isNumeric(c.type) ? "desc" : "asc" } : s.dir === "asc" ? { key: c.key, dir: "desc" } : { key: c.key, dir: "asc" }));
  };

  const exportCsv = () => {
    const header = visible.map((c) => csvCell(c.header)).join(",");
    const lines = sorted.map((r) => visible.map((c) => csvCell(csvValue(r[c.key], c.type))).join(","));
    const blob = new Blob([[header, ...lines].join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${exportName ?? id}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filterCount = (f: TableFilter) => rows.filter((r) => f.values.some((v) => plain(r[f.field]) === String(v) || r[f.field] === v)).length;
  const firstKey = visible[0]?.key;

  return (
    <div className="space-y-3">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2">
        {searchable ? (
          <label className="relative min-w-[12rem] flex-1 sm:max-w-xs">
            <span className="sr-only">{searchPlaceholder}</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="h-10 w-full rounded-lg border border-border bg-card pl-9 pr-3 text-sm text-heading placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent/40"
            />
          </label>
        ) : null}
        <div className="ml-auto flex flex-wrap items-center gap-2">
          {toolbar}
          <div className="relative">
            <button
              type="button"
              onClick={() => setPickerOpen((o) => !o)}
              aria-expanded={pickerOpen}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-sm font-medium text-heading hover:bg-subtle"
            >
              <Columns3 className="h-4 w-4" aria-hidden />
              Columns
            </button>
            {pickerOpen ? (
              <div className="absolute right-0 z-20 mt-1 w-56 rounded-lg border border-border bg-card p-2 shadow-lg" onMouseLeave={() => setPickerOpen(false)}>
                {columns.map((c) => (
                  <label key={c.key} className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-subtle">
                    <input type="checkbox" checked={!hidden.has(c.key)} onChange={() => toggleColumn(c.key)} disabled={c.key === firstKey && visible.length === 1} />
                    {c.header}
                  </label>
                ))}
              </div>
            ) : null}
          </div>
          {exportName ? (
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-sm font-medium text-heading hover:bg-subtle"
            >
              <Download className="h-4 w-4" aria-hidden />
              Export CSV
            </button>
          ) : null}
        </div>
      </div>

      {filters?.length ? (
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter">
          <FilterChip active={filter === "all"} onClick={() => setFilter("all")} label="All" count={rows.length} />
          {filters.map((f) => (
            <FilterChip key={f.id} active={filter === f.id} onClick={() => setFilter(f.id)} label={f.label} count={filterCount(f)} />
          ))}
        </div>
      ) : null}

      <p className="text-xs text-muted" aria-live="polite">
        {sorted.length === rows.length ? `${rows.length.toLocaleString("en-US")} rows` : `${sorted.length.toLocaleString("en-US")} of ${rows.length.toLocaleString("en-US")} rows`}
      </p>

      {/* Desktop / tablet table */}
      <div className="hidden max-h-[75vh] overflow-auto rounded-xl border border-border bg-card sm:block">
        <table className="w-full text-left text-sm">
          {caption ? <caption className="sr-only">{caption}</caption> : null}
          <thead className="sticky top-0 z-10 bg-subtle text-xs font-semibold uppercase tracking-wide text-muted">
            <tr>
              {visible.map((c) => {
                const active = sort?.key === c.key;
                const Icon = active ? (sort!.dir === "asc" ? ArrowUp : ArrowDown) : ArrowUpDown;
                return (
                  <th
                    key={c.key}
                    scope="col"
                    aria-sort={active ? (sort!.dir === "asc" ? "ascending" : "descending") : undefined}
                    title={c.hint}
                    className={cn("whitespace-nowrap px-3 py-2.5", alignClass(c), c.className)}
                  >
                    {c.sortable === false ? (
                      c.header
                    ) : (
                      <button type="button" onClick={() => clickSort(c)} className={cn("inline-flex items-center gap-1 uppercase hover:text-heading", active && "text-heading")}>
                        {c.header}
                        <Icon className={cn("h-3 w-3", !active && "opacity-40")} aria-hidden />
                      </button>
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {pageRows.length === 0 ? (
              <tr>
                <td colSpan={visible.length} className="px-3 py-10 text-center text-sm text-muted">
                  {emptyText}
                </td>
              </tr>
            ) : (
              pageRows.map((r, i) => (
                <tr
                  key={r._id ?? `${page}-${i}`}
                  onClick={r._href ? (e) => rowClick(e, r._href!, router) : undefined}
                  className={cn("align-middle", r._href && "cursor-pointer hover:bg-subtle/70")}
                >
                  {visible.map((c) => (
                    <td key={c.key} className={cn("px-3", dense ? "py-1.5" : "py-2.5", alignClass(c), c.className)}>
                      {c.render ? c.render(r) : <Cell value={r[c.key]} type={c.type} />}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Phone: one card per row */}
      <ul className="space-y-2 sm:hidden">
        {pageRows.length === 0 ? <li className="rounded-xl border border-border bg-card px-4 py-8 text-center text-sm text-muted">{emptyText}</li> : null}
        {pageRows.map((r, i) => {
          const [head, ...rest] = visible;
          const body = (
            <>
              <div className="font-medium text-heading">{head ? (head.render ? head.render(r) : <Cell value={r[head.key]} type={head.type} />) : null}</div>
              <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs">
                {rest.map((c) => (
                  <div key={c.key} className="min-w-0">
                    <dt className="text-muted">{c.header}</dt>
                    <dd className="truncate text-heading">{c.render ? c.render(r) : <Cell value={r[c.key]} type={c.type} />}</dd>
                  </div>
                ))}
              </dl>
            </>
          );
          return (
            <li key={r._id ?? `${page}-${i}`} className="rounded-xl border border-border bg-card p-3">
              {r._href ? (
                <div role="link" tabIndex={0} onClick={(e) => rowClick(e, r._href!, router)} onKeyDown={(e) => e.key === "Enter" && router.push(r._href!)} className="cursor-pointer">
                  {body}
                </div>
              ) : (
                body
              )}
            </li>
          );
        })}
      </ul>

      {pages > 1 ? (
        <nav className="flex items-center justify-between gap-2 text-sm" aria-label="Pages">
          <span className="text-muted">
            Page {page + 1} of {pages}
          </span>
          <div className="flex gap-1">
            <button type="button" disabled={page === 0} onClick={() => setPage((p) => p - 1)} className="inline-flex h-9 items-center gap-1 rounded-lg border border-border bg-card px-3 disabled:opacity-40">
              <ChevronLeft className="h-4 w-4" aria-hidden /> Previous
            </button>
            <button type="button" disabled={page >= pages - 1} onClick={() => setPage((p) => p + 1)} className="inline-flex h-9 items-center gap-1 rounded-lg border border-border bg-card px-3 disabled:opacity-40">
              Next <ChevronRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </nav>
      ) : null}
    </div>
  );
}

function FilterChip({ active, onClick, label, count }: { active: boolean; onClick: () => void; label: string; count: number }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors",
        active ? "border-accent bg-accent-subtle text-accent" : "border-border bg-card text-muted hover:text-heading"
      )}
    >
      {label}
      <span className={cn("tabular-nums", active ? "text-accent" : "text-muted")}>{count}</span>
    </button>
  );
}

export function Cell({ value, type }: { value: CellValue; type?: ColumnType }) {
  if (value == null || value === "") return <span className="text-muted">—</span>;
  if (isBadge(value)) return <ConsoleBadge tone={value.tone} title={value.title}>{value.label}</ConsoleBadge>;
  if (isLink(value)) {
    return (
      <span className="min-w-0">
        <Link href={value.href} onClick={(e) => e.stopPropagation()} className="font-medium text-heading hover:text-accent hover:underline">
          {value.label}
        </Link>
        {value.sub ? <span className="block truncate text-xs text-muted">{value.sub}</span> : null}
      </span>
    );
  }
  if (Array.isArray(value)) return <>{value.join(", ")}</>;
  if (typeof value === "boolean") return <>{value ? "Yes" : "No"}</>;
  switch (type) {
    case "money":
      return <span className="tabular-nums">{money(Number(value))}</span>;
    case "bytes":
      return <span className="tabular-nums">{bytes(Number(value))}</span>;
    case "number":
      return <span className="tabular-nums">{Number(value).toLocaleString("en-US")}</span>;
    case "date":
      return <span className="whitespace-nowrap">{consoleDate(String(value))}</span>;
    case "datetime":
      return <span className="whitespace-nowrap">{consoleDateTime(String(value))}</span>;
    default:
      return <>{String(value)}</>;
  }
}



function isBadge(v: CellValue): v is CellBadge {
  return typeof v === "object" && v !== null && !Array.isArray(v) && "label" in v && !("href" in v);
}
function isLink(v: CellValue): v is CellLink {
  return typeof v === "object" && v !== null && !Array.isArray(v) && "href" in v;
}
function plain(v: CellValue): string {
  if (v == null) return "";
  if (isBadge(v) || isLink(v)) return v.label;
  if (Array.isArray(v)) return v.join(", ");
  return String(v);
}
const isNumeric = (t?: ColumnType) => t === "number" || t === "money" || t === "bytes" || t === "date" || t === "datetime";
function sortValue(v: CellValue, t?: ColumnType): number | string {
  if (v == null || v === "") return t && isNumeric(t) ? Number.NEGATIVE_INFINITY : "";
  if (t === "date" || t === "datetime") return new Date(String(v)).getTime() || 0;
  if (typeof v === "number") return v;
  return plain(v).toLowerCase();
}
function compare(a: number | string, b: number | string): number {
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), "en-US", { numeric: true });
}
function csvValue(v: CellValue, t?: ColumnType): string {
  if (v == null) return "";
  if (t === "money" && typeof v === "number") return (v / 100).toFixed(2);
  return plain(v);
}
function csvCell(s: string): string {
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
function alignClass(c: TableColumn): string {
  const a = c.align ?? (isNumeric(c.type) && c.type !== "date" && c.type !== "datetime" ? "right" : "left");
  return a === "right" ? "text-right" : a === "center" ? "text-center" : "text-left";
}
function rowClick(e: React.MouseEvent, href: string, router: ReturnType<typeof useRouter>) {
  const target = e.target as HTMLElement;
  if (target.closest("a,button,input,select,textarea,label")) return;
  if (e.metaKey || e.ctrlKey) window.open(href, "_blank");
  else router.push(href);
}

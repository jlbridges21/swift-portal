"use client";

import { useMemo, type ReactNode } from "react";
import { DataTable, type TableColumn, type TableFilter, type TableRow } from "@/components/platform/console/data-table";
import { consoleDateTime, consoleRelative } from "@/lib/platform-time";
import { auditActionLabel, auditMetaSummary, VIEWED_AS_ACTION } from "@/components/platform/businesses/audit-actions";

export type AuditTableRow = {
  id: string;
  created_at: string;
  action: string;
  actor_email: string | null;
  target_business_id: string | null;
  businessName: string | null;
  metadata: Record<string, unknown> | null;
};

/** Audit events as a console table: when (full + relative), what, business, who, and details. */
export function AuditTable({
  id,
  rows,
  now,
  showBusiness = true,
  searchable = false,
  pageSize = 50,
  exportName,
  filters,
  defaultFilter,
  toolbar,
  emptyText = "No events match.",
}: {
  id: string;
  rows: AuditTableRow[];
  now: number;
  showBusiness?: boolean;
  searchable?: boolean;
  pageSize?: number;
  exportName?: string;
  filters?: TableFilter[];
  defaultFilter?: string;
  toolbar?: ReactNode;
  emptyText?: string;
}) {
  const metaById = useMemo(() => new Map(rows.map((r) => [r.id, r.metadata])), [rows]);

  const tableRows: TableRow[] = useMemo(
    () =>
      rows.map((r) => ({
        _id: r.id,
        _kind: r.action === VIEWED_AS_ACTION ? "view" : "change",
        when: r.created_at,
        action: auditActionLabel(r.action),
        business: r.target_business_id
          ? r.businessName
            ? { label: r.businessName, href: `/platform/businesses/${r.target_business_id}` }
            : "Deleted business"
          : null,
        by: r.actor_email,
        details: auditMetaSummary(r.metadata) || null,
      })),
    [rows]
  );

  const columns: TableColumn[] = useMemo(() => {
    const cols: TableColumn[] = [
      {
        key: "when",
        header: "When",
        type: "datetime",
        render: (r) => (
          <span className="block whitespace-nowrap">
            {consoleDateTime(String(r.when))}
            <span className="block text-xs text-muted">{consoleRelative(String(r.when), now)}</span>
          </span>
        ),
      },
      { key: "action", header: "What happened", className: "min-w-[10rem]" },
    ];
    if (showBusiness) cols.push({ key: "business", header: "Business", type: "link" });
    cols.push({ key: "by", header: "By" });
    cols.push({
      key: "details",
      header: "Details",
      sortable: false,
      className: "min-w-[14rem] max-w-[28rem]",
      render: (r) => {
        const meta = metaById.get(r._id!);
        const hasMeta = meta && typeof meta === "object" && Object.keys(meta).length > 0;
        return (
          <div className="min-w-0 text-sm">
            {r.details ? <p className="break-words text-heading">{String(r.details)}</p> : !hasMeta ? <span className="text-muted">—</span> : null}
            {hasMeta ? (
              <details className="mt-0.5">
                <summary className="cursor-pointer text-xs text-accent hover:underline">Full details</summary>
                <pre className="mt-1 max-h-60 max-w-full overflow-auto whitespace-pre-wrap break-all rounded-md bg-subtle p-2 text-[11px] text-heading">
                  {JSON.stringify(meta, null, 2)}
                </pre>
              </details>
            ) : null}
          </div>
        );
      },
    });
    return cols;
  }, [showBusiness, now, metaById]);

  return (
    <DataTable
      id={id}
      columns={columns}
      rows={tableRows}
      searchable={searchable}
      searchPlaceholder="Search events"
      pageSize={pageSize}
      exportName={exportName}
      filters={filters}
      defaultFilter={defaultFilter}
      defaultSort={{ key: "when", dir: "desc" }}
      toolbar={toolbar}
      emptyText={emptyText}
      caption="Audit events"
      dense
    />
  );
}

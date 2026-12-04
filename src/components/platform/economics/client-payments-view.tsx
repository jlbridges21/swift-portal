"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import {
  DataTable,
  money,
  type TableFilter,
} from "@/components/platform/console/data-table";
import { paymentLabel } from "@/lib/platform-labels";
import { cn } from "@/lib/utils";

export type ClientPaymentItem = {
  id: string;
  businessId: string;
  businessName: string;
  clientId: string | null;
  clientName: string;
  clientEmail: string | null;
  amountCents: number;
  status: string;
  date: string;
  description: string | null;
};

type GroupBy = "none" | "business" | "client";

/**
 * Client payments: a short by-business summary, an optional grouped summary, and one flat table of
 * every payment with status chips and CSV export.
 */
export function ClientPaymentsView({
  lines,
  exportName,
  defaultStatus,
}: {
  lines: ClientPaymentItem[];
  exportName: string;
  defaultStatus?: string;
}) {
  const [groupBy, setGroupBy] = useState<GroupBy>("none");

  const paid = useMemo(() => lines.filter((l) => l.status === "paid"), [lines]);
  const paidTotal = paid.reduce((s, l) => s + l.amountCents, 0);

  const byBusiness = useMemo(() => {
    const m = new Map<
      string,
      {
        id: string;
        name: string;
        paid: number;
        count: number;
        clients: Set<string>;
      }
    >();
    for (const l of paid) {
      const cur = m.get(l.businessId) ?? {
        id: l.businessId,
        name: l.businessName,
        paid: 0,
        count: 0,
        clients: new Set<string>(),
      };
      cur.paid += l.amountCents;
      cur.count += 1;
      cur.clients.add(l.clientId ?? "none");
      m.set(l.businessId, cur);
    }
    return [...m.values()].sort((a, b) => b.paid - a.paid);
  }, [paid]);

  const byClient = useMemo(() => {
    const m = new Map<
      string,
      {
        key: string;
        client: string;
        email: string | null;
        businessId: string;
        business: string;
        paid: number;
        count: number;
      }
    >();
    for (const l of paid) {
      const key = `${l.businessId}:${l.clientId ?? "none"}`;
      const cur = m.get(key) ?? {
        key,
        client: l.clientName,
        email: l.clientEmail,
        businessId: l.businessId,
        business: l.businessName,
        paid: 0,
        count: 0,
      };
      cur.paid += l.amountCents;
      cur.count += 1;
      m.set(key, cur);
    }
    return [...m.values()].sort((a, b) => b.paid - a.paid);
  }, [paid]);

  const subtotal = byBusiness.reduce((s, b) => s + b.paid, 0);
  const mismatch = subtotal !== paidTotal;

  const statuses = useMemo(() => {
    const seen = new Map<string, string>();
    for (const l of lines) {
      const label = paymentLabel(l.status).label;
      if (!seen.has(label)) seen.set(label, l.status);
    }
    return [...seen.keys()];
  }, [lines]);
  const filters: TableFilter[] = statuses.map((label) => ({
    id: label.toLowerCase().replace(/\s+/g, "-"),
    label,
    field: "status",
    values: [label],
  }));
  const defaultFilterId =
    defaultStatus && defaultStatus !== "all"
      ? paymentLabel(defaultStatus).label.toLowerCase().replace(/\s+/g, "-")
      : undefined;

  const top = byBusiness.slice(0, 5);
  const maxTop = Math.max(1, ...top.map((b) => b.paid));

  return (
    <div className="space-y-6">
      {/* Headline + short by-business summary */}
      <section className="grid gap-4 rounded-xl border border-border bg-card p-4 sm:p-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div>
          <p className="text-xs font-medium text-muted">Collected (paid)</p>
          <p className="mt-1 text-3xl font-semibold tabular-nums text-heading">
            {money(paidTotal)}
          </p>
          <p className="mt-1 text-xs text-muted">
            {paid.length.toLocaleString("en-US")} paid{" "}
            {paid.length === 1 ? "payment" : "payments"} ·{" "}
            {byBusiness.length.toLocaleString("en-US")}{" "}
            {byBusiness.length === 1 ? "business" : "businesses"}
          </p>
          {mismatch ? (
            <p
              role="alert"
              className="mt-2 inline-flex items-start gap-1.5 rounded-md bg-amber-50 px-2 py-1 text-xs text-amber-900"
            >
              <AlertTriangle
                className="mt-0.5 h-3.5 w-3.5 shrink-0"
                aria-hidden
              />
              Business subtotals add up to {money(subtotal)}, not{" "}
              {money(paidTotal)}. Some payments may be missing a business.
            </p>
          ) : null}
        </div>
        <div className="min-w-0">
          <p className="mb-2 text-xs font-medium text-muted">Top businesses</p>
          {top.length ? (
            <ul className="space-y-2">
              {top.map((b) => (
                <li key={b.id} className="min-w-0">
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <Link
                      href={`/platform/businesses/${b.id}`}
                      className="truncate font-medium text-heading hover:text-accent hover:underline"
                    >
                      {b.name}
                    </Link>
                    <span className="shrink-0 tabular-nums text-heading">
                      {money(b.paid)}
                    </span>
                  </div>
                  <span
                    className="mt-1 block h-1.5 rounded-full bg-subtle"
                    aria-hidden
                  >
                    <span
                      className="block h-full rounded-full bg-indigo-500"
                      style={{ width: `${(b.paid / maxTop) * 100}%` }}
                    />
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">
              No paid client payments in this period.
            </p>
          )}
          {byBusiness.length > 5 ? (
            <button
              type="button"
              onClick={() => setGroupBy("business")}
              className="mt-2 text-xs font-medium text-accent underline"
            >
              See all {byBusiness.length} businesses
            </button>
          ) : null}
        </div>
      </section>

      {/* Group by */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-muted">Group by</span>
        <div
          role="radiogroup"
          aria-label="Group by"
          className="inline-flex rounded-lg border border-border bg-card p-0.5 text-sm font-medium"
        >
          {(["none", "business", "client"] as GroupBy[]).map((g) => (
            <button
              key={g}
              type="button"
              role="radio"
              aria-checked={groupBy === g}
              onClick={() => setGroupBy(g)}
              className={cn(
                "rounded-md px-3 py-1.5 capitalize",
                groupBy === g
                  ? "bg-heading text-white"
                  : "text-muted hover:text-heading",
              )}
            >
              {g === "none" ? "None" : g}
            </button>
          ))}
        </div>
      </div>

      {groupBy === "business" ? (
        <section className="space-y-2" aria-label="Totals by business">
          <h2 className="text-base font-semibold text-heading">
            Paid, by business
          </h2>
          <DataTable
            id="client-payments-by-business"
            exportName={`${exportName}-by-business`}
            searchPlaceholder="Search businesses"
            defaultSort={{ key: "paid", dir: "desc" }}
            pageSize={25}
            columns={[
              { key: "business", header: "Business", type: "link" },
              { key: "count", header: "Payments", type: "number" },
              { key: "clients", header: "Clients", type: "number" },
              { key: "paid", header: "Paid", type: "money" },
            ]}
            rows={byBusiness.map((b) => ({
              _id: b.id,
              business: { label: b.name, href: `/platform/businesses/${b.id}` },
              count: b.count,
              clients: b.clients.size,
              paid: b.paid,
            }))}
          />
        </section>
      ) : null}

      {groupBy === "client" ? (
        <section className="space-y-2" aria-label="Totals by client">
          <h2 className="text-base font-semibold text-heading">
            Paid, by client
          </h2>
          <DataTable
            id="client-payments-by-client"
            exportName={`${exportName}-by-client`}
            searchPlaceholder="Search clients or businesses"
            defaultSort={{ key: "paid", dir: "desc" }}
            pageSize={25}
            columns={[
              { key: "client", header: "Client" },
              { key: "email", header: "Email", defaultHidden: true },
              { key: "business", header: "Business", type: "link" },
              { key: "count", header: "Payments", type: "number" },
              { key: "paid", header: "Paid", type: "money" },
            ]}
            rows={byClient.map((c) => ({
              _id: c.key,
              client: c.client,
              email: c.email,
              business: {
                label: c.business,
                href: `/platform/businesses/${c.businessId}`,
              },
              count: c.count,
              paid: c.paid,
            }))}
          />
        </section>
      ) : null}

      <section className="space-y-2" aria-label="All payments">
        <h2 className="text-base font-semibold text-heading">All payments</h2>
        <DataTable
          id="client-payments"
          exportName={exportName}
          searchPlaceholder="Search business, client or description"
          emptyText="No client payments in this period."
          defaultSort={{ key: "date", dir: "desc" }}
          defaultFilter={
            filters.some((f) => f.id === defaultFilterId)
              ? defaultFilterId
              : undefined
          }
          filters={filters}
          columns={[
            { key: "date", header: "Date", type: "date" },
            {
              key: "business",
              header: "Business",
              type: "link",
              className: "min-w-[10rem]",
            },
            { key: "client", header: "Client" },
            { key: "email", header: "Client email", defaultHidden: true },
            {
              key: "description",
              header: "Description",
              className: "max-w-[18rem] truncate",
            },
            { key: "amount", header: "Amount", type: "money" },
            { key: "status", header: "Status", type: "badge" },
          ]}
          rows={lines.map((l) => {
            const s = paymentLabel(l.status);
            return {
              _id: l.id,
              date: l.date,
              business: {
                label: l.businessName,
                href: `/platform/businesses/${l.businessId}`,
              },
              client: l.clientName,
              email: l.clientEmail,
              description: l.description,
              amount: l.amountCents,
              status: { label: s.label, tone: s.tone },
            };
          })}
        />
      </section>
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { BusinessEconomicsRow } from "@/lib/platform-economics";
import { formatBytes, formatPct } from "@/lib/economics/assumptions";
import { subscriptionLabel } from "@/lib/platform-labels";
import { Modal } from "@/components/ui/modal";
import {
  DataTable,
  money,
  type TableColumn,
  type TableFilter,
  type TableRow,
} from "@/components/platform/console/data-table";
import { ConsoleBadge } from "@/components/platform/console/status-badge";
import { StorageCell, marginTone } from "@/components/platform/economics/ui";
import { BusinessEconomicsSummary } from "@/components/platform/economics/business-summary";
import { BusinessEconomicsHistoryCharts } from "@/components/platform/economics/business-history";
import { cn } from "@/lib/utils";

const FILTERS: TableFilter[] = [
  { id: "live", label: "Live", field: "isLive", values: [true] },
  { id: "paying", label: "Paying", field: "isPaying", values: [true] },
  {
    id: "near_limit",
    label: "Over 75% of allowance",
    field: "nearLimit",
    values: [true],
  },
  {
    id: "low_margin",
    label: "Margin under 50%",
    field: "lowMargin",
    values: [true],
  },
  {
    id: "heavy_downloads",
    label: "Downloads over 2× stored",
    field: "heavyDownloads",
    values: [true],
  },
  { id: "growing", label: "Growing", field: "growing", values: [true] },
];

/** Business economics table: DataTable with filters, plan picker, CSV, and a detail drawer per row. */
export function BusinessComparison({
  rows,
  windowDays,
  initialFocus,
  initialView,
  hasGrowth,
}: {
  rows: BusinessEconomicsRow[];
  windowDays: number;
  initialFocus?: string | null;
  initialView?: string | null;
  /** Show the 30-day storage change column (only once a 30-day-old snapshot exists). */
  hasGrowth: boolean;
}) {
  const [plan, setPlan] = useState("all");
  const [focus, setFocus] = useState<string | null>(initialFocus ?? null);
  const plans = useMemo(
    () => [...new Map(rows.map((r) => [r.plan, r.planName])).entries()],
    [rows],
  );
  const byId = useMemo(() => new Map(rows.map((r) => [r.id, r])), [rows]);

  const tableRows: TableRow[] = useMemo(
    () =>
      rows
        .filter((r) => plan === "all" || r.plan === plan)
        .map((r) => {
          const s = subscriptionLabel(
            r.isComped ? "comped" : r.subscriptionStatus,
          );
          return {
            _id: r.id,
            business: r.name,
            plan: r.planName,
            status: { label: s.label, tone: s.tone },
            billing:
              r.interval === "annual"
                ? "Annual"
                : r.interval === "monthly"
                  ? "Monthly"
                  : null,
            mrr: Math.round(r.mrr * 100),
            storage: r.storageBytes,
            growth: r.storageGrowthBytes,
            delivered: r.monthlyEgressBytes,
            cost: Math.round((r.cost.total + r.stripeFees) * 100),
            contribution: Math.round(r.contribution * 100),
            margin:
              r.margin == null ? null : Math.round(r.margin * 1000) / 10 + 0,
            isLive: r.status === "active" && !r.deleted,
            isPaying: r.isPaying,
            nearLimit: (r.utilization ?? 0) >= 0.75,
            lowMargin: r.isPaying && (r.margin ?? 1) < 0.5,
            heavyDownloads:
              r.storageBytes > 0 && r.monthlyEgressBytes > r.storageBytes * 2,
            growing: (r.storageGrowthBytes ?? 0) > 0,
          };
        }),
    [rows, plan],
  );

  const columns: TableColumn[] = [
    {
      key: "business",
      header: "Business",
      className: "min-w-[12rem]",
      render: (row) => (
        <button
          type="button"
          className="text-left font-medium text-heading underline-offset-2 hover:text-accent hover:underline"
          onClick={() => setFocus(String(row._id))}
        >
          {String(row.business)}
        </button>
      ),
    },
    { key: "plan", header: "Plan" },
    { key: "status", header: "Status", type: "badge" },
    { key: "billing", header: "Billing", defaultHidden: true },
    {
      key: "mrr",
      header: "MRR",
      type: "money",
      hint: "List price per month (annual ÷ 12)",
    },
    {
      key: "storage",
      header: "Storage",
      type: "bytes",
      render: (row) => {
        const r = byId.get(String(row._id));
        return r ? (
          <StorageCell
            bytes={r.storageBytes}
            allowanceGb={r.allowanceGb}
            utilization={r.utilization}
          />
        ) : null;
      },
    },
    ...(hasGrowth
      ? [
          {
            key: "growth",
            header: "30-day change",
            type: "bytes" as const,
            hint: "Change vs the storage measurement about 30 days ago",
            render: (row: TableRow) => {
              const v = row.growth as number | null;
              return v == null ? (
                <span className="text-muted">—</span>
              ) : (
                <span className="tabular-nums text-muted">{`${v >= 0 ? "+" : "−"}${formatBytes(Math.abs(v))}`}</span>
              );
            },
          },
        ]
      : []),
    {
      key: "delivered",
      header: `Delivered (${windowDays} days)`,
      type: "bytes",
    },
    {
      key: "cost",
      header: "Cost / month",
      type: "money",
      hint: "Own infrastructure + Stripe fees (no share of fixed costs)",
    },
    {
      key: "contribution",
      header: "Contribution",
      type: "money",
      render: (row) => {
        const r = byId.get(String(row._id));
        return (
          <span
            className={cn(
              "tabular-nums",
              r?.mrr ? marginTone(r.margin) : "text-muted",
            )}
          >
            {money(Number(row.contribution))}
          </span>
        );
      },
    },
    {
      key: "margin",
      header: "Margin",
      type: "number",
      hint: "Contribution ÷ MRR",
      render: (row) => {
        const r = byId.get(String(row._id));
        return (
          <span
            className={cn(
              "font-medium tabular-nums",
              marginTone(r?.margin ?? null),
            )}
          >
            {formatPct(r?.margin ?? null, 0)}
          </span>
        );
      },
    },
  ];

  const focused = focus ? (byId.get(focus) ?? null) : null;
  const focusedStatus = focused
    ? subscriptionLabel(
        focused.isComped ? "comped" : focused.subscriptionStatus,
      )
    : null;
  const validView =
    initialView && FILTERS.some((f) => f.id === initialView)
      ? initialView
      : "live";

  return (
    <div className="space-y-3">
      <DataTable
        id="economics-businesses"
        exportName="business-economics"
        searchPlaceholder="Search businesses"
        emptyText="No businesses match."
        filters={FILTERS}
        defaultFilter={validView}
        defaultSort={{ key: "cost", dir: "desc" }}
        columns={columns}
        rows={tableRows}
        toolbar={
          <label className="inline-flex items-center">
            <span className="sr-only">Plan</span>
            <select
              aria-label="Filter by plan"
              className="h-10 rounded-lg border border-border bg-card px-3 text-sm text-heading"
              value={plan}
              onChange={(e) => setPlan(e.target.value)}
            >
              <option value="all">All plans</option>
              {plans.map(([key, name]) => (
                <option key={key} value={key}>
                  {name}
                </option>
              ))}
            </select>
          </label>
        }
      />
      <p className="text-xs text-muted">
        Costs are each business&apos;s own usage at list rates, before the
        platform&apos;s included quotas and fixed fees, so the total is an upper
        bound. Open a business for its breakdown and history.
      </p>

      <Modal
        open={Boolean(focused)}
        onClose={() => setFocus(null)}
        title={focused ? focused.name : ""}
        className="sm:max-w-5xl"
        footer={
          focused ? (
            <div className="flex w-full flex-wrap items-center justify-between gap-2 text-sm">
              <span className="inline-flex items-center gap-2">
                {focusedStatus ? (
                  <ConsoleBadge tone={focusedStatus.tone}>
                    {focusedStatus.label}
                  </ConsoleBadge>
                ) : null}
                <Link
                  href={`/platform/businesses/${focused.id}`}
                  className="text-accent underline"
                >
                  Open business record
                </Link>
              </span>
              <button
                type="button"
                className="text-muted hover:text-heading"
                onClick={() => setFocus(null)}
              >
                Close
              </button>
            </div>
          ) : null
        }
      >
        {focused ? (
          <div className="space-y-6">
            <BusinessEconomicsSummary row={focused} windowDays={windowDays} />
            <BusinessEconomicsHistoryCharts businessId={focused.id} />
          </div>
        ) : null}
      </Modal>
    </div>
  );
}

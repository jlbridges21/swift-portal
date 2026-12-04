"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PlatformBusinessRow } from "@/lib/platform-dashboard";
import {
  BULK_HARD_DELETE_MAX,
  BULK_LIFECYCLE_MAX,
  BULK_ROUTE_MAX_DURATION_SECONDS,
  evaluateBulkEligibility,
  type BulkBusinessAction,
  type BulkBusinessSnapshot,
  type BulkItemResult,
} from "@/lib/platform-business-bulk.shared";
import { businessStatusLabel, plural, sourceLabel, stripeLabel } from "@/lib/platform-labels";
import { consoleDateTime, consoleRelative } from "@/lib/platform-time";
import { cn } from "@/lib/utils";
import { bytes, money, type CellBadge, type TableColumn, type TableFilter, type TableRow } from "@/components/platform/console/data-table";
import { ConsoleBadge } from "@/components/platform/console/status-badge";
import { ConfirmAction } from "@/components/platform/console/confirm-action";
import { SelectableTable } from "@/components/platform/businesses/selectable-table";
import { businessSegment, isInternalBusiness, subscriptionDisplay } from "@/components/platform/businesses/segments";

/** Per-business infrastructure metrics (Platform Economics). Optional — table works without. */
export type BusinessEconomicsCell = {
  storageBytes: number;
  allowanceGb: number | null;
  utilization: number | null;
  monthlyCost: number;
  storageCost: number;
  bandwidthCost: number;
  monthlyEgressBytes: number;
  mrr: number;
};

type ConfirmState = {
  action: BulkBusinessAction;
  eligible: PlatformBusinessRow[];
  excluded: Array<{ row: PlatformBusinessRow; detail: string; reason: string }>;
};

const FILTERS: TableFilter[] = [
  { id: "paying", label: "Paying", field: "_segment", values: ["paying"] },
  { id: "trialing", label: "Trialing", field: "_segment", values: ["trialing"] },
  { id: "trial_expired", label: "Trial expired", field: "_segment", values: ["trial_expired"] },
  { id: "internal", label: "Comped / internal", field: "_segment", values: ["internal"] },
  { id: "inactive", label: "Suspended / deleted", field: "_segment", values: ["inactive"] },
];

const ACTION_TEXT: Record<BulkBusinessAction, { label: string; verb: string; consequences: string[] }> = {
  suspend: {
    label: "Suspend",
    verb: "suspended",
    consequences: [
      "Their admins, staff and clients are signed out and can't sign in.",
      "Nothing is deleted. You can reactivate them any time.",
    ],
  },
  restore: {
    label: "Restore",
    verb: "restored",
    consequences: ["Suspended or deleted businesses become active again.", "Their admins and clients can sign in again."],
  },
  soft_delete: {
    label: "Delete",
    verb: "deleted",
    consequences: [
      "Nobody at these businesses can sign in.",
      "All their data is kept, and you can restore them later.",
    ],
  },
  hard_delete: {
    label: "Permanently delete",
    verb: "permanently deleted",
    consequences: [
      "Removes all their clients, projects, invoices and other records.",
      "Deletes their sign-in accounts and every stored photo and file.",
      "Deletes their Stripe customer.",
      "This can't be undone. Use Delete instead if you might need them again.",
    ],
  },
};

function toSnapshot(row: PlatformBusinessRow): BulkBusinessSnapshot {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    status: row.status,
    deleted_at: row.deleted_at,
    created_at: row.created_at,
    is_protected: row.is_protected,
    hasCommissionHistory: row.hasCommissionHistory,
    clientCount: row.clientCount,
    projectCount: row.projectCount,
    mediaCount: row.mediaCount,
  };
}

function excludedReason(e: { reason: string; detail: string }): string {
  if (e.reason === "protected") return "protected business";
  if (e.reason === "commission_history") return "has partner commission history";
  if (e.reason === "already_soft_deleted") return "already deleted";
  if (e.reason === "already_suspended") return "already suspended";
  if (e.reason === "not_restorable") return "already active";
  return e.detail;
}

function storageLimit(gb: number | null): string {
  if (gb == null) return "no limit";
  return gb >= 1024 ? `of ${gb / 1024} TB` : `of ${gb} GB`;
}

export function PlatformBusinessesTable({
  businesses,
  economics,
  initialFilter = "all",
  initialSort = "activity",
  now,
}: {
  businesses: PlatformBusinessRow[];
  economics?: Record<string, BusinessEconomicsCell> | null;
  initialFilter?: string;
  initialSort?: "activity" | "created";
  /** Server time, so relative times read the same on both sides. */
  now: number;
}) {
  const router = useRouter();
  const [filter, setFilterState] = useState(FILTERS.some((f) => f.id === initialFilter) ? initialFilter : "all");
  const [hideInternal, setHideInternal] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirm, setConfirm] = useState<ConfirmState | null>(null);
  const [busy, setBusy] = useState(false);
  const [report, setReport] = useState<{
    results: BulkItemResult[];
    orphans: string[];
    exclusionSummary: string | null;
    succeeded: number;
    skipped: number;
    failed: number;
    action: BulkBusinessAction;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const setFilter = (id: string) => {
    setFilterState(id);
    try {
      const url = new URL(window.location.href);
      if (id === "all") url.searchParams.delete("filter");
      else url.searchParams.set("filter", id);
      window.history.replaceState(null, "", url.toString());
    } catch {
      /* ignore */
    }
  };

  const byId = useMemo(() => new Map(businesses.map((b) => [b.id, b])), [businesses]);

  const rows: TableRow[] = useMemo(
    () =>
      businesses
        .filter((b) => !(hideInternal && filter !== "internal" && isInternalBusiness(b)))
        .map((b) => {
          const e = economics?.[b.id];
          const status = b.deleted_at ? businessStatusLabel("deleted") : b.status !== "active" ? businessStatusLabel(b.status) : null;
          return {
            _id: b.id,
            _href: `/platform/businesses/${b.id}`,
            _segment: businessSegment(b),
            business: { label: b.name, href: `/platform/businesses/${b.id}`, sub: b.is_protected ? `${b.slug} · protected` : b.slug },
            subscription: subscriptionDisplay(b),
            created: b.created_at,
            activity: b.lastActivityAt,
            revenue: b.lifetimeRevenueCents,
            clients: b.clientCount,
            projects: b.projectCount,
            storage: e ? e.storageBytes : null,
            cost: e ? Math.round(e.monthlyCost * 100) : null,
            stripe: stripeLabel(b.stripeStatus),
            source: sourceLabel(b.created_via),
            status,
            plan: b.plan,
            media: b.mediaCount,
          };
        }),
    [businesses, economics, hideInternal, filter]
  );

  const columns: TableColumn[] = useMemo(
    () => [
      { key: "business", header: "Business", type: "link", className: "min-w-[12rem]" },
      {
        key: "subscription",
        header: "Subscription",
        type: "badge",
        render: (r) => {
          const b = byId.get(r._id!);
          const badge = r.subscription as CellBadge;
          let sub: string | null = null;
          if (b && businessSegment(b) === "trialing" && b.daysLeftInTrial != null) {
            sub = b.daysLeftInTrial <= 1 ? "ends within a day" : `ends in ${b.daysLeftInTrial} days`;
          } else if (b?.isComped) {
            sub = b.comped_until == null ? "no end date" : b.daysLeftInComp != null ? `ends in ${b.daysLeftInComp} days` : null;
          }
          return (
            <span className="inline-flex flex-col items-start gap-0.5">
              <ConsoleBadge tone={badge.tone}>{badge.label}</ConsoleBadge>
              {sub ? <span className="text-xs text-muted">{sub}</span> : null}
            </span>
          );
        },
      },
      { key: "created", header: "Created", type: "date" },
      {
        key: "activity",
        header: "Last activity",
        type: "datetime",
        render: (r) =>
          r.activity ? (
            <span className="whitespace-nowrap" title={consoleDateTime(String(r.activity))}>
              {consoleRelative(String(r.activity), now)}
            </span>
          ) : (
            <span className="text-muted">—</span>
          ),
      },
      { key: "revenue", header: "Revenue", type: "money", hint: "Paid to this business by its clients, all time" },
      { key: "clients", header: "Clients", type: "number" },
      { key: "projects", header: "Projects", type: "number" },
      {
        key: "storage",
        header: "Storage",
        type: "bytes",
        render: (r) => {
          const e = economics?.[r._id!];
          if (!e) return <span className="text-muted">—</span>;
          return (
            <span className="inline-flex flex-col items-end">
              <span className="whitespace-nowrap tabular-nums">{bytes(e.storageBytes)}</span>
              <span className={cn("whitespace-nowrap text-xs", e.utilization != null && e.utilization >= 0.9 ? "text-amber-700" : "text-muted")}>
                {storageLimit(e.allowanceGb)}
              </span>
            </span>
          );
        },
      },
      {
        key: "cost",
        header: "Monthly cost",
        type: "money",
        hint: "Estimated storage and bandwidth cost per month",
        render: (r) =>
          r.cost == null ? (
            <span className="text-muted">—</span>
          ) : (
            <Link href={`/platform/economics/businesses?focus=${r._id}`} className="whitespace-nowrap tabular-nums hover:text-accent hover:underline">
              {money(Number(r.cost))}/mo
            </Link>
          ),
      },
      { key: "stripe", header: "Stripe", type: "badge" },
      { key: "source", header: "Source", type: "badge", defaultHidden: true },
      { key: "status", header: "Status", type: "badge", defaultHidden: true },
      { key: "plan", header: "Plan", defaultHidden: true },
      { key: "media", header: "Media", type: "number", defaultHidden: true },
    ],
    [byId, economics, now]
  );

  const selectedRows = useMemo(() => businesses.filter((b) => selected.has(b.id)), [businesses, selected]);

  function beginAction(action: BulkBusinessAction) {
    setError(null);
    setReport(null);
    const eligible: PlatformBusinessRow[] = [];
    const excluded: ConfirmState["excluded"] = [];
    for (const row of selectedRows) {
      const elig = evaluateBulkEligibility(toSnapshot(row), action);
      if (elig.ok) eligible.push(row);
      else excluded.push({ row, detail: elig.detail, reason: elig.reason });
    }
    const text = ACTION_TEXT[action];
    if (eligible.length === 0) {
      setError(
        excluded.length
          ? `None of the selected businesses can be ${text.verb}: ${excluded.map((e) => `${e.row.name} (${excludedReason(e)})`).join(", ")}.`
          : "Select at least one business."
      );
      return;
    }
    const cap = action === "hard_delete" ? BULK_HARD_DELETE_MAX : BULK_LIFECYCLE_MAX;
    if (eligible.length > cap) {
      setError(`${text.label} works on up to ${cap} businesses at a time. You selected ${eligible.length}. Select fewer and try again.`);
      return;
    }
    setConfirm({ action, eligible, excluded });
  }

  async function runConfirmed() {
    if (!confirm) return;
    const { action, eligible } = confirm;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/platform/businesses/bulk", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action,
          // Include excluded IDs too so the server reports skips explicitly.
          businessIds: [...eligible.map((r) => r.id), ...confirm.excluded.map((e) => e.row.id)],
          confirm: action === "hard_delete" ? "DELETE" : undefined,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        results?: BulkItemResult[];
        orphans?: string[];
        exclusionSummary?: string | null;
        succeeded?: number;
        skipped?: number;
        failed?: number;
        action?: BulkBusinessAction;
      };
      if (!res.ok) throw new Error(data.error || "That didn't work. Try again.");
      setReport({
        results: data.results ?? [],
        orphans: data.orphans ?? [],
        exclusionSummary: data.exclusionSummary ?? null,
        succeeded: data.succeeded ?? 0,
        skipped: data.skipped ?? 0,
        failed: data.failed ?? 0,
        action: data.action ?? action,
      });
      setConfirm(null);
      setSelected(new Set());
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "That didn't work. Try again.");
      setConfirm(null);
    } finally {
      setBusy(false);
    }
  }

  const internalCount = useMemo(() => businesses.filter(isInternalBusiness).length, [businesses]);

  const selectionBar = (
    <div className="sticky top-[var(--platform-sticky-top,0px)] z-20 flex flex-wrap items-center gap-2 rounded-lg border border-border bg-card px-3 py-2.5 shadow-sm">
      <span className="text-sm font-medium text-heading">{plural(selected.size, "business", "businesses")} selected</span>
      <div className="ml-auto flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" disabled={busy} onClick={() => beginAction("suspend")}>
          Suspend
        </Button>
        <Button type="button" variant="outline" size="sm" disabled={busy} onClick={() => beginAction("restore")}>
          Restore
        </Button>
        <Button type="button" variant="outline" size="sm" disabled={busy} onClick={() => beginAction("soft_delete")}>
          Delete
        </Button>
        <Button type="button" variant="outline" size="sm" className="border-red-300 text-red-700" disabled={busy} onClick={() => beginAction("hard_delete")}>
          Permanently delete
        </Button>
        <Button type="button" variant="ghost" size="sm" disabled={busy} onClick={() => setSelected(new Set())}>
          Clear
        </Button>
      </div>
    </div>
  );

  const text = confirm ? ACTION_TEXT[confirm.action] : null;
  const cap = confirm?.action === "hard_delete" ? BULK_HARD_DELETE_MAX : BULK_LIFECYCLE_MAX;

  return (
    <div className="space-y-3">
      {error ? (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
          {error}
        </p>
      ) : null}

      {report ? (
        <div className="space-y-2 rounded-lg border border-border bg-subtle/40 px-4 py-3 text-sm">
          <p className="font-medium text-heading">
            {ACTION_TEXT[report.action].label}: {report.succeeded} done
            {report.skipped ? `, ${report.skipped} skipped` : ""}
            {report.failed ? `, ${report.failed} failed` : ""}
          </p>
          {report.exclusionSummary ? <p className="text-amber-800">{report.exclusionSummary}</p> : null}
          <ul className="max-h-48 space-y-1 overflow-auto text-xs">
            {report.results.map((r) => (
              <li key={r.id}>
                <strong>{r.name}</strong>
                {r.slug ? ` (${r.slug})` : ""}: {r.outcome}
                {r.outcome === "skipped" ? ` (${r.detail})` : ""}
                {r.outcome === "failed" ? ` (${r.error})` : ""}
              </li>
            ))}
          </ul>
          {report.orphans.length > 0 ? (
            <div className="rounded border border-amber-300 bg-amber-50 px-3 py-2 text-amber-950">
              <p className="font-medium">Some files or Stripe records could not be removed</p>
              <ul className="mt-1 list-disc pl-4 text-xs">
                {report.orphans.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>
          ) : null}
          <Button type="button" size="sm" variant="ghost" onClick={() => setReport(null)}>
            Dismiss
          </Button>
        </div>
      ) : null}

      <SelectableTable
        id="platform-businesses"
        columns={columns}
        rows={rows}
        searchPlaceholder="Search name or address"
        filters={FILTERS}
        filter={filter}
        onFilterChange={setFilter}
        defaultSort={initialSort === "created" ? { key: "created", dir: "desc" } : { key: "activity", dir: "desc" }}
        exportName="businesses"
        emptyText="No businesses match."
        caption="Businesses"
        selected={selected}
        onSelectedChange={setSelected}
        selectionBar={selectionBar}
        toolbar={
          <button
            type="button"
            aria-pressed={hideInternal}
            onClick={() => setHideInternal((v) => !v)}
            title="Comped, protected and demo businesses"
            className={cn(
              "inline-flex h-10 items-center gap-1.5 rounded-lg border px-3 text-sm font-medium",
              hideInternal ? "border-accent bg-accent-subtle text-accent" : "border-border bg-card text-heading hover:bg-subtle"
            )}
          >
            <EyeOff className="h-4 w-4" aria-hidden />
            Hide internal/demo
            <span className="tabular-nums text-muted">{internalCount}</span>
          </button>
        }
      />

      <ConfirmAction
        open={confirm != null}
        onClose={() => !busy && setConfirm(null)}
        onConfirm={() => void runConfirmed()}
        busy={busy}
        destructive={confirm?.action === "hard_delete" || confirm?.action === "soft_delete"}
        title={confirm && text ? `${text.label} ${plural(confirm.eligible.length, "business", "businesses")}?` : ""}
        confirmLabel={confirm && text ? `${text.label} ${confirm.eligible.length}` : "Confirm"}
        typeToConfirm={confirm?.action === "hard_delete" ? "DELETE" : undefined}
        consequences={text?.consequences}
        description={
          confirm ? (
            <div className="space-y-3">
              <ul className="max-h-40 space-y-0.5 overflow-auto rounded-lg border border-border px-3 py-2 text-sm">
                {confirm.eligible.map((b) => (
                  <li key={b.id} className="flex justify-between gap-3">
                    <span className="truncate font-medium text-heading">{b.name}</span>
                    {confirm.action === "hard_delete" ? (
                      <span className="shrink-0 text-xs text-muted">
                        {plural(b.clientCount, "client")} · {plural(b.projectCount, "project")} · {plural(b.mediaCount, "file")}
                      </span>
                    ) : (
                      <span className="shrink-0 text-xs text-muted">{b.slug}</span>
                    )}
                  </li>
                ))}
              </ul>
              {confirm.excluded.length > 0 ? (
                <p className="text-sm text-amber-800">
                  Skipped: {confirm.excluded.map((e) => `${e.row.name} (${excludedReason(e)})`).join(", ")}.
                </p>
              ) : null}
              <p className="text-xs text-muted">
                Up to {cap} businesses per batch. A batch can take up to {Math.round(BULK_ROUTE_MAX_DURATION_SECONDS / 60)} minutes; keep this page open.
              </p>
            </div>
          ) : null
        }
      />
    </div>
  );
}

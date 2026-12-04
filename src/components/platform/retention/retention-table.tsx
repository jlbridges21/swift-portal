"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ConfirmAction } from "@/components/platform/console/confirm-action";
import { DataTable, type TableColumn, type TableRow } from "@/components/platform/console/data-table";
import { Button } from "@/components/ui/button";
import { bytes } from "@/lib/platform-format";
import { consoleDate } from "@/lib/platform-time";
import type { ConsoleTone } from "@/lib/platform-labels";
import type { RetentionConsoleRow } from "@/lib/retention/console";

const REASON: Record<string, string> = { trial_expired: "Trial ended unpaid", canceled: "Subscription ended", unpaid: "Unpaid" };

const STATUS: Record<string, { label: string; tone: ConsoleTone }> = {
  counting_down: { label: "Counting down", tone: "info" },
  due: { label: "Due", tone: "bad" },
  exempt: { label: "Exempt", tone: "good" },
  excluded: { label: "Excluded", tone: "neutral" },
  purged: { label: "Purged", tone: "warn" },
  none: { label: "Has access", tone: "neutral" },
};

type Dialog = { kind: "exempt" | "unexempt" | "purge"; row: RetentionConsoleRow } | null;

export function RetentionTable({ rows, policyOn }: { rows: RetentionConsoleRow[]; policyOn: boolean }) {
  const router = useRouter();
  const [dialog, setDialog] = useState<Dialog>(null);
  const [note, setNote] = useState("");
  const [override, setOverride] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const byId = useMemo(() => new Map(rows.map((r) => [r.businessId, r])), [rows]);

  const open = (kind: "exempt" | "unexempt" | "purge", row: RetentionConsoleRow) => {
    setError(null);
    setNote(kind === "unexempt" ? "" : row.exemptNote ?? "");
    setOverride(kind === "purge" && row.blockers.length > 0);
    setDialog({ kind, row });
  };

  async function submit() {
    if (!dialog) return;
    setBusy(true);
    setError(null);
    try {
      const { kind, row } = dialog;
      const res =
        kind === "purge"
          ? await fetch(`/api/platform/retention/${row.businessId}/purge`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ confirm: override ? `PURGE ${row.slug}` : row.slug, override }),
            })
          : await fetch(`/api/platform/retention/${row.businessId}/exempt`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ exempt: kind === "exempt", note }),
            });
      const data = (await res.json().catch(() => ({}))) as { error?: string; ok?: boolean; summary?: { rowsTotal?: number; storage?: { objects?: number; bytes?: number }; errors?: string[] } };
      if (!res.ok && res.status !== 207) throw new Error(data.error || "Something went wrong.");
      if (kind === "purge") {
        const s = data.summary;
        setNotice(
          data.ok
            ? `Purged ${row.name}: ${s?.rowsTotal ?? 0} rows and ${s?.storage?.objects ?? 0} files (${bytes(s?.storage?.bytes ?? 0)}).`
            : `Purge of ${row.name} finished with errors and will be retried: ${(s?.errors ?? []).slice(0, 2).join("; ")}`
        );
      } else {
        setNotice(kind === "exempt" ? `${row.name} is exempt from deletion.` : `${row.name} is no longer exempt.`);
      }
      setDialog(null);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  const columns: TableColumn[] = [
    { key: "business", header: "Business", type: "link", className: "min-w-[12rem]" },
    { key: "reason", header: "Reason" },
    { key: "accessEnded", header: "Access ended", type: "date" },
    { key: "deletion", header: "Deletion date", type: "date", hint: "max(access ended + 90 days, first notice + 30 days)" },
    { key: "daysLeft", header: "Days left", type: "number", align: "right" },
    { key: "notices", header: "Notices sent", type: "number", align: "right", hint: "Distinct H emails sent since access ended" },
    { key: "storage", header: "Storage", type: "bytes", align: "right" },
    { key: "status", header: "Status", type: "badge" },
    {
      key: "actions",
      header: "",
      sortable: false,
      render: (r: TableRow) => {
        const row = byId.get(String(r._id));
        if (!row) return null;
        return (
          <div className="flex flex-wrap justify-end gap-1.5">
            {row.status !== "purged" ? (
              row.exempt ? (
                <Button size="sm" variant="outline" onClick={() => open("unexempt", row)}>
                  Remove exemption
                </Button>
              ) : (
                <Button size="sm" variant="outline" onClick={() => open("exempt", row)}>
                  Exempt
                </Button>
              )
            ) : null}
            {row.status !== "purged" && !row.hardRefusal && row.slug ? (
              <Button size="sm" variant={row.blockers.length ? "outline" : "destructive"} onClick={() => open("purge", row)}>
                Purge now
              </Button>
            ) : null}
            <Link href={`/platform/businesses/${row.businessId}`} className="inline-flex min-h-8 items-center px-2 text-sm font-medium text-accent hover:underline">
              View
            </Link>
          </div>
        );
      },
    },
  ];

  const tableRows: TableRow[] = rows.map((r) => {
    const status = STATUS[r.status] ?? STATUS.none;
    return {
      _id: r.businessId,
      business: { label: r.name, href: `/platform/businesses/${r.businessId}`, sub: r.slug },
      reason: r.reason ? REASON[r.reason] ?? r.reason : "",
      accessEnded: r.accessEndedAt,
      deletion: r.purgedAt ?? r.deletionDueAt,
      daysLeft: r.status === "counting_down" || r.status === "due" ? r.daysLeft : null,
      notices: r.noticesSent,
      storage: r.storageBytes,
      status: {
        label: status.label,
        tone: status.tone,
        title: r.status === "excluded" ? r.excludedBecause ?? undefined : r.status === "exempt" ? r.exemptNote ?? undefined : r.blockers.length ? r.blockers.join(" ") : undefined,
      },
    };
  });

  const d = dialog;
  return (
    <div className="space-y-3">
      {notice ? (
        <p role="status" className="rounded-lg border border-border bg-card px-3 py-2 text-sm text-heading">
          {notice}
        </p>
      ) : null}
      <DataTable
        id="platform-retention"
        columns={columns}
        rows={tableRows}
        searchPlaceholder="Search businesses"
        exportName="data-retention"
        defaultSort={{ key: "deletion", dir: "asc" }}
        filters={[
          { id: "active", label: "Counting down or due", field: "status", values: ["Counting down", "Due"] },
          { id: "due", label: "Due", field: "status", values: ["Due"] },
          { id: "exempt", label: "Exempt", field: "status", values: ["Exempt"] },
          { id: "excluded", label: "Excluded", field: "status", values: ["Excluded"] },
          { id: "purged", label: "Purged", field: "status", values: ["Purged"] },
        ]}
        emptyText="No business is in the 90-day window."
      />

      <ConfirmAction
        open={d?.kind === "exempt" || d?.kind === "unexempt"}
        onClose={() => setDialog(null)}
        onConfirm={submit}
        busy={busy}
        title={d?.kind === "exempt" ? `Exempt ${d.row.name} from deletion?` : `Remove the exemption for ${d?.row.name ?? ""}?`}
        confirmLabel={d?.kind === "exempt" ? "Exempt" : "Remove exemption"}
        consequences={
          d?.kind === "exempt"
            ? ["No deletion notices are sent to this business.", "Its data is never purged while the exemption stands."]
            : ["The 90-day clock applies again.", "If it's on the notice sequence, notices resume; it can be purged once due and notified."]
        }
        description={
          <div className="space-y-2">
            {error ? <p className="text-sm text-red-700">{error}</p> : null}
            <label className="block space-y-1.5">
              <span className="text-sm">{d?.kind === "exempt" ? "Why (required)" : "Note (optional)"}</span>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={2}
                maxLength={500}
                className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-heading focus:outline-none focus:ring-2 focus:ring-accent/40"
              />
            </label>
          </div>
        }
      />

      <ConfirmAction
        open={d?.kind === "purge"}
        onClose={() => setDialog(null)}
        onConfirm={submit}
        busy={busy}
        destructive
        title={`Delete ${d?.row.name ?? ""}'s client data now?`}
        confirmLabel={override ? "Override and purge" : "Purge now"}
        typeToConfirm={d?.row.slug ? (override ? `PURGE ${d.row.slug}` : d.row.slug) : undefined}
        consequences={[
          "Deletes clients, projects, leads, client payment records, messages, and every photo, video and document in storage.",
          `Frees about ${bytes(d?.row.storageBytes ?? 0)}. This can't be undone.`,
          "Keeps the account: logins, branding, settings, billing, partner ledgers and logs.",
        ]}
        description={
          <div className="space-y-2">
            {error ? <p className="text-sm text-red-700">{error}</p> : null}
            {d && d.row.blockers.length ? (
              <div className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-950">
                <p className="font-medium">Not eligible for a normal purge:</p>
                <ul className="mt-1 list-disc pl-5">
                  {d.row.blockers.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <p className="mt-2">Only a super-admin override can purge it now. Type PURGE and the slug.</p>
              </div>
            ) : (
              <p className="text-sm">
                Due on {consoleDate(d?.row.deletionDueAt)}; {d?.row.noticesSent ?? 0} notices sent{policyOn ? "" : " (policy is off)"}.
              </p>
            )}
          </div>
        }
      />
    </div>
  );
}

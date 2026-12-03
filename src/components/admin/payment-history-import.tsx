"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FileSpreadsheet, History, Loader2, Trash2, Upload } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { formatCents } from "@/lib/dashboard-analytics";
import {
  COLUMN_LABELS,
  IMPORT_CHUNK_ROWS,
  IMPORT_MAX_FILE_BYTES,
  MAPPABLE_COLUMNS,
  buildImportPreview,
  detectColumns,
  isStripeExport,
  parseCsv,
  type ColumnMap,
  type ImportPreview,
} from "@/lib/payment-history-import";

type Batch = { id: string; fileName: string; source: string; rowCount: number; totalCents: number; createdAt: string };
type Summary = {
  ready: boolean;
  count: number;
  netCents: number;
  firstPaidAt: string | null;
  lastPaidAt: string | null;
  batches: Batch[];
};
type Loaded = { fileName: string; table: string[][]; map: ColumnMap; stripe: boolean };
type ImportResult = { inserted: number; duplicates: number; alreadyInShootPortal: number; invalid: number; linkedToClients: number };

function fmtDay(iso: string | null): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function plural(n: number, one: string, many = `${one}s`): string {
  return `${n.toLocaleString("en-US")} ${n === 1 ? one : many}`;
}

/** Settings → Payments → Past payments: upload a CSV so the dashboard includes revenue from before ShootPortal. */
export function PaymentHistoryImport() {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [importing, setImporting] = useState<{ done: number; total: number } | null>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const [result, setResult] = useState<ImportResult | null>(null);
  const [removeBatch, setRemoveBatch] = useState<Batch | null>(null);
  const [removing, setRemoving] = useState(false);
  const [showMapping, setShowMapping] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/payment-history", { cache: "no-store" });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Could not load past payments.");
      setSummary(body as Summary);
      setLoadError(null);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Could not load past payments.");
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const preview: ImportPreview | null = useMemo(
    () => (loaded ? buildImportPreview(loaded.table, loaded.map, { source: loaded.stripe ? "stripe" : "csv" }) : null),
    [loaded]
  );

  const skippedByReason = useMemo(() => {
    const groups = new Map<string, number[]>();
    for (const s of preview?.skipped ?? []) {
      const key = s.reason.replace(/“.*”/, "").trim();
      const lines = groups.get(key) ?? [];
      lines.push(s.line);
      groups.set(key, lines);
    }
    return [...groups.entries()].sort((a, b) => b[1].length - a[1].length);
  }, [preview]);

  async function onFile(file: File | undefined) {
    setFileError(null);
    setResult(null);
    setImportError(null);
    if (!file) return;
    if (file.size > IMPORT_MAX_FILE_BYTES) {
      setFileError("That file is over 15 MB. Export a shorter date range and import each file.");
      return;
    }
    if (!/\.(csv|tsv|txt)$/i.test(file.name) && !/csv|text/.test(file.type)) {
      setFileError("Choose a .csv file. In Excel or Numbers, use File → Export → CSV.");
      return;
    }
    const text = await file.text();
    const table = parseCsv(text);
    if (table.length < 2) {
      setFileError("That file has no payment rows.");
      return;
    }
    const headers = table[0]!;
    const map = detectColumns(headers);
    setLoaded({ fileName: file.name, table, map, stripe: isStripeExport(headers, map) });
  }

  function setColumn(key: keyof ColumnMap, index: number) {
    setLoaded((prev) => (prev ? { ...prev, map: { ...prev.map, [key]: index } } : prev));
  }

  async function runImport() {
    if (!loaded || !preview || !preview.rows.length) return;
    setImportError(null);
    const rows = preview.rows;
    const total: ImportResult = { inserted: 0, duplicates: 0, alreadyInShootPortal: 0, invalid: 0, linkedToClients: 0 };
    let batchId: string | null = null;
    setImporting({ done: 0, total: rows.length });
    try {
      for (let i = 0; i < rows.length; i += IMPORT_CHUNK_ROWS) {
        const part = rows.slice(i, i + IMPORT_CHUNK_ROWS);
        const res: Response = await fetch("/api/admin/payment-history", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ batchId, fileName: loaded.fileName, source: preview.source, rows: part }),
        });
        const body = (await res.json().catch(() => ({}))) as Record<string, unknown>;
        if (!res.ok) throw new Error(typeof body.error === "string" ? body.error : "Import failed.");
        batchId = typeof body.batchId === "string" ? body.batchId : batchId;
        for (const k of Object.keys(total) as (keyof ImportResult)[]) total[k] += Number(body[k]) || 0;
        setImporting({ done: Math.min(rows.length, i + part.length), total: rows.length });
      }
      // Nothing new in the file (all already imported): drop the empty import entry.
      if (total.inserted === 0 && batchId) {
        await fetch(`/api/admin/payment-history/${batchId}`, { method: "DELETE" }).catch(() => undefined);
      }
      setResult(total);
      setLoaded(null);
      setShowMapping(false);
      await refresh();
    } catch (err) {
      setImportError(
        (err instanceof Error ? err.message : "Import failed.") +
          (batchId ? " Payments imported before the error were kept; upload the same file again to finish (nothing is added twice)." : "")
      );
      await refresh();
    } finally {
      setImporting(null);
    }
  }

  async function confirmRemove() {
    if (!removeBatch) return;
    setRemoving(true);
    try {
      const res = await fetch(`/api/admin/payment-history/${removeBatch.id}`, { method: "DELETE" });
      const body = await res.json().catch(() => ({}));
      if (!res.ok && res.status !== 404) throw new Error(body.error || "Could not remove this import.");
      setRemoveBatch(null);
      setResult(null);
      await refresh();
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Could not remove this import.");
      setRemoveBatch(null);
    } finally {
      setRemoving(false);
    }
  }

  const headers = loaded?.table[0] ?? [];
  const columnOptions = [{ value: "-1", label: "— None —" }, ...headers.map((h, i) => ({ value: String(i), label: h.trim() || `Column ${i + 1}` }))];
  const needsMapping = loaded ? !loaded.stripe || loaded.map.date < 0 || loaded.map.amount < 0 : false;

  function closePreview() {
    if (importing) return;
    setLoaded(null);
    setShowMapping(false);
    setImportError(null);
  }

  return (
    <div id="settings-payment-history" tabIndex={-1} className="scroll-mt-24 rounded-2xl border border-border bg-card p-5 outline-none sm:p-6">
      <div className="flex items-start gap-3 sm:gap-4">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-subtle text-muted" aria-hidden>
          <History className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-semibold text-heading">Past payments</h3>
          <p className="mt-0.5 text-[13px] leading-relaxed text-muted">
            Bring in payments you took before ShootPortal so your dashboard revenue covers your whole business. Upload a Stripe
            Payments export or any spreadsheet with a date and an amount.
          </p>
        </div>
      </div>

      <div className="mt-4 space-y-4 sm:ml-[52px]">
        {loadError ? <p className="rounded-xl bg-red-50 px-4 py-3 text-[13px] text-red-700">{loadError}</p> : null}

        {summary && !summary.ready ? (
          <p className="rounded-xl bg-subtle px-4 py-3 text-[13px] leading-relaxed text-muted">
            Past payment import needs a database update before it can be used (supabase/migration-v145-imported-payments.sql).
          </p>
        ) : null}

        {summary?.ready && summary.count > 0 ? (
          <div className="rounded-xl bg-subtle px-4 py-3">
            <p className="text-sm font-semibold text-heading">
              {formatCents(summary.netCents)} from {plural(summary.count, "past payment")}
            </p>
            <p className="mt-0.5 text-[13px] text-muted">
              {fmtDay(summary.firstPaidAt)} – {fmtDay(summary.lastPaidAt)} · counted in Payments received on your dashboard
            </p>
          </div>
        ) : null}

        {result ? (
          <div role="status" className="rounded-xl border border-border px-4 py-3 text-[13px] leading-relaxed text-foreground">
            <p className="font-semibold text-heading">
              {result.inserted > 0 ? `Imported ${plural(result.inserted, "payment")}.` : "No new payments in this file."}
            </p>
            <ul className="mt-1 list-disc space-y-0.5 pl-5 text-muted">
              {result.duplicates > 0 ? <li>{plural(result.duplicates, "payment was", "payments were")} already imported, so they were skipped.</li> : null}
              {result.alreadyInShootPortal > 0 ? (
                <li>{plural(result.alreadyInShootPortal, "payment was", "payments were")} taken through ShootPortal, so they were skipped (already counted).</li>
              ) : null}
              {result.linkedToClients > 0 ? <li>{plural(result.linkedToClients, "payment")} matched an existing client by email.</li> : null}
              {result.invalid > 0 ? <li>{plural(result.invalid, "row")} could not be read and were skipped.</li> : null}
            </ul>
          </div>
        ) : null}

        {fileError ? <p className="rounded-xl bg-red-50 px-4 py-3 text-[13px] text-red-700">{fileError}</p> : null}

        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="button"
            variant="outline"
            className="min-h-11 sm:min-h-10"
            disabled={!summary?.ready}
            onClick={() => fileInput.current?.click()}
          >
            <Upload className="mr-2 h-4 w-4" aria-hidden />
            Import CSV
          </Button>
          <input
            ref={fileInput}
            type="file"
            accept=".csv,.tsv,.txt,text/csv"
            className="sr-only"
            tabIndex={-1}
            aria-hidden
            onChange={(e) => {
              void onFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          <details className="text-[13px] text-muted">
            <summary className="cursor-pointer font-semibold text-accent">How to export from Stripe</summary>
            <ol className="mt-2 list-decimal space-y-1 pl-5 leading-relaxed">
              <li>Sign in to the Stripe account you used before ShootPortal.</li>
              <li>Go to Payments, set the date filter to All time (or the range you want), then click Export.</li>
              <li>Choose the default columns (or All columns) and download the CSV.</li>
              <li>Upload that file here. Failed, test and ShootPortal payments are skipped; refunds are subtracted.</li>
            </ol>
          </details>
        </div>

        {summary?.ready && summary.batches.length > 0 ? (
          <div>
            <h4 className="text-[13px] font-semibold text-heading">Imports</h4>
            <ul className="mt-2 divide-y divide-border rounded-xl border border-border">
              {summary.batches.map((b) => (
                <li key={b.id} className="flex items-center gap-3 px-4 py-2.5">
                  <FileSpreadsheet className="h-4 w-4 shrink-0 text-muted" aria-hidden />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm text-foreground">{b.fileName}</p>
                    <p className="text-xs text-muted">
                      {fmtDay(b.createdAt)} · {plural(b.rowCount, "payment")} · {formatCents(b.totalCents)}
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-11 w-11 text-muted hover:text-red-700 sm:h-9 sm:w-9"
                    aria-label={`Remove import ${b.fileName}`}
                    onClick={() => setRemoveBatch(b)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      <Modal
        open={Boolean(loaded)}
        onClose={closePreview}
        title="Import past payments"
        className="sm:max-w-2xl"
        footer={
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end">
            <Button variant="outline" className="min-h-11 sm:min-h-10" disabled={Boolean(importing)} onClick={closePreview}>
              Cancel
            </Button>
            <Button
              variant="accent"
              className="min-h-11 sm:min-h-10"
              disabled={Boolean(importing) || !preview?.rows.length}
              onClick={() => void runImport()}
            >
              {importing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
                  Importing {importing.done.toLocaleString("en-US")} / {importing.total.toLocaleString("en-US")}
                </>
              ) : preview?.rows.length ? (
                `Import ${plural(preview.rows.length, "payment")}`
              ) : (
                "Nothing to import"
              )}
            </Button>
          </div>
        }
      >
        {loaded && preview ? (
          <div className="space-y-4 text-sm">
            <p className="text-[13px] text-muted">
              <span className="font-semibold text-heading">{loaded.fileName}</span> ·{" "}
              {loaded.stripe ? "Stripe Payments export" : "Spreadsheet"} · {plural(loaded.table.length - 1, "row")}
            </p>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-subtle px-4 py-3">
                <p className="text-xs text-muted">Payments</p>
                <p className="text-lg font-semibold tabular-nums text-heading">{preview.rows.length.toLocaleString("en-US")}</p>
              </div>
              <div className="rounded-xl bg-subtle px-4 py-3">
                <p className="text-xs text-muted">Net revenue</p>
                <p className="text-lg font-semibold tabular-nums text-heading">{formatCents(preview.netCents)}</p>
                {preview.refundedCents > 0 ? (
                  <p className="text-xs text-muted">after {formatCents(preview.refundedCents)} refunded</p>
                ) : null}
              </div>
              <div className="rounded-xl bg-subtle px-4 py-3">
                <p className="text-xs text-muted">Dates</p>
                <p className="text-sm font-semibold text-heading">
                  {fmtDay(preview.firstPaidAt)} – {fmtDay(preview.lastPaidAt)}
                </p>
              </div>
            </div>

            {needsMapping || showMapping ? (
              <fieldset className="rounded-xl border border-border p-4">
                <legend className="px-1 text-[13px] font-semibold text-heading">Columns</legend>
                <p className="mb-3 text-[13px] text-muted">Check which column holds each value. Date and Amount are required.</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {MAPPABLE_COLUMNS.map((key) => (
                    <label key={key} className="block text-[13px]">
                      <span className="mb-1 block font-medium text-foreground">
                        {COLUMN_LABELS[key]}
                        {key === "date" || key === "amount" ? " *" : ""}
                      </span>
                      <Select
                        value={String(loaded.map[key])}
                        options={columnOptions}
                        onChange={(e) => setColumn(key, Number(e.target.value))}
                        aria-label={COLUMN_LABELS[key]}
                      />
                    </label>
                  ))}
                </div>
              </fieldset>
            ) : (
              <button type="button" className="text-[13px] font-semibold text-accent hover:underline" onClick={() => setShowMapping(true)}>
                Change columns
              </button>
            )}

            {preview.rows.length ? (
              <div className="overflow-x-auto rounded-xl border border-border">
                <table className="w-full text-[13px]">
                  <thead className="bg-subtle text-left text-xs text-muted">
                    <tr>
                      <th className="px-3 py-2 font-medium">Date</th>
                      <th className="px-3 py-2 font-medium">Customer</th>
                      <th className="px-3 py-2 text-right font-medium">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {preview.rows.slice(0, 5).map((r) => (
                      <tr key={r.externalId} className="border-t border-border">
                        <td className="whitespace-nowrap px-3 py-2">{fmtDay(r.paidAt)}</td>
                        <td className="max-w-[16rem] truncate px-3 py-2">{r.customerName || r.customerEmail || r.description || "—"}</td>
                        <td className="whitespace-nowrap px-3 py-2 text-right tabular-nums">
                          {formatCents(r.amountCents - r.refundedCents)}
                          {r.refundedCents > 0 ? <span className="ml-1 text-xs text-muted">(refunded {formatCents(r.refundedCents)})</span> : null}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {preview.rows.length > 5 ? (
                  <p className="border-t border-border px-3 py-2 text-xs text-muted">and {plural(preview.rows.length - 5, "more payment")}</p>
                ) : null}
              </div>
            ) : (
              <p className="rounded-xl bg-subtle px-4 py-3 text-[13px] text-muted">
                No payments could be read with these columns. Pick the Date and Amount columns above.
              </p>
            )}

            {skippedByReason.length ? (
              <details className="text-[13px] text-muted">
                <summary className="cursor-pointer">{plural(preview.skipped.length, "row")} will be skipped</summary>
                <ul className="mt-2 list-disc space-y-0.5 pl-5">
                  {skippedByReason.map(([reason, lines]) => (
                    <li key={reason}>
                      {reason}: {plural(lines.length, "row")}
                      {lines.length <= 5 ? ` (line ${lines.join(", ")})` : ""}
                    </li>
                  ))}
                </ul>
              </details>
            ) : null}

            <p className="text-xs leading-relaxed text-muted">
              Imported payments count toward Payments received on the day they were paid. They aren&apos;t added to projects,
              invoices or clients, and uploading the same file again won&apos;t count anything twice. You can remove an import
              anytime.
            </p>

            {importError ? <p className="rounded-xl bg-red-50 px-4 py-3 text-[13px] text-red-700">{importError}</p> : null}
          </div>
        ) : null}
      </Modal>

      <ConfirmDialog
        open={Boolean(removeBatch)}
        onClose={() => setRemoveBatch(null)}
        onConfirm={() => void confirmRemove()}
        title="Remove this import?"
        confirmLabel="Remove import"
        destructive
        busy={removing}
      >
        <p className="text-sm text-muted">
          {removeBatch
            ? `This removes the ${plural(removeBatch.rowCount, "payment")} (${formatCents(removeBatch.totalCents)}) added from ${removeBatch.fileName}. Your dashboard revenue drops by that amount. You can import the file again later.`
            : null}
        </p>
      </ConfirmDialog>
    </div>
  );
}

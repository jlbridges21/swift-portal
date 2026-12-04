"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ConsoleSection, EmptyLine } from "@/components/platform/console/page-header";
import { ConsoleBadge } from "@/components/platform/console/status-badge";
import { ConfirmAction } from "@/components/platform/console/confirm-action";
import { consoleDate } from "@/lib/platform-time";
import { W9_REVISION_NOTE } from "@/lib/w9-fields";

type TemplateRow = {
  id: string;
  revision_label: string;
  active: boolean;
  created_at: string;
};

export function PlatformW9Template({ templates }: { templates: TemplateRow[] }) {
  const router = useRouter();
  const [revision, setRevision] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [restoreId, setRestoreId] = useState<string | null>(null);
  const active = templates.find((row) => row.active) ?? null;
  const restoring = templates.find((t) => t.id === restoreId) ?? null;

  async function upload(event: React.FormEvent) {
    event.preventDefault();
    if (!file) {
      setError("Choose the IRS W-9 PDF.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const body = new FormData();
      body.set("file", file);
      body.set("revision", revision);
      const res = await fetch("/api/platform/w9-template", { method: "POST", body, credentials: "include" });
      const data = (await res.json().catch(() => null)) as { error?: string } | null;
      if (!res.ok) throw new Error(data?.error || "Upload failed.");
      setRevision("");
      setFile(null);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setBusy(false);
    }
  }

  async function rollback(id: string) {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/platform/w9-template", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ id }),
      });
      const data = (await res.json().catch(() => null)) as { error?: string } | null;
      if (!res.ok) throw new Error(data?.error || "Restore failed.");
      setRestoreId(null);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Restore failed.");
    } finally {
      setBusy(false);
    }
  }

  const previous = templates.filter((t) => !t.active);

  return (
    <div className="space-y-6">
      <ConsoleSection title="In use now">
        {active ? (
          <p className="flex flex-wrap items-center gap-2 text-sm text-heading">
            <span className="font-medium">{active.revision_label}</span>
            <ConsoleBadge tone="good">Active</ConsoleBadge>
            <span className="text-muted">uploaded {consoleDate(active.created_at)}</span>
          </p>
        ) : (
          <EmptyLine>No W-9 form is uploaded yet. Partners can&apos;t complete payout setup until one is.</EmptyLine>
        )}
      </ConsoleSection>

      <ConsoleSection title="Upload a new revision" description="Use the blank PDF from irs.gov.">
        <form className="space-y-4" onSubmit={upload}>
          <div className="space-y-2">
            <Label htmlFor="w9-revision">Revision label</Label>
            <Input id="w9-revision" value={revision} onChange={(e) => setRevision(e.target.value)} placeholder="Rev. March 2024" maxLength={40} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="w9-file">IRS PDF</Label>
            <Input id="w9-file" type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
          </div>
          <p className="flex items-start gap-2 text-xs text-muted" title={W9_REVISION_NOTE}>
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
            Fields are mapped for the March 2024 revision. A revision that changes the form&apos;s fields needs a code update before upload.
          </p>
          {error ? <p className="text-sm text-red-700" role="alert">{error}</p> : null}
          <Button type="submit" disabled={busy}>
            {busy ? "Uploading…" : "Upload"}
          </Button>
        </form>
      </ConsoleSection>

      <ConsoleSection title="Previous revisions">
        {previous.length === 0 ? (
          <EmptyLine>No earlier revisions.</EmptyLine>
        ) : (
          <ul className="divide-y divide-border text-sm">
            {previous.map((row) => (
              <li key={row.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                <span>
                  <span className="font-medium text-heading">{row.revision_label}</span>
                  <span className="text-muted"> · uploaded {consoleDate(row.created_at)}</span>
                </span>
                <Button type="button" variant="outline" size="sm" disabled={busy} onClick={() => setRestoreId(row.id)}>
                  Restore
                </Button>
              </li>
            ))}
          </ul>
        )}
      </ConsoleSection>

      <ConfirmAction
        open={Boolean(restoring)}
        onClose={() => setRestoreId(null)}
        onConfirm={() => restoreId && rollback(restoreId)}
        busy={busy}
        title="Restore this W-9 revision?"
        confirmLabel="Restore"
        consequences={[
          `${restoring?.revision_label ?? "This revision"} becomes the form partners fill in.`,
          active ? `${active.revision_label} stops being used for new submissions.` : "There is no active form today.",
        ]}
      />
    </div>
  );
}

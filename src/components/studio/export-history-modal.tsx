"use client";

import { useEffect, useState } from "react";
import { Download, EyeOff, FolderOpen, Image as ImageIcon, Loader2, Users } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import type { StudioExportRecord, StudioProjectSummary } from "@/lib/studio/shared";
import { formatDuration } from "@/lib/studio/shared";

function bytes(n: number | null): string {
  if (!n) return "—";
  if (n > 1e9) return `${(n / 1e9).toFixed(2)} GB`;
  return `${(n / 1e6).toFixed(1)} MB`;
}

/** Every export of one editing project: where it went, who can see it, size, when. */
export function ExportHistoryModal({ project, onClose }: { project: StudioProjectSummary; onClose: () => void }) {
  const [exports, setExports] = useState<StudioExportRecord[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    fetch(`/api/admin/studio/projects/${project.id}/exports`, { credentials: "same-origin" })
      .then(async (r) => {
        const data = (await r.json()) as { exports?: StudioExportRecord[]; error?: string };
        if (!r.ok) throw new Error(data.error || "Could not load export history.");
        setExports(data.exports ?? []);
      })
      .catch((err: unknown) => setError(err instanceof Error ? err.message : "Could not load export history."));
  }, [project.id]);

  return (
    <Modal open onClose={onClose} title={`Export history — ${project.name}`} className="max-w-2xl">
      {error ? (
        <p className="text-sm text-red-600">{error}</p>
      ) : !exports ? (
        <p className="flex items-center gap-2 text-sm text-muted">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading…
        </p>
      ) : exports.length === 0 ? (
        <p className="text-sm text-muted">No exports yet. Open the video and choose Export when it&rsquo;s ready.</p>
      ) : (
        <ul className="divide-y divide-border">
          {exports.map((e) => (
            <li key={e.id} className="flex items-start gap-3 py-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-subtle text-muted">
                {e.destination === "download" ? <Download className="h-4 w-4" /> : e.destination === "library" ? <ImageIcon className="h-4 w-4" /> : <FolderOpen className="h-4 w-4" />}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-heading">{e.fileName ?? "Video"}</p>
                <p className="text-xs text-muted">
                  {e.destination === "project"
                    ? `Saved to ${e.projectName ?? "a project"}`
                    : e.destination === "library"
                      ? "Saved to Media Library"
                      : "Downloaded to a computer (not uploaded)"}
                  {e.variantLabel ? ` · ${e.variantLabel}` : ""}
                  {e.width && e.height ? ` · ${e.width}×${e.height}` : ""}
                  {e.durationSeconds ? ` · ${formatDuration(e.durationSeconds)}` : ""} · {bytes(e.fileSize)}
                </p>
                <p className="text-xs text-muted">{new Date(e.createdAt).toLocaleString()}</p>
              </div>
              {e.destination === "project" && (
                <span className="inline-flex items-center gap-1 rounded-full bg-subtle px-2 py-0.5 text-[11px] text-muted">
                  {e.visibility === "client" ? <Users className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                  {e.visibility === "client" ? "Client can see" : "Hidden from client"}
                </span>
              )}
              {e.projectId && e.destination === "project" && (
                <a className="text-xs font-medium text-accent hover:underline" href={`/admin/projects/${e.projectId}`}>
                  Open project
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
    </Modal>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Loader2, MapPin, Search } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface PickerProject {
  id: string;
  name: string;
  address: string | null;
  clientName: string | null;
  shootDate: string | null;
}

/** Searchable ShootPortal project picker (staff only see projects in their scope). */
export function ProjectPickerModal({
  open,
  title,
  selectedId,
  allowNone = false,
  onClose,
  onSelect,
}: {
  open: boolean;
  title: string;
  selectedId: string | null;
  allowNone?: boolean;
  onClose: () => void;
  onSelect: (projectId: string | null, project?: PickerProject) => void | Promise<void>;
}) {
  const [projects, setProjects] = useState<PickerProject[] | null>(null);
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    fetch("/api/admin/studio/shootportal-projects", { credentials: "same-origin" })
      .then(async (r) => {
        const data = (await r.json()) as { projects?: PickerProject[]; error?: string };
        if (!r.ok) throw new Error(data.error || "Could not load projects.");
        if (!cancelled) setProjects(data.projects ?? []);
      })
      .catch((err: unknown) => !cancelled && setError(err instanceof Error ? err.message : "Could not load projects."));
    return () => {
      cancelled = true;
    };
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!projects) return [];
    if (!q) return projects;
    return projects.filter((p) => [p.name, p.address ?? "", p.clientName ?? ""].some((v) => v.toLowerCase().includes(q)));
  }, [projects, query]);

  const choose = async (id: string | null, project?: PickerProject) => {
    setSaving(true);
    try {
      await onSelect(id, project);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title={title} className="max-w-lg">
      <label className="relative block">
        <span className="sr-only">Search projects</span>
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <Input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name, address or client" className="pl-9" />
      </label>
      <div className="mt-3 max-h-[50vh] overflow-y-auto rounded-lg border border-border">
        {error ? (
          <p className="p-4 text-sm text-red-600">{error}</p>
        ) : !projects ? (
          <p className="flex items-center gap-2 p-4 text-sm text-muted">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading projects…
          </p>
        ) : filtered.length === 0 ? (
          <p className="p-4 text-sm text-muted">No projects found.</p>
        ) : (
          <ul role="listbox" aria-label="Projects" className="divide-y divide-border">
            {filtered.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={p.id === selectedId}
                  disabled={saving}
                  onClick={() => choose(p.id, p)}
                  className={cn("flex w-full items-start gap-3 px-3 py-2.5 text-left hover:bg-subtle", p.id === selectedId && "bg-accent-subtle")}
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-heading">{p.name}</span>
                    <span className="block truncate text-xs text-muted">
                      {[p.address && p.address !== p.name ? p.address : null, p.clientName].filter(Boolean).join(" · ") || "—"}
                    </span>
                  </span>
                  {p.id === selectedId && <Check className="h-4 w-4 text-accent" />}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      {allowNone && selectedId && (
        <div className="mt-3 flex justify-end">
          <Button variant="ghost" size="sm" onClick={() => choose(null)} disabled={saving}>
            Remove link
          </Button>
        </div>
      )}
    </Modal>
  );
}

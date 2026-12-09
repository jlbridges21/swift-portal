"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  Archive,
  ArchiveRestore,
  CheckCircle2,
  Clapperboard,
  Copy,
  FolderInput,
  History,
  LayoutTemplate,
  Loader2,
  MessageSquare,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionMenu, type ActionMenuAnchor } from "@/components/ui/action-menu";
import { cn } from "@/lib/utils";
import { STUDIO_ASPECTS, aspectOf, formatDuration, type StudioAspect, type StudioProjectSummary } from "@/lib/studio/shared";
import { getBuiltInTemplate } from "@/lib/studio/catalog/templates";
import { parseTemplateRef } from "@/lib/studio/catalog/custom-template";
import { TemplateGallery } from "./template-gallery";
import { ProjectPickerModal } from "./project-picker-modal";
import { ExportHistoryModal } from "./export-history-modal";
import { StudioStoragePanel } from "./studio-storage-panel";

type Tab = "all" | "drafts" | "finished" | "archived" | "templates";
type Sort = "updated" | "created" | "name";

const METHODS = [
  {
    mode: "quick" as const,
    title: "Quick Edit",
    blurb: "Pick your footage and a style. Studio cuts a polished video for you in minutes.",
    icon: Sparkles,
    accent: "from-sky-500 to-indigo-500",
    cta: "Start Quick Edit",
  },
  {
    mode: "template" as const,
    title: "Start from Template",
    blurb: "15 real estate and drone templates. Drop in footage, then make it yours.",
    icon: LayoutTemplate,
    accent: "from-amber-500 to-rose-500",
    cta: "Browse templates",
  },
  {
    mode: "blank" as const,
    title: "Advanced Editor",
    blurb: "A blank multi-track timeline with full control over every cut, grade and keyframe.",
    icon: SlidersHorizontal,
    accent: "from-emerald-500 to-teal-600",
    cta: "Open a blank timeline",
  },
];

function relativeTime(iso: string): string {
  const diff = Date.now() - Date.parse(iso);
  const minutes = Math.round(diff / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days} d ago`;
  return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

async function api<T>(path: string, init?: RequestInit & { json?: unknown }): Promise<T> {
  const res = await fetch(`/api/admin/studio${path}`, {
    ...init,
    headers: init?.json !== undefined ? { "content-type": "application/json" } : init?.headers,
    body: init?.json !== undefined ? JSON.stringify(init.json) : init?.body,
    credentials: "same-origin",
  });
  const data = (await res.json().catch(() => ({}))) as { error?: string } & T;
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

export interface StudioHomeProps {
  initialProjects: StudioProjectSummary[];
  schemaMissing: boolean;
  canSaveToLibrary: boolean;
  canUpload: boolean;
  /** For the "Storage on this computer" panel (this business's Studio workspace). */
  businessId?: string;
  userId?: string;
}

export function StudioHome({ initialProjects, schemaMissing, businessId, userId }: StudioHomeProps) {
  const [projects, setProjects] = useState(initialProjects);
  const [tab, setTab] = useState<Tab>("all");
  const showTemplates = () => {
    setTab("templates");
    requestAnimationFrame(() => document.getElementById("studio-videos")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("updated");
  const [spFilter, setSpFilter] = useState<string>("all");
  const [creating, setCreating] = useState<null | { mode: "quick" | "template" | "blank"; templateId?: string }>(null);
  const [menu, setMenu] = useState<{ anchor: ActionMenuAnchor; project: StudioProjectSummary } | null>(null);
  const [renaming, setRenaming] = useState<StudioProjectSummary | null>(null);
  const [deleting, setDeleting] = useState<StudioProjectSummary | null>(null);
  const [associating, setAssociating] = useState<StudioProjectSummary | null>(null);
  const [historyFor, setHistoryFor] = useState<StudioProjectSummary | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const spOptions = useMemo(() => {
    const map = new Map<string, string>();
    for (const p of projects) if (p.shootportalProjectId) map.set(p.shootportalProjectId, p.shootportalProjectName ?? "Project");
    return [...map.entries()].sort((a, b) => a[1].localeCompare(b[1]));
  }, [projects]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = projects.filter((p) => {
      if (tab === "archived") return p.archived;
      if (p.archived) return false;
      if (tab === "drafts") return p.status === "draft";
      if (tab === "finished") return p.status === "finished";
      return true;
    });
    if (spFilter !== "all") list = list.filter((p) => p.shootportalProjectId === spFilter);
    if (q) {
      list = list.filter((p) =>
        [p.name, p.shootportalProjectName ?? "", p.shootportalProjectAddress ?? ""].some((v) => v.toLowerCase().includes(q))
      );
    }
    return [...list].sort((a, b) =>
      sort === "name" ? a.name.localeCompare(b.name) : sort === "created" ? b.createdAt.localeCompare(a.createdAt) : b.updatedAt.localeCompare(a.updatedAt)
    );
  }, [projects, tab, query, sort, spFilter]);

  const counts = useMemo(
    () => ({
      all: projects.filter((p) => !p.archived).length,
      drafts: projects.filter((p) => !p.archived && p.status === "draft").length,
      finished: projects.filter((p) => !p.archived && p.status === "finished").length,
      archived: projects.filter((p) => p.archived).length,
    }),
    [projects]
  );

  const refresh = useCallback(async () => {
    const data = await api<{ projects: StudioProjectSummary[] }>("/projects");
    setProjects(data.projects);
  }, []);

  const patch = useCallback(
    async (project: StudioProjectSummary, body: Record<string, unknown>) => {
      setBusy(true);
      setError(null);
      try {
        await api(`/projects/${project.id}`, { method: "PATCH", json: body });
        await refresh();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      } finally {
        setBusy(false);
      }
    },
    [refresh]
  );

  const openEditor = (id: string) => {
    // Full page load: the editor is a separate, heavyweight engine with its own styles.
    window.location.assign(`/admin/studio/edit/${id}`);
  };

  if (schemaMissing) {
    return (
      <div className="rounded-xl border border-amber-300 bg-amber-50 p-6 text-amber-900 surface-dark:border-amber-500/40 surface-dark:bg-amber-500/10 surface-dark:text-amber-100">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-semibold">Studio is almost ready</p>
            <p className="mt-1 text-sm">
              A one-time database update (migration <code>v153-studio</code>) needs to be applied before Studio can save
              video projects. Nothing else in ShootPortal is affected.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const tabs: Array<{ id: Tab; label: string; count?: number }> = [
    { id: "all", label: "Recent", count: counts.all },
    { id: "drafts", label: "Drafts", count: counts.drafts },
    { id: "finished", label: "Finished", count: counts.finished },
    { id: "archived", label: "Archived", count: counts.archived },
    { id: "templates", label: "Templates" },
  ];

  return (
    <div className="space-y-8">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-heading">Studio</h1>
          <p className="mt-1 max-w-xl text-sm text-muted">
            Turn your footage into finished property and drone videos — automatically, from a template, or on a full timeline.
            Then deliver it straight to a project.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {businessId && <StudioStoragePanel businessId={businessId} userId={userId ?? null} />}
          <Button variant="accent" onClick={() => setCreating({ mode: "quick" })}>
            <Plus className="h-4 w-4" /> Create video
          </Button>
        </div>
      </section>

      <section aria-label="Ways to create a video" className="grid gap-4 md:grid-cols-3">
        {METHODS.map((m) => (
          <button
            key={m.mode}
            type="button"
            onClick={() => (m.mode === "template" ? showTemplates() : setCreating({ mode: m.mode }))}
            className="group relative flex flex-col items-start justify-start overflow-hidden rounded-2xl border border-border bg-card p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div className={cn("mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm", m.accent)}>
              <m.icon className="h-5 w-5" aria-hidden />
            </div>
            <h2 className="text-base font-semibold text-heading">{m.title}</h2>
            <p className="mt-1 text-sm text-muted">{m.blurb}</p>
            <span className="mt-auto inline-flex items-center pt-4 text-sm font-medium text-accent">{m.cta} →</span>
          </button>
        ))}
      </section>

      <section id="studio-videos" aria-label="Your videos" className="scroll-mt-6 space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div role="tablist" aria-label="Filter videos" className="flex max-w-full shrink-0 gap-1 overflow-x-auto rounded-xl bg-subtle p-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition",
                  tab === t.id ? "bg-card text-heading shadow-sm" : "text-muted hover:text-heading"
                )}
              >
                {t.label}
                {typeof t.count === "number" && t.count > 0 ? <span className="ml-1.5 text-xs text-muted">{t.count}</span> : null}
              </button>
            ))}
          </div>
          {tab !== "templates" && (
            <div className="flex flex-wrap items-center gap-2">
              <label className="relative">
                <span className="sr-only">Search videos</span>
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search videos or addresses" className="h-9 w-64 pl-9" />
              </label>
              <select
                aria-label="Filter by project"
                value={spFilter}
                onChange={(e) => setSpFilter(e.target.value)}
                className="h-9 rounded-lg border border-border bg-card px-2 text-sm text-foreground"
              >
                <option value="all">All projects</option>
                {spOptions.map(([id, name]) => (
                  <option key={id} value={id}>
                    {name}
                  </option>
                ))}
              </select>
              <select
                aria-label="Sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="h-9 rounded-lg border border-border bg-card px-2 text-sm text-foreground"
              >
                <option value="updated">Last edited</option>
                <option value="created">Newest</option>
                <option value="name">Name</option>
              </select>
            </div>
          )}
        </div>

        {error && (
          <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 surface-dark:border-red-500/30 surface-dark:bg-red-500/10 surface-dark:text-red-200">
            {error}
          </p>
        )}

        {tab === "templates" ? (
          <TemplateGallery onStart={(templateId) => setCreating({ mode: "template", templateId })} />
        ) : visible.length === 0 ? (
          <EmptyState
            icon={Clapperboard}
            title={projects.length === 0 ? "Create your first video" : "No videos match"}
            description={
              projects.length === 0
                ? "Start with Quick Edit: choose footage from a project or your computer, pick a style, and Studio does the first cut."
                : "Try a different search or filter."
            }
          >
            {projects.length === 0 && (
              <Button variant="accent" onClick={() => setCreating({ mode: "quick" })}>
                <Sparkles className="h-4 w-4" /> Start Quick Edit
              </Button>
            )}
          </EmptyState>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((p) => (
              <li key={p.id}>
                <ProjectCard
                  project={p}
                  onOpen={() => openEditor(p.id)}
                  onMenu={(el) => setMenu({ anchor: { kind: "element", element: el }, project: p })}
                />
              </li>
            ))}
          </ul>
        )}
      </section>

      {menu && (
        <ActionMenu
          anchor={menu.anchor}
          title={menu.project.name}
          onClose={() => setMenu(null)}
          items={[
            { id: "open", label: "Open in editor", icon: Clapperboard, onSelect: () => openEditor(menu.project.id) },
            { id: "rename", label: "Rename", icon: Pencil, onSelect: () => setRenaming(menu.project) },
            {
              id: "duplicate",
              label: "Duplicate",
              icon: Copy,
              onSelect: async () => {
                setBusy(true);
                try {
                  await api(`/projects/${menu.project.id}/duplicate`, { method: "POST" });
                  await refresh();
                } catch (err) {
                  setError(err instanceof Error ? err.message : "Could not duplicate.");
                } finally {
                  setBusy(false);
                }
              },
            },
            {
              id: "associate",
              label: menu.project.shootportalProjectId ? "Change project" : "Link to a project",
              icon: FolderInput,
              onSelect: () => setAssociating(menu.project),
            },
            { id: "history", label: "Export history", icon: History, onSelect: () => setHistoryFor(menu.project) },
            {
              id: "template",
              label: "Save as template",
              icon: LayoutTemplate,
              description: "Opens the editor's Save as template dialog",
              onSelect: () => window.location.assign(`/admin/studio/edit/${menu.project.id}?action=save-template`),
            },
            { type: "separator", id: "sep" },
            menu.project.status === "finished"
              ? { id: "reopen", label: "Mark as draft", icon: Pencil, onSelect: () => patch(menu.project, { status: "draft" }) }
              : { id: "finish", label: "Mark as finished", icon: CheckCircle2, onSelect: () => patch(menu.project, { status: "finished" }) },
            menu.project.archived
              ? { id: "restore", label: "Restore", icon: ArchiveRestore, onSelect: () => patch(menu.project, { archived: false }) }
              : { id: "archive", label: "Archive", icon: Archive, onSelect: () => patch(menu.project, { archived: true }) },
            { id: "delete", label: "Delete…", icon: Trash2, destructive: true, onSelect: () => setDeleting(menu.project) },
          ]}
        />
      )}

      {creating && (
        <CreateVideoModal
          initialMode={creating.mode}
          templateId={creating.templateId}
          onClose={() => setCreating(null)}
          onBrowseTemplates={() => {
            setCreating(null);
            showTemplates();
          }}
          onCreated={(id) => openEditor(id)}
        />
      )}

      {renaming && (
        <RenameModal
          project={renaming}
          onClose={() => setRenaming(null)}
          onSave={async (name) => {
            await patch(renaming, { name });
            setRenaming(null);
          }}
        />
      )}

      {associating && (
        <ProjectPickerModal
          open
          title={associating.shootportalProjectId ? "Change linked project" : "Link to a ShootPortal project"}
          selectedId={associating.shootportalProjectId}
          allowNone
          onClose={() => setAssociating(null)}
          onSelect={async (projectId) => {
            await patch(associating, { shootportalProjectId: projectId });
            setAssociating(null);
          }}
        />
      )}

      {historyFor && <ExportHistoryModal project={historyFor} onClose={() => setHistoryFor(null)} />}

      <ConfirmDialog
        open={!!deleting}
        onClose={() => setDeleting(null)}
        title="Delete this video project?"
        confirmLabel="Delete project"
        destructive
        busy={busy}
        onConfirm={async () => {
          if (!deleting) return;
          setBusy(true);
          try {
            await api(`/projects/${deleting.id}`, { method: "DELETE" });
            setProjects((list) => list.filter((p) => p.id !== deleting.id));
            setDeleting(null);
          } catch (err) {
            setError(err instanceof Error ? err.message : "Could not delete.");
          } finally {
            setBusy(false);
          }
        }}
      >
        <p className="text-sm text-muted">
          <strong className="text-heading">{deleting?.name}</strong> and its version history will be permanently deleted.
          Videos you already saved to ShootPortal stay in your media library, and footage on your computer is never touched.
        </p>
      </ConfirmDialog>
    </div>
  );
}

function ProjectCard({
  project,
  onOpen,
  onMenu,
}: {
  project: StudioProjectSummary;
  onOpen: () => void;
  onMenu: (el: HTMLElement) => void;
}) {
  const aspect = aspectOf(project.width, project.height);
  const template = getBuiltInTemplate(project.templateId);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition hover:shadow-md">
      <button type="button" onClick={onOpen} className="relative block aspect-video w-full overflow-hidden bg-slate-900 text-left" aria-label={`Open ${project.name}`}>
        {project.thumbnailUrl ? (
          // eslint-disable-next-line @next/next/no-img-element -- signed storage URL, short-lived
          <img src={project.thumbnailUrl} alt="" className="h-full w-full object-cover transition group-hover:scale-[1.02]" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950">
            <Clapperboard className="h-8 w-8 text-slate-500" aria-hidden />
          </div>
        )}
        <span className="absolute left-2 top-2 rounded-md bg-black/60 px-1.5 py-0.5 text-[11px] font-medium text-white">{aspect === "custom" ? `${project.width}×${project.height}` : aspect}</span>
        {project.durationSeconds > 0 && (
          <span className="absolute bottom-2 right-2 rounded-md bg-black/60 px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-white">
            {formatDuration(project.durationSeconds)}
          </span>
        )}
      </button>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <div className="flex items-start justify-between gap-2">
          <button type="button" onClick={onOpen} className="min-w-0 text-left">
            <h3 className="truncate text-sm font-semibold text-heading">{project.name}</h3>
          </button>
          <button
            type="button"
            aria-label={`Actions for ${project.name}`}
            onClick={(e) => onMenu(e.currentTarget)}
            className="-mr-1 rounded-md p-1 text-muted hover:bg-subtle hover:text-heading"
          >
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </div>
        {project.shootportalProjectName && <p className="truncate text-xs text-muted">{project.shootportalProjectName}</p>}
        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-2 text-[11px]">
          <span
            className={cn(
              "rounded-full px-2 py-0.5 font-medium",
              project.status === "finished"
                ? "bg-emerald-100 text-emerald-800 surface-dark:bg-emerald-500/15 surface-dark:text-emerald-200"
                : "bg-subtle text-muted"
            )}
          >
            {project.status === "finished" ? "Finished" : "Draft"}
          </span>
          {template && <span className="rounded-full bg-subtle px-2 py-0.5 text-muted">{template.name}</span>}
          {project.exportCount > 0 && <span className="rounded-full bg-subtle px-2 py-0.5 text-muted">{project.exportCount} export{project.exportCount === 1 ? "" : "s"}</span>}
          {project.openFeedbackCount > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 font-medium text-amber-800 surface-dark:bg-amber-500/15 surface-dark:text-amber-200">
              <MessageSquare className="h-3 w-3" /> {project.openFeedbackCount} comment{project.openFeedbackCount === 1 ? "" : "s"}
            </span>
          )}
          <span className="ml-auto text-muted">Edited {relativeTime(project.updatedAt)}</span>
        </div>
      </div>
    </article>
  );
}

function RenameModal({ project, onClose, onSave }: { project: StudioProjectSummary; onClose: () => void; onSave: (name: string) => Promise<void> }) {
  const [name, setName] = useState(project.name);
  const [saving, setSaving] = useState(false);
  return (
    <Modal
      open
      onClose={onClose}
      title="Rename video"
      footer={
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="accent"
            disabled={!name.trim() || saving}
            onClick={async () => {
              setSaving(true);
              await onSave(name.trim());
              setSaving(false);
            }}
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />} Save
          </Button>
        </div>
      }
    >
      <label className="block text-sm font-medium text-heading" htmlFor="studio-rename">
        Name
      </label>
      <Input id="studio-rename" value={name} maxLength={160} onChange={(e) => setName(e.target.value)} className="mt-1" autoFocus />
    </Modal>
  );
}

function CreateVideoModal({
  initialMode,
  templateId,
  onClose,
  onBrowseTemplates,
  onCreated,
}: {
  initialMode: "quick" | "template" | "blank";
  templateId?: string;
  onClose: () => void;
  onBrowseTemplates: () => void;
  onCreated: (id: string) => void;
}) {
  const ref = parseTemplateRef(templateId);
  const builtIn = ref?.kind === "built-in" ? getBuiltInTemplate(ref.id) : undefined;
  // A saved business template: its name and aspect come from the server.
  const [saved, setSaved] = useState<{ id: string; name: string; aspect: StudioAspect } | null>(null);
  const template = builtIn ?? (saved ? { id: `custom:${saved.id}`, name: saved.name, aspect: saved.aspect, aspects: [saved.aspect] } : undefined);
  const [mode, setMode] = useState(initialMode);
  const [aspect, setAspect] = useState<StudioAspect>(builtIn?.aspect ?? "16:9");
  useEffect(() => {
    if (ref?.kind !== "custom") return;
    let cancelled = false;
    void api<{ template: { id: string; name: string; aspect: StudioAspect } }>(`/templates/${ref.id}`)
      .then(({ template: t }) => {
        if (cancelled) return;
        setSaved({ id: t.id, name: t.name, aspect: t.aspect });
        setAspect(t.aspect);
      })
      .catch(() => !cancelled && setError("That template is no longer available."));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [templateId]);
  const [fps, setFps] = useState<24 | 25 | 30 | 50 | 60>(30);
  const [name, setName] = useState("");
  const [linkProject, setLinkProject] = useState<{ id: string; name: string } | null>(null);
  const [picking, setPicking] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const aspects: StudioAspect[] = template ? template.aspects : ["16:9", "9:16", "1:1", "4:5"];

  const create = async () => {
    setSaving(true);
    setError(null);
    try {
      const data = await api<{ project: { id: string } }>("/projects", {
        method: "POST",
        json: {
          name: name.trim() || undefined,
          creationMode: template || ref?.kind === "custom" ? "template" : mode,
          templateId: template?.id ?? (ref?.kind === "custom" ? `custom:${ref.id}` : null),
          aspect,
          fps,
          shootportalProjectId: linkProject?.id ?? null,
        },
      });
      onCreated(data.project.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create the video.");
      setSaving(false);
    }
  };

  return (
    <>
      <Modal
        open
        onClose={onClose}
        title={template ? `New video from “${template.name}”` : "Create a video"}
        footer={
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs text-muted">You&rsquo;ll choose footage next.</p>
            <div className="flex gap-2">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button variant="accent" onClick={create} disabled={saving || (ref?.kind === "custom" && !saved)}>
                {saving && <Loader2 className="h-4 w-4 animate-spin" />} Continue
              </Button>
            </div>
          </div>
        }
      >
        <div className="space-y-5">
          {!template && (
            <fieldset>
              <legend className="mb-2 text-sm font-medium text-heading">How do you want to start?</legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {METHODS.filter((m) => m.mode !== "template").map((m) => (
                  <label
                    key={m.mode}
                    className={cn(
                      "flex cursor-pointer flex-col gap-1 rounded-xl border p-3 text-sm transition",
                      mode === m.mode ? "border-accent bg-accent-subtle" : "border-border hover:bg-subtle"
                    )}
                  >
                    <input type="radio" name="studio-mode" className="sr-only" checked={mode === m.mode} onChange={() => setMode(m.mode)} />
                    <span className="flex items-center gap-2 font-medium text-heading">
                      <m.icon className="h-4 w-4" /> {m.title}
                    </span>
                    <span className="text-xs text-muted">{m.mode === "quick" ? "Automatic first cut" : "Blank timeline"}</span>
                  </label>
                ))}
                <button
                  type="button"
                  onClick={onBrowseTemplates}
                  className="flex flex-col gap-1 rounded-xl border border-border p-3 text-left text-sm hover:bg-subtle"
                  title="Close this and open the Templates tab"
                >
                  <span className="flex items-center gap-2 font-medium text-heading">
                    <LayoutTemplate className="h-4 w-4" /> Template
                  </span>
                  <span className="text-xs text-muted">Pick from the gallery</span>
                </button>
              </div>
            </fieldset>
          )}

          <fieldset>
            <legend className="mb-2 text-sm font-medium text-heading">Shape</legend>
            <div className="flex flex-wrap gap-2">
              {aspects.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAspect(a)}
                  aria-pressed={aspect === a}
                  className={cn(
                    "flex items-center gap-2 rounded-lg border px-3 py-2 text-sm",
                    aspect === a ? "border-accent bg-accent-subtle text-heading" : "border-border text-muted hover:bg-subtle"
                  )}
                >
                  <span
                    aria-hidden
                    className="inline-block rounded-sm border-2 border-current"
                    style={{ width: STUDIO_ASPECTS[a].width > STUDIO_ASPECTS[a].height ? 18 : 12, height: STUDIO_ASPECTS[a].width > STUDIO_ASPECTS[a].height ? 11 : STUDIO_ASPECTS[a].width === STUDIO_ASPECTS[a].height ? 12 : 16 }}
                  />
                  {STUDIO_ASPECTS[a].label}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted">You can make other shapes (e.g. a vertical reel) from the same edit when you export.</p>
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-heading" htmlFor="studio-new-name">
                Name <span className="font-normal text-muted">(optional)</span>
              </label>
              <Input id="studio-new-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. 42 Ocean Ave — listing video" className="mt-1" />
            </div>
            <div>
              <label className="block text-sm font-medium text-heading" htmlFor="studio-new-fps">
                Frame rate
              </label>
              <select
                id="studio-new-fps"
                value={fps}
                onChange={(e) => setFps(Number(e.target.value) as typeof fps)}
                className="mt-1 h-11 w-full rounded-lg border border-border bg-card px-3 text-sm"
              >
                <option value={24}>24 fps (cinematic)</option>
                <option value={25}>25 fps</option>
                <option value={30}>30 fps (recommended)</option>
                <option value={50}>50 fps</option>
                <option value={60}>60 fps (smooth)</option>
              </select>
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-heading">ShootPortal project</p>
            <div className="mt-1 flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setPicking(true)}>
                <FolderInput className="h-4 w-4" /> {linkProject ? "Change" : "Link a project"}
              </Button>
              <span className="truncate text-sm text-muted">{linkProject?.name ?? "Optional — makes footage and delivery one click."}</span>
            </div>
          </div>
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        </div>
      </Modal>
      {picking && (
        <ProjectPickerModal
          open
          title="Link to a ShootPortal project"
          selectedId={linkProject?.id ?? null}
          allowNone
          onClose={() => setPicking(false)}
          onSelect={(id, project) => {
            setLinkProject(id && project ? { id, name: project.name } : null);
            setPicking(false);
          }}
        />
      )}
    </>
  );
}

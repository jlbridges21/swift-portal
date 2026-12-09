"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ProjectLink } from "@/components/admin/projects-workspace/project-link";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, Calendar, CreditCard, MapPin, Plus, User } from "lucide-react";
import { ProjectCoverImage } from "@/components/projects/project-cover-image";
import { ProjectStorageLabel } from "@/components/admin/project-card-extras";
import {
  formatCardDate,
  ProjectActionsButton,
  type ProjectMenuActions,
  ServicePill,
  StagePill,
  type ClientViewProjectRow,
} from "@/components/admin/client-view/client-view-shared";
import { CLIENT_VIEW_STAGES, STAGE_ACCENTS } from "@/lib/client-view";
import type { ProjectStatus } from "@/lib/constants";
import type { ProjectStorageMap } from "@/lib/project-storage";
import { projectPaymentStatus, type ProjectsSort } from "@/lib/projects-workspace";
import { formatStorageSize } from "@/lib/format-bytes";
import { cn } from "@/lib/utils";
import { SelectCheckbox } from "@/components/admin/projects-workspace/projects-bulk";
import {
  BOARD_FALLBACK_HEIGHT_CLASS,
  BOARD_SCROLLBAR_CLASS,
  BoardScrollArrows,
  COLUMN_SCROLL_CLASS,
  scrollStageIntoView,
  useBoardScroll,
} from "@/components/admin/projects-workspace/board-scroll";

type Move = (project: ClientViewProjectRow, next: ProjectStatus) => void;
type MenuActions = (project: ClientViewProjectRow) => ProjectMenuActions | undefined;

/** Resolve a promise streamed from a Server Component (undefined while loading, null on failure/absent). */
export function useStreamedValue<T>(promise?: Promise<T | null>): T | null | undefined {
  const [value, setValue] = useState<T | null | undefined>(undefined);
  useEffect(() => {
    if (!promise) {
      setValue(null);
      return;
    }
    let live = true;
    // A promise streamed from a Server Component arrives as a React thenable whose
    // .then() returns undefined — never chain .catch(); pass the rejection handler instead.
    promise.then(
      (v) => {
        if (live) setValue(v);
      },
      () => {
        if (live) setValue(null);
      }
    );
    return () => {
      live = false;
    };
  }, [promise]);
  return value;
}

/** Resolve the streamed hero-poster map (undefined while loading). */
export function useHeroUrls(promise?: Promise<Record<string, string | null>>) {
  return useStreamedValue(promise);
}

function heroFor(urls: Record<string, string | null> | null | undefined, id: string): string | null | undefined {
  if (urls === undefined) return undefined;
  return urls ? urls[id] ?? null : null;
}

function PaymentBadge({ project, floating = false }: { project: ClientViewProjectRow; floating?: boolean }) {
  const status = projectPaymentStatus(project);
  if (status !== "pending") return null;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold text-orange-700 surface-dark:text-orange-300",
        floating ? "bg-white/95 shadow-sm surface-dark:bg-card/95" : "bg-orange-50 surface-dark:bg-orange-500/10"
      )}
    >
      <CreditCard className="h-3 w-3" aria-hidden /> Invoice pending
    </span>
  );
}

function Hero({ url, className, sizes }: { url: string | null | undefined; className: string; sizes: string }) {
  if (url === undefined) return <div className={cn("animate-pulse bg-slate-200/80 surface-dark:bg-border/80", className)} />;
  return <ProjectCoverImage src={url} sizes={sizes} className={cn("[&_img]:pointer-events-none", className)} />;
}

// ── Pipeline ────────────────────────────────────────────────────────────────

function PipelineCard({
  project,
  heroUrl,
  storageBytes,
  canOpenClients,
  onMove,
  menuActions,
}: {
  project: ClientViewProjectRow;
  heroUrl: string | null | undefined;
  storageBytes?: Promise<ProjectStorageMap | null>;
  canOpenClients: boolean;
  onMove: Move;
  menuActions?: MenuActions;
}) {
  const date = formatCardDate(project);
  return (
    <article className="group relative overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md">
      <ProjectLink href={`/admin/projects/${project.id}`} className="relative block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent">
        <Hero url={heroUrl} sizes="(max-width: 640px) 70vw, 280px" className="aspect-[16/8] w-full" />
        <div className="space-y-1 px-3 pb-2.5 pt-2.5">
          <h4 className="line-clamp-2 pr-6 text-sm font-semibold leading-snug text-heading group-hover:text-accent">{project.project_name}</h4>
          {project.property_address && project.property_address !== project.project_name ? (
            <p className="flex items-center gap-1.5 text-xs text-muted" title={project.property_address}>
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span className="truncate">{project.property_address}</span>
            </p>
          ) : null}
          {project.clients?.name ? (
            <p className="flex items-center gap-1.5 text-xs text-muted">
              <User className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span className="truncate">{project.clients.name}</span>
            </p>
          ) : null}
          <div className="flex min-w-0 flex-wrap items-center gap-1.5 pt-1">
            <ServicePill service={project.service_type} />
            <PaymentBadge project={project} />
          </div>
          <div className="flex items-center gap-2 pr-8 pt-1 text-xs text-muted">
            <p className="flex min-w-0 items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden />
              {date ? <span className="truncate text-foreground">{date}</span> : <span className="truncate">Not scheduled</span>}
            </p>
            <ProjectStorageLabel projectId={project.id} storage={storageBytes} className="ml-auto text-[11px]" />
          </div>
        </div>
      </ProjectLink>
      <ProjectActionsButton project={project} onMove={onMove} canOpenClients={canOpenClients} actions={menuActions?.(project)} className="absolute bottom-1.5 right-1.5" />
    </article>
  );
}

/**
 * Kanban over the real workflow statuses. Cards inside a column follow the chosen sort;
 * dragging a card only changes its status (same PATCH as before), never a manual position.
 */
export function ProjectsBoard({
  projects,
  heroUrls,
  storageBytes,
  canOpenClients,
  canCreateProject,
  onMove,
  scrollToStatus,
  menuActions,
}: {
  projects: ClientViewProjectRow[];
  heroUrls: Record<string, string | null> | null | undefined;
  storageBytes?: Promise<ProjectStorageMap | null>;
  canOpenClients: boolean;
  canCreateProject: boolean;
  onMove: Move;
  scrollToStatus?: ProjectStatus;
  menuActions?: MenuActions;
}) {
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [overColumn, setOverColumn] = useState<string | null>(null);
  const { scrollerRef, scrollerProps, frameProps, arrowProps, panning } = useBoardScroll();

  useEffect(() => {
    if (!scrollToStatus) return;
    scrollStageIntoView(scrollerRef.current, scrollToStatus);
  }, [scrollToStatus, scrollerRef]);

  return (
    // Fills the rest of the window so the horizontal scrollbar is always on screen; each column
    // scrolls its own cards. Arrows, background drag and drag-near-edge also scroll sideways.
    <div className="relative -mx-4 sm:-mx-6 lg:-mx-8" {...frameProps}>
      <div
        ref={scrollerRef}
        {...scrollerProps}
        className={cn(
          "overflow-x-auto overflow-y-hidden overscroll-x-contain px-4 pb-2 pt-0.5 sm:px-6 lg:px-8",
          BOARD_FALLBACK_HEIGHT_CLASS,
          BOARD_SCROLLBAR_CLASS,
          panning ? "cursor-grabbing select-none" : "md:cursor-grab"
        )}
      >
      <div className="flex h-full min-w-max items-start gap-3">
        {CLIENT_VIEW_STAGES.map((stage) => {
          const items = projects.filter((p) => p.status === stage.value);
          const accent = STAGE_ACCENTS[stage.value];
          const isOver = overColumn === stage.value;
          return (
            <section
              key={stage.value}
              data-stage={stage.value}
              aria-label={`${stage.label}, ${items.length} project${items.length === 1 ? "" : "s"}`}
              onDragOver={(e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = "move";
                setOverColumn(stage.value);
              }}
              onDragLeave={() => setOverColumn(null)}
              onDrop={(e) => {
                e.preventDefault();
                const id = e.dataTransfer.getData("projectId");
                setOverColumn(null);
                setDraggingId(null);
                const project = projects.find((p) => p.id === id);
                if (project && project.status !== stage.value) onMove(project, stage.value);
              }}
              className={cn(
                "flex max-h-full w-[17rem] shrink-0 flex-col rounded-2xl border transition-colors xl:w-[18rem]",
                accent.tint,
                isOver ? "border-accent ring-2 ring-accent/20" : "border-border/70"
              )}
            >
              <header className="flex shrink-0 items-center gap-2 px-3 pb-2 pt-3">
                <span className={cn("h-5 w-1 shrink-0 rounded-full", accent.bar)} aria-hidden />
                <h3 className="min-w-0 flex-1 truncate text-sm font-semibold text-heading" title={stage.label}>
                  {stage.label}
                </h3>
                <span className="shrink-0 rounded-full border border-border bg-card px-2 py-0.5 text-xs font-medium text-muted">{items.length}</span>
              </header>

              <div data-column-scroll="" className={cn("flex flex-col gap-2.5 px-2.5", canCreateProject ? "pb-1" : "pb-2.5", COLUMN_SCROLL_CLASS)}>
                {items.map((project) => (
                  <div
                    key={project.id}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData("projectId", project.id);
                      e.dataTransfer.effectAllowed = "move";
                      setDraggingId(project.id);
                    }}
                    onDragEnd={() => {
                      setDraggingId(null);
                      setOverColumn(null);
                    }}
                    className={cn("cursor-grab active:cursor-grabbing", draggingId === project.id && "opacity-50")}
                  >
                    <PipelineCard
                      project={project}
                      heroUrl={heroFor(heroUrls, project.id)}
                      storageBytes={storageBytes}
                      canOpenClients={canOpenClients}
                      onMove={onMove}
                      menuActions={menuActions}
                    />
                  </div>
                ))}
                {items.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-border/80 bg-card/40 px-3 py-3 text-center text-xs text-muted">
                    {isOver ? "Drop to move here" : "No projects"}
                  </p>
                ) : null}
              </div>
              {canCreateProject ? (
                <div className="shrink-0 px-2.5 pb-2.5">
                  <Link
                    href={`/admin/projects/new?status=${stage.value}`}
                    className="flex h-9 items-center justify-center gap-1.5 rounded-xl text-sm font-medium text-muted transition-colors hover:bg-card/80 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
                  >
                    <Plus className="h-4 w-4" aria-hidden /> Add Project
                  </Link>
                </div>
              ) : null}
            </section>
          );
        })}
      </div>
      </div>
      <BoardScrollArrows {...arrowProps} />
    </div>
  );
}

// ── List ────────────────────────────────────────────────────────────────────

type Column = { label: string; asc?: ProjectsSort; desc?: ProjectsSort; className?: string };

function SortHeader({ col, sort, onSort }: { col: Column; sort: ProjectsSort; onSort: (s: ProjectsSort) => void }) {
  const sortable = col.asc || col.desc;
  const active = sort === col.asc ? "asc" : sort === col.desc ? "desc" : null;
  if (!sortable) return <th className={cn("px-3 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-muted", col.className)}>{col.label}</th>;
  return (
    <th className={cn("px-3 py-2.5 text-left", col.className)} aria-sort={active === "asc" ? "ascending" : active === "desc" ? "descending" : "none"}>
      <button
        type="button"
        onClick={() => onSort(active === "desc" && col.asc ? col.asc : (col.desc ?? col.asc)!)}
        className={cn("inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide hover:text-heading", active ? "text-accent" : "text-muted")}
      >
        {col.label}
        {active === "asc" ? <ArrowUp className="h-3 w-3" aria-hidden /> : active === "desc" ? <ArrowDown className="h-3 w-3" aria-hidden /> : null}
      </button>
    </th>
  );
}

const PAYMENT_LABEL = { paid: "Paid", pending: "Invoice pending", none: "—" } as const;

export function ProjectsList({
  projects,
  heroUrls,
  storage,
  sort,
  onSort,
  canOpenClients,
  onMove,
  selection,
  menuActions,
}: {
  projects: ClientViewProjectRow[];
  heroUrls: Record<string, string | null> | null | undefined;
  /** Resolved media-storage map (undefined while loading, null if it couldn't be measured). */
  storage: ProjectStorageMap | null | undefined;
  sort: ProjectsSort;
  onSort: (s: ProjectsSort) => void;
  canOpenClients: boolean;
  onMove: Move;
  /** Checkbox column (omit to hide it). "Select all" covers the rows shown — never more. */
  selection?: {
    selected: Set<string>;
    toggle: (id: string, range: boolean) => void;
    toggleAll: () => void;
  };
  /** Extra ··· items per row (Hide / Restore). */
  menuActions?: MenuActions;
}) {
  const router = useRouter();
  const selectedShown = selection ? projects.filter((p) => selection.selected.has(p.id)).length : 0;
  const headerState: boolean | "mixed" = selectedShown === 0 ? false : selectedShown === projects.length ? true : "mixed";
  const updated = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" });
  const columns: Column[] = [
    { label: "Project", asc: "name_asc", desc: "name_desc", className: "w-auto" },
    { label: "Client", className: "hidden w-[15%] lg:table-cell" },
    { label: "Service", className: "hidden w-[11%] xl:table-cell" },
    { label: "Status", className: "hidden w-[16%] md:table-cell" },
    { label: "Shoot date", asc: "shoot_asc", desc: "shoot_desc", className: "hidden w-[13%] sm:table-cell" },
    { label: "Payment", className: "hidden w-[11%] lg:table-cell" },
    { label: "Size", asc: "size_asc", desc: "size_desc", className: "hidden w-[8%] xl:table-cell" },
    { label: "Updated", desc: "updated", className: "hidden w-[10%] xl:table-cell" },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <table className="w-full table-fixed text-sm">
        <thead className="border-b border-border bg-subtle/60">
          <tr>
            {selection ? (
              <th className="w-11 pl-1.5 pr-0 sm:w-12 sm:pl-2">
                <SelectCheckbox
                  checked={headerState}
                  onToggle={selection.toggleAll}
                  label={headerState === true ? "Deselect all shown projects" : `Select all ${projects.length.toLocaleString()} shown projects`}
                />
              </th>
            ) : null}
            {columns.map((c) => (
              <SortHeader key={c.label} col={c} sort={sort} onSort={onSort} />
            ))}
            <th className="w-12 px-2" aria-label="Actions" />
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {projects.map((p) => {
            const date = formatCardDate(p);
            const pay = projectPaymentStatus(p);
            const isSelected = selection?.selected.has(p.id) ?? false;
            return (
              <tr
                key={p.id}
                onClick={() => router.push(`/admin/projects/${p.id}`)}
                aria-selected={selection ? isSelected : undefined}
                className={cn("cursor-pointer transition-colors", isSelected ? "bg-accent/[0.07] hover:bg-accent/10" : "hover:bg-subtle/60")}
              >
                {selection ? (
                  <td className="pl-1.5 pr-0 sm:pl-2" onClick={(e) => e.stopPropagation()}>
                    <SelectCheckbox checked={isSelected} onToggle={(e) => selection.toggle(p.id, e.shiftKey)} label={`Select ${p.project_name}`} />
                  </td>
                ) : null}
                <td className="px-3 py-2.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <Hero url={heroFor(heroUrls, p.id)} sizes="72px" className="hidden h-11 w-16 shrink-0 rounded-lg sm:block" />
                    <div className="min-w-0">
                      <ProjectLink href={`/admin/projects/${p.id}`} onClick={(e) => e.stopPropagation()} className="relative block truncate font-semibold text-heading hover:text-accent">
                        {p.project_name}
                      </ProjectLink>
                      <p className="truncate text-xs text-muted">{p.property_address || p.clients?.name || "—"}</p>
                      <div className="mt-1 md:hidden">
                        <StagePill status={p.status} />
                      </div>
                    </div>
                  </div>
                </td>
                <td className="hidden truncate px-3 py-2.5 text-muted lg:table-cell">{p.clients?.name ?? "—"}</td>
                <td className="hidden px-3 py-2.5 xl:table-cell">
                  <ServicePill service={p.service_type} />
                </td>
                <td className="hidden px-3 py-2.5 md:table-cell">
                  <StagePill status={p.status} />
                </td>
                <td className="hidden truncate px-3 py-2.5 text-muted sm:table-cell">{date ?? "Not scheduled"}</td>
                <td className={cn("hidden px-3 py-2.5 text-xs lg:table-cell", pay === "pending" ? "font-semibold text-orange-600" : pay === "paid" ? "text-emerald-700 surface-dark:text-emerald-300" : "text-muted")}>
                  {PAYMENT_LABEL[pay]}
                </td>
                <td className="hidden px-3 py-2.5 xl:table-cell">
                  <SizeCell bytes={storage === undefined ? undefined : storage ? storage[p.id] ?? 0 : null} />
                </td>
                <td className="hidden truncate px-3 py-2.5 text-xs text-muted xl:table-cell">{updated.format(new Date(p.updated_at))}</td>
                <td className="px-2 py-2.5" onClick={(e) => e.stopPropagation()}>
                  <ProjectActionsButton project={p} onMove={onMove} canOpenClients={canOpenClients} actions={menuActions?.(p)} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** undefined = still loading (skeleton); null = couldn't be measured. */
function SizeCell({ bytes }: { bytes: number | null | undefined }) {
  if (bytes === undefined) return <span aria-hidden className="inline-block h-3 w-12 animate-pulse rounded bg-slate-200/80 surface-dark:bg-border/80" />;
  if (bytes === null) return <span className="text-xs text-muted">—</span>;
  const label = bytes > 0 ? formatStorageSize(bytes) : "0 MB";
  return (
    <span className={cn("whitespace-nowrap text-xs tabular-nums text-muted", bytes === 0 && "opacity-70")} title={`Media storage: ${label}`}>
      {label}
    </span>
  );
}

// ── Grid ────────────────────────────────────────────────────────────────────

export function ProjectsGrid({
  projects,
  heroUrls,
  storageBytes,
  canOpenClients,
  onMove,
  menuActions,
}: {
  projects: ClientViewProjectRow[];
  heroUrls: Record<string, string | null> | null | undefined;
  storageBytes?: Promise<ProjectStorageMap | null>;
  canOpenClients: boolean;
  onMove: Move;
  menuActions?: MenuActions;
}) {
  return (
    <ul className="grid min-w-0 grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
      {projects.map((p) => {
        const date = formatCardDate(p);
        return (
          <li key={p.id} className="min-w-0">
            <article className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md">
              <ProjectLink href={`/admin/projects/${p.id}`} className="relative block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent">
                <div className="relative">
                  <Hero url={heroFor(heroUrls, p.id)} sizes="(min-width: 1536px) 18vw, (min-width: 1024px) 30vw, 90vw" className="aspect-[16/10] w-full" />
                  <span className="absolute left-2 top-2">
                    <StagePill status={p.status} className="bg-card/95 shadow-sm" />
                  </span>
                  <span className="absolute right-2 top-2">
                    <PaymentBadge project={p} floating />
                  </span>
                </div>
                <div className="space-y-1 px-3.5 pb-3 pt-2.5">
                  <h3 className="truncate pr-6 text-sm font-semibold text-heading group-hover:text-accent" title={p.project_name}>
                    {p.project_name}
                  </h3>
                  <p className="flex items-center gap-1.5 truncate text-xs text-muted">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
                    <span className="truncate">{p.property_address || "—"}</span>
                  </p>
                  {p.clients?.name ? (
                    <p className="flex items-center gap-1.5 text-xs text-muted">
                      <User className="h-3.5 w-3.5 shrink-0" aria-hidden />
                      <span className="truncate">{p.clients.name}</span>
                    </p>
                  ) : null}
                  <div className="flex min-w-0 items-center gap-2 pr-8 pt-1">
                    <ServicePill service={p.service_type} />
                    <span className="flex min-w-0 items-center gap-1 text-xs text-muted">
                      <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden />
                      <span className="truncate">{date ?? "Not scheduled"}</span>
                    </span>
                  </div>
                  <ProjectStorageLabel projectId={p.id} storage={storageBytes} className="block text-[11px]" />
                </div>
              </ProjectLink>
              <ProjectActionsButton project={p} onMove={onMove} canOpenClients={canOpenClients} actions={menuActions?.(p)} className="absolute bottom-2 right-2" />
            </article>
          </li>
        );
      })}
    </ul>
  );
}

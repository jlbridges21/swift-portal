"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PROJECT_STATUSES, getStatusLabel, normalizeStatus, type ProjectStatus } from "@/lib/constants";
import { formatShootDateTime } from "@/lib/scheduling";
import type { PipelineProjectRow, PipelineStageParam } from "@/lib/admin-project-pipeline";
import { GripVertical, ExternalLink, Calendar, CreditCard, ChevronLeft, ChevronRight, X } from "lucide-react";
import { toast } from "sonner";
import { ProjectHeroBand, ProjectStorageLabel } from "@/components/admin/project-card-extras";
import {
  BOARD_FALLBACK_HEIGHT_CLASS,
  BOARD_SCROLLBAR_CLASS,
  BoardScrollArrows,
  COLUMN_SCROLL_CLASS,
  scrollStageIntoView,
  useBoardScroll,
} from "@/components/admin/projects-workspace/board-scroll";
import { cn } from "@/lib/utils";
import type { ProjectStorageMap } from "@/lib/project-storage";

interface ProjectPipelineProps {
  projects: PipelineProjectRow[];
  stage?: PipelineStageParam | null;
  stageLabel?: string;
  scrollToStatus?: ProjectStatus;
  filteredCount?: number | null;
  /** Card hero posters, streamed from the server (same images as Client View). */
  heroUrls?: Promise<Record<string, string | null>>;
  /** Per-project media storage, streamed from the server. */
  storageBytes?: Promise<ProjectStorageMap | null>;
}

export function ProjectPipeline({
  projects: initialProjects,
  stage = null,
  stageLabel,
  scrollToStatus,
  filteredCount,
  heroUrls,
  storageBytes,
}: ProjectPipelineProps) {
  const router = useRouter();
  // Classic page has py-8 below the board.
  const { scrollerRef: scrollRef, scrollerProps, frameProps, arrowProps, panning } = useBoardScroll({ bottomGap: 40 });
  const [projects, setProjects] = useState(
    initialProjects.map((p) => ({ ...p, status: normalizeStatus(p.status) }))
  );
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [overColumn, setOverColumn] = useState<string | null>(null);
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setProjects(initialProjects.map((p) => ({ ...p, status: normalizeStatus(p.status) })));
  }, [initialProjects]);

  useEffect(() => {
    if (!scrollToStatus) return;
    scrollStageIntoView(scrollRef.current, scrollToStatus);
  }, [scrollToStatus, projects.length, scrollRef]);

  const columns = PROJECT_STATUSES;

  function projectsInColumn(status: string) {
    return projects.filter((p) => p.status === status);
  }

  function toggleCollapsed(status: string) {
    setCollapsed((prev) => ({ ...prev, [status]: !prev[status] }));
  }

  async function updateStatus(projectId: string, newStatus: string) {
    const prev = projects;
    setProjects((list) =>
      list.map((p) => (p.id === projectId ? { ...p, status: newStatus as PipelineProjectRow["status"] } : p))
    );

    const res = await fetch("/api/projects", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ id: projectId, status: newStatus }),
    });

    if (!res.ok) {
      setProjects(prev);
      toast.error("Failed to update status");
      return;
    }

    toast.success(`Moved to ${getStatusLabel(newStatus)}`);
    router.refresh();
  }

  function handleDragStart(e: React.DragEvent, projectId: string) {
    e.dataTransfer.setData("projectId", projectId);
    e.dataTransfer.effectAllowed = "move";
    setDraggingId(projectId);
  }

  function handleDragEnd() {
    setDraggingId(null);
    setOverColumn(null);
  }

  function handleDragOver(e: React.DragEvent, status: string) {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setOverColumn(status);
  }

  function handleDrop(e: React.DragEvent, status: string) {
    e.preventDefault();
    const projectId = e.dataTransfer.getData("projectId");
    setOverColumn(null);
    setDraggingId(null);
    if (!projectId) return;

    const project = projects.find((p) => p.id === projectId);
    if (project && project.status !== status) {
      updateStatus(projectId, status);
    }
  }

  return (
    <div className="space-y-4">
      {stage && stageLabel ? (
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-accent/30 bg-accent/5 px-4 py-3">
          <Badge className="border border-accent/40 bg-white surface-dark:bg-card text-heading">
            Showing: {stageLabel}
            {typeof filteredCount === "number" ? ` (${filteredCount})` : ` (${projects.length})`}
          </Badge>
          <Link href="/admin/projects">
            <Button variant="ghost" size="sm" className="min-h-9 gap-1 text-muted">
              <X className="h-3.5 w-3.5" />
              Clear filter
            </Button>
          </Link>
        </div>
      ) : null}

      {/* Fills the rest of the window so the horizontal scrollbar stays on screen; each column
          scrolls its own cards. Arrows, background drag and drag-near-edge also scroll sideways. */}
      <div className="relative -mx-1" {...frameProps}>
      <div
        ref={scrollRef}
        {...scrollerProps}
        className={cn(
          "overflow-x-auto overflow-y-hidden overscroll-x-contain px-1 pb-2 pt-0.5",
          BOARD_FALLBACK_HEIGHT_CLASS,
          BOARD_SCROLLBAR_CLASS,
          panning ? "cursor-grabbing select-none" : "md:cursor-grab"
        )}
      >
        <div className="flex h-full gap-3 min-w-max">
          {columns.map((col) => {
            const items = projectsInColumn(col.value);
            const isOver = overColumn === col.value;
            const isCollapsed = collapsed[col.value] ?? false;

            return (
              <div
                key={col.value}
                data-stage={col.value}
                className={`flex min-h-0 shrink-0 flex-col rounded-xl border bg-slate-50/80 surface-dark:bg-subtle/80 transition-all ${
                  isCollapsed ? "w-[4.5rem]" : "w-64"
                } ${isOver ? "border-accent bg-accent/5" : "border-border"}`}
                onDragOver={(e) => handleDragOver(e, col.value)}
                onDragLeave={() => setOverColumn(null)}
                onDrop={(e) => handleDrop(e, col.value)}
              >
                {isCollapsed ? (
                  <div className="flex flex-col items-center gap-2 px-1 py-3">
                    <button
                      type="button"
                      onClick={() => toggleCollapsed(col.value)}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted hover:bg-white surface-dark:hover:bg-card hover:text-heading"
                      aria-label={`Expand ${col.label}`}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <span
                      className="rounded-full bg-white surface-dark:bg-card px-2 py-0.5 text-xs font-medium text-muted shadow-sm"
                      title={`${col.label}: ${items.length}`}
                    >
                      {items.length}
                    </span>
                  </div>
                ) : (
                  <>
                    <div className="flex shrink-0 items-center justify-between border-b border-border px-2 py-2.5 gap-1">
                      <button
                        type="button"
                        onClick={() => toggleCollapsed(col.value)}
                        className="flex min-h-8 min-w-8 shrink-0 items-center justify-center rounded-md text-muted hover:bg-white surface-dark:hover:bg-card hover:text-heading"
                        aria-label={`Collapse ${col.label}`}
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <h3 className="min-w-0 flex-1 text-xs font-semibold text-heading leading-tight truncate">
                        {col.label}
                      </h3>
                      <span className="rounded-full bg-white surface-dark:bg-card px-2 py-0.5 text-xs font-medium text-muted shadow-sm shrink-0">
                        {items.length}
                      </span>
                    </div>
                  <div data-column-scroll="" className={cn("flex flex-col gap-2 p-2", COLUMN_SCROLL_CLASS)}>
                    {items.map((project) => (
                      <div
                        key={project.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, project.id)}
                        onDragEnd={handleDragEnd}
                        className={`cursor-grab active:cursor-grabbing ${
                          draggingId === project.id ? "opacity-50" : ""
                        }`}
                      >
                        <Card className="overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                          {heroUrls ? (
                            <Link
                              href={`/admin/projects/${project.id}`}
                              tabIndex={-1}
                              aria-hidden
                              className="block border-b border-border"
                            >
                              <ProjectHeroBand
                                projectId={project.id}
                                heroUrls={heroUrls}
                                className="aspect-[16/7] w-full"
                              />
                            </Link>
                          ) : null}
                          <CardContent className="p-3 space-y-2">
                            <div className="flex gap-1.5">
                              <GripVertical className="h-3.5 w-3.5 shrink-0 text-muted mt-0.5" />
                              <div className="min-w-0 flex-1">
                                <Link
                                  href={`/admin/projects/${project.id}`}
                                  className="font-medium text-xs text-heading hover:text-accent line-clamp-2"
                                >
                                  {project.project_name}
                                </Link>
                                <p className="text-[10px] text-muted mt-0.5 line-clamp-1">{project.property_address}</p>
                                <p className="text-[10px] text-muted">{project.clients?.name}</p>
                                <p className="text-[10px] text-muted">{project.service_type}</p>
                              </div>
                            </div>
                            {project.pendingPayment && (
                              <p className="text-[10px] text-orange-600 flex items-center gap-1">
                                <CreditCard className="h-3 w-3" /> Invoice pending
                              </p>
                            )}
                            {(() => {
                              const shootWhen =
                                project.confirmedShootAt ??
                                (project.shoot_date ? `${project.shoot_date}T09:00:00.000Z` : null);
                              return shootWhen ? (
                                <p className="text-[10px] text-blue-600 flex items-center gap-1">
                                  <Calendar className="h-3 w-3" />{" "}
                                  {formatShootDateTime(shootWhen, {
                                    month: "short",
                                    day: "numeric",
                                    hour: "numeric",
                                    minute: "2-digit",
                                  })}
                                </p>
                              ) : null;
                            })()}
                            {project.recentActivity && (
                              <p className="text-[10px] text-muted line-clamp-2 border-t border-border pt-1.5">
                                {project.recentActivity}
                              </p>
                            )}
                            <div className="flex items-center gap-2">
                              <Link href={`/admin/projects/${project.id}`} className="min-w-0 flex-1">
                                <Button variant="ghost" size="sm" className="h-6 w-full text-[10px]">
                                  <ExternalLink className="h-3 w-3" /> Open
                                </Button>
                              </Link>
                              <ProjectStorageLabel
                                projectId={project.id}
                                storage={storageBytes}
                                className="pr-0.5"
                              />
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    ))}

                    {items.length === 0 && (
                      <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-border py-6 text-[10px] text-muted">
                        {stage ? "No matches" : "Drop here"}
                      </div>
                    )}
                  </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <BoardScrollArrows {...arrowProps} />
      </div>
    </div>
  );
}

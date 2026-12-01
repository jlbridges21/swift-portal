"use client";

import type { ActivityLog } from "@/lib/types";
import { getActivityDisplay, getClientActivityDisplay } from "@/lib/activity-display";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { History, Loader2, Mail } from "lucide-react";
import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import { EmailHtmlFrame } from "@/components/admin/email-html-frame";
import { cn } from "@/lib/utils";
import { useHydrated, viewerDateArgs } from "@/lib/use-hydrated";
import { ACTIVITY_PAGE_SIZE, usePaginatedActivities } from "@/lib/use-paginated-activities";

interface ProjectActivityTimelineProps {
  activities: ActivityLog[];
  className?: string;
  clientMode?: boolean;
  onRevisionClick?: (revisionId: string) => void;
  /** Entries shown at first and added per "Load More" (default 10). */
  pageSize?: number;
  /** Render without the card shell and title (when the caller already provides one). */
  bare?: boolean;
  /** Admin view: show "Preview email" on email rows (the exact email the client received). */
  emailPreviewProjectId?: string;
}

type EmailPreviewState =
  | { status: "loading" }
  | { status: "ready"; subject: string; html: string; from: string | null; to: string | null }
  | { status: "error"; message: string };

function sentEmailId(log: ActivityLog): string | null {
  const id = log.metadata?.resendEmailId;
  return log.activity_type.startsWith("email_") && typeof id === "string" && id ? id : null;
}

export function ProjectActivityTimeline({
  activities,
  className,
  clientMode = false,
  onRevisionClick,
  pageSize = ACTIVITY_PAGE_SIZE,
  bare = false,
  emailPreviewProjectId,
}: ProjectActivityTimelineProps) {
  const [emailPreview, setEmailPreview] = useState<EmailPreviewState | null>(null);

  async function openEmailPreview(emailId: string) {
    if (!emailPreviewProjectId) return;
    setEmailPreview({ status: "loading" });
    try {
      const res = await fetch(
        `/api/projects/${emailPreviewProjectId}/email-preview?emailId=${encodeURIComponent(emailId)}`,
        { credentials: "include" }
      );
      const data = (await res.json().catch(() => ({}))) as {
        subject?: string;
        html?: string;
        from?: string | null;
        to?: string | null;
        error?: string;
      };
      if (!res.ok || !data.html) {
        setEmailPreview({ status: "error", message: data.error || "This email can't be previewed." });
        return;
      }
      setEmailPreview({
        status: "ready",
        subject: data.subject ?? "",
        html: data.html,
        from: data.from ?? null,
        to: data.to ?? null,
      });
    } catch {
      setEmailPreview({ status: "error", message: "This email can't be previewed right now." });
    }
  }

  const { visible, hasMore, allShown, loadMore } = usePaginatedActivities(activities, pageSize);
  // Same text on the server and the hydration pass; viewer's own zone right after (no #418).
  const { timeZone } = viewerDateArgs(useHydrated());

  function displayFor(log: ActivityLog) {
    return clientMode
      ? getClientActivityDisplay(log.activity_type, log.description)
      : getActivityDisplay(log.activity_type, log.description);
  }

  const content = (
    <>
        {visible.length === 0 ? (
          <p className="text-sm text-muted text-center py-6">Activity will appear here as your project progresses.</p>
        ) : (
          <>
            <div className="relative">
              <div className="absolute left-[15px] top-2 bottom-2 w-px bg-border" />
              <ul className="space-y-0">
                {visible.map((log, index) => {
                  const { icon, description } = displayFor(log);
                  const isLast = index === visible.length - 1;
                  const revisionId = log.metadata?.revisionId as string | undefined;
                  const isRevision = log.activity_type === "revision_requested" && revisionId && onRevisionClick;

                  return (
                    <li key={`timeline-${log.id}`} className={cn("relative flex gap-4 pl-0", !isLast && "pb-6")}>
                      <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white surface-dark:bg-card border border-border text-sm shadow-sm">
                        {icon}
                      </div>
                      <div className="min-w-0 flex-1 pt-0.5">
                        {isRevision ? (
                          <button
                            type="button"
                            onClick={() => onRevisionClick(revisionId)}
                            className="text-sm font-medium text-accent hover:underline text-left leading-snug"
                          >
                            {description} — View request →
                          </button>
                        ) : (
                          <p className="text-sm font-medium text-foreground leading-snug">{description}</p>
                        )}
                        {!clientMode && emailPreviewProjectId && sentEmailId(log) ? (
                          <button
                            type="button"
                            onClick={() => void openEmailPreview(sentEmailId(log)!)}
                            className="mt-1 inline-flex min-h-8 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-xs font-medium text-accent hover:bg-accent-subtle"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            Preview email
                          </button>
                        ) : null}
                        <p className="text-xs text-muted mt-1">
                          {new Date(log.created_at).toLocaleString("en-US", {
                            timeZone,
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                            hour: "numeric",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
            {hasMore && (
              <Button type="button" variant="outline" className="mt-4 w-full min-h-11" onClick={loadMore}>
                {pageSize === ACTIVITY_PAGE_SIZE ? "Load 10 More" : "Load More"}
              </Button>
            )}
            {allShown && activities.length > pageSize && (
              <p className="mt-4 text-center text-xs text-muted">All activities shown</p>
            )}
          </>
        )}
      <Modal
        open={emailPreview !== null}
        onClose={() => setEmailPreview(null)}
        title="Email preview"
        className="sm:max-w-3xl"
      >
        {emailPreview?.status === "loading" ? (
          <div className="flex h-64 items-center justify-center text-muted">
            <Loader2 className="h-5 w-5 animate-spin" />
          </div>
        ) : emailPreview?.status === "error" ? (
          <p className="py-8 text-center text-sm text-muted">{emailPreview.message}</p>
        ) : emailPreview?.status === "ready" ? (
          <div className="pb-4">
            <div className="mb-3 space-y-0.5 rounded-lg border border-border bg-card px-3 py-2 text-xs text-muted">
              {emailPreview.from ? (
                <p className="truncate">
                  <span className="font-medium text-foreground">From:</span> {emailPreview.from}
                </p>
              ) : null}
              {emailPreview.to ? (
                <p className="truncate">
                  <span className="font-medium text-foreground">To:</span> {emailPreview.to}
                </p>
              ) : null}
              <p className="truncate">
                <span className="font-medium text-foreground">Subject:</span> {emailPreview.subject}
              </p>
            </div>
            <EmailHtmlFrame html={emailPreview.html} title={emailPreview.subject || "Sent email"} />
          </div>
        ) : null}
      </Modal>
    </>
  );

  if (bare) {
    return (
      <div id="activity" className={className}>
        {content}
      </div>
    );
  }

  return (
    <Card className={className} id="activity">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <History className="h-5 w-5 text-accent" />
          Project Activity
        </CardTitle>
      </CardHeader>
      <CardContent>{content}</CardContent>
    </Card>
  );
}

"use client";

import Link from "next/link";
import { CheckCircle2, CircleSlash, CornerDownRight, Flag, LogIn, LogOut, Mail, MousePointerClick, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { ActivityEvent } from "@/lib/lifecycle/console-data";
import { consoleDateTime } from "@/lib/platform-time";
import { reasonLabel } from "@/components/platform/automations/labels";
import { useOpenPlatformEmail } from "@/components/platform/emails/sent-email-modal";

const KIND: Record<string, { icon: ReactNode; tone: string }> = {
  entered: { icon: <LogIn className="h-3.5 w-3.5" />, tone: "bg-emerald-50 text-emerald-700" },
  sent: { icon: <Mail className="h-3.5 w-3.5" />, tone: "bg-indigo-50 text-indigo-700" },
  clicked: { icon: <MousePointerClick className="h-3.5 w-3.5" />, tone: "bg-sky-50 text-sky-700" },
  skipped: { icon: <CircleSlash className="h-3.5 w-3.5" />, tone: "bg-amber-50 text-amber-700" },
  failed: { icon: <TriangleAlert className="h-3.5 w-3.5" />, tone: "bg-red-50 text-red-700" },
  branched: { icon: <CornerDownRight className="h-3.5 w-3.5" />, tone: "bg-violet-50 text-violet-700" },
  goal: { icon: <Flag className="h-3.5 w-3.5" />, tone: "bg-emerald-100 text-emerald-800" },
  completed: { icon: <CheckCircle2 className="h-3.5 w-3.5" />, tone: "bg-slate-100 text-slate-700" },
  exited: { icon: <LogOut className="h-3.5 w-3.5" />, tone: "bg-slate-100 text-slate-700" },
};

/** One plain-English line for an event. */
export function eventText(e: ActivityEvent): string {
  switch (e.kind) {
    case "entered":
      return "Entered the sequence";
    case "sent":
      return `Sent ${e.stepName}`;
    case "clicked":
      return `Clicked a link in ${e.stepName}`;
    case "skipped":
      return `Skipped ${e.stepName}: ${reasonLabel(e.reason)}`;
    case "failed":
      return `${e.reason === "bounced" ? "Bounced" : e.reason === "complained" ? "Marked as spam" : "Couldn't send"} ${e.stepName}${e.reason && e.reason !== "bounced" && e.reason !== "complained" ? `: ${reasonLabel(e.reason)}` : ""}`;
    case "branched":
      return `${e.stepName} ${e.result ? (e.result === "yes" ? "Yes" : e.result === "no" ? "No" : e.result === "event" ? "It happened" : e.result === "timeout" ? "Timed out" : e.result) : ""}`.trim();
    case "goal":
      return "Reached the goal";
    case "completed":
      return "Finished the sequence";
    case "exited":
      return `Left the sequence: ${reasonLabel(e.reason)}`;
    default:
      return `${e.kind} ${e.stepName}`;
  }
}

/**
 * Event list used by the step panel, the Activity tab and a person's journey. `showSubject` adds
 * the account name (click opens its journey); `showSequence` adds the sequence name.
 */
export function ActivityFeed({
  events,
  showSubject = true,
  showSequence = false,
  onOpenSubject,
  empty = "Nothing has happened here yet.",
}: {
  events: ActivityEvent[];
  showSubject?: boolean;
  showSequence?: boolean;
  onOpenSubject?: (id: string) => void;
  empty?: string;
}) {
  const open = useOpenPlatformEmail();
  if (!events.length) return <p className="rounded-lg border border-dashed border-border px-4 py-8 text-center text-sm text-muted">{empty}</p>;
  return (
    <ol className="divide-y divide-border rounded-lg border border-border bg-card">
      {events.map((e) => {
        const k = KIND[e.kind] ?? KIND.completed;
        return (
          <li key={e.id} className="flex items-start gap-3 px-3 py-2.5">
            <span className={cn("mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full", k.tone)} aria-hidden>
              {k.icon}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-heading">
                {showSubject ? (
                  onOpenSubject ? (
                    <button type="button" onClick={() => onOpenSubject(e.subject.id)} className="mr-1 font-medium text-accent hover:underline">
                      {e.subject.name}
                    </button>
                  ) : e.subject.href ? (
                    <Link href={e.subject.href} className="mr-1 font-medium text-accent hover:underline">
                      {e.subject.name}
                    </Link>
                  ) : (
                    <span className="mr-1 font-medium">{e.subject.name}</span>
                  )
                ) : null}
                <span className={showSubject ? "text-muted" : undefined}>{eventText(e)}</span>
              </p>
              {e.kind === "sent" && e.subjectLine ? <p className="truncate text-xs text-muted">&ldquo;{e.subjectLine}&rdquo;{e.recipient ? ` to ${e.recipient}` : ""}</p> : null}
              <p className="text-xs text-muted">
                {consoleDateTime(e.at)} CT{showSequence ? ` · ${e.sequenceName}` : ""}
              </p>
            </div>
            {e.previewKey && open ? (
              <button
                type="button"
                onClick={() => open(e.previewKey!)}
                className="inline-flex min-h-8 shrink-0 items-center gap-1 rounded-md border border-border bg-card px-2 text-xs font-medium text-accent hover:bg-accent-subtle"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden />
                View email
              </button>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}

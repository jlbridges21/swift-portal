"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, Loader2, X } from "lucide-react";
import type { SubjectJourney } from "@/lib/lifecycle/console-data";
import { ConsoleBadge } from "@/components/platform/console/status-badge";
import { consoleDate, consoleDateTime } from "@/lib/platform-time";
import type { ConsoleTone } from "@/lib/platform-labels";
import { ActivityFeed } from "@/components/platform/automations/activity-feed";
import { reasonLabel } from "@/components/platform/automations/labels";

export const ENROLLMENT_STATUS: Record<string, { label: string; tone: ConsoleTone }> = {
  active: { label: "In progress", tone: "info" },
  goal: { label: "Goal reached", tone: "good" },
  completed: { label: "Finished", tone: "neutral" },
  exited: { label: "Left early", tone: "warn" },
};

type State = { status: "loading" } | { status: "ready"; data: SubjectJourney } | { status: "error"; message: string };

/**
 * One account's journey across every sequence, in a panel from the right (full screen on
 * phones): what it is in now, each sequence it went through and every event in order, with the
 * exact email for each send.
 */
export function JourneyDrawer({ subjectId, onClose }: { subjectId: string | null; onClose: () => void }) {
  const [state, setState] = useState<State>({ status: "loading" });
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!subjectId) return;
    const controller = new AbortController();
    setState({ status: "loading" });
    fetch(`/api/platform/automations/journey/${subjectId}`, { credentials: "include", cache: "no-store", signal: controller.signal })
      .then(async (res) => {
        const data = (await res.json().catch(() => null)) as (SubjectJourney & { error?: string }) | null;
        if (!res.ok || !data || data.error) setState({ status: "error", message: data?.error || "Couldn't load this account's journey." });
        else setState({ status: "ready", data });
      })
      .catch((err: Error) => {
        if (err.name !== "AbortError") setState({ status: "error", message: "Couldn't load this account's journey right now." });
      });
    return () => controller.abort();
  }, [subjectId]);

  useEffect(() => {
    if (!subjectId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && document.querySelectorAll('[role="dialog"][aria-modal="true"]').length <= 1) onClose();
    };
    document.addEventListener("keydown", onKey);
    panelRef.current?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [subjectId, onClose]);

  if (!subjectId || typeof document === "undefined") return null;
  const data = state.status === "ready" ? state.data : null;

  return createPortal(
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label="Account journey">
      <button type="button" className="absolute inset-0 bg-slate-950/40" aria-label="Close" onClick={onClose} />
      <div ref={panelRef} tabIndex={-1} className="absolute inset-y-0 right-0 flex w-full flex-col bg-card shadow-2xl outline-none sm:w-[34rem] sm:max-w-[94vw]">
        <header className="flex items-start gap-3 border-b border-border px-5 py-4">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Journey</p>
            <h2 className="truncate text-base font-semibold text-heading">{data?.subject.name ?? "Loading…"}</h2>
            {data?.subject.href ? (
              <Link href={data.subject.href} className="mt-0.5 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
                Open {data.subject.type === "partner" ? "partner" : "business"} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            ) : null}
          </div>
          <button type="button" onClick={onClose} className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted hover:bg-subtle hover:text-heading" aria-label="Close panel">
            <X className="h-5 w-5" aria-hidden />
          </button>
        </header>

        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-5 py-4">
          {state.status === "loading" ? (
            <div className="flex h-40 items-center justify-center text-muted">
              <Loader2 className="h-5 w-5 animate-spin" aria-label="Loading" />
            </div>
          ) : state.status === "error" ? (
            <p className="text-sm text-muted">{state.message}</p>
          ) : data ? (
            <>
              {data.facts ? (
                <div className="flex flex-wrap gap-1.5">
                  {data.facts.subscriptionStatus ? <ConsoleBadge tone="neutral">{data.facts.subscriptionStatus.replace(/_/g, " ")}</ConsoleBadge> : null}
                  {data.facts.trialEndsAt ? <ConsoleBadge tone="info">Trial ends {consoleDate(data.facts.trialEndsAt)}</ConsoleBadge> : null}
                  {data.facts.compedUntil ? <ConsoleBadge tone="accent">Comped</ConsoleBadge> : null}
                  {data.facts.suppressed ? <ConsoleBadge tone="warn">Lifecycle emails off</ConsoleBadge> : null}
                  {data.facts.unsubscribedAt ? (
                    <ConsoleBadge tone="bad">Unsubscribed {consoleDate(data.facts.unsubscribedAt)}</ConsoleBadge>
                  ) : data.facts.tips === false || data.facts.offers === false ? (
                    <ConsoleBadge tone="warn">{data.facts.tips === false ? "Tips off" : "Offers off"}</ConsoleBadge>
                  ) : null}
                  {data.facts.email ? <span className="text-xs text-muted">{data.facts.email}</span> : null}
                </div>
              ) : null}

              <section aria-label="Sequences">
                <h3 className="mb-2 text-sm font-semibold text-heading">Sequences</h3>
                {data.enrollments.length ? (
                  <ul className="divide-y divide-border rounded-lg border border-border">
                    {data.enrollments.map((e) => {
                      const st = ENROLLMENT_STATUS[e.status] ?? ENROLLMENT_STATUS.completed;
                      return (
                        <li key={e.enrollmentId} className="px-3 py-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <Link href={`/platform/automations/${e.sequenceKey}`} className="truncate text-sm font-medium text-accent hover:underline">
                              {e.sequenceName}
                            </Link>
                            <ConsoleBadge tone={st.tone}>{st.label}</ConsoleBadge>
                          </div>
                          <p className="mt-0.5 text-xs text-muted">
                            Entered {consoleDateTime(e.enteredAt)} CT{e.enrolledBy === "manual" ? " (by hand)" : ""}
                            {e.status === "active" && e.currentStepName ? ` · now on ${e.currentStepName}` : ""}
                            {e.status === "active" && e.nextRunAt ? `, next step ${consoleDateTime(e.nextRunAt)} CT` : ""}
                            {e.status !== "active" && e.finishedAt ? ` · ${st.label.toLowerCase()} ${consoleDateTime(e.finishedAt)} CT` : ""}
                            {e.status === "exited" && e.exitReason ? ` (${reasonLabel(e.exitReason.split(":")[0])})` : ""}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="rounded-lg border border-dashed border-border px-4 py-6 text-center text-sm text-muted">This account hasn&apos;t entered any sequence yet.</p>
                )}
              </section>

              <section aria-label="Timeline">
                <h3 className="mb-2 text-sm font-semibold text-heading">Timeline, oldest first</h3>
                <ActivityFeed events={data.events} showSubject={false} showSequence empty="No automation events for this account yet." />
              </section>
            </>
          ) : null}
        </div>
      </div>
    </div>,
    document.body
  );
}

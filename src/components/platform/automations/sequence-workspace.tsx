"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { DoorOpen, LayoutList, Loader2, LogIn, Mail, Workflow } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SequenceDefinition, SequenceStep } from "@/lib/lifecycle/types";
import type { ActivityEvent, SequenceStats } from "@/lib/lifecycle/console-data";
import { PlatformEmailPreviewProvider } from "@/components/platform/emails/sent-email-modal";
import { SequenceCanvas, GOAL_ID, TRIGGER_ID } from "@/components/platform/automations/sequence-canvas";
import { SequenceListView } from "@/components/platform/automations/sequence-list-view";
import { StepPanel, type PanelTarget, type PreviewSubject, type StepOverride } from "@/components/platform/automations/step-panel";
import { PeopleTable } from "@/components/platform/automations/people-table";
import { EnrollmentRules } from "@/components/platform/automations/enrollment-rules";
import { JourneyDrawer } from "@/components/platform/automations/journey-drawer";
import { ActivityFeed } from "@/components/platform/automations/activity-feed";
import { numberSteps, sequenceStory } from "@/components/platform/automations/sequence-outline";
import { reasonLabel } from "@/components/platform/automations/labels";
import type { SequenceSummary } from "@/components/platform/automations/sequence-actions";
import { n, pct, ratio } from "@/components/platform/automations/fmt";

type Tab = "workflow" | "people" | "rules" | "activity";
const TABS: { id: Tab; label: string }[] = [
  { id: "workflow", label: "Workflow" },
  { id: "people", label: "People" },
  { id: "rules", label: "Who enters" },
  { id: "activity", label: "Activity" },
];

function targetFor(seq: SequenceDefinition, id: string): PanelTarget | null {
  if (id === TRIGGER_ID) return { kind: "trigger" };
  if (id === GOAL_ID) return { kind: "goal" };
  if (id.startsWith("__end:")) return { kind: "end", fromStep: id.slice("__end:".length).split(":")[0] };
  const step: SequenceStep | undefined = seq.steps.find((s) => s.key === id);
  return step ? { kind: "step", step } : null;
}

/** Keeps `?tab=`, `?view=` and `?step=` in the URL without a server round trip. */
function setQuery(next: Record<string, string | null>) {
  const url = new URL(window.location.href);
  for (const [k, v] of Object.entries(next)) {
    if (v == null) url.searchParams.delete(k);
    else url.searchParams.set(k, v);
  }
  window.history.replaceState(window.history.state, "", url);
}

function Kpi({ label, value, hint, warn }: { label: string; value: string; hint?: string; warn?: boolean }) {
  return (
    <div className="rounded-xl border border-border bg-card px-4 py-3">
      <dt className="text-xs font-medium uppercase tracking-wide text-muted">{label}</dt>
      <dd className={cn("mt-1 text-2xl font-semibold tabular-nums", warn ? "text-amber-700" : "text-heading")}>{value}</dd>
      {hint ? <dd className="truncate text-xs text-muted" title={hint}>{hint}</dd> : null}
    </div>
  );
}

function StoryCol({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="min-w-0 px-4 py-3">
      <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
        {icon}
        {title}
      </p>
      <div className="text-sm text-heading">{children}</div>
    </div>
  );
}

function SequenceActivity({ sequenceKey, onOpenJourney }: { sequenceKey: string; onOpenJourney: (id: string) => void }) {
  const [state, setState] = useState<{ status: "loading" } | { status: "ready"; events: ActivityEvent[] } | { status: "error" }>({ status: "loading" });
  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/platform/automations/${sequenceKey}/activity`, { credentials: "include", cache: "no-store", signal: controller.signal })
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as { events?: ActivityEvent[] };
        setState(res.ok ? { status: "ready", events: data.events ?? [] } : { status: "error" });
      })
      .catch((err: Error) => {
        if (err.name !== "AbortError") setState({ status: "error" });
      });
    return () => controller.abort();
  }, [sequenceKey]);
  if (state.status === "loading") {
    return (
      <div className="flex h-40 items-center justify-center text-muted">
        <Loader2 className="h-5 w-5 animate-spin" aria-label="Loading" />
      </div>
    );
  }
  if (state.status === "error") return <p className="text-sm text-muted">Couldn&apos;t load the activity right now.</p>;
  return (
    <div className="space-y-2">
      <p className="text-sm text-muted">The latest 200 events in this sequence, newest first. Click a name for that account&apos;s whole journey.</p>
      <ActivityFeed events={state.events} onOpenSubject={onOpenJourney} empty="Nothing has happened in this sequence yet. Events appear here as people enter, get emails and click." />
    </div>
  );
}

/**
 * The sequence page below the header: a plain-English summary, the window's numbers, then tabs
 * for the workflow (canvas or list), the people on it, who enters and the activity feed.
 */
export function SequenceWorkspace({
  sequence,
  summary,
  stats,
  overrides,
  previewSubjects,
  ready,
  windowDays,
  initialTab,
  initialStep,
}: {
  sequence: SequenceDefinition;
  summary: SequenceSummary;
  stats: SequenceStats;
  overrides: Record<string, StepOverride>;
  previewSubjects: PreviewSubject[];
  ready: boolean;
  windowDays: number;
  initialTab: Tab;
  initialStep: string | null;
}) {
  const nums = useMemo(() => numberSteps(sequence), [sequence]);
  const story = useMemo(() => sequenceStory(sequence), [sequence]);
  const [tab, setTab] = useState<Tab>(initialTab);
  const [view, setView] = useState<"canvas" | "list">("canvas");
  const [selected, setSelected] = useState<string | null>(initialStep && targetFor(sequence, initialStep) ? initialStep : null);
  const [journey, setJourney] = useState<string | null>(null);

  // Phones start on the List view (the canvas is better with a mouse); a saved choice wins.
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem("automations:view");
    } catch {
      saved = null;
    }
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("view");
    const pick = fromUrl === "list" || fromUrl === "canvas" ? fromUrl : saved === "list" || saved === "canvas" ? saved : window.innerWidth < 768 ? "list" : "canvas";
    setView(pick as "canvas" | "list");
  }, []);

  const chooseView = (v: "canvas" | "list") => {
    setView(v);
    setQuery({ view: v });
    try {
      window.localStorage.setItem("automations:view", v);
    } catch {
      /* per-viewer convenience only */
    }
  };
  const chooseTab = (t: Tab) => {
    setTab(t);
    setQuery({ tab: t === "workflow" ? null : t });
  };
  const select = useCallback((id: string | null) => {
    setSelected(id);
    setQuery({ step: id && !id.startsWith("__end") ? id : null });
  }, []);
  const close = useCallback(() => select(null), [select]);
  const openJourney = useCallback((id: string) => setJourney(id), []);
  const closeJourney = useCallback(() => setJourney(null), []);

  const target = selected ? targetFor(sequence, selected) : null;
  const skipTop = Object.entries(stats.skipReasons).sort((a, b) => b[1] - a[1])[0];
  const w = `${windowDays} days`;

  return (
    <PlatformEmailPreviewProvider>
      <div className="space-y-5">
        <section className="grid overflow-hidden rounded-xl border border-indigo-100 bg-indigo-50/50 md:grid-cols-3 md:divide-x md:divide-indigo-100" aria-label="In plain English">
          <StoryCol icon={<LogIn className="h-3.5 w-3.5" aria-hidden />} title="Who enters">
            {story.enters}
          </StoryCol>
          <StoryCol icon={<Mail className="h-3.5 w-3.5" aria-hidden />} title="What happens">
            {story.happens}
          </StoryCol>
          <StoryCol icon={<DoorOpen className="h-3.5 w-3.5" aria-hidden />} title="Leaves when">
            <ul className="list-disc space-y-0.5 pl-4">
              {story.leaves.slice(0, 3).map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </StoryCol>
        </section>

        <dl className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
          <Kpi label="In it now" value={n(stats.enrolledNow)} hint={`${n(stats.enteredAll)} entered all time`} />
          <Kpi label={`Entered, ${w}`} value={n(stats.entered)} />
          <Kpi label={`Sent, ${w}`} value={n(stats.sent)} hint={stats.failed ? `${n(stats.failed)} failed` : undefined} warn={stats.failed > 0} />
          <Kpi label="Clicked" value={ratio(stats.clicked, stats.sent)} hint={`${n(stats.clicked)} people`} />
          <Kpi label="Goal reached" value={pct(stats.goalRate)} hint={`${n(stats.goal)} in ${w}, ${n(stats.goalAll)} all time`} />
          <Kpi label={`Skipped, ${w}`} value={n(stats.skipped)} hint={skipTop ? `Mostly: ${reasonLabel(skipTop[0])}` : "None"} warn={stats.skipped > 0} />
        </dl>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border">
          <div role="tablist" aria-label="Sequence sections" className="-mb-px flex gap-1 overflow-x-auto">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => chooseTab(t.id)}
                className={cn("min-h-10 shrink-0 border-b-2 px-3 text-sm font-medium", tab === t.id ? "border-accent text-accent" : "border-transparent text-muted hover:text-heading")}
              >
                {t.label}
                {t.id === "people" && summary.enrolledNow ? <span className="ml-1.5 rounded-full bg-indigo-600 px-1.5 text-[11px] font-semibold text-white">{n(summary.enrolledNow)}</span> : null}
              </button>
            ))}
          </div>
          {tab === "workflow" ? (
            <div role="radiogroup" aria-label="Workflow view" className="mb-1.5 inline-flex rounded-lg border border-border bg-card p-0.5">
              {(
                [
                  ["canvas", "Canvas", <Workflow key="c" className="h-3.5 w-3.5" aria-hidden />],
                  ["list", "List", <LayoutList key="l" className="h-3.5 w-3.5" aria-hidden />],
                ] as const
              ).map(([v, label, icon]) => (
                <button
                  key={v}
                  type="button"
                  role="radio"
                  aria-checked={view === v}
                  onClick={() => chooseView(v)}
                  className={cn("inline-flex min-h-8 items-center gap-1.5 rounded-md px-3 text-sm font-medium", view === v ? "bg-slate-800 text-white" : "text-muted hover:text-heading")}
                >
                  {icon}
                  {label}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {tab === "workflow" ? (
          view === "canvas" ? (
            <>
              <SequenceCanvas sequence={sequence} stats={stats} overrides={overrides} nums={nums} windowDays={windowDays} ready={ready} selected={selected} onSelect={select} />
              <p className="text-xs text-muted">Click any step for what it does, the exact email, copy editing and who is on it. Scroll or pinch to zoom, drag to move around.</p>
            </>
          ) : (
            <SequenceListView sequence={sequence} stats={stats} overrides={overrides} selected={selected} onSelect={select} />
          )
        ) : null}
        {tab === "people" ? <PeopleTable sequence={sequence} nums={nums} onOpenJourney={openJourney} /> : null}
        {tab === "rules" ? <EnrollmentRules sequence={sequence} summary={summary} story={story} onOpenJourney={openJourney} /> : null}
        {tab === "activity" ? <SequenceActivity sequenceKey={sequence.key} onOpenJourney={openJourney} /> : null}

        {target && tab === "workflow" ? (
          <StepPanel
            key={selected ?? ""}
            sequence={sequence}
            target={target}
            stats={stats}
            override={target.kind === "step" ? overrides[target.step.key] ?? null : null}
            previewSubjects={previewSubjects}
            nums={nums}
            windowDays={windowDays}
            onClose={close}
            onOpenJourney={openJourney}
            onSelectStep={select}
          />
        ) : null}
        <JourneyDrawer subjectId={journey} onClose={closeJourney} />
      </div>
    </PlatformEmailPreviewProvider>
  );
}

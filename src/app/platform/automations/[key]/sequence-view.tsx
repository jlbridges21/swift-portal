import { sequenceWindow } from "@/lib/lifecycle/schedule";
import { loadPriceSchedule } from "@/lib/pricing-schedule-store";
import { notFound } from "next/navigation";
import { getSequence } from "@/lib/lifecycle/registry";
import { getSequenceStates, getStepOverrides } from "@/lib/lifecycle/store";
import { emptySequenceStats, loadLifecycleCounts, loadPreviewSubjects, type ConsoleWindow } from "@/lib/lifecycle/console-data";
import { ConsolePage, ConsolePageHeader } from "@/components/platform/console/page-header";
import { ConsoleBadge } from "@/components/platform/console/status-badge";
import { SequenceStatusControl } from "@/components/platform/automations/sequence-actions";
import { SequenceWorkspace } from "@/components/platform/automations/sequence-workspace";
import { WindowToggle } from "@/components/platform/automations/window-toggle";
import { summarizeSequence, type SequenceStateMap } from "@/components/platform/automations/summaries";
import { STAGE_LABELS } from "@/components/platform/automations/labels";
import type { StepOverride } from "@/components/platform/automations/step-panel";
import { consoleDateTime } from "@/lib/platform-time";

async function safe<T>(label: string, fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch (err) {
    console.warn(`[automations] ${label} failed:`, err instanceof Error ? err.message : err);
    return fallback;
  }
}

const TABS = ["workflow", "people", "rules", "activity"] as const;

/** /platform/automations/[key] body (auth is the page's job). */
export async function SequenceView({
  sequenceKey,
  windowDays,
  tab,
  step,
  basePath = "/platform/automations",
}: {
  sequenceKey: string;
  windowDays: ConsoleWindow;
  tab?: string | null;
  step?: string | null;
  basePath?: string;
}) {
  let seq;
  try {
    seq = getSequence(sequenceKey);
  } catch {
    seq = undefined;
  }
  if (!seq) notFound();

  const [states, counts, allOverrides, previewSubjects] = await Promise.all([
    safe<SequenceStateMap>("sequence states", () => getSequenceStates(), {}),
    loadLifecycleCounts({ sequenceKey: seq.key, windowDays }),
    safe<Record<string, StepOverride>>("overrides", () => getStepOverrides(), {}),
    loadPreviewSubjects(seq.audience),
  ]);
  const stats = counts.bySequence[seq.key] ?? emptySequenceStats(seq.key);
  const summary = summarizeSequence(seq, states, stats, null);
  const prefix = `${seq.key}:`;
  const overrides: Record<string, StepOverride> = {};
  for (const [k, v] of Object.entries(allOverrides)) if (k.startsWith(prefix)) overrides[k.slice(prefix.length)] = v;
  const state = states[seq.key];
  const campaignWindow = seq.schedule ? sequenceWindow(seq, await loadPriceSchedule()) : null;
  const initialTab = (TABS as readonly string[]).includes(tab ?? "") ? (tab as (typeof TABS)[number]) : "workflow";

  return (
    <ConsolePage>
      <ConsolePageHeader
        crumbs={[{ label: "Automations", href: basePath }, { label: `${seq.letter} · ${seq.name}` }]}
        title={`${seq.letter} · ${seq.name}`}
        description={seq.description}
        meta={
          <>
            <ConsoleBadge tone={summary.status === "active" ? "good" : "neutral"}>{summary.status === "active" ? "Active: enrolling and sending" : "Paused: sends nothing"}</ConsoleBadge>
            {campaignWindow ? (
              <ConsoleBadge tone="accent" title="Switches itself on at the start and sends nothing after the end, unless you pause it here. The end is the price change date in Plans.">
                Scheduled: {consoleDateTime(new Date(campaignWindow.startsAt).toISOString())} to {consoleDateTime(new Date(campaignWindow.endsAt).toISOString())} CT
              </ConsoleBadge>
            ) : null}
            <ConsoleBadge tone="neutral">{STAGE_LABELS[summary.stage]}</ConsoleBadge>
            <ConsoleBadge tone="neutral">
              {summary.emails} emails · {summary.steps} steps
            </ConsoleBadge>
            {state?.updatedAt ? (
              <span className="text-xs text-muted">
                {summary.status === "active" ? "Switched on" : "Paused"} {consoleDateTime(state.updatedAt)} CT{state.updatedBy ? ` by ${state.updatedBy}` : ""}
              </span>
            ) : null}
          </>
        }
        actions={
          <>
            <WindowToggle value={windowDays} />
            <SequenceStatusControl seq={summary} variant="segmented" />
          </>
        }
      />
      <SequenceWorkspace
        sequence={seq}
        summary={summary}
        stats={stats}
        overrides={overrides}
        previewSubjects={previewSubjects}
        ready={counts.ready}
        windowDays={windowDays}
        initialTab={initialTab}
        initialStep={step ?? null}
      />
    </ConsolePage>
  );
}

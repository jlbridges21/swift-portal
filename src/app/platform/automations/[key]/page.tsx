import { notFound } from "next/navigation";
import { requireSuperAdminPage } from "@/lib/admin-access";
import { getSequence } from "@/lib/lifecycle/registry";
import { getSequenceStates, getStepOverrides } from "@/lib/lifecycle/store";
import { countEligibleExisting } from "@/lib/lifecycle/engine";
import { emptySequenceStats, loadLifecycleCounts, loadPreviewSubjects } from "@/lib/lifecycle/console-data";
import { ConsolePage, ConsolePageHeader } from "@/components/platform/console/page-header";
import { ConsoleBadge } from "@/components/platform/console/status-badge";
import { SequenceCanvas } from "@/components/platform/automations/sequence-canvas";
import { EnrollExistingButton, SequenceStatusControl } from "@/components/platform/automations/sequence-actions";
import { summarizeSequence, type SequenceStateMap } from "@/components/platform/automations/summaries";
import type { StepOverride } from "@/components/platform/automations/step-panel";
import { consoleDateTime } from "@/lib/platform-time";

export const dynamic = "force-dynamic";

async function safe<T>(label: string, fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch (err) {
    console.warn(`[automations] ${label} failed:`, err instanceof Error ? err.message : err);
    return fallback;
  }
}

export default async function AutomationSequencePage({ params }: { params: Promise<{ key: string }> }) {
  await requireSuperAdminPage();
  const { key } = await params;
  let seq;
  try {
    seq = getSequence(key);
  } catch {
    seq = undefined;
  }
  if (!seq) notFound();

  const [states, counts, allOverrides, eligible, previewSubjects] = await Promise.all([
    safe<SequenceStateMap>("sequence states", () => getSequenceStates(), {}),
    loadLifecycleCounts({ sequenceKey: seq.key }),
    safe<Record<string, StepOverride>>("overrides", () => getStepOverrides(), {}),
    safe<number | null>("eligible", () => countEligibleExisting(seq.key), null),
    loadPreviewSubjects(seq.audience),
  ]);
  const stats = counts.bySequence[seq.key] ?? emptySequenceStats(seq.key);
  const summary = summarizeSequence(seq, states, stats, eligible);
  const prefix = `${seq.key}:`;
  const overrides: Record<string, StepOverride> = {};
  for (const [k, v] of Object.entries(allOverrides)) if (k.startsWith(prefix)) overrides[k.slice(prefix.length)] = v;

  const headline = [
    { label: "Enrolled now", value: stats.enrolledNow.toLocaleString("en-US") },
    { label: "Completed", value: stats.completed.toLocaleString("en-US"), hint: `${stats.exited.toLocaleString("en-US")} exited early` },
    {
      label: "Goal reached",
      value: stats.goalRate == null ? "—" : `${Math.round(stats.goalRate * 100)}%`,
      hint: `${stats.goal.toLocaleString("en-US")} of ${stats.enteredAll.toLocaleString("en-US")} entered`,
    },
    { label: "Emails sent (30 days)", value: stats.sent30.toLocaleString("en-US"), hint: `${stats.sentAll.toLocaleString("en-US")} all time` },
  ];
  const state = states[seq.key];

  return (
    <ConsolePage>
      <ConsolePageHeader
        crumbs={[{ label: "Automations", href: "/platform/automations" }, { label: `${seq.letter} · ${seq.name}` }]}
        title={`${seq.letter} · ${seq.name}`}
        description={seq.description}
        meta={
          <>
            <ConsoleBadge tone={summary.status === "active" ? "good" : "neutral"}>{summary.status === "active" ? "Active" : "Draft (paused)"}</ConsoleBadge>
            <ConsoleBadge tone="info">Starts when: {summary.triggerLabel}</ConsoleBadge>
            {summary.goalLabel ? <ConsoleBadge tone="accent">Goal: {summary.goalLabel}</ConsoleBadge> : null}
            {state?.updatedAt ? (
              <span className="text-xs text-muted">
                Status changed {consoleDateTime(state.updatedAt)} CT{state.updatedBy ? ` by ${state.updatedBy}` : ""}
              </span>
            ) : null}
          </>
        }
        actions={
          <>
            <EnrollExistingButton seq={summary} />
            <SequenceStatusControl seq={summary} variant="segmented" />
          </>
        }
      />

      <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {headline.map((h) => (
          <div key={h.label} className="rounded-xl border border-border bg-card px-4 py-3">
            <dt className="text-xs font-medium uppercase tracking-wide text-muted">{h.label}</dt>
            <dd className="mt-1 text-2xl font-semibold tabular-nums text-heading">{h.value}</dd>
            {h.hint ? <dd className="text-xs text-muted">{h.hint}</dd> : null}
          </div>
        ))}
      </dl>

      <SequenceCanvas sequence={seq} stats={stats} overrides={overrides} previewSubjects={previewSubjects} ready={counts.ready} />
      <p className="text-xs text-muted">Click any step for its details, the exact email, copy editing and who is on it now. Scroll or pinch to zoom; drag to move around.</p>
    </ConsolePage>
  );
}

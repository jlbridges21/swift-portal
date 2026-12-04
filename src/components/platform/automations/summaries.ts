/**
 * Builds the serialisable sequence summaries the automation pages pass to client components.
 * Server-safe (no "use client").
 */
import type { SequenceDefinition } from "@/lib/lifecycle/types";
import { emptySequenceStats, type SequenceStats } from "@/lib/lifecycle/console-data";
import { GOAL_LABELS, TRIGGER_LABELS } from "@/components/platform/automations/labels";
import type { SequenceSummary } from "@/components/platform/automations/sequence-actions";

export type SequenceStateMap = Record<string, { status: "active" | "paused"; activatedAt: string | null; updatedAt?: string | null; updatedBy?: string | null }>;

export function summarizeSequence(seq: SequenceDefinition, states: SequenceStateMap, stats: SequenceStats | undefined, eligible: number | null): SequenceSummary {
  const s = stats ?? emptySequenceStats(seq.key);
  const state = states[seq.key];
  return {
    key: seq.key,
    letter: seq.letter,
    name: seq.name,
    description: seq.description,
    audience: seq.audience,
    triggerLabel: TRIGGER_LABELS[seq.trigger] ?? seq.trigger,
    goalLabel: seq.goalLabel || (seq.goal ? GOAL_LABELS[seq.goal] : null),
    status: state?.status === "active" ? "active" : "paused",
    activatedAt: state?.activatedAt ?? null,
    enrolledNow: s.enrolledNow,
    enteredAll: s.enteredAll,
    sent30: s.sent30,
    goal: s.goal,
    goalRate: s.goalRate,
    eligible,
    replacesLegacy: seq.replacesLegacy ?? [],
    steps: seq.steps.length,
    emails: seq.steps.filter((x) => x.kind === "email").length,
  };
}

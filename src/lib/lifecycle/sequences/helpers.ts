/**
 * Small builders for sequence step graphs, so each sequence file reads like the canvas:
 * email, wait, condition, exit. Pure data, no runtime dependencies.
 */
import type {
  ConditionKey,
  ConditionStep,
  EmailStep,
  ExitStep,
  SequenceKey,
  WaitStep,
} from "@/lib/lifecycle/types";

type UntilAnchor = "trial_end" | "period_end" | "renewal" | "card_expiry" | "deletion";

const ANCHOR_PHRASE: Record<UntilAnchor, string> = {
  trial_end: "trial ends",
  period_end: "access ends",
  renewal: "renewal",
  card_expiry: "card expires",
  deletion: "deletion",
};

function plural(n: number, word: string): string {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

export function email(step: Omit<EmailStep, "kind">): EmailStep {
  return { kind: "email", ...step };
}

/** "Wait 3 days". Lands at 9:30 AM local time (engine default for day waits). */
export function waitDays(key: string, days: number, next?: string): WaitStep {
  return {
    kind: "wait",
    key,
    label: `Wait ${plural(days, "day")}`,
    wait: { days },
    ...(next ? { next } : {}),
  };
}

/** "Until 3 days before trial ends", "Until trial ends", "Until 60 days before deletion". */
export function waitUntil(key: string, until: UntilAnchor, offsetDays: number, next?: string): WaitStep {
  const phrase = ANCHOR_PHRASE[until];
  const label =
    offsetDays === 0
      ? `Until ${phrase}`
      : offsetDays < 0
        ? `Until ${plural(-offsetDays, "day")} before ${phrase}`
        : `Until ${plural(offsetDays, "day")} after ${phrase}`;
  return {
    kind: "wait",
    key,
    label,
    wait: { until, offsetDays },
    ...(next ? { next } : {}),
  };
}

export function condition(key: string, label: string, test: ConditionKey, yes: string, no: string): ConditionStep {
  return { kind: "condition", key, label, test, yes, no };
}

export function exit(key: string, label: string, moveTo?: SequenceKey): ExitStep {
  return { kind: "exit", key, label, ...(moveTo ? { moveTo } : {}) };
}

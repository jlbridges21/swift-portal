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

type UntilAnchor = "trial_end" | "period_end" | "renewal" | "card_expiry" | "deletion" | "price_change";

const ANCHOR_PHRASE: Record<UntilAnchor, string> = {
  trial_end: "trial ends",
  period_end: "access ends",
  renewal: "renewal",
  card_expiry: "card expires",
  deletion: "deletion",
  price_change: "the price change",
};

function plural(n: number, word: string): string {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

export function email(step: Omit<EmailStep, "kind">): EmailStep {
  return { kind: "email", ...step };
}

/**
 * "Wait 20 hours", then the next 9:30 AM local. Used right after an email that goes out on entry
 * (at whatever time the trigger fired), so the next one never lands within the 20-hour marketing
 * cap and gets pushed to an odd hour.
 */
export function waitNextMorning(key: string, next?: string): WaitStep {
  return {
    kind: "wait",
    key,
    label: "Next morning, at least 20 hours later",
    wait: { hours: 20 },
    alignToMorning: true,
    ...(next ? { next } : {}),
  };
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

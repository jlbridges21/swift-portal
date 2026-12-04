/**
 * A sequence's step graph as people read it: step numbers, a nested outline (the List view),
 * a plain-English summary and "what is this person's next email". Pure, no "use client":
 * server pages and client components share it, so the canvas and the list always agree.
 */
import type { ConditionStep, EmailStep, SequenceDefinition, SequenceStep, WaitForStep } from "@/lib/lifecycle/types";
import { CONDITION_LABELS, GOAL_LABELS, TRIGGER_DETAILS, waitForLabel, waitLabel } from "@/components/platform/automations/labels";

/** Out-edges of a step in display order (Yes before No, event before timeout). */
export function stepTargets(step: SequenceStep): { key: string | undefined; label: string | null }[] {
  switch (step.kind) {
    case "email":
    case "wait":
      return [{ key: step.next, label: null }];
    case "condition":
      return [
        { key: step.yes, label: "Yes" },
        { key: step.no, label: "No" },
      ];
    case "waitFor":
      return [
        { key: step.onEvent, label: GOAL_LABELS[step.event] ?? "It happens" },
        { key: step.onTimeout, label: "Time runs out" },
      ];
    case "exit":
      return [];
  }
}

export type OutlineItem =
  | { kind: "step"; num: number; step: SequenceStep }
  | { kind: "branch"; num: number; step: ConditionStep | WaitForStep; branches: { label: string; tone: "yes" | "no"; items: OutlineItem[] }[] }
  | { kind: "goto"; num: number; key: string }
  | { kind: "rejoin" }
  | { kind: "end" };

/**
 * The List view and the step numbers, built together so they always agree. Reading order:
 * after an if/else, each branch is listed up to the point where the branches meet again, then
 * the shared steps continue below at the outer level (like a diamond in a flowchart). A step
 * reached a second way shows once, then "Continue at step N".
 */
export function outlineWithNumbers(seq: SequenceDefinition): { items: OutlineItem[]; nums: Map<string, number> } {
  const byKey = new Map(seq.steps.map((s) => [s.key, s]));
  const reachMemo = new Map<string, Set<string>>();
  const reach = (key: string | undefined): Set<string> => {
    if (!key || !byKey.has(key)) return new Set();
    if (reachMemo.has(key)) return reachMemo.get(key)!;
    const out = new Set<string>();
    const stack = [key];
    while (stack.length) {
      const k = stack.pop()!;
      if (out.has(k) || !byKey.has(k)) continue;
      out.add(k);
      for (const t of stepTargets(byKey.get(k)!)) if (t.key) stack.push(t.key);
    }
    reachMemo.set(key, out);
    return out;
  };
  const nums = new Map<string, number>();
  const walk = (start: string | undefined, stop: Set<string>): OutlineItem[] => {
    const items: OutlineItem[] = [];
    let key = start;
    for (let guard = 0; guard < 500; guard++) {
      if (key && stop.has(key)) {
        items.push({ kind: "rejoin" });
        return items;
      }
      if (!key || !byKey.has(key)) {
        items.push({ kind: "end" });
        return items;
      }
      if (nums.has(key)) {
        items.push({ kind: "goto", num: nums.get(key)!, key });
        return items;
      }
      const step = byKey.get(key)!;
      const num = nums.size + 1;
      nums.set(key, num);
      if (step.kind === "condition" || step.kind === "waitFor") {
        const targets = stepTargets(step);
        const sets = targets.map((t) => reach(t.key));
        const merge = new Set([...sets[0]].filter((k) => sets.slice(1).every((x) => x.has(k)) && !nums.has(k)));
        // The meeting point: the shared step that comes first (it reaches the most).
        const join = [...merge].sort((a, b) => reach(b).size - reach(a).size)[0];
        const inner = new Set([...stop, ...merge]);
        items.push({
          kind: "branch",
          num,
          step,
          branches: targets.map((t, i) => ({ label: t.label ?? "", tone: i === 0 ? "yes" : "no", items: walk(t.key, join ? inner : stop) })),
        });
        if (!join) return items;
        key = join;
        continue;
      }
      items.push({ kind: "step", num, step });
      if (step.kind === "exit") return items;
      key = step.next;
    }
    return items;
  };
  const items = walk(seq.entry, new Set());
  for (const st of seq.steps) if (!nums.has(st.key)) nums.set(st.key, nums.size + 1);
  return { items, nums };
}

/** Step numbers in reading order (the List view's order). Unreachable steps go last. */
export function numberSteps(seq: SequenceDefinition): Map<string, number> {
  return outlineWithNumbers(seq).nums;
}

/** The List view items (see outlineWithNumbers). */
export function outlineSequence(seq: SequenceDefinition): OutlineItem[] {
  return outlineWithNumbers(seq).items;
}

/** One-line plain-English description of a step. */
export function describeStep(step: SequenceStep, subjectOverride?: string | null): string {
  switch (step.kind) {
    case "email":
      return `Send ${step.code} "${subjectOverride || step.content.subject}"`;
    case "wait":
      return waitLabel(step);
    case "condition":
      return `Check: ${CONDITION_LABELS[step.test] ?? step.test}`;
    case "waitFor":
      return waitForLabel(step);
    case "exit":
      return step.moveTo ? `Leave and move on to ${step.moveTo.replace(/_/g, " ")}` : "Leave the sequence";
  }
}

/** Longest fixed wait along any path, in days; `relative` when some waits hang off a date (trial end, renewal...). */
export function sequenceSpan(seq: SequenceDefinition): { days: number; relative: boolean } {
  const byKey = new Map(seq.steps.map((s) => [s.key, s]));
  const memo = new Map<string, number>();
  const onStack = new Set<string>();
  let relative = false;
  const span = (key: string | undefined): number => {
    if (!key || !byKey.has(key) || onStack.has(key)) return 0;
    if (memo.has(key)) return memo.get(key)!;
    onStack.add(key);
    const step = byKey.get(key)!;
    let own = 0;
    if (step.kind === "wait") {
      if ("until" in step.wait) relative = true;
      else own = (step.wait.days ?? 0) + (step.wait.hours ?? 0) / 24;
    }
    const rest = step.kind === "waitFor" ? Math.max(step.timeout.days + span(step.onTimeout), span(step.onEvent)) : Math.max(0, ...stepTargets(step).map((t) => span(t.key)));
    onStack.delete(key);
    const total = own + rest;
    memo.set(key, total);
    return total;
  };
  const days = Math.round(span(seq.entry));
  return { days, relative };
}

export type SequenceStory = { enters: string; happens: string; leaves: string[] };

/** "Who enters / What happens / Leaves when", for the top of the sequence page. */
export function sequenceStory(seq: SequenceDefinition): SequenceStory {
  const emails = seq.steps.filter((s) => s.kind === "email").length;
  const checks = seq.steps.filter((s) => s.kind === "condition" || s.kind === "waitFor").length;
  const { days, relative } = sequenceSpan(seq);
  const over = days > 0 ? ` over about ${days} ${days === 1 ? "day" : "days"}` : "";
  const timed = relative ? ", timed around their own dates (trial end, renewal or deletion)" : "";
  const branching = checks
    ? ` ${checks} ${checks === 1 ? "check decides" : "checks decide"} which emails each person gets, so nobody is told to do something they already did.`
    : " Everyone gets the same emails in the same order.";
  const leaves: string[] = [];
  if (seq.goal) leaves.push(`Goal reached: ${(seq.goalLabel || GOAL_LABELS[seq.goal]).toLowerCase()}. This ends the sequence at once, at any step.`);
  const moves = seq.steps.filter((s): s is Extract<SequenceStep, { kind: "exit" }> => s.kind === "exit" && Boolean(s.moveTo));
  for (const m of moves) leaves.push(`${m.label}: moves on to ${m.moveTo!.replace(/_/g, " ")}.`);
  leaves.push("They reach the last step.");
  leaves.push("Their account is deleted or suspended, or a super admin removes them.");
  return {
    enters: TRIGGER_DETAILS[seq.trigger] ?? seq.trigger,
    happens: `Up to ${emails} ${emails === 1 ? "email" : "emails"}${over}${timed}.${branching}`,
    leaves,
  };
}

export type NextEmail = { kind: "email"; step: EmailStep } | { kind: "depends"; question: string } | { kind: "none" };

/** The next email someone on `stepKey` will get: an email, "depends on <check>", or nothing left. */
export function nextEmailFrom(seq: SequenceDefinition, stepKey: string | null): NextEmail {
  const byKey = new Map(seq.steps.map((s) => [s.key, s]));
  let key: string | undefined = stepKey ?? undefined;
  for (let guard = 0; guard < 100 && key; guard++) {
    const step = byKey.get(key);
    if (!step) return { kind: "none" };
    if (step.kind === "email") return { kind: "email", step };
    if (step.kind === "condition") return { kind: "depends", question: CONDITION_LABELS[step.test] ?? step.test };
    if (step.kind === "waitFor") return { kind: "depends", question: waitForLabel(step) };
    if (step.kind === "exit") return { kind: "none" };
    key = step.next;
  }
  return { kind: "none" };
}

/** "3 · Wait 2 days", "5 · A2 First delivery how-to": a step's short name with its number. */
export function stepShortName(seq: SequenceDefinition, key: string | null | undefined, nums?: Map<string, number>): string {
  if (!key) return "Finished";
  const step = seq.steps.find((s) => s.key === key);
  if (!step) return key === "end" ? "End" : key;
  const n = (nums ?? numberSteps(seq)).get(key);
  const name = step.kind === "email" ? `${step.code} ${step.label}` : step.kind === "wait" ? waitLabel(step) : step.label;
  return n ? `${n} · ${name}` : name;
}

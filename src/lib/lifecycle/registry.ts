/**
 * Lookup helpers over the code-defined sequences (src/lib/lifecycle/sequences).
 */
import { SEQUENCES } from "@/lib/lifecycle/sequences";
import type { SequenceDefinition, SequenceKey, SequenceStep } from "@/lib/lifecycle/types";

export function getSequences(): SequenceDefinition[] {
  return SEQUENCES;
}

export function getSequence(key: string): SequenceDefinition | undefined {
  return SEQUENCES.find((s) => s.key === key);
}

export function getStep(seq: SequenceDefinition, stepKey: string): SequenceStep | undefined {
  return seq.steps.find((s) => s.key === stepKey);
}

/** Legacy platform_email_templates keys replaced by any of the given (active) sequences. */
export function legacyKeysReplacedBy(activeKeys: Iterable<SequenceKey | string>): Set<string> {
  const active = new Set(activeKeys);
  const out = new Set<string>();
  for (const seq of SEQUENCES) {
    if (!active.has(seq.key)) continue;
    for (const k of seq.replacesLegacy ?? []) out.add(k);
  }
  return out;
}

/**
 * Structural problems in a sequence graph (dangling step references, missing entry, duplicate
 * keys). The engine refuses to advance a sequence that has any.
 */
export function validateSequence(seq: SequenceDefinition): string[] {
  const problems: string[] = [];
  const keys = new Set<string>();
  for (const s of seq.steps) {
    if (keys.has(s.key)) problems.push(`duplicate step key ${s.key}`);
    keys.add(s.key);
  }
  if (!keys.has(seq.entry)) problems.push(`entry ${seq.entry} is not a step`);
  const ref = (from: string, to: string | undefined, optional: boolean) => {
    if (to == null || to === "") {
      if (!optional) problems.push(`${from} is missing a target`);
      return;
    }
    if (!keys.has(to)) problems.push(`${from} points at unknown step ${to}`);
  };
  for (const s of seq.steps) {
    switch (s.kind) {
      case "email":
      case "wait":
        ref(s.key, s.next, true);
        break;
      case "condition":
        ref(`${s.key}.yes`, s.yes, true);
        ref(`${s.key}.no`, s.no, true);
        break;
      case "waitFor":
        ref(`${s.key}.onEvent`, s.onEvent, true);
        ref(`${s.key}.onTimeout`, s.onTimeout, true);
        break;
      case "exit":
        break;
    }
  }
  return problems;
}

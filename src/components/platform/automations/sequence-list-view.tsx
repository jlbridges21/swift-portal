"use client";

import { CircleStop, Clock, CornerDownRight, Flag, GitBranch, Hourglass, LogOut, Mail, Zap } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { SequenceDefinition, SequenceStep } from "@/lib/lifecycle/types";
import type { SequenceStats, StepStats } from "@/lib/lifecycle/console-data";
import { TRIGGER_DETAILS, GOAL_LABELS } from "@/components/platform/automations/labels";
import { describeStep, outlineSequence, type OutlineItem } from "@/components/platform/automations/sequence-outline";
import type { StepOverride } from "@/components/platform/automations/step-panel";
import { n, pct } from "@/components/platform/automations/fmt";

const ICON: Record<SequenceStep["kind"], ReactNode> = {
  email: <Mail className="h-4 w-4" />,
  wait: <Clock className="h-4 w-4" />,
  condition: <GitBranch className="h-4 w-4" />,
  waitFor: <Hourglass className="h-4 w-4" />,
  exit: <LogOut className="h-4 w-4" />,
};
const TONE: Record<SequenceStep["kind"], string> = {
  email: "bg-indigo-50 text-indigo-700",
  wait: "bg-amber-50 text-amber-700",
  condition: "bg-violet-50 text-violet-700",
  waitFor: "bg-sky-50 text-sky-700",
  exit: "bg-slate-100 text-slate-600",
};

function Chip({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "here" | "warn" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums",
        tone === "here" ? "bg-indigo-600 text-white" : tone === "warn" ? "bg-amber-50 text-amber-800" : "bg-slate-100 text-slate-600"
      )}
    >
      {children}
    </span>
  );
}

function StepRow({ num, step, s, override, selected, onSelect }: { num: number; step: SequenceStep; s: StepStats | undefined; override?: StepOverride; selected: boolean; onSelect: () => void }) {
  const here = s?.here ?? 0;
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "flex w-full items-start gap-3 rounded-lg border bg-card px-3 py-2.5 text-left transition hover:border-accent/40 hover:shadow-sm",
        selected ? "border-accent ring-2 ring-accent/30" : "border-border"
      )}
    >
      <span className="mt-0.5 inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded-full bg-slate-800 px-1 text-[11px] font-bold tabular-nums text-white">{num}</span>
      <span className={cn("mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md", TONE[step.kind])} aria-hidden>
        {ICON[step.kind]}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium text-heading">
          {step.kind === "email" ? (
            <>
              <span className="mr-1.5 rounded bg-indigo-600 px-1.5 py-0.5 text-[11px] font-bold text-white">{step.code}</span>
              {step.label}
            </>
          ) : (
            describeStep(step)
          )}
        </span>
        {step.kind === "email" ? <span className="mt-0.5 block truncate text-xs text-muted">&ldquo;{override?.subject || step.content.subject}&rdquo;</span> : null}
      </span>
      <span className="flex shrink-0 flex-wrap justify-end gap-1">
        {here ? <Chip tone="here">{n(here)} here</Chip> : null}
        {step.kind === "email" ? (
          <>
            <Chip>{n(s?.sent ?? 0)} sent</Chip>
            <Chip>{pct(s?.sent ? (s.clicked ?? 0) / s.sent : null)} clicked</Chip>
            {s?.skipped ? <Chip tone="warn">{n(s.skipped)} skipped</Chip> : null}
            {s?.failed ? <Chip tone="warn">{n(s.failed)} failed</Chip> : null}
          </>
        ) : null}
        {step.kind === "exit" && s?.finished ? <Chip>{n(s.finished)} left</Chip> : null}
      </span>
    </button>
  );
}

function Items({
  items,
  seq,
  stats,
  overrides,
  selected,
  onSelect,
}: {
  items: OutlineItem[];
  seq: SequenceDefinition;
  stats: SequenceStats;
  overrides: Record<string, StepOverride>;
  selected: string | null;
  onSelect: (key: string) => void;
}) {
  return (
    <ol className="space-y-1.5">
      {items.map((it, i) => {
        if (it.kind === "end") {
          return (
            <li key={`end-${i}`} className="flex items-center gap-2 pl-1 text-xs text-muted">
              <CircleStop className="h-3.5 w-3.5" aria-hidden /> End of the sequence
            </li>
          );
        }
        if (it.kind === "rejoin") {
          // Only worth saying when the branch has nothing of its own.
          return items.length === 1 ? (
            <li key={`rejoin-${i}`} className="pl-1 text-xs text-muted">
              Nothing extra: goes straight on below
            </li>
          ) : null;
        }
        if (it.kind === "goto") {
          return (
            <li key={`goto-${i}`}>
              <button type="button" onClick={() => onSelect(it.key)} className="flex items-center gap-2 pl-1 text-xs font-medium text-accent hover:underline">
                <CornerDownRight className="h-3.5 w-3.5" aria-hidden /> Continue at step {it.num}
              </button>
            </li>
          );
        }
        const s = stats.steps[it.step.key];
        if (it.kind === "step") {
          return (
            <li key={it.step.key}>
              <StepRow num={it.num} step={it.step} s={s} override={overrides[it.step.key]} selected={selected === it.step.key} onSelect={() => onSelect(it.step.key)} />
            </li>
          );
        }
        return (
          <li key={it.step.key} className="space-y-1.5">
            <StepRow num={it.num} step={it.step} s={s} selected={selected === it.step.key} onSelect={() => onSelect(it.step.key)} />
            <div className="space-y-2 pl-4 sm:pl-8">
              {it.branches.map((b) => {
                const count = it.step.kind === "condition" ? s?.outcomes[b.tone === "yes" ? "yes" : "no"] : s?.outcomes[b.tone === "yes" ? "event" : "timeout"];
                return (
                  <div key={b.label} className={cn("border-l-2 pl-3", b.tone === "yes" ? "border-emerald-400" : "border-rose-300")}>
                    <p className={cn("mb-1.5 text-xs font-semibold", b.tone === "yes" ? "text-emerald-700" : "text-rose-700")}>
                      If {b.label.toLowerCase()} <span className="font-normal text-muted">· {n(count ?? 0)} went this way</span>
                    </p>
                    <Items items={b.items} seq={seq} stats={stats} overrides={overrides} selected={selected} onSelect={onSelect} />
                  </div>
                );
              })}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** The List view: every step in reading order, numbered like the canvas, with branches nested. */
export function SequenceListView({
  sequence,
  stats,
  overrides,
  selected,
  onSelect,
}: {
  sequence: SequenceDefinition;
  stats: SequenceStats;
  overrides: Record<string, StepOverride>;
  selected: string | null;
  onSelect: (key: string) => void;
}) {
  const items = outlineSequence(sequence);
  return (
    <div className="space-y-3 rounded-xl border border-border bg-slate-50/60 p-3 sm:p-4">
      <button
        type="button"
        onClick={() => onSelect("__trigger")}
        className={cn("flex w-full items-start gap-3 rounded-lg border bg-card px-3 py-2.5 text-left hover:border-accent/40", selected === "__trigger" ? "border-accent ring-2 ring-accent/30" : "border-emerald-200")}
      >
        <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-emerald-50 text-emerald-700" aria-hidden>
          <Zap className="h-4 w-4" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-medium text-heading">Starts when</span>
          <span className="block text-xs text-muted">{TRIGGER_DETAILS[sequence.trigger]}</span>
        </span>
        <Chip>{n(stats.enrolledNow)} in it now</Chip>
      </button>
      {sequence.goal ? (
        <button
          type="button"
          onClick={() => onSelect("__goal")}
          className={cn("flex w-full items-center gap-3 rounded-lg border border-dashed bg-card px-3 py-2 text-left hover:border-accent/40", selected === "__goal" ? "border-accent" : "border-emerald-300")}
        >
          <Flag className="h-4 w-4 text-emerald-700" aria-hidden />
          <span className="min-w-0 flex-1 text-sm text-heading">
            At any step: <span className="font-medium">{(sequence.goalLabel || GOAL_LABELS[sequence.goal]).toLowerCase()}</span> ends it early.
          </span>
          <Chip>{n(stats.goalAll)} reached</Chip>
        </button>
      ) : null}
      <Items items={items} seq={sequence} stats={stats} overrides={overrides} selected={selected} onSelect={onSelect} />
    </div>
  );
}

"use client";

import { Handle, Position, type Node, type NodeProps } from "@xyflow/react";
import type { ReactNode } from "react";
import { Clock, Flag, GitBranch, Hourglass, LogOut, Mail, Zap, CircleStop } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Custom node cards for the automation canvas: white cards with a coloured left accent per type,
 * rounded corners and a soft shadow, like a GHL / Zapier workflow.
 */

export const NODE_SIZE = {
  trigger: { width: 280, height: 104 },
  email: { width: 280, height: 156 },
  wait: { width: 280, height: 64 },
  condition: { width: 280, height: 84 },
  waitFor: { width: 280, height: 84 },
  exit: { width: 240, height: 76 },
  end: { width: 120, height: 36 },
  goal: { width: 260, height: 92 },
} as const;

export type FlowKind = keyof typeof NODE_SIZE;

export type TriggerData = { kind: "trigger"; label: string; enteredAll: number; entered: number; windowDays: number; enrolledNow: number; selected?: boolean };
export type EmailData = {
  kind: "email";
  num: number;
  code: string;
  label: string;
  subject: string;
  stream: "billing" | "marketing";
  sent: number;
  clickRate: number | null;
  skipped: number;
  failed: number;
  here: number;
  edited: boolean;
  selected?: boolean;
};
export type WaitData = { kind: "wait"; num: number; label: string; here: number; selected?: boolean };
export type ConditionData = { kind: "condition"; num: number; label: string; question: string; here: number; selected?: boolean };
export type WaitForData = { kind: "waitFor"; num: number; label: string; detail: string; here: number; selected?: boolean };
export type ExitData = { kind: "exit"; num: number; label: string; moveTo: string | null; finished: number; selected?: boolean };
export type EndData = { kind: "end"; finished: number | null; selected?: boolean };
export type GoalData = { kind: "goal"; label: string; reached: number; rate: number | null; selected?: boolean };

export type TriggerNode = Node<TriggerData, "trigger">;
export type EmailNode = Node<EmailData, "email">;
export type WaitNode = Node<WaitData, "wait">;
export type ConditionNode = Node<ConditionData, "condition">;
export type WaitForNode = Node<WaitForData, "waitFor">;
export type ExitNode = Node<ExitData, "exit">;
export type EndNode = Node<EndData, "end">;
export type GoalNode = Node<GoalData, "goal">;
export type FlowNode = TriggerNode | EmailNode | WaitNode | ConditionNode | WaitForNode | ExitNode | EndNode | GoalNode;

const n = (v: number) => v.toLocaleString("en-US");
const pct = (v: number | null) => (v == null ? "—" : `${(v * 100).toFixed(v < 0.1 && v > 0 ? 1 : 0)}%`);

const ACCENT: Record<FlowKind, { bar: string; icon: string }> = {
  trigger: { bar: "border-l-emerald-500", icon: "bg-emerald-50 text-emerald-700" },
  email: { bar: "border-l-indigo-500", icon: "bg-indigo-50 text-indigo-700" },
  wait: { bar: "border-l-amber-400", icon: "bg-amber-50 text-amber-700" },
  condition: { bar: "border-l-violet-500", icon: "bg-violet-50 text-violet-700" },
  waitFor: { bar: "border-l-sky-500", icon: "bg-sky-50 text-sky-700" },
  exit: { bar: "border-l-slate-400", icon: "bg-slate-100 text-slate-600" },
  end: { bar: "border-l-slate-300", icon: "bg-slate-100 text-slate-500" },
  goal: { bar: "border-l-emerald-600", icon: "bg-emerald-50 text-emerald-700" },
};

const handleCls = "!h-2 !w-2 !min-w-0 !border-2 !border-white !bg-slate-400";

function Card({ kind, selected, children, className }: { kind: FlowKind; selected?: boolean; children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative h-full w-full cursor-pointer rounded-xl border border-l-4 border-slate-200 bg-white text-left shadow-[0_1px_3px_rgba(15,23,42,0.08),0_1px_2px_rgba(15,23,42,0.04)] transition-shadow hover:shadow-md",
        ACCENT[kind].bar,
        selected && "ring-2 ring-indigo-500 ring-offset-2",
        className
      )}
    >
      {children}
    </div>
  );
}

function Head({ kind, icon, eyebrow, title, badge }: { kind: FlowKind; icon: ReactNode; eyebrow: string; title: string; badge?: ReactNode }) {
  return (
    <div className="flex items-start gap-2.5">
      <span className={cn("mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg", ACCENT[kind].icon)} aria-hidden>
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">{eyebrow}</p>
        <p className="truncate text-sm font-semibold text-slate-900" title={title}>
          {title}
        </p>
      </div>
      {badge}
    </div>
  );
}

/** The step's number, shared with the List view. */
function Num({ num }: { num: number }) {
  return (
    <span className="absolute -left-3 -top-3 inline-flex h-6 min-w-6 items-center justify-center rounded-full border-2 border-white bg-slate-800 px-1 text-[11px] font-bold tabular-nums text-white shadow-sm" aria-label={`Step ${num}`}>
      {num}
    </span>
  );
}

function HereBadge({ count, word = "here" }: { count: number; word?: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums",
        count ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-500"
      )}
      title={`${n(count)} currently on this step`}
    >
      {n(count)} {word}
    </span>
  );
}

function Stat({ label, value, warn }: { label: string; value: string; warn?: boolean }) {
  return (
    <div className="min-w-0">
      <p className="text-[10px] uppercase tracking-wide text-slate-500">{label}</p>
      <p className={cn("text-sm font-semibold tabular-nums", warn ? "text-amber-700" : "text-slate-900")}>{value}</p>
    </div>
  );
}

function TargetHandle() {
  return <Handle type="target" position={Position.Top} className={handleCls} isConnectable={false} />;
}
function SourceHandle({ id, left }: { id?: string; left?: string }) {
  return <Handle type="source" id={id} position={Position.Bottom} className={handleCls} style={left ? { left } : undefined} isConnectable={false} />;
}

export function TriggerNodeView({ data }: NodeProps<TriggerNode>) {
  return (
    <Card kind="trigger" selected={data.selected}>
      <div className="space-y-2 p-3">
        <Head kind="trigger" icon={<Zap className="h-4 w-4" />} eyebrow="Trigger" title={data.label} />
        <div className="grid grid-cols-3 gap-2 border-t border-slate-100 pt-2">
          <Stat label="Entered" value={n(data.enteredAll)} />
          <Stat label={`Last ${data.windowDays}d`} value={n(data.entered)} />
          <Stat label="In it now" value={n(data.enrolledNow)} />
        </div>
      </div>
      <SourceHandle />
    </Card>
  );
}

export function EmailNodeView({ data }: NodeProps<EmailNode>) {
  return (
    <Card kind="email" selected={data.selected}>
      <Num num={data.num} />
      <TargetHandle />
      <div className="flex h-full flex-col p-3">
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-600 px-1.5 text-xs font-bold text-white" aria-hidden>
            {data.code}
          </span>
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              <Mail className="h-3 w-3" aria-hidden />
              {data.stream === "billing" ? "Billing email" : "Email"}
              {data.edited ? <span className="ml-1 rounded bg-amber-100 px-1 text-[9px] text-amber-800">Edited</span> : null}
            </p>
            <p className="truncate text-sm font-semibold text-slate-900" title={data.label}>
              {data.label}
            </p>
          </div>
          <HereBadge count={data.here} />
        </div>
        <p className="mt-1.5 line-clamp-2 text-xs leading-snug text-slate-600" title={data.subject}>
          {data.subject}
        </p>
        <div className="mt-auto grid grid-cols-3 gap-2 border-t border-slate-100 pt-2">
          <Stat label="Sent" value={n(data.sent)} />
          <Stat label="Clicked" value={pct(data.clickRate)} />
          <Stat label={data.failed ? "Skip / fail" : "Skipped"} value={data.failed ? `${n(data.skipped)} / ${n(data.failed)}` : n(data.skipped)} warn={data.skipped + data.failed > 0} />
        </div>
      </div>
      <SourceHandle />
    </Card>
  );
}

export function WaitNodeView({ data }: NodeProps<WaitNode>) {
  return (
    <Card kind="wait" selected={data.selected}>
      <Num num={data.num} />
      <TargetHandle />
      <div className="flex h-full items-center gap-2.5 px-3">
        <span className={cn("inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg", ACCENT.wait.icon)} aria-hidden>
          <Clock className="h-4 w-4" />
        </span>
        <p className="line-clamp-2 min-w-0 flex-1 text-sm font-semibold leading-tight text-slate-900" title={data.label}>
          {data.label}
        </p>
        <HereBadge count={data.here} word="waiting" />
      </div>
      <SourceHandle />
    </Card>
  );
}

export function ConditionNodeView({ data }: NodeProps<ConditionNode>) {
  return (
    <Card kind="condition" selected={data.selected}>
      <Num num={data.num} />
      <TargetHandle />
      <div className="space-y-1.5 p-3">
        <Head kind="condition" icon={<GitBranch className="h-4 w-4" />} eyebrow="If / else" title={data.question} badge={data.here ? <HereBadge count={data.here} /> : null} />
        <p className="truncate pl-[38px] text-xs text-slate-500" title={data.label}>
          {data.label}
        </p>
      </div>
      <SourceHandle id="yes" left="30%" />
      <SourceHandle id="no" left="70%" />
    </Card>
  );
}

export function WaitForNodeView({ data }: NodeProps<WaitForNode>) {
  return (
    <Card kind="waitFor" selected={data.selected}>
      <Num num={data.num} />
      <TargetHandle />
      <div className="space-y-1.5 p-3">
        <Head kind="waitFor" icon={<Hourglass className="h-4 w-4" />} eyebrow="Wait for" title={data.label} badge={<HereBadge count={data.here} word="waiting" />} />
        <p className="truncate pl-[38px] text-xs text-slate-500" title={data.detail}>
          {data.detail}
        </p>
      </div>
      <SourceHandle id="event" left="30%" />
      <SourceHandle id="timeout" left="70%" />
    </Card>
  );
}

export function ExitNodeView({ data }: NodeProps<ExitNode>) {
  return (
    <Card kind="exit" selected={data.selected}>
      <Num num={data.num} />
      <TargetHandle />
      <div className="space-y-1 p-3">
        <Head kind="exit" icon={<LogOut className="h-4 w-4" />} eyebrow={data.moveTo ? "Exit and move" : "Exit"} title={data.label} />
        <p className="pl-[38px] text-xs text-slate-500">
          {n(data.finished)} left here{data.moveTo ? ` · then ${data.moveTo.replace(/_/g, " ")}` : ""}
        </p>
      </div>
    </Card>
  );
}

export function EndNodeView({ data }: NodeProps<EndNode>) {
  return (
    <div
      className={cn(
        "flex h-full w-full items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 text-xs font-medium text-slate-500",
        data.selected && "ring-2 ring-indigo-500 ring-offset-2"
      )}
    >
      <Handle type="target" position={Position.Top} className={handleCls} isConnectable={false} />
      <CircleStop className="h-3.5 w-3.5" aria-hidden />
      End{data.finished != null ? <span className="tabular-nums text-slate-700">· {n(data.finished)}</span> : null}
    </div>
  );
}

export function GoalNodeView({ data }: NodeProps<GoalNode>) {
  return (
    <Card kind="goal" selected={data.selected} className="border-dashed">
      <div className="space-y-2 p-3">
        <Head kind="goal" icon={<Flag className="h-4 w-4" />} eyebrow="Goal (ends the sequence early)" title={data.label} />
        <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-2">
          <Stat label="Reached" value={n(data.reached)} />
          <Stat label="Goal rate" value={pct(data.rate)} />
        </div>
      </div>
    </Card>
  );
}

export const FLOW_NODE_TYPES = {
  trigger: TriggerNodeView,
  email: EmailNodeView,
  wait: WaitNodeView,
  condition: ConditionNodeView,
  waitFor: WaitForNodeView,
  exit: ExitNodeView,
  end: EndNodeView,
  goal: GoalNodeView,
};

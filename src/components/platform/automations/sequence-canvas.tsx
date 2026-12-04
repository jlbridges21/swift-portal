"use client";

import "@xyflow/react/dist/style.css";
import { useCallback, useMemo, useRef } from "react";
import {
  Background,
  BackgroundVariant,
  ControlButton,
  Controls,
  MarkerType,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  type Edge,
  type ReactFlowInstance,
} from "@xyflow/react";
import { ArrowUpToLine } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SequenceDefinition } from "@/lib/lifecycle/types";
import type { SequenceStats, StepStats } from "@/lib/lifecycle/console-data";
import { layeredLayout, type LayoutEdge } from "@/components/platform/automations/graph-layout";
import { FLOW_NODE_TYPES, NODE_SIZE, type FlowKind, type FlowNode } from "@/components/platform/automations/flow-nodes";
import { CONDITION_LABELS, GOAL_LABELS, TRIGGER_LABELS, waitForLabel, waitLabel } from "@/components/platform/automations/labels";
import type { StepOverride } from "@/components/platform/automations/step-panel";

export const TRIGGER_ID = "__trigger";
export const GOAL_ID = "__goal";
const endId = (stepKey: string) => `__end:${stepKey}`;

const EDGE_COLOR = "#94a3b8";
const YES_COLOR = "#059669";
const NO_COLOR = "#e11d48";

const KIND_COLOR: Record<FlowKind, string> = {
  trigger: "#10b981",
  email: "#6366f1",
  wait: "#f59e0b",
  condition: "#8b5cf6",
  waitFor: "#0ea5e9",
  exit: "#94a3b8",
  end: "#cbd5e1",
  goal: "#059669",
};

type Built = { nodes: FlowNode[]; edges: Edge[] };

/** Zeros for a step with no events (kept here: console-data is server-only). */
export const emptyStep = (): StepStats => ({ here: 0, sent: 0, clicked: 0, skipped: 0, failed: 0, skipReasons: {}, failReasons: {}, outcomes: {}, finished: 0, lastAt: null });

/** Sequence definition + counts → positioned React Flow nodes and edges. */
export function buildSequenceGraph(
  seq: SequenceDefinition,
  stats: SequenceStats,
  overrides: Record<string, StepOverride>,
  selected: string | null,
  nums: Map<string, number>,
  windowDays: number
): Built {
  const st = (key: string) => stats.steps[key] ?? emptyStep();
  const stepByKey = new Map(seq.steps.map((s) => [s.key, s]));
  type Proto = { id: string; kind: FlowKind; data: Record<string, unknown> };
  const protos: Proto[] = [];
  const layoutEdges: LayoutEdge[] = [];
  const edges: Edge[] = [];
  const n = (v: number) => v.toLocaleString("en-US");

  const edge = (source: string, target: string, opts: { handle?: string; label?: string; color?: string; dashed?: boolean } = {}) => {
    if (!target) return;
    layoutEdges.push({ source, target });
    const color = opts.color ?? EDGE_COLOR;
    edges.push({
      id: `${source}->${target}:${opts.handle ?? ""}`,
      source,
      target,
      sourceHandle: opts.handle,
      type: "smoothstep",
      markerEnd: { type: MarkerType.ArrowClosed, color, width: 18, height: 18 },
      style: { stroke: color, strokeWidth: 1.75, ...(opts.dashed ? { strokeDasharray: "5 4" } : {}) },
      label: opts.label,
      labelStyle: opts.label ? { fill: color, fontWeight: 600, fontSize: 12 } : undefined,
      labelBgStyle: opts.label ? { fill: "#ffffff", stroke: color, strokeWidth: 1 } : undefined,
      labelBgPadding: [7, 4],
      labelBgBorderRadius: 999,
    });
  };
  /** A step's next pointer: a real step, or an End marker when it is omitted. */
  const next = (from: string, target: string | undefined, opts: { handle?: string; label?: string; color?: string } = {}) => {
    if (target && stepByKey.has(target)) {
      edge(from, target, opts);
      return;
    }
    const id = opts.handle ? `${endId(from)}:${opts.handle}` : endId(from);
    protos.push({ id, kind: "end", data: { kind: "end", finished: null } });
    edge(from, id, opts);
  };

  protos.push({
    id: TRIGGER_ID,
    kind: "trigger",
    data: { kind: "trigger", label: TRIGGER_LABELS[seq.trigger] ?? seq.trigger, enteredAll: stats.enteredAll, entered: stats.entered, windowDays, enrolledNow: stats.enrolledNow },
  });
  edge(TRIGGER_ID, seq.entry);

  for (const step of seq.steps) {
    const s = st(step.key);
    const num = nums.get(step.key) ?? 0;
    switch (step.kind) {
      case "email": {
        const o = overrides[step.key];
        protos.push({
          id: step.key,
          kind: "email",
          data: {
            kind: "email",
            num,
            code: step.code,
            label: step.label,
            subject: o?.subject || step.content.subject,
            stream: step.stream,
            sent: s.sent,
            clickRate: s.sent ? s.clicked / s.sent : null,
            skipped: s.skipped,
            failed: s.failed,
            here: s.here,
            edited: Boolean(o && (o.subject || o.preheader || o.body)),
          },
        });
        next(step.key, step.next);
        break;
      }
      case "wait":
        protos.push({ id: step.key, kind: "wait", data: { kind: "wait", num, label: waitLabel(step), here: s.here } });
        next(step.key, step.next);
        break;
      case "condition": {
        protos.push({ id: step.key, kind: "condition", data: { kind: "condition", num, label: step.label, question: CONDITION_LABELS[step.test] ?? step.test, here: s.here } });
        next(step.key, step.yes, { handle: "yes", label: `Yes · ${n(s.outcomes.yes ?? 0)}`, color: YES_COLOR });
        next(step.key, step.no, { handle: "no", label: `No · ${n(s.outcomes.no ?? 0)}`, color: NO_COLOR });
        break;
      }
      case "waitFor": {
        protos.push({ id: step.key, kind: "waitFor", data: { kind: "waitFor", num, label: step.label, detail: waitForLabel(step), here: s.here } });
        next(step.key, step.onEvent, { handle: "event", label: `${GOAL_LABELS[step.event] ?? "Event"} · ${n(s.outcomes.event ?? 0)}`, color: YES_COLOR });
        next(step.key, step.onTimeout, { handle: "timeout", label: `Timed out · ${n(s.outcomes.timeout ?? 0)}`, color: NO_COLOR });
        break;
      }
      case "exit":
        protos.push({ id: step.key, kind: "exit", data: { kind: "exit", num, label: step.label, moveTo: step.moveTo ?? null, finished: s.finished } });
        break;
    }
  }

  // The engine logs every end-of-sequence completion on step "end", so the count can't be split
  // by branch: show it on the End marker only when there is one.
  const ends = protos.filter((p) => p.kind === "end");
  if (ends.length === 1) ends[0].data.finished = stats.steps.end?.finished ?? 0;

  const pos = layeredLayout(
    [TRIGGER_ID],
    protos.map((p) => ({ id: p.id, ...NODE_SIZE[p.kind] })),
    layoutEdges,
    { colWidth: 330, rowGap: 64 }
  );

  const nodes = protos.map((p) => {
    const at = pos.get(p.id) ?? { x: 0, y: 0 };
    const size = NODE_SIZE[p.kind];
    return {
      id: p.id,
      type: p.kind,
      position: { x: at.x, y: at.y },
      width: size.width,
      height: size.height,
      data: { ...p.data, selected: selected === p.id },
    } as FlowNode;
  });

  if (seq.goal) {
    const t = pos.get(TRIGGER_ID) ?? { x: 0, y: 0 };
    nodes.push({
      id: GOAL_ID,
      type: "goal",
      position: { x: t.x + NODE_SIZE.trigger.width + 60, y: t.y },
      width: NODE_SIZE.goal.width,
      height: NODE_SIZE.goal.height,
      data: { kind: "goal", label: seq.goalLabel || GOAL_LABELS[seq.goal] || seq.goal, reached: stats.goalAll, rate: stats.goalRate, selected: selected === GOAL_ID },
    });
  }
  return { nodes, edges };
}

const LEGEND: { kind: FlowKind; label: string }[] = [
  { kind: "trigger", label: "Trigger: who enters" },
  { kind: "email", label: "Email" },
  { kind: "wait", label: "Wait" },
  { kind: "condition", label: "If / else check" },
  { kind: "waitFor", label: "Wait for something" },
  { kind: "exit", label: "Exit" },
  { kind: "goal", label: "Goal: ends it early" },
];

/** One-line legend above the canvas, so it never covers a step. */
function Legend({ windowDays }: { windowDays: number }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted" aria-label="Legend">
      {LEGEND.map((l) => (
        <span key={l.kind} className="inline-flex items-center gap-1.5">
          <span className="h-3 w-1.5 rounded-sm" style={{ background: KIND_COLOR[l.kind] }} aria-hidden />
          {l.label}
        </span>
      ))}
      <span className="inline-flex items-center gap-1">
        <span className="rounded-full bg-indigo-600 px-1.5 text-[11px] font-semibold text-white">3 here</span> on that step now
      </span>
      <span className="inline-flex items-center gap-1">
        <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-slate-800 text-[10px] font-bold text-white">5</span> step number, same as List
      </span>
      <span>Counts: last {windowDays} days</span>
    </div>
  );
}

export function SequenceCanvas(props: {
  sequence: SequenceDefinition;
  stats: SequenceStats;
  overrides: Record<string, StepOverride>;
  nums: Map<string, number>;
  windowDays: number;
  ready: boolean;
  selected: string | null;
  onSelect: (id: string | null) => void;
}) {
  return (
    <ReactFlowProvider>
      <CanvasInner {...props} />
    </ReactFlowProvider>
  );
}

function CanvasInner({
  sequence,
  stats,
  overrides,
  nums,
  windowDays,
  ready,
  selected,
  onSelect,
}: {
  sequence: SequenceDefinition;
  stats: SequenceStats;
  overrides: Record<string, StepOverride>;
  nums: Map<string, number>;
  windowDays: number;
  ready: boolean;
  selected: string | null;
  onSelect: (id: string | null) => void;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const flow = useRef<ReactFlowInstance<FlowNode, Edge> | null>(null);
  const graph = useMemo(() => buildSequenceGraph(sequence, stats, overrides, selected, nums, windowDays), [sequence, stats, overrides, selected, nums, windowDays]);

  /** Readable start: the trigger at the top at 80% zoom when fitting everything would make cards unreadable. */
  const toStart = useCallback(() => {
    const rf = flow.current;
    const trig = graph.nodes.find((x) => x.id === TRIGGER_ID);
    if (!rf || !trig) return;
    const width = wrap.current?.clientWidth ?? 900;
    const zoom = width < 640 ? 0.62 : 0.8;
    const cx = trig.position.x + (NODE_SIZE.trigger.width + (sequence.goal ? NODE_SIZE.goal.width + 60 : 0)) / 2;
    void rf.setViewport({ x: width / 2 - cx * zoom, y: 28 - trig.position.y * zoom, zoom }, { duration: 200 });
  }, [graph.nodes, sequence.goal]);

  const onInit = useCallback(
    async (rf: ReactFlowInstance<FlowNode, Edge>) => {
      flow.current = rf;
      const focus = selected ? graph.nodes.find((x) => x.id === selected) : null;
      if (focus) {
        await rf.setCenter(focus.position.x + (focus.width ?? 0) / 2, focus.position.y + (focus.height ?? 0) / 2, { zoom: 0.9 });
        return;
      }
      await rf.fitView({ padding: 0.12, maxZoom: 1 });
      if (rf.getViewport().zoom < 0.55) toStart();
    },
    // Only on mount: later selection changes shouldn't move the view.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  return (
    <div className="space-y-2">
    <Legend windowDays={windowDays} />
    <div ref={wrap} className="relative h-[64dvh] min-h-[440px] overflow-hidden rounded-xl border border-border bg-slate-50 lg:h-[calc(100dvh-260px)] lg:min-h-[560px]">
      <ReactFlow
        nodes={graph.nodes}
        edges={graph.edges}
        nodeTypes={FLOW_NODE_TYPES}
        onInit={onInit}
        onNodeClick={(_, node) => onSelect(node.id)}
        onPaneClick={() => onSelect(null)}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        edgesFocusable={false}
        minZoom={0.15}
        maxZoom={1.75}
        proOptions={{ hideAttribution: true }}
        aria-label={`${sequence.name} workflow`}
      >
        <Background variant={BackgroundVariant.Dots} gap={18} size={1.2} color="#cbd5e1" />
        <Controls showInteractive={false} position="bottom-left">
          <ControlButton onClick={toStart} title="Back to the start" aria-label="Back to the start">
            <ArrowUpToLine />
          </ControlButton>
        </Controls>
        <MiniMap
          position="bottom-right"
          pannable
          zoomable
          className={cn("!hidden sm:!block")}
          nodeColor={(node) => KIND_COLOR[(node.type ?? "exit") as FlowKind] ?? EDGE_COLOR}
          maskColor="rgba(241,245,249,0.7)"
        />
      </ReactFlow>
      {!ready ? (
        <p className="pointer-events-none absolute right-3 top-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs text-amber-900">Counts show zero until database update v150 is applied.</p>
      ) : null}
    </div>
    </div>
  );
}

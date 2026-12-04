"use client";

import "@xyflow/react/dist/style.css";
import { useCallback, useMemo, useState } from "react";
import { Background, BackgroundVariant, Controls, MarkerType, MiniMap, ReactFlow, ReactFlowProvider, type Edge } from "@xyflow/react";
import type { SequenceDefinition, SequenceStep } from "@/lib/lifecycle/types";
import type { SequenceStats, StepStats } from "@/lib/lifecycle/console-data";
import { layeredLayout, type LayoutEdge } from "@/components/platform/automations/graph-layout";
import { FLOW_NODE_TYPES, NODE_SIZE, type FlowKind, type FlowNode } from "@/components/platform/automations/flow-nodes";
import { CONDITION_LABELS, GOAL_LABELS, TRIGGER_LABELS, waitForLabel, waitLabel } from "@/components/platform/automations/labels";
import { StepPanel, type PanelTarget, type PreviewSubject, type StepOverride } from "@/components/platform/automations/step-panel";

export const TRIGGER_ID = "__trigger";
export const GOAL_ID = "__goal";
const endId = (stepKey: string) => `__end:${stepKey}`;

const EDGE_COLOR = "#94a3b8";
const YES_COLOR = "#059669";
const NO_COLOR = "#e11d48";

type Built = { nodes: FlowNode[]; edges: Edge[] };

const emptyStep = (): StepStats => ({ here: 0, sent30: 0, sentAll: 0, clicked30: 0, clickedAll: 0, skipped30: 0, skippedAll: 0, failedAll: 0, outcomes: {}, outcomes30: {}, finishedAll: 0 });

/** Sequence definition + counts → positioned React Flow nodes and edges. */
export function buildSequenceGraph(seq: SequenceDefinition, stats: SequenceStats, overrides: Record<string, StepOverride>, selected: string | null): Built {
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
      labelStyle: opts.label ? { fill: color, fontWeight: 600, fontSize: 11 } : undefined,
      labelBgStyle: opts.label ? { fill: "#ffffff" } : undefined,
      labelBgPadding: [6, 3],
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
    data: { kind: "trigger", label: TRIGGER_LABELS[seq.trigger] ?? seq.trigger, enteredAll: stats.enteredAll, entered30: stats.entered30, enrolledNow: stats.enrolledNow },
  });
  edge(TRIGGER_ID, seq.entry);

  for (const step of seq.steps) {
    const s = st(step.key);
    switch (step.kind) {
      case "email": {
        const o = overrides[step.key];
        protos.push({
          id: step.key,
          kind: "email",
          data: {
            kind: "email",
            code: step.code,
            label: step.label,
            subject: o?.subject || step.content.subject,
            stream: step.stream,
            sentAll: s.sentAll,
            sent30: s.sent30,
            clickRate: s.sentAll ? s.clickedAll / s.sentAll : null,
            here: s.here,
            edited: Boolean(o && (o.subject || o.preheader || o.body)),
          },
        });
        next(step.key, step.next);
        break;
      }
      case "wait":
        protos.push({ id: step.key, kind: "wait", data: { kind: "wait", label: waitLabel(step), here: s.here } });
        next(step.key, step.next);
        break;
      case "condition": {
        protos.push({ id: step.key, kind: "condition", data: { kind: "condition", label: step.label, question: CONDITION_LABELS[step.test] ?? step.test, here: s.here } });
        next(step.key, step.yes, { handle: "yes", label: `Yes · ${n(s.outcomes.yes ?? 0)}`, color: YES_COLOR });
        next(step.key, step.no, { handle: "no", label: `No · ${n(s.outcomes.no ?? 0)}`, color: NO_COLOR });
        break;
      }
      case "waitFor": {
        protos.push({ id: step.key, kind: "waitFor", data: { kind: "waitFor", label: step.label, detail: waitForLabel(step), here: s.here } });
        next(step.key, step.onEvent, { handle: "event", label: `${GOAL_LABELS[step.event] ?? "Event"} · ${n(s.outcomes.event ?? 0)}`, color: YES_COLOR });
        next(step.key, step.onTimeout, { handle: "timeout", label: `Timed out · ${n(s.outcomes.timeout ?? 0)}`, color: NO_COLOR });
        break;
      }
      case "exit":
        protos.push({ id: step.key, kind: "exit", data: { kind: "exit", label: step.label, moveTo: step.moveTo ?? null, finished: s.finishedAll } });
        break;
    }
  }

  // The engine logs every end-of-sequence completion on step "end", so the count can't be split
  // by branch: show it on the End marker only when there is one.
  const ends = protos.filter((p) => p.kind === "end");
  if (ends.length === 1) ends[0].data.finished = stats.steps.end?.finishedAll ?? 0;

  const pos = layeredLayout(
    [TRIGGER_ID],
    protos.map((p) => ({ id: p.id, ...NODE_SIZE[p.kind] })),
    layoutEdges,
    { colWidth: 330, rowGap: 72 }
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
      data: { kind: "goal", label: seq.goalLabel || GOAL_LABELS[seq.goal] || seq.goal, reached: stats.goal, rate: stats.goalRate, selected: selected === GOAL_ID },
    });
  }
  return { nodes, edges };
}

function targetFor(seq: SequenceDefinition, id: string): PanelTarget | null {
  if (id === TRIGGER_ID) return { kind: "trigger" };
  if (id === GOAL_ID) return { kind: "goal" };
  if (id.startsWith("__end:")) {
    const from = id.slice("__end:".length).split(":")[0];
    return { kind: "end", fromStep: from };
  }
  const step: SequenceStep | undefined = seq.steps.find((s) => s.key === id);
  return step ? { kind: "step", step } : null;
}

export function SequenceCanvas(props: {
  sequence: SequenceDefinition;
  stats: SequenceStats;
  overrides: Record<string, StepOverride>;
  previewSubjects: PreviewSubject[];
  ready: boolean;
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
  previewSubjects,
  ready,
}: {
  sequence: SequenceDefinition;
  stats: SequenceStats;
  overrides: Record<string, StepOverride>;
  previewSubjects: PreviewSubject[];
  ready: boolean;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const graph = useMemo(() => buildSequenceGraph(sequence, stats, overrides, selected), [sequence, stats, overrides, selected]);
  const target = selected ? targetFor(sequence, selected) : null;
  const close = useCallback(() => setSelected(null), []);

  return (
    <div className="relative h-[68dvh] min-h-[460px] overflow-hidden rounded-xl border border-border bg-slate-50 lg:h-[calc(100dvh-var(--platform-sticky-top,64px)-220px)] lg:min-h-[560px]">
      <ReactFlow
        nodes={graph.nodes}
        edges={graph.edges}
        nodeTypes={FLOW_NODE_TYPES}
        onNodeClick={(_, node) => setSelected(node.id)}
        onPaneClick={close}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        edgesFocusable={false}
        fitView
        fitViewOptions={{ padding: 0.15, maxZoom: 1 }}
        minZoom={0.15}
        maxZoom={1.75}
        proOptions={{ hideAttribution: true }}
        aria-label={`${sequence.name} workflow`}
      >
        <Background variant={BackgroundVariant.Dots} gap={18} size={1.2} color="#cbd5e1" />
        <Controls showInteractive={false} position="bottom-left" />
        <MiniMap
          position="bottom-right"
          pannable
          zoomable
          className="!hidden sm:!block"
          nodeColor={(node) =>
            ({ trigger: "#10b981", email: "#6366f1", wait: "#f59e0b", condition: "#8b5cf6", waitFor: "#0ea5e9", exit: "#94a3b8", end: "#cbd5e1", goal: "#059669" })[node.type ?? ""] ?? "#94a3b8"
          }
          maskColor="rgba(241,245,249,0.7)"
        />
      </ReactFlow>
      {!ready ? (
        <p className="pointer-events-none absolute left-3 top-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs text-amber-900">
          Counts show zero until database update v150 is applied.
        </p>
      ) : null}
      {target ? (
        <StepPanel
          key={selected ?? ""}
          sequence={sequence}
          target={target}
          stats={stats}
          override={target.kind === "step" ? overrides[target.step.key] ?? null : null}
          previewSubjects={previewSubjects}
          onClose={close}
        />
      ) : null}
    </div>
  );
}

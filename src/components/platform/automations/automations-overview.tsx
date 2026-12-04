"use client";

import "@xyflow/react/dist/style.css";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  Background,
  BackgroundVariant,
  Controls,
  Handle,
  MarkerType,
  Position,
  ReactFlow,
  ReactFlowProvider,
  type Edge,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import { ArrowRight, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { ConsoleBadge } from "@/components/platform/console/status-badge";
import { STAGE_POSITIONS, STAGE_TRANSITIONS } from "@/components/platform/automations/labels";
import { EnrollExistingButton, SequenceStatusControl, type SequenceSummary } from "@/components/platform/automations/sequence-actions";
import type { SequenceKey } from "@/lib/lifecycle/types";

const n = (v: number) => v.toLocaleString("en-US");
const pct = (v: number | null) => (v == null ? "—" : `${Math.round(v * 100)}%`);

const W = 264;
const H = 128;
const COL = 320;
const ROW = 190;

type SeqNodeData = { seq: SequenceSummary };
type SeqNode = Node<SeqNodeData, "sequence">;

function SequenceNodeView({ data }: NodeProps<SeqNode>) {
  const s = data.seq;
  const active = s.status === "active";
  return (
    <div
      className={cn(
        "relative h-full w-full cursor-pointer rounded-xl border border-l-4 border-slate-200 bg-white p-3 text-left shadow-[0_1px_3px_rgba(15,23,42,0.08)] transition-shadow hover:shadow-md",
        active ? "border-l-emerald-500" : "border-l-slate-300"
      )}
    >
      <Handle type="target" position={Position.Top} isConnectable={false} className="!h-2 !w-2 !border-2 !border-white !bg-slate-400" />
      <div className="flex items-start gap-2.5">
        <span className={cn("inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold", active ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600")}>
          {s.letter}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-slate-900" title={s.name}>
            {s.name}
          </p>
          <p className="truncate text-[11px] text-slate-500" title={s.triggerLabel}>
            {s.triggerLabel}
          </p>
        </div>
        <span
          className={cn(
            "shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold",
            active ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200" : "bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-200"
          )}
        >
          {active ? "Active" : "Paused"}
        </span>
      </div>
      <div className="mt-2.5 grid grid-cols-3 gap-2 border-t border-slate-100 pt-2">
        <div>
          <p className="text-[10px] uppercase tracking-wide text-slate-500">Enrolled</p>
          <p className="text-base font-semibold tabular-nums text-slate-900">{n(s.enrolledNow)}</p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-wide text-slate-500">Sent 30d</p>
          <p className="text-base font-semibold tabular-nums text-slate-900">{n(s.sent30)}</p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-wide text-slate-500">Goal rate</p>
          <p className="text-base font-semibold tabular-nums text-slate-900">{pct(s.goalRate)}</p>
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} isConnectable={false} className="!h-2 !w-2 !border-2 !border-white !bg-slate-400" />
    </div>
  );
}

const NODE_TYPES = { sequence: SequenceNodeView };

/** Lifecycle overview: one node per sequence, linked by the stage transitions. */
function OverviewCanvas({ sequences }: { sequences: SequenceSummary[] }) {
  const router = useRouter();
  const { nodes, edges } = useMemo(() => {
    const keys = new Set(sequences.map((s) => s.key));
    let extraRow = 5;
    let extraCol = 0;
    const nodes: SeqNode[] = sequences.map((s) => {
      let p = STAGE_POSITIONS[s.key as SequenceKey];
      if (!p) {
        p = { col: extraCol, row: extraRow };
        extraCol += 1;
        if (extraCol > 3) {
          extraCol = 0;
          extraRow += 1;
        }
      }
      return { id: s.key, type: "sequence", position: { x: p.col * COL, y: p.row * ROW }, width: W, height: H, data: { seq: s } };
    });
    const edges: Edge[] = STAGE_TRANSITIONS.filter((t) => keys.has(t.from) && keys.has(t.to)).map((t) => ({
      id: `${t.from}->${t.to}`,
      source: t.from,
      target: t.to,
      type: "smoothstep",
      label: t.label,
      labelStyle: { fill: "#475569", fontSize: 11, fontWeight: 500 },
      labelBgStyle: { fill: "#ffffff" },
      labelBgPadding: [6, 3] as [number, number],
      labelBgBorderRadius: 999,
      markerEnd: { type: MarkerType.ArrowClosed, color: "#94a3b8", width: 18, height: 18 },
      style: { stroke: "#94a3b8", strokeWidth: 1.6, ...(t.dashed ? { strokeDasharray: "5 4" } : {}) },
    }));
    return { nodes, edges };
  }, [sequences]);

  if (!sequences.length) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-border bg-slate-50 px-6 text-center text-sm text-muted">
        No sequences are defined yet. They appear here as soon as the sequence files are added.
      </div>
    );
  }

  return (
    <div className="h-[60dvh] min-h-[420px] overflow-hidden rounded-xl border border-border bg-slate-50 lg:h-[600px]">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={NODE_TYPES}
        onNodeClick={(_, node) => router.push(`/platform/automations/${node.id}`)}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        edgesFocusable={false}
        fitView
        fitViewOptions={{ padding: 0.12, maxZoom: 1 }}
        minZoom={0.2}
        maxZoom={1.5}
        proOptions={{ hideAttribution: true }}
        aria-label="Lifecycle email automation overview"
      >
        <Background variant={BackgroundVariant.Dots} gap={18} size={1.2} color="#cbd5e1" />
        <Controls showInteractive={false} position="bottom-left" />
      </ReactFlow>
    </div>
  );
}

/**
 * Eligible counts load after the page, one sequence at a time: each count reads the trigger
 * snapshot, so they stay off the page render and never run in parallel.
 */
function useEligibleCounts(keys: string[]): Record<string, number | null> {
  const [counts, setCounts] = useState<Record<string, number | null>>({});
  const joined = keys.join(",");
  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      for (const key of joined ? joined.split(",") : []) {
        if (cancelled) return;
        let value: number | null = null;
        try {
          const res = await fetch(`/api/platform/automations/${key}/enroll-existing`, { credentials: "include", cache: "no-store" });
          const data = (await res.json().catch(() => ({}))) as { eligible?: number };
          value = res.ok && typeof data.eligible === "number" ? data.eligible : null;
        } catch {
          value = null;
        }
        if (!cancelled) setCounts((c) => ({ ...c, [key]: value }));
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, [joined]);
  return counts;
}

export function AutomationsOverview({ sequences: base }: { sequences: SequenceSummary[] }) {
  const eligible = useEligibleCounts(base.map((s) => s.key));
  const sequences = useMemo(() => base.map((s) => (s.key in eligible ? { ...s, eligible: eligible[s.key] } : s)), [base, eligible]);
  return (
    <div className="space-y-6">
      <ReactFlowProvider>
        <OverviewCanvas sequences={sequences} />
      </ReactFlowProvider>

      {sequences.length ? (
        <section className="rounded-xl border border-border bg-card" aria-label="Sequences">
          <header className="border-b border-border px-4 py-3 sm:px-5">
            <h2 className="text-base font-semibold text-heading">Sequences</h2>
            <p className="mt-0.5 text-sm text-muted">Every sequence starts paused. Switching one on only enrolls accounts whose trigger happens from then on.</p>
          </header>
          <ul className="divide-y divide-border">
            {sequences.map((s) => (
              <li key={s.key} className="flex flex-col gap-3 px-4 py-4 sm:px-5 lg:flex-row lg:items-center">
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <span
                    className={cn(
                      "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold",
                      s.status === "active" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600"
                    )}
                  >
                    {s.letter}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link href={`/platform/automations/${s.key}`} className="font-semibold text-heading hover:text-accent hover:underline">
                        {s.name}
                      </Link>
                      <ConsoleBadge tone={s.status === "active" ? "good" : "neutral"}>{s.status === "active" ? "Active" : "Paused"}</ConsoleBadge>
                      {s.audience === "partner" ? <ConsoleBadge tone="accent">Partners</ConsoleBadge> : null}
                    </div>
                    <p className="mt-0.5 text-sm text-muted">{s.description}</p>
                    <p className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-muted">
                      <span>Starts when: {s.triggerLabel}</span>
                      {s.goalLabel ? <span>Goal: {s.goalLabel}</span> : null}
                      <span>
                        {s.emails} {s.emails === 1 ? "email" : "emails"}, {s.steps} steps
                      </span>
                    </p>
                  </div>
                </div>
                <dl className="grid grid-cols-3 gap-4 text-sm lg:w-72">
                  <div>
                    <dt className="flex items-center gap-1 text-xs text-muted">
                      <Users className="h-3 w-3" aria-hidden />
                      Enrolled
                    </dt>
                    <dd className="font-semibold tabular-nums text-heading">{n(s.enrolledNow)}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">Sent 30d</dt>
                    <dd className="font-semibold tabular-nums text-heading">{n(s.sent30)}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">Goal rate</dt>
                    <dd className="font-semibold tabular-nums text-heading">{pct(s.goalRate)}</dd>
                  </div>
                </dl>
                <div className="flex flex-wrap items-center gap-3 lg:w-[22rem] lg:justify-end">
                  <SequenceStatusControl seq={s} />
                  <EnrollExistingButton seq={s} pending={!(s.key in eligible)} />
                  <Link href={`/platform/automations/${s.key}`} className="inline-flex min-h-9 items-center gap-1 text-sm font-medium text-accent hover:underline">
                    Open <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

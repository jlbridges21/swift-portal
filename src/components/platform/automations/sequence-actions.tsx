"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { UserPlus } from "lucide-react";
import { cn } from "@/lib/utils";
import { ConfirmAction } from "@/components/platform/console/confirm-action";
import { Switch } from "@/components/ui/switch";

export type SequenceSummary = {
  key: string;
  letter: string;
  name: string;
  description: string;
  audience: "business" | "partner";
  /** "New trials", "Customers who canceled"... */
  audienceLine: string;
  stage: "alerts" | "trial" | "paying" | "at_risk" | "lost" | "partners";
  triggerLabel: string;
  goalLabel: string | null;
  status: "active" | "paused";
  activatedAt: string | null;
  enrolledNow: number;
  enteredAll: number;
  /** In the page's window (7 / 30 / 90 days): */
  entered: number;
  sent: number;
  clicked: number;
  clickRate: number | null;
  skipped: number;
  failed: number;
  goal: number;
  /** All time. */
  goalAll: number;
  goalRate: number | null;
  lastActivityAt: string | null;
  /** Null when it couldn't be counted. */
  eligible: number | null;
  replacesLegacy: string[];
  steps: number;
  emails: number;
};

const n = (v: number) => v.toLocaleString("en-US");
const who = (s: SequenceSummary, count: number) => (s.audience === "partner" ? (count === 1 ? "partner" : "partners") : count === 1 ? "business" : "businesses");

async function post(url: string, body?: unknown): Promise<{ ok: boolean; data: Record<string, unknown> }> {
  const res = await fetch(url, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  return { ok: res.ok, data };
}

/** On/off for a sequence, with a confirmation that says exactly what changes. */
export function SequenceStatusControl({ seq, variant = "switch" }: { seq: SequenceSummary; variant?: "switch" | "segmented" }) {
  const router = useRouter();
  const [confirm, setConfirm] = useState<"active" | "paused" | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const active = seq.status === "active";

  const run = async () => {
    if (!confirm) return;
    setBusy(true);
    setError(null);
    const { ok, data } = await post(`/api/platform/automations/${seq.key}/status`, { status: confirm });
    setBusy(false);
    if (!ok) {
      setError(typeof data.error === "string" ? data.error : "Couldn't change the status.");
      return;
    }
    setConfirm(null);
    router.refresh();
  };

  const legacy = seq.replacesLegacy.length ? seq.replacesLegacy.join(", ") : null;
  const consequences =
    confirm === "active"
      ? [
          `New ${who(seq, 2)} from now on will enter when: ${seq.triggerLabel.toLowerCase()}.`,
          seq.eligible == null
            ? "Existing accounts that already match don't enter. You can enroll them separately with Enroll existing."
            : `${n(seq.eligible)} existing ${who(seq, seq.eligible)} already ${seq.eligible === 1 ? "matches" : "match"} and can be enrolled separately with Enroll existing.`,
          "The first emails go out on the next run (every 10 minutes), within the send caps.",
          ...(legacy ? [`The old templates it replaces stop sending: ${legacy}.`] : []),
        ]
      : [
          `Nobody new enters and no more emails from ${seq.name} go out.`,
          `${n(seq.enrolledNow)} ${who(seq, seq.enrolledNow)} on it now stay on their step and continue if you switch it back on.`,
          ...(legacy ? [`The old templates start sending again: ${legacy}.`] : []),
        ];

  return (
    <>
      {variant === "switch" ? (
        <label className="inline-flex items-center gap-2 text-sm">
          <Switch checked={active} onCheckedChange={(v) => setConfirm(v ? "active" : "paused")} aria-label={`${seq.name}: ${active ? "active" : "paused"}`} />
          <span className={cn("font-medium", active ? "text-emerald-700" : "text-muted")}>{active ? "Active" : "Paused"}</span>
        </label>
      ) : (
        <div role="radiogroup" aria-label="Sequence status" className="inline-flex rounded-lg border border-border bg-card p-0.5">
          {(
            [
              ["paused", "Draft"],
              ["active", "Active"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={seq.status === value}
              onClick={() => seq.status !== value && setConfirm(value)}
              title={value === "paused" ? "Draft: paused, sends nothing" : "Active: enrolls and sends"}
              className={cn(
                "min-h-9 rounded-md px-3.5 text-sm font-semibold",
                seq.status === value ? (value === "active" ? "bg-emerald-600 text-white" : "bg-slate-700 text-white") : "text-muted hover:text-heading"
              )}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <ConfirmAction
        open={confirm !== null}
        onClose={() => {
          setConfirm(null);
          setError(null);
        }}
        onConfirm={run}
        busy={busy}
        title={confirm === "active" ? `Switch on ${seq.letter} · ${seq.name}?` : `Pause ${seq.letter} · ${seq.name}?`}
        description={error ? <p className="text-red-700">{error}</p> : undefined}
        consequences={consequences}
        confirmLabel={confirm === "active" ? "Switch on" : "Pause"}
        destructive={confirm === "paused"}
      />
    </>
  );
}

/** "Enroll existing (N eligible)": puts accounts that already match the trigger into the sequence. */
export function EnrollExistingButton({ seq, className, pending = false }: { seq: SequenceSummary; className?: string; pending?: boolean }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<number | null>(null);
  const count = seq.eligible;
  const disabled = pending || seq.status !== "active" || !count;

  const run = async () => {
    setBusy(true);
    setError(null);
    const { ok, data } = await post(`/api/platform/automations/${seq.key}/enroll-existing`);
    setBusy(false);
    if (!ok) {
      setError(typeof data.error === "string" ? data.error : "Couldn't enroll.");
      return;
    }
    setDone(typeof data.enrolled === "number" ? data.enrolled : 0);
    setOpen(false);
    router.refresh();
  };

  return (
    <>
      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen(true)}
        title={seq.status !== "active" ? "Switch the sequence on first" : !count ? "Nobody to enroll" : undefined}
        className={cn(
          "inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-sm font-medium text-heading hover:bg-accent-subtle disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
      >
        <UserPlus className="h-4 w-4" aria-hidden />
        Enroll existing ({pending ? "…" : count == null ? "?" : n(count)} eligible)
      </button>
      {done != null ? <span className="text-xs text-emerald-700">Enrolled {n(done)}.</span> : null}
      <ConfirmAction
        open={open}
        onClose={() => {
          setOpen(false);
          setError(null);
        }}
        onConfirm={run}
        busy={busy}
        title={`Enroll ${n(count ?? 0)} existing ${who(seq, count ?? 0)}?`}
        description={error ? <p className="text-red-700">{error}</p> : undefined}
        consequences={[
          `${n(count ?? 0)} ${who(seq, count ?? 0)} that match "${seq.triggerLabel.toLowerCase()}" today enter ${seq.name} at its first step.`,
          "Their first email can go out on the next run (within 10 minutes), within the send caps.",
          "Each account enters once. Anyone already enrolled is skipped.",
        ]}
        confirmLabel="Enroll"
      />
    </>
  );
}

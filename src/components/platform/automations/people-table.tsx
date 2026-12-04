"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Search, UserMinus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SequenceDefinition } from "@/lib/lifecycle/types";
import type { SequencePerson } from "@/lib/lifecycle/console-data";
import { ConsoleBadge } from "@/components/platform/console/status-badge";
import { ConfirmAction } from "@/components/platform/console/confirm-action";
import { consoleDateTime } from "@/lib/platform-time";
import { reasonLabel } from "@/components/platform/automations/labels";
import { nextEmailFrom, stepShortName } from "@/components/platform/automations/sequence-outline";
import { ENROLLMENT_STATUS } from "@/components/platform/automations/journey-drawer";
import { n } from "@/components/platform/automations/fmt";

const FILTERS: { id: string; label: string }[] = [
  { id: "active", label: "In progress" },
  { id: "goal", label: "Goal reached" },
  { id: "completed", label: "Finished" },
  { id: "exited", label: "Left early" },
  { id: "", label: "Everyone" },
];

type State = { status: "loading" } | { status: "ready"; total: number; people: SequencePerson[] } | { status: "error" };

function NextEmail({ seq, p, nums }: { seq: SequenceDefinition; p: SequencePerson; nums: Map<string, number> }) {
  if (p.status !== "active") return <span className="text-muted">—</span>;
  const next = nextEmailFrom(seq, p.currentStep);
  const when = p.nextRunAt ? `${consoleDateTime(p.nextRunAt)} CT` : null;
  if (next.kind === "email") {
    const direct = p.currentStep === next.step.key;
    return (
      <span>
        <span className="font-medium text-heading">
          {next.step.code} {next.step.label}
        </span>
        {when ? <span className="block text-xs text-muted">{direct ? "Sends" : "Next step"} {when}</span> : null}
      </span>
    );
  }
  if (next.kind === "depends") {
    return (
      <span>
        <span className="text-heading">Depends on a check</span>
        <span className="block text-xs text-muted" title={next.question}>
          {stepShortName(seq, p.currentStep, nums)}
          {when ? `, ${when}` : ""}
        </span>
      </span>
    );
  }
  return <span className="text-muted">No more emails</span>;
}

/** Everyone in one sequence: search, filter by status, open a journey, remove one person. */
export function PeopleTable({ sequence, nums, onOpenJourney }: { sequence: SequenceDefinition; nums: Map<string, number>; onOpenJourney: (id: string) => void }) {
  const router = useRouter();
  const [filter, setFilter] = useState("active");
  const [q, setQ] = useState("");
  const [state, setState] = useState<State>({ status: "loading" });
  const [reload, setReload] = useState(0);
  const [removing, setRemoving] = useState<SequencePerson | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: "loading" });
    fetch(`/api/platform/automations/${sequence.key}/people${filter ? `?status=${filter}` : ""}`, { credentials: "include", cache: "no-store", signal: controller.signal })
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as { total?: number; people?: SequencePerson[] };
        setState(res.ok ? { status: "ready", total: data.total ?? 0, people: data.people ?? [] } : { status: "error" });
      })
      .catch((err: Error) => {
        if (err.name !== "AbortError") setState({ status: "error" });
      });
    return () => controller.abort();
  }, [sequence.key, filter, reload]);

  const rows = useMemo(() => {
    if (state.status !== "ready") return [];
    const term = q.trim().toLowerCase();
    return term ? state.people.filter((p) => p.subject.name.toLowerCase().includes(term)) : state.people;
  }, [state, q]);

  const remove = useCallback(async () => {
    if (!removing) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/platform/automations/enrollments/${removing.enrollmentId}/exit`, { method: "POST", credentials: "include" });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Couldn't remove.");
      setRemoving(null);
      setReload((r) => r + 1);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't remove.");
    } finally {
      setBusy(false);
    }
  }, [removing, router]);

  const who = sequence.audience === "partner" ? "partner" : "business";

  return (
    <section className="rounded-xl border border-border bg-card" aria-label="People">
      <header className="flex flex-wrap items-center gap-2 border-b border-border px-4 py-3">
        <div role="tablist" aria-label="Status" className="flex flex-wrap gap-1">
          {FILTERS.map((f) => (
            <button
              key={f.id || "all"}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={cn("min-h-8 rounded-full px-3 text-xs font-medium", filter === f.id ? "bg-slate-800 text-white" : "bg-subtle text-muted hover:text-heading")}
            >
              {f.label}
            </button>
          ))}
        </div>
        <label className="relative ml-auto w-full sm:w-64">
          <span className="sr-only">Search</span>
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Find a ${who}…`} className="h-9 w-full rounded-lg border border-border bg-card pl-8 pr-2.5 text-sm text-heading placeholder:text-muted" />
        </label>
      </header>

      {state.status === "loading" ? (
        <div className="flex h-40 items-center justify-center text-muted">
          <Loader2 className="h-5 w-5 animate-spin" aria-label="Loading" />
        </div>
      ) : state.status === "error" ? (
        <p className="px-4 py-8 text-center text-sm text-muted">Couldn&apos;t load the people in this sequence right now.</p>
      ) : !rows.length ? (
        <p className="px-4 py-10 text-center text-sm text-muted">
          {q ? "Nobody matches that search." : filter === "active" ? "Nobody is in this sequence right now. People appear here as soon as they enter." : "Nobody here yet."}
        </p>
      ) : (
        <>
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted">
                  <th className="px-4 py-2 font-medium">{who === "partner" ? "Partner" : "Business"}</th>
                  <th className="px-3 py-2 font-medium">Current step</th>
                  <th className="px-3 py-2 font-medium">Next email</th>
                  <th className="px-3 py-2 font-medium">Entered</th>
                  <th className="px-3 py-2 font-medium">Status</th>
                  <th className="px-3 py-2" aria-hidden />
                </tr>
              </thead>
              <tbody>
                {rows.map((p) => {
                  const st = ENROLLMENT_STATUS[p.status] ?? ENROLLMENT_STATUS.completed;
                  return (
                    <tr key={p.enrollmentId} className="border-b border-border last:border-b-0 hover:bg-subtle/40">
                      <td className="px-4 py-2.5">
                        <button type="button" onClick={() => onOpenJourney(p.subject.id)} className="text-left font-medium text-accent hover:underline">
                          {p.subject.name}
                        </button>
                        {p.enrolledBy === "manual" ? <span className="block text-xs text-muted">Added by hand</span> : null}
                      </td>
                      <td className="px-3 py-2.5 text-heading">{p.status === "active" ? stepShortName(sequence, p.currentStep, nums) : <span className="text-muted">—</span>}</td>
                      <td className="px-3 py-2.5">
                        <NextEmail seq={sequence} p={p} nums={nums} />
                      </td>
                      <td className="px-3 py-2.5 text-xs text-muted">{consoleDateTime(p.enteredAt)} CT</td>
                      <td className="px-3 py-2.5">
                        <ConsoleBadge tone={st.tone}>{st.label}</ConsoleBadge>
                        {p.status === "exited" && p.exitReason ? <span className="mt-0.5 block text-xs text-muted">{reasonLabel(p.exitReason.split(":")[0])}</span> : null}
                      </td>
                      <td className="px-3 py-2.5 text-right">
                        {p.status === "active" ? (
                          <button
                            type="button"
                            onClick={() => setRemoving(p)}
                            className="inline-flex min-h-8 items-center gap-1 rounded-md border border-border px-2 text-xs font-medium text-muted hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                          >
                            <UserMinus className="h-3.5 w-3.5" aria-hidden />
                            Remove
                          </button>
                        ) : null}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <ul className="divide-y divide-border md:hidden">
            {rows.map((p) => {
              const st = ENROLLMENT_STATUS[p.status] ?? ENROLLMENT_STATUS.completed;
              return (
                <li key={p.enrollmentId} className="px-4 py-3">
                  <div className="flex items-center justify-between gap-2">
                    <button type="button" onClick={() => onOpenJourney(p.subject.id)} className="truncate text-left text-sm font-medium text-accent">
                      {p.subject.name}
                    </button>
                    <ConsoleBadge tone={st.tone}>{st.label}</ConsoleBadge>
                  </div>
                  <p className="mt-0.5 text-xs text-muted">
                    {p.status === "active" ? `${stepShortName(sequence, p.currentStep, nums)} · ` : ""}entered {consoleDateTime(p.enteredAt)} CT
                  </p>
                </li>
              );
            })}
          </ul>
          <p className="border-t border-border px-4 py-2 text-xs text-muted">
            {n(rows.length)} shown{state.total > state.people.length ? ` of ${n(state.total)} (newest 500)` : ""}. Click a name for the full journey across sequences.
          </p>
        </>
      )}

      <ConfirmAction
        open={removing !== null}
        onClose={() => {
          setRemoving(null);
          setError(null);
        }}
        onConfirm={() => void remove()}
        busy={busy}
        destructive
        title={`Remove ${removing?.subject.name ?? ""} from ${sequence.name}?`}
        description={error ? <p className="text-red-700">{error}</p> : undefined}
        consequences={[
          "They leave now and get no more emails from this sequence.",
          "They won't re-enter it this cycle. Other sequences aren't affected.",
          "It shows in their journey as Removed by a super admin.",
        ]}
        confirmLabel="Remove"
      />
    </section>
  );
}

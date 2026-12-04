"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Ban, Check, DoorOpen, Loader2, LogIn, Search, UserPlus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SequenceDefinition } from "@/lib/lifecycle/types";
import type { SequenceEligibility } from "@/lib/lifecycle/console-data";
import { consoleDate } from "@/lib/platform-time";
import { EnrollExistingButton, type SequenceSummary } from "@/components/platform/automations/sequence-actions";
import { TRIGGER_LABELS } from "@/components/platform/automations/labels";
import type { SequenceStory } from "@/components/platform/automations/sequence-outline";
import { n } from "@/components/platform/automations/fmt";

type State = { status: "loading" } | { status: "ready"; item: SequenceEligibility | null } | { status: "error" };

function RuleCard({ icon, title, tone, children }: { icon: ReactNode; title: string; tone: string; children: ReactNode }) {
  return (
    <section className="rounded-xl border border-border bg-card p-4">
      <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold text-heading">
        <span className={cn("inline-flex h-7 w-7 items-center justify-center rounded-lg", tone)} aria-hidden>
          {icon}
        </span>
        {title}
      </h3>
      <div className="space-y-2 text-sm text-foreground">{children}</div>
    </section>
  );
}

/**
 * "Who enters": the trigger in plain English, what makes someone leave, who is excluded (with
 * live counts) and everyone eligible right now, each with an Enroll button.
 */
export function EnrollmentRules({
  sequence,
  summary,
  story,
  onOpenJourney,
}: {
  sequence: SequenceDefinition;
  summary: SequenceSummary;
  story: SequenceStory;
  onOpenJourney: (id: string) => void;
}) {
  const router = useRouter();
  const [state, setState] = useState<State>({ status: "loading" });
  const [reload, setReload] = useState(0);
  const [q, setQ] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [done, setDone] = useState<Set<string>>(new Set());
  const [error, setError] = useState<string | null>(null);
  const active = summary.status === "active";

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: "loading" });
    fetch(`/api/platform/automations/eligibility?key=${sequence.key}&detail=1`, { credentials: "include", cache: "no-store", signal: controller.signal })
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as { items?: SequenceEligibility[] };
        setState(res.ok ? { status: "ready", item: data.items?.[0] ?? null } : { status: "error" });
      })
      .catch((err: Error) => {
        if (err.name !== "AbortError") setState({ status: "error" });
      });
    return () => controller.abort();
  }, [sequence.key, reload]);

  const item = state.status === "ready" ? state.item : null;
  const list = useMemo(() => {
    const all = item?.list ?? [];
    const term = q.trim().toLowerCase();
    return term ? all.filter((s) => s.name.toLowerCase().includes(term)) : all;
  }, [item, q]);

  const enrollOne = async (id: string) => {
    setBusyId(id);
    setError(null);
    try {
      const res = await fetch(`/api/platform/automations/${sequence.key}/enroll`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subjectId: id }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Couldn't enroll.");
      setDone((d) => new Set(d).add(id));
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't enroll.");
    } finally {
      setBusyId(null);
    }
  };

  const who = sequence.audience === "partner" ? "partners" : "businesses";
  const eligible = item?.eligible ?? null;

  return (
    <div className="space-y-4">
      <div className="grid gap-3 lg:grid-cols-3">
        <RuleCard icon={<LogIn className="h-4 w-4" />} title="Who enters" tone="bg-emerald-50 text-emerald-700">
          <p className="font-medium text-heading">{TRIGGER_LABELS[sequence.trigger]}</p>
          <p className="text-muted">{story.enters}</p>
          <p className="text-xs text-muted">
            Checked every 10 minutes. Each account enters once per cycle, and only if its trigger happens after the sequence is switched on. Anyone who already matched shows below.
          </p>
        </RuleCard>
        <RuleCard icon={<DoorOpen className="h-4 w-4" />} title="Leaves when" tone="bg-sky-50 text-sky-700">
          <ul className="list-disc space-y-1 pl-4 text-muted">
            {story.leaves.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </RuleCard>
        <RuleCard icon={<Ban className="h-4 w-4" />} title="Excluded" tone="bg-slate-100 text-slate-700">
          {state.status === "loading" ? (
            <p className="flex items-center gap-2 text-muted">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Counting…
            </p>
          ) : item?.exclusions?.length ? (
            <ul className="space-y-2">
              {item.exclusions.map((x) => (
                <li key={x.key}>
                  <p className="flex items-baseline justify-between gap-2">
                    <span className="font-medium text-heading">{x.label}</span>
                    <span className="tabular-nums text-heading">{x.count == null ? "—" : n(x.count)}</span>
                  </p>
                  <p className="text-xs text-muted">{x.detail}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted">Couldn&apos;t count exclusions right now.</p>
          )}
        </RuleCard>
      </div>

      <section className="rounded-xl border border-border bg-card" aria-label="Eligible now">
        <header className="flex flex-wrap items-center gap-3 border-b border-border px-4 py-3">
          <div className="min-w-0 flex-1">
            <h3 className="text-base font-semibold text-heading">
              Eligible now{eligible != null ? <span className="ml-1.5 tabular-nums text-muted">{n(eligible)}</span> : null}
            </h3>
            <p className="text-sm text-muted">
              {active
                ? `These ${who} match the trigger today but haven't entered (they matched before the sequence was switched on). Enroll one, or all of them.`
                : `These ${who} match the trigger today. Switch the sequence on first, then enroll them.`}
            </p>
          </div>
          <EnrollExistingButton seq={{ ...summary, eligible }} pending={state.status === "loading"} />
        </header>
        {item?.list && item.list.length > 8 ? (
          <div className="border-b border-border px-4 py-2">
            <label className="relative block sm:w-64">
              <span className="sr-only">Search</span>
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find…" className="h-9 w-full rounded-lg border border-border bg-card pl-8 pr-2.5 text-sm" />
            </label>
          </div>
        ) : null}
        {error ? <p className="border-b border-border bg-red-50 px-4 py-2 text-sm text-red-700">{error}</p> : null}
        {state.status === "loading" ? (
          <div className="flex h-32 items-center justify-center text-muted">
            <Loader2 className="h-5 w-5 animate-spin" aria-label="Loading" />
          </div>
        ) : state.status === "error" ? (
          <p className="px-4 py-8 text-center text-sm text-muted">
            Couldn&apos;t check who is eligible right now.{" "}
            <button type="button" className="font-medium text-accent hover:underline" onClick={() => setReload((r) => r + 1)}>
              Try again
            </button>
          </p>
        ) : !list.length ? (
          <p className="px-4 py-8 text-center text-sm text-muted">{q ? "Nobody matches that search." : `No ${who} are waiting. New ones enter on their own while the sequence is on.`}</p>
        ) : (
          <ul className="divide-y divide-border">
            {list.map((s) => (
              <li key={`${s.id}:${s.cycleKey}`} className="flex items-center gap-3 px-4 py-2.5">
                <div className="min-w-0 flex-1">
                  <button type="button" onClick={() => onOpenJourney(s.id)} className="truncate text-left text-sm font-medium text-accent hover:underline">
                    {s.name}
                  </button>
                  <p className="text-xs text-muted">Trigger happened {consoleDate(s.triggeredAt)}</p>
                </div>
                {done.has(s.id) ? (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                    <Check className="h-3.5 w-3.5" aria-hidden /> Enrolled
                  </span>
                ) : (
                  <button
                    type="button"
                    disabled={!active || busyId !== null}
                    onClick={() => void enrollOne(s.id)}
                    title={active ? "Enroll this account now" : "Switch the sequence on first"}
                    className="inline-flex min-h-8 items-center gap-1 rounded-md border border-border bg-card px-2.5 text-xs font-medium text-heading hover:bg-accent-subtle disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {busyId === s.id ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : <UserPlus className="h-3.5 w-3.5" aria-hidden />}
                    Enroll
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
        {item?.list && eligible != null && eligible > item.list.length ? <p className="border-t border-border px-4 py-2 text-xs text-muted">Showing the newest {n(item.list.length)} of {n(eligible)}.</p> : null}
      </section>
    </div>
  );
}

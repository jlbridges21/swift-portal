"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Fragment, useEffect, useMemo, useState, type ReactNode } from "react";
import { ArrowDown, ArrowRight, CheckCircle2, ChevronRight, CircleSlash, Info, Loader2, Mail, MailWarning, PauseCircle, TriangleAlert, UserMinus, Users, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { consoleDateTime, consoleDay, consoleRelative } from "@/lib/platform-time";
import type { DailyPoint, DayLateClick, DaySend, LifecycleTotals, SequenceEligibility } from "@/lib/lifecycle/console-data";
import { PlatformEmailPreviewProvider, useOpenPlatformEmail } from "@/components/platform/emails/sent-email-modal";
import { ConsoleBadge } from "@/components/platform/console/status-badge";
import { SequenceStatusControl, type SequenceSummary } from "@/components/platform/automations/sequence-actions";
import { STAGE_LABELS, reasonLabel, type Stage } from "@/components/platform/automations/labels";
import { n, pct, plural } from "@/components/platform/automations/fmt";

export type RankedEmail = { sequenceKey: string; letter: string; stepKey: string; code: string; label: string; sent: number; clicked: number; rate: number };

/* ---------------------------------------------------------------- eligibility (one request for all) */

function useEligibility(enabled: boolean): { loading: boolean; byKey: Record<string, number | null> } {
  const [state, setState] = useState<{ loading: boolean; byKey: Record<string, number | null> }>({ loading: enabled, byKey: {} });
  useEffect(() => {
    if (!enabled) return;
    const controller = new AbortController();
    fetch("/api/platform/automations/eligibility", { credentials: "include", cache: "no-store", signal: controller.signal })
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as { items?: SequenceEligibility[] };
        const byKey: Record<string, number | null> = {};
        for (const i of data.items ?? []) byKey[i.key] = i.eligible;
        setState({ loading: false, byKey });
      })
      .catch((err: Error) => {
        if (err.name !== "AbortError") setState({ loading: false, byKey: {} });
      });
    return () => controller.abort();
  }, [enabled]);
  return state;
}

/* ---------------------------------------------------------------- KPIs */

function Kpi({ label, value, hint, tone }: { label: string; value: string; hint?: ReactNode; tone?: "good" | "warn" }) {
  return (
    <div className="rounded-xl border border-border bg-card px-4 py-3">
      <dt className="text-xs font-medium uppercase tracking-wide text-muted">{label}</dt>
      <dd className={cn("mt-1 text-2xl font-semibold tabular-nums", tone === "warn" ? "text-amber-700" : "text-heading")}>{value}</dd>
      {hint ? <dd className="mt-0.5 text-xs text-muted">{hint}</dd> : null}
    </div>
  );
}

/** Emails sent per day across the window (bars), clicks as a darker overlay. Hover for the counts, click a bar for who got what. */
export function DailyBars({ daily }: { daily: DailyPoint[] }) {
  const max = Math.max(1, ...daily.map((d) => d.sent));
  const total = daily.reduce((a, d) => a + d.sent, 0);
  const [hover, setHover] = useState<number | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const label = (day: string) => consoleDay(`${day}T18:00:00Z`);
  const hovered = hover != null ? daily[hover] : null;
  return (
    <div className="rounded-xl border border-border bg-card px-4 py-3">
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-xs font-medium uppercase tracking-wide text-muted">Emails sent per day</p>
        <p className="flex items-center gap-3 text-[11px] text-muted">
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-sm bg-indigo-300" aria-hidden /> Sent
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-sm bg-indigo-700" aria-hidden /> Clicked
          </span>
        </p>
      </div>
      {total === 0 ? (
        <p className="flex h-16 items-center justify-center text-sm text-muted">No automation emails sent in this window yet.</p>
      ) : (
        <>
          <div className="relative mt-2">
            {hovered && hover != null ? (
              <div
                className="pointer-events-none absolute bottom-full z-10 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs text-white shadow-lg"
                style={{ left: `clamp(70px, ${((hover + 0.5) / daily.length) * 100}%, calc(100% - 70px))` }}
                role="tooltip"
              >
                <p className="font-semibold">{label(hovered.day)}</p>
                <p className="tabular-nums">
                  {n(hovered.sent)} sent · {n(hovered.clicked)} clicked
                </p>
                {hovered.sent || hovered.clicked ? <p className="text-[11px] text-slate-300">Click for who got what</p> : null}
              </div>
            ) : null}
            <div className="flex h-20 items-end gap-[2px]" onMouseLeave={() => setHover(null)}>
              {daily.map((d, i) => {
                const empty = !d.sent && !d.clicked;
                const isSel = selected === d.day;
                return (
                  <button
                    key={d.day}
                    type="button"
                    disabled={empty}
                    onMouseEnter={() => setHover(i)}
                    onFocus={() => setHover(i)}
                    onBlur={() => setHover(null)}
                    onClick={() => setSelected(isSel ? null : d.day)}
                    aria-label={`${label(d.day)}: ${n(d.sent)} sent, ${n(d.clicked)} clicked`}
                    aria-pressed={isSel}
                    className={cn(
                      "relative flex h-full flex-1 items-end rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                      empty ? "cursor-default" : "cursor-pointer hover:bg-indigo-50",
                      isSel && "bg-indigo-100"
                    )}
                  >
                    <span className={cn("block w-full rounded-t-sm", isSel ? "bg-indigo-400" : "bg-indigo-300")} style={{ height: `${(d.sent / max) * 100}%`, minHeight: d.sent ? 2 : 0 }} />
                    {d.clicked ? <span className="absolute bottom-0 block w-full rounded-t-sm bg-indigo-700" style={{ height: `${(Math.min(d.clicked, d.sent || d.clicked) / max) * 100}%`, minHeight: 2 }} /> : null}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="mt-1 flex justify-between text-[11px] text-muted">
            <span>{label(daily[0].day)}</span>
            <span>{label(daily[daily.length - 1].day)}</span>
          </div>
          {selected ? <DayDetail day={selected} label={label(selected)} onClose={() => setSelected(null)} /> : null}
        </>
      )}
    </div>
  );
}

type DayState = { status: "loading" } | { status: "error" } | { status: "ready"; sends: DaySend[]; lateClicks: DayLateClick[] };

/** Everyone who got an automation email on one day, which email, and whether they clicked it. */
function DayDetail({ day, label, onClose }: { day: string; label: string; onClose: () => void }) {
  const [state, setState] = useState<DayState>({ status: "loading" });
  const open = useOpenPlatformEmail();
  useEffect(() => {
    const controller = new AbortController();
    setState({ status: "loading" });
    fetch(`/api/platform/automations/daily/${day}`, { credentials: "include", cache: "no-store", signal: controller.signal })
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as { sends?: DaySend[]; lateClicks?: DayLateClick[] };
        setState(res.ok ? { status: "ready", sends: data.sends ?? [], lateClicks: data.lateClicks ?? [] } : { status: "error" });
      })
      .catch((err: Error) => {
        if (err.name !== "AbortError") setState({ status: "error" });
      });
    return () => controller.abort();
  }, [day]);

  const clicked = state.status === "ready" ? state.sends.filter((s) => s.clickedAt).length : 0;
  const subjectLink = (s: { id: string; name: string; href: string | null }) =>
    s.href ? (
      <Link href={s.href} className="font-medium text-accent hover:underline">
        {s.name}
      </Link>
    ) : (
      <span className="font-medium text-heading">{s.name}</span>
    );

  return (
    <section className="mt-3 rounded-lg border border-border" aria-label={`Emails sent ${label}`}>
      <header className="flex items-center gap-2 border-b border-border bg-subtle/50 px-3 py-2">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-heading">{label}</p>
          {state.status === "ready" ? (
            <p className="text-xs text-muted">
              {plural(state.sends.length, "email")} sent · {n(clicked)} clicked{state.sends.length ? ` (${pct(clicked / state.sends.length)})` : ""}
            </p>
          ) : null}
        </div>
        <button type="button" onClick={onClose} className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted hover:bg-subtle hover:text-heading" aria-label="Close day details">
          <X className="h-4 w-4" aria-hidden />
        </button>
      </header>
      {state.status === "loading" ? (
        <div className="flex h-24 items-center justify-center text-muted">
          <Loader2 className="h-5 w-5 animate-spin" aria-label="Loading" />
        </div>
      ) : state.status === "error" ? (
        <p className="px-3 py-6 text-center text-sm text-muted">Couldn&apos;t load this day right now.</p>
      ) : (
        <>
          {state.sends.length ? (
            <ul className="divide-y divide-border">
              {state.sends.map((s) => (
                <li key={s.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 px-3 py-2.5 sm:flex-nowrap">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm">{subjectLink(s.subject)}</p>
                    <p className="truncate text-xs text-muted">
                      <Link href={`/platform/automations/${s.sequenceKey}?step=${encodeURIComponent(s.stepKey)}`} className="hover:text-accent hover:underline">
                        {s.sequenceName} · {s.stepName}
                      </Link>
                      {s.subjectLine ? <> · &ldquo;{s.subjectLine}&rdquo;</> : null}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs text-muted tabular-nums">{consoleDateTime(s.sentAt)} CT</span>
                  <span className="shrink-0" title={s.clickedAt ? `Clicked ${consoleDateTime(s.clickedAt)} CT` : "No click yet"}>
                    <ConsoleBadge tone={s.clickedAt ? "good" : "neutral"}>{s.clickedAt ? "Clicked" : "Not clicked"}</ConsoleBadge>
                  </span>
                  {s.previewKey && open ? (
                    <button
                      type="button"
                      onClick={() => open(s.previewKey!)}
                      className="inline-flex min-h-8 shrink-0 items-center gap-1 rounded-md border border-border bg-card px-2 text-xs font-medium text-accent hover:bg-accent-subtle"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden />
                      View email
                    </button>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-3 py-4 text-sm text-muted">No automation emails were sent this day.</p>
          )}
          {state.lateClicks.length ? (
            <div className="border-t border-border px-3 py-2.5">
              <p className="text-xs font-medium uppercase tracking-wide text-muted">Also clicked this day (sent earlier)</p>
              <ul className="mt-1 space-y-1">
                {state.lateClicks.map((c) => (
                  <li key={c.id} className="flex flex-wrap items-center gap-x-2 text-sm">
                    {subjectLink(c.subject)}
                    <span className="text-xs text-muted">
                      {c.sequenceName} · {c.stepName} · {consoleDateTime(c.clickedAt)} CT
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </>
      )}
    </section>
  );
}

/* ---------------------------------------------------------------- health */

type Alert = { key: string; tone: "bad" | "warn" | "info"; icon: ReactNode; title: string; body: ReactNode };

function HealthStrip({ alerts, loading }: { alerts: Alert[]; loading: boolean }) {
  return (
    <section className="rounded-xl border border-border bg-card" aria-label="Needs attention">
      <header className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
        <h2 className="text-base font-semibold text-heading">Needs attention</h2>
        {loading ? <span className="text-xs text-muted">Checking who is waiting…</span> : null}
      </header>
      {alerts.length ? (
        <ul className="divide-y divide-border">
          {alerts.map((a) => (
            <li key={a.key} className="flex items-start gap-3 px-4 py-3">
              <span
                className={cn(
                  "mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
                  a.tone === "bad" ? "bg-red-50 text-red-700" : a.tone === "warn" ? "bg-amber-50 text-amber-700" : "bg-sky-50 text-sky-700"
                )}
                aria-hidden
              >
                {a.icon}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-heading">{a.title}</p>
                <div className="mt-0.5 text-sm text-muted">{a.body}</div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="flex items-center gap-2 px-4 py-4 text-sm text-emerald-800">
          <CheckCircle2 className="h-4 w-4" aria-hidden />
          Nothing needs attention: no failed sends, bounces or paused sequences with people waiting.
        </p>
      )}
    </section>
  );
}

function reasonList(c: Record<string, number>): string {
  return Object.entries(c)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([r, v]) => `${reasonLabel(r)} ${n(v)}`)
    .join(" · ");
}

/* ---------------------------------------------------------------- rankings */

function Rankings({ ranked, minSends }: { ranked: RankedEmail[]; minSends: number }) {
  const top = ranked.slice(0, 3);
  const bottom = ranked.length > 3 ? ranked.slice(-3).reverse() : [];
  const Row = ({ r }: { r: RankedEmail }) => (
    <li>
      <Link href={`/platform/automations/${r.sequenceKey}?step=${encodeURIComponent(r.stepKey)}`} className="flex items-center gap-3 px-4 py-2.5 hover:bg-subtle/60">
        <span className="inline-flex h-7 min-w-9 items-center justify-center rounded-md bg-indigo-600 px-1.5 text-xs font-bold text-white">{r.code}</span>
        <span className="min-w-0 flex-1 truncate text-sm text-heading">{r.label}</span>
        <span className="text-right text-xs text-muted tabular-nums">
          <span className="block text-sm font-semibold text-heading">{pct(r.rate)}</span>
          {n(r.clicked)} of {n(r.sent)}
        </span>
      </Link>
    </li>
  );
  return (
    <section className="rounded-xl border border-border bg-card" aria-label="Best and worst emails">
      <header className="border-b border-border px-4 py-3">
        <h2 className="text-base font-semibold text-heading">Best and worst emails</h2>
        <p className="text-xs text-muted">By click rate (people who clicked / emails sent), emails with {minSends}+ sends in the window.</p>
      </header>
      {ranked.length ? (
        <div className="grid divide-y divide-border">
          <div>
            <p className="px-4 pt-2.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-700">Top</p>
            <ul>
              {top.map((r) => (
                <Row key={`${r.sequenceKey}:${r.stepKey}`} r={r} />
              ))}
            </ul>
          </div>
          {bottom.length ? (
            <div>
              <p className="px-4 pt-2.5 text-[11px] font-semibold uppercase tracking-wider text-red-700">Bottom</p>
              <ul>
                {bottom.map((r) => (
                  <Row key={`${r.sequenceKey}:${r.stepKey}`} r={r} />
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ) : (
        <p className="px-4 py-6 text-center text-sm text-muted">Rankings appear once an email has {minSends} sends in the window.</p>
      )}
    </section>
  );
}

/* ---------------------------------------------------------------- lifecycle story */

function StoryNode({ s, eligible }: { s: SequenceSummary | undefined; eligible: number | null | undefined }) {
  if (!s) return null;
  const active = s.status === "active";
  return (
    <Link
      href={`/platform/automations/${s.key}`}
      className={cn(
        "group block min-w-0 flex-1 rounded-xl border bg-card px-3 py-2.5 shadow-sm transition hover:border-accent/50 hover:shadow-md",
        active ? "border-emerald-200" : "border-border"
      )}
    >
      <div className="flex items-center gap-2">
        <span className={cn("inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold", active ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600")}>{s.letter}</span>
        <span className="min-w-0 flex-1 text-sm font-semibold leading-tight text-heading group-hover:text-accent">{s.name}</span>
        <span className={cn("h-2 w-2 shrink-0 rounded-full", active ? "bg-emerald-500" : "bg-slate-300")} title={active ? "Active" : "Paused"} aria-label={active ? "Active" : "Paused"} />
      </div>
      <p className="mt-1.5 flex flex-wrap gap-x-2 text-xs text-muted">
        <span>
          <span className="font-semibold tabular-nums text-heading">{n(s.enrolledNow)}</span> in it
        </span>
        {s.goalRate != null ? <span>{pct(s.goalRate)} goal</span> : null}
        {!active && eligible ? <span className="font-medium text-amber-700">{n(eligible)} waiting</span> : null}
      </p>
    </Link>
  );
}

function Connector({ label, dashed }: { label: string; dashed?: boolean }) {
  return (
    <div className="flex shrink-0 items-center justify-center gap-1 text-[11px] font-medium text-slate-500 lg:w-24 lg:flex-col lg:gap-0.5">
      <span className="text-center leading-tight">{label}</span>
      <ArrowRight className={cn("hidden h-4 w-4 lg:block", dashed ? "text-slate-300" : "text-slate-400")} aria-hidden />
      <ArrowDown className={cn("h-4 w-4 lg:hidden", dashed ? "text-slate-300" : "text-slate-400")} aria-hidden />
    </div>
  );
}

function Lane({ num, title, from, children }: { num: number; title: string; from?: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-slate-50/70 p-3 sm:p-4">
      <p className="mb-2.5 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-800 text-[11px] text-white">{num}</span>
        {title}
        {from ? <span className="font-normal normal-case tracking-normal text-muted">· {from}</span> : null}
      </p>
      <div className="flex flex-col items-stretch gap-1.5 lg:flex-row lg:items-center">{children}</div>
    </div>
  );
}

function LifecycleStory({ byKey, eligible }: { byKey: Map<string, SequenceSummary>; eligible: Record<string, number | null> }) {
  const node = (k: string) => <StoryNode s={byKey.get(k)} eligible={eligible[k]} />;
  return (
    <section className="space-y-3" aria-label="Lifecycle map">
      <div>
        <h2 className="text-base font-semibold text-heading">How an account moves through the emails</h2>
        <p className="text-sm text-muted">Read each lane left to right. An account is in at most one sequence of a lane at a time; reaching a goal moves it to the next lane.</p>
      </div>
      <Lane num={1} title="Trial → Paid → Growth">
        {node("trial_activation")}
        <Connector label="Delivers, or day 5" />
        {node("trial_conversion")}
        <Connector label="Pays" />
        {node("customer_onboarding")}
        <Connector label="60 days paying" />
        {node("customer_growth")}
      </Lane>
      <div className="grid gap-3 xl:grid-cols-2">
        <Lane num={2} title="Expired → Win-back → Deletion" from="when a trial ends unpaid">
          {node("winback")}
          <Connector label="No reply, 90 days" dashed />
          {node("nurture")}
        </Lane>
        <Lane num={3} title="Customer at risk" from="any time while paying">
          {node("dunning")}
          <Connector label="or" dashed />
          {node("cancellation")}
        </Lane>
      </div>
      <div className="grid gap-3 xl:grid-cols-2">
        <Lane num={4} title="Access ends" from="trial unpaid, canceled or unpaid">
          {node("data_retention")}
          <p className="text-xs text-muted lg:ml-3 lg:max-w-xs">Six notices over 90 days before client data is deleted. Paying or reopening at any point stops it.</p>
        </Lane>
        <Lane num={5} title="Partners" from="separate from businesses">
          {node("partners")}
          <p className="text-xs text-muted lg:ml-3 lg:max-w-xs">From approval to a first referred trial, then monthly reports.</p>
        </Lane>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- sequence table */

const STAGE_ORDER: Stage[] = ["alerts", "trial", "paying", "at_risk", "lost", "partners"];

function EligibleCell({ s, eligible, loading }: { s: SequenceSummary; eligible: number | null | undefined; loading: boolean }) {
  if (loading && eligible === undefined) return <span className="text-muted">…</span>;
  if (eligible == null) return <span className="text-muted">—</span>;
  if (!eligible) return <span className="text-muted">0</span>;
  return (
    <span
      className={cn("font-semibold tabular-nums", s.status === "active" ? "text-heading" : "text-amber-700")}
      title={s.status === "active" ? "Match the trigger but entered before it was switched on: enroll them from the sequence page" : "Waiting for this sequence to be switched on"}
    >
      {n(eligible)}
    </span>
  );
}

function SequenceTable({ sequences, eligible, loading, now }: { sequences: SequenceSummary[]; eligible: Record<string, number | null>; loading: boolean; now: number }) {
  const router = useRouter();
  const groups = STAGE_ORDER.map((stage) => ({ stage, rows: sequences.filter((s) => s.stage === stage) })).filter((g) => g.rows.length);
  const withEligible = (s: SequenceSummary): SequenceSummary => (s.key in eligible ? { ...s, eligible: eligible[s.key] } : s);
  return (
    <section className="rounded-xl border border-border bg-card" aria-label="Sequences">
      <header className="flex flex-wrap items-end justify-between gap-2 border-b border-border px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-base font-semibold text-heading">Sequences</h2>
          <p className="mt-0.5 text-sm text-muted">Switching one on enrolls accounts whose trigger happens from then on. Accounts that already match show under Waiting.</p>
        </div>
      </header>

      {/* Desktop and tablet: one table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs font-medium uppercase tracking-wide text-muted">
              <th className="px-4 py-2 font-medium sm:pl-5">Sequence</th>
              <th className="px-3 py-2 font-medium">Status</th>
              <th className="px-3 py-2 text-right font-medium" title="Active enrollments right now">In it now</th>
              <th className="px-3 py-2 text-right font-medium" title="Match the trigger now and haven't entered">Waiting</th>
              <th className="px-3 py-2 text-right font-medium">Sent</th>
              <th className="px-3 py-2 text-right font-medium" title="People who clicked / emails sent">Clicked</th>
              <th className="px-3 py-2 text-right font-medium" title="Goals reached in the window, and the all-time goal rate">Goal</th>
              <th className="hidden px-3 py-2 font-medium xl:table-cell">Last activity</th>
              <th className="w-8 px-2 py-2" aria-hidden />
            </tr>
          </thead>
          <tbody>
            {groups.map((g) => (
              <Fragment key={g.stage}>
                <tr className="bg-subtle/50">
                  <th colSpan={9} className="px-4 py-1.5 text-left text-[11px] font-semibold uppercase tracking-wider text-muted sm:pl-5">
                    {STAGE_LABELS[g.stage]}
                  </th>
                </tr>
                {g.rows.map((s) => (
                  <tr key={s.key} className="cursor-pointer border-b border-border last:border-b-0 hover:bg-subtle/40" onClick={() => router.push(`/platform/automations/${s.key}`)}>
                    <td className="px-4 py-3 sm:pl-5">
                      <div className="flex items-center gap-3">
                        <span className={cn("inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold", s.status === "active" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600")}>
                          {s.letter}
                        </span>
                        <div className="min-w-0">
                          <Link href={`/platform/automations/${s.key}`} onClick={(e) => e.stopPropagation()} className="font-semibold text-heading hover:text-accent hover:underline">
                            {s.name}
                          </Link>
                          <p className="truncate text-xs text-muted" title={s.triggerLabel}>
                            {s.audienceLine} · {s.emails} emails
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3" onClick={(e) => e.stopPropagation()}>
                      <SequenceStatusControl seq={withEligible(s)} />
                    </td>
                    <td className="px-3 py-3 text-right font-semibold tabular-nums text-heading">{n(s.enrolledNow)}</td>
                    <td className="px-3 py-3 text-right">
                      <EligibleCell s={s} eligible={eligible[s.key]} loading={loading} />
                    </td>
                    <td className="px-3 py-3 text-right tabular-nums text-heading">{n(s.sent)}</td>
                    <td className="px-3 py-3 text-right tabular-nums text-heading">{pct(s.clickRate)}</td>
                    <td className="px-3 py-3 text-right tabular-nums">
                      <span className="text-heading">{n(s.goal)}</span>
                      {s.goalRate != null ? <span className="block text-xs text-muted">{pct(s.goalRate)} all time</span> : null}
                    </td>
                    <td className="hidden px-3 py-3 text-xs text-muted xl:table-cell" title={s.lastActivityAt ? `${consoleDateTime(s.lastActivityAt)} CT` : undefined}>
                      {s.lastActivityAt ? consoleRelative(s.lastActivityAt, now) : "Never"}
                    </td>
                    <td className="px-2 py-3 text-muted">
                      <ChevronRight className="h-4 w-4" aria-hidden />
                    </td>
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* Phones: cards */}
      <ul className="divide-y divide-border md:hidden">
        {groups.flatMap((g) => g.rows).map((s) => (
          <li key={s.key} className="px-4 py-3">
            <div className="flex items-start gap-3">
              <span className={cn("inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold", s.status === "active" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600")}>{s.letter}</span>
              <div className="min-w-0 flex-1">
                <Link href={`/platform/automations/${s.key}`} className="font-semibold text-heading hover:text-accent">
                  {s.name}
                </Link>
                <p className="text-xs text-muted">{s.audienceLine}</p>
              </div>
              <SequenceStatusControl seq={withEligible(s)} />
            </div>
            <dl className="mt-2 grid grid-cols-4 gap-2 text-xs">
              {[
                ["In it", n(s.enrolledNow)],
                ["Waiting", eligible[s.key] == null ? (loading ? "…" : "—") : n(eligible[s.key] ?? 0)],
                ["Sent", n(s.sent)],
                ["Goal", pct(s.goalRate)],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-muted">{k}</dt>
                  <dd className="font-semibold tabular-nums text-heading">{v}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------------------------------------------------------- page body */

export function AutomationsOverview({
  sequences,
  totals,
  daily,
  ranked,
  minSends,
  windowDays,
  ready,
  truncated,
  now,
}: {
  sequences: SequenceSummary[];
  totals: LifecycleTotals;
  daily: DailyPoint[];
  ranked: RankedEmail[];
  minSends: number;
  windowDays: number;
  ready: boolean;
  truncated: boolean;
  now: number;
}) {
  const { loading, byKey: eligible } = useEligibility(ready && sequences.length > 0);
  const byKey = useMemo(() => new Map(sequences.map((s) => [s.key, s])), [sequences]);
  const active = sequences.filter((s) => s.status === "active").length;

  const alerts: Alert[] = [];
  if (!ready) {
    alerts.push({ key: "ready", tone: "warn", icon: <Info className="h-4 w-4" />, title: "Automations aren't set up in the database yet", body: "Apply database update v150. Until then every count is zero and nothing sends." });
  }
  const waiting = sequences.filter((s) => s.status === "paused" && (eligible[s.key] ?? 0) > 0);
  if (waiting.length) {
    alerts.push({
      key: "waiting",
      tone: "warn",
      icon: <PauseCircle className="h-4 w-4" />,
      title: `${plural(waiting.length, "paused sequence")} with people waiting`,
      body: (
        <span className="flex flex-wrap gap-x-3 gap-y-1">
          {waiting.map((s) => (
            <Link key={s.key} href={`/platform/automations/${s.key}?tab=rules`} className="font-medium text-accent hover:underline">
              {s.letter} {s.name}: {n(eligible[s.key] ?? 0)}
            </Link>
          ))}
        </span>
      ),
    });
  }
  const activeWaiting = sequences.filter((s) => s.status === "active" && (eligible[s.key] ?? 0) > 0);
  if (activeWaiting.length) {
    alerts.push({
      key: "active-waiting",
      tone: "info",
      icon: <Users className="h-4 w-4" />,
      title: "Accounts that matched before a sequence was switched on",
      body: (
        <span className="flex flex-wrap gap-x-3 gap-y-1">
          {activeWaiting.map((s) => (
            <Link key={s.key} href={`/platform/automations/${s.key}?tab=rules`} className="font-medium text-accent hover:underline">
              {s.letter} {s.name}: {n(eligible[s.key] ?? 0)} can be enrolled
            </Link>
          ))}
        </span>
      ),
    });
  }
  const sendFailures = totals.failed - totals.bounced - totals.complained;
  if (sendFailures > 0) {
    const reasons = { ...totals.failReasons };
    delete reasons.bounced;
    delete reasons.complained;
    alerts.push({ key: "failed", tone: "bad", icon: <TriangleAlert className="h-4 w-4" />, title: `${plural(sendFailures, "send")} failed in the last ${windowDays} days`, body: reasonList(reasons) || "Retried up to 3 times." });
  }
  if (totals.bounced || totals.complained) {
    alerts.push({
      key: "bounced",
      tone: "bad",
      icon: <MailWarning className="h-4 w-4" />,
      title: `${plural(totals.bounced, "bounce")}${totals.complained ? `, ${plural(totals.complained, "spam complaint")}` : ""}`,
      body: "Spam complaints unsubscribe the address from marketing automatically.",
    });
  }
  if (totals.skipped) {
    alerts.push({
      key: "skipped",
      tone: "info",
      icon: <CircleSlash className="h-4 w-4" />,
      title: `${plural(totals.skipped, "email")} skipped`,
      body: reasonList(totals.skipReasons),
    });
  }
  if (totals.unsubscribed) {
    alerts.push({ key: "unsub", tone: "info", icon: <UserMinus className="h-4 w-4" />, title: `${plural(totals.unsubscribed, "address", "addresses")} unsubscribed from marketing`, body: "Billing and account emails still reach them." });
  }
  if (truncated) {
    alerts.push({ key: "truncated", tone: "info", icon: <Info className="h-4 w-4" />, title: "Counts are partial", body: "There were more events than the page reads at once; totals may be low." });
  }

  const clickRate = totals.sent ? totals.clicked / totals.sent : null;

  return (
    <div className="space-y-6">
      <p className="rounded-xl border border-indigo-100 bg-indigo-50/60 px-4 py-3 text-sm text-indigo-950">
        <span className="font-semibold">A sequence is a series of emails that starts on its own when something happens to an account</span> (a trial starts, a payment fails) and
        stops the moment the account reaches its goal. {active} of {sequences.length} are on.
      </p>

      <dl className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        <Kpi label="Sent today" value={n(totals.sentToday)} hint={`${n(totals.sent7)} in the last 7 days`} />
        <Kpi label={`Sent, ${windowDays} days`} value={n(totals.sent)} hint={totals.skipped ? `${n(totals.skipped)} skipped` : "None skipped"} />
        <Kpi label="In a sequence now" value={n(totals.enrolledNow)} hint={`${n(totals.entered)} entered in ${windowDays} days`} />
        <Kpi label={`Goals reached, ${windowDays} days`} value={n(totals.goal)} hint={totals.enteredAll ? `${pct(totals.goalAll / totals.enteredAll)} of everyone who entered` : "Nobody has entered yet"} />
        <Kpi label="Click rate" value={pct(clickRate)} hint={`${n(totals.clicked)} people clicked`} />
      </dl>

      <PlatformEmailPreviewProvider>
        <DailyBars daily={daily} />
      </PlatformEmailPreviewProvider>

      <div className="grid gap-4 lg:grid-cols-2">
        <HealthStrip alerts={alerts} loading={loading} />
        <Rankings ranked={ranked} minSends={minSends} />
      </div>

      <SequenceTable sequences={sequences} eligible={eligible} loading={loading} now={now} />

      <LifecycleStory byKey={byKey} eligible={eligible} />

      {sequences.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border px-6 py-10 text-center text-sm text-muted">No sequences are defined yet. They appear here as soon as the sequence files are added.</p>
      ) : null}
      <p className="flex items-center gap-1.5 text-xs text-muted">
        <ConsoleBadge tone="neutral">Times in CT</ConsoleBadge>
        Counts cover the last {windowDays} days unless they say otherwise. Goal rate is all time: goals reached divided by everyone who ever entered.
      </p>
    </div>
  );
}

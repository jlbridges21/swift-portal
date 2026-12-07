"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { AlertTriangle, Loader2, Monitor, RotateCcw, Send, Smartphone, UserMinus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { DEFAULT_FOUNDER_ALERT_EMAIL } from "@/lib/lifecycle/sequences/founder-alerts";
import type { SequenceDefinition, SequenceStep } from "@/lib/lifecycle/types";
import type { ActivityEvent, SequenceStats, StepMember, StepStats } from "@/lib/lifecycle/console-data";
import { EmailHtmlFrame } from "@/components/admin/email-html-frame";
import { ConsoleBadge } from "@/components/platform/console/status-badge";
import { ConfirmAction } from "@/components/platform/console/confirm-action";
import { consoleDateTime } from "@/lib/platform-time";
import { CONDITION_LABELS, GOAL_LABELS, TRIGGER_DETAILS, TRIGGER_LABELS, reasonLabel, waitForLabel, waitLabel } from "@/components/platform/automations/labels";
import { ActivityFeed } from "@/components/platform/automations/activity-feed";
import { describeStep, stepShortName } from "@/components/platform/automations/sequence-outline";
import { n, ratio } from "@/components/platform/automations/fmt";

export type StepOverride = { subject?: string | null; preheader?: string | null; body?: string | null; updatedAt?: string };
export type PreviewSubject = { id: string; name: string; sub: string | null };
export type PanelTarget = { kind: "trigger" } | { kind: "goal" } | { kind: "end"; fromStep: string } | { kind: "step"; step: SequenceStep };

type Tab = "overview" | "preview" | "edit" | "people" | "activity";

const emptyStep = (): StepStats => ({ here: 0, sent: 0, clicked: 0, skipped: 0, failed: 0, skipReasons: {}, failReasons: {}, outcomes: {}, finished: 0, lastAt: null });

/**
 * Side panel for a clicked step (canvas or list): Overview, the exact email (desktop / mobile,
 * with "Send test to me"), copy editing, who is on the step now and its activity. A drawer on
 * the right from 1024px, a bottom sheet with a backdrop below that.
 */
export function StepPanel({
  sequence,
  target,
  stats,
  override,
  previewSubjects,
  nums,
  windowDays,
  onClose,
  onOpenJourney,
  onSelectStep,
}: {
  sequence: SequenceDefinition;
  target: PanelTarget;
  stats: SequenceStats;
  override: StepOverride | null;
  previewSubjects: PreviewSubject[];
  nums: Map<string, number>;
  windowDays: number;
  onClose: () => void;
  onOpenJourney: (subjectId: string) => void;
  onSelectStep: (key: string) => void;
}) {
  const isEmail = target.kind === "step" && target.step.kind === "email";
  const isStep = target.kind === "step";
  const tabs: { id: Tab; label: string }[] = [
    { id: "overview", label: "Overview" },
    ...(isEmail
      ? ([
          { id: "preview", label: "Email preview" },
          { id: "edit", label: "Edit copy" },
        ] as const)
      : []),
    {
      id: "people",
      label:
        target.kind === "trigger"
          ? "Latest entries"
          : target.kind === "goal"
            ? "Reached"
            : target.kind === "end" || (target.kind === "step" && target.step.kind === "exit")
              ? "Left here"
              : "People here",
    },
    ...(isStep ? ([{ id: "activity", label: "Activity" }] as const) : []),
  ];
  const [tab, setTab] = useState<Tab>("overview");
  const { eyebrow, title } = titleFor(sequence, target, nums);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.querySelector('[role="dialog"][aria-modal="true"]')) onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <>
      <button type="button" aria-label="Close panel" onClick={onClose} className="fixed inset-0 z-[69] bg-slate-950/30 lg:hidden" />
      <aside
        aria-label={`${eyebrow}: ${title}`}
        className={cn(
          "z-[70] flex flex-col bg-card shadow-2xl",
          "fixed inset-x-0 bottom-0 max-h-[85dvh] rounded-t-2xl border-t border-border",
          "lg:inset-x-auto lg:bottom-0 lg:right-0 lg:top-14 lg:max-h-none lg:w-[480px] lg:rounded-none lg:border-l lg:border-t-0"
        )}
      >
        <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-slate-300 lg:hidden" aria-hidden />
        <header className="flex items-start gap-3 border-b border-border px-4 pb-3 pt-3 lg:pt-4">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">{eyebrow}</p>
            <h2 className="truncate text-base font-semibold text-heading" title={title}>
              {title}
            </h2>
          </div>
          <button type="button" onClick={onClose} className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted hover:bg-subtle hover:text-heading" aria-label="Close panel">
            <X className="h-5 w-5" aria-hidden />
          </button>
        </header>
        <div role="tablist" aria-label="Step sections" className="flex gap-1 overflow-x-auto border-b border-border px-3">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={cn("-mb-px min-h-10 shrink-0 border-b-2 px-2.5 text-sm font-medium", tab === t.id ? "border-accent text-accent" : "border-transparent text-muted hover:text-heading")}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
          {tab === "overview" ? <Overview sequence={sequence} target={target} stats={stats} override={override} nums={nums} windowDays={windowDays} onSelectStep={onSelectStep} /> : null}
          {tab === "preview" && target.kind === "step" ? <Preview sequence={sequence} stepKey={target.step.key} subjects={previewSubjects} /> : null}
          {tab === "edit" && target.kind === "step" && target.step.kind === "email" ? (
            <EditCopy sequenceKey={sequence.key} step={target.step} override={override} onSaved={() => setTab("preview")} />
          ) : null}
          {tab === "people" ? <People sequenceKey={sequence.key} sequenceName={sequence.name} target={target} onOpenJourney={onOpenJourney} /> : null}
          {tab === "activity" && target.kind === "step" ? <StepActivity sequenceKey={sequence.key} stepKey={target.step.key} onOpenJourney={onOpenJourney} /> : null}
        </div>
      </aside>
    </>
  );
}

function titleFor(seq: SequenceDefinition, t: PanelTarget, nums: Map<string, number>): { eyebrow: string; title: string } {
  if (t.kind === "trigger") return { eyebrow: "Trigger: who enters", title: TRIGGER_LABELS[seq.trigger] ?? seq.trigger };
  if (t.kind === "goal") return { eyebrow: "Goal", title: seq.goalLabel || (seq.goal ? GOAL_LABELS[seq.goal] : "Goal") };
  if (t.kind === "end") return { eyebrow: "End", title: "Finished the sequence" };
  const s = t.step;
  const num = nums.get(s.key);
  const kind = { email: `Email ${s.kind === "email" ? s.code : ""}`, wait: "Wait", condition: "If / else", waitFor: "Wait for", exit: "Exit" }[s.kind];
  const title = s.kind === "wait" ? waitLabel(s) : s.label;
  return { eyebrow: num ? `Step ${num} · ${kind}` : kind, title };
}

/* ---------------------------------------------------------------- overview */

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 py-1.5 text-sm">
      <dt className="shrink-0 text-muted">{label}</dt>
      <dd className="min-w-0 text-right text-heading">{children}</dd>
    </div>
  );
}

function StatGrid({ items }: { items: { label: string; value: string; hint?: string; warn?: boolean }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {items.map((i) => (
        <div key={i.label} className="rounded-lg border border-border bg-subtle/40 px-3 py-2">
          <dt className="text-[11px] uppercase tracking-wide text-muted">{i.label}</dt>
          <dd className={cn("text-lg font-semibold tabular-nums", i.warn ? "text-amber-700" : "text-heading")}>{i.value}</dd>
          {i.hint ? <dd className="text-[11px] text-muted">{i.hint}</dd> : null}
        </div>
      ))}
    </dl>
  );
}

function Reasons({ title, counts }: { title: string; counts: Record<string, number> }) {
  const rows = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  if (!rows.length) return null;
  return (
    <div>
      <p className="mb-1 text-xs font-medium text-muted">{title}</p>
      <ul className="divide-y divide-border rounded-lg border border-border text-sm">
        {rows.map(([r, v]) => (
          <li key={r} className="flex items-center justify-between px-3 py-1.5">
            <span className="text-heading">{reasonLabel(r)}</span>
            <span className="tabular-nums text-muted">{n(v)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function StepLink({ seq, k, nums, onSelectStep }: { seq: SequenceDefinition; k: string | undefined; nums: Map<string, number>; onSelectStep: (key: string) => void }) {
  if (!k || !seq.steps.some((s) => s.key === k)) return <span>End of the sequence</span>;
  return (
    <button type="button" onClick={() => onSelectStep(k)} className="text-right font-medium text-accent hover:underline">
      {stepShortName(seq, k, nums)}
    </button>
  );
}

function Plain({ children }: { children: ReactNode }) {
  return <p className="rounded-lg bg-indigo-50/70 px-3 py-2 text-sm text-indigo-950">{children}</p>;
}

function Overview({
  sequence,
  target,
  stats,
  override,
  nums,
  windowDays,
  onSelectStep,
}: {
  sequence: SequenceDefinition;
  target: PanelTarget;
  stats: SequenceStats;
  override: StepOverride | null;
  nums: Map<string, number>;
  windowDays: number;
  onSelectStep: (key: string) => void;
}) {
  const w = `${windowDays}d`;
  if (target.kind === "trigger") {
    return (
      <div className="space-y-4">
        <Plain>{TRIGGER_DETAILS[sequence.trigger] ?? sequence.description}</Plain>
        <StatGrid
          items={[
            { label: "In it now", value: n(stats.enrolledNow) },
            { label: `Entered (${w})`, value: n(stats.entered) },
            { label: "Entered (all time)", value: n(stats.enteredAll) },
            { label: "Reached goal", value: n(stats.goalAll), hint: "all time" },
            { label: "Finished", value: n(stats.completedAll), hint: "all time" },
            { label: "Left early", value: n(stats.exitedAll), hint: "all time" },
          ]}
        />
        <dl className="divide-y divide-border">
          <Row label="Audience">{sequence.founderAlert ? "You (an internal alert about each business)" : sequence.audience === "partner" ? "Partners" : "Businesses"}</Row>
          <Row label="First step">
            <StepLink seq={sequence} k={sequence.entry} nums={nums} onSelectStep={onSelectStep} />
          </Row>
          <Row label="Enters">Once per cycle. Only accounts whose trigger happens after the sequence is switched on join by themselves.</Row>
          {sequence.replacesLegacy?.length ? <Row label="Replaces">{sequence.replacesLegacy.join(", ")}</Row> : null}
        </dl>
      </div>
    );
  }
  if (target.kind === "goal") {
    return (
      <div className="space-y-4">
        <Plain>The moment an account reaches this goal it leaves the sequence, whatever step it is on, and gets no more emails from it.</Plain>
        <StatGrid
          items={[
            { label: `Reached (${w})`, value: n(stats.goal) },
            { label: "Reached (all time)", value: n(stats.goalAll) },
            { label: "Goal rate", value: ratio(stats.goalAll, stats.enteredAll), hint: "of everyone who entered" },
          ]}
        />
      </div>
    );
  }
  if (target.kind === "end") {
    return (
      <div className="space-y-4">
        <Plain>Accounts that reach the end of any branch finish the sequence and get no more emails from it.</Plain>
        <StatGrid
          items={[
            { label: `Finished (${w})`, value: n(stats.completed) },
            { label: "Finished (all time)", value: n(stats.completedAll) },
          ]}
        />
      </div>
    );
  }

  const step = target.step;
  const s = stats.steps[step.key] ?? emptyStep();
  switch (step.kind) {
    case "email": {
      const subject = override?.subject || step.content.subject;
      const preheader = override?.preheader || step.content.preheader;
      return (
        <div className="space-y-4">
          <Plain>
            {describeStep(step, override?.subject)}.{" "}
            {sequence.founderAlert
              ? "An alert to you, not to the customer: it always sends and doesn't count toward their send cap."
              : step.stream === "billing"
              ? "A billing email: it always sends, even to people who unsubscribed from marketing."
              : "A marketing email: it skips anyone unsubscribed and respects the send cap (1 a day, 4 a week)."}
          </Plain>
          <StatGrid
            items={[
              { label: `Sent (${w})`, value: n(s.sent) },
              { label: "Clicked", value: ratio(s.clicked, s.sent), hint: `${n(s.clicked)} people` },
              { label: "Waiting to send", value: n(s.here) },
              { label: `Skipped (${w})`, value: n(s.skipped), warn: s.skipped > 0 },
              { label: `Failed (${w})`, value: n(s.failed), warn: s.failed > 0 },
              { label: "Last sent", value: s.lastAt ? consoleDateTime(s.lastAt).replace(/, \d{4}/, "") : "Never" },
            ]}
          />
          <Reasons title="Why emails were skipped" counts={s.skipReasons} />
          <Reasons title="Why sends failed" counts={s.failReasons} />
          <dl className="divide-y divide-border">
            <Row label="Subject">{subject}</Row>
            <Row label="Preheader">{preheader}</Row>
            <Row label="Stream">
              <ConsoleBadge tone={step.stream === "billing" ? "info" : "accent"}>{step.stream === "billing" ? "Billing (always sends)" : `Marketing · ${step.category}`}</ConsoleBadge>
            </Row>
            <Row label="From">{sequence.founderAlert ? "ShootPortal Alerts" : step.stream === "billing" && sequence.audience === "business" ? "ShootPortal Billing" : "Jackson at ShootPortal"}</Row>
            {sequence.founderAlert ? <Row label="To">{DEFAULT_FOUNDER_ALERT_EMAIL}</Row> : null}
            <Row label="Design">{step.template === "letter" ? "Plain letter" : "Designed"}</Row>
            <Row label="Then">
              <StepLink seq={sequence} k={step.next} nums={nums} onSelectStep={onSelectStep} />
            </Row>
            {override?.updatedAt ? <Row label="Copy edited">{consoleDateTime(override.updatedAt)} CT</Row> : null}
          </dl>
        </div>
      );
    }
    case "wait":
      return (
        <div className="space-y-4">
          <Plain>
            {waitLabel(step)}.{" "}
            {step.alignToMorning === false || "until" in step.wait ? "" : "The next email lands around 9:30 AM in the account's own time zone."}
          </Plain>
          <StatGrid items={[{ label: "Waiting now", value: n(s.here) }]} />
          <dl className="divide-y divide-border">
            <Row label="Then">
              <StepLink seq={sequence} k={step.next} nums={nums} onSelectStep={onSelectStep} />
            </Row>
          </dl>
        </div>
      );
    case "condition": {
      const yes = s.outcomes.yes ?? 0;
      const no = s.outcomes.no ?? 0;
      return (
        <div className="space-y-4">
          <Plain>Checks the account right now: {(CONDITION_LABELS[step.test] ?? step.test).toLowerCase()} Yes goes one way, No the other.</Plain>
          <StatGrid
            items={[
              { label: `Yes (${w})`, value: n(yes) },
              { label: `No (${w})`, value: n(no) },
              { label: "Yes share", value: ratio(yes, yes + no) },
            ]}
          />
          <dl className="divide-y divide-border">
            <Row label="If yes">
              <StepLink seq={sequence} k={step.yes} nums={nums} onSelectStep={onSelectStep} />
            </Row>
            <Row label="If no">
              <StepLink seq={sequence} k={step.no} nums={nums} onSelectStep={onSelectStep} />
            </Row>
          </dl>
        </div>
      );
    }
    case "waitFor":
      return (
        <div className="space-y-4">
          <Plain>{waitForLabel(step)}. Whichever comes first decides the path.</Plain>
          <StatGrid
            items={[
              { label: "Waiting now", value: n(s.here) },
              { label: `Happened (${w})`, value: n(s.outcomes.event ?? 0) },
              { label: `Timed out (${w})`, value: n(s.outcomes.timeout ?? 0) },
            ]}
          />
          <dl className="divide-y divide-border">
            <Row label="If it happens">
              <StepLink seq={sequence} k={step.onEvent} nums={nums} onSelectStep={onSelectStep} />
            </Row>
            <Row label="If time runs out">
              <StepLink seq={sequence} k={step.onTimeout} nums={nums} onSelectStep={onSelectStep} />
            </Row>
          </dl>
        </div>
      );
    case "exit":
      return (
        <div className="space-y-4">
          <Plain>{describeStep(step)}. Nothing else from this sequence is sent.</Plain>
          <StatGrid items={[{ label: `Left here (${w})`, value: n(s.finished) }]} />
        </div>
      );
  }
}

/* ---------------------------------------------------------------- preview */

type PreviewState =
  | { status: "loading" }
  | { status: "ready"; subject: string; preheader: string; html: string; text: string; usedSample: boolean }
  | { status: "error"; message: string };

function Preview({ sequence, stepKey, subjects }: { sequence: SequenceDefinition; stepKey: string; subjects: PreviewSubject[] }) {
  const [subjectId, setSubjectId] = useState("");
  const [filter, setFilter] = useState("");
  const [view, setView] = useState<"html" | "text">("html");
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [state, setState] = useState<PreviewState>({ status: "loading" });
  const [test, setTest] = useState<{ status: "idle" | "sending" | "sent" | "error"; message?: string }>({ status: "idle" });
  const shown = useMemo(() => {
    const q = filter.trim().toLowerCase();
    return (q ? subjects.filter((s) => s.name.toLowerCase().includes(q)) : subjects).slice(0, 200);
  }, [subjects, filter]);

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: "loading" });
    const q = subjectId ? `?businessId=${encodeURIComponent(subjectId)}` : "";
    fetch(`/api/platform/automations/${sequence.key}/steps/${encodeURIComponent(stepKey)}/preview${q}`, { credentials: "include", cache: "no-store", signal: controller.signal })
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as { subject?: string; preheader?: string; html?: string; text?: string; usedSample?: boolean; error?: string };
        if (!res.ok || !data.html) {
          setState({ status: "error", message: data.error || "This email can't be previewed." });
          return;
        }
        setState({ status: "ready", subject: data.subject ?? "", preheader: data.preheader ?? "", html: data.html, text: data.text ?? "", usedSample: Boolean(data.usedSample) });
      })
      .catch((err: Error) => {
        if (err.name !== "AbortError") setState({ status: "error", message: "This email can't be previewed right now." });
      });
    return () => controller.abort();
  }, [sequence.key, stepKey, subjectId]);

  const sendTest = async () => {
    setTest({ status: "sending" });
    try {
      const res = await fetch(`/api/platform/automations/${sequence.key}/steps/${encodeURIComponent(stepKey)}/test-send`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ businessId: subjectId || null }),
      });
      const data = (await res.json().catch(() => ({}))) as { to?: string; error?: string };
      if (!res.ok) throw new Error(data.error || "Couldn't send the test.");
      setTest({ status: "sent", message: `Sent to ${data.to}. Check your inbox.` });
    } catch (err) {
      setTest({ status: "error", message: err instanceof Error ? err.message : "Couldn't send the test." });
    }
  };

  const who = sequence.audience === "partner" ? "partner" : "business";
  const seg = (active: boolean) => cn("inline-flex min-h-8 items-center gap-1 rounded-md px-2.5 text-xs font-medium", active ? "bg-accent-subtle text-accent" : "text-muted hover:text-heading");
  return (
    <div className="space-y-3">
      <div className="space-y-2">
        <label className="block text-xs font-medium text-muted" htmlFor="preview-subject">
          Preview as
        </label>
        {subjects.length > 12 ? (
          <input
            type="search"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder={`Find a ${who}…`}
            aria-label={`Find a ${who}`}
            className="h-9 w-full rounded-lg border border-border bg-card px-2.5 text-sm text-heading placeholder:text-muted"
          />
        ) : null}
        <select id="preview-subject" value={subjectId} onChange={(e) => setSubjectId(e.target.value)} className="h-10 w-full rounded-lg border border-border bg-card px-2.5 text-sm text-heading">
          <option value="">Sample data (Coastal Light Media)</option>
          {shown.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
              {s.sub ? ` (${s.sub.replace(/_/g, " ")})` : ""}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="inline-flex rounded-lg border border-border bg-card p-0.5" role="radiogroup" aria-label="Screen">
          <button type="button" role="radio" aria-checked={device === "desktop"} onClick={() => setDevice("desktop")} className={seg(device === "desktop")}>
            <Monitor className="h-3.5 w-3.5" aria-hidden /> Desktop
          </button>
          <button type="button" role="radio" aria-checked={device === "mobile"} onClick={() => setDevice("mobile")} className={seg(device === "mobile")}>
            <Smartphone className="h-3.5 w-3.5" aria-hidden /> Mobile
          </button>
        </div>
        <div className="inline-flex rounded-lg border border-border bg-card p-0.5" role="radiogroup" aria-label="Format">
          {(["html", "text"] as const).map((v) => (
            <button key={v} type="button" role="radio" aria-checked={view === v} onClick={() => setView(v)} className={seg(view === v)}>
              {v === "html" ? "Email" : "Plain text"}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => void sendTest()}
          disabled={test.status === "sending" || state.status !== "ready"}
          title="Sends this exact email, with [TEST] in the subject, to your own address only"
          className="ml-auto inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 text-xs font-semibold text-heading hover:bg-accent-subtle disabled:opacity-50"
        >
          {test.status === "sending" ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : <Send className="h-3.5 w-3.5" aria-hidden />}
          Send test to me
        </button>
      </div>
      {test.message ? <p className={cn("text-xs", test.status === "error" ? "text-red-700" : "text-emerald-700")}>{test.message}</p> : null}

      {state.status === "loading" ? (
        <div className="flex h-48 items-center justify-center text-muted">
          <Loader2 className="h-5 w-5 animate-spin" aria-label="Loading preview" />
        </div>
      ) : state.status === "error" ? (
        <p className="rounded-lg border border-dashed border-border px-4 py-8 text-center text-sm text-muted">{state.message}</p>
      ) : (
        <>
          <div className="space-y-0.5 rounded-lg border border-border bg-card px-3 py-2 text-xs text-muted">
            <p className="truncate">
              <span className="font-medium text-foreground">Subject:</span> {state.subject}
            </p>
            <p className="truncate">
              <span className="font-medium text-foreground">Preheader:</span> {state.preheader}
            </p>
            {subjectId && state.usedSample ? <p className="text-amber-700">That account has no data for this email yet, so sample values fill the gaps.</p> : null}
          </div>
          {view === "html" ? (
            <div className={cn("overflow-hidden rounded-lg border border-border bg-slate-100", device === "mobile" && "mx-auto w-[375px] max-w-full rounded-[1.75rem] border-[6px] border-slate-800")}>
              <EmailHtmlFrame html={state.html} title={state.subject || "Email preview"} />
            </div>
          ) : (
            <pre className="whitespace-pre-wrap rounded-lg border border-border bg-subtle/40 p-3 font-mono text-xs leading-relaxed text-heading">{state.text}</pre>
          )}
        </>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- copy editing */

function copyWarnings(subject: string, preheader: string, body: string): string[] {
  const out: string[] = [];
  if (/[–—]/.test(`${subject}${preheader}${body}`)) out.push("Remove em or en dashes (use a comma, period or colon).");
  if (subject.includes("!")) out.push("No exclamation marks in subjects.");
  if (subject.length && (subject.length < 30 || subject.length > 50)) out.push(`Subjects read best at 30 to 50 characters (now ${subject.length}).`);
  if (preheader.length && (preheader.length < 40 || preheader.length > 90)) out.push(`Preheaders read best at 40 to 90 characters (now ${preheader.length}).`);
  if (/\b[A-Z]{4,}\b/.test(subject)) out.push("Avoid ALL CAPS words in the subject.");
  return out;
}

function EditCopy({ sequenceKey, step, override, onSaved }: { sequenceKey: string; step: Extract<SequenceStep, { kind: "email" }>; override: StepOverride | null; onSaved: () => void }) {
  const router = useRouter();
  const def = step.content;
  const [subject, setSubject] = useState(override?.subject || def.subject);
  const [preheader, setPreheader] = useState(override?.preheader || def.preheader);
  const [body, setBody] = useState(override?.body || def.body);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const warnings = copyWarnings(subject, preheader, body);
  const edited = Boolean(override && (override.subject || override.preheader || override.body));

  const save = async (values: { subject: string | null; preheader: string | null; body: string | null }) => {
    setBusy(true);
    setError(null);
    setSaved(false);
    try {
      const res = await fetch(`/api/platform/automations/${sequenceKey}/steps/${encodeURIComponent(step.key)}/override`, {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Couldn't save the copy.");
      setSaved(true);
      router.refresh();
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't save the copy.");
    } finally {
      setBusy(false);
    }
  };

  // Values equal to the code default are saved as "no override", so later code edits still apply.
  const toOverride = (v: string, d: string) => (v.trim() === d.trim() || !v.trim() ? null : v);

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        void save({ subject: toOverride(subject, def.subject), preheader: toOverride(preheader, def.preheader), body: toOverride(body, def.body) });
      }}
    >
      <p className="text-sm text-muted">
        Changes apply to the next sends of {step.code}. Use {"{{firstName}}"}-style placeholders, **bold**, [link text](link:dashboard) and &quot;- &quot; bullets.
      </p>
      <Field label="Subject" count={subject.length} hint="30 to 50">
        <input value={subject} onChange={(e) => setSubject(e.target.value)} className="h-10 w-full rounded-lg border border-border bg-card px-3 text-sm text-heading" />
      </Field>
      <Field label="Preheader" count={preheader.length} hint="40 to 90">
        <input value={preheader} onChange={(e) => setPreheader(e.target.value)} className="h-10 w-full rounded-lg border border-border bg-card px-3 text-sm text-heading" />
      </Field>
      <Field label="Body">
        <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={12} className="w-full rounded-lg border border-border bg-card px-3 py-2 font-mono text-[13px] leading-relaxed text-heading" />
      </Field>
      {warnings.length ? (
        <ul className="space-y-1 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          {warnings.map((w) => (
            <li key={w} className="flex items-start gap-1.5">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
              {w}
            </li>
          ))}
        </ul>
      ) : null}
      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      {saved ? <p className="text-sm text-emerald-700">Saved.</p> : null}
      <div className="flex flex-wrap items-center gap-2">
        <button type="submit" disabled={busy} className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:opacity-60">
          {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
          Save copy
        </button>
        {edited ? (
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              setSubject(def.subject);
              setPreheader(def.preheader);
              setBody(def.body);
              void save({ subject: null, preheader: null, body: null });
            }}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-sm font-medium text-heading hover:bg-subtle"
          >
            <RotateCcw className="h-4 w-4" aria-hidden />
            Back to the original
          </button>
        ) : null}
      </div>
    </form>
  );
}

function Field({ label, count, hint, children }: { label: string; count?: number; hint?: string; children: ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="flex items-baseline justify-between text-xs font-medium text-muted">
        <span>{label}</span>
        {count != null ? (
          <span className="tabular-nums">
            {count} characters{hint ? ` · aim for ${hint}` : ""}
          </span>
        ) : null}
      </span>
      {children}
    </label>
  );
}

/* ---------------------------------------------------------------- people + activity */

type MembersState = { status: "loading" } | { status: "ready"; total: number; members: StepMember[] } | { status: "error"; message: string };

function useMembers(sequenceKey: string, stepKey: string, finished: boolean, reload: number): MembersState {
  const [state, setState] = useState<MembersState>({ status: "loading" });
  useEffect(() => {
    const controller = new AbortController();
    setState({ status: "loading" });
    fetch(`/api/platform/automations/${sequenceKey}/steps/${encodeURIComponent(stepKey)}/members${finished ? "?finished=1" : ""}`, {
      credentials: "include",
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as { total?: number; members?: StepMember[]; error?: string };
        if (!res.ok) {
          setState({ status: "error", message: data.error || "Couldn't load this step." });
          return;
        }
        setState({ status: "ready", total: data.total ?? 0, members: data.members ?? [] });
      })
      .catch((err: Error) => {
        if (err.name !== "AbortError") setState({ status: "error", message: "Couldn't load this step right now." });
      });
    return () => controller.abort();
  }, [sequenceKey, stepKey, finished, reload]);
  return state;
}

function Loading() {
  return (
    <div className="flex h-32 items-center justify-center text-muted">
      <Loader2 className="h-5 w-5 animate-spin" aria-label="Loading" />
    </div>
  );
}

function People({ sequenceKey, sequenceName, target, onOpenJourney }: { sequenceKey: string; sequenceName: string; target: PanelTarget; onOpenJourney: (id: string) => void }) {
  const router = useRouter();
  const stepKey = target.kind === "trigger" ? "__trigger" : target.kind === "goal" ? "__goal" : target.kind === "end" ? "__end" : target.step.key;
  const finished = target.kind === "step" && target.step.kind === "exit";
  const [reload, setReload] = useState(0);
  const state = useMembers(sequenceKey, stepKey, finished, reload);
  /** Who the confirm dialog is about: one person, or everyone active on this step. */
  const [removing, setRemoving] = useState<StepMember[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const remove = async () => {
    if (!removing?.length) return;
    setBusy(true);
    setError(null);
    let done = 0;
    const failed: string[] = [];
    for (const m of removing) {
      try {
        const res = await fetch(`/api/platform/automations/enrollments/${m.enrollmentId}/exit`, { method: "POST", credentials: "include" });
        if (res.ok) done += 1;
        else failed.push(m.subject.name);
      } catch {
        failed.push(m.subject.name);
      }
    }
    setBusy(false);
    if (failed.length && !done) {
      setError(`Couldn't remove ${failed.join(", ")}. Try again.`);
      return;
    }
    setRemoving(null);
    setNotice(
      `Removed ${done === 1 ? removing[0].subject.name : `${n(done)} accounts`} from ${sequenceName}.${failed.length ? ` Couldn't remove ${failed.join(", ")}.` : ""}`
    );
    setReload((r) => r + 1);
    router.refresh();
  };

  if (state.status === "loading") return <Loading />;
  if (state.status === "error") return <p className="text-sm text-muted">{state.message}</p>;
  const active = state.members.filter((m) => m.status === "active");
  if (!state.members.length) {
    return (
      <div className="space-y-2">
        {notice ? <p className="rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-800">{notice}</p> : null}
        <p className="rounded-lg border border-dashed border-border px-4 py-8 text-center text-sm text-muted">
          {target.kind === "trigger"
            ? "Nobody has entered yet."
            : target.kind === "goal"
              ? "Nobody has reached the goal yet."
              : finished || target.kind === "end"
                ? "Nobody has left here yet."
                : "Nobody is on this step right now."}
        </p>
      </div>
    );
  }
  return (
    <div className="space-y-2">
      {notice ? <p className="rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-800">{notice}</p> : null}
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs text-muted">
          {n(state.total)} {state.total === 1 ? "account" : "accounts"}
          {state.total > state.members.length ? `, showing ${n(state.members.length)}` : ""}. Click a name for its journey.
        </p>
        {target.kind === "step" && active.length > 1 ? (
          <button
            type="button"
            onClick={() => setRemoving(active)}
            className="inline-flex min-h-8 shrink-0 items-center gap-1 rounded-md border border-border px-2 text-xs font-medium text-muted hover:border-red-200 hover:bg-red-50 hover:text-red-700"
          >
            <UserMinus className="h-3.5 w-3.5" aria-hidden />
            Remove all {n(active.length)}
          </button>
        ) : null}
      </div>
      <ul className="divide-y divide-border rounded-lg border border-border">
        {state.members.map((m) => (
          <li key={m.enrollmentId} className="px-3 py-2.5">
            <div className="flex items-center justify-between gap-2">
              <button type="button" onClick={() => onOpenJourney(m.subject.id)} className="truncate text-left text-sm font-medium text-accent hover:underline">
                {m.subject.name}
              </button>
              <div className="flex shrink-0 items-center gap-1.5">
                {m.enrolledBy === "manual" ? <ConsoleBadge tone="neutral">Added by hand</ConsoleBadge> : null}
                {m.status === "active" ? (
                  <button
                    type="button"
                    onClick={() => setRemoving([m])}
                    aria-label={`Remove ${m.subject.name} from ${sequenceName}`}
                    title="Remove from this sequence"
                    className="inline-flex min-h-8 items-center gap-1 rounded-md border border-border px-2 text-xs font-medium text-muted hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                  >
                    <UserMinus className="h-3.5 w-3.5" aria-hidden />
                    Remove
                  </button>
                ) : null}
              </div>
            </div>
            <p className="mt-0.5 text-xs text-muted">
              Entered {consoleDateTime(m.enteredAt)} CT
              {m.nextRunAt && m.status === "active" ? ` · moves on ${consoleDateTime(m.nextRunAt)} CT` : ""}
              {m.finishedAt && m.status !== "active" ? ` · left ${consoleDateTime(m.finishedAt)} CT` : ""}
            </p>
          </li>
        ))}
      </ul>
      <ConfirmAction
        open={removing !== null}
        onClose={() => {
          setRemoving(null);
          setError(null);
        }}
        onConfirm={() => void remove()}
        busy={busy}
        destructive
        title={
          removing && removing.length === 1
            ? `Remove ${removing[0].subject.name} from ${sequenceName}?`
            : `Remove all ${n(removing?.length ?? 0)} on this step from ${sequenceName}?`
        }
        description={error ? <p className="text-red-700">{error}</p> : undefined}
        consequences={[
          removing && removing.length === 1 ? "They leave now and get no more emails from this sequence." : "They all leave now and get no more emails from this sequence.",
          "They won't re-enter it this cycle. Other sequences aren't affected.",
          "It shows in their journey as Removed by a super admin.",
        ]}
        confirmLabel={removing && removing.length > 1 ? `Remove ${n(removing.length)}` : "Remove"}
      />
    </div>
  );
}

function StepActivity({ sequenceKey, stepKey, onOpenJourney }: { sequenceKey: string; stepKey: string; onOpenJourney: (id: string) => void }) {
  const [state, setState] = useState<{ status: "loading" } | { status: "ready"; events: ActivityEvent[] } | { status: "error" }>({ status: "loading" });
  useEffect(() => {
    const controller = new AbortController();
    setState({ status: "loading" });
    fetch(`/api/platform/automations/${sequenceKey}/activity?step=${encodeURIComponent(stepKey)}`, { credentials: "include", cache: "no-store", signal: controller.signal })
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as { events?: ActivityEvent[] };
        setState(res.ok ? { status: "ready", events: data.events ?? [] } : { status: "error" });
      })
      .catch((err: Error) => {
        if (err.name !== "AbortError") setState({ status: "error" });
      });
    return () => controller.abort();
  }, [sequenceKey, stepKey]);
  if (state.status === "loading") return <Loading />;
  if (state.status === "error") return <p className="text-sm text-muted">Couldn&apos;t load this step&apos;s activity right now.</p>;
  return (
    <div className="space-y-2">
      <p className="text-xs text-muted">Latest 100 events on this step: sends (with the exact email), clicks, skips with the reason and failures.</p>
      <ActivityFeed events={state.events} onOpenSubject={onOpenJourney} empty="Nothing has happened on this step yet." />
    </div>
  );
}

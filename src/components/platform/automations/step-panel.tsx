"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { AlertTriangle, Loader2, Mail, RotateCcw, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SequenceDefinition, SequenceStep } from "@/lib/lifecycle/types";
import type { SequenceStats, StepMember, StepSend } from "@/lib/lifecycle/console-data";
import { EmailHtmlFrame } from "@/components/admin/email-html-frame";
import { ConsoleBadge } from "@/components/platform/console/status-badge";
import { PlatformEmailPreviewProvider, useOpenPlatformEmail } from "@/components/platform/emails/sent-email-modal";
import { consoleDateTime } from "@/lib/platform-time";
import { CONDITION_LABELS, GOAL_LABELS, TRIGGER_LABELS, waitForLabel, waitLabel } from "@/components/platform/automations/labels";

export type StepOverride = { subject?: string | null; preheader?: string | null; body?: string | null; updatedAt?: string };
export type PreviewSubject = { id: string; name: string; sub: string | null };
export type PanelTarget = { kind: "trigger" } | { kind: "goal" } | { kind: "end"; fromStep: string } | { kind: "step"; step: SequenceStep };

type Tab = "details" | "preview" | "edit" | "people" | "sends";

const n = (v: number) => v.toLocaleString("en-US");
const pct = (num: number, den: number) => (den ? `${((num / den) * 100).toFixed(1)}%` : "—");

/**
 * Right-hand panel for a clicked canvas node (a bottom sheet below 1024px): details, the exact
 * email preview, copy editing, who is on the step now and recent sends.
 */
export function StepPanel(props: {
  sequence: SequenceDefinition;
  target: PanelTarget;
  stats: SequenceStats;
  override: StepOverride | null;
  previewSubjects: PreviewSubject[];
  onClose: () => void;
}) {
  return (
    <PlatformEmailPreviewProvider>
      <PanelInner {...props} />
    </PlatformEmailPreviewProvider>
  );
}

function titleFor(seq: SequenceDefinition, t: PanelTarget): { eyebrow: string; title: string } {
  if (t.kind === "trigger") return { eyebrow: "Trigger", title: TRIGGER_LABELS[seq.trigger] ?? seq.trigger };
  if (t.kind === "goal") return { eyebrow: "Goal", title: seq.goalLabel || (seq.goal ? GOAL_LABELS[seq.goal] : "Goal") };
  if (t.kind === "end") return { eyebrow: "End", title: "Finished the sequence" };
  const s = t.step;
  const eyebrow = { email: `Email ${s.kind === "email" ? s.code : ""}`, wait: "Wait", condition: "If / else", waitFor: "Wait for", exit: "Exit" }[s.kind];
  const title = s.kind === "wait" ? waitLabel(s) : s.label;
  return { eyebrow, title };
}

function PanelInner({
  sequence,
  target,
  stats,
  override,
  previewSubjects,
  onClose,
}: {
  sequence: SequenceDefinition;
  target: PanelTarget;
  stats: SequenceStats;
  override: StepOverride | null;
  previewSubjects: PreviewSubject[];
  onClose: () => void;
}) {
  const isEmail = target.kind === "step" && target.step.kind === "email";
  const tabs: { id: Tab; label: string }[] = [
    { id: "details", label: "Details" },
    ...(isEmail
      ? ([
          { id: "preview", label: "Preview" },
          { id: "edit", label: "Edit copy" },
        ] as const)
      : []),
    { id: "people", label: target.kind === "trigger" ? "Recent entries" : target.kind === "goal" ? "Reached" : target.kind === "end" || (target.kind === "step" && target.step.kind === "exit") ? "Finished" : "On this step" },
    ...(isEmail ? ([{ id: "sends", label: "Sends" }] as const) : []),
  ];
  const [tab, setTab] = useState<Tab>("details");
  const { eyebrow, title } = titleFor(sequence, target);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.querySelector('[role="dialog"][aria-modal="true"]')) onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <aside
      aria-label={`${eyebrow}: ${title}`}
      className={cn(
        "z-[70] flex flex-col bg-card shadow-2xl",
        // Phones and tablets: a bottom sheet. Desktop: a panel on the right of the canvas.
        "fixed inset-x-0 bottom-0 max-h-[82dvh] rounded-t-2xl border-t border-border",
        "lg:absolute lg:inset-y-0 lg:bottom-auto lg:left-auto lg:right-0 lg:max-h-none lg:w-[440px] lg:rounded-none lg:border-l lg:border-t-0"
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
            className={cn(
              "-mb-px min-h-10 shrink-0 border-b-2 px-2.5 text-sm font-medium",
              tab === t.id ? "border-accent text-accent" : "border-transparent text-muted hover:text-heading"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        {tab === "details" ? <Details sequence={sequence} target={target} stats={stats} override={override} /> : null}
        {tab === "preview" && target.kind === "step" ? <Preview sequence={sequence} stepKey={target.step.key} subjects={previewSubjects} /> : null}
        {tab === "edit" && target.kind === "step" && target.step.kind === "email" ? (
          <EditCopy sequenceKey={sequence.key} step={target.step} override={override} onSaved={() => setTab("preview")} />
        ) : null}
        {tab === "people" ? <People sequenceKey={sequence.key} target={target} /> : null}
        {tab === "sends" && target.kind === "step" ? <Sends sequenceKey={sequence.key} stepKey={target.step.key} /> : null}
      </div>
    </aside>
  );
}

/* ---------------------------------------------------------------- details */

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 py-1.5 text-sm">
      <dt className="shrink-0 text-muted">{label}</dt>
      <dd className="min-w-0 text-right text-heading">{children}</dd>
    </div>
  );
}

function StatGrid({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {items.map((i) => (
        <div key={i.label} className="rounded-lg border border-border bg-subtle/40 px-3 py-2">
          <dt className="text-[11px] uppercase tracking-wide text-muted">{i.label}</dt>
          <dd className="text-lg font-semibold tabular-nums text-heading">{i.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function stepName(seq: SequenceDefinition, key: string | undefined): string {
  if (!key) return "End";
  const s = seq.steps.find((x) => x.key === key);
  if (!s) return key;
  if (s.kind === "email") return `${s.code} ${s.label}`;
  if (s.kind === "wait") return waitLabel(s);
  return s.label;
}

function Details({ sequence, target, stats, override }: { sequence: SequenceDefinition; target: PanelTarget; stats: SequenceStats; override: StepOverride | null }) {
  if (target.kind === "trigger") {
    return (
      <div className="space-y-4">
        <StatGrid
          items={[
            { label: "Entered (all time)", value: n(stats.enteredAll) },
            { label: "Entered (30 days)", value: n(stats.entered30) },
            { label: "On it now", value: n(stats.enrolledNow) },
            { label: "Reached goal", value: n(stats.goal) },
            { label: "Completed", value: n(stats.completed) },
            { label: "Exited early", value: n(stats.exited) },
          ]}
        />
        <dl className="divide-y divide-border">
          <Row label="Starts when">{TRIGGER_LABELS[sequence.trigger] ?? sequence.trigger}</Row>
          <Row label="Audience">{sequence.audience === "partner" ? "Partners" : "Businesses"}</Row>
          <Row label="First step">{stepName(sequence, sequence.entry)}</Row>
          {sequence.replacesLegacy?.length ? <Row label="Replaces">{sequence.replacesLegacy.join(", ")}</Row> : null}
        </dl>
        <p className="text-sm text-muted">{sequence.description}</p>
      </div>
    );
  }
  if (target.kind === "goal") {
    return (
      <div className="space-y-4">
        <StatGrid
          items={[
            { label: "Reached", value: n(stats.goal) },
            { label: "Goal rate", value: pct(stats.goal, stats.enteredAll) },
            { label: "Entered", value: n(stats.enteredAll) },
          ]}
        />
        <p className="text-sm text-muted">Reaching the goal at any point ends the sequence early for that account, so it gets no more emails from it.</p>
      </div>
    );
  }
  if (target.kind === "end") {
    return (
      <div className="space-y-4">
        <StatGrid
          items={[
            { label: "Completed the sequence", value: n(stats.steps.end?.finishedAll ?? stats.completed) },
            { label: "Reached the goal", value: n(stats.goal) },
          ]}
        />
        <p className="text-sm text-muted">Accounts that reach the end of any branch finish the sequence and get no more emails from it.</p>
      </div>
    );
  }

  const step = target.step;
  const s = stats.steps[step.key];
  const here = s?.here ?? 0;
  switch (step.kind) {
    case "email": {
      const subject = override?.subject || step.content.subject;
      const preheader = override?.preheader || step.content.preheader;
      return (
        <div className="space-y-4">
          <StatGrid
            items={[
              { label: "Sent (all time)", value: n(s?.sentAll ?? 0) },
              { label: "Sent (30 days)", value: n(s?.sent30 ?? 0) },
              { label: "Click rate", value: pct(s?.clickedAll ?? 0, s?.sentAll ?? 0) },
              { label: "Waiting to send", value: n(here) },
              { label: "Skipped (30 days)", value: n(s?.skipped30 ?? 0) },
              { label: "Failed", value: n(s?.failedAll ?? 0) },
            ]}
          />
          <dl className="divide-y divide-border">
            <Row label="Subject">{subject}</Row>
            <Row label="Preheader">{preheader}</Row>
            <Row label="Stream">
              <ConsoleBadge tone={step.stream === "billing" ? "info" : "accent"}>{step.stream === "billing" ? "Billing (always sends)" : `Marketing · ${step.category}`}</ConsoleBadge>
            </Row>
            <Row label="From">{step.stream === "billing" ? "ShootPortal Billing" : "Jackson at ShootPortal"}</Row>
            <Row label="Design">{step.template === "letter" ? "Plain letter" : "Designed"}</Row>
            <Row label="Then">{stepName(sequence, step.next)}</Row>
            {override?.updatedAt ? <Row label="Copy edited">{consoleDateTime(override.updatedAt)} CT</Row> : null}
          </dl>
        </div>
      );
    }
    case "wait":
      return (
        <div className="space-y-4">
          <StatGrid items={[{ label: "Waiting now", value: n(here) }]} />
          <dl className="divide-y divide-border">
            <Row label="Waits">{waitLabel(step)}</Row>
            <Row label="Sends at">{step.alignToMorning === false ? "As soon as the wait ends" : "9:30 AM in the account's time zone"}</Row>
            <Row label="Then">{stepName(sequence, step.next)}</Row>
          </dl>
        </div>
      );
    case "condition": {
      const yes = s?.outcomes.yes ?? 0;
      const no = s?.outcomes.no ?? 0;
      return (
        <div className="space-y-4">
          <StatGrid
            items={[
              { label: "Yes", value: n(yes) },
              { label: "No", value: n(no) },
              { label: "Yes share", value: pct(yes, yes + no) },
            ]}
          />
          <dl className="divide-y divide-border">
            <Row label="Checks">{CONDITION_LABELS[step.test] ?? step.test}</Row>
            <Row label="If yes">{stepName(sequence, step.yes)}</Row>
            <Row label="If no">{stepName(sequence, step.no)}</Row>
          </dl>
        </div>
      );
    }
    case "waitFor":
      return (
        <div className="space-y-4">
          <StatGrid
            items={[
              { label: "Waiting now", value: n(here) },
              { label: "Event happened", value: n(s?.outcomes.event ?? 0) },
              { label: "Timed out", value: n(s?.outcomes.timeout ?? 0) },
            ]}
          />
          <dl className="divide-y divide-border">
            <Row label="Waits for">{waitForLabel(step)}</Row>
            <Row label="If it happens">{stepName(sequence, step.onEvent)}</Row>
            <Row label="If time runs out">{stepName(sequence, step.onTimeout)}</Row>
          </dl>
        </div>
      );
    case "exit":
      return (
        <div className="space-y-4">
          <StatGrid items={[{ label: "Finished here", value: n(s?.finishedAll ?? 0) }]} />
          {step.moveTo ? <p className="text-sm text-muted">Accounts that reach this step leave and move to {step.moveTo.replace(/_/g, " ")}.</p> : null}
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
  const [state, setState] = useState<PreviewState>({ status: "loading" });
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

  const who = sequence.audience === "partner" ? "partner" : "business";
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
        <select
          id="preview-subject"
          value={subjectId}
          onChange={(e) => setSubjectId(e.target.value)}
          className="h-10 w-full rounded-lg border border-border bg-card px-2.5 text-sm text-heading"
        >
          <option value="">Sample data (Coastal Light Media)</option>
          {shown.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
              {s.sub ? ` (${s.sub.replace(/_/g, " ")})` : ""}
            </option>
          ))}
        </select>
      </div>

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
          <div className="inline-flex rounded-lg border border-border bg-card p-0.5" role="radiogroup" aria-label="Format">
            {(["html", "text"] as const).map((v) => (
              <button
                key={v}
                type="button"
                role="radio"
                aria-checked={view === v}
                onClick={() => setView(v)}
                className={cn("min-h-8 rounded-md px-3 text-xs font-medium", view === v ? "bg-accent-subtle text-accent" : "text-muted hover:text-heading")}
              >
                {v === "html" ? "Email" : "Plain text"}
              </button>
            ))}
          </div>
          {view === "html" ? (
            <div className="overflow-hidden rounded-lg border border-border">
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

/* ---------------------------------------------------------------- people + sends */

type MembersState = { status: "loading" } | { status: "ready"; total: number; members: StepMember[]; sends: StepSend[] } | { status: "error"; message: string };

function useMembers(sequenceKey: string, stepKey: string, finished: boolean): MembersState {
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
        const data = (await res.json().catch(() => ({}))) as { total?: number; members?: StepMember[]; sends?: StepSend[]; error?: string };
        if (!res.ok) {
          setState({ status: "error", message: data.error || "Couldn't load this step." });
          return;
        }
        setState({ status: "ready", total: data.total ?? 0, members: data.members ?? [], sends: data.sends ?? [] });
      })
      .catch((err: Error) => {
        if (err.name !== "AbortError") setState({ status: "error", message: "Couldn't load this step right now." });
      });
    return () => controller.abort();
  }, [sequenceKey, stepKey, finished]);
  return state;
}

function Loading() {
  return (
    <div className="flex h-32 items-center justify-center text-muted">
      <Loader2 className="h-5 w-5 animate-spin" aria-label="Loading" />
    </div>
  );
}

function People({ sequenceKey, target }: { sequenceKey: string; target: PanelTarget }) {
  const stepKey = target.kind === "trigger" ? "__trigger" : target.kind === "goal" ? "__goal" : target.kind === "end" ? "__end" : target.step.key;
  const finished = target.kind === "step" && target.step.kind === "exit";
  const state = useMembers(sequenceKey, stepKey, finished);
  if (state.status === "loading") return <Loading />;
  if (state.status === "error") return <p className="text-sm text-muted">{state.message}</p>;
  if (!state.members.length) {
    return (
      <p className="rounded-lg border border-dashed border-border px-4 py-8 text-center text-sm text-muted">
        {target.kind === "trigger"
          ? "Nobody has entered yet."
          : target.kind === "goal"
            ? "Nobody has reached the goal yet."
            : finished || target.kind === "end"
              ? "Nobody has finished here yet."
              : "Nobody is on this step right now."}
      </p>
    );
  }
  return (
    <div className="space-y-2">
      <p className="text-xs text-muted">
        {n(state.total)} {state.total === 1 ? "account" : "accounts"}
        {state.total > state.members.length ? `, showing ${n(state.members.length)}` : ""}
      </p>
      <ul className="divide-y divide-border rounded-lg border border-border">
        {state.members.map((m) => (
          <li key={m.enrollmentId} className="px-3 py-2.5">
            <div className="flex items-center justify-between gap-2">
              {m.subject.href ? (
                <Link href={m.subject.href} className="truncate text-sm font-medium text-accent hover:underline">
                  {m.subject.name}
                </Link>
              ) : (
                <span className="truncate text-sm font-medium text-heading">{m.subject.name}</span>
              )}
              {m.enrolledBy === "manual" ? <ConsoleBadge tone="neutral">Added by hand</ConsoleBadge> : null}
            </div>
            <p className="mt-0.5 text-xs text-muted">
              Entered {consoleDateTime(m.enteredAt)} CT
              {m.nextRunAt && m.status === "active" ? ` · next step ${consoleDateTime(m.nextRunAt)} CT` : ""}
              {m.finishedAt && m.status !== "active" ? ` · finished ${consoleDateTime(m.finishedAt)} CT` : ""}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Sends({ sequenceKey, stepKey }: { sequenceKey: string; stepKey: string }) {
  const state = useMembers(sequenceKey, stepKey, false);
  const open = useOpenPlatformEmail();
  if (state.status === "loading") return <Loading />;
  if (state.status === "error") return <p className="text-sm text-muted">{state.message}</p>;
  if (!state.sends.length) return <p className="rounded-lg border border-dashed border-border px-4 py-8 text-center text-sm text-muted">No sends yet.</p>;
  return (
    <ul className="divide-y divide-border rounded-lg border border-border">
      {state.sends.map((s) => (
        <li key={s.key} className="px-3 py-2.5">
          <div className="flex items-center justify-between gap-2">
            {s.subject.href ? (
              <Link href={s.subject.href} className="truncate text-sm font-medium text-accent hover:underline">
                {s.subject.name}
              </Link>
            ) : (
              <span className="truncate text-sm font-medium text-heading">{s.subject.name}</span>
            )}
            <span className="shrink-0 text-xs text-muted">{consoleDateTime(s.sentAt)} CT</span>
          </div>
          {s.subjectLine ? <p className="mt-0.5 truncate text-xs text-muted">{s.subjectLine}</p> : null}
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            {open ? (
              <button
                type="button"
                onClick={() => open(s.key)}
                className="inline-flex min-h-8 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-xs font-medium text-accent hover:bg-accent-subtle"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden />
                Preview email
              </button>
            ) : null}
            {s.recipient ? (
              <span className="truncate text-xs text-muted">{s.recipient}</span>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}

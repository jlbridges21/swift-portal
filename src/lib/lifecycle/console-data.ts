/**
 * Data for the console's automation pages (/platform/automations): who is on which step now,
 * what each step did in a 7 / 30 / 90-day window, who is eligible to enter, each sequence's
 * people and every account's journey across sequences.
 *
 * Reads are bounded and batched: one enrollments read and one events read (last 90 days) for
 * the counts, one trigger snapshot (cached for a minute) for eligibility, and per-person reads
 * that hit the subject index. Every loader returns empties (never throws) while migration v150
 * isn't applied (Postgres 42P01 / PostgREST PGRST205).
 *
 * The one write is `exitEnrollment` (Remove from sequence), used by a super-admin API route.
 */
import { createServiceClient } from "@/lib/supabase/server";
import { getSequence, getSequences } from "@/lib/lifecycle/registry";
import { loadEnrollmentKeys, recordStepEvent } from "@/lib/lifecycle/store";
import { businessFacts, findTriggerCandidates, loadTriggerSnapshot, type TriggerSnapshot } from "@/lib/lifecycle/triggers";
import { PLATFORM_TZ } from "@/lib/platform-time";
import type { SequenceDefinition } from "@/lib/lifecycle/types";

const DAY = 86_400_000;
/** Safety cap on rows read per table (the production database is small; keep reads bounded). */
const ROW_CAP = 50_000;
const PAGE = 1000;
/** Events are read for this many days at most; every window on the page fits inside it. */
const EVENT_DAYS = 90;

export type ConsoleWindow = 7 | 30 | 90;
export const CONSOLE_WINDOWS: ConsoleWindow[] = [7, 30, 90];

/** `?range=7|30|90` → window in days (default 30). */
export function parseWindow(raw: string | string[] | undefined): ConsoleWindow {
  const v = Number(Array.isArray(raw) ? raw[0] : raw);
  return v === 7 || v === 90 ? v : 30;
}

type Counter = Record<string, number>;

export type StepStats = {
  /** Active enrollments whose current step is this one (waiting here, or about to send). */
  here: number;
  /** In the window: */
  sent: number;
  /** Distinct subjects who clicked this step's email. */
  clicked: number;
  skipped: number;
  failed: number;
  skipReasons: Counter;
  failReasons: Counter;
  /** `branched` results ("yes" / "no", or "event" / "timeout" for wait-for steps). */
  outcomes: Counter;
  /** completed / exited / goal events recorded at this step. */
  finished: number;
  lastAt: string | null;
};

export type SequenceStats = {
  key: string;
  /** Active enrollments right now. */
  enrolledNow: number;
  enteredAll: number;
  goalAll: number;
  completedAll: number;
  exitedAll: number;
  /** In the window: */
  entered: number;
  goal: number;
  completed: number;
  exited: number;
  sent: number;
  clicked: number;
  skipped: number;
  failed: number;
  bounced: number;
  skipReasons: Counter;
  failReasons: Counter;
  sentToday: number;
  sent7: number;
  /** goalAll / enteredAll; null before anyone entered. */
  goalRate: number | null;
  lastActivityAt: string | null;
  /** Exit reasons for enrollments that finished in the window (status exited / completed). */
  exitReasons: Counter;
  steps: Record<string, StepStats>;
};

export type LifecycleTotals = Omit<SequenceStats, "key" | "steps" | "goalRate" | "lastActivityAt" | "exitReasons"> & {
  complained: number;
  /** Addresses that unsubscribed from marketing in the window (null when unknown). */
  unsubscribed: number | null;
};

export type DailyPoint = { day: string; sent: number; clicked: number };

export type LifecycleCounts = {
  /** False while the v150 tables are missing. */
  ready: boolean;
  truncated: boolean;
  windowDays: ConsoleWindow;
  /** When the counts were read (ms), for "2 hours ago" text that matches on server and client. */
  loadedAt: number;
  bySequence: Record<string, SequenceStats>;
  totals: LifecycleTotals;
  /** One point per day (America/Chicago) across the window, oldest first. */
  daily: DailyPoint[];
};

type PgError = { code?: string; message?: string } | null;

export function isMissingTable(error: PgError): boolean {
  if (!error) return false;
  if (error.code === "42P01" || error.code === "PGRST205") return true;
  return /does not exist|schema cache/i.test(error.message ?? "");
}

export function emptyStepStats(): StepStats {
  return { here: 0, sent: 0, clicked: 0, skipped: 0, failed: 0, skipReasons: {}, failReasons: {}, outcomes: {}, finished: 0, lastAt: null };
}

export function emptySequenceStats(key: string): SequenceStats {
  return {
    key,
    enrolledNow: 0,
    enteredAll: 0,
    goalAll: 0,
    completedAll: 0,
    exitedAll: 0,
    entered: 0,
    goal: 0,
    completed: 0,
    exited: 0,
    sent: 0,
    clicked: 0,
    skipped: 0,
    failed: 0,
    bounced: 0,
    skipReasons: {},
    failReasons: {},
    sentToday: 0,
    sent7: 0,
    goalRate: null,
    lastActivityAt: null,
    exitReasons: {},
    steps: {},
  };
}

function emptyTotals(): LifecycleTotals {
  const { key: _k, steps: _s, goalRate: _g, lastActivityAt: _l, exitReasons: _e, ...rest } = emptySequenceStats("");
  return { ...rest, complained: 0, unsubscribed: null };
}

type PageResult<T> = { rows: T[]; missing: boolean; truncated: boolean };

async function paged<T>(build: (from: number, to: number) => PromiseLike<{ data: unknown[] | null; error: PgError }>, cap = ROW_CAP): Promise<PageResult<T>> {
  const rows: T[] = [];
  for (let from = 0; from < cap; from += PAGE) {
    const { data, error } = await build(from, from + PAGE - 1);
    if (error) {
      if (isMissingTable(error)) return { rows: [], missing: true, truncated: false };
      console.warn("[lifecycle console] read failed:", error.message);
      return { rows, missing: false, truncated: false };
    }
    const batch = (data ?? []) as T[];
    rows.push(...batch);
    if (batch.length < PAGE) return { rows, missing: false, truncated: false };
  }
  return { rows, missing: false, truncated: true };
}

/* ---------------------------------------------------------------- day keys (fixed zone) */

const dayFormatter = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: PLATFORM_TZ });
/** YYYY-MM-DD in the console zone. One cached formatter, so thousands of events stay cheap. */
function dayKey(ms: number): string {
  return dayFormatter.format(new Date(ms));
}

/** Reason text from an event's detail (skip reason, failure reason / error). */
export function reasonOf(detail: Record<string, unknown> | null | undefined): string {
  const r = detail?.reason ?? detail?.error;
  if (typeof r !== "string" || !r) return "unknown";
  // unknown_step:<key> and long provider errors collapse to their head.
  return r.split(":")[0].slice(0, 60);
}

const bump = (c: Counter, k: string, by = 1) => {
  c[k] = (c[k] ?? 0) + by;
};
const later = (a: string | null, b: string | null) => (!a ? b : !b ? a : a > b ? a : b);

type EnrollmentRow = { sequence_key: string; status: string; current_step: string | null; entered_at: string; finished_at: string | null; exit_reason: string | null };
type EventRow = { sequence_key: string; step_key: string; subject_id: string; kind: string; detail: Record<string, unknown> | null; created_at: string };

/**
 * Counts for every sequence (or one, with `sequenceKey`) over a 7 / 30 / 90-day window, plus
 * all-time enrollment totals. Two bounded reads (enrollments, events of the last 90 days) and
 * one head count (unsubscribes), whatever the number of sequences or steps.
 */
export async function loadLifecycleCounts(opts: { sequenceKey?: string; windowDays?: ConsoleWindow; now?: number } = {}): Promise<LifecycleCounts> {
  const now = opts.now ?? Date.now();
  const windowDays = opts.windowDays ?? 30;
  const since = now - windowDays * DAY;
  const sinceIso = new Date(since).toISOString();
  const today = dayKey(now);
  const since7 = now - 7 * DAY;
  const bySequence: Record<string, SequenceStats> = {};
  const totals = emptyTotals();
  const days: string[] = [];
  for (let i = windowDays - 1; i >= 0; i--) {
    const k = dayKey(now - i * DAY);
    if (days[days.length - 1] !== k) days.push(k);
  }
  const dailyMap = new Map(days.map((d) => [d, { day: d, sent: 0, clicked: 0 }]));
  const empty = (ready: boolean): LifecycleCounts => ({ ready, truncated: false, windowDays, loadedAt: now, bySequence, totals, daily: [...dailyMap.values()] });

  try {
    const db = await createServiceClient();
    const one = opts.sequenceKey;
    const eventsSince = new Date(now - Math.max(EVENT_DAYS, windowDays) * DAY).toISOString();

    const [enrollments, events, unsub] = await Promise.all([
      paged<EnrollmentRow>((a, b) => {
        let q = db.from("lifecycle_enrollments").select("sequence_key, status, current_step, entered_at, finished_at, exit_reason").order("id", { ascending: true });
        if (one) q = q.eq("sequence_key", one);
        return q.range(a, b);
      }),
      paged<EventRow>((a, b) => {
        let q = db
          .from("lifecycle_step_events")
          .select("sequence_key, step_key, subject_id, kind, detail, created_at")
          .in("kind", ["sent", "clicked", "skipped", "failed", "goal", "completed", "exited", "branched", "entered"])
          .gte("created_at", eventsSince)
          .order("id", { ascending: true });
        if (one) q = q.eq("sequence_key", one);
        return q.range(a, b);
      }),
      one
        ? Promise.resolve({ count: null as number | null, error: null as PgError })
        : db.from("email_preferences").select("email", { count: "exact", head: true }).gte("unsubscribed_at", sinceIso),
    ]);

    if (enrollments.missing || events.missing) return empty(false);
    totals.unsubscribed = unsub.error ? null : unsub.count ?? 0;

    const seq = (key: string) => (bySequence[key] ??= emptySequenceStats(key));
    const step = (s: SequenceStats, key: string) => (s.steps[key] ??= emptyStepStats());

    for (const e of enrollments.rows) {
      const s = seq(e.sequence_key);
      s.enteredAll += 1;
      if (Date.parse(e.entered_at) >= since) s.entered += 1;
      s.lastActivityAt = later(s.lastActivityAt, e.entered_at);
      const finishedRecent = e.finished_at ? Date.parse(e.finished_at) >= since : false;
      if (e.status === "active") {
        s.enrolledNow += 1;
        if (e.current_step) step(s, e.current_step).here += 1;
      } else if (e.status === "goal") {
        s.goalAll += 1;
        if (finishedRecent) s.goal += 1;
      } else if (e.status === "completed") {
        s.completedAll += 1;
        if (finishedRecent) s.completed += 1;
      } else if (e.status === "exited") {
        s.exitedAll += 1;
        if (finishedRecent) {
          s.exited += 1;
          bump(s.exitReasons, (e.exit_reason ?? "unknown").split(":")[0]);
        }
      }
    }

    const clicked = new Set<string>();
    const clickedDay = new Set<string>();
    for (const ev of events.rows) {
      const t = Date.parse(ev.created_at);
      const s = seq(ev.sequence_key);
      s.lastActivityAt = later(s.lastActivityAt, ev.created_at);
      if (t < since) continue;
      const st = step(s, ev.step_key);
      st.lastAt = later(st.lastAt, ev.created_at);
      switch (ev.kind) {
        case "sent": {
          st.sent += 1;
          s.sent += 1;
          const d = dayKey(t);
          if (d === today) s.sentToday += 1;
          if (t >= since7) s.sent7 += 1;
          const point = dailyMap.get(d);
          if (point) point.sent += 1;
          break;
        }
        case "clicked": {
          const k = `${ev.sequence_key}|${ev.step_key}|${ev.subject_id}`;
          if (!clicked.has(k)) {
            clicked.add(k);
            st.clicked += 1;
            s.clicked += 1;
          }
          const d = dayKey(t);
          const dk = `${k}|${d}`;
          const point = dailyMap.get(d);
          if (point && !clickedDay.has(dk)) {
            clickedDay.add(dk);
            point.clicked += 1;
          }
          break;
        }
        case "skipped": {
          const r = reasonOf(ev.detail);
          st.skipped += 1;
          s.skipped += 1;
          bump(st.skipReasons, r);
          bump(s.skipReasons, r);
          break;
        }
        case "failed": {
          const r = reasonOf(ev.detail);
          st.failed += 1;
          s.failed += 1;
          bump(st.failReasons, r);
          bump(s.failReasons, r);
          if (r === "bounced") s.bounced += 1;
          if (r === "complained") totals.complained += 1;
          break;
        }
        case "branched": {
          const raw = ev.detail?.result ?? ev.detail?.outcome;
          const result = typeof raw === "boolean" ? (raw ? "yes" : "no") : typeof raw === "string" ? raw.toLowerCase() : null;
          if (result) bump(st.outcomes, result);
          break;
        }
        case "entered":
          break;
        default:
          st.finished += 1;
      }
    }

    for (const s of Object.values(bySequence)) {
      s.goalRate = s.enteredAll ? s.goalAll / s.enteredAll : null;
      for (const k of ["enrolledNow", "enteredAll", "goalAll", "completedAll", "exitedAll", "entered", "goal", "completed", "exited", "sent", "clicked", "skipped", "failed", "bounced", "sentToday", "sent7"] as const) {
        totals[k] += s[k];
      }
      for (const [r, v] of Object.entries(s.skipReasons)) bump(totals.skipReasons, r, v);
      for (const [r, v] of Object.entries(s.failReasons)) bump(totals.failReasons, r, v);
    }
    return { ready: true, truncated: enrollments.truncated || events.truncated, windowDays, loadedAt: now, bySequence, totals, daily: [...dailyMap.values()] };
  } catch (err) {
    console.warn("[lifecycle console] counts failed:", err instanceof Error ? err.message : err);
    return empty(false);
  }
}

/* ---------------------------------------------------------------- names */

export type SubjectRef = { id: string; type: "business" | "partner" | "unknown"; name: string; href: string | null };

/** Names for subject ids (businesses first, then partners), in chunks of 200. */
export async function resolveSubjects(ids: string[]): Promise<Map<string, SubjectRef>> {
  const out = new Map<string, SubjectRef>();
  const unique = [...new Set(ids.filter(Boolean))];
  if (!unique.length) return out;
  try {
    const db = await createServiceClient();
    for (let i = 0; i < unique.length; i += 200) {
      const chunk = unique.slice(i, i + 200);
      const { data } = await db.from("businesses").select("id, name").in("id", chunk);
      for (const b of (data ?? []) as { id: string; name: string }[]) out.set(b.id, { id: b.id, type: "business", name: b.name, href: `/platform/businesses/${b.id}` });
    }
    const rest = unique.filter((id) => !out.has(id));
    for (let i = 0; i < rest.length; i += 200) {
      const chunk = rest.slice(i, i + 200);
      const { data } = await db.from("partners").select("id, name, brand_name").in("id", chunk);
      for (const p of (data ?? []) as { id: string; name: string; brand_name: string | null }[]) {
        out.set(p.id, { id: p.id, type: "partner", name: p.brand_name || p.name, href: `/platform/partners/${p.id}` });
      }
    }
  } catch {
    /* names are optional */
  }
  for (const id of unique) if (!out.has(id)) out.set(id, { id, type: "unknown", name: "Deleted account", href: null });
  return out;
}

const refOf = (names: Map<string, SubjectRef>, id: string): SubjectRef => names.get(id) ?? { id, type: "unknown", name: "Deleted account", href: null };

/* ---------------------------------------------------------------- who is on a step */

export type StepMember = {
  enrollmentId: string;
  subject: SubjectRef;
  status: string;
  enteredAt: string;
  waitingSince: string | null;
  nextRunAt: string | null;
  finishedAt: string | null;
  enrolledBy: string;
};

/** One row of a step's or sequence's activity feed. */
export type ActivityEvent = {
  id: string;
  /** Sent emails row key for the exact-preview modal (`automation:<event id>`), sends only. */
  previewKey: string | null;
  sequenceKey: string;
  /** "A · Trial activation" */
  sequenceName: string;
  stepKey: string;
  /** "A2 First delivery how-to", "Has a project?" */
  stepName: string;
  kind: string;
  subject: SubjectRef;
  recipient: string | null;
  subjectLine: string | null;
  reason: string | null;
  result: string | null;
  at: string;
};

/** Special step keys for the canvas's non-step nodes. */
export const TRIGGER_NODE = "__trigger";
export const GOAL_NODE = "__goal";
/** Finished at the end of the sequence (the engine clears current_step and logs step "end"). */
export const END_NODE = "__end";

type EventFullRow = {
  id: number | string;
  sequence_key: string;
  step_key: string;
  subject_id: string;
  kind: string;
  detail: Record<string, unknown> | null;
  resend_email_id: string | null;
  recipient: string | null;
  subject_line: string | null;
  created_at: string;
};
const EVENT_COLUMNS = "id, sequence_key, step_key, subject_id, kind, detail, resend_email_id, recipient, subject_line, created_at";

function stepNameOf(sequenceKey: string, stepKey: string): { sequenceName: string; stepName: string } {
  const seq = getSequence(sequenceKey);
  if (!seq) return { sequenceName: sequenceKey, stepName: stepKey };
  const step = seq.steps.find((s) => s.key === stepKey);
  const stepName = !step ? (stepKey === "end" ? "End" : stepKey) : step.kind === "email" ? `${step.code} ${step.label}` : step.label;
  return { sequenceName: `${seq.letter} · ${seq.name}`, stepName };
}

function toActivity(r: EventFullRow, names: Map<string, SubjectRef>): ActivityEvent {
  const raw = r.detail?.result ?? r.detail?.outcome;
  return {
    id: String(r.id),
    previewKey: r.kind === "sent" && r.resend_email_id ? `automation:${r.id}` : null,
    sequenceKey: r.sequence_key,
    ...stepNameOf(r.sequence_key, r.step_key),
    stepKey: r.step_key,
    kind: r.kind,
    subject: refOf(names, r.subject_id),
    recipient: r.recipient,
    subjectLine: r.subject_line,
    reason: r.kind === "skipped" || r.kind === "failed" || r.kind === "exited" ? reasonOf(r.detail) : null,
    result: typeof raw === "boolean" ? (raw ? "yes" : "no") : typeof raw === "string" ? raw : null,
    at: r.created_at,
  };
}

/**
 * Who is on a step now (active enrollments at that step). `__trigger` lists the latest entries;
 * `__goal` lists enrollments that reached the goal; an exit step lists enrollments that finished there.
 */
export async function loadStepMembers(input: {
  sequenceKey: string;
  stepKey: string;
  finishedHere?: boolean;
  limit?: number;
}): Promise<{ ready: boolean; total: number; members: StepMember[] }> {
  const limit = Math.min(Math.max(input.limit ?? 100, 1), 500);
  try {
    const db = await createServiceClient();
    let q = db
      .from("lifecycle_enrollments")
      .select("id, subject_id, status, current_step, entered_at, waiting_since, next_run_at, finished_at, enrolled_by", { count: "exact" })
      .eq("sequence_key", input.sequenceKey);
    if (input.stepKey === TRIGGER_NODE) q = q.order("entered_at", { ascending: false });
    else if (input.stepKey === GOAL_NODE) q = q.eq("status", "goal").order("finished_at", { ascending: false });
    else if (input.stepKey === END_NODE) q = q.eq("status", "completed").is("current_step", null).order("finished_at", { ascending: false });
    else if (input.finishedHere) q = q.eq("current_step", input.stepKey).in("status", ["completed", "exited"]).order("finished_at", { ascending: false });
    else q = q.eq("current_step", input.stepKey).eq("status", "active").order("entered_at", { ascending: true });
    const { data, error, count } = await q.limit(limit);
    if (error) {
      if (!isMissingTable(error)) console.warn("[lifecycle console] members failed:", error.message);
      return { ready: !isMissingTable(error), total: 0, members: [] };
    }
    type Row = { id: string; subject_id: string; status: string; entered_at: string; waiting_since: string | null; next_run_at: string | null; finished_at: string | null; enrolled_by: string };
    const rows = (data ?? []) as Row[];
    const names = await resolveSubjects(rows.map((r) => r.subject_id));
    return {
      ready: true,
      total: count ?? rows.length,
      members: rows.map((r) => ({
        enrollmentId: r.id,
        subject: refOf(names, r.subject_id),
        status: r.status,
        enteredAt: r.entered_at,
        waitingSince: r.waiting_since,
        nextRunAt: r.next_run_at,
        finishedAt: r.finished_at,
        enrolledBy: r.enrolled_by,
      })),
    };
  } catch (err) {
    console.warn("[lifecycle console] members failed:", err instanceof Error ? err.message : err);
    return { ready: false, total: 0, members: [] };
  }
}

/** Latest events for a sequence (or one step of it): sends, clicks, skips with reasons, branches, exits. */
export async function loadSequenceActivity(input: { sequenceKey: string; stepKey?: string | null; limit?: number }): Promise<{ ready: boolean; events: ActivityEvent[] }> {
  const limit = Math.min(Math.max(input.limit ?? 100, 1), 300);
  try {
    const db = await createServiceClient();
    let q = db.from("lifecycle_step_events").select(EVENT_COLUMNS).eq("sequence_key", input.sequenceKey).neq("kind", "waiting");
    if (input.stepKey) q = q.eq("step_key", input.stepKey);
    const { data, error } = await q.order("created_at", { ascending: false }).limit(limit);
    if (error) return { ready: !isMissingTable(error), events: [] };
    const rows = (data ?? []) as EventFullRow[];
    const names = await resolveSubjects(rows.map((r) => r.subject_id));
    return { ready: true, events: rows.map((r) => toActivity(r, names)) };
  } catch {
    return { ready: false, events: [] };
  }
}

/* ---------------------------------------------------------------- people in a sequence */

export type SequencePerson = {
  enrollmentId: string;
  subject: SubjectRef;
  status: "active" | "goal" | "completed" | "exited";
  currentStep: string | null;
  enteredAt: string;
  nextRunAt: string | null;
  waitingSince: string | null;
  finishedAt: string | null;
  exitReason: string | null;
  enrolledBy: string;
};

/** Everyone in a sequence, newest first (at most 500). Names resolved in one batch. */
export async function loadSequencePeople(input: { sequenceKey: string; status?: string | null; limit?: number }): Promise<{ ready: boolean; total: number; people: SequencePerson[] }> {
  const limit = Math.min(Math.max(input.limit ?? 500, 1), 500);
  try {
    const db = await createServiceClient();
    let q = db
      .from("lifecycle_enrollments")
      .select("id, subject_id, status, current_step, entered_at, next_run_at, waiting_since, finished_at, exit_reason, enrolled_by", { count: "exact" })
      .eq("sequence_key", input.sequenceKey);
    if (input.status && ["active", "goal", "completed", "exited"].includes(input.status)) q = q.eq("status", input.status);
    const { data, error, count } = await q.order("entered_at", { ascending: false }).limit(limit);
    if (error) return { ready: !isMissingTable(error), total: 0, people: [] };
    type Row = {
      id: string;
      subject_id: string;
      status: SequencePerson["status"];
      current_step: string | null;
      entered_at: string;
      next_run_at: string | null;
      waiting_since: string | null;
      finished_at: string | null;
      exit_reason: string | null;
      enrolled_by: string;
    };
    const rows = (data ?? []) as Row[];
    const names = await resolveSubjects(rows.map((r) => r.subject_id));
    return {
      ready: true,
      total: count ?? rows.length,
      people: rows.map((r) => ({
        enrollmentId: r.id,
        subject: refOf(names, r.subject_id),
        status: r.status,
        currentStep: r.current_step,
        enteredAt: r.entered_at,
        nextRunAt: r.next_run_at,
        waitingSince: r.waiting_since,
        finishedAt: r.finished_at,
        exitReason: r.exit_reason,
        enrolledBy: r.enrolled_by,
      })),
    };
  } catch {
    return { ready: false, total: 0, people: [] };
  }
}

/* ---------------------------------------------------------------- one account's journey */

export type JourneyEnrollment = Omit<SequencePerson, "subject"> & { sequenceKey: string; sequenceName: string; currentStepName: string | null; cycleKey: string };

export type SubjectJourney = {
  ready: boolean;
  subject: SubjectRef;
  facts: {
    subscriptionStatus: string | null;
    trialEndsAt: string | null;
    compedUntil: string | null;
    suppressed: boolean;
    createdAt: string | null;
    email: string | null;
    unsubscribedAt: string | null;
    tips: boolean | null;
    offers: boolean | null;
  } | null;
  enrollments: JourneyEnrollment[];
  /** Oldest first. */
  events: ActivityEvent[];
};

/** Every sequence one account has been in, with its events in order (subject index; at most 400 events). */
export async function loadSubjectJourney(subjectId: string): Promise<SubjectJourney> {
  const names = await resolveSubjects([subjectId]);
  const subject = refOf(names, subjectId);
  const base: SubjectJourney = { ready: false, subject, facts: null, enrollments: [], events: [] };
  try {
    const db = await createServiceClient();
    const [enr, evs, biz] = await Promise.all([
      db
        .from("lifecycle_enrollments")
        .select("id, sequence_key, cycle_key, status, current_step, entered_at, next_run_at, waiting_since, finished_at, exit_reason, enrolled_by")
        .eq("subject_id", subjectId)
        .order("entered_at", { ascending: false })
        .limit(50),
      db.from("lifecycle_step_events").select(EVENT_COLUMNS).eq("subject_id", subjectId).neq("kind", "waiting").order("created_at", { ascending: false }).limit(400),
      subject.type === "business"
        ? db.from("businesses").select("subscription_status, trial_ends_at, comped_until, lifecycle_emails_suppressed, created_at, billing_email, owner_user_id").eq("id", subjectId).maybeSingle()
        : Promise.resolve({ data: null, error: null }),
    ]);
    if (enr.error && isMissingTable(enr.error)) return base;

    let facts: SubjectJourney["facts"] = null;
    const b = biz.data as {
      subscription_status: string | null;
      trial_ends_at: string | null;
      comped_until: string | null;
      lifecycle_emails_suppressed: boolean | null;
      created_at: string | null;
      billing_email: string | null;
      owner_user_id: string | null;
    } | null;
    if (b) {
      let email = b.billing_email?.trim().toLowerCase() || null;
      if (b.owner_user_id) {
        const { data: owner } = await db.from("profiles").select("email").eq("id", b.owner_user_id).maybeSingle();
        if (owner?.email) email = String(owner.email).trim().toLowerCase();
      }
      type Pref = { unsubscribed_at: string | null; tips: boolean; offers: boolean };
      let pref: Pref | null = null;
      if (email) {
        const { data } = await db.from("email_preferences").select("unsubscribed_at, tips, offers").eq("email", email).maybeSingle();
        pref = (data as Pref | null) ?? null;
      }
      facts = {
        subscriptionStatus: b.subscription_status,
        trialEndsAt: b.trial_ends_at,
        compedUntil: b.comped_until,
        suppressed: Boolean(b.lifecycle_emails_suppressed),
        createdAt: b.created_at,
        email,
        unsubscribedAt: pref?.unsubscribed_at ?? null,
        tips: pref ? pref.tips : null,
        offers: pref ? pref.offers : null,
      };
    }

    type EnrRow = {
      id: string;
      sequence_key: string;
      cycle_key: string;
      status: SequencePerson["status"];
      current_step: string | null;
      entered_at: string;
      next_run_at: string | null;
      waiting_since: string | null;
      finished_at: string | null;
      exit_reason: string | null;
      enrolled_by: string;
    };
    const enrollments = ((enr.data ?? []) as EnrRow[]).map((r) => ({
      enrollmentId: r.id,
      sequenceKey: r.sequence_key,
      sequenceName: stepNameOf(r.sequence_key, "").sequenceName,
      currentStepName: r.current_step ? stepNameOf(r.sequence_key, r.current_step).stepName : null,
      cycleKey: r.cycle_key,
      status: r.status,
      currentStep: r.current_step,
      enteredAt: r.entered_at,
      nextRunAt: r.next_run_at,
      waitingSince: r.waiting_since,
      finishedAt: r.finished_at,
      exitReason: r.exit_reason,
      enrolledBy: r.enrolled_by,
    }));
    const events = ((evs.data ?? []) as EventFullRow[]).map((r) => toActivity(r, names)).reverse();
    return { ready: true, subject, facts, enrollments, events };
  } catch {
    return base;
  }
}

/* ---------------------------------------------------------------- eligibility */

export type EligibleSubject = { id: string; name: string; triggeredAt: string; cycleKey: string };
export type Exclusion = { key: string; label: string; detail: string; count: number | null };
export type SequenceEligibility = {
  key: string;
  /** Match the trigger now and haven't entered (this cycle). Null when it couldn't be counted. */
  eligible: number | null;
  /** Ever entered (any status, any cycle). */
  alreadyEnrolled: number;
  list?: EligibleSubject[];
  exclusions?: Exclusion[];
};

type SnapshotCache = { at: number; promise: Promise<TriggerSnapshot> };
let snapshotCache: SnapshotCache | null = null;
const SNAPSHOT_TTL = 60_000;

/** One trigger snapshot per minute for every console request (the engine loads its own). */
function cachedSnapshot(): Promise<TriggerSnapshot> {
  const now = Date.now();
  if (snapshotCache && now - snapshotCache.at < SNAPSHOT_TTL) return snapshotCache.promise;
  const promise = loadTriggerSnapshot(new Date(now)).catch((err) => {
    snapshotCache = null;
    throw err;
  });
  snapshotCache = { at: now, promise };
  return promise;
}

let inflight: Promise<SequenceEligibility[]> | null = null;

/**
 * Who could enter each sequence right now: the same trigger check the engine runs, minus anyone
 * already enrolled for that cycle. One snapshot and one enrollment read for all sequences; the
 * sequences are checked one after another (never in parallel). `detailFor` adds the eligible
 * list (with names) and the exclusion counts for one sequence.
 */
export async function loadEligibility(opts: { keys?: string[]; detailFor?: string } = {}): Promise<{ ready: boolean; items: SequenceEligibility[] }> {
  const all = getSequences();
  const wanted = opts.keys?.length ? all.filter((s) => opts.keys!.includes(s.key)) : all;
  if (!opts.detailFor && !opts.keys && inflight) return { ready: true, items: await inflight };
  const run = (async () => {
    const enrolledKeys = await loadEnrollmentKeys(wanted.map((s) => s.key));
    if (enrolledKeys == null) return [];
    const snapshot = await cachedSnapshot();
    const items: SequenceEligibility[] = [];
    for (const seq of wanted) {
      const isEnrolled = (subjectId: string, cycle: string) => enrolledKeys.has(`${seq.key}|${subjectId}|${cycle}`);
      let alreadyEnrolled = 0;
      for (const k of enrolledKeys) if (k.startsWith(`${seq.key}|`)) alreadyEnrolled += 1;
      try {
        const found = await findTriggerCandidates(seq.trigger, snapshot, { alreadyEnrolled: isEnrolled });
        const candidates = found.filter((c) => c.subjectType === seq.audience && !isEnrolled(c.subjectId, c.cycleKey));
        const item: SequenceEligibility = { key: seq.key, eligible: candidates.length, alreadyEnrolled };
        if (opts.detailFor === seq.key) {
          item.list = await eligibleList(seq, snapshot, candidates);
          item.exclusions = await exclusionsFor(seq, snapshot, alreadyEnrolled);
        }
        items.push(item);
      } catch (err) {
        console.warn("[lifecycle console] eligibility failed:", seq.key, err instanceof Error ? err.message : err);
        items.push({ key: seq.key, eligible: null, alreadyEnrolled });
      }
    }
    return items;
  })();
  if (!opts.detailFor && !opts.keys) {
    inflight = run;
    run.finally(() => {
      if (inflight === run) inflight = null;
    }).catch(() => {});
  }
  try {
    const items = await run;
    return { ready: items.length > 0 || wanted.length === 0, items };
  } catch (err) {
    console.warn("[lifecycle console] eligibility failed:", err instanceof Error ? err.message : err);
    return { ready: false, items: [] };
  }
}

async function eligibleList(seq: SequenceDefinition, snapshot: TriggerSnapshot, candidates: { subjectId: string; triggeredAt: string; cycleKey: string }[]): Promise<EligibleSubject[]> {
  const top = [...candidates].sort((a, b) => (a.triggeredAt < b.triggeredAt ? 1 : -1)).slice(0, 300);
  const byId = new Map(snapshot.businesses.map((b) => [b.id, b.name]));
  const missing = top.filter((c) => !byId.get(c.subjectId)).map((c) => c.subjectId);
  const names = missing.length ? await resolveSubjects(missing) : new Map<string, SubjectRef>();
  return top.map((c) => ({ id: c.subjectId, name: byId.get(c.subjectId) || names.get(c.subjectId)?.name || "Unnamed", triggeredAt: c.triggeredAt, cycleKey: c.cycleKey }));
}

async function exclusionsFor(seq: SequenceDefinition, snapshot: TriggerSnapshot, alreadyEnrolled: number): Promise<Exclusion[]> {
  const out: Exclusion[] = [];
  out.push({
    key: "enrolled",
    label: "Already entered",
    detail: "Each account enters a sequence once per cycle, so anyone who is on it, finished it or left it isn't offered again.",
    count: alreadyEnrolled,
  });
  if (seq.audience === "partner") {
    out.push({
      key: "inactive_partner",
      label: "Partners not approved",
      detail: "Only approved (active) partners enter.",
      count: snapshot.partners.filter((p) => p.status !== "active" || !p.approved_at).length,
    });
    return out;
  }
  let comped = 0;
  let suppressed = 0;
  for (const b of snapshot.businesses) {
    if (businessFacts(b, snapshot).comped) comped += 1;
    if (b.lifecycle_emails_suppressed) suppressed += 1;
  }
  out.push({ key: "comped", label: "Comped accounts", detail: "Comped (free) accounts never enter any sequence.", count: comped });
  out.push({
    key: "suppressed",
    label: "Lifecycle emails turned off",
    detail:
      seq.trigger === "dormant" || seq.trigger === "access_ended"
        ? "Businesses with lifecycle emails turned off in the console never enter this sequence."
        : "Businesses with lifecycle emails turned off can enter, but every marketing email is skipped. Billing emails still send.",
    count: suppressed,
  });
  let unsub: number | null = null;
  let inactive: number | null = null;
  try {
    const db = await createServiceClient();
    const [u, i] = await Promise.all([
      db.from("email_preferences").select("email", { count: "exact", head: true }).not("unsubscribed_at", "is", null),
      db.from("businesses").select("id", { count: "exact", head: true }).or("status.neq.active,deleted_at.not.is.null"),
    ]);
    unsub = u.error ? null : u.count ?? 0;
    inactive = i.error ? null : i.count ?? 0;
  } catch {
    /* counts are optional */
  }
  out.push({
    key: "unsubscribed",
    label: "Unsubscribed addresses",
    detail:
      seq.trigger === "dormant"
        ? "Expired trials whose owner unsubscribed (or turned tips off) never enter."
        : "They can enter, but marketing emails to an unsubscribed address are skipped. Billing and account emails still send.",
    count: unsub,
  });
  out.push({ key: "inactive", label: "Suspended or deleted businesses", detail: "Never enter, and leave any sequence they are on at their next step.", count: inactive });
  if (seq.trigger === "access_ended") {
    out.push({
      key: "retention",
      label: "Exempt or protected from deletion",
      detail: "Businesses a super admin exempted from the 90-day deletion, or marked protected, never get deletion notices.",
      count: null,
    });
  }
  return out;
}

/** Validates that `subjectId` is eligible for `key` now and returns its cycle key (for single enrolls). */
export async function findEligibleSubject(key: string, subjectId: string): Promise<EligibleSubject | null> {
  const res = await loadEligibility({ keys: [key], detailFor: key });
  const item = res.items.find((i) => i.key === key);
  return item?.list?.find((s) => s.id === subjectId) ?? null;
}

/* ---------------------------------------------------------------- remove one enrollment */

/**
 * Takes one account out of a sequence now: status `exited` (reason "removed_by_admin"), no more
 * steps. Only active enrollments; returns false when it wasn't active (or the row is missing).
 */
export async function exitEnrollment(input: { enrollmentId: string; actor: string }): Promise<{ ok: boolean; error?: string }> {
  try {
    const db = await createServiceClient();
    const nowIso = new Date().toISOString();
    const { data, error } = await db
      .from("lifecycle_enrollments")
      .update({ status: "exited", finished_at: nowIso, exit_reason: "removed_by_admin", next_run_at: null, waiting_since: null })
      .eq("id", input.enrollmentId)
      .eq("status", "active")
      .select("id, sequence_key, subject_id, current_step")
      .maybeSingle();
    if (error) return { ok: false, error: isMissingTable(error) ? "Automations aren't set up in the database yet." : error.message };
    if (!data) return { ok: false, error: "That enrollment isn't active any more." };
    const row = data as { id: string; sequence_key: string; subject_id: string; current_step: string | null };
    const seq = getSequence(row.sequence_key);
    await recordStepEvent({
      enrollmentId: row.id,
      sequenceKey: row.sequence_key,
      stepKey: row.current_step ?? seq?.entry ?? "end",
      subjectId: row.subject_id,
      kind: "exited",
      detail: { reason: "removed_by_admin", actor: input.actor },
    });
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Couldn't remove." };
  }
}

/* ---------------------------------------------------------------- preview picker */

/** Businesses (or partners) for the preview picker: newest first, small and read-only. */
export async function loadPreviewSubjects(audience: "business" | "partner", limit = 300): Promise<{ id: string; name: string; sub: string | null }[]> {
  try {
    const db = await createServiceClient();
    if (audience === "partner") {
      const { data } = await db.from("partners").select("id, name, brand_name, status").order("created_at", { ascending: false }).limit(limit);
      return ((data ?? []) as { id: string; name: string; brand_name: string | null; status: string | null }[]).map((p) => ({ id: p.id, name: p.brand_name || p.name, sub: p.status }));
    }
    const { data } = await db
      .from("businesses")
      .select("id, name, subscription_status, deleted_at")
      .is("deleted_at", null)
      .order("created_at", { ascending: false })
      .limit(limit);
    return ((data ?? []) as { id: string; name: string; subscription_status: string | null }[]).map((b) => ({ id: b.id, name: b.name, sub: b.subscription_status }));
  } catch {
    return [];
  }
}

/* ---------------------------------------------------------------- one day of sends (overview chart drill-down) */

/** One automation email sent on a day, and whether that person clicked it (any time since). */
export type DaySend = {
  id: string;
  previewKey: string | null;
  sequenceKey: string;
  sequenceName: string;
  stepKey: string;
  stepName: string;
  subject: SubjectRef;
  recipient: string | null;
  subjectLine: string | null;
  sentAt: string;
  clickedAt: string | null;
};

/** A click on the day for an email sent on an earlier day (so the day's click count adds up). */
export type DayLateClick = { id: string; sequenceName: string; stepName: string; subject: SubjectRef; clickedAt: string };

/**
 * Every automation email sent on one console-zone day (YYYY-MM-DD), each with its click status,
 * plus clicks made that day on emails sent earlier. Bounded to 1,000 sends.
 */
export async function loadDaySends(day: string): Promise<{ ready: boolean; day: string; sends: DaySend[]; lateClicks: DayLateClick[] }> {
  const empty = (ready: boolean) => ({ ready, day, sends: [] as DaySend[], lateClicks: [] as DayLateClick[] });
  const noon = Date.parse(`${day}T12:00:00Z`);
  if (!Number.isFinite(noon)) return empty(true);
  // Wide UTC bounds, then keep the rows whose console-zone day matches.
  const from = new Date(noon - 1.5 * DAY).toISOString();
  const to = new Date(noon + 1.5 * DAY).toISOString();
  try {
    const db = await createServiceClient();
    const { data: sentData, error: sentErr } = await db
      .from("lifecycle_step_events")
      .select(EVENT_COLUMNS)
      .eq("kind", "sent")
      .gte("created_at", from)
      .lt("created_at", to)
      .order("created_at", { ascending: true })
      .limit(3000);
    if (sentErr) return empty(!isMissingTable(sentErr));
    const sent = ((sentData ?? []) as EventFullRow[]).filter((r) => dayKey(Date.parse(r.created_at)) === day).slice(0, 1000);

    // Clicks for those emails (any time after the day started) and anything clicked on the day.
    const { data: clickData } = await db
      .from("lifecycle_step_events")
      .select(EVENT_COLUMNS)
      .eq("kind", "clicked")
      .gte("created_at", from)
      .order("created_at", { ascending: true })
      .limit(5000);
    const clicks = (clickData ?? []) as EventFullRow[];
    const key = (r: { sequence_key: string; step_key: string; subject_id: string }) => `${r.sequence_key}|${r.step_key}|${r.subject_id}`;
    const firstClick = new Map<string, string>();
    for (const c of clicks) if (!firstClick.has(key(c))) firstClick.set(key(c), c.created_at);

    const sentKeys = new Set(sent.map(key));
    const lateRows: EventFullRow[] = [];
    const seenLate = new Set<string>();
    for (const c of clicks) {
      if (dayKey(Date.parse(c.created_at)) !== day) continue;
      const k = key(c);
      if (sentKeys.has(k) || seenLate.has(k)) continue;
      seenLate.add(k);
      lateRows.push(c);
    }

    const names = await resolveSubjects([...sent.map((r) => r.subject_id), ...lateRows.map((r) => r.subject_id)]);
    const sends: DaySend[] = sent.map((r) => {
      const clickedAt = firstClick.get(key(r)) ?? null;
      return {
        id: String(r.id),
        previewKey: r.resend_email_id ? `automation:${r.id}` : null,
        sequenceKey: r.sequence_key,
        ...stepNameOf(r.sequence_key, r.step_key),
        stepKey: r.step_key,
        subject: refOf(names, r.subject_id),
        recipient: r.recipient,
        subjectLine: r.subject_line,
        sentAt: r.created_at,
        clickedAt: clickedAt && Date.parse(clickedAt) >= Date.parse(r.created_at) ? clickedAt : null,
      };
    });
    const lateClicks: DayLateClick[] = lateRows.map((r) => ({ id: String(r.id), ...stepNameOf(r.sequence_key, r.step_key), subject: refOf(names, r.subject_id), clickedAt: r.created_at }));
    return { ready: true, day, sends, lateClicks };
  } catch (err) {
    console.warn("[lifecycle console] day sends failed:", err instanceof Error ? err.message : err);
    return empty(false);
  }
}

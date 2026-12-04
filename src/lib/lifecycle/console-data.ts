/**
 * Counts for the console's automation pages (/platform/automations): who is on which step now,
 * and what each step did (sent, clicked, branched yes/no, finished) over 30 days and all time.
 *
 * Read-only. Every loader returns zeros (never throws) while migration v150 isn't applied
 * (Postgres 42P01 / PostgREST PGRST205), so the pages render before the tables exist.
 */
import { createServiceClient } from "@/lib/supabase/server";

const DAY = 86_400_000;
/** Safety cap on rows read per table (the production database is small; keep reads bounded). */
const ROW_CAP = 100_000;
const PAGE = 1000;

export type StepStats = {
  /** Active enrollments whose current step is this one (waiting here, or about to send). */
  here: number;
  sent30: number;
  sentAll: number;
  /** Distinct subjects who clicked this step's email. */
  clicked30: number;
  clickedAll: number;
  skipped30: number;
  skippedAll: number;
  failedAll: number;
  /** `branched` events by detail.result ("yes" / "no", or "event" / "timeout" for wait-for steps). */
  outcomes: Record<string, number>;
  outcomes30: Record<string, number>;
  /** completed / exited / goal events recorded at this step, all time. */
  finishedAll: number;
};

export type SequenceStats = {
  key: string;
  /** Active enrollments right now. */
  enrolledNow: number;
  enteredAll: number;
  entered30: number;
  goal: number;
  completed: number;
  exited: number;
  sent30: number;
  sentAll: number;
  clicked30: number;
  clickedAll: number;
  /** goal / entered (all time); null before anyone entered. */
  goalRate: number | null;
  steps: Record<string, StepStats>;
};

export type LifecycleCounts = {
  /** False while the v150 tables are missing. */
  ready: boolean;
  truncated: boolean;
  bySequence: Record<string, SequenceStats>;
};

type PgError = { code?: string; message?: string } | null;

export function isMissingTable(error: PgError): boolean {
  if (!error) return false;
  if (error.code === "42P01" || error.code === "PGRST205") return true;
  return /does not exist|schema cache/i.test(error.message ?? "");
}

export function emptyStepStats(): StepStats {
  return { here: 0, sent30: 0, sentAll: 0, clicked30: 0, clickedAll: 0, skipped30: 0, skippedAll: 0, failedAll: 0, outcomes: {}, outcomes30: {}, finishedAll: 0 };
}

export function emptySequenceStats(key: string): SequenceStats {
  return { key, enrolledNow: 0, enteredAll: 0, entered30: 0, goal: 0, completed: 0, exited: 0, sent30: 0, sentAll: 0, clicked30: 0, clickedAll: 0, goalRate: null, steps: {} };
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

type EnrollmentRow = { sequence_key: string; status: string; current_step: string | null; entered_at: string };
type EventRow = { sequence_key: string; step_key: string; subject_id: string; kind: string; created_at: string };
type BranchRow = { sequence_key: string; step_key: string; detail: Record<string, unknown> | null; created_at: string };

/** Counts for every sequence (or one, with `sequenceKey`). */
export async function loadLifecycleCounts(opts: { sequenceKey?: string; now?: number } = {}): Promise<LifecycleCounts> {
  const now = opts.now ?? Date.now();
  const since30 = now - 30 * DAY;
  const bySequence: Record<string, SequenceStats> = {};
  try {
    const db = await createServiceClient();
    const one = opts.sequenceKey;

    const [enrollments, events, branches] = await Promise.all([
      paged<EnrollmentRow>((a, b) => {
        let q = db.from("lifecycle_enrollments").select("sequence_key, status, current_step, entered_at").order("entered_at", { ascending: true });
        if (one) q = q.eq("sequence_key", one);
        return q.range(a, b);
      }),
      paged<EventRow>((a, b) => {
        let q = db
          .from("lifecycle_step_events")
          .select("sequence_key, step_key, subject_id, kind, created_at")
          .in("kind", ["sent", "clicked", "skipped", "failed", "goal", "completed", "exited"])
          .order("id", { ascending: true });
        if (one) q = q.eq("sequence_key", one);
        return q.range(a, b);
      }),
      paged<BranchRow>((a, b) => {
        let q = db.from("lifecycle_step_events").select("sequence_key, step_key, detail, created_at").eq("kind", "branched").order("id", { ascending: true });
        if (one) q = q.eq("sequence_key", one);
        return q.range(a, b);
      }),
    ]);

    if (enrollments.missing || events.missing) return { ready: false, truncated: false, bySequence };

    const seq = (key: string) => (bySequence[key] ??= emptySequenceStats(key));
    const step = (s: SequenceStats, key: string) => (s.steps[key] ??= emptyStepStats());

    for (const e of enrollments.rows) {
      const s = seq(e.sequence_key);
      s.enteredAll += 1;
      if (Date.parse(e.entered_at) >= since30) s.entered30 += 1;
      if (e.status === "active") {
        s.enrolledNow += 1;
        if (e.current_step) step(s, e.current_step).here += 1;
      } else if (e.status === "goal") s.goal += 1;
      else if (e.status === "completed") s.completed += 1;
      else if (e.status === "exited") s.exited += 1;
    }

    const clickedAll = new Set<string>();
    const clicked30 = new Set<string>();
    for (const ev of events.rows) {
      const s = seq(ev.sequence_key);
      const st = step(s, ev.step_key);
      const recent = Date.parse(ev.created_at) >= since30;
      switch (ev.kind) {
        case "sent":
          st.sentAll += 1;
          s.sentAll += 1;
          if (recent) {
            st.sent30 += 1;
            s.sent30 += 1;
          }
          break;
        case "clicked": {
          const k = `${ev.sequence_key}|${ev.step_key}|${ev.subject_id}`;
          if (!clickedAll.has(k)) {
            clickedAll.add(k);
            st.clickedAll += 1;
            s.clickedAll += 1;
          }
          if (recent && !clicked30.has(k)) {
            clicked30.add(k);
            st.clicked30 += 1;
            s.clicked30 += 1;
          }
          break;
        }
        case "skipped":
          st.skippedAll += 1;
          if (recent) st.skipped30 += 1;
          break;
        case "failed":
          st.failedAll += 1;
          break;
        default:
          st.finishedAll += 1;
      }
    }

    for (const b of branches.rows) {
      const raw = b.detail?.result ?? b.detail?.outcome;
      const result = typeof raw === "boolean" ? (raw ? "yes" : "no") : typeof raw === "string" ? raw.toLowerCase() : null;
      if (!result) continue;
      const st = step(seq(b.sequence_key), b.step_key);
      st.outcomes[result] = (st.outcomes[result] ?? 0) + 1;
      if (Date.parse(b.created_at) >= since30) st.outcomes30[result] = (st.outcomes30[result] ?? 0) + 1;
    }

    for (const s of Object.values(bySequence)) s.goalRate = s.enteredAll ? s.goal / s.enteredAll : null;
    return { ready: true, truncated: enrollments.truncated || events.truncated || branches.truncated, bySequence };
  } catch (err) {
    console.warn("[lifecycle console] counts failed:", err instanceof Error ? err.message : err);
    return { ready: false, truncated: false, bySequence };
  }
}

/* ---------------------------------------------------------------- who is on a step */

export type SubjectRef = { id: string; type: "business" | "partner" | "unknown"; name: string; href: string | null };

/** Names for subject ids (businesses first, then partners). */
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

export type StepSend = {
  /** Sent emails row key for the exact-preview modal: `automation:<event id>`. */
  key: string;
  subject: SubjectRef;
  recipient: string | null;
  subjectLine: string | null;
  sentAt: string;
  hasMessageId: boolean;
};

/** Special step keys for the canvas's non-step nodes. */
export const TRIGGER_NODE = "__trigger";
export const GOAL_NODE = "__goal";
/** Finished at the end of the sequence (the engine clears current_step and logs step "end"). */
export const END_NODE = "__end";

/**
 * Who is on a step now (active enrollments at that step), plus the step's recent sends.
 * `__trigger` lists the latest entries; `__goal` lists enrollments that reached the goal; an exit
 * step lists enrollments that finished there.
 */
export async function loadStepMembers(input: {
  sequenceKey: string;
  stepKey: string;
  finishedHere?: boolean;
  limit?: number;
}): Promise<{ ready: boolean; total: number; members: StepMember[]; sends: StepSend[] }> {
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
      return { ready: !isMissingTable(error), total: 0, members: [], sends: [] };
    }
    type Row = { id: string; subject_id: string; status: string; entered_at: string; waiting_since: string | null; next_run_at: string | null; finished_at: string | null; enrolled_by: string };
    const rows = (data ?? []) as Row[];

    const isStep = input.stepKey !== TRIGGER_NODE && input.stepKey !== GOAL_NODE && input.stepKey !== END_NODE;
    const sendsRes = isStep
      ? await db
          .from("lifecycle_step_events")
          .select("id, subject_id, recipient, subject_line, resend_email_id, created_at")
          .eq("sequence_key", input.sequenceKey)
          .eq("step_key", input.stepKey)
          .eq("kind", "sent")
          .order("created_at", { ascending: false })
          .limit(25)
      : { data: [] as unknown[], error: null };
    type SendRow = { id: number | string; subject_id: string; recipient: string | null; subject_line: string | null; resend_email_id: string | null; created_at: string };
    const sendRows = (sendsRes.error ? [] : sendsRes.data ?? []) as SendRow[];

    const names = await resolveSubjects([...rows.map((r) => r.subject_id), ...sendRows.map((s) => s.subject_id)]);
    const ref = (id: string): SubjectRef => names.get(id) ?? { id, type: "unknown", name: "Deleted account", href: null };
    return {
      ready: true,
      total: count ?? rows.length,
      members: rows.map((r) => ({
        enrollmentId: r.id,
        subject: ref(r.subject_id),
        status: r.status,
        enteredAt: r.entered_at,
        waitingSince: r.waiting_since,
        nextRunAt: r.next_run_at,
        finishedAt: r.finished_at,
        enrolledBy: r.enrolled_by,
      })),
      sends: sendRows.map((s) => ({
        key: `automation:${s.id}`,
        subject: ref(s.subject_id),
        recipient: s.recipient,
        subjectLine: s.subject_line,
        sentAt: s.created_at,
        hasMessageId: Boolean(s.resend_email_id),
      })),
    };
  } catch (err) {
    console.warn("[lifecycle console] members failed:", err instanceof Error ? err.message : err);
    return { ready: false, total: 0, members: [], sends: [] };
  }
}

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

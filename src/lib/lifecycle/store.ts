/**
 * Runtime state for lifecycle automation (migration v150): sequence on/off, copy overrides,
 * the step event log, enrollments and email preferences.
 *
 * Every read tolerates the v150 tables being missing (returns empty). Background writes
 * (events) never throw. Writes a person asked for from the console (status, copy edits) throw
 * LifecycleNotReadyError when the tables are missing, so the console can say so instead of
 * pretending it saved.
 */
import { createServiceClient } from "@/lib/supabase/server";
import { SEQUENCES } from "@/lib/lifecycle/sequences";
import { sequenceWindow } from "@/lib/lifecycle/schedule";
import { loadPriceSchedule } from "@/lib/pricing-schedule-store";
import type {
  EmailContent,
  EnrollmentStatus,
  LifecycleAudience,
  SequenceKey,
  SequenceStatus,
  StepEventKind,
} from "@/lib/lifecycle/types";

type DbError = { code?: string; message?: string } | null | undefined;

/** Postgres 42P01 / PostgREST PGRST205 (and 42703 for a missing v150 column). */
export function isMissingRelation(error: DbError): boolean {
  if (!error) return false;
  if (error.code === "42P01" || error.code === "PGRST205" || error.code === "42703" || error.code === "PGRST204") return true;
  return /does not exist|could not find the table|schema cache/i.test(error.message ?? "");
}

export class LifecycleNotReadyError extends Error {
  constructor() {
    super("Lifecycle automation tables are missing. Apply supabase/migration-v150-email-automation.sql first.");
    this.name = "LifecycleNotReadyError";
  }
}

type Db = Awaited<ReturnType<typeof createServiceClient>>;

export async function lifecycleDb(): Promise<Db> {
  return createServiceClient();
}

// ── Sequence status ───────────────────────────────────────────────────────────

export type SequenceState = {
  status: SequenceStatus;
  activatedAt: string | null;
  updatedAt: string | null;
  updatedBy: string | null;
};

export async function getSequenceStates(): Promise<Record<string, SequenceState>> {
  const res = await loadSequenceStates();
  return res.states;
}

/** Like getSequenceStates, but also says whether the v150 tables exist. */
export async function loadSequenceStates(): Promise<{ ready: boolean; states: Record<string, SequenceState> }> {
  try {
    const db = await lifecycleDb();
    const { data, error } = await db.from("lifecycle_sequences").select("key, status, activated_at, updated_at, updated_by");
    if (error) {
      if (!isMissingRelation(error)) console.warn("[lifecycle] sequence states load failed:", error.message);
      return { ready: !isMissingRelation(error), states: {} };
    }
    const states: Record<string, SequenceState> = {};
    for (const row of data ?? []) {
      states[row.key] = {
        status: row.status === "active" ? "active" : "paused",
        activatedAt: row.activated_at ?? null,
        updatedAt: row.updated_at ?? null,
        updatedBy: row.updated_by ?? null,
      };
    }
    // Dated campaigns (SequenceDefinition.schedule) switch themselves on at their start, unless a
    // super admin has set a status in the console (a row exists).
    const nowMs = Date.now();
    const scheduled = SEQUENCES.filter((seq) => seq.schedule && !states[seq.key]);
    if (scheduled.length) {
      const priceSchedule = await loadPriceSchedule();
      for (const seq of scheduled) {
        const window = sequenceWindow(seq, priceSchedule);
        if (window && nowMs >= window.startsAt) {
          const at = new Date(window.startsAt).toISOString();
          states[seq.key] = { status: "active", activatedAt: at, updatedAt: at, updatedBy: "schedule" };
        }
      }
    }
    return { ready: true, states };
  } catch (err) {
    console.warn("[lifecycle] sequence states load failed:", err instanceof Error ? err.message : err);
    return { ready: false, states: {} };
  }
}

/**
 * Turn a sequence on or off. Switching on stamps activated_at = now (subjects whose trigger
 * happened earlier only enter through "Enroll existing"). Re-saving "active" keeps the stamp.
 */
export async function setSequenceStatus(key: SequenceKey, status: SequenceStatus, actor: string): Promise<void> {
  const db = await lifecycleDb();
  const { data: existing, error: readError } = await db
    .from("lifecycle_sequences")
    .select("status, activated_at")
    .eq("key", key)
    .maybeSingle();
  if (readError) {
    if (isMissingRelation(readError)) throw new LifecycleNotReadyError();
    throw new Error(readError.message);
  }
  const now = new Date().toISOString();
  const activatedAt =
    status === "active"
      ? existing?.status === "active" && existing.activated_at
        ? existing.activated_at
        : now
      : existing?.activated_at ?? null;
  const { error } = await db.from("lifecycle_sequences").upsert(
    { key, status, activated_at: activatedAt, updated_by: actor, updated_at: now },
    { onConflict: "key" }
  );
  if (error) {
    if (isMissingRelation(error)) throw new LifecycleNotReadyError();
    throw new Error(error.message);
  }
}

// ── Copy overrides ───────────────────────────────────────────────────────────

export type StepOverride = { subject?: string | null; preheader?: string | null; body?: string | null; updatedAt: string };

export async function getStepOverrides(): Promise<Record<string, StepOverride>> {
  try {
    const db = await lifecycleDb();
    const { data, error } = await db
      .from("lifecycle_step_overrides")
      .select("sequence_key, step_key, subject, preheader, body, updated_at");
    if (error) {
      if (!isMissingRelation(error)) console.warn("[lifecycle] overrides load failed:", error.message);
      return {};
    }
    const out: Record<string, StepOverride> = {};
    for (const row of data ?? []) {
      out[`${row.sequence_key}:${row.step_key}`] = {
        subject: row.subject,
        preheader: row.preheader,
        body: row.body,
        updatedAt: row.updated_at,
      };
    }
    return out;
  } catch {
    return {};
  }
}

export async function saveStepOverride(input: {
  sequenceKey: string;
  stepKey: string;
  subject?: string | null;
  preheader?: string | null;
  body?: string | null;
  actor: string;
}): Promise<void> {
  const db = await lifecycleDb();
  const clean = (v: string | null | undefined) => (v == null || v.trim() === "" ? null : v);
  const row = {
    sequence_key: input.sequenceKey,
    step_key: input.stepKey,
    subject: clean(input.subject),
    preheader: clean(input.preheader),
    body: clean(input.body),
    updated_by: input.actor,
    updated_at: new Date().toISOString(),
  };
  // All three cleared = back to the code's copy: drop the row.
  const { error } =
    row.subject == null && row.preheader == null && row.body == null
      ? await db.from("lifecycle_step_overrides").delete().eq("sequence_key", input.sequenceKey).eq("step_key", input.stepKey)
      : await db.from("lifecycle_step_overrides").upsert(row, { onConflict: "sequence_key,step_key" });
  if (error) {
    if (isMissingRelation(error)) throw new LifecycleNotReadyError();
    throw new Error(error.message);
  }
}

/** Layer a console copy edit over the code's content. Empty / null override fields are ignored. */
export function applyOverride(
  content: EmailContent,
  o?: { subject?: string | null; preheader?: string | null; body?: string | null }
): EmailContent {
  if (!o) return content;
  const pick = (v: string | null | undefined, fallback: string) => (v != null && v.trim() !== "" ? v : fallback);
  return {
    ...content,
    subject: pick(o.subject, content.subject),
    preheader: pick(o.preheader, content.preheader),
    body: pick(o.body, content.body),
  };
}

// ── Event log ────────────────────────────────────────────────────────────────

export async function recordStepEvent(input: {
  enrollmentId?: string | null;
  sequenceKey: string;
  stepKey: string;
  subjectId: string;
  kind: StepEventKind;
  detail?: Record<string, unknown>;
  resendEmailId?: string | null;
  recipient?: string | null;
  subjectLine?: string | null;
}): Promise<void> {
  try {
    const db = await lifecycleDb();
    const { error } = await db.from("lifecycle_step_events").insert({
      enrollment_id: input.enrollmentId ?? null,
      sequence_key: input.sequenceKey,
      step_key: input.stepKey,
      subject_id: input.subjectId,
      kind: input.kind,
      detail: input.detail ?? {},
      resend_email_id: input.resendEmailId ?? null,
      recipient: input.recipient ?? null,
      subject_line: input.subjectLine ?? null,
    });
    if (error && !isMissingRelation(error)) console.warn("[lifecycle] event save failed:", input.kind, error.message);
  } catch (err) {
    console.warn("[lifecycle] event save failed:", err instanceof Error ? err.message : err);
  }
}

/** The `sent` event for a Resend email id (for webhook attribution). */
export async function findSentEventByResendId(
  resendEmailId: string
): Promise<{ enrollmentId: string | null; sequenceKey: string; stepKey: string; subjectId: string; recipient: string | null } | null> {
  try {
    const db = await lifecycleDb();
    const { data, error } = await db
      .from("lifecycle_step_events")
      .select("enrollment_id, sequence_key, step_key, subject_id, recipient")
      .eq("resend_email_id", resendEmailId)
      .eq("kind", "sent")
      .limit(1)
      .maybeSingle();
    if (error || !data) return null;
    return {
      enrollmentId: data.enrollment_id ?? null,
      sequenceKey: data.sequence_key,
      stepKey: data.step_key,
      subjectId: data.subject_id,
      recipient: data.recipient ?? null,
    };
  } catch {
    return null;
  }
}

/** Has this enrollment already sent this step? (Guards a retry after a crash.) */
export async function stepAlreadySent(enrollmentId: string, stepKey: string): Promise<boolean> {
  try {
    const db = await lifecycleDb();
    const { data } = await db
      .from("lifecycle_step_events")
      .select("id")
      .eq("enrollment_id", enrollmentId)
      .eq("step_key", stepKey)
      .eq("kind", "sent")
      .limit(1);
    return Boolean(data && data.length);
  } catch {
    return false;
  }
}

/** Marketing sends to a subject in the last 7 days (timestamps, newest first). */
export async function recentMarketingSends(subjectId: string, now: Date): Promise<number[]> {
  try {
    const db = await lifecycleDb();
    const since = new Date(now.getTime() - 7 * 86_400_000).toISOString();
    const { data, error } = await db
      .from("lifecycle_step_events")
      .select("created_at, detail")
      .eq("subject_id", subjectId)
      .eq("kind", "sent")
      .gte("created_at", since)
      .order("created_at", { ascending: false })
      .limit(50);
    if (error || !data) return [];
    return data
      .filter((r) => (r.detail as { stream?: string } | null)?.stream !== "billing")
      .map((r) => new Date(r.created_at).getTime())
      .filter((t) => Number.isFinite(t));
  } catch {
    return [];
  }
}

// ── Enrollments ──────────────────────────────────────────────────────────────

export type EnrollmentRow = {
  id: string;
  sequence_key: string;
  subject_type: LifecycleAudience;
  subject_id: string;
  cycle_key: string;
  status: EnrollmentStatus;
  current_step: string | null;
  next_run_at: string | null;
  waiting_since: string | null;
  context: Record<string, unknown>;
  entered_at: string;
};

export const ENROLLMENT_COLUMNS =
  "id, sequence_key, subject_type, subject_id, cycle_key, status, current_step, next_run_at, waiting_since, context, entered_at";

/** Existing enrollments (any status) for these sequences: `${seq}|${subject}|${cycle}`. */
export async function loadEnrollmentKeys(sequenceKeys: string[]): Promise<Set<string> | null> {
  if (!sequenceKeys.length) return new Set();
  try {
    const db = await lifecycleDb();
    const out = new Set<string>();
    const pageSize = 1000;
    for (let from = 0; from < 50_000; from += pageSize) {
      const { data, error } = await db
        .from("lifecycle_enrollments")
        .select("sequence_key, subject_id, cycle_key")
        .in("sequence_key", sequenceKeys)
        .order("id", { ascending: true })
        .range(from, from + pageSize - 1);
      if (error) return isMissingRelation(error) ? null : out;
      for (const r of data ?? []) out.add(`${r.sequence_key}|${r.subject_id}|${r.cycle_key ?? ""}`);
      if (!data || data.length < pageSize) break;
    }
    return out;
  } catch {
    return null;
  }
}

/**
 * Insert an enrollment. The unique (sequence_key, subject_id, cycle_key) constraint makes this
 * safe under overlapping runs: only one insert wins; the loser gets null.
 */
export async function insertEnrollment(input: {
  sequenceKey: string;
  subjectType: LifecycleAudience;
  subjectId: string;
  cycleKey: string;
  entry: string;
  nextRunAt: string;
  manual: boolean;
}): Promise<string | null> {
  try {
    const db = await lifecycleDb();
    const { data, error } = await db
      .from("lifecycle_enrollments")
      .upsert(
        {
          sequence_key: input.sequenceKey,
          subject_type: input.subjectType,
          subject_id: input.subjectId,
          cycle_key: input.cycleKey,
          status: "active",
          current_step: input.entry,
          next_run_at: input.nextRunAt,
          enrolled_by: input.manual ? "manual" : "trigger",
        },
        { onConflict: "sequence_key,subject_id,cycle_key", ignoreDuplicates: true }
      )
      .select("id");
    if (error) {
      if (!isMissingRelation(error)) console.warn("[lifecycle] enroll failed:", error.message);
      return null;
    }
    return data?.[0]?.id ?? null;
  } catch (err) {
    console.warn("[lifecycle] enroll failed:", err instanceof Error ? err.message : err);
    return null;
  }
}

export async function loadDueEnrollments(sequenceKeys: string[], now: Date, limit: number): Promise<EnrollmentRow[]> {
  if (!sequenceKeys.length || limit <= 0) return [];
  try {
    const db = await lifecycleDb();
    const { data, error } = await db
      .from("lifecycle_enrollments")
      .select(ENROLLMENT_COLUMNS)
      .eq("status", "active")
      .in("sequence_key", sequenceKeys)
      .lte("next_run_at", now.toISOString())
      .order("next_run_at", { ascending: true })
      .limit(limit);
    if (error) {
      if (!isMissingRelation(error)) console.warn("[lifecycle] due enrollments load failed:", error.message);
      return [];
    }
    return (data ?? []).map((r) => ({ ...r, cycle_key: r.cycle_key ?? "", context: (r.context ?? {}) as Record<string, unknown> })) as EnrollmentRow[];
  } catch {
    return [];
  }
}

/**
 * Compare-and-set on an enrollment: applies `patch` only if the row is still active, on
 * `expect.step`, with `expect.nextRunAt` unchanged. Returns the row's new next_run_at (as the
 * database stores it) when this caller won, or undefined when another run got there first.
 */
export async function casEnrollment(
  id: string,
  expect: { step: string | null; nextRunAt: string | null },
  patch: {
    current_step?: string | null;
    next_run_at?: string | null;
    waiting_since?: string | null;
    context?: Record<string, unknown>;
    status?: EnrollmentStatus;
    finished_at?: string | null;
    exit_reason?: string | null;
  }
): Promise<{ won: true; nextRunAt: string | null } | { won: false }> {
  try {
    const db = await lifecycleDb();
    let q = db.from("lifecycle_enrollments").update(patch).eq("id", id).eq("status", "active");
    q = expect.step == null ? q.is("current_step", null) : q.eq("current_step", expect.step);
    q = expect.nextRunAt == null ? q.is("next_run_at", null) : q.eq("next_run_at", expect.nextRunAt);
    const { data, error } = await q.select("next_run_at");
    if (error) {
      console.warn("[lifecycle] enrollment update failed:", error.message);
      return { won: false };
    }
    if (!data || data.length === 0) return { won: false };
    return { won: true, nextRunAt: data[0].next_run_at ?? null };
  } catch (err) {
    console.warn("[lifecycle] enrollment update failed:", err instanceof Error ? err.message : err);
    return { won: false };
  }
}

// ── Email preferences ────────────────────────────────────────────────────────

export type EmailPreferenceRow = {
  email: string;
  tips: boolean;
  offers: boolean;
  unsubscribed_at: string | null;
  leave_reason: "price" | "time" | "feature" | "switch" | null;
  nps_score: number | null;
  nps_at: string | null;
};

export async function loadEmailPreferences(emails: string[]): Promise<Map<string, EmailPreferenceRow>> {
  const out = new Map<string, EmailPreferenceRow>();
  const list = [...new Set(emails.map((e) => e.trim().toLowerCase()).filter(Boolean))];
  if (!list.length) return out;
  try {
    const db = await lifecycleDb();
    const { data, error } = await db
      .from("email_preferences")
      .select("email, tips, offers, unsubscribed_at, leave_reason, nps_score, nps_at")
      .in("email", list);
    if (error) return out;
    for (const row of data ?? []) out.set(row.email, row as EmailPreferenceRow);
  } catch {
    // missing table: everyone on defaults
  }
  return out;
}

/** Mark an address unsubscribed from marketing (used on spam complaints). Best-effort. */
export async function markUnsubscribed(email: string, at: Date = new Date()): Promise<void> {
  const addr = email.trim().toLowerCase();
  if (!addr.includes("@")) return;
  try {
    const db = await lifecycleDb();
    const { data: existing } = await db.from("email_preferences").select("email, unsubscribed_at").eq("email", addr).maybeSingle();
    if (existing?.unsubscribed_at) return;
    const { error } = existing
      ? await db.from("email_preferences").update({ unsubscribed_at: at.toISOString(), updated_at: at.toISOString() }).eq("email", addr)
      : await db.from("email_preferences").insert({ email: addr, unsubscribed_at: at.toISOString() });
    if (error && !isMissingRelation(error)) console.warn("[lifecycle] unsubscribe save failed:", error.message);
  } catch {
    // best-effort
  }
}

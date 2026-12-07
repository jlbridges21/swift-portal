/**
 * Lifecycle automation engine. Run by /api/cron/lifecycle every 10 minutes.
 *
 * Each run:
 *   1. records milestones from source data (first delivery, first payment, expiry, ...);
 *   2. enrolls new subjects into ACTIVE sequences whose trigger happened at or after the
 *      sequence's activated_at;
 *   3. advances due enrollments (next_run_at <= now, at most 200), following steps until a wait.
 *      The sequence goal is checked before every step.
 *
 * Safety:
 * - Overlapping runs: enrollment inserts rely on the (sequence, subject, cycle) unique key, and
 *   every step change is a compare-and-set on (current_step, next_run_at). An email step is
 *   claimed by moving the pointer past it BEFORE sending, so two runs can't both send it. A
 *   failed send moves the pointer back for a retry (3 attempts). Resend idempotency keys cover
 *   a crash between claim and send.
 * - Missing v150 tables: nothing happens, nothing throws.
 * - dryRun: reads only. It walks the same steps in memory and reports what it would do.
 * - Outside production without LIFECYCLE_ALLOW_SEND=1 a non-dry run is downgraded to a dry run,
 *   so a local run against the live database can't advance enrollments without sending.
 *
 * Data retention (sequence H, src/lib/retention):
 * - `until: "deletion"` waits anchor on ctx.dates.deletionAt.
 * - Catch-up (every sequence, not only H): when an `until` wait's target has passed, the email it
 *   leads to (through any conditions) is skipped as "past_due_notice" if the target is more than
 *   24 hours past, or as "superseded" if the next `until` wait after that email has passed too.
 *   So a late enrollee (a trial entering B on day 13) gets only the email after the last passed
 *   wait, and only within 24 hours. The final notice (h6_final_notice) is never skipped this way:
 *   the purge requires it.
 * - An `until` wait whose anchor moved later while waiting (trial extended, renewal changed) waits
 *   again on wake instead of continuing on the old schedule.
 * - A sent H email (step key "h…") sets business_data_retention.first_notice_at if empty; the
 *   final notice also sets final_notice_at.
 * - Any email using {{deletionDate}}, {{daysUntilDeletion}}, {{accessEndedDate}} (or the
 *   deletionNotice block) is skipped when that value is empty: reason "retention_exempt" for
 *   exempt, excluded or suppressed businesses, else "missing_variable". deletionDate has a
 *   wording fallback in render.ts, so it only skips for exempt businesses.
 */
import { createServiceClient } from "@/lib/supabase/server";
import { recordMilestone } from "@/lib/lifecycle/milestones";
import { getSequence, getSequences, getStep, validateSequence } from "@/lib/lifecycle/registry";
import {
  applyOverride,
  casEnrollment,
  getStepOverrides,
  insertEnrollment,
  isMissingRelation,
  loadDueEnrollments,
  loadEmailPreferences,
  loadEnrollmentKeys,
  loadSequenceStates,
  recentMarketingSends,
  recordStepEvent,
  stepAlreadySent,
  type EnrollmentRow,
  type SequenceState,
  type StepOverride,
} from "@/lib/lifecycle/store";
import { attachReportStats, buildBusinessContext, buildPartnerContext, type LifecycleContext } from "@/lib/lifecycle/context";
import { evaluateCondition, evaluateGoal } from "@/lib/lifecycle/conditions";
import { buildFooterLinks, buildLinkResolver } from "@/lib/lifecycle/links";
import { emptyVariablesIn, renderLifecycleEmail } from "@/lib/lifecycle/render";
import { lifecycleSendingAllowed, sendLifecycleEmail } from "@/lib/lifecycle/send";
import { FINAL_NOTICE_STEP, RETENTION_SEQUENCE_KEY } from "@/lib/retention/policy";
import { sequenceWindow } from "@/lib/lifecycle/schedule";
import { markRetentionNotice } from "@/lib/retention/store";
import {
  businessFacts,
  findTriggerCandidates,
  firstDeliveryFor,
  loadTriggerSnapshot,
  type TriggerCandidate,
  type TriggerSnapshot,
} from "@/lib/lifecycle/triggers";
import type {
  EmailContent,
  EmailStep,
  LifecycleAudience,
  SequenceDefinition,
  SequenceKey,
  StepEventKind,
  WaitStep,
} from "@/lib/lifecycle/types";
import { founderAlertContext } from "@/lib/lifecycle/founder-alerts";

export { evaluateCondition } from "@/lib/lifecycle/conditions";

const DAY_MS = 86_400_000;
const HOUR_MS = 3_600_000;
const MAX_DUE_PER_RUN = 200;
const MAX_ENROLL_PER_RUN = 500;
const MAX_SENDS_PER_RUN = 120;
const MAX_STEPS_PER_ENROLLMENT = 25;
const RUN_BUDGET_MS = 240_000;
/** Resend's default limit is 2 requests a second. */
const SEND_SPACING_MS = 550;
const WAIT_FOR_RECHECK_MS = 30 * 60_000;
const CAP_RETRY_MS = 20 * HOUR_MS;
const SEND_RETRY_MS = HOUR_MS;
const MAX_SEND_ATTEMPTS = 3;

export type LifecycleRunAction = {
  sequence: string;
  subjectId: string;
  step: string;
  action: "enroll" | "send" | "skip" | "wait" | "branch" | "goal" | "complete" | "exit" | "fail" | "capped";
  detail?: string;
};

export type LifecycleRunResult = {
  enrolled: number;
  advanced: number;
  sent: number;
  skipped: number;
  errors: string[];
  dryRun: boolean;
  /** What happened (or would happen, on a dry run), capped at 500 entries. */
  actions: LifecycleRunAction[];
  notes: string[];
};

// ── Time helpers ─────────────────────────────────────────────────────────────

function tzOffsetMs(utcMs: number, timeZone: string): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(new Date(utcMs));
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? "0");
  const asUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour") % 24, get("minute"), get("second"));
  return asUtc - utcMs;
}

/** 9:30 AM local time on the local calendar day of `utcMs`. */
export function localMorning(utcMs: number, timeZone: string): number {
  const offset = tzOffsetMs(utcMs, timeZone);
  const local = new Date(utcMs + offset);
  const guess = Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate(), 9, 30);
  let target = guess - tzOffsetMs(guess, timeZone);
  // DST edge: recompute with the offset at the target itself.
  target = guess - tzOffsetMs(target, timeZone);
  return target;
}

/** The first 9:30 AM local at or after `utcMs`. */
function nextLocalMorning(utcMs: number, timeZone: string): number {
  const same = localMorning(utcMs, timeZone);
  return same >= utcMs ? same : localMorning(utcMs + DAY_MS, timeZone);
}

/** When a wait step ends, or null when it can't be computed (missing date: skip straight on). */
export function waitTarget(step: WaitStep, ctx: LifecycleContext, nowMs: number): number | null {
  const tz = ctx.timeZone;
  const w = step.wait;
  if ("until" in w) {
    const anchor =
      w.until === "trial_end"
        ? ctx.dates.trialEndsAt
        : w.until === "card_expiry"
          ? ctx.dates.cardExpiry
          : w.until === "deletion"
            ? ctx.dates.deletionAt ?? null
            : w.until === "price_change"
              ? ctx.priceSchedule.effectiveAt
              : ctx.dates.periodEnd;
    if (!anchor) return null;
    const base = new Date(anchor).getTime();
    if (!Number.isFinite(base)) return null;
    const t = base + w.offsetDays * DAY_MS;
    return step.alignToMorning === true ? nextLocalMorning(t, tz) : t;
  }
  const days = w.days ?? 0;
  const hours = w.hours ?? 0;
  const raw = nowMs + days * DAY_MS + hours * HOUR_MS;
  const align = step.alignToMorning ?? days > 0;
  if (!align) return raw;
  return days > 0 ? localMorning(raw, tz) : nextLocalMorning(raw, tz);
}

/** Follows condition steps (evaluated now) from `key` to the first step that isn't a condition. */
function resolveThroughConditions(seq: SequenceDefinition, key: string, ctx: LifecycleContext): string | null {
  let k: string | null = key;
  for (let guard = 0; k && guard < MAX_STEPS_PER_ENROLLMENT; guard++) {
    const s = getStep(seq, k);
    if (!s || s.kind !== "condition") return k;
    k = (evaluateCondition(s.test, ctx) ? s.yes : s.no) || null;
  }
  return k;
}

/** True when the first wait after `email` (through conditions and back-to-back emails) is an `until` wait that has already passed. */
function laterUntilWaitPassed(seq: SequenceDefinition, email: EmailStep, ctx: LifecycleContext, nowMs: number): boolean {
  let k: string | null = email.next ?? null;
  for (let guard = 0; k && guard < MAX_STEPS_PER_ENROLLMENT; guard++) {
    const s = getStep(seq, k);
    if (!s) return false;
    if (s.kind === "condition") k = (evaluateCondition(s.test, ctx) ? s.yes : s.no) || null;
    else if (s.kind === "email") k = s.next ?? null;
    else if (s.kind === "wait") {
      if (!("until" in s.wait)) return false;
      const t = waitTarget(s, ctx, nowMs);
      return t != null && t <= nowMs;
    } else return false;
  }
  return false;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Retention variables an email may not show empty (see the header). */
const RETENTION_VARIABLES = ["deletionDate", "daysUntilDeletion", "accessEndedDate"] as const;

/** Retention variables `content` uses that are empty for this subject. */
export function emptyRetentionVariables(content: EmailContent, vars: Record<string, string>): string[] {
  const text = [content.subject, content.preheader, content.eyebrow, content.headline, content.body, content.ps, content.cta?.label, content.secondary?.label]
    .filter(Boolean)
    .join("\n");
  const used = new Set<string>();
  for (const m of text.matchAll(/\{\{\s*([a-zA-Z][a-zA-Z0-9_]*)\s*\}\}/g)) used.add(m[1]);
  if (content.blocks?.includes("deletionNotice")) {
    used.add("deletionDate");
    used.add("daysUntilDeletion");
  }
  return RETENTION_VARIABLES.filter((v) => used.has(v) && !(vars[v] ?? "").trim());
}

// ── Run state ────────────────────────────────────────────────────────────────

type RunState = {
  now: Date;
  dryRun: boolean;
  started: number;
  result: LifecycleRunResult;
  states: Record<string, SequenceState>;
  overrides: Record<string, StepOverride>;
  contexts: Map<string, LifecycleContext | null>;
  /** Marketing sends made this run, per subject (cap accounting before events are visible). */
  runSends: Map<string, number[]>;
  lastSendAt: number;
};

function log(state: RunState, a: LifecycleRunAction) {
  if (state.result.actions.length < 500) state.result.actions.push(a);
}

async function event(
  state: RunState,
  row: { id: string | null; sequence_key: string; subject_id: string },
  stepKey: string,
  kind: StepEventKind,
  extra?: { detail?: Record<string, unknown>; resendEmailId?: string | null; recipient?: string | null; subjectLine?: string | null }
) {
  if (state.dryRun) return;
  await recordStepEvent({
    enrollmentId: row.id,
    sequenceKey: row.sequence_key,
    stepKey,
    subjectId: row.subject_id,
    kind,
    detail: extra?.detail,
    resendEmailId: extra?.resendEmailId,
    recipient: extra?.recipient,
    subjectLine: extra?.subjectLine,
  });
}

async function contextFor(state: RunState, audience: LifecycleAudience, subjectId: string): Promise<LifecycleContext | null> {
  const key = `${audience}:${subjectId}`;
  if (state.contexts.has(key)) return state.contexts.get(key) ?? null;
  let ctx: LifecycleContext | null = null;
  try {
    ctx = audience === "partner" ? await buildPartnerContext(subjectId, state.now) : await buildBusinessContext(subjectId, state.now);
  } catch (err) {
    state.result.errors.push(`context ${key}: ${err instanceof Error ? err.message : String(err)}`);
  }
  state.contexts.set(key, ctx);
  return ctx;
}

function overBudget(state: RunState): boolean {
  return Date.now() - state.started > RUN_BUDGET_MS;
}

// ── Milestones ───────────────────────────────────────────────────────────────

async function recordMilestonesFromSource(snapshot: TriggerSnapshot, state: RunState): Promise<void> {
  const db = await createServiceClient();
  const { data: existingRows, error } = await db.from("lifecycle_milestones").select("business_id, kind").limit(50000);
  if (error) {
    if (!isMissingRelation(error)) state.result.errors.push(`milestones load: ${error.message}`);
    return;
  }
  const have = new Set((existingRows ?? []).map((r) => `${r.business_id}:${r.kind}`));
  const { data: subjectStateRows } = await db.from("lifecycle_subject_state").select("business_id, last_status, last_interval").limit(50000);
  const lastSeen = new Map((subjectStateRows ?? []).map((r) => [r.business_id as string, r as { last_status: string | null; last_interval: string | null }]));
  const nowMs = state.now.getTime();

  for (const b of snapshot.businesses) {
    if (overBudget(state)) return;
    const f = businessFacts(b, snapshot);
    const missing = (kind: string) => !have.has(`${b.id}:${kind}`);
    const trialEnd = f.trialEnd;
    const firstPaidMs = f.firstPaid ? new Date(f.firstPaid).getTime() : NaN;

    if (missing("trial_started") && b.trial_ends_at && f.trialStartedAt && !f.comped) {
      await recordMilestone({ businessId: b.id, kind: "trial_started", occurredAt: f.trialStartedAt });
    }
    if (missing("first_delivery")) {
      const at = await firstDeliveryFor(snapshot, b.id, db);
      if (at) await recordMilestone({ businessId: b.id, kind: "first_delivery", occurredAt: at });
    }
    if (missing("first_paid") && f.firstPaid) {
      await recordMilestone({ businessId: b.id, kind: "first_paid", occurredAt: f.firstPaid });
    }
    if (Number.isFinite(trialEnd) && !f.comped) {
      const expiredAt = trialEnd + 3 * DAY_MS;
      const paidInTime = Number.isFinite(firstPaidMs) && firstPaidMs <= expiredAt;
      if (missing("trial_expired") && expiredAt <= nowMs && !paidInTime) {
        await recordMilestone({ businessId: b.id, kind: "trial_expired", occurredAt: new Date(expiredAt) });
      }
      if (missing("won_back") && Number.isFinite(firstPaidMs) && firstPaidMs > expiredAt) {
        await recordMilestone({ businessId: b.id, kind: "won_back", occurredAt: f.firstPaid! });
      }
    }
    if (missing("canceled") && f.status === "canceled") {
      await recordMilestone({ businessId: b.id, kind: "canceled", occurredAt: b.subscription_current_period_end ?? state.now });
    }

    // Monthly → annual switch, spotted against the last seen interval.
    const interval = snapshot.journey.get(b.id)?.subscription_interval ?? null;
    const seen = lastSeen.get(b.id);
    if (seen?.last_interval === "monthly" && interval === "annual" && missing("switched_to_annual")) {
      await recordMilestone({ businessId: b.id, kind: "switched_to_annual", occurredAt: state.now, detail: { from: "monthly" } });
    }
    if (!seen || seen.last_interval !== interval || seen.last_status !== (b.subscription_status ?? null)) {
      const { error: upsertError } = await db
        .from("lifecycle_subject_state")
        .upsert(
          { business_id: b.id, last_status: b.subscription_status ?? null, last_interval: interval, updated_at: state.now.toISOString() },
          { onConflict: "business_id" }
        );
      if (upsertError && !isMissingRelation(upsertError)) state.result.errors.push(`subject state ${b.id}: ${upsertError.message}`);
    }
  }
}

// ── Enrollment ───────────────────────────────────────────────────────────────

async function candidatesFor(seq: SequenceDefinition, snapshot: TriggerSnapshot, enrolledKeys: Set<string> | null): Promise<TriggerCandidate[]> {
  const isEnrolled = (subjectId: string, cycle: string) => Boolean(enrolledKeys?.has(`${seq.key}|${subjectId}|${cycle}`));
  const all = await findTriggerCandidates(seq.trigger, snapshot, { alreadyEnrolled: isEnrolled });
  return all.filter((c) => c.subjectType === seq.audience && !isEnrolled(c.subjectId, c.cycleKey));
}

/** Enroll one subject. Returns the new enrollment id, or null if it was already enrolled (or the tables are missing). */
export async function enrollSubject(input: {
  sequenceKey: SequenceKey;
  subjectType: LifecycleAudience;
  subjectId: string;
  cycleKey?: string;
  manual?: boolean;
}): Promise<string | null> {
  const seq = getSequence(input.sequenceKey);
  if (!seq || seq.audience !== input.subjectType) return null;
  const id = await insertEnrollment({
    sequenceKey: seq.key,
    subjectType: input.subjectType,
    subjectId: input.subjectId,
    cycleKey: input.cycleKey ?? "",
    entry: seq.entry,
    nextRunAt: new Date().toISOString(),
    manual: Boolean(input.manual),
  });
  if (id) {
    await recordStepEvent({
      enrollmentId: id,
      sequenceKey: seq.key,
      stepKey: seq.entry,
      subjectId: input.subjectId,
      kind: "entered",
      detail: { manual: Boolean(input.manual) },
    });
  }
  return id;
}

/** Subjects matching the sequence's trigger right now that aren't enrolled (this cycle). */
export async function countEligibleExisting(key: SequenceKey): Promise<number> {
  const seq = getSequence(key);
  // Founder alerts are about new events only: no backfill alert for every past signup.
  if (!seq || seq.founderAlert) return 0;
  const enrolled = await loadEnrollmentKeys([seq.key]);
  if (enrolled == null) return 0;
  const snapshot = await loadTriggerSnapshot(new Date());
  return (await candidatesFor(seq, snapshot, enrolled)).length;
}

/** Enroll everyone countEligibleExisting counts ("Enroll existing" in the console). */
export async function enrollExisting(key: SequenceKey, actor: string): Promise<number> {
  const seq = getSequence(key);
  // Founder alerts are about new events only: no backfill alert for every past signup.
  if (!seq || seq.founderAlert) return 0;
  const enrolled = await loadEnrollmentKeys([seq.key]);
  if (enrolled == null) return 0;
  const snapshot = await loadTriggerSnapshot(new Date());
  const candidates = await candidatesFor(seq, snapshot, enrolled);
  let n = 0;
  for (const c of candidates.slice(0, 2000)) {
    const id = await insertEnrollment({
      sequenceKey: seq.key,
      subjectType: c.subjectType,
      subjectId: c.subjectId,
      cycleKey: c.cycleKey,
      entry: seq.entry,
      nextRunAt: new Date().toISOString(),
      manual: true,
    });
    if (!id) continue;
    n += 1;
    await recordStepEvent({
      enrollmentId: id,
      sequenceKey: seq.key,
      stepKey: seq.entry,
      subjectId: c.subjectId,
      kind: "entered",
      detail: { manual: true, actor, triggeredAt: c.triggeredAt },
    });
  }
  return n;
}

// ── Step processing ──────────────────────────────────────────────────────────

type Cursor = {
  row: EnrollmentRow;
  step: string | null;
  nextRunAt: string | null;
  waitingSince: string | null;
  context: Record<string, unknown>;
};

async function move(
  state: RunState,
  cur: Cursor,
  to: string | null,
  nextRunAtMs: number,
  opts?: { waitingSince?: string | null; context?: Record<string, unknown> }
): Promise<boolean> {
  const nextIso = new Date(nextRunAtMs).toISOString();
  const waitingSince = opts?.waitingSince ?? null;
  const context = opts?.context ?? cur.context;
  if (state.dryRun) {
    cur.step = to;
    cur.nextRunAt = nextIso;
    cur.waitingSince = waitingSince;
    cur.context = context;
    return true;
  }
  const res = await casEnrollment(
    cur.row.id,
    { step: cur.step, nextRunAt: cur.nextRunAt },
    { current_step: to, next_run_at: nextIso, waiting_since: waitingSince, context }
  );
  if (!res.won) return false;
  cur.step = to;
  cur.nextRunAt = res.nextRunAt;
  cur.waitingSince = waitingSince;
  cur.context = context;
  return true;
}

async function finish(state: RunState, cur: Cursor, status: "goal" | "completed" | "exited", reason: string): Promise<boolean> {
  if (state.dryRun) return true;
  const res = await casEnrollment(
    cur.row.id,
    { step: cur.step, nextRunAt: cur.nextRunAt },
    { status, finished_at: state.now.toISOString(), exit_reason: reason, next_run_at: null, waiting_since: null }
  );
  return res.won;
}

type Gate = { ok: true } | { ok: false; reason: string; retryAtMs?: number };

async function marketingGate(state: RunState, step: EmailStep, ctx: LifecycleContext, recipient: string): Promise<Gate> {
  if (ctx.meta?.suppressed) return { ok: false, reason: "suppressed" };
  const pref = (await loadEmailPreferences([recipient])).get(recipient);
  if (pref?.unsubscribed_at) return { ok: false, reason: "unsubscribed" };
  if (step.category === "tips" && pref?.tips === false) return { ok: false, reason: "tips_off" };
  if (step.category === "offers" && pref?.offers === false) return { ok: false, reason: "offers_off" };
  const nowMs = state.now.getTime();
  const sends = [...(await recentMarketingSends(ctx.subjectId, state.now)), ...(state.runSends.get(ctx.subjectId) ?? [])];
  const in20h = sends.filter((t) => nowMs - t < CAP_RETRY_MS);
  const in7d = sends.filter((t) => nowMs - t < 7 * DAY_MS);
  if (in20h.length >= 1 || in7d.length >= 4) return { ok: false, reason: "capped", retryAtMs: nowMs + CAP_RETRY_MS };
  return { ok: true };
}

async function processEmail(state: RunState, seq: SequenceDefinition, cur: Cursor, step: EmailStep, subjectCtx: LifecycleContext): Promise<"continue" | "stop"> {
  // Founder alerts (O1, O2) go to the founder with the signup and billing facts, not to the subject.
  const ctx = seq.founderAlert ? await founderAlertContext(subjectCtx) : subjectCtx;
  const row = cur.row;
  const nowMs = state.now.getTime();
  const marketing = step.stream === "marketing";
  const recipients = marketing ? ctx.recipients.slice(0, 1) : ctx.recipients.slice(0, 3);
  const next = step.next ?? null;

  const skipTo = async (reason: string, extra?: Record<string, unknown>) => {
    log(state, { sequence: seq.key, subjectId: row.subject_id, step: step.key, action: "skip", detail: reason });
    state.result.skipped += 1;
    if (!(await move(state, cur, next, nowMs))) return "stop" as const;
    await event(state, row, step.key, "skipped", { detail: { reason, stream: step.stream, ...(extra ?? {}) } });
    return "continue" as const;
  };

  // A dated campaign never sends after it ends (a capped "last day" email must not arrive late).
  const campaignWindow = sequenceWindow(seq, ctx.priceSchedule);
  if (campaignWindow && nowMs >= campaignWindow.endsAt) return skipTo("schedule_ended");
  if (!recipients.length) return skipTo("no_recipient");

  const override = state.overrides[`${seq.key}:${step.key}`];
  const content = applyOverride(step.content, override);
  const missingVars = emptyVariablesIn(content.subject, ctx.vars as Record<string, string>);
  if (missingVars.length) return skipTo("missing_variable", { variables: missingVars });
  const emptyRetention = emptyRetentionVariables(content, ctx.vars as Record<string, string>);
  if (emptyRetention.length) {
    if (ctx.meta?.retention?.exempt || ctx.meta?.suppressed) return skipTo("retention_exempt", { variables: emptyRetention });
    // deletionDate falls back to wording ("the 90-day deletion date"); the others can't.
    const hard = emptyRetention.filter((v) => v !== "deletionDate");
    if (hard.length) return skipTo("missing_variable", { variables: hard });
  }
  if (marketing && !seq.founderAlert) {
    const gate = await marketingGate(state, step, ctx, recipients[0]);
    if (!gate.ok) {
      if (gate.reason === "capped") {
        log(state, { sequence: seq.key, subjectId: row.subject_id, step: step.key, action: "capped" });
        state.result.skipped += 1;
        const retry = gate.retryAtMs ?? nowMs + CAP_RETRY_MS;
        if (await move(state, cur, step.key, retry)) {
          await event(state, row, step.key, "skipped", { detail: { reason: "capped", retryAt: new Date(retry).toISOString(), stream: step.stream } });
        }
        return "stop";
      }
      return skipTo(gate.reason);
    }
  }

  // Crash recovery: this step already went out for this enrollment.
  if (!state.dryRun && (await stepAlreadySent(row.id, step.key))) {
    log(state, { sequence: seq.key, subjectId: row.subject_id, step: step.key, action: "skip", detail: "already_sent" });
    return (await move(state, cur, next, nowMs)) ? "continue" : "stop";
  }

  if (state.result.sent >= MAX_SENDS_PER_RUN || overBudget(state)) return "stop";

  if (content.blocks?.some((b) => b === "report" || b === "yearReview")) await attachReportStats(ctx, state.now);
  // Card details come from Stripe, read only for an email that shows them (sequence X).
  if (/\{\{\s*card(Last4|Expiry)\s*\}\}/.test(`${content.subject}\n${content.preheader}\n${content.headline ?? ""}\n${content.body}`)) {
    await (await import("@/lib/lifecycle/card-on-file")).attachCardOnFile(ctx);
  }

  const rendered = recipients.map((to) => {
    const link = buildLinkResolver({ ctx, sequenceKey: seq.key, stepKey: step.key, enrollmentId: row.id, recipient: to });
    const footer = buildFooterLinks({ ctx, recipient: to, stepKey: step.key });
    return { to, footer, email: renderLifecycleEmail({ step, content, ctx, link, footer }) };
  });

  if (state.dryRun) {
    for (const r of rendered) {
      log(state, { sequence: seq.key, subjectId: row.subject_id, step: step.key, action: "send", detail: `${r.to}: ${r.email.subject}` });
    }
    state.result.sent += 1;
    if (marketing) state.runSends.set(ctx.subjectId, [...(state.runSends.get(ctx.subjectId) ?? []), nowMs]);
    await move(state, cur, next, nowMs);
    return "continue";
  }

  // Claim: move past the step before sending, so an overlapping run can't send it too.
  const before = { step: cur.step, nextRunAt: cur.nextRunAt };
  if (!(await move(state, cur, next, nowMs))) return "stop";

  let anySent = false;
  let lastError = "";
  for (const r of rendered) {
    const wait = state.lastSendAt + SEND_SPACING_MS - Date.now();
    if (wait > 0) await sleep(wait);
    state.lastSendAt = Date.now();
    const res = await sendLifecycleEmail({
      to: r.to,
      subject: r.email.subject,
      html: r.email.html,
      text: r.email.text,
      stream: step.stream,
      audience: seq.audience,
      sequenceKey: seq.key,
      stepKey: step.key,
      unsubscribeUrl: marketing && !seq.founderAlert ? r.footer.unsubscribePost : null,
      founderAlert: seq.founderAlert,
      idempotencyKey: `lifecycle-${row.id}-${step.key}-${r.to}`,
      subjectId: row.subject_id,
    });
    if (res.sent) {
      anySent = true;
      await event(state, row, step.key, "sent", {
        resendEmailId: res.resendEmailId,
        recipient: r.to,
        subjectLine: r.email.subject,
        detail: { stream: step.stream, category: step.category, code: step.code, template: step.template },
      });
      log(state, { sequence: seq.key, subjectId: row.subject_id, step: step.key, action: "send", detail: `${r.to}: ${r.email.subject}` });
    } else {
      lastError = res.error ?? res.skipped ?? "send_failed";
    }
  }

  if (anySent) {
    state.result.sent += 1;
    if (seq.key === RETENTION_SEQUENCE_KEY && step.key.startsWith("h")) {
      await markRetentionNotice({
        businessId: row.subject_id,
        stepKey: step.key,
        sentAt: state.now,
        accessEndedAt: ctx.meta?.retention?.projected ? null : ctx.meta?.retention?.accessEndedAt ?? null,
        reason: ctx.meta?.retention?.reason ?? null,
      });
    }
    if (marketing) state.runSends.set(ctx.subjectId, [...(state.runSends.get(ctx.subjectId) ?? []), nowMs]);
    return "continue";
  }

  // Nothing went out: record it and put the pointer back for a retry, a few times.
  const attempts = Number((cur.context.attempts as Record<string, number> | undefined)?.[step.key] ?? 0) + 1;
  await event(state, row, step.key, "failed", { detail: { error: lastError, attempt: attempts, stream: step.stream } });
  log(state, { sequence: seq.key, subjectId: row.subject_id, step: step.key, action: "fail", detail: lastError });
  state.result.errors.push(`${seq.key}/${step.key} ${row.subject_id}: ${lastError}`);
  if (attempts < MAX_SEND_ATTEMPTS) {
    const context = { ...cur.context, attempts: { ...((cur.context.attempts as Record<string, number>) ?? {}), [step.key]: attempts } };
    const res = await casEnrollment(row.id, { step: cur.step, nextRunAt: cur.nextRunAt }, { current_step: before.step, next_run_at: new Date(nowMs + SEND_RETRY_MS).toISOString(), waiting_since: null, context });
    if (res.won) return "stop";
  }
  return "continue";
}

async function processEnrollment(state: RunState, seq: SequenceDefinition, row: EnrollmentRow): Promise<void> {
  const cur: Cursor = { row, step: row.current_step, nextRunAt: row.next_run_at, waitingSince: row.waiting_since, context: row.context ?? {} };
  const ctx = await contextFor(state, row.subject_type, row.subject_id);
  if (!ctx) {
    if (await finish(state, cur, "exited", "subject_missing")) {
      await event(state, row, cur.step ?? seq.entry, "exited", { detail: { reason: "subject_missing" } });
      log(state, { sequence: seq.key, subjectId: row.subject_id, step: cur.step ?? "", action: "exit", detail: "subject_missing" });
    }
    return;
  }
  state.result.advanced += 1;
  const nowMs = state.now.getTime();

  for (let i = 0; i < MAX_STEPS_PER_ENROLLMENT; i += 1) {
    if (overBudget(state)) return;
    if (!cur.step) {
      if (await finish(state, cur, "completed", "end_of_sequence")) {
        await event(state, row, "end", "completed");
        log(state, { sequence: seq.key, subjectId: row.subject_id, step: "end", action: "complete" });
      }
      return;
    }
    const step = getStep(seq, cur.step);
    if (!step) {
      if (await finish(state, cur, "exited", `unknown_step:${cur.step}`)) {
        await event(state, row, cur.step, "exited", { detail: { reason: "unknown_step" } });
      }
      return;
    }
    if (seq.goal && evaluateGoal(seq.goal, ctx)) {
      if (await finish(state, cur, "goal", seq.goal)) {
        await event(state, row, step.key, "goal", { detail: { goal: seq.goal } });
        log(state, { sequence: seq.key, subjectId: row.subject_id, step: step.key, action: "goal", detail: seq.goal });
      }
      return;
    }

    switch (step.kind) {
      case "email": {
        const r = await processEmail(state, seq, cur, step, ctx);
        if (r === "stop") return;
        break;
      }
      case "wait": {
        const target = waitTarget(step, ctx, nowMs);
        // An `until` wait is re-checked on wake: if its anchor moved later (a trial extended with
        // A6, a renewal date changed), it waits again instead of sending on the old schedule.
        const woke = cur.waitingSince && !("until" in step.wait && target != null && target > nowMs);
        if (woke || target == null || target <= nowMs) {
          // Woken up, or the moment has passed: the wait is over.
          let to = step.next ?? null;
          // Catch-up (every sequence): when an `until` wait's moment has already passed, the email it
          // leads to is skipped if it's stale (target over 24h ago) or superseded (the next `until`
          // wait after that email has passed too, so a later, more relevant email is due now).
          // A late enrollee gets only the email after the last passed wait, if within 24h.
          // h6_final_notice is never skipped: the purge requires it.
          const passed = "until" in step.wait && target != null && target <= nowMs;
          const followingKey = passed && to ? resolveThroughConditions(seq, to, ctx) : null;
          const following = followingKey ? getStep(seq, followingKey) : undefined;
          if (following?.kind === "email" && following.key !== FINAL_NOTICE_STEP) {
            const stale = target! < nowMs - DAY_MS;
            const reason = stale ? "past_due_notice" : laterUntilWaitPassed(seq, following, ctx, nowMs) ? "superseded" : null;
            if (reason) {
              to = following.next ?? null;
              if (!(await move(state, cur, to, nowMs))) return;
              state.result.skipped += 1;
              log(state, { sequence: seq.key, subjectId: row.subject_id, step: following.key, action: "skip", detail: reason });
              await event(state, row, following.key, "skipped", { detail: { reason, waitTarget: new Date(target!).toISOString(), stream: following.stream } });
              break;
            }
          }
          if (!(await move(state, cur, to, nowMs))) return;
          break;
        }
        if (await move(state, cur, step.key, target, { waitingSince: state.now.toISOString() })) {
          await event(state, row, step.key, "waiting", { detail: { until: new Date(target).toISOString() } });
          log(state, { sequence: seq.key, subjectId: row.subject_id, step: step.key, action: "wait", detail: new Date(target).toISOString() });
        }
        return;
      }
      case "condition": {
        const result = evaluateCondition(step.test, ctx);
        const to = result ? step.yes : step.no;
        if (!(await move(state, cur, to || null, nowMs))) return;
        await event(state, row, step.key, "branched", { detail: { test: step.test, result: result ? "yes" : "no" } });
        log(state, { sequence: seq.key, subjectId: row.subject_id, step: step.key, action: "branch", detail: `${step.test}=${result ? "yes" : "no"}` });
        break;
      }
      case "waitFor": {
        if (evaluateGoal(step.event, ctx)) {
          if (!(await move(state, cur, step.onEvent || null, nowMs))) return;
          await event(state, row, step.key, "branched", { detail: { event: step.event, result: "event" } });
          log(state, { sequence: seq.key, subjectId: row.subject_id, step: step.key, action: "branch", detail: `${step.event}=happened` });
          break;
        }
        const timeouts = (cur.context.waitFor as Record<string, string> | undefined) ?? {};
        let timeoutAt = timeouts[step.key] ? new Date(timeouts[step.key]).getTime() : NaN;
        if (!cur.waitingSince || !Number.isFinite(timeoutAt)) {
          const raw = nowMs + step.timeout.days * DAY_MS;
          timeoutAt = step.timeout.days > 0 ? localMorning(raw, ctx.timeZone) : raw;
          const context = { ...cur.context, waitFor: { ...timeouts, [step.key]: new Date(timeoutAt).toISOString() } };
          if (await move(state, cur, step.key, Math.min(timeoutAt, nowMs + WAIT_FOR_RECHECK_MS), { waitingSince: state.now.toISOString(), context })) {
            await event(state, row, step.key, "waiting", { detail: { event: step.event, timeoutAt: new Date(timeoutAt).toISOString() } });
            log(state, { sequence: seq.key, subjectId: row.subject_id, step: step.key, action: "wait", detail: `${step.event} or ${new Date(timeoutAt).toISOString()}` });
          }
          return;
        }
        if (nowMs >= timeoutAt) {
          if (!(await move(state, cur, step.onTimeout || null, nowMs))) return;
          await event(state, row, step.key, "branched", { detail: { event: step.event, result: "timeout" } });
          log(state, { sequence: seq.key, subjectId: row.subject_id, step: step.key, action: "branch", detail: `${step.event}=timeout` });
          break;
        }
        await move(state, cur, step.key, Math.min(timeoutAt, nowMs + WAIT_FOR_RECHECK_MS), { waitingSince: cur.waitingSince });
        return;
      }
      case "exit": {
        if (await finish(state, cur, "completed", step.label || "exit")) {
          await event(state, row, step.key, "completed", { detail: { moveTo: step.moveTo ?? null } });
          log(state, { sequence: seq.key, subjectId: row.subject_id, step: step.key, action: "exit", detail: step.moveTo ?? undefined });
          if (step.moveTo && state.states[step.moveTo]?.status === "active") {
            const target = getSequence(step.moveTo);
            if (target && target.audience === seq.audience) {
              if (state.dryRun) {
                log(state, { sequence: target.key, subjectId: row.subject_id, step: target.entry, action: "enroll", detail: `from ${seq.key}` });
              } else {
                const id = await enrollSubject({ sequenceKey: target.key, subjectType: seq.audience, subjectId: row.subject_id, cycleKey: row.cycle_key });
                if (id) {
                  state.result.enrolled += 1;
                  log(state, { sequence: target.key, subjectId: row.subject_id, step: target.entry, action: "enroll", detail: `from ${seq.key}` });
                }
              }
            }
          }
        }
        return;
      }
    }
  }
}

// ── Run ──────────────────────────────────────────────────────────────────────

export async function runLifecycleEngine(opts?: {
  now?: Date;
  dryRun?: boolean;
  onlySequence?: SequenceKey;
  limit?: number;
}): Promise<LifecycleRunResult> {
  const now = opts?.now ?? new Date();
  let dryRun = Boolean(opts?.dryRun);
  const notes: string[] = [];
  if (!dryRun && !lifecycleSendingAllowed()) {
    dryRun = true;
    notes.push("Sending is off outside production (set LIFECYCLE_ALLOW_SEND=1 to allow); ran as a dry run.");
  }
  const result: LifecycleRunResult = { enrolled: 0, advanced: 0, sent: 0, skipped: 0, errors: [], dryRun, actions: [], notes };
  const limit = Math.max(1, Math.min(MAX_DUE_PER_RUN, Math.floor(opts?.limit ?? MAX_DUE_PER_RUN)));

  try {
    const { ready, states } = await loadSequenceStates();
    if (!ready) {
      notes.push("Lifecycle tables are missing (migration v150 not applied). Nothing to do.");
      return result;
    }

    const sequences = getSequences().filter((s) => !opts?.onlySequence || s.key === opts.onlySequence);
    const valid: SequenceDefinition[] = [];
    for (const s of sequences) {
      const problems = validateSequence(s);
      if (problems.length) result.errors.push(`${s.key} has an invalid step graph: ${problems.join("; ")}`);
      else valid.push(s);
    }
    const active = valid.filter((s) => states[s.key]?.status === "active");
    const state: RunState = {
      now,
      dryRun,
      started: Date.now(),
      result,
      states,
      overrides: await getStepOverrides(),
      contexts: new Map(),
      runSends: new Map(),
      lastSendAt: 0,
    };

    // 1. Milestones (all businesses, regardless of which sequences are on).
    const snapshot = await loadTriggerSnapshot(now);
    if (!dryRun && !opts?.onlySequence) {
      try {
        await recordMilestonesFromSource(snapshot, state);
      } catch (err) {
        result.errors.push(`milestones: ${err instanceof Error ? err.message : String(err)}`);
      }
    }

    // Broadcasts sent by hand (manualSend) advance their enrollments even while paused.
    const advanceable = valid.filter((s) => states[s.key]?.status === "active" || s.manualSend);
    if (!advanceable.length) {
      notes.push("No active sequences.");
      return result;
    }

    // 2. Enroll (switched-on sequences only).
    const enrolledKeys = await loadEnrollmentKeys(active.map((s) => s.key));
    if (enrolledKeys == null) {
      notes.push("Enrollments table unavailable; skipped enrolling and advancing.");
      return result;
    }
    let enrollBudget = MAX_ENROLL_PER_RUN;
    for (const seq of active) {
      if (enrollBudget <= 0 || overBudget(state)) break;
      const activatedAt = states[seq.key]?.activatedAt ? new Date(states[seq.key].activatedAt!).getTime() : NaN;
      let candidates: TriggerCandidate[] = [];
      try {
        candidates = await candidatesFor(seq, snapshot, enrolledKeys);
      } catch (err) {
        result.errors.push(`trigger ${seq.trigger}: ${err instanceof Error ? err.message : String(err)}`);
        continue;
      }
      for (const c of candidates) {
        if (enrollBudget <= 0) break;
        // Only triggers that happened after the sequence was switched on enter automatically.
        if (!Number.isFinite(activatedAt) || new Date(c.triggeredAt).getTime() < activatedAt) continue;
        enrollBudget -= 1;
        if (dryRun) {
          result.enrolled += 1;
          log(state, { sequence: seq.key, subjectId: c.subjectId, step: seq.entry, action: "enroll", detail: c.cycleKey || undefined });
          continue;
        }
        const id = await insertEnrollment({
          sequenceKey: seq.key,
          subjectType: c.subjectType,
          subjectId: c.subjectId,
          cycleKey: c.cycleKey,
          entry: seq.entry,
          nextRunAt: now.toISOString(),
          manual: false,
        });
        if (!id) continue;
        enrolledKeys.add(`${seq.key}|${c.subjectId}|${c.cycleKey}`);
        result.enrolled += 1;
        log(state, { sequence: seq.key, subjectId: c.subjectId, step: seq.entry, action: "enroll", detail: c.cycleKey || undefined });
        await recordStepEvent({
          enrollmentId: id,
          sequenceKey: seq.key,
          stepKey: seq.entry,
          subjectId: c.subjectId,
          kind: "entered",
          detail: { triggeredAt: c.triggeredAt, cycle: c.cycleKey },
        });
      }
    }

    // 3. Advance due enrollments. (A dry run can't see the enrollments it would have made.)
    const due = await loadDueEnrollments(advanceable.map((s) => s.key), now, limit);
    for (const row of due) {
      if (overBudget(state)) {
        notes.push("Stopped early: time budget reached.");
        break;
      }
      if (result.sent >= MAX_SENDS_PER_RUN) {
        notes.push("Stopped early: send budget reached.");
        break;
      }
      const seq = advanceable.find((s) => s.key === row.sequence_key);
      if (!seq) continue;
      try {
        await processEnrollment(state, seq, row);
      } catch (err) {
        result.errors.push(`${row.sequence_key} ${row.subject_id}: ${err instanceof Error ? err.message : String(err)}`);
      }
    }
  } catch (err) {
    result.errors.push(err instanceof Error ? err.message : String(err));
  }
  return result;
}

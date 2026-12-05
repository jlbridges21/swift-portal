/**
 * The monthly update broadcast (sequence U, monthly_update), sent by hand from /platform/updates.
 *
 * "Send" enrolls every active ShootPortal user (a paying customer, or a trial that hasn't ended;
 * not comped, suspended, deleted or with lifecycle emails turned off) for this month (cycle
 * "YYYY-MM", Central), then runs the engine for that one sequence so the emails go out now. The
 * engine applies the usual rules: marketing unsubscribes and preferences, the send cap (anyone who
 * already got an email in the last 20 hours gets it on a later run), a copy in Sent emails, and a
 * tracked link per button. Each business gets it once a month: a second click only reaches
 * businesses that weren't enrolled yet.
 */
import { createServiceClient } from "@/lib/supabase/server";
import { enrollSubject, runLifecycleEngine } from "@/lib/lifecycle/engine";

export const BROADCAST_SEQUENCE = "monthly_update" as const;
export const BROADCAST_STEP = "u1_update" as const;

/** "2026-12": the month in Central time. */
export function broadcastCycle(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago", year: "numeric", month: "2-digit" }).format(now);
}

type AudienceRow = {
  id: string;
  subscription_status: string | null;
  trial_ends_at: string | null;
  lifecycle_emails_suppressed: boolean | null;
};

/** Active users: paying (active or past due) or on a trial that hasn't ended. */
async function activeBusinessIds(now: Date): Promise<string[]> {
  const db = await createServiceClient();
  const { data, error } = await db
    .from("businesses")
    .select("id, subscription_status, trial_ends_at, lifecycle_emails_suppressed")
    .eq("status", "active")
    .is("deleted_at", null)
    .in("subscription_status", ["active", "past_due", "trialing"])
    .limit(20000);
  if (error) throw new Error(`businesses: ${error.message}`);
  return ((data ?? []) as AudienceRow[])
    .filter((b) => !b.lifecycle_emails_suppressed)
    .filter((b) => b.subscription_status !== "trialing" || (b.trial_ends_at != null && new Date(b.trial_ends_at).getTime() > now.getTime()))
    .map((b) => b.id);
}

async function enrolledThisCycle(cycle: string): Promise<Set<string>> {
  const db = await createServiceClient();
  const { data } = await db
    .from("lifecycle_enrollments")
    .select("subject_id")
    .eq("sequence_key", BROADCAST_SEQUENCE)
    .eq("cycle_key", cycle)
    .limit(20000);
  return new Set(((data ?? []) as { subject_id: string }[]).map((r) => r.subject_id));
}

export type BroadcastStatus = {
  cycle: string;
  /** Active users right now. */
  audience: number;
  /** Already enrolled (sent, or queued) this month. */
  alreadyThisMonth: number;
  /** Would be enrolled by a click now. */
  toSend: number;
  /** Sends logged for this month's enrollments. */
  sentThisMonth: number;
};

export async function loadBroadcastStatus(now: Date = new Date()): Promise<BroadcastStatus> {
  const cycle = broadcastCycle(now);
  const [ids, enrolled] = await Promise.all([activeBusinessIds(now), enrolledThisCycle(cycle)]);
  const db = await createServiceClient();
  const monthStart = new Date(`${cycle}-01T06:00:00Z`).toISOString();
  const { count } = await db
    .from("lifecycle_step_events")
    .select("id", { count: "exact", head: true })
    .eq("sequence_key", BROADCAST_SEQUENCE)
    .eq("kind", "sent")
    .gte("created_at", monthStart);
  return {
    cycle,
    audience: ids.length,
    alreadyThisMonth: ids.filter((id) => enrolled.has(id)).length,
    toSend: ids.filter((id) => !enrolled.has(id)).length,
    sentThisMonth: count ?? 0,
  };
}

export type BroadcastResult = { cycle: string; enrolled: number; sent: number; skipped: number; errors: string[]; notes: string[] };

/** Enroll everyone not yet enrolled this month and send now. */
export async function sendBroadcastNow(now: Date = new Date()): Promise<BroadcastResult> {
  const cycle = broadcastCycle(now);
  const [ids, enrolled] = await Promise.all([activeBusinessIds(now), enrolledThisCycle(cycle)]);
  let count = 0;
  for (const id of ids) {
    if (enrolled.has(id)) continue;
    const enrollmentId = await enrollSubject({ sequenceKey: BROADCAST_SEQUENCE, subjectType: "business", subjectId: id, cycleKey: cycle, manual: true });
    if (enrollmentId) count++;
  }
  const run = await runLifecycleEngine({ onlySequence: BROADCAST_SEQUENCE, limit: 200 });
  return { cycle, enrolled: count, sent: run.sent, skipped: run.skipped, errors: run.errors.slice(0, 10), notes: run.notes };
}

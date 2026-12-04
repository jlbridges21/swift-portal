/**
 * 90-day data retention: who is eligible and when their data is due for deletion.
 *
 * Businesses that stopped paying have their client information, projects and media purged 90 days
 * after access ended (see ./purge.ts). The policy is ON exactly when the `data_retention` lifecycle
 * sequence (H) is Active in the console: then the notices send and due businesses are purged.
 *
 * The clock (access_ended_at):
 * - trial ended unpaid (trialing past trial_ends_at, or trial_expired): trial_ends_at;
 * - subscription canceled at period end, period over: subscription_current_period_end;
 * - canceled immediately (by the owner, or by Stripe on day 15 of failed payments, which is how
 *   "unpaid" ends): the subscription_canceled event date (business_lifecycle_events), else the
 *   period end if it has passed. A payment failure in the 45 days before that makes it "unpaid".
 * - past_due still has access (Stripe retries), so the clock hasn't started yet.
 * When none of those dates is known, the first date the sync saw the lock is stored and reused,
 * so the clock (and the trigger's cycle key) never drifts from day to day.
 *
 * Never eligible: paying, trialing with access, comped (even an expired comp), protected
 * (businesses.is_protected), deleted, suspended, exempt (business_data_retention.exempt), and test
 * accounts (businesses.lifecycle_emails_suppressed). Suppressed, protected, comped and suspended
 * show as "excluded" in the console; exempt shows as "exempt".
 *
 * Deletion date: deletion_due_at = max(access_ended_at + 90 days, first_notice_at + 30 days).
 * Before the first notice is sent the date is provisional (access end + 90 days, or 30 days from
 * now when the notice would go out today). Nobody is purged less than 30 days after their first
 * notice was actually sent, and never before the final notice (h6_final_notice) was sent.
 *
 * Everything here except the loaders at the bottom is pure (scripts/verify-retention-policy.ts).
 */
import { getSubscriptionState, type SubscriptionBusinessFields } from "@/lib/subscription";

export const RETENTION_SEQUENCE_KEY = "data_retention" as const;
export const RETENTION_DAYS = 90;
/** Minimum days between the first notice actually sent and the purge. */
export const NOTICE_MIN_DAYS = 30;
/** Step key of the final notice (H6). Purge requires it to have been sent this cycle. */
export const FINAL_NOTICE_STEP = "h6_final_notice";
/** A payment failure this close before a cancel makes the reason "unpaid". */
export const UNPAID_FAILURE_WINDOW_DAYS = 45;
/** Stripe cancels a past_due subscription on day 15 of failed payments. */
export const DUNNING_CUTOFF_DAYS = 15;

const DAY_MS = 86_400_000;

export type RetentionReason = "trial_expired" | "canceled" | "unpaid";

export type RetentionStatus =
  /** Has access, or nothing to track. */
  | "none"
  | "counting_down"
  | "due"
  | "exempt"
  | "excluded"
  | "purged";

export type RetentionBusiness = SubscriptionBusinessFields & {
  id: string;
  status?: string | null;
  deleted_at?: string | null;
  is_protected?: boolean | null;
  lifecycle_emails_suppressed?: boolean | null;
};

/** Source facts the policy needs beyond the business row. */
export type RetentionFacts = {
  /** Latest subscription_canceled event (business_lifecycle_events). */
  cancelAt?: string | null;
  /** Latest failed subscription payment (billing_conversion_events / business_lifecycle_events). */
  lastFailedAt?: string | null;
};

/** A business_data_retention row (columns as stored). */
export type RetentionRow = {
  business_id: string;
  reason: RetentionReason | null;
  access_ended_at: string | null;
  deletion_due_at: string | null;
  first_notice_at: string | null;
  final_notice_at: string | null;
  exempt: boolean;
  exempt_note: string | null;
  purged_at: string | null;
  purge_summary: Record<string, unknown> | null;
  updated_at: string | null;
};

export type AccessEnd = {
  reason: RetentionReason;
  accessEndedAt: string;
  /** False when the date is a fallback (first seen); callers keep a stored date instead. */
  exact: boolean;
};

export type RetentionAssessment = {
  businessId: string;
  status: RetentionStatus;
  /** Why "excluded" (protected, comped, suspended, test account, deleted). */
  excludedBecause: string | null;
  reason: RetentionReason | null;
  accessEndedAt: string | null;
  /** The deletion date (provisional until the first notice is sent). */
  deletionDueAt: string | null;
  /** Whole days until deletionDueAt (0 when due); null without a date. */
  daysLeft: number | null;
  /** True when the business has no access right now. */
  locked: boolean;
};

// ── Small date helpers ───────────────────────────────────────────────────────

function ms(iso: string | null | undefined): number {
  if (!iso) return NaN;
  return new Date(iso).getTime();
}

function iso(t: number): string {
  return new Date(t).toISOString();
}

/** UTC date key "2026-12-04" (the access_ended trigger's cycle key). */
export function retentionCycleKey(accessEndedAt: string | null | undefined): string {
  const t = ms(accessEndedAt);
  return Number.isFinite(t) ? new Date(t).toISOString().slice(0, 10) : "";
}

function sameCycle(a: string | null | undefined, b: string | null | undefined): boolean {
  const ka = retentionCycleKey(a);
  return Boolean(ka) && ka === retentionCycleKey(b);
}

// ── Pure rules ───────────────────────────────────────────────────────────────

/** Does the business have no access right now (paywalled)? */
export function isLocked(b: SubscriptionBusinessFields, now: Date): boolean {
  const sub = getSubscriptionState(b, now);
  return sub.isExpired && sub.requiresPayment;
}

/**
 * When and why access ended, or null while the business still has access.
 * `stored` is the existing retention row: its date is reused when the source dates are unknown.
 */
export function resolveAccessEnd(
  b: RetentionBusiness,
  facts: RetentionFacts,
  stored: Pick<RetentionRow, "access_ended_at" | "reason"> | null,
  now: Date
): AccessEnd | null {
  if (!isLocked(b, now)) return null;
  const nowMs = now.getTime();
  const status = b.subscription_status ?? "";
  const fallback = (reason: RetentionReason): AccessEnd => {
    const storedMs = ms(stored?.access_ended_at);
    if (Number.isFinite(storedMs) && storedMs <= nowMs) return { reason: stored?.reason ?? reason, accessEndedAt: iso(storedMs), exact: false };
    return { reason, accessEndedAt: iso(nowMs), exact: false };
  };

  if (status === "comped") {
    // An expired comp. Comped businesses are excluded anyway; the date is for the console.
    const t = ms(b.comped_until);
    return Number.isFinite(t) && t <= nowMs ? { reason: "canceled", accessEndedAt: iso(t), exact: true } : fallback("canceled");
  }

  if (status === "canceled") {
    const periodEnd = ms(b.subscription_current_period_end);
    const cancelAt = ms(facts.cancelAt);
    let at: number;
    let exact = true;
    if (b.subscription_cancel_at_period_end && Number.isFinite(periodEnd) && periodEnd <= nowMs) {
      at = periodEnd;
    } else if (Number.isFinite(cancelAt) && cancelAt <= nowMs) {
      at = cancelAt;
    } else if (Number.isFinite(periodEnd) && periodEnd <= nowMs) {
      at = periodEnd;
    } else {
      const fb = fallback("canceled");
      at = ms(fb.accessEndedAt);
      exact = false;
    }
    const failed = ms(facts.lastFailedAt);
    const unpaid =
      !b.subscription_cancel_at_period_end &&
      Number.isFinite(failed) &&
      failed <= at + DAY_MS &&
      failed >= at - UNPAID_FAILURE_WINDOW_DAYS * DAY_MS;
    return { reason: unpaid ? "unpaid" : "canceled", accessEndedAt: iso(at), exact };
  }

  // trialing past its end, trial_expired, or an unknown status (fails closed to the paywall).
  const trialEnd = ms(b.trial_ends_at);
  if (Number.isFinite(trialEnd) && trialEnd <= nowMs) return { reason: "trial_expired", accessEndedAt: iso(trialEnd), exact: true };
  return fallback("trial_expired");
}

/**
 * When access WILL end if nothing changes (for copy sent before the lock, e.g. B7 or dunning):
 * a running trial's end, a pending cancel's period end, or a past_due account's cutoff. Null for
 * a paying account that isn't canceling, or a comp.
 */
export function projectedAccessEnd(b: RetentionBusiness, facts: RetentionFacts, now: Date): string | null {
  const sub = getSubscriptionState(b, now);
  if (sub.isComped) return null;
  const status = b.subscription_status ?? "";
  const nowMs = now.getTime();
  if (status === "trialing" && !sub.isExpired) return b.trial_ends_at ?? null;
  if (status === "past_due") {
    const failed = ms(facts.lastFailedAt);
    return iso((Number.isFinite(failed) ? failed : nowMs) + DUNNING_CUTOFF_DAYS * DAY_MS);
  }
  if ((status === "active" || status === "canceled") && b.subscription_cancel_at_period_end) {
    return b.subscription_current_period_end ?? null;
  }
  return null;
}

/**
 * deletion_due_at = max(access_ended_at + 90 days, first_notice_at + 30 days). With no notice sent
 * yet, `assumeNoticeAt` (e.g. now, when a notice would go out today) stands in for it.
 */
export function computeDeletionDueAt(accessEndedAt: string | null, firstNoticeAt: string | null, assumeNoticeAt?: string | null): string | null {
  const access = ms(accessEndedAt);
  if (!Number.isFinite(access)) return null;
  let due = access + RETENTION_DAYS * DAY_MS;
  const notice = ms(firstNoticeAt ?? assumeNoticeAt ?? null);
  if (Number.isFinite(notice)) due = Math.max(due, notice + NOTICE_MIN_DAYS * DAY_MS);
  return iso(due);
}

/** Whole days until `dueAt`, rounded up, never negative. */
export function daysUntil(dueAt: string | null, now: Date): number | null {
  const t = ms(dueAt);
  if (!Number.isFinite(t)) return null;
  return Math.max(0, Math.ceil((t - now.getTime()) / DAY_MS));
}

/** Why a locked business is never purged (null = not excluded). Exempt is separate. */
export function exclusionReason(b: RetentionBusiness): string | null {
  if (b.deleted_at) return "Deleted";
  if (b.is_protected) return "Protected account";
  if (b.subscription_status === "comped") return "Comped";
  if (b.lifecycle_emails_suppressed) return "Test account (emails suppressed)";
  if (b.status && b.status !== "active") return b.status === "suspended" ? "Suspended" : `Status: ${b.status}`;
  return null;
}

/** Where a business stands today. `row` is its retention row (null when none yet). */
export function assessRetention(b: RetentionBusiness, facts: RetentionFacts, row: RetentionRow | null, now: Date): RetentionAssessment {
  const base = { businessId: b.id, excludedBecause: null, reason: null, accessEndedAt: null, deletionDueAt: null, daysLeft: null, locked: false };
  const end = resolveAccessEnd(b, facts, row, now);
  if (!end) return { ...base, status: "none" };
  const currentRow = row && (!row.access_ended_at || sameCycle(row.access_ended_at, end.accessEndedAt)) ? row : null;
  const accessEndedAt = end.accessEndedAt;
  const firstNotice = currentRow?.first_notice_at ?? null;
  const deletionDueAt = currentRow?.purged_at ?? computeDeletionDueAt(accessEndedAt, firstNotice);
  const shared = { ...base, locked: true, reason: end.reason, accessEndedAt, deletionDueAt, daysLeft: daysUntil(deletionDueAt, now) };

  if (currentRow?.purged_at) return { ...shared, status: "purged", daysLeft: null };
  const excluded = exclusionReason(b);
  if (excluded) return { ...shared, status: "excluded", excludedBecause: excluded };
  if (row?.exempt) return { ...shared, status: "exempt" };
  const dueMs = ms(deletionDueAt);
  return { ...shared, status: Number.isFinite(dueMs) && dueMs <= now.getTime() ? "due" : "counting_down" };
}

/**
 * What stops an automatic purge right now (empty = purge it). Also the gate for a console
 * "Purge now" without the override.
 */
export function purgeBlockers(a: RetentionAssessment, row: RetentionRow | null, policyOn: boolean, now: Date): string[] {
  const out: string[] = [];
  if (!policyOn) out.push("The retention policy is off (sequence H is paused).");
  if (a.status !== "due") {
    out.push(
      a.status === "counting_down"
        ? "Not due yet."
        : a.status === "none"
          ? "The business has access."
          : a.status === "purged"
            ? "Already purged."
            : a.status === "exempt"
              ? "Exempt from deletion."
              : `Excluded: ${a.excludedBecause ?? "not eligible"}.`
    );
  }
  const access = ms(a.accessEndedAt);
  const first = ms(row?.first_notice_at);
  const final = ms(row?.final_notice_at);
  if (!Number.isFinite(first) || (Number.isFinite(access) && first < access)) out.push("No deletion notice has been sent this cycle.");
  else if (first + NOTICE_MIN_DAYS * DAY_MS > now.getTime()) out.push("Less than 30 days since the first notice.");
  if (!Number.isFinite(final) || (Number.isFinite(access) && final < access)) out.push("The final notice (H6) hasn't been sent.");
  return out;
}

/**
 * Hard rules for ANY purge, override included: the business exists, isn't deleted, protected or
 * exempt, and has no access right now. Returns the reason it's refused, or null.
 */
export function hardPurgeRefusal(b: RetentionBusiness | null, row: RetentionRow | null, now: Date): string | null {
  if (!b) return "Business not found.";
  if (b.deleted_at) return "The business is deleted.";
  if (b.is_protected) return "Protected businesses are never purged.";
  if (row?.exempt) return "The business is exempt. Remove the exemption first.";
  if (!isLocked(b, now)) return "The business has access (paying, trialing or comped). Never purged.";
  return null;
}

type RowPatch = Partial<Omit<RetentionRow, "business_id">>;

/**
 * The change to write to business_data_retention after assessing a business (null = no change).
 * - Regained access: clear the clock, notices and purged state (a new access end starts over).
 * - A new access end (different date than stored): new cycle, notices reset.
 * - Otherwise keep reason / access_ended_at / deletion_due_at in step.
 * Exempt, exempt_note and purge_summary are never touched here.
 */
export function nextRetentionRow(row: RetentionRow | null, a: RetentionAssessment): RowPatch | null {
  if (a.status === "none") {
    if (!row) return null;
    const clear = { reason: null, access_ended_at: null, deletion_due_at: null, first_notice_at: null, final_notice_at: null, purged_at: null };
    const changed = (Object.keys(clear) as (keyof typeof clear)[]).some((k) => row[k] != null);
    return changed ? clear : null;
  }
  if (!a.accessEndedAt) return null;
  if (row && !row.access_ended_at) {
    // Row made by an exemption or by the engine's first notice before the sync ran: fill the
    // clock in, keeping any notice already sent.
    return {
      reason: a.reason,
      access_ended_at: a.accessEndedAt,
      deletion_due_at: row.purged_at ?? computeDeletionDueAt(a.accessEndedAt, row.first_notice_at),
    };
  }
  const newCycle = !row || !sameCycle(row.access_ended_at, a.accessEndedAt);
  if (newCycle) {
    return {
      reason: a.reason,
      access_ended_at: a.accessEndedAt,
      deletion_due_at: computeDeletionDueAt(a.accessEndedAt, null),
      first_notice_at: null,
      final_notice_at: null,
      purged_at: null,
    };
  }
  if (row.purged_at) return null;
  const due = computeDeletionDueAt(a.accessEndedAt, row.first_notice_at);
  const patch: RowPatch = {};
  if (row.reason !== a.reason) patch.reason = a.reason;
  if (ms(row.deletion_due_at) !== ms(due)) patch.deletion_due_at = due;
  return Object.keys(patch).length ? patch : null;
}

// ── Loaders (server only; the DB client is imported lazily so the pure rules stay testable) ──

export const RETENTION_BUSINESS_COLUMNS =
  "id, name, slug, status, deleted_at, is_protected, lifecycle_emails_suppressed, subscription_status, trial_ends_at, comped_until, comped_reason, subscription_current_period_end, subscription_cancel_at_period_end, created_at";

export type RetentionBusinessRow = RetentionBusiness & { name: string | null; slug: string | null; created_at: string | null };

type DbError = { code?: string; message?: string } | null | undefined;

export function isMissingRetentionTable(error: DbError): boolean {
  if (!error) return false;
  if (error.code === "42P01" || error.code === "PGRST205" || error.code === "42703" || error.code === "PGRST204") return true;
  return /does not exist|could not find the table|schema cache/i.test(error.message ?? "");
}

async function db() {
  const { createServiceClient } = await import("@/lib/supabase/server");
  return createServiceClient();
}

/** Is the policy on? True exactly when sequence H is registered and Active. */
export async function isRetentionPolicyOn(): Promise<boolean> {
  try {
    const [{ getSequence }, { loadSequenceStates }] = await Promise.all([import("@/lib/lifecycle/registry"), import("@/lib/lifecycle/store")]);
    if (!getSequence(RETENTION_SEQUENCE_KEY)) return false;
    const { ready, states } = await loadSequenceStates();
    return ready && states[RETENTION_SEQUENCE_KEY]?.status === "active";
  } catch {
    return false;
  }
}

function normalizeRow(r: Record<string, unknown>): RetentionRow {
  return {
    business_id: String(r.business_id),
    reason: (r.reason as RetentionReason | null) ?? null,
    access_ended_at: (r.access_ended_at as string | null) ?? null,
    deletion_due_at: (r.deletion_due_at as string | null) ?? null,
    first_notice_at: (r.first_notice_at as string | null) ?? null,
    final_notice_at: (r.final_notice_at as string | null) ?? null,
    exempt: r.exempt === true,
    exempt_note: (r.exempt_note as string | null) ?? null,
    purged_at: (r.purged_at as string | null) ?? null,
    purge_summary: (r.purge_summary as Record<string, unknown> | null) ?? null,
    updated_at: (r.updated_at as string | null) ?? null,
  };
}

/** Retention rows by business. `ready` is false while migration v150 is missing (then empty). */
export async function loadRetentionRows(businessIds?: string[]): Promise<{ ready: boolean; rows: Map<string, RetentionRow> }> {
  const rows = new Map<string, RetentionRow>();
  try {
    const client = await db();
    let q = client.from("business_data_retention").select("*").limit(20000);
    if (businessIds) {
      if (!businessIds.length) return { ready: true, rows };
      q = q.in("business_id", businessIds.slice(0, 1000));
    }
    const { data, error } = await q;
    if (error) return { ready: !isMissingRetentionTable(error), rows };
    for (const r of (data ?? []) as Record<string, unknown>[]) rows.set(String(r.business_id), normalizeRow(r));
    return { ready: true, rows };
  } catch {
    return { ready: false, rows };
  }
}

/** Latest cancel and payment-failure dates per business (business_lifecycle_events + billing_conversion_events). */
export async function loadRetentionFacts(businessIds?: string[]): Promise<Map<string, RetentionFacts>> {
  const out = new Map<string, RetentionFacts>();
  const bump = (id: string, key: keyof RetentionFacts, at: string | null) => {
    if (!id || !at) return;
    const cur = out.get(id) ?? {};
    if (!cur[key] || ms(at) > ms(cur[key])) cur[key] = at;
    out.set(id, cur);
  };
  try {
    const client = await db();
    const ids = businessIds?.slice(0, 1000);
    if (ids && !ids.length) return out;
    let lifecycle = client
      .from("business_lifecycle_events")
      .select("business_id, event_type, occurred_at")
      .in("event_type", ["subscription_canceled", "payment_failed"])
      .order("occurred_at", { ascending: false })
      .limit(20000);
    let failed = client
      .from("billing_conversion_events")
      .select("business_id, occurred_at")
      .eq("event_type", "subscription_payment_failed")
      .order("occurred_at", { ascending: false })
      .limit(20000);
    if (ids) {
      lifecycle = lifecycle.in("business_id", ids);
      failed = failed.in("business_id", ids);
    }
    const [a, b] = await Promise.all([lifecycle, failed]);
    for (const e of (a.error ? [] : a.data ?? []) as { business_id: string; event_type: string; occurred_at: string }[]) {
      bump(e.business_id, e.event_type === "subscription_canceled" ? "cancelAt" : "lastFailedAt", e.occurred_at);
    }
    for (const e of (b.error ? [] : b.data ?? []) as { business_id: string; occurred_at: string }[]) bump(e.business_id, "lastFailedAt", e.occurred_at);
  } catch {
    // Without facts, canceled businesses fall back to the period end / first-seen date.
  }
  return out;
}

/** Non-deleted businesses with the retention columns (or one business). */
export async function loadRetentionBusinesses(businessId?: string): Promise<RetentionBusinessRow[]> {
  try {
    const client = await db();
    let q = client.from("businesses").select(RETENTION_BUSINESS_COLUMNS).is("deleted_at", null).limit(5000);
    if (businessId) q = q.eq("id", businessId);
    const { data, error } = await q;
    if (error || !Array.isArray(data)) return [];
    return data as unknown as RetentionBusinessRow[];
  } catch {
    return [];
  }
}

/** One business's retention picture (context, billing banner, business detail). */
export async function loadRetentionForBusiness(
  businessId: string,
  now: Date = new Date()
): Promise<{ ready: boolean; business: RetentionBusinessRow | null; row: RetentionRow | null; facts: RetentionFacts; assessment: RetentionAssessment | null }> {
  const [businesses, rows, facts] = await Promise.all([
    loadRetentionBusinesses(businessId),
    loadRetentionRows([businessId]),
    loadRetentionFacts([businessId]),
  ]);
  const business = businesses[0] ?? null;
  const row = rows.rows.get(businessId) ?? null;
  const f = facts.get(businessId) ?? {};
  return { ready: rows.ready, business, row, facts: f, assessment: business ? assessRetention(business, f, row, now) : null };
}

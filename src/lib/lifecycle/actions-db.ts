/**
 * Small database helpers for the lifecycle one-click actions, click redirect and email
 * preferences (src/app/api/lifecycle/**, src/app/email-preferences/**).
 *
 * Every helper tolerates a database without migration v150: reads return defaults, writes report
 * "unavailable" and nothing throws. Step events are written here directly (best-effort) rather
 * than through the engine's store.ts, so the action routes don't depend on the engine module.
 */
import { createServiceClient } from "@/lib/supabase/server";
import type { MilestoneKind } from "@/lib/lifecycle/types";

type DbError = { code?: string; message?: string } | null | undefined;

export function isLifecycleSchemaMissing(error: DbError): boolean {
  const code = error?.code ?? "";
  return code === "42P01" || code === "PGRST205" || code === "42703" || code === "PGRST204";
}

function warn(where: string, error: unknown) {
  const message = error && typeof error === "object" && "message" in error ? (error as { message: string }).message : error;
  console.warn(`[lifecycle-actions] ${where}`, message);
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isUuid(value: string | null | undefined): value is string {
  return typeof value === "string" && UUID_RE.test(value);
}

// ---------------------------------------------------------------------------
// Step events (best-effort)
// ---------------------------------------------------------------------------

/**
 * Records a `clicked` step event. The token carries the enrollment id (n) and step key (k); the
 * sequence key comes from the enrollment row. Without an enrollment there is nothing to attribute
 * the click to, so it is skipped. Never throws.
 */
export async function recordClickedEvent(input: {
  enrollmentId?: string | null;
  stepKey?: string | null;
  subjectId: string;
  recipient?: string | null;
  detail?: Record<string, unknown>;
}): Promise<void> {
  if (!isUuid(input.enrollmentId) || !isUuid(input.subjectId)) return;
  try {
    const db = await createServiceClient();
    const { data: enrollment, error } = await db
      .from("lifecycle_enrollments")
      .select("sequence_key, current_step, subject_id")
      .eq("id", input.enrollmentId)
      .maybeSingle();
    if (error) {
      if (!isLifecycleSchemaMissing(error)) warn("enrollment lookup failed", error);
      return;
    }
    const row = enrollment as { sequence_key?: string; current_step?: string | null; subject_id?: string } | null;
    if (!row?.sequence_key || row.subject_id !== input.subjectId) return;
    const { error: insErr } = await db.from("lifecycle_step_events").insert({
      enrollment_id: input.enrollmentId,
      sequence_key: row.sequence_key,
      step_key: (input.stepKey || row.current_step || "unknown").slice(0, 120),
      subject_id: input.subjectId,
      kind: "clicked",
      detail: input.detail ?? {},
      recipient: input.recipient ?? null,
    });
    if (insErr && !isLifecycleSchemaMissing(insErr)) warn("click event failed", insErr);
  } catch (err) {
    warn("click event failed", err);
  }
}

// ---------------------------------------------------------------------------
// Email preferences
// ---------------------------------------------------------------------------

export type EmailPreferences = {
  email: string;
  tips: boolean;
  offers: boolean;
  unsubscribedAt: string | null;
  leaveReason: string | null;
  npsScore: number | null;
  /** false when v150 isn't applied (the form can't save yet). */
  available: boolean;
};

export async function loadEmailPreferences(email: string): Promise<EmailPreferences> {
  const normalized = email.trim().toLowerCase();
  const defaults: EmailPreferences = {
    email: normalized,
    tips: true,
    offers: true,
    unsubscribedAt: null,
    leaveReason: null,
    npsScore: null,
    available: true,
  };
  try {
    const db = await createServiceClient();
    const { data, error } = await db
      .from("email_preferences")
      .select("tips, offers, unsubscribed_at, leave_reason, nps_score")
      .eq("email", normalized)
      .maybeSingle();
    if (error) {
      if (!isLifecycleSchemaMissing(error)) warn("preferences read failed", error);
      return { ...defaults, available: !isLifecycleSchemaMissing(error) };
    }
    if (!data) return defaults;
    const row = data as {
      tips: boolean;
      offers: boolean;
      unsubscribed_at: string | null;
      leave_reason: string | null;
      nps_score: number | null;
    };
    return {
      email: normalized,
      tips: row.tips !== false,
      offers: row.offers !== false,
      unsubscribedAt: row.unsubscribed_at,
      leaveReason: row.leave_reason,
      npsScore: row.nps_score,
      available: true,
    };
  } catch (err) {
    warn("preferences read failed", err);
    return defaults;
  }
}

export type PreferencesPatch = {
  tips?: boolean;
  offers?: boolean;
  /** true = unsubscribe from all marketing now; false = clear the unsubscribe. */
  unsubscribed?: boolean;
  leaveReason?: "price" | "time" | "feature" | "switch";
  npsScore?: number;
};

export type SaveResult = { ok: true } | { ok: false; reason: "unavailable" | "error" };

/** Upsert the row for this address, changing only the given fields. Idempotent. */
export async function saveEmailPreferences(email: string, patch: PreferencesPatch): Promise<SaveResult> {
  const normalized = email.trim().toLowerCase();
  if (!normalized || !normalized.includes("@")) return { ok: false, reason: "error" };
  const now = new Date().toISOString();
  const row: Record<string, unknown> = { email: normalized, updated_at: now };
  if (patch.tips !== undefined) row.tips = patch.tips;
  if (patch.offers !== undefined) row.offers = patch.offers;
  if (patch.leaveReason !== undefined) row.leave_reason = patch.leaveReason;
  if (patch.npsScore !== undefined) {
    row.nps_score = patch.npsScore;
    row.nps_at = now;
  }
  try {
    const db = await createServiceClient();
    if (patch.unsubscribed === true) {
      // Keep the first unsubscribe time when it's already set.
      const { data: existing, error: readErr } = await db
        .from("email_preferences")
        .select("unsubscribed_at")
        .eq("email", normalized)
        .maybeSingle();
      if (readErr) {
        if (isLifecycleSchemaMissing(readErr)) return { ok: false, reason: "unavailable" };
        warn("preferences read failed", readErr);
      }
      row.unsubscribed_at = (existing as { unsubscribed_at?: string | null } | null)?.unsubscribed_at ?? now;
    } else if (patch.unsubscribed === false) {
      row.unsubscribed_at = null;
    }
    const { error } = await db.from("email_preferences").upsert(row, { onConflict: "email" });
    if (error) {
      if (isLifecycleSchemaMissing(error)) return { ok: false, reason: "unavailable" };
      warn("preferences save failed", error);
      return { ok: false, reason: "error" };
    }
    return { ok: true };
  } catch (err) {
    warn("preferences save failed", err);
    return { ok: false, reason: "error" };
  }
}

// ---------------------------------------------------------------------------
// Once-only claims (milestones)
// ---------------------------------------------------------------------------

export type ClaimResult = "claimed" | "already" | "unavailable";

/**
 * Atomically claims a once-per-business milestone (trial_extended, trial_reopened) BEFORE the
 * action runs: a plain insert, so two clicks at the same time can't both win (the second gets
 * 23505). If the milestones table is missing the action is refused ("unavailable"), because
 * without it we couldn't guarantee once-only.
 */
export async function claimMilestoneOnce(
  businessId: string,
  kind: MilestoneKind,
  detail: Record<string, unknown> = {}
): Promise<ClaimResult> {
  try {
    const db = await createServiceClient();
    const { error } = await db.from("lifecycle_milestones").insert({
      business_id: businessId,
      kind,
      occurred_at: new Date().toISOString(),
      source: "email_action",
      detail,
    });
    if (!error) return "claimed";
    if (error.code === "23505") return "already";
    if (!isLifecycleSchemaMissing(error)) warn("milestone claim failed", error);
    return "unavailable";
  } catch (err) {
    warn("milestone claim failed", err);
    return "unavailable";
  }
}

/** Undo a claim when the action itself failed, so the customer can try again. */
export async function releaseMilestoneClaim(businessId: string, kind: MilestoneKind): Promise<void> {
  try {
    const db = await createServiceClient();
    await db.from("lifecycle_milestones").delete().eq("business_id", businessId).eq("kind", kind).eq("source", "email_action");
  } catch (err) {
    warn("milestone release failed", err);
  }
}

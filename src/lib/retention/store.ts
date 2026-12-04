/**
 * Writes to business_data_retention (migration v150). Every write tolerates the table being
 * missing: background writes do nothing; console writes throw RetentionNotReadyError so the
 * console can say so instead of pretending it saved.
 */
import { createServiceClient } from "@/lib/supabase/server";
import {
  assessRetention,
  FINAL_NOTICE_STEP,
  isMissingRetentionTable,
  loadRetentionBusinesses,
  loadRetentionFacts,
  loadRetentionRows,
  nextRetentionRow,
  type RetentionRow,
} from "@/lib/retention/policy";
import { recordMilestone } from "@/lib/lifecycle/milestones";

export class RetentionNotReadyError extends Error {
  constructor() {
    super("Data retention isn't set up in the database yet. Apply supabase/migration-v150-email-automation.sql first.");
    this.name = "RetentionNotReadyError";
  }
}

/** Writes (sync and purge) run only in production, or anywhere with RETENTION_ALLOW_WRITES=1. */
export function retentionWritesAllowed(): boolean {
  return process.env.VERCEL_ENV === "production" || process.env.RETENTION_ALLOW_WRITES === "1";
}

export type RetentionSyncResult = {
  ready: boolean;
  dryRun: boolean;
  checked: number;
  created: number;
  updated: number;
  cleared: number;
  errors: string[];
  changes: { businessId: string; change: "create" | "update" | "clear"; patch: Record<string, unknown> }[];
};

/**
 * Bring business_data_retention in line with billing: start a row when access ends, reset it on a
 * new access end, clear it when access comes back, and record the access_ended milestone.
 * Dry run reads only.
 */
export async function syncRetention(opts?: { now?: Date; dryRun?: boolean }): Promise<RetentionSyncResult> {
  const now = opts?.now ?? new Date();
  const dryRun = Boolean(opts?.dryRun);
  const result: RetentionSyncResult = { ready: false, dryRun, checked: 0, created: 0, updated: 0, cleared: 0, errors: [], changes: [] };
  const { ready, rows } = await loadRetentionRows();
  result.ready = ready;
  if (!ready) return result;
  const [businesses, facts] = await Promise.all([loadRetentionBusinesses(), loadRetentionFacts()]);
  const db = dryRun ? null : await createServiceClient();

  for (const b of businesses) {
    result.checked += 1;
    const row = rows.get(b.id) ?? null;
    const a = assessRetention(b, facts.get(b.id) ?? {}, row, now);
    const patch = nextRetentionRow(row, a);
    if (!patch) continue;
    const change: "create" | "update" | "clear" = !row ? "create" : a.status === "none" ? "clear" : "update";
    if (result.changes.length < 500) result.changes.push({ businessId: b.id, change, patch });
    if (change === "create") result.created += 1;
    else if (change === "clear") result.cleared += 1;
    else result.updated += 1;
    if (!db) continue;
    const { error } = row
      ? await db.from("business_data_retention").update({ ...patch, updated_at: now.toISOString() }).eq("business_id", b.id)
      : await db.from("business_data_retention").insert({ business_id: b.id, ...patch, updated_at: now.toISOString() });
    if (error) {
      if (isMissingRetentionTable(error)) return { ...result, ready: false };
      result.errors.push(`${b.id}: ${error.message}`);
      continue;
    }
    if (patch.access_ended_at && a.status !== "none") {
      await recordMilestone({ businessId: b.id, kind: "access_ended", occurredAt: patch.access_ended_at, source: "retention", detail: { reason: patch.reason ?? null } });
    }
  }
  return result;
}

/**
 * Called by the engine after a data_retention email (step key "h…") actually sent: sets
 * first_notice_at if empty, and final_notice_at for the final notice. Creates the row when the
 * daily sync hasn't yet. Never throws.
 */
export async function markRetentionNotice(input: { businessId: string; stepKey: string; sentAt: Date; accessEndedAt?: string | null; reason?: string | null }): Promise<void> {
  if (!input.stepKey.startsWith("h")) return;
  try {
    const db = await createServiceClient();
    const at = input.sentAt.toISOString();
    const { data, error } = await db.from("business_data_retention").select("business_id, first_notice_at, final_notice_at, access_ended_at").eq("business_id", input.businessId).maybeSingle();
    if (error) {
      if (!isMissingRetentionTable(error)) console.warn("[retention] notice mark failed:", error.message);
      return;
    }
    const isFinal = input.stepKey === FINAL_NOTICE_STEP;
    if (!data) {
      await db.from("business_data_retention").insert({
        business_id: input.businessId,
        reason: input.reason ?? null,
        access_ended_at: input.accessEndedAt ?? null,
        first_notice_at: at,
        final_notice_at: isFinal ? at : null,
        updated_at: at,
      });
      return;
    }
    const patch: Record<string, string> = {};
    // A first notice from an earlier cycle (before this access end) doesn't count.
    const firstStale = data.first_notice_at && data.access_ended_at && new Date(data.first_notice_at).getTime() < new Date(data.access_ended_at).getTime();
    if (!data.first_notice_at || firstStale) patch.first_notice_at = at;
    if (isFinal) patch.final_notice_at = at;
    if (!Object.keys(patch).length) return;
    const { error: upErr } = await db.from("business_data_retention").update({ ...patch, updated_at: at }).eq("business_id", input.businessId);
    if (upErr && !isMissingRetentionTable(upErr)) console.warn("[retention] notice mark failed:", upErr.message);
  } catch (err) {
    console.warn("[retention] notice mark failed:", err instanceof Error ? err.message : err);
  }
}

/** Console: exempt (or un-exempt) a business, with a note. Throws RetentionNotReadyError before v150. */
export async function setRetentionExemption(input: { businessId: string; exempt: boolean; note: string | null }): Promise<RetentionRow | null> {
  const db = await createServiceClient();
  const now = new Date().toISOString();
  const { data, error } = await db
    .from("business_data_retention")
    .upsert({ business_id: input.businessId, exempt: input.exempt, exempt_note: input.note?.trim() || null, updated_at: now }, { onConflict: "business_id" })
    .select("*")
    .maybeSingle();
  if (error) {
    if (isMissingRetentionTable(error)) throw new RetentionNotReadyError();
    throw new Error(error.message);
  }
  return (data as RetentionRow | null) ?? null;
}

/** Save a purge attempt's summary; purgedAt only when it fully succeeded. */
export async function savePurgeResult(input: { businessId: string; summary: Record<string, unknown>; purgedAt: string | null }): Promise<boolean> {
  try {
    const db = await createServiceClient();
    const now = new Date().toISOString();
    const patch: Record<string, unknown> = { business_id: input.businessId, purge_summary: input.summary, updated_at: now };
    if (input.purgedAt) patch.purged_at = input.purgedAt;
    const { error } = await db.from("business_data_retention").upsert(patch, { onConflict: "business_id" });
    if (error) {
      if (!isMissingRetentionTable(error)) console.warn("[retention] purge result save failed:", error.message);
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

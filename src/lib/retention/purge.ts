/**
 * The 90-day purge: delete a business's client information, projects and media, keep the account.
 *
 * What goes and what stays: ./tables.ts. Safe to retry: every step is "delete what's still there",
 * so a run that stopped halfway simply finishes on the next attempt. `purged_at` is set only when
 * every table and storage folder came back clean; a partial run is recorded (purge_summary and the
 * audit entry) and retried by the next daily job.
 *
 * Every purge, override or not, refuses a business that is deleted, protected, exempt or has access
 * right now (hardPurgeRefusal). Writes only in production or with RETENTION_ALLOW_WRITES=1.
 */
import { createServiceClient } from "@/lib/supabase/server";
import { writePlatformAudit } from "@/lib/platform-audit";
import { fkBlockingTable } from "@/lib/platform-onboard";
import { recordMilestone } from "@/lib/lifecycle/milestones";
import {
  assessRetention,
  hardPurgeRefusal,
  isRetentionPolicyOn,
  loadRetentionBusinesses,
  loadRetentionFacts,
  loadRetentionForBusiness,
  loadRetentionRows,
  purgeBlockers,
  type RetentionAssessment,
} from "@/lib/retention/policy";
import { retentionWritesAllowed, savePurgeResult } from "@/lib/retention/store";
import { PURGE_DELETE_SET, PURGE_DELETE_TABLES, PURGE_KEEP_SET, PURGE_STORAGE } from "@/lib/retention/tables";

type ServiceClient = Awaited<ReturnType<typeof createServiceClient>>;
type DbError = { code?: string; message: string };

export type PurgeActor = { id: string | null; email: string | null };

export type PurgeSummary = {
  ok: boolean;
  startedAt: string;
  finishedAt: string;
  override: boolean;
  automatic: boolean;
  /** Rows deleted per table (only tables with rows). */
  rows: Record<string, number>;
  rowsTotal: number;
  clientLogins: number;
  storage: { objects: number; bytes: number; byBucket: Record<string, { objects: number; bytes: number }> };
  errors: string[];
};

function isMissingTable(error: DbError): boolean {
  const msg = error.message.toLowerCase();
  return error.code === "42P01" || error.code === "PGRST205" || error.code === "42703" || msg.includes("does not exist") || msg.includes("schema cache");
}

/**
 * Delete `table` rows for the business. When a FK from another table blocks it, that table is
 * cleared first ONLY if it's on the delete list: a keep-list (or unknown) table is never touched
 * and the purge stops with an error instead. (hardDeleteBusiness's deleteWithDependents clears any
 * blocker, which is right for deleting a whole account but not here.)
 */
async function deleteGuarded(db: ServiceClient, table: string, businessId: string, rows: Record<string, number>, visiting: Set<string>): Promise<void> {
  visiting.add(table);
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const { error, count } = await db.from(table).delete({ count: "exact" }).eq("business_id", businessId);
    if (!error) {
      if (count) rows[table] = (rows[table] ?? 0) + count;
      return;
    }
    if (isMissingTable(error)) return;
    const blocker = fkBlockingTable(error);
    if (!blocker || blocker === table || visiting.has(blocker)) throw new Error(`${table}: ${error.message}`);
    if (PURGE_KEEP_SET.has(blocker) || !PURGE_DELETE_SET.has(blocker)) {
      throw new Error(`${table}: blocked by ${blocker}, which the purge keeps. Nothing in ${blocker} was deleted.`);
    }
    await deleteGuarded(db, blocker, businessId, rows, visiting);
  }
  throw new Error(`${table}: could not clear dependent rows`);
}

const LIST_PAGE = 1000;

/** Every object under `folder`, with its size. Skips top-level folders in `skip`. */
async function listSized(db: ServiceClient, bucket: string, folder: string, skip: Set<string>, depth = 0): Promise<{ path: string; size: number }[]> {
  if (depth > 12) return [];
  const out: { path: string; size: number }[] = [];
  for (let offset = 0; ; offset += LIST_PAGE) {
    const { data, error } = await db.storage.from(bucket).list(folder, { limit: LIST_PAGE, offset });
    if (error) throw new Error(`list ${bucket}/${folder}: ${error.message}`);
    if (!data?.length) break;
    for (const item of data) {
      const full = `${folder}/${item.name}`;
      if (item.id) {
        const size = Number((item.metadata as { size?: number } | null)?.size ?? 0);
        out.push({ path: full, size: Number.isFinite(size) ? size : 0 });
      } else if (!(depth === 0 && skip.has(item.name))) {
        out.push(...(await listSized(db, bucket, full, skip, depth + 1)));
      }
    }
    if (data.length < LIST_PAGE) break;
  }
  return out;
}

async function wipeMediaStorage(db: ServiceClient, businessId: string, summary: PurgeSummary): Promise<void> {
  for (const s of PURGE_STORAGE) {
    if (s.action !== "wipe") continue;
    const skip = new Set(s.keepPrefixes ?? []);
    try {
      const objects = await listSized(db, s.bucket, businessId, skip);
      let removed = 0;
      let bytes = 0;
      for (let i = 0; i < objects.length; i += 100) {
        const chunk = objects.slice(i, i + 100);
        const { error } = await db.storage.from(s.bucket).remove(chunk.map((o) => o.path));
        if (error) {
          summary.errors.push(`${s.bucket}: remove failed: ${error.message}`);
          continue;
        }
        removed += chunk.length;
        bytes += chunk.reduce((t, o) => t + o.size, 0);
      }
      summary.storage.byBucket[s.bucket] = { objects: removed, bytes };
      summary.storage.objects += removed;
      summary.storage.bytes += bytes;
      const left = await listSized(db, s.bucket, businessId, skip);
      if (left.length) summary.errors.push(`${s.bucket}/${businessId}: ${left.length} object(s) still there`);
    } catch (err) {
      summary.errors.push(`${s.bucket}: ${err instanceof Error ? err.message : String(err)}`);
    }
  }
}

/** Client portal logins (role client) of this business: client information, so removed. */
async function removeClientLogins(db: ServiceClient, businessId: string, summary: PurgeSummary): Promise<void> {
  const { data, error } = await db.from("profiles").select("id, role").eq("business_id", businessId).eq("role", "client").limit(5000);
  if (error) {
    summary.errors.push(`client logins: ${error.message}`);
    return;
  }
  for (const p of (data ?? []) as { id: string; role: string }[]) {
    if (p.role !== "client") continue;
    const { error: delErr } = await db.auth.admin.deleteUser(p.id);
    if (delErr) {
      summary.errors.push(`client login ${p.id}: ${delErr.message}`);
      continue;
    }
    summary.clientLogins += 1;
    // If the profile row didn't cascade with the auth user, drop it too (still role client only).
    await db.from("profiles").delete().eq("id", p.id).eq("role", "client");
  }
}

export type PurgeOutcome = { ok: boolean; refused?: string; summary?: PurgeSummary; dryRun?: boolean };

/**
 * Purge one business. Without `override`, the business must be eligible and due with every
 * notice gate met (purgeBlockers empty). `override` (super admin, typed PURGE + slug) skips the
 * policy / due / notice gates but never the hard rules.
 */
export async function purgeBusinessData(
  businessId: string,
  actor: PurgeActor,
  opts?: { override?: boolean; automatic?: boolean; now?: Date }
): Promise<PurgeOutcome> {
  const now = opts?.now ?? new Date();
  const override = Boolean(opts?.override);
  if (!retentionWritesAllowed()) return { ok: false, refused: "Purges run only in production (set RETENTION_ALLOW_WRITES=1 to allow)." };

  const state = await loadRetentionForBusiness(businessId, now);
  if (!state.ready) return { ok: false, refused: "Data retention isn't set up in the database yet (migration v150)." };
  const hard = hardPurgeRefusal(state.business, state.row, now);
  if (hard) return { ok: false, refused: hard };
  if (!override) {
    const blockers = purgeBlockers(state.assessment!, state.row, await isRetentionPolicyOn(), now);
    if (blockers.length) return { ok: false, refused: blockers.join(" ") };
  }

  const db = await createServiceClient();
  const summary: PurgeSummary = {
    ok: false,
    startedAt: now.toISOString(),
    finishedAt: now.toISOString(),
    override,
    automatic: Boolean(opts?.automatic),
    rows: {},
    rowsTotal: 0,
    clientLogins: 0,
    storage: { objects: 0, bytes: 0, byBucket: {} },
    errors: [],
  };

  // 1. Storage first: once media_assets rows are gone the files are still found by prefix, but
  //    doing it first matches hardDeleteBusiness and keeps a failed run cheap to retry.
  await wipeMediaStorage(db, businessId, summary);

  // 2. Unlink client logins from client rows before the client rows go.
  await db.from("profiles").update({ client_id: null }).eq("business_id", businessId).not("client_id", "is", null);

  // 3. Rows, children first. One failing table doesn't stop the rest; the run is retried.
  for (const { table } of PURGE_DELETE_TABLES) {
    try {
      await deleteGuarded(db, table, businessId, summary.rows, new Set());
    } catch (err) {
      summary.errors.push(err instanceof Error ? err.message : String(err));
    }
  }

  // 4. Client portal logins.
  await removeClientLogins(db, businessId, summary);

  summary.rowsTotal = Object.values(summary.rows).reduce((t, n) => t + n, 0);
  summary.finishedAt = new Date().toISOString();
  summary.ok = summary.errors.length === 0;

  await savePurgeResult({ businessId, summary: summary as unknown as Record<string, unknown>, purgedAt: summary.ok ? summary.finishedAt : null });
  if (summary.ok) await recordMilestone({ businessId, kind: "data_purged", occurredAt: summary.finishedAt, source: "retention", detail: { override } });
  await writePlatformAudit({
    actorUserId: actor.id,
    actorEmail: actor.email,
    action: "business.data_purge",
    targetBusinessId: businessId,
    targetType: "business",
    targetId: businessId,
    metadata: {
      slug: state.business?.slug ?? null,
      name: state.business?.name ?? null,
      reason: state.assessment?.reason ?? null,
      accessEndedAt: state.assessment?.accessEndedAt ?? null,
      deletionDueAt: state.assessment?.deletionDueAt ?? null,
      ...summary,
    },
    ...(opts?.automatic ? { ipAddress: null } : {}),
  });
  return { ok: summary.ok, summary };
}

export type DuePurgeRun = {
  policyOn: boolean;
  dryRun: boolean;
  due: { businessId: string; name: string | null; deletionDueAt: string | null }[];
  blocked: { businessId: string; name: string | null; blockers: string[] }[];
  purged: { businessId: string; ok: boolean; refused?: string; rowsTotal?: number; objects?: number; bytes?: number }[];
  notes: string[];
};

/** At most this many purges per daily run (storage work is slow; the DB is small). */
const MAX_PURGES_PER_RUN = 5;
const PURGE_BUDGET_MS = 200_000;

/** Purge every due business (policy ON only). Dry run lists who would be purged. */
export async function runDuePurges(opts?: { now?: Date; dryRun?: boolean }): Promise<DuePurgeRun> {
  const now = opts?.now ?? new Date();
  const started = Date.now();
  const policyOn = await isRetentionPolicyOn();
  const dryRun = Boolean(opts?.dryRun) || !retentionWritesAllowed();
  const run: DuePurgeRun = { policyOn, dryRun, due: [], blocked: [], purged: [], notes: [] };
  if (!opts?.dryRun && dryRun) run.notes.push("Writes are off outside production (RETENTION_ALLOW_WRITES=1 to allow); ran as a dry run.");

  const { ready, rows } = await loadRetentionRows();
  if (!ready) {
    run.notes.push("business_data_retention is missing (migration v150 not applied). Nothing to do.");
    return run;
  }
  const [businesses, facts] = await Promise.all([loadRetentionBusinesses(), loadRetentionFacts()]);
  const dueList: { id: string; name: string | null; a: RetentionAssessment }[] = [];
  for (const b of businesses) {
    const row = rows.get(b.id) ?? null;
    const a = assessRetention(b, facts.get(b.id) ?? {}, row, now);
    if (a.status !== "due") continue;
    const blockers = purgeBlockers(a, row, policyOn, now);
    if (blockers.length) run.blocked.push({ businessId: b.id, name: b.name, blockers });
    else dueList.push({ id: b.id, name: b.name, a });
  }
  run.due = dueList.map((d) => ({ businessId: d.id, name: d.name, deletionDueAt: d.a.deletionDueAt }));
  if (!policyOn) {
    run.notes.push("Policy is off (sequence H paused): nothing purged.");
    return run;
  }
  if (dryRun) return run;

  for (const d of dueList.slice(0, MAX_PURGES_PER_RUN)) {
    if (Date.now() - started > PURGE_BUDGET_MS) {
      run.notes.push("Stopped early: time budget reached.");
      break;
    }
    const res = await purgeBusinessData(d.id, { id: null, email: "system:data-retention" }, { automatic: true, now });
    run.purged.push({
      businessId: d.id,
      ok: res.ok,
      refused: res.refused,
      rowsTotal: res.summary?.rowsTotal,
      objects: res.summary?.storage.objects,
      bytes: res.summary?.storage.bytes,
    });
  }
  if (dueList.length > MAX_PURGES_PER_RUN) run.notes.push(`${dueList.length - MAX_PURGES_PER_RUN} more due; they run tomorrow.`);
  return run;
}

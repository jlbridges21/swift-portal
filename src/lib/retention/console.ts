/**
 * Reads for the Data retention console page (/platform/retention) and the business detail
 * Overview. Read-only. Everything returns empty while migration v150 is missing.
 */
import { createServiceClient } from "@/lib/supabase/server";
import {
  assessRetention,
  hardPurgeRefusal,
  isRetentionPolicyOn,
  loadRetentionBusinesses,
  loadRetentionFacts,
  loadRetentionForBusiness,
  loadRetentionRows,
  purgeBlockers,
  RETENTION_SEQUENCE_KEY,
  type RetentionAssessment,
  type RetentionReason,
  type RetentionRow,
  type RetentionStatus,
} from "@/lib/retention/policy";

const DAY_MS = 86_400_000;

export type RetentionConsoleRow = {
  businessId: string;
  name: string;
  slug: string | null;
  status: RetentionStatus;
  excludedBecause: string | null;
  reason: RetentionReason | null;
  accessEndedAt: string | null;
  deletionDueAt: string | null;
  daysLeft: number | null;
  noticesSent: number;
  firstNoticeAt: string | null;
  finalNoticeAt: string | null;
  storageBytes: number | null;
  exempt: boolean;
  exemptNote: string | null;
  purgedAt: string | null;
  purgeSummary: Record<string, unknown> | null;
  /** Why "Purge now" (without override) is refused; empty = allowed. */
  blockers: string[];
  /** Why even the override is refused (null = override allowed). */
  hardRefusal: string | null;
};

export type RetentionConsoleData = {
  ready: boolean;
  policyOn: boolean;
  rows: RetentionConsoleRow[];
  counts: { inWindow: number; dueNext7: number; dueNext30: number; dueNow: number; purged30: number; exempt: number; excluded: number };
  storageToFreeBytes: number;
};

type Db = Awaited<ReturnType<typeof createServiceClient>>;

/** Distinct H steps sent per business (since `since`, per business). */
async function noticesSent(db: Db, since: Map<string, string | null>): Promise<Map<string, number>> {
  const out = new Map<string, number>();
  const ids = [...since.keys()];
  if (!ids.length) return out;
  try {
    for (let i = 0; i < ids.length; i += 300) {
      const { data, error } = await db
        .from("lifecycle_step_events")
        .select("subject_id, step_key, created_at")
        .eq("sequence_key", RETENTION_SEQUENCE_KEY)
        .eq("kind", "sent")
        .in("subject_id", ids.slice(i, i + 300))
        .limit(20000);
      if (error) return out;
      const seen = new Map<string, Set<string>>();
      for (const e of (data ?? []) as { subject_id: string; step_key: string; created_at: string }[]) {
        const from = since.get(e.subject_id);
        if (from && new Date(e.created_at).getTime() < new Date(from).getTime()) continue;
        const set = seen.get(e.subject_id) ?? new Set<string>();
        set.add(e.step_key);
        seen.set(e.subject_id, set);
      }
      for (const [id, set] of seen) out.set(id, set.size);
    }
  } catch {
    // empty
  }
  return out;
}

/** Bytes stored per business: the latest economics snapshot, else media_assets.file_size (small sets only). */
async function storageBytes(db: Db, ids: string[]): Promise<Map<string, number>> {
  const out = new Map<string, number>();
  if (!ids.length) return out;
  try {
    const latest = await db.from("business_storage_snapshots").select("day").order("day", { ascending: false }).limit(1);
    const day = (latest.data?.[0] as { day?: string } | undefined)?.day;
    if (!latest.error && day) {
      for (let i = 0; i < ids.length; i += 300) {
        const { data } = await db.from("business_storage_snapshots").select("business_id, total_bytes").eq("day", day).in("business_id", ids.slice(i, i + 300));
        for (const r of (data ?? []) as { business_id: string; total_bytes: number | string }[]) out.set(r.business_id, Number(r.total_bytes) || 0);
      }
    }
    const missing = ids.filter((id) => !out.has(id)).slice(0, 40);
    for (const id of missing) {
      let total = 0;
      for (let from = 0; from < 50_000; from += 1000) {
        const { data, error } = await db.from("media_assets").select("file_size").eq("business_id", id).not("file_size", "is", null).range(from, from + 999);
        if (error) break;
        for (const r of (data ?? []) as { file_size: number | string | null }[]) total += Number(r.file_size) || 0;
        if (!data || data.length < 1000) break;
      }
      out.set(id, total);
    }
  } catch {
    // empty
  }
  return out;
}

function toRow(
  b: { id: string; name: string | null; slug: string | null },
  a: RetentionAssessment,
  row: RetentionRow | null,
  extra: { notices: number; bytes: number | null; blockers: string[]; hardRefusal: string | null }
): RetentionConsoleRow {
  return {
    businessId: b.id,
    name: b.name || b.slug || b.id,
    slug: b.slug,
    status: a.status,
    excludedBecause: a.excludedBecause,
    reason: a.reason,
    accessEndedAt: a.accessEndedAt,
    deletionDueAt: a.deletionDueAt,
    daysLeft: a.daysLeft,
    noticesSent: extra.notices,
    firstNoticeAt: row?.first_notice_at ?? null,
    finalNoticeAt: row?.final_notice_at ?? null,
    storageBytes: extra.bytes,
    exempt: Boolean(row?.exempt),
    exemptNote: row?.exempt_note ?? null,
    purgedAt: a.status === "purged" ? row?.purged_at ?? null : null,
    purgeSummary: row?.purge_summary && Object.keys(row.purge_summary).length ? row.purge_summary : null,
    blockers: extra.blockers,
    hardRefusal: extra.hardRefusal,
  };
}

export async function loadRetentionConsole(now: Date = new Date()): Promise<RetentionConsoleData> {
  const empty: RetentionConsoleData = {
    ready: false,
    policyOn: false,
    rows: [],
    counts: { inWindow: 0, dueNext7: 0, dueNext30: 0, dueNow: 0, purged30: 0, exempt: 0, excluded: 0 },
    storageToFreeBytes: 0,
  };
  const { ready, rows } = await loadRetentionRows();
  if (!ready) return empty;
  const [businesses, facts, policyOn] = await Promise.all([loadRetentionBusinesses(), loadRetentionFacts(), isRetentionPolicyOn()]);
  const assessed = businesses
    .map((b) => ({ b, row: rows.get(b.id) ?? null, a: assessRetention(b, facts.get(b.id) ?? {}, rows.get(b.id) ?? null, now) }))
    .filter((x) => x.a.status !== "none" || x.row?.exempt);

  const db = await createServiceClient();
  const since = new Map(assessed.map((x) => [x.b.id, x.a.accessEndedAt] as [string, string | null]));
  const [notices, bytesMap] = await Promise.all([
    noticesSent(db, since),
    storageBytes(
      db,
      assessed.filter((x) => x.a.status !== "purged").map((x) => x.b.id)
    ),
  ]);

  const out = assessed.map((x) =>
    toRow(x.b, x.a, x.row, {
      notices: notices.get(x.b.id) ?? 0,
      bytes: x.a.status === "purged" ? null : bytesMap.get(x.b.id) ?? null,
      blockers: purgeBlockers(x.a, x.row, policyOn, now),
      hardRefusal: hardPurgeRefusal(x.b, x.row, now),
    })
  );

  const nowMs = now.getTime();
  const within = (r: RetentionConsoleRow, days: number) => {
    const t = r.deletionDueAt ? new Date(r.deletionDueAt).getTime() : NaN;
    return Number.isFinite(t) && t - nowMs <= days * DAY_MS;
  };
  const active = out.filter((r) => r.status === "counting_down" || r.status === "due");
  return {
    ready: true,
    policyOn,
    rows: out,
    counts: {
      inWindow: active.length,
      dueNow: out.filter((r) => r.status === "due").length,
      dueNext7: active.filter((r) => within(r, 7)).length,
      dueNext30: active.filter((r) => within(r, 30)).length,
      purged30: out.filter((r) => r.purgedAt && nowMs - new Date(r.purgedAt).getTime() <= 30 * DAY_MS).length,
      exempt: out.filter((r) => r.status === "exempt").length,
      excluded: out.filter((r) => r.status === "excluded").length,
    },
    storageToFreeBytes: active.reduce((t, r) => t + (r.storageBytes ?? 0), 0),
  };
}

/** One business, for its detail page Overview. Null when there's nothing to show (or no v150). */
export async function loadBusinessRetentionSummary(
  businessId: string,
  now: Date = new Date()
): Promise<{ policyOn: boolean; status: RetentionStatus; reason: RetentionReason | null; accessEndedAt: string | null; deletionDueAt: string | null; daysLeft: number | null; exempt: boolean; exemptNote: string | null; excludedBecause: string | null; purgedAt: string | null; firstNoticeAt: string | null; finalNoticeAt: string | null } | null> {
  try {
    const state = await loadRetentionForBusiness(businessId, now);
    if (!state.ready || !state.assessment) return null;
    const a = state.assessment;
    if (a.status === "none" && !state.row?.exempt) return null;
    return {
      policyOn: await isRetentionPolicyOn(),
      status: a.status,
      reason: a.reason,
      accessEndedAt: a.accessEndedAt,
      deletionDueAt: a.deletionDueAt,
      daysLeft: a.daysLeft,
      exempt: Boolean(state.row?.exempt),
      exemptNote: state.row?.exempt_note ?? null,
      excludedBecause: a.excludedBecause,
      purgedAt: a.status === "purged" ? state.row?.purged_at ?? null : null,
      firstNoticeAt: state.row?.first_notice_at ?? null,
      finalNoticeAt: state.row?.final_notice_at ?? null,
    };
  } catch {
    return null;
  }
}

/**
 * For the customer billing / paywall banner: the deletion date when the policy is on, the
 * business is locked and counting down, and a notice has gone out (so the banner and the emails
 * agree). Null otherwise.
 */
export async function loadDeletionBanner(businessId: string, now: Date = new Date()): Promise<{ deletionAt: string } | null> {
  try {
    const state = await loadRetentionForBusiness(businessId, now);
    const a = state.assessment;
    const first = state.row?.first_notice_at ? new Date(state.row.first_notice_at).getTime() : NaN;
    const access = a?.accessEndedAt ? new Date(a.accessEndedAt).getTime() : NaN;
    // Only once a notice went out this cycle, so the banner and the emails show the same date.
    if (!state.ready || !a || !Number.isFinite(first) || (Number.isFinite(access) && first < access)) return null;
    if (a.status !== "counting_down" && a.status !== "due") return null;
    if (!a.deletionDueAt) return null;
    if (!(await isRetentionPolicyOn())) return null;
    return { deletionAt: a.deletionDueAt };
  } catch {
    return null;
  }
}

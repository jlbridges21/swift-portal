/**
 * Business Profile background worker — one bounded daily run (Vercel Cron, /api/cron/google-business-profile).
 *
 *   1. Deletes Google-derived cache rows past their expiry or the 30-day hard cap (every business).
 *   2. READ-ONLY refresh of the profile snapshot for connected businesses whose snapshot is older
 *      than GBP_BACKGROUND_STALE_HOURS, oldest first, within budgets — so the Business Profile tab
 *      shows current information and newly detected differences. Reviews, photos, posts and
 *      performance load only when the owner opens those sections.
 *
 * Never writes to Google. Skips needs_reconnect / api-unavailable connections (no retry storms).
 */
import { createServiceClient } from "@/lib/supabase/server";
import { gbpBetaBusinessIds, gbpBudgets, gbpConfigured, GBP_BACKGROUND_STALE_HOURS } from "@/lib/google-business-profile/config";
import { pruneExpiredGbpCache } from "@/lib/google-business-profile/connection-store";
import { getProfile } from "@/lib/google-business-profile/service";

export type GbpWorkerSummary = { pruned: number; candidates: number; refreshed: number; failed: number; stoppedEarly: boolean };

export async function runGbpWorker(opts: { budgetMs?: number; dryRun?: boolean } = {}): Promise<GbpWorkerSummary> {
  const started = Date.now();
  const budgetMs = opts.budgetMs ?? 200_000;
  const summary: GbpWorkerSummary = { pruned: 0, candidates: 0, refreshed: 0, failed: 0, stoppedEarly: false };
  if (!opts.dryRun) summary.pruned = await pruneExpiredGbpCache();
  const beta = gbpBetaBusinessIds();
  if (!gbpConfigured() && !beta.size) return summary;

  const raw = await createServiceClient();
  const staleBefore = new Date(Date.now() - GBP_BACKGROUND_STALE_HOURS * 3600_000).toISOString();
  const { data, error } = await raw
    .from("gbp_connections")
    .select("business_id, last_refresh_at, status_reason")
    .eq("status", "connected")
    .not("location_name", "is", null)
    .or(`last_refresh_at.is.null,last_refresh_at.lt.${staleBefore}`)
    .order("last_refresh_at", { ascending: true, nullsFirst: true })
    .limit(gbpBudgets().refreshesPerRun);
  if (error) throw new Error("Could not list Business Profile connections.");
  const rows = ((data ?? []) as { business_id: string; status_reason: string | null }[]).filter(
    (r) => r.status_reason !== "api_disabled" && r.status_reason !== "api_not_approved" && gbpConfigured(r.business_id)
  );
  summary.candidates = rows.length;
  if (opts.dryRun) return summary;

  for (const r of rows) {
    if (Date.now() - started > budgetMs) {
      summary.stoppedEarly = true;
      break;
    }
    try {
      const res = await getProfile(r.business_id, { refresh: true });
      if (res.ok) summary.refreshed++;
      else summary.failed++;
    } catch {
      summary.failed++;
    }
  }
  return summary;
}

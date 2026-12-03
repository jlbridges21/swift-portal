/**
 * Search Console background worker — one centralized, bounded run (Vercel Cron every 6 hours via
 * /api/cron/search-console), never a job per tenant or per page.
 *
 * Each run, oldest-synced businesses first (fairness), within a wall-clock budget:
 *   1. custom-domain change check (reconcileWebsiteAddress)
 *   2. report sync when the last sync is older than SYNC_STALE_HOURS and not in backoff
 *   3. sitemap retry when a failed/invalid submission is due
 *   4. inspection queue refresh from the live page inventory + a bounded inspection batch
 * Then prunes cached reports older than 35 days. All steps are idempotent (leases + upserts), so
 * overlapping or interrupted runs are safe. needs_reconnect / review_required businesses are skipped
 * until the owner acts — no retry storms against revoked grants.
 */
import { createServiceClient } from "@/lib/supabase/server";
import { quotaBudgets, SYNC_STALE_HOURS } from "@/lib/google-seo/config";
import { loadConnection, type ConnectionRow } from "@/lib/google-seo/store";
import { reconcileWebsiteAddress, submitWebsiteSitemap } from "@/lib/google-seo/connection";
import { loadPageInventory, loadWebsiteScope } from "@/lib/google-seo/site-scope";
import { syncReports } from "@/lib/google-seo/reports";
import { runInspectionBatch, syncInspectionQueue } from "@/lib/google-seo/inspection";

export type WorkerSummary = { businesses: number; synced: number; sitemapRetries: number; inspected: number; pruned: number; stoppedEarly: boolean };

export async function runSearchConsoleWorker(opts: { budgetMs?: number; dryRun?: boolean } = {}): Promise<WorkerSummary> {
  const started = Date.now();
  const budgetMs = opts.budgetMs ?? 240_000;
  const b = quotaBudgets();
  const raw = await createServiceClient();
  const { data, error } = await raw
    .from("search_console_connections")
    .select("business_id, last_sync_at")
    .in("status", ["connected", "limited"])
    .order("last_sync_at", { ascending: true, nullsFirst: true })
    .limit(b.syncsPerRun);
  if (error) throw new Error("Could not list Search Console connections.");
  const ids = ((data ?? []) as { business_id: string }[]).map((r) => r.business_id);
  const summary: WorkerSummary = { businesses: ids.length, synced: 0, sitemapRetries: 0, inspected: 0, pruned: 0, stoppedEarly: false };
  if (opts.dryRun) return summary;

  let inspectionsLeft = b.inspectionsPerRun;
  for (const businessId of ids) {
    if (Date.now() - started > budgetMs) {
      summary.stoppedEarly = true;
      break;
    }
    try {
      let row: ConnectionRow | null = await loadConnection(businessId);
      if (!row || (row.status !== "connected" && row.status !== "limited")) continue;
      const scope = await loadWebsiteScope(businessId);
      row = await reconcileWebsiteAddress(businessId, row, scope);
      if (row.status !== "connected" && row.status !== "limited") continue;

      const stale = !row.last_sync_at || Date.parse(row.last_sync_at) < Date.now() - SYNC_STALE_HOURS * 3600_000;
      const inBackoff = row.sync_next_attempt_at && Date.parse(row.sync_next_attempt_at) > Date.now();
      if (stale && !inBackoff) {
        const r = await syncReports(businessId, row);
        if (r.ok) summary.synced++;
        row = (await loadConnection(businessId)) ?? row;
        if (row.status !== "connected" && row.status !== "limited") continue;
      }

      if ((row.sitemap_status === "failed" || row.sitemap_status === "invalid" || row.sitemap_status === "unavailable" || row.sitemap_status === "none") && (!row.sitemap_next_attempt_at || Date.parse(row.sitemap_next_attempt_at) <= Date.now())) {
        await submitWebsiteSitemap(businessId);
        summary.sitemapRetries++;
      }

      if (inspectionsLeft > 0 && Date.now() - started < budgetMs) {
        const { pages } = await loadPageInventory(scope);
        await syncInspectionQueue(businessId, row, pages);
        const n = await runInspectionBatch(businessId, row, Math.min(b.inspectionsPerBusinessPerRun, inspectionsLeft));
        summary.inspected += n;
        inspectionsLeft -= n;
      }
    } catch (err) {
      console.error("[search-console-worker] business failed", { businessId, error: err instanceof Error ? err.message.slice(0, 200) : "error" });
    }
  }

  // Retention: cached Google reports are short-lived.
  const cutoff = new Date(Date.now() - 35 * 86_400_000).toISOString();
  const { count } = await raw.from("search_console_reports").delete({ count: "exact" }).lt("fetched_at", cutoff);
  summary.pruned = count ?? 0;
  // Quota counters older than 14 days are no longer useful.
  await raw.from("google_api_quota_usage").delete().lt("day", new Date(Date.now() - 14 * 86_400_000).toISOString().slice(0, 10));
  return summary;
}

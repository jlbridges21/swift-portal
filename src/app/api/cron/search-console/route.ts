import { NextResponse } from "next/server";
import { assertCronAuthorized, cronDryRunRequested } from "@/lib/cron-auth";
import { runSearchConsoleWorker } from "@/lib/google-seo/jobs";

export const maxDuration = 300;

/**
 * Search Console worker (Vercel Cron, every 6 hours). Bounded batches: report sync for stale
 * businesses, sitemap retries, URL inspections within quota budgets, cache retention.
 * GET /api/cron/search-console[?dryRun=1]
 */
export async function GET(request: Request) {
  const denied = assertCronAuthorized(request);
  if (denied) return denied;
  try {
    const summary = await runSearchConsoleWorker({ dryRun: cronDryRunRequested(request), budgetMs: 240_000 });
    return NextResponse.json(summary);
  } catch {
    // Migration not applied yet, or the DB is unavailable: nothing to do this run.
    return NextResponse.json({ skipped: true });
  }
}

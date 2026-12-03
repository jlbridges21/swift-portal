import { NextResponse } from "next/server";
import { assertCronAuthorized, cronDryRunRequested } from "@/lib/cron-auth";
import { runGbpWorker } from "@/lib/google-business-profile/jobs";

export const maxDuration = 300;

/**
 * Business Profile worker (Vercel Cron, daily): 30-day cache cleanup + bounded read-only profile refresh.
 * GET /api/cron/google-business-profile[?dryRun=1]
 */
export async function GET(request: Request) {
  const denied = assertCronAuthorized(request);
  if (denied) return denied;
  try {
    return NextResponse.json(await runGbpWorker({ dryRun: cronDryRunRequested(request), budgetMs: 200_000 }));
  } catch {
    // Migration not applied yet, or the DB is unavailable: nothing to do this run.
    return NextResponse.json({ skipped: true });
  }
}

import { NextResponse } from "next/server";
import { assertCronAuthorized, cronDryRunRequested } from "@/lib/cron-auth";
import { retentionWritesAllowed, syncRetention } from "@/lib/retention/store";
import { runDuePurges } from "@/lib/retention/purge";

export const dynamic = "force-dynamic";
export const maxDuration = 300;

/**
 * 90-day data retention (src/lib/retention). Daily.
 *
 * 1. Sync business_data_retention with billing: start the clock when access ends, reset it on a
 *    new access end, clear it when access comes back.
 * 2. Purge due businesses, only while the policy is on (sequence H Active), at most 5 a run.
 *
 * Its own daily job rather than a step in the 10-minute lifecycle run: the dates move in whole
 * days, a purge lists and deletes storage objects (slow), and keeping it apart means a slow purge
 * never eats the email engine's time budget. The engine still records each notice the moment it
 * sends (first_notice_at / final_notice_at), and the access_ended trigger reads billing directly.
 *
 * GET /api/cron/data-retention            (Authorization: Bearer CRON_SECRET)
 * GET /api/cron/data-retention?dryRun=1   reads only: what the sync would change, who is due
 * Outside production (without RETENTION_ALLOW_WRITES=1) it always runs as a dry run.
 */
export async function GET(request: Request) {
  const denied = assertCronAuthorized(request);
  if (denied) return denied;
  const dryRun = cronDryRunRequested(request) || !retentionWritesAllowed();
  const now = new Date();

  const sync = await syncRetention({ now, dryRun });
  const purge = sync.ready ? await runDuePurges({ now, dryRun }) : null;
  if (sync.errors.length) console.warn("[cron/data-retention] sync errors:", sync.errors.slice(0, 20));
  const failed = purge?.purged.filter((p) => !p.ok) ?? [];
  if (failed.length) console.warn("[cron/data-retention] purge failures:", failed);

  return NextResponse.json({
    dryRun,
    sync: { ...sync, changes: sync.changes.slice(0, 100) },
    purge,
  });
}

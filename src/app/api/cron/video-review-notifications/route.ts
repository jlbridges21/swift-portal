import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { assertCronAuthorized, cronDryRunRequested } from "@/lib/cron-auth";
import { flushVideoReviewNotificationBatches } from "@/lib/video-review-notifications";

/**
 * Flushes debounced video review email/push batches.
 * GET /api/cron/video-review-notifications
 * GET /api/cron/video-review-notifications?dryRun=1
 *
 * Runs every minute, and almost every run has nothing due. One cross-tenant lookup (served by the
 * partial index on pending batches) finds the businesses with due batches; only those get the
 * per-business flush, instead of 3+ queries for every active business on every run.
 */
export async function GET(request: Request) {
  const denied = assertCronAuthorized(request);
  if (denied) return denied;

  const dryRun = cronDryRunRequested(request);
  const raw = await createServiceClient();
  const now = new Date().toISOString();

  // business_id only: which tenants have work. The flush itself re-reads each tenant's batches
  // through createTenantServiceClient.
  const { data: due, error: dueError } = await raw
    .from("video_review_notification_batches")
    .select("business_id")
    .is("sent_at", null)
    .lte("flush_after", now)
    .limit(1000);
  if (dueError) {
    return NextResponse.json({ ok: false, error: dueError.message }, { status: 500 });
  }

  const dueIds = [...new Set((due ?? []).map((r) => r.business_id as string))];
  if (!dueIds.length) {
    return NextResponse.json({ ok: true, dryRun, businesses: 0, flushed: 0, errors: 0 });
  }

  const { data: businesses } = await raw
    .from("businesses")
    .select("id")
    .eq("status", "active")
    .in("id", dueIds);
  const businessIds = (businesses ?? []).map((b) => b.id as string);

  const result = await flushVideoReviewNotificationBatches({ businessIds, dryRun });

  return NextResponse.json({
    ok: true,
    dryRun,
    businesses: businessIds.length,
    ...result,
  });
}

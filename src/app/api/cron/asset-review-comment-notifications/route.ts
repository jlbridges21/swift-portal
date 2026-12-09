import { NextResponse } from "next/server";
import { assertCronAuthorized, cronDryRunRequested } from "@/lib/cron-auth";
import { flushAssetReviewCommentEmails } from "@/lib/asset-review-comments";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

/**
 * Sends batched deliverable review comment emails (v155).
 * GET /api/cron/asset-review-comment-notifications
 * GET /api/cron/asset-review-comment-notifications?dryRun=1   (counts what is due, sends nothing)
 *
 * Runs every minute. One indexed read of comments still waiting for their email (almost always
 * none); a project's comments from one side go out together once that side has been quiet for
 * a few minutes, so "Peter left 10 comments" is one email. Does nothing until v155 is applied.
 */
export async function GET(request: Request) {
  const denied = assertCronAuthorized(request);
  if (denied) return denied;

  const dryRun = cronDryRunRequested(request);
  try {
    const result = await flushAssetReviewCommentEmails({ dryRun });
    return NextResponse.json({ ok: true, dryRun, ...result });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

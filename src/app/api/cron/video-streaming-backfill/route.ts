import { NextResponse } from "next/server";
import { assertCronAuthorized, cronDryRunRequested } from "@/lib/cron-auth";
import { runVideoStreamingBackfill } from "@/lib/video-stream/backfill";

export const maxDuration = 60;

/**
 * Moves existing website + client-portal videos onto fast streaming, a few at a time.
 * GET /api/cron/video-streaming-backfill
 * GET /api/cron/video-streaming-backfill?dryRun=1   (counts what is left; writes nothing)
 *
 * Every 5 minutes (vercel.json). No-op while VIDEO_STREAMING_ENABLED is off or Mux keys are
 * missing. Once every eligible video has been sent, a run is a few cheap reads.
 */
export async function GET(request: Request) {
  const denied = assertCronAuthorized(request);
  if (denied) return denied;
  const dryRun = cronDryRunRequested(request);
  try {
    const result = await runVideoStreamingBackfill({ sendLimit: 5, posterLimit: 10, dryRun });
    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    return NextResponse.json({ ok: false, error: err instanceof Error ? err.message : String(err) }, { status: 500 });
  }
}

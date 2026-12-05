import { NextResponse } from "next/server";
import { assertCronAuthorized, cronDryRunRequested } from "@/lib/cron-auth";
import { runLifecycleEngine } from "@/lib/lifecycle/engine";
import { getSequence } from "@/lib/lifecycle/registry";
import type { SequenceKey } from "@/lib/lifecycle/types";

export const dynamic = "force-dynamic";
export const maxDuration = 300;

/**
 * Lifecycle email automation (docs/email-automation/DESIGN.md). Every 10 minutes.
 *
 * GET /api/cron/lifecycle                      (Authorization: Bearer CRON_SECRET)
 * GET /api/cron/lifecycle?dryRun=1             reads only, reports what it would do
 * GET /api/cron/lifecycle?sequence=winback     one sequence (no milestone pass)
 * GET /api/cron/lifecycle?limit=20             fewer due enrollments (max 200)
 */
export async function GET(request: Request) {
  const denied = assertCronAuthorized(request);
  if (denied) return denied;

  const url = new URL(request.url);
  const dryRun = cronDryRunRequested(request);
  const sequenceParam = url.searchParams.get("sequence")?.trim() || null;
  const onlySequence = sequenceParam && getSequence(sequenceParam) ? (sequenceParam as SequenceKey) : undefined;
  if (sequenceParam && !onlySequence) {
    return NextResponse.json({ error: `Unknown sequence ${sequenceParam}` }, { status: 400 });
  }
  const limitParam = Number(url.searchParams.get("limit"));
  const limit = Number.isFinite(limitParam) && limitParam > 0 ? limitParam : undefined;

  // The scheduled price change (pricing-schedule.ts) applies on the first run after its moment.
  const priceChange = dryRun ? null : await (await import("@/lib/pricing-schedule-server")).applyScheduledPriceChange();
  if (priceChange?.status === "failed") console.error("[cron/lifecycle] price change failed:", priceChange.error);

  const result = await runLifecycleEngine({ dryRun, onlySequence, limit });
  if (result.errors.length) console.warn("[cron/lifecycle] errors:", result.errors.slice(0, 20));
  return NextResponse.json(priceChange && priceChange.status !== "not_yet" && priceChange.status !== "already_applied" ? { ...result, priceChange } : result);
}

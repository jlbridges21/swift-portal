import { NextResponse } from "next/server";
import { assertCronAuthorized, cronDryRunRequested } from "@/lib/cron-auth";
import { runSearchDiscovery } from "@/lib/website/discovery/worker";

export const dynamic = "force-dynamic";
export const maxDuration = 120;

/**
 * Business Website search discovery (docs/SEARCH-DISCOVERY.md). Every 10 minutes: enroll a few
 * live websites, re-fingerprint dirty / day-old sites, notify IndexNow about new, changed and
 * removed public URLs, and resubmit changed websites' sitemaps to Google Search Console. Submits only from the production deployment (never previews or local dev),
 * and INDEXNOW_DISABLED=1 turns submission off without stopping the sweep.
 */
export async function GET(request: Request) {
  const denied = assertCronAuthorized(request);
  if (denied) return denied;
  const dryRun = cronDryRunRequested(request);
  const submit = !dryRun && process.env.VERCEL_ENV === "production" && process.env.INDEXNOW_DISABLED !== "1";
  try {
    // Google sitemap resubmission is separate from INDEXNOW_DISABLED (different engines).
    const notifyGoogle = !dryRun && process.env.VERCEL_ENV === "production";
    const result = await runSearchDiscovery({ submit, notifyGoogle });
    return NextResponse.json({ ok: true, submit, ...result, skipped: result.skipped.slice(0, 20) });
  } catch (err) {
    console.error("[cron/search-discovery]", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "Search discovery run failed" }, { status: 500 });
  }
}

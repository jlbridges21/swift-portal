import { NextResponse } from "next/server";
import { z } from "zod";
import { noStore, requireSeoOwner } from "@/lib/google-seo/api-auth";
import { loadConnection, SeoSetupRequiredError } from "@/lib/google-seo/store";
import { submitWebsiteSitemap } from "@/lib/google-seo/connection";
import { scheduleRecheck } from "@/lib/google-seo/inspection";
import { loadPagesForApi } from "@/lib/google-seo/dashboard";
import { requestAllView } from "@/lib/google-seo/indexing-requests";
import { loadBusinessProfile, recordIndexingRequests } from "@/lib/google-business-profile/store";
import { queueAllForIndexNow } from "@/lib/website/discovery/store";
import { reasonText } from "@/lib/google-seo/advice";

const Body = z.discriminatedUnion("action", [
  /** The owner clicked Request indexing in Search Console for this page (Google has no API for it). */
  z.object({ action: z.literal("mark"), url: z.string().url().max(1000) }),
  /** Resubmit the sitemap to Google + send every page to IndexNow; once per 24 hours. */
  z.object({ action: z.literal("all") }),
]);

/**
 * POST /api/seo/indexing-request
 *
 * Google only accepts per-page indexing requests in the Search Console UI (its Indexing API is
 * limited to job-posting and livestream pages, so ShootPortal doesn't use it). "mark" records the
 * owner's request so the dashboard can show it and re-check the page sooner. "all" uses the two
 * legitimate bulk signals: resubmitting the sitemap to Google and notifying IndexNow engines.
 */
export async function POST(request: Request) {
  const auth = await requireSeoOwner();
  if (!auth.ok) return auth.response;
  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const { businessId, profile: user } = auth;
  try {
    const row = await loadConnection(businessId);
    const connected = Boolean(row?.property_url && (row.status === "connected" || row.status === "limited"));
    const before = await loadBusinessProfile(businessId);
    const { scope, inventory } = await loadPagesForApi(businessId, row, before.indexingRequests);
    const currentUrls = inventory.map((p) => p.url);

    if (parsed.data.action === "mark") {
      const url = parsed.data.url;
      if (!connected || !row?.property_url) return NextResponse.json({ error: "Connect Google Search Console first." }, { status: 409 });
      if (!currentUrls.includes(url)) return NextResponse.json({ error: "Only your website’s current public pages can be marked." }, { status: 400 });
      const saved = await recordIndexingRequests(businessId, user.id, { urls: [url], currentUrls });
      await scheduleRecheck(businessId, row.property_url, [url]);
      const { pages } = await loadPagesForApi(businessId, row, saved.indexingRequests);
      return noStore(NextResponse.json({ page: pages.find((p) => p.url === url) ?? null }));
    }

    // action: "all"
    if (!scope.published || !scope.origin) return NextResponse.json({ error: "Publish your website first." }, { status: 409 });
    const gate = requestAllView(before.allRequestedAt);
    if (gate.nextAt) return NextResponse.json({ error: "You already sent all pages in the last 24 hours. Search engines need time to crawl them.", nextAt: gate.nextAt }, { status: 429 });

    const sitemapPages = inventory.filter((p) => p.inSitemap).length;
    let sitemap: { status: string; message: string | null } = { status: "not_connected", message: null };
    if (connected) {
      const r = await submitWebsiteSitemap(businessId, { force: true });
      sitemap = { status: r.status, message: r.status === "submitted" ? null : r.reason ? reasonText(r.reason) : "Google didn’t accept the sitemap." };
    }
    const requeued = await queueAllForIndexNow(businessId);
    const indexNow = requeued === null ? "unavailable" : "queued";
    if (sitemap.status !== "submitted" && indexNow === "unavailable") {
      return NextResponse.json({ error: sitemap.message ?? "Couldn’t notify search engines. Try again later." }, { status: 502 });
    }
    if (connected && row?.property_url) await scheduleRecheck(businessId, row.property_url, currentUrls);
    const saved = await recordIndexingRequests(businessId, user.id, { all: true, currentUrls });
    return noStore(NextResponse.json({ pageCount: sitemapPages, sitemap, indexNow, requestAll: requestAllView(saved.allRequestedAt) }));
  } catch (e) {
    if (e instanceof SeoSetupRequiredError) return NextResponse.json({ error: e.message }, { status: 503 });
    return NextResponse.json({ error: "Couldn’t send the request. Try again." }, { status: 500 });
  }
}

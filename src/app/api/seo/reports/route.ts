import { NextResponse } from "next/server";
import { noStore, requireSeoOwner } from "@/lib/google-seo/api-auth";
import { loadConnection, SeoSetupRequiredError } from "@/lib/google-seo/store";
import { rangeFor } from "@/lib/google-seo/reports";
import { buildPageDetail, buildReports, loadPagesForApi } from "@/lib/google-seo/dashboard";

/**
 * GET /api/seo/reports?preset=28d | ?preset=custom&start=YYYY-MM-DD&end=YYYY-MM-DD [&page=<url>]
 * Cached Search Console reports for the connected property (fetched from Google when missing,
 * deduplicated and quota-metered). `page` must be one of the website's current public pages.
 */
export async function GET(request: Request) {
  const auth = await requireSeoOwner();
  if (!auth.ok) return auth.response;
  const q = new URL(request.url).searchParams;
  try {
    const row = await loadConnection(auth.businessId);
    if (!row || (row.status !== "connected" && row.status !== "limited") || !row.property_url) {
      return NextResponse.json({ error: "Search Console isn’t connected." }, { status: 409 });
    }
    const range = rangeFor(row, { preset: q.get("preset"), start: q.get("start"), end: q.get("end") });
    if ("error" in range) return NextResponse.json({ error: range.error }, { status: 400 });
    const { pages } = await loadPagesForApi(auth.businessId, row);
    const pageUrl = q.get("page");
    if (pageUrl) {
      if (!pages.some((p) => p.url === pageUrl)) return NextResponse.json({ error: "That page isn’t part of your website." }, { status: 400 });
      return noStore(NextResponse.json({ range, detail: await buildPageDetail(auth.businessId, row, pageUrl, range, true) }));
    }
    const reports = await buildReports(auth.businessId, row, pages, range, { fetch: true });
    return noStore(NextResponse.json({ reports }));
  } catch (e) {
    if (e instanceof SeoSetupRequiredError) return NextResponse.json({ error: e.message }, { status: 503 });
    return NextResponse.json({ error: "Could not load search data." }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { requireSeoOwner } from "@/lib/google-seo/api-auth";
import { loadConnection, SeoSetupRequiredError } from "@/lib/google-seo/store";
import { rangeFor } from "@/lib/google-seo/reports";
import { buildReports, loadPagesForApi } from "@/lib/google-seo/dashboard";
import { csvFilename, metricCells, METRIC_HEADERS, PREV_METRIC_HEADERS, toCsv } from "@/lib/google-seo/csv";
import { PAGE_TYPE_LABEL } from "@/lib/google-seo/site-scope";

/**
 * GET /api/seo/export?report=queries|pages|areas&preset=… — CSV of the same data the dashboard
 * shows (current tenant only), with the date range and data caveats in the first lines.
 */
export async function GET(request: Request) {
  const auth = await requireSeoOwner();
  if (!auth.ok) return auth.response;
  const q = new URL(request.url).searchParams;
  const kind = q.get("report");
  if (kind !== "queries" && kind !== "pages" && kind !== "areas") return NextResponse.json({ error: "Unknown report." }, { status: 400 });
  try {
    const row = await loadConnection(auth.businessId);
    if (!row || (row.status !== "connected" && row.status !== "limited") || !row.property_url) return NextResponse.json({ error: "Search Console isn’t connected." }, { status: 409 });
    const range = rangeFor(row, { preset: q.get("preset"), start: q.get("start"), end: q.get("end") });
    if ("error" in range) return NextResponse.json({ error: range.error }, { status: 400 });
    const { pages } = await loadPagesForApi(auth.businessId, row);
    const r = await buildReports(auth.businessId, row, pages, range, { fetch: true });
    if (!r) return NextResponse.json({ error: "No data." }, { status: 409 });
    const cmp = range.previous ? `${range.previous.start} to ${range.previous.end}` : "not available";
    const preamble = [
      `Google Search (Web) performance for ${r.siteOrigin} — ${range.current.start} to ${range.current.end}; comparison period ${cmp}`,
      `Source: Google Search Console property ${r.propertyUrl}. Google omits some queries for privacy and limits rows, so breakdowns may not add up to totals.`,
    ];
    let csv: string;
    if (kind === "queries") {
      if (r.queries.state !== "ok") return NextResponse.json({ error: "Search query data isn’t available yet." }, { status: 409 });
      if (r.queries.truncated) preamble.push("Partial list: Google returned the maximum number of rows.");
      csv = toCsv(["Search query", ...METRIC_HEADERS, ...PREV_METRIC_HEADERS], r.queries.rows.map((x) => [x.query, ...metricCells(x.cur), ...metricCells(x.prev)]), preamble);
    } else if (kind === "pages") {
      if (r.pages.state !== "ok") return NextResponse.json({ error: "Page data isn’t available yet." }, { status: 409 });
      if (r.pages.truncated) preamble.push("Partial list: Google returned the maximum number of rows.");
      csv = toCsv(
        ["Page", "Page type", "URL", "Currently on website", ...METRIC_HEADERS, ...PREV_METRIC_HEADERS],
        r.pages.rows.map((x) => [x.name, PAGE_TYPE_LABEL[x.type], x.url, x.live ? "Yes" : "No", ...metricCells(x.cur), ...metricCells(x.prev)]),
        preamble
      );
    } else {
      csv = toCsv(
        ["City", "State", "URL", "Status", "Google indexing", "Public local projects", ...METRIC_HEADERS, ...PREV_METRIC_HEADERS],
        r.cities.rows.map((c) => [c.city, c.stateAbbr, c.url, c.dataState.replace(/_/g, " "), c.inspection.label, c.localProjects, ...metricCells(c.cur), ...metricCells(c.prev)]),
        preamble
      );
    }
    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${csvFilename(kind === "areas" ? "service-areas" : kind, range.current.start, range.current.end)}"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch (e) {
    if (e instanceof SeoSetupRequiredError) return NextResponse.json({ error: e.message }, { status: 503 });
    return NextResponse.json({ error: "Could not export." }, { status: 500 });
  }
}

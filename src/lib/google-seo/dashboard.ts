/**
 * Server loader for Sites → SEO & Visibility. Reads only this business's rows (tenant client),
 * never calls Google on page load (reports come from the cache; the client asks /api/seo/reports
 * for anything missing), and returns client-safe data (no tokens).
 */
import { getAppSettings, type AppSettings } from "@/lib/app-settings";
import { createServiceClient } from "@/lib/supabase/server";
import { listBusinessServices } from "@/lib/business-services";
import { buildSiteView, type SitePortfolioProject } from "@/lib/website/view";
import { siteBusinessFromSettings, siteServicesFromRows } from "@/lib/website/server";
import { MANUAL_REFRESH_COOLDOWN_MIN, searchConsoleClient, searchConsoleConfigured } from "@/lib/google-seo/config";
import { loadConnection, SeoSetupRequiredError, type ConnectionRow } from "@/lib/google-seo/store";
import { hasVerifyScope, reconcileWebsiteAddress } from "@/lib/google-seo/connection";
import { loadPageInventory, loadWebsiteScope, pageIndex, type InventoryPage, type WebsiteScope } from "@/lib/google-seo/site-scope";
import { loadInspections, type InspectionRow } from "@/lib/google-seo/inspection";
import { classifyInspection, INSPECTION_LABEL, INSPECTION_TONE } from "@/lib/google-seo/inspection-status";
import { getReport, rangeFor, propertyRef, pageReportKind, type ReportResult } from "@/lib/google-seo/reports";
import { bucketSeries, type Metrics } from "@/lib/google-seo/metrics";
import { earliestAvailable, assumedLatest, type RangePair } from "@/lib/google-seo/dates";
import { searchConsoleUiUrl } from "@/lib/google-seo/property";
import { buildRecommendations, buildSetupChecklist, visibleRecommendations } from "@/lib/google-seo/advice";
import { sitemapUrlFor } from "@/lib/google-seo/sitemap-check";
import { loadBusinessProfile, EMPTY_PROFILE, type BusinessProfileRecord } from "@/lib/google-business-profile/store";
import { detectCapabilities, generateDescription, suggestCategories, suggestGoogleAreas, type AreaCandidate } from "@/lib/google-business-profile/recommendations";
import { loadDiscoveryStatus } from "@/lib/website/discovery/store";
import { indexNowView, requestAllView, requestedView } from "@/lib/google-seo/indexing-requests";
import { loadGbpManagement, shootPortalSide } from "@/lib/google-business-profile/overview";
import { customerBusinessName } from "@/lib/google-business-profile/business-name";
import { connectionView } from "@/lib/google-business-profile/service";
import { evaluateChecklist } from "@/lib/google-business-profile/model";
import type { CityRow, GscView, InspectionView, PageView, PreparedBusinessInfo, ReportsPayload, ReportState, SeoDashboardData } from "@/lib/google-seo/types";

const NEW_CITY_DAYS = 14;

/** The inspectionResultLink Google returned — only https links on Search Console's own host. */
function googleInspectionLink(result: Record<string, unknown> | null): string | null {
  const raw = result && typeof result.link === "string" ? result.link : null;
  if (!raw) return null;
  try {
    const u = new URL(raw);
    return u.protocol === "https:" && u.hostname === "search.google.com" && u.pathname.startsWith("/search-console") ? u.toString() : null;
  } catch {
    return null;
  }
}

function inspectionView(r: InspectionRow | undefined, connected: boolean): InspectionView {
  if (!connected) {
    return { key: "unavailable", label: "Connect Search Console", tone: "muted", explanation: "Google indexing status appears after you connect Search Console.", inspectedAt: null, lastCrawlTime: null, googleCanonical: null, userCanonical: null, coverageState: null, nextDueAt: null };
  }
  if (!r || !r.inspected_at) {
    const pending = Boolean(r);
    return {
      key: pending ? "pending" : "not_inspected",
      label: pending ? INSPECTION_LABEL.pending : INSPECTION_LABEL.not_inspected,
      tone: "muted",
      explanation: pending ? "Queued — ShootPortal checks pages gradually to stay within Google’s limits." : "This page hasn’t been checked with Google yet.",
      inspectedAt: null,
      lastCrawlTime: null,
      googleCanonical: null,
      userCanonical: null,
      coverageState: null,
      nextDueAt: r?.next_due_at ?? null,
    };
  }
  const c = classifyInspection(r);
  return {
    key: c.key,
    label: INSPECTION_LABEL[c.key],
    tone: INSPECTION_TONE[c.key],
    explanation: c.explanation,
    inspectedAt: r.inspected_at,
    lastCrawlTime: r.last_crawl_time,
    googleCanonical: r.google_canonical,
    userCanonical: r.user_canonical,
    coverageState: r.coverage_state,
    nextDueAt: r.next_due_at,
    resultLink: googleInspectionLink(r.result),
  };
}

function toPageViews(pages: InventoryPage[], inspections: InspectionRow[], connected: boolean, cityCreated: Map<string, string>, requests: Record<string, string> = {}): PageView[] {
  const byUrl = new Map(inspections.map((r) => [r.url, r]));
  return pages.map((p) => {
    const created = p.city ? cityCreated.get(p.city.slug) : undefined;
    return {
      url: p.url,
      path: p.path,
      type: p.type,
      name: p.name,
      inSitemap: p.inSitemap,
      editHref: p.editHref,
      inspection: inspectionView(byUrl.get(p.url), connected),
      indexingRequestedAt: requestedView(requests[p.url], byUrl.get(p.url)),
      ...(p.city
        ? { city: { ...p.city, isNew: Boolean(created && Date.parse(created) > Date.now() - NEW_CITY_DAYS * 86_400_000) } }
        : {}),
    };
  });
}

function gscView(row: ConnectionRow | null): GscView {
  const configured = searchConsoleConfigured();
  const client = searchConsoleClient();
  const status = row?.status ?? "disconnected";
  const refreshAt = row?.manual_refresh_at ? new Date(Date.parse(row.manual_refresh_at) + MANUAL_REFRESH_COOLDOWN_MIN * 60_000).toISOString() : null;
  return {
    configured,
    status: !configured && (!row || status === "disconnected") ? "unavailable" : status,
    statusReason: row?.status_reason ?? null,
    email: row?.google_email ?? null,
    hasVerifyScope: row ? hasVerifyScope(row) : false,
    property: row?.property_url && row.property_type ? { siteUrl: row.property_url, type: row.property_type, permission: row.permission_level } : null,
    siteOrigin: row?.site_origin ?? null,
    verification: { status: row?.verification_status ?? "none", error: row?.verification_error ?? null, verifiedAt: row?.verified_at ?? null, token: null },
    sitemap: { url: row?.sitemap_url ?? null, status: row?.sitemap_status ?? "none", error: row?.sitemap_error ?? null, submittedAt: row?.sitemap_submitted_at ?? null, info: row?.sitemap_info ?? null },
    sync: {
      lastSyncAt: row?.last_sync_at ?? null,
      latestDataDate: row?.latest_data_date ?? null,
      lastError: row?.last_sync_error ?? null,
      refreshAvailableAt: refreshAt && Date.parse(refreshAt) > Date.now() ? refreshAt : null,
      syncing: Boolean(row?.sync_lock_until && Date.parse(row.sync_lock_until) > Date.now()),
    },
    searchConsoleUrl: searchConsoleUiUrl(row?.property_url ?? null),
    sharedClient: Boolean(client?.sharedWithCalendar),
  };
}

function stateOf(r: ReportResult): ReportState {
  return r.state === "ok" ? "ok" : r.state === "missing" ? "missing" : "error";
}

function rowsBy(r: ReportResult): Map<string, Metrics> {
  const m = new Map<string, Metrics>();
  if (r.state === "ok") for (const row of r.report.rows) m.set(row.keys[0] ?? "", row);
  return m;
}

function strip(m: Metrics & { keys?: string[] }): Metrics {
  return { clicks: m.clicks, impressions: m.impressions, ctr: m.ctr, position: m.position };
}

/** Assemble the reports payload for one range (cache only unless `fetch`). */
export async function buildReports(
  businessId: string,
  row: ConnectionRow,
  pages: PageView[],
  range: RangePair,
  opts: { fetch: boolean }
): Promise<ReportsPayload | null> {
  const prop = propertyRef(row);
  if (!prop) return null;
  const get = (kind: Parameters<typeof getReport>[2], r = range.current) => getReport(businessId, row, kind, r, { fetch: opts.fetch });
  const prev = range.previous;
  const [sumCur, sumPrev, chart, qCur, qPrev, pCur, pPrev, dev] = await Promise.all([
    get("summary"),
    prev ? get("summary", prev) : Promise.resolve<ReportResult>({ state: "missing" }),
    get("chart"),
    get("queries"),
    prev ? get("queries", prev) : Promise.resolve<ReportResult>({ state: "missing" }),
    get("pages"),
    prev ? get("pages", prev) : Promise.resolve<ReportResult>({ state: "missing" }),
    get("devices"),
  ]);

  const firstErr = [sumCur, chart, qCur, pCur, dev].find((r) => r.state === "error") as Extract<ReportResult, { state: "error" }> | undefined;
  const fetchedAts = [sumCur, chart, qCur, pCur, dev].map((r) => (r.state === "ok" ? r.report.fetchedAt : null)).filter((x): x is string => Boolean(x));
  const oldest = fetchedAts.sort()[0] ?? null;
  const stale = Boolean(oldest && Date.parse(oldest) < Date.now() - 26 * 3600_000);

  const summaryCur = sumCur.state === "ok" ? (sumCur.report.rows[0] ? strip(sumCur.report.rows[0]) : { clicks: 0, impressions: 0, ctr: null, position: null }) : null;
  const summaryPrev = sumPrev.state === "ok" ? (sumPrev.report.rows[0] ? strip(sumPrev.report.rows[0]) : { clicks: 0, impressions: 0, ctr: null, position: null }) : null;

  const points =
    chart.state === "ok"
      ? bucketSeries(
          chart.report.rows.map((r) => ({ date: r.keys[0] ?? "", ...strip(r) })),
          { start: range.current.start, end: range.current.end }
        )
      : [];

  const qPrevMap = rowsBy(qPrev);
  const queries =
    qCur.state === "ok"
      ? qCur.report.rows.map((r) => ({ query: r.keys[0] ?? "", cur: strip(r), prev: qPrev.state === "ok" ? qPrevMap.get(r.keys[0] ?? "") ?? null : null }))
      : [];

  const idx = pageIndex(pages.map((p) => ({ url: p.url, path: p.path, type: p.type, name: p.name, inSitemap: p.inSitemap, lastModified: null, editHref: p.editHref })));
  const pPrevMap = rowsBy(pPrev);
  const pageRows =
    pCur.state === "ok"
      ? pCur.report.rows.map((r) => {
          const url = r.keys[0] ?? "";
          const live = idx.get(url) ?? idx.get(url.replace(/\/$/, ""));
          let name = live?.name ?? "";
          if (!name) {
            try {
              name = new URL(url).pathname;
            } catch {
              name = url;
            }
          }
          return { url, name, type: live?.type ?? ("other" as const), live: Boolean(live), cur: strip(r), prev: pPrev.state === "ok" ? pPrevMap.get(url) ?? null : null };
        })
      : [];

  // Service Area cities: exact canonical city page URL ↔ Google page row.
  const curByUrl = rowsBy(pCur);
  const cityRows: CityRow[] = pages
    .filter((p) => p.type === "city" && p.city)
    .map((p) => {
      const cur = curByUrl.get(p.url) ?? curByUrl.get(`${p.url}/`) ?? null;
      const prevM = pPrevMap.get(p.url) ?? pPrevMap.get(`${p.url}/`) ?? null;
      let dataState: CityRow["dataState"] = "unavailable";
      if (pCur.state === "ok") {
        if (cur) dataState = "activity";
        else if (!p.inSitemap) dataState = "not_in_sitemap";
        else if (p.city!.isNew && (p.inspection.key === "not_inspected" || p.inspection.key === "pending" || p.inspection.key === "unknown_to_google" || p.inspection.key === "discovered_not_indexed")) dataState = "awaiting";
        else dataState = "no_activity";
      }
      return {
        slug: p.city!.slug,
        city: p.city!.city,
        stateAbbr: p.city!.stateAbbr,
        url: p.url,
        cur: cur ? strip(cur) : pCur.state === "ok" ? { clicks: 0, impressions: 0, ctr: null, position: null } : null,
        prev: prevM ? strip(prevM) : pPrev.state === "ok" ? { clicks: 0, impressions: 0, ctr: null, position: null } : null,
        dataState,
        inspection: p.inspection,
        localProjects: p.city!.localProjects,
        editHref: p.editHref,
      };
    });

  const latest = row.latest_data_date ?? assumedLatest();
  return {
    range,
    latestDataDate: row.latest_data_date,
    earliestDate: earliestAvailable(latest),
    propertyUrl: prop.siteUrl,
    siteOrigin: prop.origin,
    scopedByFilter: prop.type === "domain",
    summary: { state: stateOf(sumCur), current: summaryCur, previous: summaryPrev, fetchedAt: sumCur.state === "ok" ? sumCur.report.fetchedAt : null },
    chart: { state: stateOf(chart), points, bucket: points.length && points[0]!.date !== points[0]!.endDate ? "week" : "day" },
    queries: { state: stateOf(qCur), rows: queries, truncated: qCur.state === "ok" && qCur.report.truncated },
    pages: { state: stateOf(pCur), rows: pageRows, truncated: pCur.state === "ok" && pCur.report.truncated },
    devices: { state: stateOf(dev), rows: dev.state === "ok" ? dev.report.rows.map((r) => ({ device: (r.keys[0] ?? "").toLowerCase(), ...strip(r) })) : [] },
    cities: { state: stateOf(pCur), rows: cityRows },
    stale,
    errorReason: firstErr?.reason ?? null,
  };
}

/** Per-page detail (chart + queries) for one current page, e.g. a city page. */
export async function buildPageDetail(businessId: string, row: ConnectionRow, pageUrl: string, range: RangePair, fetch: boolean) {
  const [chart, queries] = await Promise.all([
    getReport(businessId, row, pageReportKind("page_chart", pageUrl), range.current, { fetch, pageUrl }),
    getReport(businessId, row, pageReportKind("page_queries", pageUrl), range.current, { fetch, pageUrl }),
  ]);
  return {
    chart: { state: stateOf(chart), points: chart.state === "ok" ? bucketSeries(chart.report.rows.map((r) => ({ date: r.keys[0] ?? "", ...strip(r) })), range.current) : [] },
    queries: { state: stateOf(queries), rows: queries.state === "ok" ? queries.report.rows.map((r) => ({ query: r.keys[0] ?? "", ...strip(r) })) : [], truncated: queries.state === "ok" && queries.report.truncated },
  };
}

async function businessBase(settings: AppSettings): Promise<{ lat: number; lng: number } | null> {
  const zip = (settings.business.postalCode ?? "").trim().slice(0, 5);
  if (!/^\d{5}$/.test(zip)) return null;
  const raw = await createServiceClient();
  const { data } = await raw.from("zip_codes").select("latitude, longitude").eq("zip", zip).maybeSingle();
  const r = data as { latitude: number; longitude: number } | null;
  return r ? { lat: r.latitude, lng: r.longitude } : null;
}

async function prepareBusinessInfo(
  businessId: string,
  settings: AppSettings,
  scope: WebsiteScope,
  pages: InventoryPage[],
  portfolio: SitePortfolioProject[],
  profile: BusinessProfileRecord
): Promise<PreparedBusinessInfo> {
  const serviceRows = await listBusinessServices(businessId, { activeOnly: true });
  const services = siteServicesFromRows(serviceRows);
  const view = buildSiteView({ website: settings.website, business: siteBusinessFromSettings(settings), services, portfolio, links: { clientLogin: "/login", request: "/request" } });
  const b = settings.business;
  const caps = detectCapabilities(services, `${b.tagline} ${settings.website.intro}`);
  const cities = settings.website.serviceAreas.enabled ? settings.website.serviceAreas.cities.filter((c) => c.enabled) : [];
  const localByslug = new Map(pages.filter((p) => p.city).map((p) => [p.city!.slug, p.city!.localProjects]));
  const areas: AreaCandidate[] = cities.map((c) => ({ slug: c.slug, city: c.city, stateAbbr: c.stateAbbr, stateName: c.stateName, lat: c.lat, lng: c.lng, localProjects: localByslug.get(c.slug) ?? 0, createdAt: c.createdAt }));
  const suggestion = suggestGoogleAreas(areas, await businessBase(settings).catch(() => null));
  const chosenSlugs = profile.wizard.areaSlugs ?? suggestion.picked.map((a) => a.slug);
  const chosenCities = chosenSlugs.map((s) => areas.find((a) => a.slug === s)).filter((a): a is AreaCandidate => Boolean(a));
  const region = [b.city, b.state].filter(Boolean).join(", ");
  // The customer's own name — never the platform brand left in default-branded settings.
  const name = customerBusinessName({ settingsName: b.businessName, portalName: b.portalName, tenantName: scope.tenantName });
  const origin = scope.origin;
  const media = portfolio
    .filter((p) => p.cover)
    .slice(0, 12)
    .map((p) => ({ title: p.title, imageUrl: origin && p.cover ? (p.cover.mediumUrl.startsWith("http") ? p.cover.mediumUrl : `${origin}${p.cover.mediumUrl}`) : "", projectUrl: origin ? `${origin}/portfolio/${p.slug}` : null }))
    .filter((m) => m.imageUrl);
  return {
    name,
    phone: b.phoneNumber || "",
    email: b.primaryContactEmail || b.supportEmail || "",
    website: scope.published ? origin : null,
    address: b.addressLine1 ? { line1: b.addressLine1, line2: b.addressLine2 || "", city: b.city || "", state: b.state || "", postalCode: b.postalCode || "" } : null,
    ownDescription: settings.website.intro || b.tagline || "",
    generatedDescription: generateDescription({ businessName: name, caps, cities: chosenCities.length ? chosenCities : areas.slice(0, 3), region, ownBlurb: b.tagline }),
    caps: [...caps],
    categories: suggestCategories(caps),
    areas,
    suggestedAreaSlugs: suggestion.picked.map((a) => a.slug),
    areaBasis: suggestion.basis,
    areaOverflow: suggestion.overflow,
    services: view.allServices.map((s) => ({ name: s.name, description: s.description, priceLabel: s.priceLabel })),
    logoUrl: b.logoUrl && !/shootportal/i.test(b.logoUrl) ? b.logoUrl : null,
    media,
  };
}

export async function loadSeoDashboard(businessId: string): Promise<SeoDashboardData> {
  const settings = await getAppSettings(businessId);
  const scope = await loadWebsiteScope(businessId, settings);
  const { pages: inventory, portfolio } = await loadPageInventory(scope, settings);

  let setupRequired = false;
  let row: ConnectionRow | null = null;
  let profile: BusinessProfileRecord = EMPTY_PROFILE;
  let inspections: InspectionRow[] = [];
  try {
    [row, profile] = await Promise.all([loadConnection(businessId), loadBusinessProfile(businessId)]);
    if (row) row = await reconcileWebsiteAddress(businessId, row, scope);
    if (row?.property_url) inspections = await loadInspections(businessId);
  } catch (e) {
    if (e instanceof SeoSetupRequiredError) setupRequired = true;
    else throw e;
  }

  const gsc = gscView(row);
  const connected = gsc.status === "connected" || gsc.status === "limited";
  const cityCreated = new Map(settings.website.serviceAreas.cities.map((c) => [c.slug, c.createdAt]));
  const pages = toPageViews(inventory, connected ? inspections.filter((r) => r.property_url === row?.property_url) : [], connected, cityCreated, profile.indexingRequests);
  const discovery = await loadDiscoveryStatus(businessId);

  let reports: ReportsPayload | null = null;
  if (row && connected) {
    const pair = rangeFor(row, { preset: "28d" });
    if (!("error" in pair)) reports = await buildReports(businessId, row, pages, pair, { fetch: false });
  }

  const prepared = await prepareBusinessInfo(businessId, settings, scope, inventory, portfolio, profile);
  // Connected Business Profile (cache only — never calls Google on page load). Any failure falls
  // back to the manual experience instead of breaking the page.
  const manage = await loadGbpManagement(businessId, prepared, profile.wizard).catch((err) => {
    console.error("[gbp] overview failed", err instanceof Error ? err.message.slice(0, 160) : "error");
    const sp = shootPortalSide(prepared, profile.wizard);
    return {
      connection: connectionView(null, false, businessId),
      sp,
      profile: null,
      profileStale: false,
      sync: [],
      checklist: evaluateChecklist({ profile: null, sp, media: null, manual: profile.wizard.checklist }),
      recommendations: [],
      reviewsSummary: null,
      photoSuggestion: null,
      changes: [],
    };
  });
  const website = {
    origin: scope.origin,
    hostedOrigin: scope.hostedOrigin,
    published: scope.published,
    customDomainConnected: scope.customDomainConnected,
    verificationSupported: scope.verification.ok,
    verificationBlockedReason: scope.verification.ok ? null : scope.verification.reason,
    sitemapUrl: scope.published && scope.origin ? sitemapUrlFor(scope.origin) : null,
    robotsUrl: scope.published && scope.origin ? `${scope.origin}/robots.txt` : null,
  };
  const adviceInput = {
    website,
    gsc,
    gbp: { profileUrl: profile.profileUrl, reviewUrl: profile.reviewUrl, checklist: profile.wizard.checklist, setupConfirmed: Boolean(profile.setupConfirmedAt) },
    serviceAreasEnabled: settings.website.serviceAreas.enabled,
    cityCount: inventory.filter((p) => p.type === "city").length,
    publicProjects: portfolio.length,
    pages,
    reports,
  };
  return {
    setupRequired,
    website,
    gsc,
    gbp: {
      profileUrl: profile.profileUrl,
      reviewUrl: profile.reviewUrl,
      wizard: profile.wizard,
      setupConfirmedAt: profile.setupConfirmedAt,
      verificationConfirmedAt: profile.verificationConfirmedAt,
      prepared,
      manage,
    },
    checklist: buildSetupChecklist(adviceInput),
    pages,
    recommendations: visibleRecommendations(
      [
        ...buildRecommendations(adviceInput),
        // Connected Business Profile findings (from cached Google data; same deterministic rules).
        ...manage.recommendations.map((r) => ({
          id: r.id,
          severity: r.kind === "issue" ? ("important" as const) : ("opportunity" as const),
          category: "local" as const,
          title: r.title,
          body: r.body,
          action: r.action ? { label: r.action.label, target: "gbp" as const } : null,
          dismissible: r.kind !== "issue",
        })),
      ],
      profile.dismissed
    ),
    dismissed: profile.dismissed,
    reports,
    indexNow: indexNowView(discovery, scope.published),
    requestAll: requestAllView(profile.allRequestedAt),
  };
}

/** Pages for API routes that need the current inventory (manual inspection, reports). */
export async function loadPagesForApi(businessId: string, row: ConnectionRow | null, requests: Record<string, string> = {}): Promise<{ scope: WebsiteScope; inventory: InventoryPage[]; pages: PageView[] }> {
  const settings = await getAppSettings(businessId);
  const scope = await loadWebsiteScope(businessId, settings);
  const { pages: inventory } = await loadPageInventory(scope, settings);
  const connected = Boolean(row && (row.status === "connected" || row.status === "limited"));
  const inspections = connected ? await loadInspections(businessId) : [];
  const cityCreated = new Map(settings.website.serviceAreas.cities.map((c) => [c.slug, c.createdAt]));
  return { scope, inventory, pages: toPageViews(inventory, inspections.filter((r) => r.property_url === row?.property_url), connected, cityCreated, requests) };
}

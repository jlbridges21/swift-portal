/**
 * The business website as SEO & Visibility sees it: its canonical origin (the same rule
 * robots.txt / sitemap.xml / canonical tags use), whether it is published, and the inventory of
 * public pages (names, types, editor links). Read-only; reuses the website builder's own loaders.
 */
import { getAppSettings, type AppSettings } from "@/lib/app-settings";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { getBusinessPortalOrigin, getBusinessSubdomainOrigin } from "@/lib/portal-url";
import { getPlatformRootDomain } from "@/lib/site-metadata";
import { loadWebsiteDomainSummary, publicPortfolioPlaces } from "@/lib/website/server";
import { loadSitePortfolio } from "@/lib/website/portfolio-server";
import { websiteSitemapUrls } from "@/lib/website/metadata-routes";
import { serviceAreaIndexing, projectsInCity } from "@/lib/website/local-pages";
import type { SitePortfolioProject } from "@/lib/website/view";
import { EDITOR_ANCHOR_HREFS } from "@/lib/google-seo/editor-links";
import { normalizeOrigin, verificationTarget, type VerificationTarget } from "@/lib/google-seo/property";

export type WebsiteScope = {
  businessId: string;
  slug: string;
  /** Canonical public origin ("https://www.example.com"), or null when it can't be determined. */
  origin: string | null;
  /** ShootPortal-hosted address ({slug}.shootportal.app). */
  hostedOrigin: string | null;
  published: boolean;
  customDomainConnected: boolean;
  websiteDomain: string | null;
  verification: VerificationTarget;
  businessActive: boolean;
  /** The tenant's own business name (businesses.name) — never the platform brand. */
  tenantName: string | null;
};

export async function loadWebsiteScope(businessId: string, settings?: AppSettings): Promise<WebsiteScope> {
  const db = await createTenantServiceClient(businessId);
  const [s, domain, { data: b }] = await Promise.all([
    settings ? Promise.resolve(settings) : getAppSettings(businessId),
    loadWebsiteDomainSummary(businessId),
    db.raw
      .from("businesses")
      .select("slug, name, status, deleted_at, custom_domain, custom_domain_status, custom_domain_vercel_verified, custom_domain_misconfigured")
      .eq("id", businessId)
      .maybeSingle(),
  ]);
  const row = (b ?? null) as
    | { slug: string; name?: string | null; status: string; deleted_at: string | null; custom_domain: string | null; custom_domain_status: string | null; custom_domain_vercel_verified: boolean | null; custom_domain_misconfigured: boolean | null }
    | null;
  const slug = row?.slug ?? "";
  const portalOrigin = row ? getBusinessPortalOrigin(row) : null;
  const canonical = domain.connected && domain.domain ? `https://${domain.domain}` : portalOrigin;
  const origin = normalizeOrigin(canonical);
  const hostedOrigin = slug ? normalizeOrigin(getBusinessSubdomainOrigin(slug)) : null;
  const businessActive = Boolean(row && row.status === "active" && !row.deleted_at);
  return {
    businessId,
    slug,
    origin,
    hostedOrigin,
    published: businessActive && (s.website.launched || domain.connected),
    customDomainConnected: Boolean(origin && hostedOrigin && origin !== hostedOrigin),
    websiteDomain: domain.domain,
    verification: verificationTarget({ origin, businessSlug: slug, platformRoot: getPlatformRootDomain() }),
    businessActive,
    tenantName: row?.name?.trim() || null,
  };
}

export type PageType = "home" | "services" | "about" | "faq" | "service_areas" | "city" | "portfolio" | "project" | "contact" | "request" | "other";

export const PAGE_TYPE_LABEL: Record<PageType, string> = {
  home: "Homepage",
  services: "Services",
  about: "About",
  faq: "FAQ",
  service_areas: "Service Areas",
  city: "City page",
  portfolio: "Portfolio",
  project: "Project",
  contact: "Contact",
  request: "Request form",
  other: "Other",
};

export type InventoryPage = {
  url: string;
  path: string;
  type: PageType;
  name: string;
  /** In sitemap.xml and indexable. */
  inSitemap: boolean;
  /** lastModified from the sitemap, when real. */
  lastModified: string | null;
  /** Website editor deep link. */
  editHref: string;
  city?: { slug: string; city: string; stateAbbr: string; localProjects: number; indexable: boolean; hasHero: boolean; hasLocalInfo: boolean };
};

export function pageTypeForPath(path: string): PageType {
  if (path === "/" || path === "") return "home";
  if (path === "/services") return "services";
  if (path === "/about") return "about";
  if (path === "/faq") return "faq";
  if (path === "/service-areas") return "service_areas";
  if (path.startsWith("/service-areas/")) return "city";
  if (path === "/portfolio") return "portfolio";
  if (path.startsWith("/portfolio/")) return "project";
  if (path === "/contact") return "contact";
  if (path === "/request") return "request";
  return "other";
}

const EDITOR_ANCHORS = EDITOR_ANCHOR_HREFS;

function editHrefFor(type: PageType): string {
  switch (type) {
    case "city":
    case "service_areas":
      return EDITOR_ANCHORS.serviceAreas;
    case "faq":
      return EDITOR_ANCHORS.faq;
    case "about":
      return EDITOR_ANCHORS.about;
    case "portfolio":
    case "project":
      return EDITOR_ANCHORS.portfolio;
    case "services":
      return EDITOR_ANCHORS.homepage;
    case "contact":
    case "request":
      return EDITOR_ANCHORS.contact;
    default:
      return EDITOR_ANCHORS.advanced;
  }
}

/**
 * Every current public page of the published website (canonical URLs only). Template-only city
 * pages kept out of the sitemap still appear (inSitemap: false) so the Service Area report can
 * explain them; drafts, previews, private projects and portal routes never appear.
 */
export async function loadPageInventory(scope: WebsiteScope, settings?: AppSettings): Promise<{ pages: InventoryPage[]; portfolio: SitePortfolioProject[] }> {
  if (!scope.origin || !scope.published) return { pages: [], portfolio: [] };
  const origin = scope.origin;
  const s = settings ?? (await getAppSettings(scope.businessId));
  const [sitemap, rawPortfolio] = await Promise.all([
    websiteSitemapUrls(scope.businessId, origin),
    loadSitePortfolio(scope.businessId, "public", s.portfolio),
  ]);
  const portfolio = publicPortfolioPlaces(rawPortfolio, s.website);
  const inSitemap = new Map(sitemap.map((u) => [u.url, u]));
  const projectTitle = new Map(portfolio.map((p) => [p.slug, p.title]));
  const areas = s.website.serviceAreas;
  const enabledCities = areas.enabled ? areas.cities.filter((c) => c.enabled) : [];
  const indexing = serviceAreaIndexing(areas, portfolio);
  const pages: InventoryPage[] = [];
  const seen = new Set<string>();

  for (const u of sitemap) {
    let path = "/";
    try {
      path = new URL(u.url).pathname.replace(/\/+$/, "") || "/";
    } catch {
      continue;
    }
    const type = pageTypeForPath(path);
    if (type === "city") continue; // added below with city detail
    let name = PAGE_TYPE_LABEL[type];
    if (type === "project") name = projectTitle.get(path.slice("/portfolio/".length)) ?? "Project";
    pages.push({
      url: u.url,
      path,
      type,
      name,
      inSitemap: true,
      lastModified: u.lastModified ? u.lastModified.toISOString() : null,
      editHref: editHrefFor(type),
    });
    seen.add(u.url);
  }

  for (const c of enabledCities) {
    const url = `${origin}/service-areas/${c.slug}`;
    if (seen.has(url)) continue;
    const idx = indexing.get(c.slug);
    const sm = inSitemap.get(url);
    pages.push({
      url,
      path: `/service-areas/${c.slug}`,
      type: "city",
      name: `${c.city}, ${c.stateAbbr}`,
      inSitemap: Boolean(sm),
      lastModified: sm?.lastModified ? sm.lastModified.toISOString() : null,
      editHref: editHrefFor("city"),
      city: {
        slug: c.slug,
        city: c.city,
        stateAbbr: c.stateAbbr,
        localProjects: projectsInCity(portfolio, c).length,
        indexable: idx?.indexable ?? true,
        hasHero: Boolean(c.heroImageMedia || c.heroImageUrl.trim()),
        hasLocalInfo: Boolean(c.localInfo.trim()),
      },
    });
  }
  return { pages, portfolio };
}

/** Path → page lookup for mapping Google's page URLs onto current pages. */
export function pageIndex(pages: InventoryPage[]): Map<string, InventoryPage> {
  const m = new Map<string, InventoryPage>();
  for (const p of pages) {
    m.set(p.url, p);
    m.set(p.url.replace(/\/$/, ""), p);
    if (p.path === "/") m.set(p.url.endsWith("/") ? p.url : `${p.url}/`, p);
  }
  return m;
}

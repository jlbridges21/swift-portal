/**
 * Load one Business Website the way its public pages see it — without a request (used by the
 * sitemap's lastmod lookup and the IndexNow worker). Same eligibility rules as the public routes:
 * an active, non-deleted business whose website is launched (or whose Business Website domain is
 * connected). The canonical origin is the connected Business Website domain, else the portal
 * address — the same choice siteMetadata/resolveSeoHost make.
 */
import { getAppSettings } from "@/lib/app-settings";
import { listBusinessServices } from "@/lib/business-services";
import { getBusinessPortalOriginById } from "@/lib/portal-url";
import { createServiceClient } from "@/lib/supabase/server";
import { loadSitePortfolio } from "@/lib/website/portfolio-server";
import { loadWebsiteDomainSummary, publicPortfolioPlaces, siteBusinessFromSettings, siteServicesFromRows } from "@/lib/website/server";
import { buildSiteView } from "@/lib/website/view";
import type { DiscoverySite } from "@/lib/website/discovery/pages";

export type DiscoveryLoad = { live: true; site: DiscoverySite; hostname: string } | { live: false; reason: "inactive" | "not_launched" | "bad_origin" };

export async function loadDiscoverySite(businessId: string): Promise<DiscoveryLoad> {
  const db = await createServiceClient();
  const { data: biz } = await db.from("businesses").select("id, status, deleted_at").eq("id", businessId).maybeSingle();
  const b = biz as { status?: string; deleted_at?: string | null } | null;
  if (!b || b.status !== "active" || b.deleted_at) return { live: false, reason: "inactive" };
  const [settings, domain] = await Promise.all([getAppSettings(businessId), loadWebsiteDomainSummary(businessId)]);
  if (!settings.website.launched && !domain.connected) return { live: false, reason: "not_launched" };
  const canonicalOrigin = domain.connected && domain.domain ? `https://${domain.domain}` : await getBusinessPortalOriginById(businessId);
  let hostname = "";
  try {
    const u = new URL(canonicalOrigin);
    if (u.protocol !== "https:") return { live: false, reason: "bad_origin" };
    hostname = u.hostname;
  } catch {
    return { live: false, reason: "bad_origin" };
  }
  const [rows, portfolioRaw] = await Promise.all([
    listBusinessServices(businessId, { activeOnly: true }),
    loadSitePortfolio(businessId, "public", settings.portfolio),
  ]);
  const serviceInputs = siteServicesFromRows(rows);
  const view = buildSiteView({
    website: settings.website,
    business: siteBusinessFromSettings(settings),
    services: serviceInputs,
    portfolio: publicPortfolioPlaces(portfolioRaw, settings.website),
    links: { clientLogin: "/login", request: "/request" },
  });
  return { live: true, hostname, site: { businessId, settings, view, serviceInputs, canonicalOrigin } };
}

/**
 * robots.txt / sitemap.xml for Business Websites.
 *
 * Those two routes are excluded from the proxy (no host headers), so the host is resolved here
 * directly. Only the canonical website host — the Business Website domain when connected, else
 * the client portal address — gets website robots rules and a sitemap. Other hosts serving the
 * same pages mark them noindex + canonical (see siteMetadata) so the site is never indexed twice.
 */
import { headers } from "next/headers";
import { getAppSettings } from "@/lib/app-settings";
import { normalizeHostname, resolveRequestHost } from "@/lib/host-resolution";
import { getBusinessPortalOrigin } from "@/lib/portal-url";
import { loadWebsiteDomainSummary } from "@/lib/website/server";
import { placeFacts } from "@/lib/geo/place-facts";
import { websitePages } from "@/lib/website/discovery/pages";
import { loadDiscoverySite } from "@/lib/website/discovery/site";
import { loadContentChangedAt } from "@/lib/website/discovery/store";

export type TenantSeoHost =
  | { kind: "platform" }
  | { kind: "tenant_private" }
  /** A live website served on a non-canonical host (portal address once a website domain is connected). */
  | { kind: "website_alias"; origin: string; businessId: string }
  | { kind: "website"; origin: string; businessId: string };

export async function resolveSeoHost(): Promise<TenantSeoHost> {
  const h = await headers();
  const hostname = normalizeHostname(h.get("x-forwarded-host") || h.get("host"));
  const resolution = await resolveRequestHost({ hostname, pathname: "/", pathCookie: null });
  if (resolution.kind !== "tenant" || !resolution.business) return { kind: "platform" };
  const b = resolution.business;
  // Property website domains keep their existing behavior.
  if (resolution.source === "listing_domain") return { kind: "platform" };
  if (b.status !== "active" || b.deleted_at) return { kind: "tenant_private" };
  const settings = await getAppSettings(b.id);
  const domain = await loadWebsiteDomainSummary(b.id);
  const live = settings.website.launched || resolution.source === "website_domain";
  if (!live) return { kind: "tenant_private" };
  const canonical = domain.connected && domain.domain ? `https://${domain.domain}` : getBusinessPortalOrigin(b);
  let canonicalHost = "";
  try {
    canonicalHost = new URL(canonical).hostname;
  } catch {
    return { kind: "tenant_private" };
  }
  // Duplicate host: pages stay crawlable so search engines can see their noindex + canonical tag
  // and consolidate onto the canonical domain; no sitemap is offered here.
  if (canonicalHost !== hostname) return { kind: "website_alias", origin: canonical, businessId: b.id };
  return { kind: "website", origin: canonical, businessId: b.id };
}

/**
 * Sitemap entries for a live Business Website: the same page inventory the IndexNow worker uses
 * (websitePages), every enabled city page included. <lastmod> is the last time that page's public
 * content changed (recorded by the discovery worker); before the first sweep it falls back to the
 * project publish date / city edit date, and is omitted when unknown — never "now".
 */
export async function websiteSitemapUrls(businessId: string, origin: string): Promise<{ url: string; lastModified?: Date; priority: number }[]> {
  const load = await loadDiscoverySite(businessId);
  if (!load.live) return [];
  const [pages, changed] = await Promise.all([Promise.resolve(websitePages(load.site, placeFacts)), loadContentChangedAt(businessId, origin)]);
  return pages.map((p) => {
    const iso = changed?.get(p.path) ?? p.fallbackLastModified;
    const d = iso ? new Date(iso) : null;
    return { url: `${origin}${p.path === "/" ? "/" : p.path}`, priority: p.priority, ...(d && Number.isFinite(d.getTime()) && d.getTime() > 0 ? { lastModified: d } : {}) };
  });
}

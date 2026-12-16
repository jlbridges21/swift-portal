import type { MetadataRoute } from "next";
import { getCanonicalSiteUrl } from "@/lib/site-metadata";
import { getPublicHostContext } from "@/lib/host-resolution";
import { resolveSeoHost } from "@/lib/website/metadata-routes";

/**
 * On tenant hosts: disallow indexing (client portals should not rank as ShootPortal).
 * On platform apex: allow marketing routes; block app surfaces.
 *
 * Previously: no robots.ts / sitemap.ts existed — tenants and platform shared default
 * crawlability with no explicit disallow for /admin or /dashboard.
 */
export default async function robots(): Promise<MetadataRoute.Robots> {
  const host = await getPublicHostContext();
  const canonical = getCanonicalSiteUrl();

  // Business Website on its canonical host: the public pages are meant to be found.
  const seo = await resolveSeoHost().catch(() => ({ kind: "platform" as const }));
  // One rule group for every crawler: search crawlers (Googlebot, Bingbot, OAI-SearchBot,
  // PerplexityBot…) read "*". No crawler-specific groups are added, so the platform's existing
  // stance on AI-training crawlers is unchanged.
  const websiteDisallow = ["/admin", "/dashboard", "/api/", "/login", "/auth/", "/b/", "/photo/", "/folder/", "/view/", "/v/", "/embed/", "/shared/", "/pay/", "/sign/", "/w9", "/staff", "/billing", "/onboarding", "/request/thank-you", "/site/"];
  if (seo.kind === "website") {
    return {
      rules: { userAgent: "*", allow: ["/", "/api/public/portfolio/"], disallow: websiteDisallow },
      sitemap: `${seo.origin}/sitemap.xml`,
      host: seo.origin.replace(/^https?:\/\//, ""),
    };
  }
  if (seo.kind === "website_alias") {
    return { rules: { userAgent: "*", allow: ["/", "/api/public/portfolio/"], disallow: websiteDisallow } };
  }

  // Tenant host without a live website (robots.txt bypasses the proxy, so the host headers above
  // aren't set here — resolveSeoHost resolved it directly). Never the platform's rules/sitemap.
  if (host.kind === "tenant" || seo.kind === "tenant_private") {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin",
        "/dashboard",
        "/platform",
        "/api",
        "/billing",
        "/onboarding",
        // Partner app only. A bare "/partner" prefix would also block the /partners
        // marketing page, so match the exact path and its subpaths.
        "/partner$",
        "/partner/",
        "/b/",
        "/w9",
        "/staff",
        "/view/",
        "/finish-setup",
        "/auth/",
      ],
    },
    sitemap: `${canonical}/sitemap.xml`,
    host: canonical.replace(/^https?:\/\//, ""),
  };
}

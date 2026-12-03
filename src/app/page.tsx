import type { Metadata } from "next";
import { BrandProvider } from "@/components/brand/brand-provider";
import { AuthFragmentHandler } from "@/components/auth/auth-fragment-handler";
import { PlatformLanding } from "@/components/landing/platform-landing";
import { LandingPage } from "@/components/landing/landing-page";
import { TenantUnavailable } from "@/components/public/tenant-unavailable";
import { MarketingRoot } from "@/components/marketing/marketing-root";
import { getAppSettings } from "@/lib/app-settings";
import { getPortalBrandFromSettings } from "@/lib/portal-brand";
import { getPublicHostContext, isActivePublicTenant } from "@/lib/host-resolution";
import { platformPortalBrand, publicHostBrand } from "@/lib/public-host-chrome";
import {
  assertActivePlanKey,
  listPublicPlans,
  resolvePlanTrialDays,
  FALLBACK_TRIAL_DAYS,
} from "@/lib/entitlements";
import { loadResolvedLandingPage } from "@/lib/resolve-landing-page";
import { marketingPageMetadata } from "@/lib/marketing";
import { SITE } from "@/lib/site-metadata";
import { SiteHome } from "@/components/website/site-home";
import { StandaloneLaunchRedirect } from "@/components/pwa/standalone-launch-redirect";
import { SiteNavProvider } from "@/components/website/site-ui";
import { loadPublicSite, siteMetadata, type PublicSite } from "@/lib/website/server";
import { businessLd, jsonLdScript, websiteLd } from "@/lib/website/structured-data";
import { publishedVerificationTokens } from "@/lib/google-seo/verification-tokens";

/** The Business Website is live on this host (or this IS the Business Website domain). */
async function liveWebsite(): Promise<PublicSite | null> {
  const site = await loadPublicSite();
  if (!site) return null;
  return site.settings.website.launched || site.onWebsiteDomain ? site : null;
}

function websiteJsonLd(site: PublicSite): string {
  return jsonLdScript([businessLd(site), websiteLd(site)]);
}

/**
 * Host resolution (`getPublicHostContext`) reads request headers, so this shared `/`
 * route cannot be statically generated or ISR'd without splitting tenant vs platform
 * onto different entry points. Doing that would risk serving the wrong landing.
 * Keep force-dynamic; marketing weight is deferred via dynamic() on ProductDemo.
 */
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const host = await getPublicHostContext();
  if (isActivePublicTenant(host)) {
    const site = await liveWebsite();
    if (site) {
      const meta = siteMetadata(site, { path: "/" });
      // Google Search Console ownership (SEO & Visibility): only this business's own validated
      // tokens, only on its canonical homepage — never on shared or fallback hosts.
      const tokens = site.isCanonicalHost ? await publishedVerificationTokens(site.businessId, site.canonicalOrigin) : [];
      return tokens.length ? { ...meta, verification: { ...meta.verification, google: tokens } } : meta;
    }
  }
  if (isActivePublicTenant(host) || (host.kind === "tenant" && host.businessId)) {
    const { metadata } = await publicHostBrand();
    return metadata;
  }
  // Platform homepage only (tenants return above). SITE.description stays the tenant fallback.
  return marketingPageMetadata({
    title: `${SITE.name}: Website, Booking, Delivery & Payments for Media Businesses`,
    description:
      "Your website and local SEO pages, Instant Booking, client portal, video review, delivery, payments, and property websites you can sell, in one $29/month plan for real estate photographers and drone pilots.",
    path: "/",
  });
}

export default async function HomePage() {
  const host = await getPublicHostContext();

  if (host.kind === "tenant" && host.businessId && host.status !== "active") {
    const { brand } = await publicHostBrand();
    return (
      <BrandProvider brand={brand}>
        <AuthFragmentHandler />
        <TenantUnavailable />
      </BrandProvider>
    );
  }

  if (isActivePublicTenant(host) && host.businessId) {
    const site = await liveWebsite();
    if (site) {
      const brand = { ...getPortalBrandFromSettings(site.settings), name: site.view.business.name };
      // A real box outermost: Next scrolls a new page to its first visible element, and
      // BrandProvider's <style> + display:contents wrapper are zero-size, so clicking the logo
      // from another page landed at the bottom of the home page (the toaster after it).
      return (
        <div className="site-route-root">
          <BrandProvider brand={brand}>
            {site.onWebsiteDomain ? null : <StandaloneLaunchRedirect />}
            <AuthFragmentHandler />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: websiteJsonLd(site) }} />
            <SiteNavProvider preview={false}>
              <SiteHome view={site.view} />
            </SiteNavProvider>
          </BrandProvider>
        </div>
      );
    }
    // Classic Client Landing Page — kept until the business publishes its new website.
    const settings = await getAppSettings(host.businessId);
    const { page, businessName } = await loadResolvedLandingPage(host.businessId, settings);
    const brand = {
      ...getPortalBrandFromSettings(settings),
      name: businessName || settings.business.businessName,
    };
    return (
      <div className="site-route-root">
        <BrandProvider brand={brand}>
          <StandaloneLaunchRedirect />
          <AuthFragmentHandler />
          <LandingPage brand={brand} page={page} />
        </BrandProvider>
      </div>
    );
  }

  // Independent queries: run in parallel to cut server response time on the marketing homepage.
  const [studioResult, plansResult] = await Promise.allSettled([assertActivePlanKey("studio"), listPublicPlans()]);

  let trialDays = FALLBACK_TRIAL_DAYS;
  if (studioResult.status === "fulfilled") {
    trialDays = resolvePlanTrialDays(studioResult.value, "platform_landing");
  } else {
    console.warn("[landing] could not load studio trial_days — using fallback", studioResult.reason);
  }

  let plans: Awaited<ReturnType<typeof listPublicPlans>> = [];
  if (plansResult.status === "fulfilled") {
    plans = plansResult.value;
  } else {
    console.warn("[landing] could not load public plans", plansResult.reason);
  }

  // MarketingRoot is outermost, matching the (marketing) layout. Next scrolls a new page to its
  // first visible element; with BrandProvider's zero-size wrapper directly in <body>, that was
  // the toaster after it at the bottom of the page, so returning to / landed at the bottom.
  return (
    <MarketingRoot>
      <BrandProvider brand={platformPortalBrand()}>
        <AuthFragmentHandler />
        <PlatformLanding trialDays={trialDays} plans={plans} />
      </BrandProvider>
    </MarketingRoot>
  );
}

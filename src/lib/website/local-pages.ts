/**
 * Service Area city pages — page model builder (client-safe; used by the public route on the
 * server and by the editor's live preview). Theme components receive the finished model, so the
 * copy library never ships to website visitors' browsers.
 */
import { deterministicCopy, withBusinessName } from "@/lib/website/local-content/generate";
import { haversine } from "@/lib/website/local-geo";
import {
  cityLabel,
  type WebsiteServiceAreaCity,
  type WebsiteServiceAreas,
} from "@/lib/website/local-settings";
import type { WebsiteSettings } from "@/lib/website/settings";
import type { SiteAreaSummary, SiteFaqItem, SiteMediaUrls, SitePortfolioProject, SiteService, SiteServiceInput, SiteView } from "@/lib/website/view";
import { PUBLIC_SITE_MEDIA_URLS } from "@/lib/website/view";

export type SiteServiceAreaPage = {
  slug: string;
  href: string;
  city: string;
  stateAbbr: string;
  stateName: string;
  cityState: string;
  /** Census internal point — shown as a small typographic detail, never as an address. */
  coords: { lat: number; lng: number } | null;
  headline: string;
  heroText: string;
  heroImage: { url: string; alt: string } | null;
  /** Business-written body, or the generated introduction + supporting paragraphs. */
  paragraphs: string[];
  /** Business-written local details (never generated). */
  localInfo: string[];
  benefits: { title: string; text: string }[];
  servicesHeading: string;
  servicesIntro: string;
  services: SiteService[];
  portfolio: {
    /** Published projects whose property is in this city. */
    local: SitePortfolioProject[];
    /** Featured work from anywhere (fills the section; never labeled as local). */
    other: SitePortfolioProject[];
    heading: string;
    text: string;
    moreHeading: string;
  } | null;
  faq: SiteFaqItem[];
  cta: { heading: string; text: string; label: string };
  nearby: SiteAreaSummary[];
  nearbyHeading: string;
  seo: { title: string; description: string; indexable: boolean };
};

/** Normalized "city|ST" for matching project addresses to service areas. */
export function placeKey(city: string, stateAbbr: string): string {
  return `${city
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\bsaint\b/g, "st")
    .replace(/\bmount\b/g, "mt")
    .replace(/\bfort\b/g, "ft")
    .replace(/[^a-z0-9]+/g, "")}|${stateAbbr.toUpperCase()}`;
}

export function projectsInCity(portfolio: SitePortfolioProject[], city: Pick<WebsiteServiceAreaCity, "city" | "stateAbbr">): SitePortfolioProject[] {
  const key = placeKey(city.city, city.stateAbbr);
  return portfolio.filter((p) => p.place && placeKey(p.place.city, p.place.stateAbbr) === key);
}

// ---------------------------------------------------------------------------
// Indexing safeguard
// ---------------------------------------------------------------------------

/**
 * How many template-only city pages a business can have in search results. Pages with something
 * genuinely local (the business's own words, local details, a city photo or local portfolio work)
 * are always indexable. Past this number, additional template-only pages stay on the website for
 * visitors but are marked noindex and left out of the sitemap until the business adds local
 * content — so a long list of near-identical pages never goes to search engines.
 */
export const TEMPLATE_ONLY_INDEX_LIMIT = 12;

export type CityIndexReason = "custom" | "local-info" | "photo" | "local-work" | "template";

export function citySignals(c: WebsiteServiceAreaCity, localWork: number): CityIndexReason[] {
  const out: CityIndexReason[] = [];
  if (c.body.trim().length >= 160 || (c.headline.trim() && c.body.trim())) out.push("custom");
  if (c.localInfo.trim().length >= 80) out.push("local-info");
  if (c.heroImageMedia || c.heroImageUrl) out.push("photo");
  if (localWork > 0) out.push("local-work");
  return out;
}

/** slug → indexable, for every enabled city. */
export function serviceAreaIndexing(areas: WebsiteServiceAreas, portfolio: SitePortfolioProject[]): Map<string, { indexable: boolean; reasons: CityIndexReason[] }> {
  const out = new Map<string, { indexable: boolean; reasons: CityIndexReason[] }>();
  let templateOnly = 0;
  const ordered = [...areas.cities].filter((c) => c.enabled).sort((a, b) => a.createdAt.localeCompare(b.createdAt) || a.slug.localeCompare(b.slug));
  for (const c of ordered) {
    const reasons = citySignals(c, projectsInCity(portfolio, c).length);
    if (reasons.length) {
      out.set(c.slug, { indexable: true, reasons });
    } else {
      templateOnly += 1;
      out.set(c.slug, { indexable: templateOnly <= TEMPLATE_ONLY_INDEX_LIMIT, reasons: ["template"] });
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Page model
// ---------------------------------------------------------------------------

function paragraphs(text: string): string[] {
  return text
    .split(/\n\s*\n|\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/** The services shown on one city page (catalog order, city overrides applied, prices never changed). */
export function cityServices(view: SiteView, city: WebsiteServiceAreaCity): SiteService[] {
  const o = city.services;
  return view.allServices
    .filter((s) => !o?.hidden.includes(s.id))
    .map((s) => ({
      ...s,
      description: o?.descriptions[s.id]?.trim() || s.description,
      priceLabel: o?.hidePrice.includes(s.id) ? null : s.priceLabel,
    }));
}

/**
 * "Aerial Photography" → "Aerial Photography in Bon Secour" for city-page service headings (local
 * SEO: each service h3 carries the place). City only — the page h1 and services heading already
 * carry the state, and repeating ", AL" on every row reads as keyword stuffing. Names that
 * already mention the city are left alone.
 */
export function localServiceName(name: string, city: string): string {
  const n = name.trim();
  const c = city.trim();
  if (!c || !n) return n;
  const norm = (x: string) => x.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
  if (norm(n).includes(norm(c))) return n;
  return `${n} in ${c}`;
}

export function nearbyAreas(view: SiteView, city: Pick<WebsiteServiceAreaCity, "slug" | "lat" | "lng" | "stateAbbr">, max = 6): SiteAreaSummary[] {
  const others = (view.serviceAreas?.areas ?? []).filter((a) => a.slug !== city.slug);
  const lat = city.lat;
  const lng = city.lng;
  return others
    .map((a) => ({
      a,
      d: lat != null && lng != null && a.lat != null && a.lng != null ? haversine(lat, lng, a.lat, a.lng) : a.stateAbbr === city.stateAbbr ? 5000 : 9000,
    }))
    .sort((x, y) => x.d - y.d || x.a.city.localeCompare(y.a.city))
    .slice(0, max)
    .map((x) => x.a);
}

export function buildServiceAreaPage(input: {
  view: SiteView;
  website: WebsiteSettings;
  city: WebsiteServiceAreaCity;
  /** Raw active services (for classification — descriptions/includes help read capabilities). */
  services: SiteServiceInput[];
  businessContext?: string;
  mediaUrls?: SiteMediaUrls;
  indexable?: boolean;
}): SiteServiceAreaPage {
  const { view, website, city } = input;
  const mediaUrls = input.mediaUrls ?? PUBLIC_SITE_MEDIA_URLS;
  const services = cityServices(view, city);
  const shownIds = new Set(services.map((s) => s.id));
  const classifiable = input.services
    .filter((s) => shownIds.has(s.id))
    .map((s) => ({ name: s.name, description: city.services?.descriptions[s.id] || s.description, includes: s.includes }));

  const local = projectsInCity(view.portfolio, city);
  const copy = deterministicCopy.compose(
    {
      businessName: view.business.name,
      hasPortfolio: view.portfolio.length > 0,
      seed: website.serviceAreas.seed || "sp",
      city: city.city,
      stateAbbr: city.stateAbbr,
      stateName: city.stateName,
      geoId: city.geoId,
    },
    classifiable,
    city.content,
    input.businessContext ?? view.business.tagline
  );

  // Local work first. With fewer than three local projects, featured work fills the section
  // (under its own heading — it's never presented as work from this city).
  const localSlugs = new Set(local.map((p) => p.slug));
  const featured = view.featured.length ? view.featured : view.portfolio;
  const fill = local.length >= 3 ? 0 : local.length ? 3 - local.length : 6;
  const other = featured.filter((p) => !localSlugs.has(p.slug)).slice(0, fill);
  const portfolio =
    local.length || other.length
      ? {
          local: local.slice(0, 6),
          other,
          heading: local.length ? copy.portfolioLocalHeading : copy.portfolioHeading,
          text: local.length ? copy.portfolioLocalText : copy.portfolioText,
          moreHeading: copy.portfolioMoreHeading,
        }
      : null;

  const heroImage = city.heroImageMedia
    ? { url: mediaUrls.image(city.heroImageMedia.id), alt: city.heroAlt || `${view.business.name} — ${cityLabel(city)}` }
    : city.heroImageUrl
      ? { url: city.heroImageUrl, alt: city.heroAlt || `${view.business.name} — ${cityLabel(city)}` }
      : null;

  const body = city.body.trim();
  const seoBase = city.seoTitle || copy.seoTitle;
  return {
    slug: city.slug,
    href: `/service-areas/${city.slug}`,
    city: city.city,
    stateAbbr: city.stateAbbr,
    stateName: city.stateName,
    cityState: cityLabel(city),
    coords: city.lat != null && city.lng != null ? { lat: city.lat, lng: city.lng } : null,
    headline: city.headline || copy.headline,
    heroText: copy.heroText,
    heroImage,
    paragraphs: body ? paragraphs(body) : [copy.intro, ...copy.support],
    localInfo: paragraphs(city.localInfo),
    benefits: copy.benefits,
    servicesHeading: copy.servicesHeading,
    servicesIntro: copy.servicesIntro,
    services: services.map((s) => ({ ...s, name: localServiceName(s.name, city.city) })),
    portfolio,
    faq: view.faq?.showOnServiceAreas ? view.faq.featured : [],
    cta: { heading: copy.ctaHeading, text: copy.ctaText, label: view.cta.label },
    nearby: nearbyAreas(view, city),
    nearbyHeading: copy.nearbyHeading,
    seo: {
      title: city.seoTitle ? withBusinessName(city.seoTitle, view.business.name, 90) : withBusinessName(seoBase, view.business.name),
      description: city.seoDescription || copy.metaDescription,
      indexable: input.indexable ?? true,
    },
  };
}

/** Generated defaults for the editor (placeholders, "Reset to default", template picks to store). */
export function generatedCityDefaults(input: {
  view: SiteView;
  website: WebsiteSettings;
  city: WebsiteServiceAreaCity;
  services: SiteServiceInput[];
  businessContext?: string;
}) {
  const page = buildServiceAreaPage({ ...input, city: { ...input.city, headline: "", body: "", seoTitle: "", seoDescription: "" } });
  const services = cityServices(input.view, input.city);
  const shownIds = new Set(services.map((s) => s.id));
  const copy = deterministicCopy.compose(
    {
      businessName: input.view.business.name,
      hasPortfolio: input.view.portfolio.length > 0,
      seed: input.website.serviceAreas.seed || "sp",
      city: input.city.city,
      stateAbbr: input.city.stateAbbr,
      stateName: input.city.stateName,
      geoId: input.city.geoId,
    },
    input.services.filter((s) => shownIds.has(s.id)),
    input.city.content,
    input.businessContext ?? input.view.business.tagline
  );
  return {
    headline: page.headline,
    body: page.paragraphs.join("\n\n"),
    seoTitle: copy.seoTitle,
    seoDescription: copy.metaDescription,
    picks: copy.picks,
  };
}

/** Template picks for a brand-new city page (stored so the page never changes on its own). */
export function initialCityPicks(input: { view: SiteView; website: WebsiteSettings; city: WebsiteServiceAreaCity; services: SiteServiceInput[] }) {
  return deterministicCopy.compose(
    {
      businessName: input.view.business.name,
      hasPortfolio: input.view.portfolio.length > 0,
      seed: input.website.serviceAreas.seed || "sp",
      city: input.city.city,
      stateAbbr: input.city.stateAbbr,
      stateName: input.city.stateName,
      geoId: input.city.geoId,
    },
    input.services,
    null,
    input.view.business.tagline
  ).picks;
}


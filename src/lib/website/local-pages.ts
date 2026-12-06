/**
 * Service Area city pages — page model builder (client-safe; used by the public route on the
 * server and by the editor's live preview). Theme components receive the finished model, so the
 * copy library never ships to website visitors' browsers.
 */
import { classifyServices } from "@/lib/website/local-content/classify";
import { deterministicCopy } from "@/lib/website/local-content/generate";
import { cityMetaDescription, withBusinessName } from "@/lib/website/local-content/meta";
import { haversine } from "@/lib/website/local-geo";
import {
  cityLabel,
  type WebsiteServiceAreaCity,
  type WebsiteServiceAreas,
} from "@/lib/website/local-settings";
import type { WebsiteSettings } from "@/lib/website/settings";
import type { SiteAreaSummary, SiteFaqItem, SiteMediaUrls, SitePortfolioProject, SiteService, SiteServiceInput, SiteView } from "@/lib/website/view";
import { PUBLIC_SITE_MEDIA_URLS } from "@/lib/website/view";
import { placeTraits, type PlaceFacts } from "@/lib/website/local-content/geo";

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
    /** Published projects whose property is in this city (verified city/state match). */
    local: SitePortfolioProject[];
    /** Published projects in the business's other service-area cities within NEARBY_WORK_MILES (each card shows its own city). */
    nearby: SitePortfolioProject[];
    /** Featured work from anywhere (fills the section; never labeled as local). */
    other: SitePortfolioProject[];
    heading: string;
    text: string;
    nearbyHeading: string;
    moreHeading: string;
    /** Verified, public-portfolio-only facts for the local experience block (empty = hidden). */
    facts: { value: string; label: string }[];
    /** More published work exists than is shown here. */
    viewMore: { href: string; label: string } | null;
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

export function projectsInCity(portfolio: SitePortfolioProject[], city: Pick<WebsiteServiceAreaCity, "city" | "stateAbbr"> & { slug?: string }): SitePortfolioProject[] {
  const key = placeKey(city.city, city.stateAbbr);
  return portfolio.filter((p) => {
    if (!p.place) return false;
    // Server-side matching already decided which page a project belongs to (coordinates checked).
    if (p.place.areaSlug && city.slug) return p.place.areaSlug === city.slug;
    return placeKey(p.place.city, p.place.stateAbbr) === key;
  });
}

/** A project whose property coordinates are farther than this from the city's Census point isn't matched to it. */
export const PROJECT_MATCH_MAX_MILES = 25;

/**
 * Match published projects to the business's ENABLED service-area pages (no geocoding service):
 *   1. normalized city + state from the property record (or the address's city/state) must equal
 *      an enabled city's name + state (placeKey: case/accents/punctuation, Saint/St, Mount/Mt…);
 *   2. when the property has stored coordinates and the city has Census coordinates, the two must
 *      be within PROJECT_MATCH_MAX_MILES (rejects bad data and same-name places).
 * Unmatched projects lose their place entirely; matched ones keep only city, state and the page
 * slug. Street addresses and coordinates never leave the server. ZIP codes are never used.
 */
export function matchPortfolioPlaces(portfolio: SitePortfolioProject[], areas: WebsiteServiceAreas): SitePortfolioProject[] {
  const byKey = new Map<string, WebsiteServiceAreaCity>();
  if (areas.enabled) for (const c of areas.cities) if (c.enabled) byKey.set(placeKey(c.city, c.stateAbbr), c);
  return portfolio.map((p) => {
    const raw = p.place as (SitePortfolioProject["place"] & { lat?: number; lng?: number }) | null | undefined;
    const city = raw ? byKey.get(placeKey(raw.city, raw.stateAbbr)) : undefined;
    if (!raw || !city) return { ...p, place: null };
    if (raw.lat != null && raw.lng != null && city.lat != null && city.lng != null && haversine(raw.lat, raw.lng, city.lat, city.lng) > PROJECT_MATCH_MAX_MILES) {
      return { ...p, place: null };
    }
    return { ...p, place: { city: city.city, stateAbbr: city.stateAbbr, areaSlug: city.slug } };
  });
}

/** Straight-line miles within which another service-area city's work counts as "nearby". */
export const NEARBY_WORK_MILES = 30;
/** Most project cards a city page shows before "View full portfolio". */
export const CITY_PORTFOLIO_MAX = 6;

function mediaKinds(projects: SitePortfolioProject[]): string[] {
  const kinds: string[] = [];
  if (projects.some((p) => p.photos.length)) kinds.push("photography");
  if (projects.some((p) => p.videos.length)) kinds.push("video");
  if (projects.some((p) => p.tours.length)) kinds.push("virtual tours");
  return kinds;
}

function joinList(items: string[]): string {
  if (items.length <= 2) return items.join(" and ");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/**
 * Portfolio section for one city: verified local work first, then work from the business's other
 * service-area cities nearby, then general featured work — at most CITY_PORTFOLIO_MAX cards, and
 * local work is never displaced to fill the other groups.
 */
export function cityPortfolio(
  view: SiteView,
  city: Pick<WebsiteServiceAreaCity, "slug" | "city" | "stateAbbr" | "lat" | "lng">,
  copy: { portfolioLocalHeading: string; portfolioLocalText: string; portfolioHeading: string; portfolioText: string; portfolioNearbyHeading: string; portfolioMoreHeading: string }
): SiteServiceAreaPage["portfolio"] {
  const localAll = projectsInCity(view.portfolio, city);
  const local = localAll.slice(0, CITY_PORTFOLIO_MAX);
  const used = new Set(localAll.map((p) => p.slug));

  // Nearby: projects matched to another enabled service-area city close to this one.
  const areas = new Map((view.serviceAreas?.areas ?? []).map((a) => [a.slug, a]));
  const nearbyCandidates =
    city.lat != null && city.lng != null
      ? view.portfolio
          .filter((p) => !used.has(p.slug) && p.place?.areaSlug && p.place.areaSlug !== city.slug)
          .map((p) => {
            const a = areas.get(p.place!.areaSlug!);
            const d = a && a.lat != null && a.lng != null ? haversine(city.lat!, city.lng!, a.lat, a.lng) : Infinity;
            return { p, d };
          })
          .filter((x) => x.d <= NEARBY_WORK_MILES)
          .sort((a, b) => a.d - b.d || b.p.publishedAt.localeCompare(a.p.publishedAt))
          .map((x) => x.p)
      : [];
  const nearbyRoom = local.length >= 3 ? 0 : 3 - local.length;
  const nearby = nearbyCandidates.slice(0, nearbyRoom);
  for (const p of nearby) used.add(p.slug);

  const shown = local.length + nearby.length;
  const featuredRoom = shown >= 3 ? 0 : shown ? 3 - shown : CITY_PORTFOLIO_MAX;
  const featuredPool = view.featured.length ? view.featured : view.portfolio;
  const other = featuredPool.filter((p) => !used.has(p.slug)).slice(0, featuredRoom);
  if (!local.length && !nearby.length && !other.length) return null;

  const n = localAll.length;
  const kinds = mediaKinds(localAll);
  const facts: { value: string; label: string }[] = [];
  let heading = copy.portfolioHeading;
  let text = copy.portfolioText;
  if (n >= 2) {
    heading = `Our Experience in ${city.city}`;
    text = `Our public portfolio includes ${n} completed projects in ${city.city}${kinds.length ? `, with ${joinList(kinds)}` : ""}. Here are some recent examples.`;
    facts.push({ value: String(n), label: `Portfolio projects in ${city.city}` });
    if (kinds.length) facts.push({ value: kinds.length === 1 ? kinds[0]!.replace(/^./, (c) => c.toUpperCase()) : joinList(kinds).replace(/^./, (c) => c.toUpperCase()), label: "Featured in this work" });
  } else if (n === 1) {
    heading = copy.portfolioLocalHeading;
    text = `Explore a completed project from our portfolio in ${city.city}.`;
  } else if (nearby.length) {
    heading = copy.portfolioNearbyHeading;
    text = "";
  }
  // Cards on a city page show the project's real city (local and nearby work only — general
  // featured work never gets a location label).
  const withPlace = (p: SitePortfolioProject): SitePortfolioProject =>
    p.place ? { ...p, category: [`${p.place.city}, ${p.place.stateAbbr}`, p.category].filter(Boolean).join(" · ") } : p;
  const totalShown = local.length + nearby.length + other.length;
  return {
    local: local.map(withPlace),
    nearby: nearby.map(withPlace),
    other,
    heading,
    text,
    nearbyHeading: copy.portfolioNearbyHeading,
    moreHeading: copy.portfolioMoreHeading,
    facts,
    viewMore: view.portfolio.length > totalShown ? { href: "/portfolio", label: "View full portfolio" } : null,
  };
}

// ---------------------------------------------------------------------------
// Local content signals (editor guidance only — never used to noindex a page)
// ---------------------------------------------------------------------------

/**
 * Every enabled, published city page is offered for indexing (product decision, 2026-12-02): a
 * page is never noindexed just because it has no local projects or only generated copy. These
 * signals only drive the non-blocking suggestions in the editor.
 */
export type CityIndexReason = "custom" | "local-info" | "photo" | "local-work" | "local-data" | "template";

export function citySignals(c: WebsiteServiceAreaCity, localWork: number, facts?: PlaceFacts | null): CityIndexReason[] {
  const out: CityIndexReason[] = [];
  if (c.body.trim().length >= 160 || (c.headline.trim() && c.body.trim())) out.push("custom");
  if (c.localInfo.trim().length >= 80) out.push("local-info");
  if (c.heroImageMedia || c.heroImageUrl) out.push("photo");
  if (localWork > 0) out.push("local-work");
  if (placeTraits(facts).length) out.push("local-data");
  return out;
}

/** slug → signals for every enabled city (indexable is always true; kept for callers/tests). */
export function serviceAreaIndexing(
  areas: WebsiteServiceAreas,
  portfolio: SitePortfolioProject[],
  facts: Record<string, PlaceFacts> = {}
): Map<string, { indexable: boolean; reasons: CityIndexReason[] }> {
  const out = new Map<string, { indexable: boolean; reasons: CityIndexReason[] }>();
  for (const c of areas.cities) {
    if (!c.enabled) continue;
    const reasons = citySignals(c, projectsInCity(portfolio, c).length, facts[c.geoId]);
    out.set(c.slug, { indexable: true, reasons: reasons.length ? reasons : ["template"] });
  }
  return out;
}

export type CitySuggestion = { id: string; text: string };

/** Non-blocking ideas for making a city page more useful, based on what's actually missing. */
export function citySuggestions(c: WebsiteServiceAreaCity, localWork: number, hasPortfolio: boolean): CitySuggestion[] {
  const out: CitySuggestion[] = [];
  if (c.localInfo.trim().length < 80) out.push({ id: "local", text: `Describe your experience working in ${c.city} in Local Expertise.` });
  if (!c.heroImageMedia && !c.heroImageUrl) out.push({ id: "photo", text: `Add a photo you took in or around ${c.city}.` });
  if (!localWork)
    out.push({
      id: "work",
      text: hasPortfolio
        ? `Publish a delivered project from ${c.city} to your portfolio — it appears here automatically.`
        : `Publish delivered projects to your portfolio — work from ${c.city} appears here automatically.`,
    });
  if (!c.body.trim()) out.push({ id: "intro", text: "Customize the introduction in your own words." });
  if (!c.services) out.push({ id: "services", text: `Highlight the services clients in ${c.city} ask for most (Services on this page).` });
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

/**
 * Automatic search title + description for a city page. The title is the page headline (H1),
 * whether generated or written by the business; the description is built from that headline and
 * the services the business actually sells. Advanced SEO overrides replace either one.
 */
function citySeo(input: {
  view: SiteView;
  city: WebsiteServiceAreaCity;
  headline: string;
  services: { name: string; description?: string | null; includes?: string[] | null }[];
  businessContext: string;
  localWork: number;
}): { title: string; description: string } {
  const { view, city } = input;
  return {
    title: input.headline,
    description: cityMetaDescription({
      headline: input.headline,
      businessName: view.business.name,
      city: city.city,
      stateAbbr: city.stateAbbr,
      stateName: city.stateName,
      profile: classifyServices(input.services, input.businessContext),
      localWork: input.localWork,
      hasPortfolio: view.portfolio.length > 0,
    }),
  };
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
  /** Census-derived place facts for this city (server-loaded; null/undefined = city/state copy only). */
  facts?: PlaceFacts | null;
}): SiteServiceAreaPage {
  const { view, website, city } = input;
  const mediaUrls = input.mediaUrls ?? PUBLIC_SITE_MEDIA_URLS;
  const services = cityServices(view, city);
  const shownIds = new Set(services.map((s) => s.id));
  const classifiable = input.services
    .filter((s) => shownIds.has(s.id))
    .map((s) => ({ name: s.name, description: city.services?.descriptions[s.id] || s.description, includes: s.includes }));

  const copy = deterministicCopy.compose(
    {
      businessName: view.business.name,
      hasPortfolio: view.portfolio.length > 0,
      seed: website.serviceAreas.seed || "sp",
      city: city.city,
      stateAbbr: city.stateAbbr,
      stateName: city.stateName,
      geoId: city.geoId,
      traits: placeTraits(input.facts),
    },
    classifiable,
    city.content,
    input.businessContext ?? view.business.tagline
  );

  const portfolio = cityPortfolio(view, city, copy);

  const heroImage = city.heroImageMedia
    ? { url: mediaUrls.image(city.heroImageMedia.id), alt: city.heroAlt || `${view.business.name} — ${cityLabel(city)}` }
    : city.heroImageUrl
      ? { url: city.heroImageUrl, alt: city.heroAlt || `${view.business.name} — ${cityLabel(city)}` }
      : null;

  const body = city.body.trim();
  const headline = city.headline || copy.headline;
  const seo = citySeo({
    view,
    city,
    headline,
    services: classifiable,
    businessContext: input.businessContext ?? view.business.tagline,
    localWork: portfolio?.local.length ?? 0,
  });
  return {
    slug: city.slug,
    href: `/service-areas/${city.slug}`,
    city: city.city,
    stateAbbr: city.stateAbbr,
    stateName: city.stateName,
    cityState: cityLabel(city),
    coords: city.lat != null && city.lng != null ? { lat: city.lat, lng: city.lng } : null,
    headline,
    heroText: copy.heroText,
    heroImage,
    // A business-written body replaces the generated copy entirely (verified local context included).
    paragraphs: body ? paragraphs(body) : [copy.intro, ...(copy.localContext ? [copy.localContext] : []), ...copy.support],
    localInfo: paragraphs(city.localInfo),
    benefits: copy.benefits,
    servicesHeading: copy.servicesHeading,
    servicesIntro: copy.servicesIntro,
    // Service names exactly as the business wrote them; the section heading carries the place.
    services,
    portfolio,
    faq: view.faq?.showOnServiceAreas ? view.faq.featured : [],
    cta: { heading: copy.ctaHeading, text: copy.ctaText, label: view.cta.label },
    nearby: nearbyAreas(view, city),
    nearbyHeading: copy.nearbyHeading,
    seo: {
      title: city.seoTitle ? withBusinessName(city.seoTitle, view.business.name, 90) : withBusinessName(headline, view.business.name),
      description: city.seoDescription || seo.description,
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
  facts?: PlaceFacts | null;
}) {
  const page = buildServiceAreaPage({ ...input, city: { ...input.city, headline: "", body: "", seoTitle: "", seoDescription: "" } });
  // Search defaults follow the headline the page actually shows (the business's own, if written).
  const live = buildServiceAreaPage({ ...input, city: { ...input.city, seoTitle: "", seoDescription: "" } });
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
      traits: placeTraits(input.facts),
    },
    input.services.filter((s) => shownIds.has(s.id)),
    input.city.content,
    input.businessContext ?? input.view.business.tagline
  );
  return {
    headline: page.headline,
    body: page.paragraphs.join("\n\n"),
    seoTitle: live.headline,
    seoDescription: live.seo.description,
    picks: copy.picks,
  };
}

/** Template picks for a brand-new city page (stored so the page never changes on its own). */
export function initialCityPicks(input: { view: SiteView; website: WebsiteSettings; city: WebsiteServiceAreaCity; services: SiteServiceInput[]; facts?: PlaceFacts | null }) {
  return deterministicCopy.compose(
    {
      businessName: input.view.business.name,
      hasPortfolio: input.view.portfolio.length > 0,
      seed: input.website.serviceAreas.seed || "sp",
      city: input.city.city,
      stateAbbr: input.city.stateAbbr,
      stateName: input.city.stateName,
      geoId: input.city.geoId,
      traits: placeTraits(input.facts),
    },
    input.services,
    null,
    input.view.business.tagline
  ).picks;
}


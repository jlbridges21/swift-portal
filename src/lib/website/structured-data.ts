/**
 * Business Website structured data (JSON-LD). Describes only what the business actually told
 * ShootPortal: no invented addresses, ratings, reviews, hours or per-city offices. The business
 * is one entity (@id on the homepage); service area pages describe a Service it provides in a
 * City, never a separate local business.
 */
import type { PublicSite } from "@/lib/website/server";
import type { SiteServiceAreaPage } from "@/lib/website/local-pages";
import type { SitePortfolioProject, SiteService } from "@/lib/website/view";

export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function businessId(site: PublicSite): string {
  return `${site.canonicalOrigin}/#business`;
}

/** Enabled service areas as schema.org City places (for the business entity). */
export function areaServed(site: PublicSite) {
  const areas = site.view.serviceAreas?.areas ?? [];
  if (!areas.length) return undefined;
  return areas.slice(0, 200).map((a) => ({
    "@type": "City",
    name: a.city,
    containedInPlace: { "@type": "State", name: a.stateName },
  }));
}

export function breadcrumbLd(site: PublicSite, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.canonicalOrigin}${it.path === "/" ? "/" : it.path}`,
    })),
  };
}

/**
 * FAQ page markup. Marked up once (on /faq) even when the same questions also appear on the
 * homepage or city pages. Valid schema.org; search engines decide whether to show anything for it.
 */
export function faqPageLd(site: PublicSite) {
  const faq = site.view.faq;
  if (!faq) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url: `${site.canonicalOrigin}/faq`,
    mainEntity: faq.items.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  };
}

export function serviceAreaLd(site: PublicSite, page: SiteServiceAreaPage) {
  const v = site.view;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.headline,
    url: `${site.canonicalOrigin}${page.href}`,
    description: page.heroText,
    serviceType: page.services.slice(0, 8).map((s) => s.name),
    mainEntityOfPage: `${site.canonicalOrigin}${page.href}`,
    provider: { "@type": "ProfessionalService", "@id": businessId(site), name: v.business.name, url: `${site.canonicalOrigin}/` },
    areaServed: {
      "@type": "City",
      name: page.city,
      containedInPlace: { "@type": "State", name: page.stateName },
      ...(page.coords ? { geo: { "@type": "GeoCoordinates", latitude: page.coords.lat, longitude: page.coords.lng } } : {}),
    },
  };
}

export function serviceAreasIndexLd(site: PublicSite) {
  const areas = site.view.serviceAreas?.areas ?? [];
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: site.view.serviceAreas?.headline ?? "Areas We Serve",
    itemListElement: areas.slice(0, 500).map((a, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `${a.city}, ${a.stateAbbr}`,
      url: `${site.canonicalOrigin}${a.href}`,
    })),
  };
}

function absUrl(site: PublicSite, url: string | null | undefined): string | undefined {
  if (!url) return undefined;
  if (/^https:\/\//.test(url)) return url;
  if (url.startsWith("/")) return `${site.canonicalOrigin}${url}`;
  return undefined;
}

/**
 * Public price for a service, only when the website shows one. A business "starting at" price
 * (the catalog price or its own "starting" label) is a minimum, never an exact quote. Private
 * invoice amounts or negotiated prices are never read here.
 */
function offerFor(site: PublicSite, s: SiteService) {
  const input = site.serviceInputs.find((x) => x.id === s.id);
  const cents = s.priceLabel && input?.priceCents && input.priceCents > 0 && !input.startingLabel?.trim() ? input.priceCents : null;
  return {
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: s.name, ...(s.description ? { description: s.description.slice(0, 300) } : {}) },
    ...(cents
      ? { priceSpecification: { "@type": "PriceSpecification", minPrice: cents / 100, priceCurrency: "USD" } }
      : {}),
  };
}

/**
 * The business entity (homepage). ProfessionalService is a LocalBusiness subtype; the street
 * address is included only when the business chose to show it on the website ("Show address"),
 * so no office is ever invented. No ratings or reviews (self-serving review markup isn't eligible).
 */
export function businessLd(site: PublicSite) {
  const v = site.view;
  const b = site.settings.business;
  const showAddress = site.settings.website.showAddress && Boolean(b.city?.trim() && b.state?.trim());
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": businessId(site),
    name: v.business.name,
    url: `${site.canonicalOrigin}/`,
    description: v.hero.intro || undefined,
    logo: /^https:\/\//.test(b.logoUrl) ? b.logoUrl : undefined,
    image: absUrl(site, v.featured[0]?.cover?.mediumUrl ?? (v.hero.media.kind === "image" ? v.hero.media.url : null)),
    email: v.business.email || undefined,
    telephone: v.business.phone || undefined,
    sameAs: v.business.social.length ? v.business.social.map((s) => s.url) : undefined,
    address: showAddress
      ? {
          "@type": "PostalAddress",
          streetAddress: [b.addressLine1, b.addressLine2].map((x) => x?.trim()).filter(Boolean).join(", ") || undefined,
          addressLocality: b.city.trim(),
          addressRegion: b.state.trim(),
          postalCode: b.postalCode?.trim() || undefined,
          addressCountry: "US",
        }
      : undefined,
    areaServed: areaServed(site),
    makesOffer: v.allServices.length ? v.allServices.slice(0, 20).map((s) => offerFor(site, s)) : undefined,
  };
}

/** WebSite entity tying every page to the business (no SearchAction — the site has no search). */
export function websiteLd(site: PublicSite) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.canonicalOrigin}/#website`,
    url: `${site.canonicalOrigin}/`,
    name: site.view.business.name,
    publisher: { "@id": businessId(site) },
  };
}

/** Services page: the business's public catalog (same data as the visible list). */
export function servicesLd(site: PublicSite) {
  const v = site.view;
  if (!v.allServices.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: `${v.business.name} services`,
    url: `${site.canonicalOrigin}/services`,
    itemListElement: v.allServices.slice(0, 50).map((s) => offerFor(site, s)),
    offeredBy: { "@id": businessId(site) },
  };
}

/** AboutPage / ContactPage wrappers. */
export function simplePageLd(site: PublicSite, type: "AboutPage" | "ContactPage", path: string, name: string) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    url: `${site.canonicalOrigin}${path}`,
    name,
    isPartOf: { "@id": `${site.canonicalOrigin}/#website` },
    about: { "@id": businessId(site) },
  };
}

/**
 * A public portfolio project: CreativeWork with its approved cover and (when present) its video
 * files/embeds. locationCreated only when the project is matched to an enabled service-area city.
 */
export function projectLd(site: PublicSite, p: SitePortfolioProject) {
  const url = `${site.canonicalOrigin}/portfolio/${p.slug}`;
  const videos = p.videos
    .filter((vid) => vid.posterUrl)
    .slice(0, 5)
    .map((vid) => ({
      "@type": "VideoObject",
      name: vid.title,
      description: p.description || vid.title,
      thumbnailUrl: absUrl(site, vid.posterUrl),
      uploadDate: p.publishedAt,
      ...(vid.kind === "youtube" ? { embedUrl: vid.src } : { contentUrl: absUrl(site, vid.src) }),
    }));
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    name: p.title,
    url,
    description: p.description || undefined,
    genre: p.category || undefined,
    image: p.cover ? { "@type": "ImageObject", contentUrl: absUrl(site, p.cover.url), caption: p.cover.alt || p.title } : undefined,
    creator: { "@id": businessId(site) },
    datePublished: p.publishedAt || undefined,
    locationCreated: p.place?.areaSlug ? { "@type": "City", name: p.place.city, containedInPlace: { "@type": "State", name: p.place.stateAbbr } } : undefined,
    video: videos.length ? videos : undefined,
  };
}

/**
 * Business Website structured data (JSON-LD). Describes only what the business actually told
 * ShootPortal: no invented addresses, ratings, reviews, hours or per-city offices. The business
 * is one entity (@id on the homepage); service area pages describe a Service it provides in a
 * City, never a separate local business.
 */
import type { PublicSite } from "@/lib/website/server";
import type { SiteServiceAreaPage } from "@/lib/website/local-pages";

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
    provider: { "@type": "ProfessionalService", "@id": businessId(site), name: v.business.name, url: `${site.canonicalOrigin}/` },
    areaServed: { "@type": "City", name: page.city, containedInPlace: { "@type": "State", name: page.stateName } },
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

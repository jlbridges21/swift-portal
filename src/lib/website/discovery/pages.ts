/**
 * The public page inventory of one Business Website, with a content fingerprint per page.
 *
 * Used by BOTH the sitemap and the IndexNow worker, so the two can never disagree about which
 * URLs exist. A fingerprint is a hash of the meaningful public content a page renders (copy,
 * services and public prices, portfolio cards and media ids, FAQ, local expertise, place facts…).
 * It never includes request-time values (host, time, signed URLs), so it only changes when the
 * page a visitor would see changes.
 */
import { createHash } from "node:crypto";
import type { AppSettings } from "@/lib/app-settings";
import { buildServiceAreaPage } from "@/lib/website/local-pages";
import type { PlaceFacts } from "@/lib/website/local-content/geo";
import type { SitePortfolioProject, SiteServiceInput, SiteView } from "@/lib/website/view";

/** What the inventory needs (PublicSite satisfies it; the worker builds one without a request). */
export type DiscoverySite = {
  businessId: string;
  settings: AppSettings;
  view: SiteView;
  serviceInputs: SiteServiceInput[];
  canonicalOrigin: string;
};

export type WebsitePage = {
  /** Path on the canonical origin ("/", "/service-areas/sarasota-fl"…). */
  path: string;
  priority: number;
  fingerprint: string;
  /** Best date known without the discovery table (portfolio publish date, city edit date). */
  fallbackLastModified: string | null;
};

export function fingerprintOf(value: unknown): string {
  return createHash("sha256").update(JSON.stringify(value ?? null)).digest("hex").slice(0, 32);
}

function card(p: SitePortfolioProject) {
  return { s: p.slug, t: p.title, c: p.category, d: p.description, cover: p.cover?.id ?? null, place: p.place ?? null };
}

function project(p: SitePortfolioProject) {
  return {
    ...card(p),
    photos: p.photos.map((x) => [x.id, x.alt]),
    videos: p.videos.map((x) => [x.id, x.title, x.kind]),
    tours: p.tours.map((x) => [x.id, x.title]),
  };
}

function validDate(iso: string | null | undefined): string | null {
  if (!iso) return null;
  const t = Date.parse(iso);
  return Number.isFinite(t) && t > 0 ? new Date(t).toISOString() : null;
}

/**
 * Every public, indexable URL of the website (canonical paths only). Mirrors what the public
 * routes render: a page is listed only when its route returns 200 with content.
 */
export function websitePages(site: DiscoverySite, facts: (geoId: string) => PlaceFacts | null): WebsitePage[] {
  const v = site.view;
  const w = site.settings.website;
  const business = { n: v.business.name, t: v.business.tagline, logo: v.business.logoUrl, e: v.business.email, p: v.business.phone, a: v.business.addressLines };
  const pages: WebsitePage[] = [];
  const add = (path: string, priority: number, content: unknown, fallbackLastModified: string | null = null) =>
    pages.push({ path, priority, fingerprint: fingerprintOf({ business, seo: path === "/" ? [w.seoTitle, w.seoDescription] : null, content }), fallbackLastModified });

  add("/", 1, {
    hero: { h: v.hero.headline, i: v.hero.intro, m: v.hero.media.kind === "image" ? v.hero.media.url : v.hero.media.kind },
    featured: v.featured.map(card),
    services: v.allServices,
    testimonials: v.testimonials,
    about: v.about?.intro ?? null,
    faq: v.faq?.showOnHome ? v.faq.featured : null,
    areas: v.serviceAreas?.showOnHome ? v.serviceAreas.areas.map((a) => a.slug) : null,
    cta: v.cta,
  });
  if (v.portfolio.length) add("/portfolio", 0.9, v.portfolio.map(card));
  if (v.allServices.length) add("/services", 0.8, v.allServices);
  if (v.about) add("/about", 0.7, v.about);
  if (v.faq) add("/faq", 0.6, { h: v.faq.headline, i: v.faq.intro, q: v.faq.items, seo: [w.faq.seoTitle, w.faq.seoDescription] });
  if (v.serviceAreas) {
    add("/service-areas", 0.7, { h: v.serviceAreas.headline, i: v.serviceAreas.intro, areas: v.serviceAreas.areas.map((a) => a.slug), seo: [w.serviceAreas.seoTitle, w.serviceAreas.seoDescription] });
    for (const city of w.serviceAreas.cities) {
      if (!city.enabled) continue;
      const page = buildServiceAreaPage({
        view: v,
        website: w,
        city,
        services: site.serviceInputs,
        businessContext: site.settings.business.tagline,
        indexable: true,
        facts: facts(city.geoId),
      });
      add(page.href, 0.6, page, validDate(city.updatedAt));
    }
  }
  add("/contact", 0.7, { intro: v.contactIntro, social: v.business.social });
  add("/request", 0.6, { cta: v.cta, services: v.allServices.map((s) => [s.id, s.name, s.priceLabel]) });
  for (const p of v.portfolio) add(`/portfolio/${p.slug}`, 0.7, project(p), validDate(p.publishedAt));
  return pages;
}

export type UrlRow = { url: string; fingerprint: string | null; removed: boolean; pending: boolean };
export type UrlUpsert = { url: string; hostname: string; fingerprint: string | null; removed: boolean; pending: true; content_changed_at: string };

/** New, changed and removed URLs (pure — unit tested). Unchanged URLs produce nothing. */
export function diffUrls(existing: UrlRow[], current: Map<string, string>, nowIso: string): UrlUpsert[] {
  const out: UrlUpsert[] = [];
  const host = (u: string) => new URL(u).hostname;
  const seen = new Map(existing.map((r) => [r.url, r]));
  for (const [url, fp] of current) {
    const prev = seen.get(url);
    if (!prev || prev.removed || prev.fingerprint !== fp) out.push({ url, hostname: host(url), fingerprint: fp, removed: false, pending: true, content_changed_at: nowIso });
  }
  for (const r of existing) {
    if (!current.has(r.url) && !r.removed) out.push({ url: r.url, hostname: host(r.url), fingerprint: null, removed: true, pending: true, content_changed_at: nowIso });
  }
  return out;
}


/** Shortest gap between two automatic sitemap resubmissions to Google for one website. */
export const GOOGLE_RESUBMIT_MIN_MS = 60 * 60_000;

/**
 * Websites whose public pages changed after their sitemap was last sent to Google, and whose last
 * send is old enough to send again (pure — unit tested). A change made inside the throttle window
 * stays "due" and goes out on a later run, so no change is ever skipped.
 */
export function googleResubmitsDue(
  connections: { businessId: string; submittedAt: string | null }[],
  latestChange: Map<string, string>,
  now: Date
): string[] {
  return connections
    .filter((c) => {
      const changed = latestChange.get(c.businessId);
      if (!changed) return false;
      const sent = c.submittedAt ? Date.parse(c.submittedAt) : 0;
      return Date.parse(changed) > sent && now.getTime() - sent >= GOOGLE_RESUBMIT_MIN_MS;
    })
    .map((c) => c.businessId);
}

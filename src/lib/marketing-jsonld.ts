import { getCanonicalSiteUrl, SITE, SITE_ICONS } from "@/lib/site-metadata";
import { organization } from "@/lib/blog/structured-data";
import type { SolutionVideoAsset } from "@/lib/solution-media";

/**
 * JSON-LD for core marketing pages (home, how it works, pricing, tools, resources).
 * Factual properties only: no ratings, reviews, or awards. Prices come from the live plan.
 */

type Crumb = { name: string; path: string };

export function webPageNode(path: string, name: string, description: string, crumbs: Crumb[] = []) {
  const base = getCanonicalSiteUrl();
  const url = `${base}${path === "/" ? "" : path}`;
  const nodes: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name,
      description,
      inLanguage: "en-US",
      isPartOf: { "@id": `${base}/#website` },
      publisher: { "@id": `${base}/#organization` },
      ...(crumbs.length ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
    },
  ];
  if (crumbs.length) {
    nodes.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: `${base}${c.path === "/" ? "" : c.path}`,
      })),
    });
  }
  return nodes;
}

export function websiteNode() {
  const base = getCanonicalSiteUrl();
  return { "@type": "WebSite", "@id": `${base}/#website`, url: base, name: SITE.name, publisher: { "@id": `${base}/#organization` } };
}

/**
 * The product as a SoftwareApplication. Offers come from the live plan: monthly, and annual
 * (billed yearly) when the plan has one. No ratings or reviews.
 */
export function softwareNode(monthlyPriceLabel: string | null, trialDays: number, annualPriceLabel?: string | null) {
  const base = getCanonicalSiteUrl();
  const num = (l?: string | null) => l?.replace(/[^0-9.]/g, "") || null;
  const monthly = num(monthlyPriceLabel);
  const annual = num(annualPriceLabel);
  const trial = trialDays > 0 ? ` ${trialDays}-day free trial, no credit card required.` : "";
  const offers = [
    ...(monthly
      ? [{ "@type": "Offer", name: "Studio, monthly", price: monthly, priceCurrency: "USD", url: `${base}/pricing`, description: `One plan with every feature, billed monthly.${trial}` }]
      : []),
    ...(annual && annual !== monthly
      ? [{ "@type": "Offer", name: "Studio, annual", price: (Number(annual) * 12).toFixed(2), priceCurrency: "USD", url: `${base}/pricing`, description: `One plan with every feature, billed yearly (USD ${annual} per month).${trial}` }]
      : []),
  ];
  return {
    "@type": "SoftwareApplication",
    "@id": `${base}/#software`,
    name: SITE.name,
    url: base,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Photography business management",
    operatingSystem: "Web, iOS, Android (installable web app)",
    description: SITE.definition,
    image: `${base}${SITE_ICONS.ogBrand}`,
    publisher: { "@id": `${base}/#organization` },
    ...(offers.length ? { offers } : {}),
  };
}

/** VideoObject for a hosted product demo. uploadDate = when the file was published on the site. */
export function videoNode(video: SolutionVideoAsset, opts: { name: string; description: string; uploadDate: string; duration: string }) {
  const base = getCanonicalSiteUrl();
  return {
    "@type": "VideoObject",
    name: opts.name,
    description: opts.description,
    thumbnailUrl: `${base}${video.poster}`,
    contentUrl: `${base}${video.mp4}`,
    uploadDate: opts.uploadDate,
    duration: opts.duration,
    publisher: { "@id": `${base}/#organization` },
  };
}

/** "1:29" → "PT1M29S". */
function isoDuration(clock: string): string | null {
  const m = clock.match(/^(\d+):(\d{2})$/);
  if (!m) return null;
  const min = Number(m[1]);
  const sec = Number(m[2]);
  return `PT${min ? `${min}M` : ""}${sec}S`;
}

/**
 * VideoObject for a titled demo video, from the asset (title, label, length, poster), so the
 * markup always matches the player. Untitled loops return null.
 */
export function demoVideoNode(video: SolutionVideoAsset) {
  const duration = video.duration ? isoDuration(video.duration) : null;
  if (!video.title || !duration) return null;
  const base = getCanonicalSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${base}${video.mp4}#video`,
    name: video.title,
    description: video.label,
    thumbnailUrl: `${base}${video.poster}`,
    contentUrl: `${base}${video.mp4}`,
    uploadDate: video.uploadDate ?? DEMO_VIDEO_UPLOAD_DATE,
    duration,
    inLanguage: "en-US",
    publisher: { "@id": `${base}/#organization` },
  };
}

export function graph(...nodes: (Record<string, unknown> | Record<string, unknown>[])[]) {
  const base = getCanonicalSiteUrl();
  return { "@context": "https://schema.org", "@graph": [organization(base), ...nodes.flat()] };
}

export const DEMO_VIDEO_UPLOAD_DATE = "2026-10-15";

/** A free browser tool (calculator, generator). Price 0 is factual: no account or payment. */
export function webAppNode(path: string, name: string, description: string) {
  const base = getCanonicalSiteUrl();
  return {
    "@type": "WebApplication",
    "@id": `${base}${path}#app`,
    name,
    url: `${base}${path}`,
    description,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web browser",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@id": `${base}/#organization` },
  };
}

/** FAQPage from the FAQ text visible on the page (same wording, plain text). */
export function faqNode(items: readonly { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

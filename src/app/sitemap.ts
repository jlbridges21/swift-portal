import type { MetadataRoute } from "next";
import { getCanonicalSiteUrl } from "@/lib/site-metadata";
import { resolveSeoHost, websiteSitemapUrls } from "@/lib/website/metadata-routes";
import { categoryPath, getAllArticles, getArticlesInCategory, getPublishedCategories } from "@/lib/blog/registry";
import { SOLUTION_PAGES } from "@/lib/solutions";
import { TOOLS } from "@/lib/tools/registry";
import { RESOURCES } from "@/lib/resources/registry";
import { COMPETITORS, comparePath } from "@/lib/compare/competitors";
import { PAGE_DATES } from "@/lib/page-dates.generated";

/**
 * /sitemap.xml for Google Search Console: public, indexable marketing pages and
 * every blog article, at the canonical www host.
 *
 * Deliberately excluded:
 * - The SaaS app (/admin, /dashboard, /platform, /partner, /billing, /onboarding, /api…)
 * - Account flows (/signup, /login, /finish-setup, /auth) — not search landing pages
 * - Partner referral landings (/{slug}) — noindex, canonical → /partners
 * - Tenant portals ({slug}.shootportal.app, custom domains) — robots disallow all
 *
 * lastmod is only set where the date is real: article dates, legal "Last updated", and each marketing
 * page's last-changed date from src/lib/page-dates.generated.ts (regenerate with
 * `node scripts/update-page-dates.mjs`). Google ignores lastmod when it's always "now".
 * New blog articles appear automatically via the blog registry.
 */

/** Keep in sync with the "Last updated" line on each legal page. */
const LEGAL_LAST_UPDATED = {
  "/privacy": "2026-12-03",
  "/terms": "2026-09-24",
} as const;

type Entry = MetadataRoute.Sitemap[number];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Tenant hosts: the Business Website's own pages (canonical host only), never platform pages.
  const seo = await resolveSeoHost().catch(() => ({ kind: "platform" as const }));
  if (seo.kind === "website") {
    return (await websiteSitemapUrls(seo.businessId, seo.origin)).map((u) => ({ ...u, changeFrequency: "weekly" as const }));
  }
  // Tenant hosts never get the platform sitemap; duplicate website hosts offer none.
  if (seo.kind === "tenant_private" || seo.kind === "website_alias") return [];

  const base = getCanonicalSiteUrl();
  const day = (iso: string) => new Date(`${iso}T00:00:00Z`);

  const articles = getAllArticles();
  const newestArticle = articles.reduce<string | null>((max, a) => {
    const d = a.updatedAt ?? a.publishedAt;
    return !max || d > max ? d : max;
  }, null);

  /** Real last-changed date for a marketing route (exact match, else its "/prefix/" entry). */
  const changed = (path: string): Pick<Entry, "lastModified"> => {
    const exact = PAGE_DATES[path];
    const prefix = Object.keys(PAGE_DATES).find((k) => k.endsWith("/") && k !== "/" && path.startsWith(k));
    const d = exact ?? (prefix ? PAGE_DATES[prefix] : undefined);
    return d ? { lastModified: day(d) } : {};
  };
  const newer = (a: string | undefined, b: string | undefined) => (a && b ? (a > b ? a : b) : a ?? b);

  const pages: Entry[] = [
    { url: `${base}/`, ...changed("/"), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/how-it-works`, ...changed("/how-it-works"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/features`, ...changed("/features"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/about`, ...changed("/about"), changeFrequency: "yearly", priority: 0.6 },
    { url: `${base}/pricing`, ...changed("/pricing"), changeFrequency: "monthly", priority: 0.9 },
    // Commercial "Solutions" landing pages (src/lib/solutions.ts).
    ...SOLUTION_PAGES.map((p): Entry => ({ url: `${base}${p.path}`, ...changed(p.path), changeFrequency: "monthly", priority: 0.9 })),
    // Free tools and template library (src/lib/tools/registry.ts, src/lib/resources/registry.ts).
    { url: `${base}/tools`, ...changed("/tools"), changeFrequency: "monthly", priority: 0.8 },
    ...TOOLS.map((t): Entry => ({ url: `${base}${t.path}`, ...changed(t.path), changeFrequency: "monthly", priority: 0.8 })),
    { url: `${base}/resources`, ...changed("/resources"), changeFrequency: "monthly", priority: 0.8 },
    ...RESOURCES.map((r): Entry => ({ url: `${base}${r.path}`, ...changed(r.path), changeFrequency: "monthly", priority: 0.7 })),
    // "ShootPortal vs X" comparisons (src/lib/compare/competitors.ts); lastmod = facts checked date.
    { url: `${base}/compare`, ...changed("/compare"), changeFrequency: "monthly", priority: 0.8 },
    ...COMPETITORS.map((c): Entry => ({ url: `${base}${comparePath(c.slug)}`, lastModified: day(newer(c.checkedAt, PAGE_DATES["/compare/"])!), changeFrequency: "monthly", priority: 0.8 })),
    {
      url: `${base}/blog`,
      ...(newestArticle ? { lastModified: day(newestArticle) } : {}),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    { url: `${base}/glossary`, ...changed("/glossary"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/partners`, ...changed("/partners"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/contact`, ...changed("/contact"), changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/privacy`, lastModified: day(LEGAL_LAST_UPDATED["/privacy"]), changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/terms`, lastModified: day(LEGAL_LAST_UPDATED["/terms"]), changeFrequency: "yearly", priority: 0.2 },
  ];

  const blog: Entry[] = articles.map((a) => ({
    url: `${base}/blog/${a.slug}`,
    lastModified: day(a.updatedAt ?? a.publishedAt),
    changeFrequency: "monthly",
    priority: a.featured ? 0.8 : 0.7,
  }));

  // Category hubs (only categories with articles); lastmod = newest article in the hub.
  const hubs: Entry[] = getPublishedCategories().map((c) => {
    const newest = getArticlesInCategory(c.slug).reduce<string | undefined>((m, a) => newer(m, a.updatedAt ?? a.publishedAt), undefined);
    return { url: `${base}${categoryPath(c.slug)}`, ...(newest ? { lastModified: day(newest) } : {}), changeFrequency: "weekly", priority: 0.7 };
  });

  return [...pages, ...hubs, ...blog];
}

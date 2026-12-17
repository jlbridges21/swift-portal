import { getAllArticles } from "@/lib/blog/registry";
import { SOLUTION_PAGES } from "@/lib/solutions";
import { TOOLS } from "@/lib/tools/registry";
import { RESOURCES } from "@/lib/resources/registry";
import { COMPETITORS, comparePath } from "@/lib/compare/competitors";
import { GLOSSARY } from "@/lib/glossary";

export type SiteSearchKind = "Page" | "Feature" | "Guide" | "Tool" | "Template" | "Comparison" | "Glossary";

/** One searchable destination on the marketing site (serialized to the 404 page). */
export type SiteSearchItem = { t: string; p: string; k: SiteSearchKind; d?: string };

const PAGES: SiteSearchItem[] = [
  { t: "Home", p: "/", k: "Page", d: "Business software for real estate photographers, drone pilots and videographers" },
  { t: "Features", p: "/features", k: "Page", d: "Every ShootPortal feature in one plan" },
  { t: "Pricing", p: "/pricing", k: "Page", d: "One plan with everything included" },
  { t: "How it works", p: "/how-it-works", k: "Page", d: "From booking request to paid delivery" },
  { t: "Blog", p: "/blog", k: "Page", d: "Guides for photographers and drone pilots" },
  { t: "Free tools", p: "/tools", k: "Page", d: "Calculators and quote builders" },
  { t: "Templates", p: "/resources", k: "Page", d: "Free templates for photography businesses" },
  { t: "Compare ShootPortal", p: "/compare", k: "Page", d: "ShootPortal next to each alternative" },
  { t: "Glossary", p: "/glossary", k: "Page", d: "Photography, drone and listing media terms" },
  { t: "About", p: "/about", k: "Page" },
  { t: "Partner program", p: "/partners", k: "Page" },
  { t: "Contact", p: "/contact", k: "Page" },
  { t: "Start your free trial", p: "/signup", k: "Page" },
  { t: "Log in", p: "/login", k: "Page" },
];

/**
 * Everything a lost visitor might have been looking for. Published blog articles only, so the
 * list grows by itself as scheduled posts go live.
 */
export function buildSiteSearchIndex(): SiteSearchItem[] {
  return [
    ...PAGES,
    ...SOLUTION_PAGES.map((s): SiteSearchItem => ({ t: s.navTitle, p: s.path, k: "Feature", d: s.navDescription })),
    ...TOOLS.map((t): SiteSearchItem => ({ t: t.name.charAt(0).toUpperCase() + t.name.slice(1), p: t.path, k: "Tool" })),
    ...RESOURCES.map((r): SiteSearchItem => ({ t: r.name, p: r.path, k: "Template" })),
    ...COMPETITORS.map((c): SiteSearchItem => ({ t: `ShootPortal vs ${c.name}`, p: comparePath(c.slug), k: "Comparison" })),
    ...getAllArticles().map((a): SiteSearchItem => ({ t: a.title, p: `/blog/${a.slug}`, k: "Guide" })),
    ...GLOSSARY.map((g): SiteSearchItem => ({ t: g.term, p: `/glossary#${g.slug}`, k: "Glossary" })),
  ];
}

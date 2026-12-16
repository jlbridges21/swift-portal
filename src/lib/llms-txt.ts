import { loadPriceFacts } from "@/lib/price-facts-server";
import { getCanonicalSiteUrl, SITE, siteDefinitionWithPrice } from "@/lib/site-metadata";
import { SOLUTION_GROUPS, SOLUTION_PAGES } from "@/lib/solutions";
import { TOOLS } from "@/lib/tools/registry";
import { RESOURCES } from "@/lib/resources/registry";
import { COMPETITORS, compareHeading, comparePath } from "@/lib/compare/competitors";
import { categoryPath, getAllArticles, getPublishedCategories } from "@/lib/blog/registry";
import { resolveSeoHost } from "@/lib/website/metadata-routes";
import { NOT_INCLUDED, PRODUCT_FACT_GROUPS, pricingSentence } from "@/lib/product-facts";

/**
 * /llms.txt (https://llmstxt.org): a Markdown map of the marketing site for AI assistants, and
 * /llms-full.txt with every feature's details. Built from the same registries as the sitemap and
 * the fact sheet in product-facts.ts, with the price from the live plan.
 */

/** Only the platform's own host serves llms.txt; business websites and portals get a 404. */
export async function isPlatformHost(): Promise<boolean> {
  const seo = await resolveSeoHost().catch(() => ({ kind: "platform" as const }));
  return seo.kind === "platform";
}

export async function buildLlmsTxt(full: boolean): Promise<string> {
  const base = getCanonicalSiteUrl();
  const price = await loadPriceFacts();
  const link = (title: string, path: string, note?: string) => `- [${title}](${base}${path})${note ? `: ${note}` : ""}`;
  const out: string[] = [];

  out.push(`# ${SITE.name}`, "", `> ${siteDefinitionWithPrice(price.monthly)}`, "");
  out.push(pricingSentence(price), "");
  out.push(
    "Built for real estate photographers, drone pilots, videographers and real estate media teams. Clients and agents don't need an account to pay and download. Sign up at " +
      `${base}/signup.`,
    "",
  );

  out.push("## Features", "");
  for (const g of PRODUCT_FACT_GROUPS) {
    out.push(`### ${g.label}`, "");
    for (const f of g.facts) {
      out.push(`- **${f.name}:** ${f.summary}`);
      if (full) for (const d of f.details) out.push(`  - ${d}`);
    }
    out.push("");
  }

  out.push("## Not included", "", ...NOT_INCLUDED.map((n) => `- ${n}`), "");

  out.push("## Pages", "");
  out.push(link("Home", "/", "overview"), link("Pricing", "/pricing", "one plan, every feature"), link("How it works", "/how-it-works", "from request to delivery"));
  out.push("");
  for (const g of SOLUTION_GROUPS) {
    const pages = SOLUTION_PAGES.filter((p) => p.group === g.key);
    if (!pages.length) continue;
    out.push(`### ${g.label}`, "", ...pages.map((p) => link(p.navTitle, p.path, p.description)), "");
  }

  out.push(
    "## Comparisons",
    "",
    link("All comparisons", "/compare", "ShootPortal vs other tools, with dated prices and where each one wins"),
    ...COMPETITORS.map((c) => link(compareHeading(c), comparePath(c.slug), `${c.description} Facts checked ${c.checkedAt}.`)),
    "",
  );

  out.push("## Free tools", "", ...TOOLS.map((t) => link(t.name, t.path, t.summary)), "");
  out.push("## Templates", "", ...RESOURCES.map((r) => link(r.name, r.path, r.summary)), "");
  out.push(
    "## Guides by topic",
    "",
    ...getPublishedCategories().map((c) => link(c.hubTitle, categoryPath(c.slug), full ? c.metaDescription : undefined)),
    link("Glossary", "/glossary", "real estate photography, drone (Part 107, LAANC, Remote ID) and billing terms"),
    ""
  );

  const articles = getAllArticles();
  out.push(full ? "## Articles" : "## Optional", "");
  if (!full) out.push(link("Full feature details", "/llms-full.txt"), link("Blog", "/blog"));
  for (const a of articles) out.push(link(a.title, `/blog/${a.slug}`, full ? a.description : undefined));
  out.push(link("Contact", "/contact"), link("Partner program (30% recurring commission for referrers)", "/partners"), "");

  return out.join("\n");
}

export function llmsResponse(body: string): Response {
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}

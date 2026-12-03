import type { Metadata } from "next";
import { SitePortfolio } from "@/components/website/site-pages";
import { SiteNavProvider } from "@/components/website/site-ui";
import { optionalPublicSite, requirePublicSite } from "@/lib/website/page-guard";
import { siteMetadata } from "@/lib/website/server";
import { breadcrumbLd, jsonLdScript } from "@/lib/website/structured-data";

export const dynamic = "force-dynamic";

function portfolioDescription(v: { business: { name: string }; portfolio: { category: string }[] }): string {
  const cats = Array.from(new Set(v.portfolio.map((p) => p.category.trim()).filter(Boolean))).slice(0, 3);
  return cats.length
    ? `Browse recent ${cats.join(", ").toLowerCase()} projects by ${v.business.name}, with photos, video and more from completed work.`
    : `Browse recent projects by ${v.business.name}, with photos, video and more from completed work.`;
}

export async function generateMetadata(): Promise<Metadata> {
  const site = await optionalPublicSite();
  if (!site) return { title: "Not found", robots: { index: false, follow: false } };
  return siteMetadata(site, {
    path: "/portfolio",
    title: "Portfolio",
    description: portfolioDescription(site.view),
    indexable: site.view.portfolio.length > 0,
  });
}

export default async function PortfolioPage() {
  const site = await requirePublicSite();
  return (
    <SiteNavProvider preview={false}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbLd(site, [{ name: "Home", path: "/" }, { name: "Portfolio", path: "/portfolio" }])) }} />
      <SitePortfolio view={site.view} />
    </SiteNavProvider>
  );
}

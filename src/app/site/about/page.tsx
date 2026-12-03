import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteAbout } from "@/components/website/site-pages";
import { SiteNavProvider } from "@/components/website/site-ui";
import { optionalPublicSite, requirePublicSite } from "@/lib/website/page-guard";
import { siteMetadata } from "@/lib/website/server";
import { breadcrumbLd, jsonLdScript, simplePageLd } from "@/lib/website/structured-data";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const site = await optionalPublicSite();
  if (!site?.view.about) return { title: "Not found", robots: { index: false, follow: false } };
  return siteMetadata(site, {
    path: "/about",
    title: "About",
    description: site.view.about.intro,
    image: site.view.about.image?.url ?? null,
  });
}

/** Optional About Us page. Turned off → not public (404, so search engines drop it). */
export default async function AboutPage() {
  const site = await requirePublicSite();
  if (!site.view.about) notFound();
  return (
    <SiteNavProvider preview={false}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(simplePageLd(site, "AboutPage", "/about", site.view.about.headline || "About")) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbLd(site, [{ name: "Home", path: "/" }, { name: "About", path: "/about" }])) }} />
      <SiteAbout view={site.view} />
    </SiteNavProvider>
  );
}

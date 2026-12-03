import type { Metadata } from "next";
import { SiteServices } from "@/components/website/site-pages";
import { SiteNavProvider } from "@/components/website/site-ui";
import { optionalPublicSite, requirePublicSite } from "@/lib/website/page-guard";
import { siteMetadata } from "@/lib/website/server";
import { breadcrumbLd, jsonLdScript, servicesLd } from "@/lib/website/structured-data";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const site = await optionalPublicSite();
  if (!site) return { title: "Not found", robots: { index: false, follow: false } };
  const names = site.view.allServices.map((s) => s.name).slice(0, 4).join(", ");
  return siteMetadata(site, {
    path: "/services",
    title: "Services",
    description: names ? `${names} from ${site.view.business.name}. See what’s included and request a shoot online.` : undefined,
    // No active services: the page stays reachable but isn't offered to search engines.
    indexable: site.view.allServices.length > 0,
  });
}

export default async function ServicesPage() {
  const site = await requirePublicSite();
  return (
    <SiteNavProvider preview={false}>
      {servicesLd(site) ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(servicesLd(site)) }} /> : null}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbLd(site, [{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])) }} />
      <SiteServices view={site.view} />
    </SiteNavProvider>
  );
}

import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SiteServiceAreasPage } from "@/components/website/site-local";
import { SiteNavProvider } from "@/components/website/site-ui";
import { optionalPublicSite, requirePublicSite } from "@/lib/website/page-guard";
import { siteMetadata } from "@/lib/website/server";
import { breadcrumbLd, jsonLdScript, serviceAreasIndexLd } from "@/lib/website/structured-data";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const site = await optionalPublicSite();
  const areas = site?.view.serviceAreas;
  if (!site || !areas) return { title: "Not found", robots: { index: false, follow: false } };
  const w = site.settings.website.serviceAreas;
  const sample = areas.areas.slice(0, 4).map((a) => a.city);
  return siteMetadata(site, {
    path: "/service-areas",
    ...(w.seoTitle ? { absoluteTitle: w.seoTitle } : { title: areas.headline }),
    description:
      w.seoDescription ||
      `${site.view.business.name} serves ${sample.join(", ")}${areas.areas.length > sample.length ? " and more" : ""}. Find your city to see available services and request a shoot.`.slice(0, 170),
  });
}

/** Service Areas index: a crawlable list of every enabled city page. */
export default async function ServiceAreasPage() {
  const site = await requirePublicSite();
  if (!site.view.serviceAreas) redirect("/");
  return (
    <SiteNavProvider preview={false}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(serviceAreasIndexLd(site)) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbLd(site, [{ name: "Home", path: "/" }, { name: site.view.serviceAreas.headline, path: "/service-areas" }])) }}
      />
      <SiteServiceAreasPage view={site.view} />
    </SiteNavProvider>
  );
}

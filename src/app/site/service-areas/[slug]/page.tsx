import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { SiteServiceAreaCityPage } from "@/components/website/site-local";
import { SiteNavProvider } from "@/components/website/site-ui";
import { optionalPublicSite, requirePublicSite } from "@/lib/website/page-guard";
import { loadServiceAreaPage, siteMetadata } from "@/lib/website/server";
import { breadcrumbLd, jsonLdScript, serviceAreaLd } from "@/lib/website/structured-data";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const site = await optionalPublicSite();
  const page = site ? loadServiceAreaPage(site, slug) : null;
  if (!site || !page) return { title: "Not found", robots: { index: false, follow: false } };
  return siteMetadata(site, {
    path: page.href,
    absoluteTitle: page.seo.title,
    description: page.seo.description,
    image: page.heroImage?.url ?? page.portfolio?.local[0]?.cover?.mediumUrl ?? null,
    indexable: page.seo.indexable,
  });
}

export default async function ServiceAreaCityPage({ params }: PageProps) {
  const { slug } = await params;
  const site = await requirePublicSite();
  const page = loadServiceAreaPage(site, slug);
  if (!page) {
    // A page the business turned off (or the whole feature) isn't public; unknown cities 404.
    const exists = site.settings.website.serviceAreas.cities.some((c) => c.slug === slug);
    if (exists) redirect(site.view.serviceAreas ? "/service-areas" : "/");
    notFound();
  }
  const areasName = site.view.serviceAreas?.headline ?? "Service Areas";
  return (
    <SiteNavProvider preview={false}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(serviceAreaLd(site, page)) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbLd(site, [
              { name: "Home", path: "/" },
              { name: areasName, path: "/service-areas" },
              { name: page.cityState, path: page.href },
            ])
          ),
        }}
      />
      <SiteServiceAreaCityPage view={site.view} page={page} />
    </SiteNavProvider>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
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
  // Turned-off pages (or the whole feature) and unknown cities are a real 404 — not a redirect
  // to another page, which search engines treat as a soft 404. Content is kept for re-enabling.
  if (!page) notFound();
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

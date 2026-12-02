import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SiteFaqPage } from "@/components/website/site-local";
import { SiteNavProvider } from "@/components/website/site-ui";
import { optionalPublicSite, requirePublicSite } from "@/lib/website/page-guard";
import { siteMetadata } from "@/lib/website/server";
import { breadcrumbLd, faqPageLd, jsonLdScript } from "@/lib/website/structured-data";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const site = await optionalPublicSite();
  const faq = site?.view.faq;
  if (!site || !faq) return { title: "Not found", robots: { index: false, follow: false } };
  const w = site.settings.website.faq;
  return siteMetadata(site, {
    path: "/faq",
    ...(w.seoTitle ? { absoluteTitle: w.seoTitle } : { title: faq.headline }),
    description:
      w.seoDescription ||
      (faq.intro ? faq.intro : `Answers to common questions about working with ${site.view.business.name} — booking, projects and how your media is delivered.`),
  });
}

/** Optional FAQ page. Turned off → not public (same handling as a disabled About page). */
export default async function FaqPage() {
  const site = await requirePublicSite();
  if (!site.view.faq) redirect("/");
  const ld = faqPageLd(site);
  return (
    <SiteNavProvider preview={false}>
      {ld ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(ld) }} /> : null}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbLd(site, [{ name: "Home", path: "/" }, { name: site.view.faq.headline, path: "/faq" }])) }}
      />
      <SiteFaqPage view={site.view} />
    </SiteNavProvider>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { platformPortalBrand } from "@/lib/public-host-chrome";
import { requirePlatformMarketingHost } from "@/lib/marketing-host";
import { marketingPageMetadata } from "@/lib/marketing";
import { jsonLdString, organization } from "@/lib/blog/structured-data";
import { loadBlogRenderContext } from "@/lib/blog/render-context";
import { getCanonicalSiteUrl } from "@/lib/site-metadata";
import { GLOSSARY, GLOSSARY_GROUPS, glossaryByGroup } from "@/lib/glossary";

export const revalidate = 3600;

export const metadata: Metadata = marketingPageMetadata({
  title: "Real Estate Photography and Drone Glossary",
  description:
    "Plain definitions of real estate photography, drone and business terms: HDR, flambient, window pulls, Part 107, LAANC, Remote ID, deposits, net 30 and more.",
  path: "/glossary",
});

function glossaryJsonLd() {
  const base = getCanonicalSiteUrl();
  const url = `${base}/glossary`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "DefinedTermSet",
        "@id": `${url}#terms`,
        name: "Real estate photography and drone glossary",
        url,
        hasDefinedTerm: GLOSSARY.map((t) => ({
          "@type": "DefinedTerm",
          "@id": `${url}#${t.slug}`,
          name: t.term,
          description: t.definition,
          url: `${url}#${t.slug}`,
          inDefinedTermSet: `${url}#terms`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: base },
          { "@type": "ListItem", position: 2, name: "Glossary", item: url },
        ],
      },
      organization(base),
    ],
  };
}

export default async function GlossaryPage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();
  const trialNote = ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null;

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={trialNote}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(glossaryJsonLd()) }} />
        <div className="mk-blog">
          <section className="border-b border-[#E2E8F0] bg-gradient-to-b from-white to-[#F8FAFC]">
            <div className="mx-auto max-w-4xl px-4 pb-10 pt-12 sm:px-6 sm:pt-16 lg:px-8">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#4F46E5]">Glossary</p>
              <h1 className="mt-4 text-[2rem] font-bold leading-[1.12] tracking-tight text-[#0F172A] sm:text-5xl">
                Real estate photography and drone glossary
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#475569] sm:text-lg">
                Plain definitions of {GLOSSARY.length} terms real estate photographers, drone pilots and videographers use every
                week, from bracketing and window pulls to LAANC, Remote ID and net 30. FAA terms link to the FAA&apos;s own pages.
              </p>
              <nav aria-label="Glossary sections" className="mt-6 flex flex-wrap gap-2">
                {GLOSSARY_GROUPS.map((g) => (
                  <a
                    key={g.key}
                    href={`#${g.key}`}
                    className="inline-flex min-h-10 items-center rounded-full border border-[#E2E8F0] bg-white px-4 text-sm font-semibold text-[#0F172A] transition hover:border-[#C7D2FE] hover:text-[#4F46E5]"
                  >
                    {g.label}
                  </a>
                ))}
              </nav>
            </div>
          </section>

          <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
            {GLOSSARY_GROUPS.map((g) => (
              <section key={g.key} id={g.key} aria-labelledby={`${g.key}-title`} className="scroll-mt-24 pb-12">
                <h2 id={`${g.key}-title`} className="text-2xl font-semibold tracking-tight text-[#0F172A]">
                  {g.label}
                </h2>
                <dl className="mt-6 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
                  {glossaryByGroup(g.key).map((t) => (
                    <div key={t.slug} id={t.slug} className="scroll-mt-24 py-5">
                      <dt className="text-lg font-semibold text-[#0F172A]">
                        <a href={`#${t.slug}`} className="hover:text-[#4F46E5]">
                          {t.term}
                        </a>
                      </dt>
                      <dd className="mt-2 text-[0.98rem] leading-relaxed text-[#334155]">
                        <p>{t.definition}</p>
                        {t.link || t.source ? (
                          <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                            {t.link ? (
                              <Link href={t.link.href} className="inline-flex items-center gap-1 font-semibold text-[#4F46E5] hover:text-[#3730A3]">
                                {t.link.label} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                              </Link>
                            ) : null}
                            {t.source ? (
                              <a href={t.source.href} target="_blank" rel="noopener" className="inline-flex items-center gap-1 text-[#475569] hover:text-[#0F172A]">
                                {t.source.label} <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                              </a>
                            ) : null}
                          </p>
                        ) : null}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>
        </div>
      </MarketingShell>
    </BrandProvider>
  );
}

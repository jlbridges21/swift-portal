import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { platformPortalBrand } from "@/lib/public-host-chrome";
import { requirePlatformMarketingHost } from "@/lib/marketing-host";
import { marketingPageMetadata } from "@/lib/marketing";
import { loadBlogRenderContext } from "@/lib/blog/render-context";
import { jsonLdString } from "@/lib/blog/structured-data";
import { graph, webPageNode } from "@/lib/marketing-jsonld";
import { getCanonicalSiteUrl } from "@/lib/site-metadata";
import { FinalCta, PricingStrip, RelatedReading, Section, SolutionFaq } from "@/components/solutions/solution-sections";
import { COMPARE_INDEX, COMPETITORS, compareHeading, comparePath, fillPrice, formatCheckedDate, priceText, type Competitor } from "@/lib/compare/competitors";
import { CompareHero, LimitList } from "./compare-parts";

/** /compare: index of the "ShootPortal vs X" pages. */

export const revalidate = 300;
export const metadata: Metadata = marketingPageMetadata({
    fileOgImage: true,
  title: COMPARE_INDEX.title,
  description: COMPARE_INDEX.description,
  path: COMPARE_INDEX.path,
});

const GROUPS: readonly { label: string; slugs: readonly Competitor["slug"][] }[] = [
  { label: "Real estate media platforms", slugs: ["aryeo", "hdphotohub", "tonomo", "spiro", "fotello"] },
  {
    label: "Client management (CRM) tools",
    slugs: ["honeybook", "dubsado", "studio-ninja", "17hats", "iris-works", "vsco-workspace", "sprout-studio"],
  },
  { label: "Client galleries and print sales", slugs: ["pixieset", "shootproof", "pic-time"] },
  { label: "Video review and editing services", slugs: ["frame-io", "boxbrownie"] },
];

const FAQ = [
  {
    q: "How do you keep these comparisons fair?",
    a: "Competitor prices and features come only from each vendor's own pages, and every page shows the date we checked them. Each page has a section on where the other product wins, and a list of what ShootPortal doesn't do.",
  },
  {
    q: "How much does ShootPortal cost?",
    a: "ShootPortal is {price}. It's one plan with every feature, no listing caps and no per-delivery fees, and ShootPortal takes 0% of your client payments.",
  },
  {
    q: "What does ShootPortal not do?",
    a: "It has no contract templates (you can e-sign your own PDF contracts), no client questionnaires, no print sales, no Zillow Showcase delivery and no syndication to the MLS or Zillow. It isn't full accounting software, so keep QuickBooks or Xero for your books.",
  },
  {
    q: "Can I keep my domain and payment history if I switch?",
    a: "Yes. Connect your own domain with up to 30 redirects from your old site, and import past payments from a Stripe or spreadsheet CSV so your revenue history carries over.",
  },
];

export default async function CompareIndexPage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();
  const price = priceText(ctx.studioMonthly, ctx.studioAnnual);
  const base = getCanonicalSiteUrl();

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdString(
              graph(
                webPageNode(COMPARE_INDEX.path, "ShootPortal comparisons", COMPARE_INDEX.description, [{ name: "Compare", path: COMPARE_INDEX.path }]),
                {
                  "@type": "ItemList",
                  itemListElement: COMPETITORS.map((c, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    name: compareHeading(c),
                    url: `${base}${comparePath(c.slug)}`,
                  })),
                },
              ),
            ),
          }}
        />

        <CompareHero
          crumbs={[{ name: "Home", href: "/" }, { name: "Compare" }]}
          eyebrow="Compare"
          title="Compare ShootPortal with Aryeo, HDPhotoHub, HoneyBook and more"
          subtitle={
            <>
              Side-by-side looks at ShootPortal and the tools photographers most often weigh it against. Every page has dated prices,
              where the other tool wins, and what ShootPortal doesn&apos;t do.
            </>
          }
          ctaId="compare:hero"
          ctx={ctx}
        />

        {GROUPS.map((g, gi) => (
          <Section key={g.label} eyebrow="Compare" title={g.label} tone={gi % 2 ? "white" : "cloud"}>
            <ul className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2">
              {g.slugs.map((slug) => {
                const c = COMPETITORS.find((x) => x.slug === slug);
                if (!c) return null;
                return (
                  <li key={c.slug}>
                    <Link
                      href={comparePath(c.slug)}
                      className="group flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-6 transition hover:border-[#C7D2FE] hover:shadow-[0_20px_50px_-40px_rgba(79,70,229,0.6)]"
                    >
                      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B]">{c.kind}</span>
                      <span className="mt-2 text-xl font-semibold text-[#0F172A]">{compareHeading(c)}</span>
                      <span className="mt-2 text-sm leading-relaxed text-[#475569]">{c.summary}</span>
                      <span className="mt-auto flex items-center justify-between pt-4 text-sm">
                        <span className="text-xs text-[#64748B]">Checked {formatCheckedDate(c.checkedAt)}</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#4F46E5] group-hover:text-[#3730A3]">
                          Compare <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Section>
        ))}

        <Section
          eyebrow="Honest limits"
          title="What ShootPortal doesn't do"
          intro="Know before you switch. If one of these is a must-have, keep the tool you use for it today."
        >
          <LimitList
            items={[
              "Contract templates (e-sign your own PDFs instead)",
              "Client questionnaires",
              "Print sales and online stores",
              "Zillow Showcase delivery",
              "Syndication to the MLS or Zillow",
              "Full accounting (keep QuickBooks or Xero)",
            ]}
          />
        </Section>

        <Section eyebrow="Pricing" title="One plan, every feature" tone="cloud">
          <PricingStrip ctx={ctx} ctaId="compare:pricing" />
        </Section>

        <Section eyebrow="FAQ" title="Comparison questions">
          <SolutionFaq items={FAQ.map((f) => ({ q: f.q, a: <p>{fillPrice(f.a, price)}</p> }))} />
        </Section>

        <Section eyebrow="Read more" title="Longer comparisons on the blog" tone="cloud">
          <RelatedReading slugs={["shootportal-vs-aryeo-vs-hdphotohub", "best-real-estate-photography-software", "best-photography-crm-software", "pixieset-alternatives", "frame-io-alternatives", "honeybook-alternatives"]} />
        </Section>

        <FinalCta
          ctaId="compare:final"
          ctx={ctx}
          title="Compare it with your own business"
          body="Start free, add your logo and services, and run your next job from request to delivery."
        />
      </MarketingShell>
    </BrandProvider>
  );
}

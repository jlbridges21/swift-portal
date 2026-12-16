import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { platformPortalBrand } from "@/lib/public-host-chrome";
import { requirePlatformMarketingHost } from "@/lib/marketing-host";
import { marketingPageMetadata } from "@/lib/marketing";
import { loadBlogRenderContext } from "@/lib/blog/render-context";
import { jsonLdString } from "@/lib/blog/structured-data";
import { graph, softwareNode, webPageNode } from "@/lib/marketing-jsonld";
import { SITE } from "@/lib/site-metadata";
import { CLIENT_ACCESS_ANSWER, ESIGN_SENTENCE, NOT_INCLUDED, PRODUCT_FACT_GROUPS, type ProductFactGroup } from "@/lib/product-facts";
import { FinalCta, GradientText, PricingStrip, Section, SolutionFaq, SolutionHero } from "@/components/solutions/solution-sections";
import { AppWindow } from "@/components/marketing/growth/growth-parts";
import { Testimonials } from "@/components/marketing/testimonials";
import { MEDIA, type SolutionImageAsset } from "@/lib/solution-media";

/** /features: every feature in one sentence, grouped Win / Run / Earn / Team, with an anchor per feature. */

const PATH = "/features";
const TITLE = "All Features: Website, Booking, Payments";
const DESCRIPTION =
  "Every ShootPortal feature in one place: website and city pages, Instant Booking, estimates, calendar, editor, delivery, payments and property websites.";

export const revalidate = 300;
export const metadata: Metadata = marketingPageMetadata({
    fileOgImage: true, title: TITLE, description: DESCRIPTION, path: PATH });

const GROUP_VISUAL: Record<ProductFactGroup["key"], { image: SolutionImageAsset; url: string; caption: string }> = {
  win: { image: MEDIA.growth.siteHome, url: "www.yourbusiness.com", caption: "A business website built during setup." },
  run: { image: MEDIA.booking.hero, url: "yourbusiness.shootportal.app/admin/calendar", caption: "The shoot calendar, with the drive between shoots." },
  earn: { image: MEDIA.growth.clientOffer, url: "yourbusiness.shootportal.app/dashboard/projects", caption: "The agent's offer on a delivered listing." },
  team: { image: MEDIA.team.period, url: "yourbusiness.shootportal.app/admin/team-pay", caption: "Team pay for a pay period, ready to approve." },
};

const FAQ = [
  {
    q: "Is every feature included in the one plan?",
    a: "Yes. There is one ShootPortal plan with every feature on this page. There are no add-on modules, per-project fees or per-delivery fees.",
  },
  {
    q: "Do my clients need an account?",
    a: CLIENT_ACCESS_ANSWER,
  },
  {
    q: "Does ShootPortal replace my accounting software?",
    a: "No. ShootPortal handles estimates, invoices, payments and receipts for each job. Keep QuickBooks or Xero for your books; Team pay exports CSV files for QuickBooks and Gusto.",
  },
  {
    q: "Does ShootPortal have contracts or e-signatures?",
    a: `${ESIGN_SENTENCE} Clients also approve estimates online. Questionnaires aren't included; the full list of what is not included is on this page.`,
  },
  {
    q: "Can I use it on my phone?",
    a: "Yes. ShootPortal runs in the browser on any device, and your client portal installs to a phone's Home Screen under your business name and icon. Owners and admins can turn on push notifications; clients get email and in-app notifications.",
  },
];

export default async function FeaturesPage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();
  const featureNames = PRODUCT_FACT_GROUPS.flatMap((g) => g.facts.map((f) => f.name));

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdString(
              graph(
                webPageNode(PATH, "ShootPortal features", DESCRIPTION, [{ name: "Features", path: PATH }]),
                { ...softwareNode(ctx.studioMonthly, ctx.trialDays, ctx.studioAnnual), featureList: featureNames },
              ),
            ),
          }}
        />

        <SolutionHero
          heading="title"
          eyebrow="Features"
          title={
            <>
              Everything you need to <GradientText>win, run and get paid</GradientText> for every shoot
            </>
          }
          subtitle={<>{SITE.definition}</>}
          ctaId="features:hero"
          ctx={ctx}
          secondary={{ href: "/how-it-works", label: "See how it works" }}
          visual={
            <figure>
              <AppWindow image={MEDIA.analytics.commandCenter} url="yourbusiness.shootportal.app/admin" priority />
              <figcaption className="mt-3 text-center text-xs text-[#64748B]">
                The Command Center. Every screen on this page is real ShootPortal, shown with sample client data.
              </figcaption>
            </figure>
          }
        />

        {/* Jump links to each group (sticky under the header on large screens). */}
        <nav aria-label="Feature groups" className="sticky top-16 z-30 border-b border-[#E2E8F0] bg-white/95 backdrop-blur">
          <ul className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-3 text-sm sm:px-6 lg:px-8">
            {PRODUCT_FACT_GROUPS.map((g) => (
              <li key={g.key} className="shrink-0">
                <a href={`#${g.key}`} className="inline-flex rounded-full border border-[#E2E8F0] px-3.5 py-1.5 font-medium text-[#334155] hover:border-[#C7D2FE] hover:text-[#3730A3]">
                  {g.label}
                </a>
              </li>
            ))}
            <li className="shrink-0">
              <a href="#not-included" className="inline-flex rounded-full border border-[#E2E8F0] px-3.5 py-1.5 font-medium text-[#334155] hover:border-[#C7D2FE] hover:text-[#3730A3]">
                Not included
              </a>
            </li>
          </ul>
        </nav>

        {PRODUCT_FACT_GROUPS.map((g, gi) => {
          const v = GROUP_VISUAL[g.key];
          return (
            <Section key={g.key} id={g.key} eyebrow={g.label} title={g.blurb} tone={gi % 2 ? "cloud" : "white"}>
              <figure className="mk-reveal mx-auto mb-12 max-w-4xl">
                <AppWindow image={v.image} url={v.url} />
                <figcaption className="mt-3 text-center text-xs text-[#64748B]">
                  {v.caption}
                </figcaption>
              </figure>
              <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {g.facts.map((f) => (
                  <li key={f.id} id={f.id} className="flex scroll-mt-32 flex-col rounded-2xl border border-[#E2E8F0] bg-white p-6">
                    <h3 className="text-lg font-semibold text-[#0F172A]">{f.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">{f.summary}</p>
                    {f.details.length ? (
                      <ul className="mt-3 space-y-1.5 text-sm text-[#475569]">
                        {f.details.map((d) => (
                          <li key={d} className="flex gap-2">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" aria-hidden />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {f.href ? (
                      <Link href={f.href} className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-[#4F46E5] hover:text-[#3730A3]">
                        Learn more <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                      </Link>
                    ) : null}
                  </li>
                ))}
              </ul>
            </Section>
          );
        })}

        <Section
          id="not-included"
          eyebrow="Honest limits"
          title="What ShootPortal doesn't do"
          intro="Know before you switch. If one of these is a must-have, keep the tool you use for it today."
        >
          <ul className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-2">
            {NOT_INCLUDED.map((n) => (
              <li key={n} className="flex gap-2.5 rounded-xl border border-[#E2E8F0] bg-white p-4 text-sm text-[#334155]">
                <Minus className="mt-0.5 h-4 w-4 shrink-0 text-[#64748B]" aria-hidden />
                <span>{n}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section eyebrow="Pricing" title="Every feature, one plan" tone="cloud">
          <PricingStrip ctx={ctx} ctaId="features:pricing" />
        </Section>

        <Section eyebrow="FAQ" title="Feature questions">
          <SolutionFaq items={FAQ.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />
        </Section>

        <Testimonials />

        <FinalCta
          ctaId="features:final"
          ctx={ctx}
          title="See every feature with your own business"
          body="Start free, add your logo and services, and your website, booking form and client portal are live in about 10 minutes."
        />
      </MarketingShell>
    </BrandProvider>
  );
}

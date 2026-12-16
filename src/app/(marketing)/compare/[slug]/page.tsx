import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { platformPortalBrand } from "@/lib/public-host-chrome";
import { requirePlatformMarketingHost } from "@/lib/marketing-host";
import { marketingPageMetadata } from "@/lib/marketing";
import { loadBlogRenderContext } from "@/lib/blog/render-context";
import { jsonLdString } from "@/lib/blog/structured-data";
import { graph, webPageNode } from "@/lib/marketing-jsonld";
import { FinalCta, PricingStrip, RelatedReading, Section, SolutionFaq } from "@/components/solutions/solution-sections";
import {
  COMPETITORS,
  compareHeading,
  comparePath,
  fillPrice,
  formatCheckedDate,
  getCompetitor,
  priceText,
} from "@/lib/compare/competitors";
import { Testimonials } from "@/components/marketing/testimonials";
import { MEDIA, type SolutionImageAsset } from "@/lib/solution-media";
import type { Competitor } from "@/lib/compare/competitors";
import { ChooseCards, CompareHero, CompareShot, CompareTable, LimitList, PointGrid, SwitchBand, SwitchSteps } from "../compare-parts";

/** /compare/{slug}: ShootPortal vs one competitor, driven by src/lib/compare/competitors.ts. */

export const revalidate = 300;
export const dynamicParams = false;

type PageProps = { params: Promise<{ slug: string }> };

/** One real screen per page, picked to show what that competitor's buyers ask about most. */
const SHOTS: Record<Competitor["slug"], { image: SolutionImageAsset; url: string; caption: string }> = {
  aryeo: {
    image: MEDIA.growth.propertyEditor,
    url: "yourbusiness.shootportal.app/dashboard/projects",
    caption: "The property website editor: six designs for each listing, which you can include or sell to the agent.",
  },
  hdphotohub: {
    image: MEDIA.portal.desktop,
    url: "yourbusiness.shootportal.app/portal",
    caption: "What the agent sees: the branded portal with the delivered gallery, Download All and the paid balance.",
  },
  honeybook: {
    image: MEDIA.booking.hero,
    url: "yourbusiness.shootportal.app/dashboard/calendar",
    caption: "The shoot calendar, with each photographer in a color and the drive between shoots on every day.",
  },
  dubsado: {
    image: MEDIA.growth.messages,
    url: "yourbusiness.shootportal.app/dashboard/projects",
    caption: "A client's message thread, shown with the project's proposal, payment and shoot events.",
  },
  tonomo: {
    image: MEDIA.booking.settings,
    url: "yourbusiness.shootportal.app/dashboard/settings",
    caption: "Instant Booking settings: booking mode, calendars that block times, working hours, buffers and a daily shoot limit.",
  },
  spiro: {
    image: MEDIA.team.period,
    url: "yourbusiness.shootportal.app/dashboard/team",
    caption: "Team pay: each photographer's shoots, time on site, drive time and miles, ready to approve.",
  },
  pixieset: {
    image: MEDIA.portal.desktop,
    url: "yourbusiness.shootportal.app/portal",
    caption: "What the agent sees: the branded portal with the delivered gallery, Download All and the paid balance.",
  },
  shootproof: {
    image: MEDIA.booking.twoViews,
    url: "yourbusiness.shootportal.app",
    caption: "Instant Booking: the client picks an open time after requesting a shoot, with the instant estimate shown above.",
  },
  "pic-time": {
    image: MEDIA.realEstate.twoSided,
    url: "yourbusiness.shootportal.app/dashboard/projects",
    caption: "Your estimate next to the agent's view of the official proposal, with Approve and Request changes, on the same project as delivery.",
  },
  "studio-ninja": {
    image: MEDIA.delivery.gallery,
    url: "yourbusiness.shootportal.app/dashboard/media",
    caption: "The media library: listing photos and aerials with their address, size and date, delivered from the project.",
  },
  "sprout-studio": {
    image: MEDIA.growth.siteCity,
    url: "yourbusiness.shootportal.app",
    caption: "A service area page for one town, with its own headline and a Book a Shoot button.",
  },
  "17hats": {
    image: MEDIA.portal.desktop,
    url: "yourbusiness.shootportal.app/portal",
    caption: "What the client sees: the branded portal with the delivered gallery, Download All and the paid balance.",
  },
  "iris-works": {
    image: MEDIA.videoReview.features,
    url: "yourbusiness.shootportal.app/dashboard/projects",
    caption: "Video review: time-stamped comments, reply and resolve, and a new version on the same deliverable.",
  },
  "vsco-workspace": {
    image: MEDIA.booking.hero,
    url: "yourbusiness.shootportal.app/dashboard/calendar",
    caption: "The shoot calendar, with each photographer in a color and the drive between shoots on every day.",
  },
  "frame-io": {
    image: MEDIA.videoReview.twoSided,
    url: "yourbusiness.shootportal.app/dashboard/projects",
    caption: "The client's project in their portal next to your video review screen, with version 2 and a time-stamped comment.",
  },
  fotello: {
    image: MEDIA.growth.siteCity,
    url: "yourbusiness.shootportal.app",
    caption: "A service area page for one town, with its own headline and a Book a Shoot button.",
  },
  boxbrownie: {
    image: MEDIA.invoicing.clientView,
    url: "yourbusiness.shootportal.app/dashboard/projects",
    caption: "Your payments screen next to the client's outstanding payments in their portal.",
  },
};

export function generateStaticParams() {
  return COMPETITORS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const c = getCompetitor((await params).slug);
  if (!c) return {};
  return marketingPageMetadata({
    fileOgImage: true, title: c.title, description: c.description, path: comparePath(c.slug) });
}

export default async function ComparePage({ params }: PageProps) {
  await requirePlatformMarketingHost();
  const c = getCompetitor((await params).slug);
  if (!c) notFound();
  const ctx = await loadBlogRenderContext();
  const path = comparePath(c.slug);
  const price = priceText(ctx.studioMonthly, ctx.studioAnnual);
  const checked = formatCheckedDate(c.checkedAt);
  const heading = compareHeading(c);
  const alongside = c.relation === "alongside";
  const others = COMPETITORS.filter((o) => o.slug !== c.slug);

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdString(
              graph(
                webPageNode(path, heading, c.description, [
                  { name: "Compare", path: "/compare" },
                  { name: heading, path },
                ]),
              ),
            ),
          }}
        />

        <CompareHero
          crumbs={[{ name: "Home", href: "/" }, { name: "Compare", href: "/compare" }, { name: heading }]}
          eyebrow={`Comparison · checked ${checked}`}
          title={heading}
          subtitle={
            <>
              {c.summary}{" "}
              ShootPortal is all-in-one software for real estate photographers, drone pilots and videographers, from your
              website and booking to delivery and payment. We make ShootPortal, so we&apos;ve kept this fair and dated.
            </>
          }
          ctaId={`compare-${c.slug}:hero`}
          ctx={ctx}
        >
          <ChooseCards name={c.name} them={c.chooseThem} us={c.chooseUs} verb={alongside ? "Use" : "Choose"} />
        </CompareHero>

        <Section
          id="table"
          eyebrow="Side by side"
          title={alongside ? `${c.name} and ShootPortal: what each one does` : `${c.name} vs ShootPortal: features and pricing`}
          tone="cloud"
        >
          <CompareTable name={c.name} heading={heading} rows={c.rows} price={price} checkedLabel={checked} sources={c.sources} />
        </Section>

        <Section
          id="where-they-win"
          eyebrow="Being fair"
          title={alongside ? `What ${c.name} does` : `Where ${c.name} wins`}
          intro={`Things ${c.name} does that ShootPortal doesn't, or does differently.`}
        >
          <PointGrid points={c.theyWin} price={price} />
        </Section>

        <Section id="where-shootportal-wins" eyebrow="Our side" title={alongside ? "What ShootPortal adds" : "Where ShootPortal wins"} tone="cloud">
          <PointGrid points={c.weWin} price={price} tone="brand" />
          <CompareShot {...SHOTS[c.slug]} />
        </Section>

        <Testimonials />

        <Section
          id="limits"
          eyebrow="Honest limits"
          title="What ShootPortal doesn't do"
          intro="Know before you switch. If one of these is a must-have, keep the tool you use for it today."
        >
          <LimitList items={c.limits} />
        </Section>

        <Section
          id="switching"
          eyebrow={alongside ? "Using both" : "Switching"}
          title={alongside ? `Using ${c.name} with ShootPortal` : `Moving from ${c.name} to ShootPortal`}
          tone="cloud"
        >
          <SwitchSteps note={c.switchingNote} />
        </Section>

        {alongside ? null : <SwitchBand name={c.name} ctaId={`compare-${c.slug}:switch`} ctx={ctx} />}

        <Section eyebrow="Pricing" title="One plan, every feature">
          <PricingStrip ctx={ctx} ctaId={`compare-${c.slug}:pricing`} />
        </Section>

        <Section eyebrow="FAQ" title={`${heading} questions`} tone="cloud">
          <SolutionFaq items={c.faqs.map((f) => ({ q: f.q, a: <p>{fillPrice(f.a, price)}</p> }))} />
        </Section>

        <Section eyebrow="Read more" title="In-depth comparisons on the blog">
          <RelatedReading slugs={c.blog} />
          <nav aria-label="Other comparisons" className="mx-auto mt-12 max-w-4xl text-center">
            <p className="text-sm font-semibold text-[#0F172A]">More comparisons</p>
            <ul className="mt-3 flex flex-wrap justify-center gap-2 text-sm">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={comparePath(o.slug)}
                    className="inline-flex rounded-full border border-[#E2E8F0] px-3.5 py-1.5 font-medium text-[#334155] hover:border-[#C7D2FE] hover:text-[#3730A3]"
                  >
                    {compareHeading(o)}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/compare" className="inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 font-semibold text-[#4F46E5] hover:text-[#3730A3]">
                  All comparisons <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </li>
            </ul>
          </nav>
        </Section>

        <FinalCta
          ctaId={`compare-${c.slug}:final`}
          ctx={ctx}
          title={`Try ShootPortal next to ${c.name}`}
          body="Start free, add your logo and services, and run your next job from request to delivery."
        />
      </MarketingShell>
    </BrandProvider>
  );
}

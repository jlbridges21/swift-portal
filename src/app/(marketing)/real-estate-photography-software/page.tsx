import type { Metadata } from "next";
import Link from "next/link";
import { CalendarClock, Check, CreditCard, FolderSearch, MapPinned, Receipt } from "lucide-react";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { PropertyDesignSwitcher } from "@/components/marketing/growth/property-design-switcher";
import { CLIENT_ACCESS_ANSWER } from "@/lib/product-facts";
import { platformPortalBrand } from "@/lib/public-host-chrome";
import { requirePlatformMarketingHost } from "@/lib/marketing-host";
import { loadBlogRenderContext } from "@/lib/blog/render-context";
import { getSolutionPage, solutionCtaId, type CtaPlacement } from "@/lib/solutions";
import { solutionJsonLd, solutionMetadata } from "@/lib/solutions-seo";
import { jsonLdString } from "@/lib/blog/structured-data";
import {
  DemoShowcase,
  FeatureSpotlight,
  GradientText,
  HowItConnects,
  PageClose,
  ProblemGrid,
  REAL_CAPTURE_NOTE,
  Section,
  SolutionHero,
} from "@/components/solutions/solution-sections";
import { FloatingChip } from "@/components/solutions/solution-visuals";
import { ShowcaseImage } from "@/components/solutions/solution-media";
import { MEDIA } from "@/lib/solution-media";
import { CrmRecordDiagram } from "@/components/blog/diagrams";

const PAGE = getSolutionPage("real-estate-software");
const cta = (p: CtaPlacement) => solutionCtaId(PAGE.key, p);
const A = "font-medium text-[#4F46E5] underline underline-offset-2";

export const revalidate = 300;
export const metadata: Metadata = solutionMetadata(PAGE);

export default async function RealEstatePhotographySoftwarePage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(solutionJsonLd(PAGE, ctx)) }} />

        <SolutionHero
          eyebrow="Real estate photography software"
          title={
            <>
              Real estate photography software for <GradientText>listing shoots</GradientText>
            </>
          }
          subtitle={
            <>
              Agents request a shoot for a listing and see your price, travel fee included. Lock downloads until they pay, then they get
              MLS-ready files, and you can sell them a property website for the same listing.
            </>
          }
          ctaId={cta("hero")}
          ctx={ctx}
          secondary={{ href: "#property-websites", label: "See property websites" }}
          visual={
            <div className="relative pb-10 pt-6">
              <ShowcaseImage image={MEDIA.realEstate.heroDashboard} frame="none" priority sizes="(min-width: 1024px) 50vw, 100vw" className="-mx-2 sm:mx-0" />
              <FloatingChip icon={Check} title="Estimate approved" detail="Listing package + aerials" tone="emerald" className="-left-1 top-0 hidden sm:-left-4 sm:flex" />
              <FloatingChip icon={CalendarClock} title="Shoot confirmed" detail="Agent accepted Sat 10:00 AM" tone="indigo" className="-right-1 top-1/3 sm:-right-6" delayMs={600} />
              <FloatingChip icon={CreditCard} title="Paid · downloads unlocked" detail="Straight to your Stripe" tone="amber" className="bottom-0 left-6" delayMs={1200} />
            </div>
          }
        />

        <Section
          eyebrow="Sound familiar?"
          title="Great listing photos. Messy business around them."
          intro="Listing work is fast and repeat. The admin around each address is what slows you down."
          tone="cloud"
        >
          <ProblemGrid
            items={[
              { icon: MapPinned, title: "Pricing the drive from memory", body: "The listing is 40 minutes out, and the travel fee gets forgotten or guessed." },
              { icon: Receipt, title: "Chasing payment after delivery", body: "The files go out, the invoice sits, and you send another polite reminder a week later." },
              { icon: FolderSearch, title: "Lost download links", body: "The agent can't find last month's folder when the listing relaunches or the assistant needs MLS sizes." },
            ]}
          />
        </Section>

        <DemoShowcase
          title="Watch a listing go from request to MLS download"
          intro="A narrated one-minute walkthrough of the real app: the agent's request and instant estimate, the proposal, the shoot on your calendar, payment, and the final download. Tap any step to jump to it."
          video={MEDIA.realEstate.demo}
          points={[
            "The agent requests your listing package on your branded portal",
            "You send the proposal and the agent approves it",
            "The agent pays by card, then downloads full-size or MLS-size files",
          ]}
          ctaId={cta("demo")}
          trialDays={ctx.trialDays}
          ctaLabel="Try it on your next listing"
        />

        <Section eyebrow="Built for listing work" title="Every listing, from the agent's request to the download">
          <div className="space-y-20 lg:space-y-28">
            <FeatureSpotlight
              eyebrow="Agents and their listings"
              title="Every agent, with every address you've shot for them"
              body={
                <p>
                  Each agent has a client record with contact details, notes, and a timeline of messages and activity. It lists every
                  property you&apos;ve shot for them, with revenue and the balance still owed. When the listing relaunches, the files are
                  one click away.
                </p>
              }
              bullets={[
                <>
                  More on this:{" "}
                  <Link href="/real-estate-photography-crm" className={A}>
                    real estate photography CRM
                  </Link>
                </>,
              ]}
              visual={<CrmRecordDiagram />}
            />
            <FeatureSpotlight
              reverse
              eyebrow="Request to shoot"
              title="A quote for the listing, with the drive priced in"
              body={
                <p>
                  The agent requests a shoot with the property address, a service from your catalog, a preferred date, and project notes.
                  A preliminary estimate goes out right away, with a travel fee from the driving distance: per mile with free miles, or by
                  distance tiers, with an optional cap. The agent approves your proposal online and picks a shoot time.
                </p>
              }
              bullets={[
                "Addresses outside your area can require a quote",
                <>
                  More on booking:{" "}
                  <Link href="/photography-booking-software" className={A}>
                    Instant Booking and offered times
                  </Link>
                </>,
              ]}
              visual={<ShowcaseImage image={MEDIA.realEstate.twoSided} />}
              caption="Your estimate (left) and the agent's approval view (right). Real ShootPortal screens."
            />
            <FeatureSpotlight
              eyebrow="Paid, then downloaded"
              title="Get paid before they download"
              body={
                <p>
                  Take a deposit when the agent approves and the balance later, or the full amount. The agent pays by card straight to
                  your own Stripe account. Turn on payment-gated downloads and the agent can preview everything right away, while the
                  downloads open once the final payment clears and the project moves to Delivered.
                </p>
              }
              bullets={[
                "Full-size files for print and MLS-size (2048px) files, one at a time or as a ZIP",
                "Photos, video, Matterport, Kuula and CloudPano tours on one link per property",
                "Share a view-only link with a co-listing agent or assistant",
              ]}
              visual={<ShowcaseImage image={MEDIA.realEstate.mediaDelivery} />}
              caption={REAL_CAPTURE_NOTE}
            />
          </div>
          <p className="mx-auto mt-16 max-w-3xl text-center text-sm leading-relaxed text-[#64748B]">
            ShootPortal doesn&apos;t deliver to Zillow Showcase or syndicate listings to the MLS. See{" "}
            <Link href="/features#not-included" className={A}>
              what&apos;s not included
            </Link>
            .
          </p>
        </Section>

        <Section
          id="property-websites"
          eyebrow="Earn more on every listing"
          title="Sell the agent a property website for the listing"
          intro="ShootPortal builds a property website from the delivered photos, video and tours, in one of six designs. The Social Media Kit adds posts, Stories, a carousel and a print flyer with a QR code. Include them free or sell them as add-ons."
          tone="cloud"
        >
          <PropertyDesignSwitcher className="mk-reveal mx-auto max-w-5xl" />
          <ul className="mx-auto mt-10 grid max-w-4xl gap-3 text-sm text-[#1E293B] sm:grid-cols-3">
            <li className="flex gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" aria-hidden />
              <span>The agent sees the offer on the delivered listing and pays by card or adds it to the invoice</span>
            </li>
            <li className="flex gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" aria-hidden />
              <span>Each agent&apos;s branding is saved, and one switch makes the site unbranded for MLS rules</span>
            </li>
            <li className="flex gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" aria-hidden />
              <span>The money goes to your Stripe account. ShootPortal takes 0%</span>
            </li>
          </ul>
          <p className="mt-8 text-center text-sm text-[#64748B]">
            <Link href="/property-websites" className={A}>
              See property websites and the Social Media Kit
            </Link>
          </p>
        </Section>

        <HowItConnects
          body="Each listing is one project: the agent's request, the estimate, the shoot, the payment, and the downloads. The agent's record keeps every listing you've shot for them."
          links={[
            { href: "/photography-booking-software", label: "Instant Booking" },
            { href: "/real-estate-photography-crm", label: "Agent CRM" },
            { href: "/real-estate-photography-workflow-software", label: "Automations" },
          ]}
        />

        <PageClose
          ctx={ctx}
          ctaPrefix={`seo:${PAGE.key}`}
          faqTitle="Real estate photography software questions"
          faq={[
            {
              q: "What does real estate photography software do?",
              a: (
                <p>
                  It runs the business around each listing shoot: the agent&apos;s request, the quote, the shoot time, payment, and the
                  download link. ShootPortal keeps all of that on one project per listing, in a portal branded to you.
                </p>
              ),
            },
            {
              q: "How are travel fees calculated?",
              a: (
                <p>
                  From the driving distance between your business address and the listing. Charge per mile after a number of free miles, or set
                  distance tiers, with an optional cap. The fee is added to the preliminary estimate the agent sees.
                </p>
              ),
            },
            {
              q: "How do I get paid?",
              a: (
                <p>
                  You connect your own Stripe account during setup. Agents pay by card through Stripe and the money goes to your account;
                  Stripe&apos;s standard processing fees apply. You can require a deposit on approval and lock downloads until the final
                  payment.
                </p>
              ),
            },
            {
              q: "Do agents need an account?",
              a: <p>{CLIENT_ACCESS_ANSWER}</p>,
            },
            {
              q: "Can I sell property websites to agents?",
              a: (
                <p>
                  Yes. Set the property website and the Social Media Kit to Included or Paid, and choose per project whether each is offered.
                  Paid add-ons default to $49 and $29, and you can change the prices or offer a bundle. The agent sees the offer on the
                  delivered listing. Selling is off until
                  you turn it on.
                </p>
              ),
            },
          ]}
          keepReading={{
            articles: ["best-real-estate-photography-software", "shootportal-vs-aryeo-vs-hdphotohub"],
            tools: ["real-estate-pricing"],
            resources: ["real-estate-photography-shot-list"],
          }}
          finalTitle="Put your next listing through ShootPortal"
          finalBody="Set up your listing packages and travel fees, send agents your request link, and get paid before the downloads open."
        />
      </MarketingShell>
    </BrandProvider>
  );
}

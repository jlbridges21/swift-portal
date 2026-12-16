import type { Metadata } from "next";
import { DollarSign, Images, LayoutList } from "lucide-react";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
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
  Section,
  SolutionHero,
  StepTimeline,
} from "@/components/solutions/solution-sections";
import { LoopVideo } from "@/components/solutions/solution-media";
import { AppWindow, CAPTURE_NOTE, DeviceDuo, LiveExampleLink } from "@/components/marketing/growth/growth-parts";
import { PropertyDesignSwitcher } from "@/components/marketing/growth/property-design-switcher";
import { AddOnEarnings } from "@/components/marketing/growth/savings-calculator";
import { DEMO_LINKS, MEDIA } from "@/lib/solution-media";
import { listPricesAt } from "@/lib/pricing-schedule";
import { loadPriceSchedule } from "@/lib/pricing-schedule-store";

const PAGE = getSolutionPage("property-websites");
const cta = (p: CtaPlacement) => solutionCtaId(PAGE.key, p);

export const revalidate = 300;
export const metadata: Metadata = solutionMetadata(PAGE);

export default async function PropertyWebsitesPage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();
  const planMonthlyCents = listPricesAt(new Date(), await loadPriceSchedule()).monthlyCents;
  const planMonthly = Number.parseFloat((ctx.studioMonthly ?? "").replace(/[^0-9.]/g, "")) || planMonthlyCents / 100;

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(solutionJsonLd(PAGE, ctx)) }} />

        <SolutionHero
          eyebrow="Single property websites for photographers"
          title={
            <>
              A website for every listing, <GradientText>ready to sell</GradientText>
            </>
          }
          subtitle={
            <>
              ShootPortal builds a single property website and a social media kit from every delivered listing. Pick one of six designs, add
              the price and details, and publish, or let the agent unlock it for a price you set. You keep 100%.
            </>
          }
          ctaId={cta("hero")}
          ctx={ctx}
          secondary={{ href: DEMO_LINKS.propertyWebsite, label: "Open a live example" }}
          visual={<DeviceDuo desktop={MEDIA.growth.property.showcase} phone={MEDIA.growth.propertyPhone.showcase} url="listings.yourbusiness.com/27-harbor-light-lane" priority />}
        />

        <Section
          eyebrow="Why it matters"
          title="The photos are done. The listing marketing is another job."
          intro="Building a website and social posts for each listing by hand takes time you'd rather spend shooting."
          tone="cloud"
        >
          <ProblemGrid
            items={[
              { icon: LayoutList, title: "A site built by hand", body: "Copying photos, facts, and the agent's details into a separate website builder for every listing." },
              { icon: Images, title: "Graphics made separately", body: "Social posts, Stories, and a flyer mean another tool and another round of exports." },
              { icon: DollarSign, title: "Left off the invoice", body: "Listing marketing you could sell as an add-on, given away or never offered." },
            ]}
          />
        </Section>

        <DemoShowcase
          title="Property websites in 50 seconds"
          intro="Real screens: six designs from the same listing photos, the published site on desktop and phone, the offer the agent sees, the social media kit, and what it can add each month."
          video={MEDIA.growth.propertyVideo}
          points={["Built from the delivered photos", "Sold to the agent for a price you set", "Social posts, Stories, and a flyer included"]}
          ctaId={cta("demo")}
          trialDays={ctx.trialDays}
          ctaLabel="Build your first property website"
        />

        <Section eyebrow="Six designs" title="The same photos, six ways" intro="Every design includes the gallery, key facts, features, video, floor plans, tour, open house, and agent contact. Switch with one click.">
          <PropertyDesignSwitcher />
          <div className="mt-8 flex flex-wrap justify-center gap-6">
            <LiveExampleLink href={DEMO_LINKS.propertyWebsite}>Showcase design, live</LiveExampleLink>
            <LiveExampleLink href="https://coastallight.shootportal.app/l/85-dune-crest-way">Luxury design, live</LiveExampleLink>
            <LiveExampleLink href="https://coastallight.shootportal.app/l/6-seagrove-walk">Editorial design, live</LiveExampleLink>
          </div>
        </Section>

        <Section eyebrow="How it works" title="Built from the delivered listing, in minutes" tone="cloud">
          <StepTimeline
            steps={[
              { tag: "Automatic", title: "Drafted from the project", body: "Approved photos, video, floor plans, and the address are already in. A description is drafted from the facts for you to review." },
              { tag: "You", title: "Add the details", body: "Price, beds, baths, square feet, highlights, and the agent. Pick a design and section order." },
              { tag: "You or the agent", title: "Publish or offer it", body: "Publish it yourself, include it in the package, or let the agent preview and unlock it." },
              { tag: "Live", title: "Share the link", body: "Its own address, a QR code on the flyer, and a Social Media Kit with posts and Stories." },
            ]}
          />
          <AppWindow image={MEDIA.growth.propertyEditor} url="yourbusiness.shootportal.app/admin/projects/marketing" className="mk-reveal mx-auto mt-12 max-w-5xl" />
          <p className="mt-3 text-center text-xs text-[#64748B]">The property website editor: designs, details, photos, sections, and branding beside a live preview. {CAPTURE_NOTE}</p>
        </Section>

        <section className="relative overflow-hidden border-b border-white/10 bg-[#0B1124]">
          <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 50% at 20% 0%, rgba(99,102,241,0.32), transparent 60%)" }} aria-hidden />
          <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#A5B4FC]">Sell it</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">An add-on agents can say yes to on the spot</h2>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  Set the property website and the Social Media Kit as included or paid, with your own prices (the defaults are $49 and $29) and an
                  optional bundle price. When you turn the offer on, agents see it on their delivered listing, preview it with their own photos,
                  and pay by card or add it to the invoice. Payments go to your Stripe account.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-slate-300">
                  <li>• Change the offer per project, or include it for your best agents</li>
                  <li>• The agent&apos;s purchase unlocks when it&apos;s paid; a refund or dispute takes it offline</li>
                  <li>• One sale at the default price covers a month of ShootPortal</li>
                </ul>
              </div>
              <AppWindow image={MEDIA.growth.clientOffer} url="yourbusiness.shootportal.app/dashboard/projects" tone="dark" />
            </div>
            <AddOnEarnings planMonthly={planMonthly} className="mx-auto mt-12 max-w-3xl" />
            <p className="mt-4 text-center text-xs text-slate-400">Example numbers; your prices and results will vary. {CAPTURE_NOTE}</p>
          </div>
        </section>

        <Section eyebrow="What's on the page" title="Everything a listing needs, nothing to build">
          <div className="space-y-20 lg:space-y-28">
            <FeatureSpotlight
              eyebrow="The website"
              title="Photos first, facts at a glance, the agent one tap away"
              body={
                <p>
                  A full-width hero with the price and address, a section bar that jumps to photos, features, and contact, and a gallery that
                  adapts to the photos you delivered. Video, floor plans, a 3D or 360° tour link, and an open house banner show when you add them.
                </p>
              }
              bullets={[
                "Nine sections you can show, hide, and reorder",
                "The agent's brand or yours, plus an unbranded switch for MLS rules",
                "Status labels from Coming Soon to Sold",
                "A view count for each published site in the editor",
              ]}
              visual={<LoopVideo video={MEDIA.growth.propertyScroll} />}
              caption={CAPTURE_NOTE}
            />
            <FeatureSpotlight
              reverse
              eyebrow="Social Media Kit"
              title="Posts, Stories, a carousel, and a print flyer"
              body={
                <p>
                  The same listing becomes five square posts (Just Listed, Open House, Highlights, Coming Soon, Just Sold), three Stories, an
                  Instagram carousel of up to ten slides, and a letter-size flyer at print resolution with a QR code to the property website.
                  Download one or the whole kit as a ZIP.
                </p>
              }
              visual={<AppWindow image={MEDIA.growth.socialKit} url="yourbusiness.shootportal.app/admin/projects/marketing" />}
              caption={CAPTURE_NOTE}
            />
          </div>
          <p className="mx-auto mt-12 max-w-3xl text-center text-sm leading-relaxed text-[#64748B]">
            Property websites don&apos;t syndicate to Zillow, Realtor.com, or the MLS (deliver MLS-size photos instead), and visitors reach the
            agent through phone and email links rather than a lead form.
          </p>
        </Section>

        <HowItConnects
          body="The property website is built from the delivered project's photos, video, and address, and an add-on sale is paid by card or added to the same project invoice."
          links={[
            { href: "/photo-video-delivery-software", label: "Photo and video delivery" },
            { href: "/photography-invoicing-software", label: "Invoices and payments" },
            { href: "/real-estate-photography-website", label: "Your business website" },
          ]}
        />

        <PageClose
          ctx={ctx}
          ctaPrefix={`seo:${PAGE.key}`}
          faqTitle="Property website questions"
          faq={[
            {
              q: "Do I pay extra for property websites?",
              a: <p>No. Property websites and Social Media Kits are part of the one ShootPortal plan, for every listing. What you charge agents is up to you.</p>,
            },
            {
              q: "How do agents pay for them?",
              a: <p>When the offer is on, the agent sees it on their delivered project. They can pay by card through your Stripe account or add it to the project invoice. ShootPortal takes no cut.</p>,
            },
            {
              q: "Can I include them for free?",
              a: <p>Yes. Set either product to Included for every project, or include it on a single project for a favorite agent.</p>,
            },
            {
              q: "Can I make an unbranded version for the MLS?",
              a: <p>Yes. One switch hides the agent and brokerage details. You can also deliver MLS-size photos from the project.</p>,
            },
            {
              q: "Where does the website live?",
              a: <p>At your ShootPortal address (yourbusiness.shootportal.app/l/123-main-street), or on your own listings domain such as listings.yourbusiness.com.</p>,
            },
          ]}
          keepReading={{ articles: PAGE.relatedArticles }}
          finalTitle="Turn your next listing into an add-on sale"
          finalBody="Start free, deliver a listing, and see its property website already built from your photos."
          finalSecondary={{ href: DEMO_LINKS.propertyWebsite, label: "Open a live example" }}
        />
      </MarketingShell>
    </BrandProvider>
  );
}


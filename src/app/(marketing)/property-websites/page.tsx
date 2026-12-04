import type { Metadata } from "next";
import { Eye, Globe, LayoutList, QrCode, ShieldCheck, Sparkles, UserRound, Video } from "lucide-react";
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
  FeatureCards,
  FeatureSpotlight,
  FinalCta,
  GradientText,
  PricingStrip,
  RelatedReading,
  RelatedSolutions,
  ScopeCard,
  Section,
  SolutionFaq,
  SolutionHero,
  StepTimeline,
  TrialButton,
} from "@/components/solutions/solution-sections";
import { LoopVideo } from "@/components/solutions/solution-media";
import { AppWindow, CAPTURE_NOTE, DeviceDuo, LiveExampleLink, PhoneFrame } from "@/components/marketing/growth/growth-parts";
import { PropertyDesignSwitcher } from "@/components/marketing/growth/property-design-switcher";
import { AddOnEarnings } from "@/components/marketing/growth/savings-calculator";
import { DEMO_LINKS, MEDIA } from "@/lib/solution-media";

const PAGE = getSolutionPage("property-websites");
const cta = (p: CtaPlacement) => solutionCtaId(PAGE.key, p);

export const revalidate = 300;
export const metadata: Metadata = solutionMetadata(PAGE);

export default async function PropertyWebsitesPage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();
  const planMonthly = Number.parseFloat((ctx.studioMonthly ?? "$29").replace(/[^0-9.]/g, "")) || 29;

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(solutionJsonLd(PAGE, ctx)) }} />

        <SolutionHero
          eyebrow="Property websites"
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
                  <li>• Nothing unlocks until it&apos;s paid; a refund takes the site offline</li>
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
                  adapts to the photos you delivered. Video, floor plans, a 3D or 360° tour, and an open house banner show when you add them.
                </p>
              }
              bullets={["Nine sections you can show, hide, and reorder", "Status labels from Coming Soon to Sold", "View counts on every published site"]}
              visual={<LoopVideo video={MEDIA.growth.propertyScroll} />}
              caption={CAPTURE_NOTE}
            />
            <FeatureSpotlight
              reverse
              eyebrow="Branding"
              title="The agent's brand, yours, or none for the MLS"
              body={
                <p>
                  Use the agent&apos;s headshot, brokerage logo, and colors (saved once per agent and reused on every listing), your own branding, or
                  an unbranded version for MLS rules. A small &ldquo;Photography by&rdquo; credit is optional.
                </p>
              }
              visual={
                <div className="mx-auto grid max-w-md grid-cols-2 gap-4">
                  <PhoneFrame image={MEDIA.growth.propertyPhone.luxury} />
                  <PhoneFrame image={MEDIA.growth.propertyPhone.editorial} className="mt-10" />
                </div>
              }
              caption={CAPTURE_NOTE}
            />
            <FeatureSpotlight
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
        </Section>

        <Section eyebrow="Details" title="Built in" tone="cloud">
          <FeatureCards
            columns={4}
            items={[
              { icon: Globe, title: "Your listings domain", body: "listings.yourbusiness.com/123-main-street, or your ShootPortal address." },
              { icon: Sparkles, title: "Drafted for you", body: "Media, address, and a description draft come from the project. No AI fees." },
              { icon: LayoutList, title: "Nine sections", body: "Facts, description, gallery, video, highlights, floor plans, tour, open house, contact." },
              { icon: Video, title: "Video and tours", body: "Uploaded or YouTube video, plus Matterport, Kuula, or CloudPano tours." },
              { icon: UserRound, title: "Agent profiles", body: "Headshot, brokerage, colors, and favorite design saved per agent." },
              { icon: ShieldCheck, title: "MLS-safe version", body: "One switch hides agent and brokerage details." },
              { icon: QrCode, title: "QR on the flyer", body: "The printed flyer links straight to the live website." },
              { icon: Eye, title: "Agents can edit", body: "Let agents tweak and publish their own site once it's included or bought." },
            ]}
          />
        </Section>

        <Section title="Where it fits">
          <ScopeCard
            does={[
              "A polished single property website for every listing you shoot",
              "Social graphics and a print flyer from the same photos",
              "Selling both as add-ons, paid to your Stripe account",
            ]}
            doesNot={[
              "Syndication to Zillow, Realtor.com, or the MLS (download MLS-size photos instead)",
              "Lead-capture forms; agent contact is by phone and email links",
            ]}
          />
          <div className="mt-8 flex flex-wrap justify-center gap-6">
            <LiveExampleLink href={DEMO_LINKS.propertyWebsite}>Showcase design, live</LiveExampleLink>
            <LiveExampleLink href="https://coastallight.shootportal.app/l/85-dune-crest-way">Luxury design, live</LiveExampleLink>
            <LiveExampleLink href="https://coastallight.shootportal.app/l/6-seagrove-walk">Editorial design, live</LiveExampleLink>
          </div>
          <div className="mt-10 flex justify-center">
            <TrialButton ctaId={cta("mid")} trialDays={ctx.trialDays} label="Build your first property website" />
          </div>
        </Section>

        <Section eyebrow="Pricing" title="Property websites are included in the one plan" tone="cloud">
          <PricingStrip ctx={ctx} ctaId={cta("pricing")} />
        </Section>

        <Section eyebrow="FAQ" title="Property website questions">
          <SolutionFaq
            items={[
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
                q: "Where does the website live?",
                a: <p>At your ShootPortal address (yourbusiness.shootportal.app/l/123-main-street), or on your own listings domain such as listings.yourbusiness.com.</p>,
              },
              {
                q: "Can I make an unbranded version for the MLS?",
                a: <p>Yes. One switch hides the agent and brokerage details. You can also deliver MLS-size photos from the project.</p>,
              },
              {
                q: "How many designs are there?",
                a: <p>Six: Modern, Luxury, Coastal, Architectural, Showcase, and Editorial. Each agent&apos;s favorite can be saved to their profile.</p>,
              },
              {
                q: "Is there a lead-capture form on the property website?",
                a: (
                  <p>
                    No. Visitors contact the agent through phone and email links on the page, so calls and emails go straight to the agent. The print
                    flyer&apos;s QR code brings people to the same page.
                  </p>
                ),
              },
            ]}
          />
        </Section>

        <Section eyebrow="Keep reading" title="Guides on listing delivery and marketing" tone="cloud">
          <RelatedReading slugs={PAGE.relatedArticles} />
        </Section>

        <Section eyebrow="More of ShootPortal" title="Around the listing">
          <RelatedSolutions keys={["media-delivery", "website-builder", "real-estate-software"]} />
        </Section>

        <FinalCta
          ctaId={cta("final")}
          ctx={ctx}
          title="Turn your next listing into an add-on sale"
          body="Start free, deliver a listing, and see its property website already built from your photos."
        />
      </MarketingShell>
    </BrandProvider>
  );
}


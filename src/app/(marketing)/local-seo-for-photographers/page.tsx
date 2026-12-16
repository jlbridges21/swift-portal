import type { Metadata } from "next";
import { BellRing, Braces, FileText, MapPinned, Search } from "lucide-react";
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
  GradientText,
  HowItConnects,
  PageClose,
  ProblemGrid,
  Section,
  SolutionHero,
  StepTimeline,
} from "@/components/solutions/solution-sections";
import { LoopVideo } from "@/components/solutions/solution-media";
import { AppWindow, CAPTURE_NOTE, LiveExampleLink, PhoneFrame } from "@/components/marketing/growth/growth-parts";
import { DEMO_LINKS, MEDIA } from "@/lib/solution-media";

const PAGE = getSolutionPage("local-seo");
const cta = (p: CtaPlacement) => solutionCtaId(PAGE.key, p);

export const revalidate = 300;
export const metadata: Metadata = solutionMetadata(PAGE);

export default async function LocalSeoPage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(solutionJsonLd(PAGE, ctx)) }} />

        <SolutionHero
          eyebrow="Local SEO for photographers"
          title={
            <>
              Show up when agents search for a photographer <GradientText>in their town</GradientText>
            </>
          }
          subtitle={
            <>
              Pick the cities you serve. ShootPortal writes a page for each one, draws a map of your area, links your local work, and tells
              search engines the pages exist. Then it shows you what&apos;s getting found.
            </>
          }
          ctaId={cta("hero")}
          ctx={ctx}
          secondary={{ href: DEMO_LINKS.serviceAreas, label: "See live city pages" }}
          visual={<AppWindow image={MEDIA.growth.siteMap} url="yourbusiness.com/service-areas" tone="dark" priority />}
        />

        <Section
          eyebrow="Why it matters"
          title="Agents search for a photographer by town"
          intro="One homepage can't speak to every town you work in, and building local pages by hand takes hours you don't have."
          tone="cloud"
        >
          <ProblemGrid
            items={[
              { icon: FileText, title: "A page per town, by hand", body: "Writing and designing a page for every town you serve, then keeping each one current." },
              { icon: Braces, title: "Plugins for the technical parts", body: "Sitemaps, structured data, and canonical URLs pieced together from add-ons and settings." },
              { icon: Search, title: "No idea what's working", body: "Without Search Console data, you can't tell which pages are indexed or what searches find you." },
            ]}
          />
        </Section>

        <DemoShowcase
          title="From ZIP code to city pages, on real screens"
          intro="Watch a business add the towns it serves, see the map and a live city page, and check what is published in SEO & Visibility."
          video={MEDIA.growth.websiteVideo}
          points={["Pages created from a ZIP code and radius", "Map, local work, and FAQ on every page", "Search engines notified automatically"]}
          ctaId={cta("demo")}
          trialDays={ctx.trialDays}
          ctaLabel="Add your service areas free"
        />

        <Section eyebrow="Service area pages" title="A page for every town you work in, in about five minutes">
          <StepTimeline
            steps={[
              { tag: "You", title: "Enter a ZIP and a radius", body: "10 to 100 miles. Towns come from U.S. Census data, closest first." },
              { tag: "You", title: "Tick the places you serve", body: "Select all, or only the towns you actually want work in. Add more by name." },
              { tag: "Automatic", title: "Pages are written for you", body: "Each page covers the services you sell, with local facts and your FAQ." },
              { tag: "Live", title: "Save, and they're live", body: "Pages join your sitemap, and search engines are notified." },
            ]}
          />
          <AppWindow image={MEDIA.growth.areasSearch} url="yourbusiness.shootportal.app/admin/sites" className="mk-reveal mx-auto mt-12 max-w-4xl" />
          <p className="mt-3 text-center text-xs text-[#64748B]">37 towns within 25 miles of a Pensacola ZIP code, ready to become pages. {CAPTURE_NOTE}</p>
        </Section>

        <Section eyebrow="On every city page" title="Written for the search, and for the agent who lands there" tone="cloud">
          <div className="space-y-20 lg:space-y-28">
            <FeatureSpotlight
              eyebrow="The page"
              title="A headline people actually search for"
              body={
                <p>
                  Each page leads with the services people search for, like &ldquo;Real estate photography in Orange Beach, AL&rdquo;, then
                  covers what you offer there, your work nearby, your client testimonials, an FAQ, and a Book a Shoot button. The copy comes from a
                  library written for media businesses and only mentions services you sell. Add your own local notes to make any page stronger.
                </p>
              }
              bullets={["Up to 1,000 cities", "Your portfolio projects from that city appear automatically", "Edit any headline, intro, or photo"]}
              visual={<LoopVideo video={MEDIA.growth.cityScroll} />}
              caption={CAPTURE_NOTE}
            />
            <FeatureSpotlight
              reverse
              eyebrow="Map and phones"
              title="A map of your area, and pages that work on any phone"
              body={
                <p>
                  The Service Areas page shows every city you serve on a map with interstates and highways labeled. It&apos;s drawn from U.S.
                  Census geography, so there&apos;s no map subscription and no per-view cost. Every city page adapts to phones, where most agents
                  will find you.
                </p>
              }
              visual={
                <div className="mx-auto grid max-w-md grid-cols-2 items-start gap-4">
                  <PhoneFrame image={MEDIA.growth.siteCityPhone} />
                  <PhoneFrame image={MEDIA.growth.siteHomePhone} className="mt-10" />
                </div>
              }
              caption={CAPTURE_NOTE}
            />
          </div>
          <div className="mt-12 text-center">
            <LiveExampleLink href={DEMO_LINKS.cityPage}>Open the live Orange Beach page</LiveExampleLink>
          </div>
        </Section>

        <Section eyebrow="Technical SEO, handled" title="The parts search engines look for, built in">
          <FeatureCards
            columns={4}
            items={[
              { icon: Braces, title: "Structured data", body: "Business, service, FAQ, and breadcrumb markup on the right pages." },
              { icon: FileText, title: "Sitemap and robots", body: "Every published page listed, with the date it last changed." },
              { icon: BellRing, title: "Automatic notification", body: "Bing and other IndexNow engines are pinged when pages change; Google reads your sitemap." },
              { icon: MapPinned, title: "One address per page", body: "Canonical URLs on your own domain, so duplicates don't compete." },
            ]}
          />
        </Section>

        <Section eyebrow="SEO & Visibility" title="See what's live and what's getting found" tone="cloud">
          <div className="space-y-20 lg:space-y-28">
            <FeatureSpotlight
              eyebrow="Google Search Console"
              title="Searches, clicks, and index status for every page"
              body={
                <p>
                  Connect Google Search Console in a few clicks. ShootPortal verifies your website, then shows the searches that found you, clicks,
                  impressions, average position, and which pages Google has indexed. Resubmit your sitemap from the same screen.
                </p>
              }
              bullets={["Every published page in one list", "Filter by main pages, city pages, or portfolio", "Search data refreshes daily once connected"]}
              visual={<AppWindow image={MEDIA.growth.seoPages} url="yourbusiness.shootportal.app/admin/sites/seo?tab=pages" />}
              caption={`${CAPTURE_NOTE} The demo business isn't connected to Search Console, so no search data is shown.`}
            />
            <FeatureSpotlight
              reverse
              eyebrow="Google Business Profile"
              title="Set up your profile and collect more reviews"
              body={
                <p>
                  A step-by-step guide walks you through creating or improving your Google Business Profile. Connect the Google account that
                  manages your verified profile to edit it, reply to reviews, and publish posts and photos from ShootPortal. Save your review
                  link and ShootPortal makes a QR code you can download and print, so clients can leave a review in seconds.
                </p>
              }
              visual={<AppWindow image={MEDIA.growth.seoGoogleBusiness} url="yourbusiness.shootportal.app/admin/sites/seo?tab=gbp" />}
              caption={CAPTURE_NOTE}
            />
          </div>
          <p className="mx-auto mt-12 max-w-3xl text-center text-sm leading-relaxed text-[#475569]">
            Honest expectations: no one can guarantee rankings. Results take weeks and depend on your market and competition, and ShootPortal
            doesn&apos;t run paid ads or build backlinks.
          </p>
        </Section>

        <HowItConnects
          body="City pages are part of your website, and the Book a Shoot button on every page opens your request form, so a search can turn into a booked project."
          links={[
            { href: "/real-estate-photography-website", label: "Website builder" },
            { href: "/photography-booking-software", label: "Booking and estimates" },
            { href: "/property-websites", label: "Property websites" },
          ]}
        />

        <PageClose
          ctx={ctx}
          ctaPrefix={`seo:${PAGE.key}`}
          faqTitle="Local SEO questions"
          faq={[
            {
              q: "How fast will I show up on Google?",
              a: (
                <p>
                  Your website and city pages are live as soon as you save. Bing and other IndexNow engines are notified within about 10
                  minutes, and Google reads your sitemap (resubmitted for you once Search Console is connected). Getting indexed usually takes days, and ranking takes weeks or longer depending on your market. Connect Search Console to watch it happen.
                </p>
              ),
            },
            {
              q: "Are the city pages duplicate content?",
              a: <p>Each page is assembled from different sections and local facts, mentions only the services you sell, and shows your work from that area. Adding a sentence or two of your own local knowledge makes any page stronger, and ShootPortal suggests which pages would benefit.</p>,
            },
            {
              q: "Does it use AI to write the pages?",
              a: <p>No. Pages are put together from a library of copy written for media businesses, so there&apos;s no AI cost and nothing invented about services you don&apos;t offer.</p>,
            },
            {
              q: "Do I need Google Search Console?",
              a: <p>No, it&apos;s optional. Your pages work without it. Connecting it lets ShootPortal show searches, clicks, and which pages Google has indexed.</p>,
            },
            {
              q: "Can ShootPortal manage my Google Business Profile?",
              a: <p>Yes, once you connect the Google account that manages your verified profile. You can edit your business details, hours, categories and service areas, reply to reviews, publish posts and photos, and see profile performance from ShootPortal. Before connecting, you still get a step-by-step setup guide and a review link with a QR code.</p>,
            },
          ]}
          keepReading={{ articles: PAGE.relatedArticles }}
          finalTitle="Put your business on the map, town by town"
          finalBody="Start free, enter your ZIP code, and have a page for every city you serve before your next shoot."
          finalSecondary={{ href: DEMO_LINKS.cityPage, label: "See a live city page" }}
        />
      </MarketingShell>
    </BrandProvider>
  );
}


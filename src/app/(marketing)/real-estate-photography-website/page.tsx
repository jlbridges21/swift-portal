import type { Metadata } from "next";
import Link from "next/link";
import { Images, MapPinned, MousePointerClick } from "lucide-react";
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
} from "@/components/solutions/solution-sections";
import { LoopVideo } from "@/components/solutions/solution-media";
import { AppWindow, CAPTURE_NOTE, DeviceDuo, LiveExampleLink } from "@/components/marketing/growth/growth-parts";
import { DEMO_LINKS, MEDIA } from "@/lib/solution-media";

const PAGE = getSolutionPage("website-builder");
const cta = (p: CtaPlacement) => solutionCtaId(PAGE.key, p);

export const revalidate = 300;
export const metadata: Metadata = solutionMetadata(PAGE);

export default async function WebsiteBuilderPage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(solutionJsonLd(PAGE, ctx)) }} />

        <SolutionHero
          eyebrow="Real estate photography website builder"
          title={
            <>
              A real estate photography website that <GradientText>books the shoot</GradientText>
            </>
          }
          subtitle={
            <>
              ShootPortal builds your business website from your services and branding during setup. Pick one of six designs, add your best
              work, and every Book a Shoot button starts a real job in your pipeline. Included in the one plan.
            </>
          }
          ctaId={cta("hero")}
          ctx={ctx}
          secondary={{ href: DEMO_LINKS.website, label: "See a live example" }}
          visual={<DeviceDuo desktop={MEDIA.growth.siteHome} phone={MEDIA.growth.siteHomePhone} url="yourbusiness.com" priority />}
        />

        <Section
          eyebrow="Why it matters"
          title="Most photographer websites stop at the contact form"
          intro="A portfolio site on one platform, a booking link on another, and a client portal on a third. Leads fall through the gaps between them."
          tone="cloud"
        >
          <ProblemGrid
            items={[
              { icon: MousePointerClick, title: "No real booking", body: "A contact form, or a scheduling link to another app, and then you still have to quote and copy the lead into your other tools." },
              { icon: Images, title: "A portfolio that goes stale", body: "Every gallery uploaded and captioned by hand, so the newest work rarely makes it onto the site." },
              { icon: MapPinned, title: "One page for every town", body: "Writing and designing a page per town yourself, plus plugins for sitemaps and structured data." },
            ]}
          />
        </Section>

        <DemoShowcase
          title="See your website come together"
          intro="Under a minute of real screens: pick a design, see the live site on desktop and phone, add delivered work to your portfolio, and create a page for every town you serve."
          video={MEDIA.growth.websiteVideo}
          points={["Six designs, switch any time", "Add delivered work to your portfolio", "City pages and SEO tools built in"]}
          ctaId={cta("demo")}
          trialDays={ctx.trialDays}
          ctaLabel="Build your website free"
        />

        <Section
          eyebrow="Six designs"
          title="Pick a look. Change it any time."
          intro="The same content works in every design, so switching takes one click and nothing has to be rebuilt. New websites are live at your ShootPortal address right away; connect your own domain when you're ready."
        >
          <AppWindow image={MEDIA.growth.websiteEditor} url="yourbusiness.shootportal.app/admin/sites" className="mk-reveal mx-auto max-w-5xl" />
          <p className="mt-3 text-center text-xs text-[#64748B]">The website editor: templates on the left, live preview on the right. {CAPTURE_NOTE}</p>
          <ul className="mx-auto mt-10 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Modern", "Bold full-bleed photography, clean type, contemporary layout."],
              ["Luxury", "Cinematic dark canvas, elegant serif type, refined galleries."],
              ["Cinematic", "Immersive imagery, dramatic typography, bold visual storytelling."],
              ["Studio", "Expressive typography, creative layouts, an agency feel."],
              ["Architectural", "Warm neutrals, editorial layouts, timeless."],
              ["Minimal", "Photography first, generous whitespace, quiet typography."],
            ].map(([name, blurb]) => (
              <li key={name} className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                <p className="font-semibold text-[#0F172A]">{name}</p>
                <p className="mt-1 text-sm text-[#475569]">{blurb}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 text-center">
            <LiveExampleLink href={DEMO_LINKS.website}>Browse a live ShootPortal website</LiveExampleLink>
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-[#64748B]">
            It&apos;s built for a photo, video, or drone business, not for online stores, print sales, or fully custom layouts and code.
          </p>
        </Section>

        <Section eyebrow="Built for you" title="What setup builds, page by page" tone="cloud">
          <div className="space-y-20 lg:space-y-28">
            <FeatureSpotlight
              eyebrow="Home"
              title="A homepage that leads with your best work"
              body={
                <p>
                  Your headline and intro, a hero photo or drone video, featured work, your services with or without prices, testimonials, and a
                  Book a Shoot button. Setup writes a first draft from your business details, and you edit everything with a live desktop and
                  phone preview.
                </p>
              }
              bullets={["Hero image or video from your media library", "Up to nine featured services", "Testimonials and social links", "“Powered by ShootPortal” credit you can turn off"]}
              visual={<LoopVideo video={MEDIA.growth.siteScroll} />}
              caption={CAPTURE_NOTE}
            />
            <FeatureSpotlight
              reverse
              eyebrow="Portfolio"
              title="Every delivered job is a portfolio candidate"
              body={
                <p>
                  When a project is delivered, it appears under Portfolio → Suggested. Choose Add to Portfolio, pick the photos, a cover, and a
                  category, and it&apos;s live. Visitors never see the address, the client, or the invoice.
                </p>
              }
              bullets={["Category filters on your portfolio page", "Feature your best projects on the homepage", "Projects show on the matching city page too"]}
              visual={<AppWindow image={MEDIA.growth.sitePortfolio} url="yourbusiness.com/portfolio" tone="dark" />}
              caption={CAPTURE_NOTE}
            />
            <FeatureSpotlight
              eyebrow="Services and booking"
              title="Your price list and the booking form, connected"
              body={
                <p>
                  The Services page comes from the same catalog that prices your estimates, so it&apos;s never out of date. Book a Shoot opens your
                  request form: the client picks services and sends the request, gets an instant estimate with any travel fee, and, with Instant
                  Booking on, then picks an open time.
                </p>
              }
              visual={<DeviceDuo desktop={MEDIA.growth.siteServices} phone={MEDIA.growth.bookingTimesPhone} url="yourbusiness.com/services" />}
              caption={CAPTURE_NOTE}
            />
          </div>
        </Section>

        <HowItConnects
          body="Every Book a Shoot button starts a real job in your pipeline, with a client record, and delivered projects come back as portfolio candidates. City pages add a page for every town you serve."
          links={[
            { href: "/local-seo-for-photographers", label: "City pages and local SEO" },
            { href: "/photography-booking-software", label: "Booking and estimates" },
            { href: "/property-websites", label: "Property websites" },
          ]}
        />

        <PageClose
          ctx={ctx}
          ctaPrefix={`seo:${PAGE.key}`}
          testimonialExcerpt="website"
          faqTitle="Real estate photography website questions"
          faq={[
            {
              q: "Is the website really included?",
              a: <p>Yes. The business website, portfolio, service area pages, and SEO tools are part of the one ShootPortal plan. There&apos;s no website add-on.</p>,
            },
            {
              q: "How long does it take to set up?",
              a: <p>About 10 minutes for most businesses. Setup builds the first version from your business details and services, and it&apos;s live at your ShootPortal address right away. Adding portfolio work and city pages takes a few more minutes.</p>,
            },
            {
              q: "Can I use my own domain?",
              a: <p>Yes. Connect www.yourbusiness.com (or the bare domain) and ShootPortal serves your website there with HTTPS. Your client portal and property websites can have their own addresses too.</p>,
            },
            {
              q: "I already have a website. What happens to my old links?",
              a: <p>Add up to 30 redirects from old page addresses to new ones. Common paths like /gallery, /book-now, and /pricing already point to the right pages.</p>,
            },
            {
              q: "Will my website rank on Google?",
              a: (
                <p>
                  No one can promise rankings. ShootPortal gives you the parts search engines look for: fast pages, a page per city you serve, structured
                  data, and a sitemap. Bing and other IndexNow engines are notified when pages change, and Google gets your sitemap
                  resubmitted once Search Console is connected. Connect Google Search Console to see what&apos;s getting found.{" "}
                  <Link href="/local-seo-for-photographers">More on local SEO</Link>
                </p>
              ),
            },
          ]}
          keepReading={{ articles: PAGE.relatedArticles }}
          finalTitle="Get your website live today"
          finalBody="Start free. Pick a design, add your services, and share a website that books shoots, all before your next one."
          finalSecondary={{ href: DEMO_LINKS.website, label: "See a live example" }}
        />
      </MarketingShell>
    </BrandProvider>
  );
}

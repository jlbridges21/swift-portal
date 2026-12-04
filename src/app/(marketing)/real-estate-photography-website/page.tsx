import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftRight, CalendarCheck, Globe, Images, LayoutTemplate, MapPinned, MessageSquareQuote, MousePointerClick, Palette, Search, Smartphone } from "lucide-react";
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
  FounderNote,
  GradientText,
  PricingStrip,
  RelatedReading,
  RelatedSolutions,
  ScopeCard,
  Section,
  SolutionFaq,
  SolutionHero,
  StepTimeline,
  ToolsVsPlatform,
  TrialButton,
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
          eyebrow="Website builder"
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

        <DemoShowcase
          title="See your website come together"
          intro="Under a minute of real screens: pick a design, see the live site on desktop and phone, add delivered work to your portfolio, and create a page for every town you serve."
          video={MEDIA.growth.websiteVideo}
          points={["Six designs, switch any time", "Portfolio from delivered work in one click", "City pages and SEO tools built in"]}
          ctaId={cta("demo")}
          trialDays={ctx.trialDays}
          ctaLabel="Build your website free"
        />

        <Section
          eyebrow="Why it matters"
          title="Most photographer websites stop at the contact form"
          intro="A portfolio site on one platform, a booking link on another, and a client portal on a third. Leads fall through the gaps between them."
          tone="cloud"
        >
          <FeatureCards
            items={[
              { icon: MousePointerClick, title: "Booking built in", body: "Book a Shoot opens your request form with your services and prices, gives an instant estimate, and can book an open time." },
              { icon: Images, title: "Your work, kept current", body: "Delivered projects wait in a portfolio queue. One click publishes the photos you pick." },
              { icon: MapPinned, title: "Found in every town", body: "Add the cities you serve and each gets its own page, linked from your website and sent to search engines." },
            ]}
          />
        </Section>

        <Section eyebrow="Six designs" title="Pick a look. Change it any time." intro="The same content works in every design, so switching takes one click and nothing has to be rebuilt.">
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
                  request form: the client picks services, sees an instant estimate with travel fees, and, with Instant Booking on, picks an open
                  time.
                </p>
              }
              visual={<DeviceDuo desktop={MEDIA.growth.siteServices} phone={MEDIA.growth.bookingTimesPhone} url="yourbusiness.com/services" />}
              caption={CAPTURE_NOTE}
            />
            <FeatureSpotlight
              reverse
              eyebrow="About, FAQ, contact, and city pages"
              title="The pages that answer questions before they're asked"
              body={
                <p>
                  Turn on an About page, an FAQ (which can also show on your homepage and city pages), and a page for every city you serve. Each
                  one is marked up so search engines understand it.{" "}
                  <Link href="/local-seo-for-photographers" className="font-medium text-[#4F46E5] underline underline-offset-2">
                    How service area pages work
                  </Link>
                </p>
              }
              visual={<AppWindow image={MEDIA.growth.siteFaq} url="yourbusiness.com/faq" tone="dark" />}
              caption={CAPTURE_NOTE}
            />
          </div>
        </Section>

        <Section eyebrow="Live in minutes" title="From sign-up to a published website" intro="New websites are live at your ShootPortal address right away. Your own domain is one step when you're ready.">
          <StepTimeline
            steps={[
              { tag: "1 minute", title: "Sign up", body: "With Google or a five-field form. No credit card." },
              { tag: "3 minutes", title: "Brand and services", body: "Logo, colors, and starter services with your prices." },
              { tag: "2 minutes", title: "Pick a design", body: "Setup shows your generated website. Adjust the headline and publish." },
              { tag: "When ready", title: "Connect your domain", body: "Point www.yourbusiness.com at ShootPortal. Old links can redirect." },
            ]}
          />
          <div className="mt-10 flex justify-center">
            <TrialButton ctaId={cta("mid")} trialDays={ctx.trialDays} label="Build your website free" />
          </div>
        </Section>

        <Section eyebrow="Compared" title="A website builder plus five other tools, or one plan" tone="cloud">
          <ToolsVsPlatform
            leftTitle="Website builder + separate tools"
            rows={[
              { task: "Booking", before: "A contact form, or a scheduling link to another app", after: "Request form with your services, instant estimate, and Instant Booking" },
              { task: "Portfolio", before: "Upload and caption every gallery by hand", after: "Delivered projects suggested; one click publishes" },
              { task: "Local pages", before: "Write and design a page per town yourself", after: "A page and a map for every city you pick" },
              { task: "Search setup", before: "Plugins for sitemaps and structured data", after: "Sitemaps, structured data, and notifications built in" },
              { task: "After the booking", before: "Copy the lead into your CRM, invoicing, and delivery tools", after: "The request is already a project with a client record" },
            ]}
          />
        </Section>

        <Section eyebrow="Details" title="Everything else that's included">
          <FeatureCards
            columns={4}
            items={[
              { icon: Globe, title: "Your own domain", body: "www.yourbusiness.com for the website, plus separate addresses for your portal and listings." },
              { icon: ArrowLeftRight, title: "Moving from another site", body: "Up to 30 redirects, plus built-in ones like /gallery and /book-now." },
              { icon: Search, title: "Search basics", body: "Page titles and descriptions, sitemap, canonical URLs, and social share cards." },
              { icon: Smartphone, title: "Phone-ready", body: "Every design adapts to phones, where most agents will see it." },
              { icon: Palette, title: "Your brand", body: "Logo and colors shared with your portal, emails, and property websites." },
              { icon: MessageSquareQuote, title: "Testimonials", body: "Add up to 24 client reviews and choose where they show." },
              { icon: CalendarCheck, title: "Client portal", body: "Returning agents open their portal to request shoots and see past jobs, with no account to create." },
              { icon: LayoutTemplate, title: "Switch designs", body: "Change the template whenever you like. Content carries over." },
            ]}
          />
        </Section>

        <Section tone="cloud" title="What it is, and what it isn't">
          <ScopeCard
            does={[
              "A fast, search-friendly website for a photo, video, or drone business",
              "Booking, portfolio, services, FAQ, and city pages, connected to your projects",
              "Your own domain, branding, and redirects from an old site",
            ]}
            doesNot={[
              "Online stores, print sales, or a blog with comments",
              "Fully custom page layouts or code you write yourself",
            ]}
          />
          <div className="mt-8 text-center">
            <LiveExampleLink href={DEMO_LINKS.website}>Browse a live ShootPortal website</LiveExampleLink>
          </div>
        </Section>

        <Section title="Built by a working photographer">
          <FounderNote detail="The website started as the front door for a real aerial and real estate media business, so every page is built to get a shoot booked." />
        </Section>

        <Section eyebrow="Pricing" title="The website is included in the one plan" tone="cloud">
          <PricingStrip ctx={ctx} ctaId={cta("pricing")} />
        </Section>

        <Section eyebrow="FAQ" title="Real estate photography website questions">
          <SolutionFaq
            items={[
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
                    data, and a sitemap, and it notifies search engines when pages change. Connect Google Search Console to see what&apos;s getting found.{" "}
                    <Link href="/local-seo-for-photographers">More on local SEO</Link>
                  </p>
                ),
              },
              {
                q: "Can clients book directly from the website?",
                a: <p>Yes. Book a Shoot opens your request form. Clients pick services, see an instant estimate, and, with Instant Booking on, choose an open time.</p>,
              },
            ]}
          />
        </Section>

        <Section eyebrow="Keep reading" title="Guides on getting more clients">
          <RelatedReading slugs={PAGE.relatedArticles} />
        </Section>

        <Section eyebrow="More of ShootPortal" title="Get found, then earn more from every listing" tone="cloud">
          <RelatedSolutions keys={["local-seo", "property-websites", "booking"]} />
        </Section>

        <FinalCta
          ctaId={cta("final")}
          ctx={ctx}
          title="Get your website live today"
          body="Start free. Pick a design, add your services, and share a website that books shoots, all before your next one."
        />
      </MarketingShell>
    </BrandProvider>
  );
}

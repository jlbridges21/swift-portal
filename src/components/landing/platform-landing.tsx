import Link from "next/link";
import {
  formatAnnualSavingsLabel,
  formatAnnualSavingsLongLabel,
  formatTrialDaysLabel,
  formatPlanPrice,
} from "@/lib/plan-catalog";
import type { PlanRow } from "@/lib/plan-catalog";
import { Button } from "@/components/ui/button";
import {
  MarketingShell,
  MarketingCtaBand,
} from "@/components/marketing/marketing-chrome";
import { MarketingHomePricing } from "@/components/marketing/marketing-home-pricing";
import { MarketingFaq } from "@/components/marketing/marketing-faq";
import { HomepageWorkflowMarquee } from "@/components/marketing/home/workflow-marquee";
import { ConsolidationPills } from "@/components/marketing/home/consolidation-pills";
import { HomePainConverge } from "@/components/marketing/home/pain-converge";
import { FeatureTabs } from "@/components/solutions/feature-tabs";
import { DemoVideo, LoopVideo, ShowcaseImage } from "@/components/solutions/solution-media";
import { DemoShowcase, FounderNote, SolutionPreviewCards, TrialFacts } from "@/components/solutions/solution-sections";
import { DEMO_LINKS, MEDIA } from "@/lib/solution-media";
import { AppWindow, CAPTURE_NOTE, DeviceDuo, FlowSteps, LiveExampleLink, WinRunEarn } from "@/components/marketing/growth/growth-parts";
import { PropertyDesignSwitcher } from "@/components/marketing/growth/property-design-switcher";
import { AddOnEarnings } from "@/components/marketing/growth/savings-calculator";
import { jsonLdString } from "@/lib/blog/structured-data";
import { graph, webPageNode, websiteNode, softwareNode, videoNode, DEMO_VIDEO_UPLOAD_DATE } from "@/lib/marketing-jsonld";
import {
  CalendarCheck,
  CalendarClock,
  CreditCard,
  FileText,
  Globe,
  Images,
  MapPinned,
  MessageSquare,
  Palette,
  PanelsTopLeft,
  Rocket,
  Search,
  SlidersHorizontal,
  Users,
  Wand2,
} from "lucide-react";

const FEATURES = [
  { icon: Globe, title: "Business website", body: "Six designs, built from your services and branding during setup. Your portfolio, services, FAQ, and Book a Shoot button included." },
  { icon: MapPinned, title: "Service area pages", body: "Pick the cities you serve and ShootPortal writes a page for each one, with a map, your services, and your local work." },
  { icon: Search, title: "SEO & Visibility", body: "Sitemaps, structured data, and automatic search-engine notifications. Connect Search Console to see what's getting found." },
  { icon: CalendarCheck, title: "Instant Booking", body: "Clients pick an open time that fits your hours, the shoot length, and the drive from your last job." },
  { icon: FileText, title: "Estimates and proposals", body: "An instant estimate when the request arrives, then an official proposal the client approves online." },
  { icon: CalendarClock, title: "Calendar and team", body: "Google and Outlook calendars, drive time between shoots, reminders, and each photographer's availability." },
  { icon: SlidersHorizontal, title: "Photo editing", body: "Edit RAW files, merge HDR brackets, and finish photos in the browser, then save them back to the project." },
  { icon: MessageSquare, title: "Review and messages", body: "Time-stamped video comments, photo approvals, and every message kept on the job." },
  { icon: CreditCard, title: "Payments", body: "Deposits, invoices, and payment links paid to your own Stripe. Downloads can wait until the client pays." },
  { icon: Images, title: "Branded delivery", body: "Photos, video, tours, and documents in your client portal, with full-size, MLS-size, and ZIP downloads." },
  { icon: PanelsTopLeft, title: "Property websites", body: "A website and social kit for every listing, built from the delivered photos. Include it or sell it to the agent." },
  { icon: Users, title: "Clients and team", body: "Agent records with every project and balance, staff permissions, and team pay statements." },
] as const;

const PAIN_POINTS = [
  "No more hunting through old texts and emails for project details.",
  "No more wondering which jobs still need payment.",
  "No more sending clients five different links.",
  "No more keeping your calendar separate from your projects.",
  "No more building your own workflow out of disconnected software.",
] as const;

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#4F46E5]">
      {children}
    </p>
  );
}

export function PlatformLanding({
  trialDays,
  plans,
}: {
  trialDays: number;
  plans: PlanRow[];
}) {
  const studioPlan =
    plans.find((p) => p.key === "studio") ?? plans.find((p) => p.key !== "founding") ?? plans[0];
  const monthlyPriceLabel = studioPlan ? formatPlanPrice(studioPlan.price_monthly_cents) : "$29";
  const annualPriceLabel = studioPlan?.price_annual_cents
    ? formatPlanPrice(studioPlan.price_annual_cents)
    : monthlyPriceLabel;
  const annualSavingsLabel = studioPlan
    ? formatAnnualSavingsLabel(studioPlan.price_monthly_cents, studioPlan.price_annual_cents)
    : null;
  const annualSavingsLongLabel = studioPlan
    ? formatAnnualSavingsLongLabel(studioPlan.price_monthly_cents, studioPlan.price_annual_cents)
    : null;
  const trialDaysLabel = formatTrialDaysLabel(trialDays);

  const trialNote =
    trialDays > 0
      ? `${trialDays} days free. No credit card required.`
      : "Create your studio. Subscribe when you are ready.";

  const finalTrialNote =
    trialDays > 0
      ? `${monthlyPriceLabel} a month after your ${trialDays} day trial. Cancel anytime.`
      : `${monthlyPriceLabel} a month. Cancel anytime.`;

  return (
    <MarketingShell trialNote={trialNote}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            graph(
              websiteNode(),
              softwareNode(studioPlan ? monthlyPriceLabel : null, trialDays),
              webPageNode("/", "ShootPortal: Website, Booking, Delivery & Payments for Media Businesses", "Your website and local SEO pages, Instant Booking, client portal, video review, delivery, payments, and property websites you can sell, in one plan for real estate photographers and drone pilots."),
              videoNode(MEDIA.growth.overview, {
                name: "ShootPortal in 90 seconds",
                description: "Real ShootPortal screens: the website editor and six designs, service area pages and map, a client booking an open time with an instant estimate, the calendar and pipeline, the client portal, property websites the agent can buy, and delivered work added to the portfolio.",
                uploadDate: "2026-12-03",
                duration: "PT89S",
              })
            )
          ),
        }}
      />
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#E2E8F0]">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(79,70,229,0.14), transparent 55%), linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 72%, #F1F5F9 100%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-6 pt-16 sm:px-6 sm:pt-20 lg:px-8 lg:pb-10 lg:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <SectionEyebrow>BUILT FOR REAL ESTATE AND DRONE MEDIA</SectionEyebrow>
            <h1 className="mt-5 text-[2.125rem] font-bold leading-[1.12] tracking-tight text-[#0F172A] sm:text-5xl sm:leading-[1.08] lg:text-[3.5rem] lg:leading-[1.05]">
              Get booked, run the shoot, get paid. All in one place.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg sm:leading-relaxed">
              Your website, local SEO pages, online booking, client portal, delivery, and payments, plus a property
              website for every listing that you can sell to the agent. One plan, {monthlyPriceLabel} a month.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link href="/signup" className="inline-flex" data-sp-cta="home:hero">
                <Button className="min-h-12 bg-[#4F46E5] px-7 text-base font-semibold text-white shadow-md shadow-indigo-500/25 hover:bg-[#4338CA] focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2">
                  {trialDays > 0 ? `Start your ${trialDays}-day free trial` : "Start free"}
                </Button>
              </Link>
              <a href="#product-demo" className="inline-flex">
                <Button
                  variant="outline"
                  className="min-h-12 border-[#E2E8F0] bg-white/80 px-6 text-base font-medium text-[#0F172A] hover:bg-white focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
                >
                  Watch the 90-second tour
                </Button>
              </a>
            </div>
            <TrialFacts trialDays={trialDays} className="mt-5 justify-center" />
            <p className="mt-3 text-sm text-[#475569]">
              Already know you want it?{" "}
              <a href="#pricing" className="font-semibold text-[#4F46E5] underline-offset-4 hover:underline">
                Choose a plan and subscribe now
              </a>
            </p>
          </div>

          <figure className="relative mx-auto mt-14 max-w-5xl lg:mt-16">
            <div
              className="pointer-events-none absolute -inset-x-10 -bottom-10 top-10 rounded-[3rem] bg-gradient-to-b from-[#4F46E5]/25 via-[#7C3AED]/15 to-transparent blur-3xl"
              aria-hidden
            />
            <DeviceDuo desktop={MEDIA.growth.websiteEditor} phone={MEDIA.growth.bookingTimesPhone} url="yourbusiness.shootportal.app/admin/sites" priority className="relative" />
            <figcaption className="mt-3 text-center text-xs text-[#64748B]">
              Your website editor, and a client booking a time on their phone. {CAPTURE_NOTE}
            </figcaption>
          </figure>
        </div>
        <div
          className="pointer-events-none h-10 bg-gradient-to-b from-transparent to-white"
          aria-hidden
        />
      </section>

      {/* Consolidation strip */}
      <section className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-center text-sm font-semibold uppercase tracking-[0.16em] text-[#64748B]">
            ONE SUBSCRIPTION INSTEAD OF
          </h2>
          <ConsolidationPills />
          <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed text-[#475569]">
            The website, booking, client, delivery, and payment tools most media businesses pay for separately, connected
            to the same job.{" "}
            <Link href="/pricing#what-it-replaces" className="font-semibold text-[#4F46E5] underline-offset-4 hover:underline">
              See what you could cancel
            </Link>
          </p>
          <WinRunEarn className="mt-10" />
        </div>
      </section>

      {/* Product tour: real demo video, then real screens by area */}
      <DemoShowcase
        id="product-demo"
        eyebrow="Product tour"
        title="ShootPortal in 90 seconds"
        intro="Real screens, start to finish: your website and city pages, a client booking an open time, the job on your calendar, delivery, and the property website you sell to the agent. Tap any chapter to jump to it."
        video={MEDIA.growth.overview}
        points={["A website and a page for every town you serve", "Clients book a real open time, with an instant estimate", "A property website for every listing, ready to sell"]}
        ctaId="home:demo"
        trialDays={trialDays}
        ctaLabel="Try it on your next job"
      />

      {/* Win the job: website, local SEO, portfolio, Instant Booking */}
      <section id="win-the-job" className="scroll-mt-20 border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <SectionEyebrow>WIN THE JOB</SectionEyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
              A website that gets found and takes the booking.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              Setup builds your business website from your services and branding. Add the cities you serve, and every
              delivered job can become portfolio work. Your website and city pages are live, and search engines are
              notified, about 10 minutes after you sign up.
            </p>
          </div>
          <div className="mt-10">
            <FeatureTabs
              label="Ways ShootPortal brings in work"
              tabs={[
                {
                  key: "website",
                  title: "Your website",
                  summary: "Six designs, built for you, with booking built in.",
                  visual: <DeviceDuo desktop={MEDIA.growth.siteHome} phone={MEDIA.growth.siteHomePhone} url="yourbusiness.com" />,
                  body: (
                    <p>
                      Pick Modern, Luxury, Cinematic, Studio, Architectural, or Minimal. Your services, prices, testimonials, and portfolio fill
                      it in, and every Book a Shoot button opens your real request form. Connect your own domain and keep your old links working
                      with redirects.{" "}
                      <LiveExampleLink href={DEMO_LINKS.website}>See a live ShootPortal website</LiveExampleLink>
                    </p>
                  ),
                },
                {
                  key: "local",
                  title: "Get found locally",
                  summary: "A page and a map for every city you serve.",
                  visual: <AppWindow image={MEDIA.growth.siteMap} url="yourbusiness.com/service-areas" tone="dark" />,
                  body: (
                    <p>
                      Enter your ZIP code and a radius, tick the towns you work in, and ShootPortal creates a page for each one, written for the
                      services you sell, with your local work and a map of your area. Pages carry the structured data search engines read, and
                      search engines are notified when they change. Rankings take time and depend on your market.{" "}
                      <LiveExampleLink href={DEMO_LINKS.cityPage}>Open a live city page</LiveExampleLink>
                    </p>
                  ),
                },
                {
                  key: "portfolio",
                  title: "Portfolio from delivered work",
                  summary: "Delivered jobs wait in a queue. One click publishes them.",
                  visual: <AppWindow image={MEDIA.growth.portfolioAdd} url="yourbusiness.shootportal.app/admin/sites" />,
                  body: (
                    <p>
                      When a project is delivered, it shows up under Portfolio → Suggested. Choose Add to Portfolio, pick the photos and a cover,
                      and it&apos;s on your website and on the matching city page. Addresses, client names, and invoices are never shown.
                    </p>
                  ),
                },
                {
                  key: "seo",
                  title: "SEO & Visibility",
                  summary: "See which pages are live and what's getting found.",
                  visual: <AppWindow image={MEDIA.growth.seoOverview} url="yourbusiness.shootportal.app/admin/sites/seo" />,
                  body: (
                    <p>
                      One place for your search setup: a checklist, every published page, and recommendations like city pages that need local
                      work. Connect Google Search Console to see searches, clicks, and which pages Google has indexed. A step-by-step guide covers
                      your Google Business Profile, and a review link makes it easy for clients to leave reviews.
                    </p>
                  ),
                },
                {
                  key: "booking",
                  title: "Instant Booking",
                  summary: "Clients book a real open time, drive time included.",
                  visual: <DeviceDuo desktop={MEDIA.growth.bookingTimes} phone={MEDIA.growth.bookingEstimatePhone} url="yourbusiness.com/request/schedule" />,
                  body: (
                    <p>
                      After requesting, the client sees an instant estimate and picks an open time. Times come from your working hours, the shoot
                      length, buffers, daily limits, the drive from your other shoots, and your Google or Outlook busy times. Make it optional,
                      required, or turn it off and offer times yourself.
                    </p>
                  ),
                },
              ]}
            />
          </div>
          <p className="mt-6 text-xs text-[#64748B]">{CAPTURE_NOTE}</p>
        </div>
      </section>

      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <SectionEyebrow>RUN THE JOB</SectionEyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
              Every part of the job, on real screens.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              Pick an area. Each view is ShootPortal as it runs today, shown with sample client data.
            </p>
          </div>
          <div className="mt-10">
            <FeatureTabs
              label="ShootPortal product areas"
              tabs={[
                { key: "requests", title: "Requests", summary: "Clients request a shoot from your branded form.", visual: <ShowcaseImage image={MEDIA.booking.twoViews} sizes="(min-width: 1024px) 640px, 100vw" />, body: <p>The request form captures the address, the service from your catalog, a preferred date, and notes, then creates the project and the client&apos;s account.</p> },
                { key: "estimates", title: "Estimates & approvals", summary: "Send the proposal; the client approves online.", visual: <ShowcaseImage image={MEDIA.realEstate.twoSided} sizes="(min-width: 1024px) 640px, 100vw" />, body: <p>Preliminary estimates can go out automatically. You send the official proposal and the client approves it or requests changes in their portal.</p> },
                { key: "calendar", title: "Scheduling", summary: "Shoots on your calendar, next to Google or Outlook.", visual: <ShowcaseImage image={MEDIA.booking.calendar} sizes="(min-width: 1024px) 640px, 100vw" />, body: <p>Clients book open times themselves, or you offer up to three times. Shoots are written to your Google or Outlook calendar, busy times there block booking, and each photographer on your team has their own availability and color.</p> },
                { key: "pipeline", title: "Projects", summary: "Every job on one board, from request to delivered.", visual: <ShowcaseImage image={MEDIA.workflow.stages} sizes="(min-width: 1024px) 640px, 100vw" />, body: <p>Projects move through clear stages, and your client follows the same progress in their portal.</p> },
                { key: "editing", title: "Photo editing", summary: "Edit and finish photos without leaving the app.", visual: <LoopVideo video={MEDIA.shared.editing} frame="dark" />, body: <p>Open any photo from the project in the built-in editor, including RAW files from your camera or drone. Merge bracketed exposures into HDR, use one-click Auto, exposure, white balance, curves, and crop, compare before and after, then save the edit back to the project.</p> },
                { key: "review", title: "Video review", summary: "Feedback pinned to the exact second.", visual: <ShowcaseImage image={MEDIA.videoReview.features} sizes="(min-width: 1024px) 640px, 100vw" />, body: <p>Clients comment at a timestamp; you reply, resolve, and upload numbered versions.</p> },
                { key: "payments", title: "Payments", summary: "Clients pay in one tap; files unlock.", visual: <LoopVideo video={MEDIA.shared.checkout} frame="dark" />, body: <p>Clients tap Pay Now and pay by card or wallet (or bank account, if you turn it on) in a checkout with your brand on it, straight to your own Stripe account. They get a receipt, and their downloads unlock.</p> },
                { key: "delivery", title: "Delivery", summary: "Photos and video in a branded portal.", visual: <ShowcaseImage image={MEDIA.delivery.gallery} sizes="(min-width: 1024px) 640px, 100vw" />, body: <p>Deliver photos, video, tours, and documents with full-size or 2048px downloads and ZIP files. Downloads can wait for payment.</p> },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Earn more: property websites and the Marketing Kit */}
      <section id="earn-more" className="relative scroll-mt-20 overflow-hidden border-b border-white/10 bg-[#0B1124]">
        <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 50% at 20% 0%, rgba(99,102,241,0.32), transparent 60%)" }} aria-hidden />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#A5B4FC]">EARN MORE</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Sell one property website and the month is paid for.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Every delivered listing comes with a property website and a social media kit, already built from your photos. Include them to
              win agents, or offer them as paid add-ons. The agent previews it with their own listing and pays by card or on the invoice.
            </p>
          </div>
          <div className="mt-10 rounded-3xl bg-[#F8FAFC] p-4 sm:p-6">
            <PropertyDesignSwitcher />
          </div>
          <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h3 className="text-2xl font-semibold text-white">From delivered photos to a sold add-on</h3>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                On the delivered project, the agent sees the property website and social kit with your prices, previews them with their real
                photos, and unlocks them in one step. You set the price (the defaults are $49 and $29), include it free, or turn the offer off.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-slate-300">
                <li>• Six designs, the agent&apos;s own branding, or an unbranded version for the MLS</li>
                <li>• Photo gallery, video, floor plans, 3D tour, open house, and agent contact</li>
                <li>• Its own address, on your domain if you like: listings.yourbusiness.com</li>
                <li>• Posts, Stories, a carousel, and a print flyer with a QR code to the site</li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-4">
                <LiveExampleLink href={DEMO_LINKS.propertyWebsite} className="text-[#A5B4FC]">Open a live property website</LiveExampleLink>
                <Link href="/property-websites" className="text-sm font-semibold text-white underline-offset-4 hover:underline">How property websites work</Link>
              </div>
            </div>
            <DemoVideo video={MEDIA.growth.propertyVideo} ctaHint={<span className="text-slate-400">Real screens with sample listings. With music.</span>} />
          </div>
          <div className="mt-12">
            <h3 className="text-center text-xl font-semibold text-white">Work out what it could add</h3>
            <AddOnEarnings className="mx-auto mt-5 max-w-3xl" />
          </div>
          <p className="mt-6 text-center text-xs text-slate-400">{CAPTURE_NOTE} Example numbers; your prices and results will vary.</p>
        </div>
      </section>

      {/* Your first 10 minutes */}
      <section className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <SectionEyebrow>YOUR FIRST 10 MINUTES</SectionEyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">From sign-up to a live website and booking link.</h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              A guided setup walks you through it, and the ShootPortal Academy has short videos for every part of the app.
            </p>
          </div>
          <FlowSteps
            className="mt-10"
            steps={[
              { icon: Rocket, title: "Create your studio", body: "Sign up with Google or a five-field form. No credit card." },
              { icon: Palette, title: "Add your brand and services", body: "Logo, colors, and starter service templates with your prices." },
              { icon: Globe, title: "Your website goes live", body: "Pick a design. It's published at your ShootPortal address right away." },
              { icon: MapPinned, title: "Add your cities", body: "A page for each town you serve. Search engines are notified." },
              { icon: Wand2, title: "Share your booking link", body: "Connect Stripe when you're ready and run a real job." },
            ]}
          />
        </div>
      </section>

      {/* Workflow */}
      <section className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <SectionEyebrow>ONE SIMPLE WORKFLOW</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
            The path every job follows.
          </h2>
          <p className="mt-3 max-w-2xl text-base text-[#475569]">
            From the first request to final delivery and payment, every step stays connected to the
            same project.
          </p>
          <div className="mt-10">
            <HomepageWorkflowMarquee />
          </div>
          <div className="mt-8">
            <Link
              href="/how-it-works"
              className="text-sm font-semibold text-[#4F46E5] hover:underline"
            >
              See the full workflow
            </Link>
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <SectionEyebrow>BUILT FOR YOUR KIND OF WORK</SectionEyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
              Real estate, drone, and video businesses run on ShootPortal.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              One platform, shaped around how commissioned media work actually happens. See it through your lens.
            </p>
          </div>
          <div className="mt-10">
            <SolutionPreviewCards
              items={[
                { key: "real-estate-software", image: MEDIA.realEstate.twoSided, blurb: "Agents request from your menu, approve online, and download MLS-ready files." },
                { key: "drone-software", image: MEDIA.drone.dashboard, blurb: "Quotes with travel fees, weather reschedules, video review, and paid delivery." },
                { key: "video-review", image: MEDIA.videoReview.hero, blurb: "Client feedback pinned to the second, numbered versions, and approval per deliverable." },
                { key: "client-portal", image: MEDIA.portal.twoSided, blurb: "One branded link for every client: estimate, schedule, messages, payment, and files." },
                { key: "invoicing", image: MEDIA.invoicing.dashboard, blurb: "Deposits, payment links, and receipts tied to each job, paid to your own Stripe." },
                { key: "crm", image: MEDIA.crm.dashboard, blurb: "Every agent, property, project, and balance in one connected record." },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <SectionEyebrow>BUILT FOR THE WAY YOU WORK</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
            What ShootPortal actually does for your business.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569]">
            From the first Google search to the final download, without stitching together five
            different apps.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="group rounded-xl border border-[#E2E8F0] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#C7D2FE] hover:bg-[#FAFBFF] hover:shadow-md"
                >
                  <Icon
                    className="h-5 w-5 text-[#4F46E5] transition group-hover:scale-110"
                    aria-hidden
                  />
                  <h3 className="mt-3 text-sm font-semibold text-[#0F172A]">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{f.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pain */}
      <section className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-12">
            <div>
              <SectionEyebrow>LESS ADMIN. MORE SHOOTING.</SectionEyebrow>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
                Your business should not feel held together with duct tape.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                A lot of media businesses start with texts, calendar apps, Dropbox, Stripe,
                spreadsheets, and whatever else gets the job done. That works until the business gets
                busy.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                ShootPortal gives you one system for the entire job so you spend less time searching
                for information, following up on payments, sending links, and trying to remember what
                happens next.
              </p>
              <ul className="mt-8 space-y-3">
                {PAIN_POINTS.map((point) => (
                  <li key={point} className="flex gap-3 text-base text-[#0F172A]">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4F46E5]"
                      aria-hidden
                    />
                    {point}
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-lg font-semibold text-[#0F172A]">Shoot more. Manage less.</p>
            </div>
            <HomePainConverge />
          </div>
        </div>
      </section>

      {/* Founder + brand film (replaces an unattributed quote) */}
      <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#0B1124]">
        <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 60% at 80% 0%, rgba(99,102,241,0.35), transparent 60%)" }} aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#A5B4FC]">BUILT BY A WORKING PHOTOGRAPHER</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Built around real client jobs.</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              ShootPortal started inside a working aerial and real estate media business, to run real jobs: requests, quotes, weather
              reschedules, revision rounds, payments, and deliveries. Every feature exists because a client job needed it.
            </p>
            <div className="mt-6 [&>div]:border-white/10 [&>div]:bg-white/5 [&_p]:text-slate-300 [&_p:first-child]:text-white">
              <FounderNote />
            </div>
          </div>
          <LoopVideo video={MEDIA.drone.film} frame="dark" />
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-20 border-b border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <SectionEyebrow>SIMPLE PRICING</SectionEyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
              Everything above for {monthlyPriceLabel} a month.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              One plan with every feature: your website and city pages, booking, client portal, delivery,
              payments, and property websites. No tiers and no per-project fees.
            </p>
            <ul
              className="mx-auto mt-6 max-w-xl space-y-2 text-left text-sm text-[#475569] sm:text-center sm:space-y-1"
              aria-label="Studio plan highlights"
            >
              <li>One plan with the full feature set</li>
              <li>Client payments, including add-on sales, go straight to your Stripe account. ShootPortal takes no cut.</li>
              {studioPlan?.price_annual_cents != null ? (
                <li>
                  {annualPriceLabel} per month if you pay yearly{annualSavingsLongLabel ? ` (${annualSavingsLongLabel.replace(/^Save/, "save")})` : ""}
                </li>
              ) : null}
              {trialDays > 0 ? (
                <li>
                  {trialDays} day free trial. No credit card required. Cancel anytime.
                </li>
              ) : (
                <li>Cancel anytime</li>
              )}
            </ul>
          </div>
          <div className="mt-10">
            <MarketingHomePricing plan={studioPlan ?? null} trialDays={trialDays} ctaId="home:pricing" />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <h2 className="text-center text-3xl font-semibold tracking-tight text-[#0F172A]">
            Straight answers.
          </h2>
          <div className="mt-10">
            <MarketingFaq
              trialDaysLabel={trialDaysLabel}
              monthlyPriceLabel={monthlyPriceLabel}
              annualPriceLabel={annualPriceLabel}
              annualSavingsLabel={annualSavingsLabel}
            />
          </div>
        </div>
      </section>

      <MarketingCtaBand
        title="Get your website live and your next shoot booked."
        body="Start free. Your website, booking link, and client portal are ready in about 10 minutes, and your next job runs from request to paid in one place."
        trialLabel={finalTrialNote}
        secondaryHref="#product-demo"
        secondaryLabel="See how it works"
      />
    </MarketingShell>
  );
}

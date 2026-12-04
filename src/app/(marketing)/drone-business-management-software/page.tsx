import { RelatedNext } from "@/components/tools/tool-page-parts";
import type { Metadata } from "next";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  Box,
  Building2,
  CalendarClock,
  CalendarCheck,
  Check,
  Clapperboard,
  CloudRain,
  CreditCard,
  FileText,
  Globe,
  HardHat,
  Images,
  Lock,
  MapPin,
  MessageSquareText,
  Orbit,
  Palette,
  Route,
  Wallet,
} from "lucide-react";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { AlsoIncluded, AppWindow, CAPTURE_NOTE } from "@/components/marketing/growth/growth-parts";
import { Testimonials } from "@/components/marketing/testimonials";
import { platformPortalBrand } from "@/lib/public-host-chrome";
import { requirePlatformMarketingHost } from "@/lib/marketing-host";
import { loadBlogRenderContext } from "@/lib/blog/render-context";
import { getSolutionPage, solutionCtaId, type CtaPlacement } from "@/lib/solutions";
import { solutionJsonLd, solutionMetadata } from "@/lib/solutions-seo";
import { jsonLdString } from "@/lib/blog/structured-data";
import {
  AudienceSplit,
  FeatureCards,
  FeatureSpotlight,
  FinalCta,
  FounderNote,
  PricingStrip,
  RelatedReading,
  ScopeCard,
  Section,
  SolutionFaq,
  SolutionHero,
  TrialButton,
  DemoShowcase,
  FilmBand,
  VideoJsonLd,
} from "@/components/solutions/solution-sections";
import { FloatingChip } from "@/components/solutions/solution-visuals";
import { DemoVideo, LoopVideo, ShowcaseImage } from "@/components/solutions/solution-media";
import { MEDIA } from "@/lib/solution-media";
import { ProjectBoardDiagram, SampleEstimate, ServiceMenu } from "@/components/blog/business-diagrams";
import { ProductPreview } from "@/components/blog/product-preview";

const PAGE = getSolutionPage("drone-software");
const cta = (p: CtaPlacement) => solutionCtaId(PAGE.key, p);

export const revalidate = 300;
export const metadata: Metadata = solutionMetadata(PAGE);

const linkCls = "font-medium text-[#4F46E5] underline underline-offset-2";

/** The six client-side headaches of drone work, each paired with what changes. */
const PAINS: { icon: LucideIcon; pain: string; detail: string; fix: string }[] = [
  {
    icon: FileText,
    pain: "Every quote is custom",
    detail: "Acreage, altitude, stills or video, edited or raw: no two aerial jobs are priced the same way.",
    fix: "Build estimates from your own service catalog, then adjust line items per job.",
  },
  {
    icon: Route,
    pain: "Travel eats the margin",
    detail: "A 70-mile drive to a rural site is easy to forget when you quote from your phone.",
    fix: "Travel fees are added from driving distance, using your tiers or a per-mile rate.",
  },
  {
    icon: CloudRain,
    pain: "Weather moves the date",
    detail: "Wind or rain grounds the flight and the rescheduling starts over by text.",
    fix: "Offer new times on the same project; the client picks one or suggests another.",
  },
  {
    icon: Wallet,
    pain: "Getting paid lags delivery",
    detail: "The footage is out, the invoice is in someone's inbox, and you're following up again.",
    fix: "Request payment from the project and keep downloads locked until it's paid.",
  },
];

const EMBEDS = ["DroneDeploy", "Pix4D", "Agisoft", "Cesium", "ArcGIS", "MipMap", "Matterport", "Polycam", "Sketchfab"];

/** Drone-specific job walkthroughs (no inspection-software claims). */
const PLAYBOOKS: { icon: LucideIcon; label: string; title: string; steps: string[] }[] = [
  {
    icon: HardHat,
    label: "Construction progress",
    title: "A monthly progress series for one site",
    steps: [
      "Each monthly flight is its own project under the same contractor and site address",
      "The site's property history shows every visit and what it earned",
      "Deliver stills by folder and embed the DroneDeploy or Pix4D output you processed",
      "Request payment per visit and see any outstanding balance on the client record",
    ],
  },
  {
    icon: Building2,
    label: "Roof & inspection imagery",
    title: "Close-up stills for a roofer or adjuster",
    steps: [
      "Quote the flight from your catalog, with a deposit on approval if you want one",
      "Upload the image set in folders, with any report you wrote elsewhere as a document",
      "The client approves each deliverable or asks for changes in writing",
    ],
  },
];

export default async function DroneBusinessManagementSoftwarePage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(solutionJsonLd(PAGE, ctx)) }} />

        <SolutionHero
          tone="dark"
          eyebrow="Drone business management software"
          title={
            <>
              Spend more time flying.{" "}
              <span className="bg-gradient-to-r from-[#A5B4FC] via-[#C4B5FD] to-[#F0ABFC] bg-clip-text text-transparent">
                Less time managing your drone business.
              </span>
            </>
          }
          subtitle={
            <>
              You invested in the aircraft and the Part 107. ShootPortal runs the client side of drone work: your website and
              city pages, quotes with travel fees, weather reschedules, video revisions, payments, and delivery in one portal
              branded to your business.
            </>
          }
          ctaId={cta("hero")}
          ctx={ctx}
          visual={
            <div className="relative px-2 pb-12 pt-8 sm:px-6">
              <ShowcaseImage image={MEDIA.drone.dashboard} frame="dark" priority className="ring-1 ring-white/15" />
              <FloatingChip icon={MapPin} title="Estimate sent" detail="Includes travel fee · 38 mi" tone="indigo" className="-left-1 top-0 sm:-left-6" />
              <FloatingChip icon={CloudRain} title="New time proposed" detail="Wind delay → Thu 7:30 AM" tone="sky" className="-right-1 top-[30%] sm:-right-8" delayMs={500} />
              <FloatingChip icon={MessageSquareText} title="Comment at 0:42" detail="“Slow the orbit here”" tone="amber" className="bottom-14 -left-1 sm:-left-8" delayMs={1000} />
              <FloatingChip icon={CreditCard} title="Paid" detail="Downloads unlocked" tone="emerald" className="-right-1 bottom-0 sm:right-4" delayMs={1500} />
            </div>
          }
        />

        <FilmBand
          video={MEDIA.drone.film}
          eyebrow="The business behind the footage"
          title="Requests, projects, review, and delivery for drone pilots"
          body="Real ShootPortal screens over aerial footage from a working drone business."
        />

        <Section
          eyebrow="What ShootPortal is for drone businesses"
          title="The client side of commercial drone work"
          intro={
            <>
              Most &quot;drone management&quot; software is about the aircraft. ShootPortal is about the customer. Keep your flight
              app and your processing software; here is where the line sits.
            </>
          }
        >
          <div className="mx-auto max-w-5xl">
            <ScopeCard
              title="ShootPortal runs the business behind the footage"
              does={[
                "Website, city pages, requests, estimates, and travel fees",
                "Instant Booking, offered times, and Google or Outlook calendar sync",
                "Client records, project pipeline, and messages",
                "Payments, video review, and delivery of photos, video, tours, and maps",
              ]}
              doesNot={[
                "Flight planning and automated missions",
                "Flight logs and pilot hours",
                "Fleet, battery, and maintenance tracking",
                "LAANC and airspace authorization",
                "Remote ID compliance",
                "Mapping and photogrammetry processing (ShootPortal can embed the DroneDeploy or Pix4D output for delivery)",
              ]}
            />
          </div>
        </Section>

        <Section
          tone="dark"
          eyebrow="Where drone jobs get messy"
          title="Flying is the easy part"
          intro="The aircraft does what you tell it. Clients, calendars, and invoices are less predictable. These are four places aerial businesses lose time, and what changes in ShootPortal."
        >
          <ul className="grid gap-4 md:grid-cols-2">
            {PAINS.map((p) => {
              const Icon = p.icon;
              return (
                <li key={p.pain} className="mk-reveal flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#C7D2FE]">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 font-semibold text-white">{p.pain}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{p.detail}</p>
                  <p className="mt-4 flex gap-2 border-t border-white/10 pt-4 text-sm leading-relaxed text-slate-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden />
                    <span>{p.fix}</span>
                  </p>
                </li>
              );
            })}
          </ul>
        </Section>

        <DemoShowcase
          title="Every flight, from inquiry to delivery"
          intro="One commercial drone job in 45 seconds, on real ShootPortal screens: the request, a $650 proposal approved online, the flight on the calendar, the aerials and a share link, and the deposit and balance."
          video={MEDIA.drone.lifecycle}
          points={["One job, one record, request to paid", "Deposit on approval, balance before download", "Share links that expire, for the client's team"]}
          ctaId={cta("demo")}
          trialDays={ctx.trialDays}
          ctaLabel="Run your next flight through it"
        />

        <Section
          eyebrow="Estimates & services"
          title="Quote a roof, a site, and a listing from one catalog"
          intro="Aerial work is varied, so your pricing should be organized, not improvised. Publish packages once, then build each estimate from them."
          tone="cloud"
        >
          <figure>
            <ServiceMenu
              packages={[
                {
                  name: "Listing aerials",
                  price: "From $175",
                  blurb: "Residential listings and land.",
                  includes: ["15 edited aerial stills", "MLS and print sizes", "Delivered in your portal"],
                },
                {
                  name: "Aerial video",
                  price: "From $350",
                  blurb: "Property films, events, and promos.",
                  includes: ["60–90 second edited film", "Two revision rounds", "Time-stamped review"],
                  highlight: true,
                },
                {
                  name: "Site progress visit",
                  price: "From $295",
                  blurb: "Construction and development sites.",
                  includes: ["Fixed-angle progress stills", "Map or model embed", "Per-visit billing"],
                },
              ]}
              addons={[
                { name: "Twilight flight", price: "$95" },
                { name: "Raw footage", price: "$75" },
                { name: "Rush delivery", price: "$60" },
                { name: "Extra revision round", price: "$50" },
              ]}
            />
            <figcaption className="mt-3 text-center text-xs text-[#64748B]">Example drone service catalog with illustrative prices. You set your own.</figcaption>
          </figure>

          <div className="mt-16 lg:mt-20">
            <FeatureSpotlight
              eyebrow="Travel fees, handled"
              title="The drive is on the estimate before you forget it"
              body={
                <>
                  <p>
                    When a request comes in, ShootPortal can build a preliminary estimate from the service the client picked and add a
                    travel fee calculated from the real driving distance between your base and the job. Use mileage
                    tiers, or free miles plus a per-mile rate (one way or round trip) with a cap.
                  </p>
                  <p>Then adjust the line items and send the official estimate. The client approves or asks for changes in the portal.</p>
                </>
              }
              bullets={[
                "Option to hide prices on the catalog for custom commercial work",
                "Collect a percentage or flat deposit when the estimate is approved",
                <>
                  Not sure what to charge? Start with our{" "}
                  <Link href="/blog/drone-photography-pricing-guide" className={linkCls}>
                    drone photography pricing guide
                  </Link>
                  .
                </>,
              ]}
              visual={
                <SampleEstimate
                  title="Ridgeline Estates · Phase 2 progress"
                  client="Dana Ruiz, Atlas Build"
                  depositPercent={25}
                  lines={[
                    { label: "Site progress visit", detail: "Fixed-angle stills, 12 positions", amount: 295 },
                    { label: "Site flyover video", detail: "60 seconds, edited", amount: 250 },
                    { label: "Map embed", detail: "Your processed orthomosaic, embedded for the client", amount: 75 },
                    { label: "Travel fee", detail: "38 driving miles from your base", amount: 45 },
                  ]}
                />
              }
              caption="Example estimate with illustrative prices and a driving-distance travel fee."
            />
          </div>
        </Section>

        <Section
          eyebrow="Scheduling"
          title="When the wind picks up, the reschedule takes one message"
          intro="Let clients book real open times, or turn Instant Booking off and offer times that suit the forecast and the light. Either way, the reschedule stays on the job."
        >
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div className="mk-reveal space-y-4 text-base leading-relaxed text-[#475569]">
              <h3 className="text-2xl font-semibold tracking-tight text-[#0F172A]">Offer, pick, confirm</h3>
              <p>
                Offer up to three times from the project, each checked against your calendar and drive time, and the client picks one or
                suggests another. If the forecast changes, offer new times on the same project, so the history stays with the job.
              </p>
              <p>
                Shoots are written to the Google or Outlook calendar you choose, and busy times there block booking.
              </p>
              <ul className="space-y-2 pt-2 text-[0.98rem] text-[#1E293B]">
                {["Shoot details, address, and notes on the project", "Assign a second pilot or editor to the job"].map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#4F46E5]" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <figure className="mk-reveal">
              <div className="rounded-3xl border border-[#E2E8F0] bg-gradient-to-b from-white to-[#F8FAFC] p-5 shadow-[0_30px_70px_-50px_rgba(15,23,42,0.6)] sm:p-6" aria-hidden>
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-[#0F172A]">Hillcrest Winery · Promo flight</p>
                  <span className="rounded-full bg-[#EEF2FF] px-2.5 py-1 text-[11px] font-semibold text-[#4F46E5]">Scheduling</span>
                </div>
                <ol className="mt-5 space-y-3">
                  <li className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#64748B]">You offered</p>
                    <p className="mt-1 flex items-center gap-2 text-sm text-[#64748B] line-through">
                      <CalendarClock className="h-4 w-4" />
                      Tue, 6:45 AM
                    </p>
                    <p className="mt-1 text-xs text-[#64748B]">Gusts forecast at 25 mph. Moving it.</p>
                  </li>
                  <li className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#64748B]">You offered a new time</p>
                    <p className="mt-1 flex items-center gap-2 text-sm font-medium text-[#0F172A]">
                      <CalendarClock className="h-4 w-4 text-[#4F46E5]" />
                      Thu, 6:45 AM
                    </p>
                  </li>
                  <li className="rounded-2xl border border-sky-200 bg-sky-50/60 p-4">
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-sky-700">Client suggested another</p>
                    <p className="mt-1 flex items-center gap-2 text-sm font-medium text-[#0F172A]">
                      <CalendarClock className="h-4 w-4 text-sky-600" />
                      Thu, 7:30 AM
                    </p>
                    <p className="mt-1 text-xs text-[#64748B]">&quot;Staff arrive at 7:15, gates open then.&quot;</p>
                  </li>
                  <li className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
                    <span className="flex items-center gap-2 text-sm font-semibold text-emerald-800">
                      <CalendarCheck className="h-4 w-4" />
                      Confirmed · Thu 7:30 AM
                    </span>
                    <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-emerald-700 ring-1 ring-emerald-200">Added to your calendar</span>
                  </li>
                </ol>
              </div>
              <figcaption className="mt-3 text-center text-xs text-[#64748B]">Illustration of a weather reschedule on one project (fictional client).</figcaption>
            </figure>
          </div>
        </Section>

        <Section
          eyebrow="Projects & clients"
          title="Every site, every visit, every client in one pipeline"
          intro="Each job moves through eight stages, from new request to delivered, so you can see what's waiting on a quote, a shoot time, review, or payment."
          tone="cloud"
        >
          <figure>
            <ProjectBoardDiagram />
            <figcaption className="mt-3 text-center text-xs text-[#64748B]">Example pipeline with ShootPortal&apos;s real stages and fictional jobs. Scroll sideways on small screens.</figcaption>
          </figure>
          <div className="mt-10">
            <FeatureCards
              columns={3}
              items={[
                {
                  icon: Building2,
                  title: "Client records that remember",
                  body: "Contact details, notes, a timeline of messages and activity, lifetime revenue, outstanding balance, and last payment.",
                },
                {
                  icon: MapPin,
                  title: "Property and site history",
                  body: "Every address you've flown for a client, with the projects and revenue for each. Ideal for repeat sites.",
                },
                {
                  icon: MessageSquareText,
                  title: "Messages on the job",
                  body: "Two-way messages stay attached to the project, with email notifications to the client.",
                },
              ]}
            />
          </div>
        </Section>

        <Section
          eyebrow="Payments"
          title="Deposit to book. Balance to download."
          intro="Payments go straight to your own Stripe account through Stripe Connect. Stripe's standard processing fees apply."
        >
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                icon: Check,
                step: "On approval",
                title: "Deposit secures the date",
                body: "Take a percentage or flat deposit when the client approves the estimate, or skip it and bill in full later.",
                tone: "border-[#E2E8F0] bg-white",
              },
              {
                icon: Lock,
                step: "After the flight",
                title: "Previews, not downloads",
                body: "Upload the finals. With “unlock downloads after payment” on, the client can view everything but can't download yet.",
                tone: "border-amber-200 bg-amber-50/40",
              },
              {
                icon: CreditCard,
                step: "Final payment",
                title: "Paid, then delivered",
                body: "The client pays the balance by card through Stripe Checkout. The project can move to Delivered and downloads open.",
                tone: "border-emerald-200 bg-emerald-50/40",
              },
            ].map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className={`mk-reveal rounded-3xl border p-6 ${s.tone}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#64748B]">
                      {i + 1}. {s.step}
                    </span>
                    <Icon className="h-5 w-5 text-[#4F46E5]" aria-hidden />
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-[#0F172A]">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{s.body}</p>
                </div>
              );
            })}
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-[#64748B]">
            Receipts go out automatically, and you can mark a check as paid by hand.{" "}
            <Link href="/photography-invoicing-software" className={linkCls}>
              More on invoicing and payments
            </Link>
          </p>
        </Section>

        <Section
          eyebrow="Deliverables"
          title="Stills, films, tours, and maps behind one link"
          intro="Aerial clients rarely get only photos. Put everything for the job on the project and choose which sections the client sees."
          tone="cloud"
        >
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
            <FeatureCards
              columns={2}
              items={[
                { icon: Images, title: "Photos in folders", body: "Download full-size (original) or MLS-size (2048px), one file or a ZIP." },
                { icon: Clapperboard, title: "Video files", body: "Upload finished films with resumable uploads, or embed a YouTube link." },
                { icon: Orbit, title: "Kuula 360 tours", body: "Embed aerial panoramas so clients can look around the site." },
                { icon: FileText, title: "Documents", body: "Attach a site plan, shot list, or report you produced elsewhere." },
              ]}
            />
            <div className="mk-reveal rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F172A] to-[#312E81] text-white">
                  <Box className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-semibold text-[#0F172A]">3D model and map embeds</h3>
                  <p className="text-sm text-[#64748B]">Process where you already do. Deliver it alongside everything else.</p>
                </div>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {EMBEDS.map((e) => (
                  <li key={e} className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-sm font-medium text-[#334155]">
                    {e}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-relaxed text-[#475569]">
                Paste the share link and the map or model appears on the client&apos;s project, next to the stills and the video.
              </p>
              <p className="mt-4 border-t border-[#F1F5F9] pt-4 text-sm text-[#475569]">
                Want delivery in more depth? See{" "}
                <Link href="/photo-video-delivery-software" className={linkCls}>
                  ShootPortal&apos;s photo and video delivery software
                </Link>
                .
              </p>
            </div>
          </div>
        </Section>

        <Section
          eyebrow="Video review & revisions"
          title="Feedback pinned to the second, not buried in an email"
          intro="Drone films live or die on pacing. Let clients point to the exact moment."
        >
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <VideoJsonLd video={MEDIA.drone.review} />
              <DemoVideo video={MEDIA.drone.review} frame="dark" className="mk-reveal" ctaHint="Real ShootPortal video review, with music." />
            <div className="mk-reveal">
              <ul className="space-y-5">
                {[
                  { title: "Comments at a timestamp", body: "Clients comment at the exact moment in the film, and can pin a comment to a spot on the frame." },
                  { title: "Threaded replies", body: "Answer a note in place: \"The reveal is slower in v3, take a look.\"" },
                  { title: "Resolve and reopen", body: "Mark notes resolved as you fix them; reopen if the client disagrees." },
                  { title: "Numbered versions", body: "Upload v2 and v3 on the same deliverable, so nobody reviews the wrong cut." },
                ].map((r) => (
                  <li key={r.title} className="flex gap-4">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                      <MessageSquareText className="h-4 w-4" aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-semibold text-[#0F172A]">{r.title}</h3>
                      <p className="mt-0.5 text-sm leading-relaxed text-[#475569]">{r.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-2xl bg-[#F8FAFC] p-4 text-sm leading-relaxed text-[#475569]">
                For stills, maps, and documents, clients approve each deliverable or request changes in writing.
              </p>
            </div>
          </div>
        </Section>

        <Section
          eyebrow="Your client portal"
          title="Look like the professional operation you are"
          intro="Clients get one portal with your logo, your brand color, and a light or dark theme, at yourname.shootportal.app or your own domain."
          tone="cloud"
        >
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
            <figure>
              <ProductPreview view="client-portal" />
              <figcaption className="mt-3 text-center text-xs text-[#64748B]">
                Real ShootPortal screen: a finished project in the client&apos;s portal, with Download All, the gallery and project status (sample client data).
              </figcaption>
            </figure>
            <ul className="space-y-4">
              {[
                { icon: Palette, title: "White-label, every plan", body: "Your logo and colors on every page and email, at no extra cost." },
                { icon: Globe, title: "Your domain", body: "Connect portal.yourcompany.com, and send email from your own domain." },
              ].map((b) => {
                const Icon = b.icon;
                return (
                  <li key={b.title} className="mk-reveal flex gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#4F46E5]" aria-hidden />
                    <div>
                      <h3 className="font-semibold text-[#0F172A]">{b.title}</h3>
                      <p className="mt-0.5 text-sm leading-relaxed text-[#475569]">{b.body}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </Section>

        <Section
          tone="dark"
          eyebrow="Drone workflows"
          title="How commercial aerial jobs run in ShootPortal"
          intro="Same system, different jobs. These are example workflows with fictional clients."
        >
          <LoopVideo video={MEDIA.drone.workflowLoop} frame="dark" className="mk-reveal mx-auto mb-12 max-w-4xl" />
          <div className="mx-auto grid max-w-4xl gap-5 lg:grid-cols-2">
            {PLAYBOOKS.map((pb) => {
              const Icon = pb.icon;
              return (
                <div key={pb.label} className="mk-reveal rounded-3xl border border-white/10 bg-white/[0.04] p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] text-white">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A5B4FC]">{pb.label}</p>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white">{pb.title}</h3>
                  <ol className="mt-4 space-y-3">
                    {pb.steps.map((s, i) => (
                      <li key={s} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-[#C7D2FE]">{i + 1}</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              );
            })}
          </div>
          <p className="mt-8 text-center text-sm text-slate-400">
            ShootPortal delivers inspection imagery; it doesn&apos;t analyze it, measure roofs, or generate reports.
          </p>
        </Section>

        <Section
          id="service-areas"
          eyebrow="Service areas"
          title="You fly a region. Your website should cover it."
          intro="Drone work rarely stops at one city line. ShootPortal gives every town you serve its own page on your website."
          tone="cloud"
        >
          <FeatureSpotlight
            eyebrow="City pages from a ZIP code"
            title="A page for every town in your range"
            body={
              <p>
                Enter your ZIP code and a radius from 10 to 100 miles, or search towns by name, and pick the ones you want. Each gets a page
                with the services you sell, local work from your portfolio, and a Book a Shoot button. A map of your area, with
                interstates and highway numbers, shows clients where you fly.
              </p>
            }
            bullets={[
              "Towns come from U.S. Census data",
              "Search engines are told when pages change",
              <>
                More on{" "}
                <Link href="/local-seo-for-photographers" className={linkCls}>
                  local SEO and service area pages
                </Link>
              </>,
            ]}
            visual={<AppWindow image={MEDIA.growth.siteMap} url="yourbusiness.com/service-areas" />}
            caption={CAPTURE_NOTE}
          />
        </Section>

        <Section eyebrow="Who it's for" title="From one pilot to a small aerial media team">
          <AudienceSplit
            items={[
              {
                label: "Solo Part 107 pilots",
                title: "Run it all from your phone and laptop",
                body: <p>One flat plan covers every feature, and ShootPortal installs on your phone as a web app for checking jobs between flights.</p>,
                points: [
                  "Quote, schedule, deliver, and get paid without five subscriptions",
                  "Deposits on approval help hold your calendar",
                  "A branded portal makes a one-person operation look established",
                ],
              },
              {
                label: "Growing drone media businesses",
                title: "Add pilots and editors without losing the thread",
                body: <p>Give each staff member an account with the permissions they need, and assign them to the projects they fly or edit.</p>,
                points: [
                  "Pipeline view of every job by stage",
                  "Client and site history for repeat commercial work",
                  "Your brand on every portal, whoever flew the job",
                ],
              },
            ]}
          />
          <div className="mt-12 flex flex-col items-center gap-3 text-center">
            <p className="text-sm text-[#64748B]">Run your next aerial job through it, from quote to paid.</p>
            <TrialButton ctaId={cta("mid")} trialDays={ctx.trialDays} label="Try it on your next flight" />
          </div>
        </Section>

        <Section tone="cloud" title="Built by a pilot who flies paid jobs">
          <FounderNote detail="The weather reschedules, travel fees, video revision rounds, and payment-before-download flow all come from running a drone and real estate media business." />
        </Section>

        <Section eyebrow="Pricing" title="Priced like a tool, not a fleet contract">
          <PricingStrip ctx={ctx} ctaId={cta("pricing")} />
        </Section>

        <Section eyebrow="FAQ" title="Drone business management software questions" tone="cloud">
          <SolutionFaq
            items={[
              {
                q: "What is drone business management software?",
                a: (
                  <p>
                    The term covers two kinds of tools. Flight operations software handles flight planning, logs, fleet maintenance, and
                    airspace. Business management software handles clients: quotes, scheduling, payments, and delivery. ShootPortal is
                    the second kind, built for aerial photo and video businesses.
                  </p>
                ),
              },
              {
                q: "Does ShootPortal log flights, track batteries, or request LAANC authorization?",
                a: (
                  <p>
                    No. ShootPortal doesn&apos;t plan flights, keep flight logs, track fleet or battery maintenance, request airspace
                    authorization, or handle Remote ID. Keep a dedicated flight operations app for that and use ShootPortal for the
                    client side.
                  </p>
                ),
              },
              {
                q: "Can I deliver DroneDeploy or Pix4D maps to clients?",
                a: (
                  <p>
                    Yes, as embeds. Process the map or model in DroneDeploy, Pix4D or another supported platform, then add its share
                    link to the project. ShootPortal doesn&apos;t process imagery itself.
                  </p>
                ),
              },
              {
                q: "How do travel fees work?",
                a: (
                  <p>
                    ShootPortal measures the driving distance from your base to the job and applies your tiers or per-mile rate, with an
                    optional cap. Jobs outside your area can be set to need a quote.
                  </p>
                ),
              },
              {
                q: "Is there a free trial?",
                a: (
                  <p>
                    Yes. {ctx.trialDays > 0 ? `${ctx.trialDays} days free, ` : ""}no credit card required. A guided setup walks you
                    through branding, services, and connecting Stripe.
                  </p>
                ),
              },
            ]}
          />
        </Section>

        <Section eyebrow="Keep reading" title="Guides for drone business owners">
          <RelatedReading slugs={PAGE.relatedArticles} />
        </Section>

        <RelatedNext heading="Free tools and templates" tools={["drone-pricing", "quote-builder"]} resources={["drone-photography-quote", "drone-photography-business-plan"]} />

        <AlsoIncluded />

        <Testimonials only={["Precise Vision Solutions"]} title="What a drone business says" />

        <FinalCta
          ctaId={cta("final")}
          ctx={ctx}
          title="You handle the flying. Let ShootPortal handle the clients."
          body="Quote your next aerial job with the travel fee, confirm the date, collect the deposit, and deliver in a portal with your name on it."
        />
      </MarketingShell>
    </BrandProvider>
  );
}

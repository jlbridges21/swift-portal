import type { Metadata } from "next";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { Building2, CalendarCheck, CalendarClock, Check, CloudRain, CreditCard, HardHat, Lock, MapPin, MessageSquareText, Route, Wallet } from "lucide-react";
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
  HowItConnects,
  PageClose,
  Section,
  SolutionHero,
} from "@/components/solutions/solution-sections";
import { FloatingChip } from "@/components/solutions/solution-visuals";
import { ShowcaseImage } from "@/components/solutions/solution-media";
import { MEDIA } from "@/lib/solution-media";
import { SampleEstimate } from "@/components/blog/business-diagrams";
import { ProductPreview } from "@/components/blog/product-preview";

const PAGE = getSolutionPage("drone-software");
const cta = (p: CtaPlacement) => solutionCtaId(PAGE.key, p);

export const revalidate = 300;
export const metadata: Metadata = solutionMetadata(PAGE);

const linkCls = "font-medium text-[#4F46E5] underline underline-offset-2";

/** Three client-side headaches of drone work, each paired with what changes. */
const PAINS: { icon: LucideIcon; pain: string; detail: string; fix: string }[] = [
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
    fix: "Propose a new time on the same project; the client confirms it or suggests another.",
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
      "The site's property history shows how many visits and what they earned",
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

/** Illustration of a weather reschedule on one project (fictional client). */
function RescheduleCard() {
  return (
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
  );
}

/** Deposit on approval, previews after the flight, downloads after the balance. */
function PaymentSteps() {
  const steps = [
    { icon: Check, step: "On approval", title: "Deposit on the estimate", tone: "border-[#E2E8F0] bg-white" },
    { icon: Lock, step: "After the flight", title: "Previews, not downloads", tone: "border-amber-200 bg-amber-50/40" },
    { icon: CreditCard, step: "Final payment", title: "Paid, then delivered", tone: "border-emerald-200 bg-emerald-50/40" },
  ];
  return (
    <ol className="space-y-3" aria-hidden>
      {steps.map((s, i) => {
        const Icon = s.icon;
        return (
          <li key={s.title} className={`flex items-center justify-between gap-4 rounded-2xl border p-5 ${s.tone}`}>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#64748B]">
                {i + 1}. {s.step}
              </p>
              <p className="mt-1 font-semibold text-[#0F172A]">{s.title}</p>
            </div>
            <Icon className="h-5 w-5 shrink-0 text-[#4F46E5]" />
          </li>
        );
      })}
    </ol>
  );
}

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
              You invested in the aircraft and the Part 107. ShootPortal runs the client side of drone work, from the quote with the travel fee
              to the paid download, in one portal branded to your business.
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

        <Section
          tone="dark"
          eyebrow="Where drone jobs get messy"
          title="Flying is the easy part"
          intro="Most “drone management” software is about the aircraft. ShootPortal is about the customer: keep your flight app and processing software, and run quotes, calendars, and invoices here."
        >
          <ul className="grid gap-4 md:grid-cols-3">
            {PAINS.map((p) => {
              const Icon = p.icon;
              return (
                <li key={p.pain} className="mk-reveal flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#C7D2FE]">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 font-semibold text-white">{p.pain}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{p.detail}</p>
                  <p className="mt-auto flex gap-2 border-t border-white/10 pt-4 text-sm leading-relaxed text-slate-200">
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

        <Section eyebrow="What's included" title="The business behind the footage">
          <div className="space-y-20 lg:space-y-28">
            <FeatureSpotlight
              eyebrow="Estimates & travel fees"
              title="The drive is on the estimate before you forget it"
              body={
                <p>
                  Publish your aerial packages once, then build each estimate from them. When a request comes in, ShootPortal can build a
                  preliminary estimate from the service the client picked and add a travel fee from the real driving distance between your
                  business address and the job: mileage tiers, or free miles plus a per-mile rate with a cap.
                </p>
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
                    { label: "Travel fee", detail: "38 driving miles", amount: 45 },
                  ]}
                />
              }
              caption="Example estimate with illustrative prices and a driving-distance travel fee."
            />
            <FeatureSpotlight
              reverse
              eyebrow="Weather reschedules"
              title="When the wind picks up, the reschedule takes one message"
              body={
                <p>
                  Let clients book real open times, or offer up to three times that suit the forecast and the light, each checked against your
                  calendar and drive time. If the forecast changes after the shoot is confirmed, propose a new time on the same project, so the
                  history stays with the job.
                </p>
              }
              bullets={["Shoots are written to your Google or Outlook calendar", "Assign a second pilot or editor to the job"]}
              visual={<RescheduleCard />}
              caption="Illustration of a weather reschedule on one project (fictional client)."
            />
            <FeatureSpotlight
              eyebrow="Payments"
              title="Deposit on approval. Balance to download."
              body={
                <p>
                  Take a deposit when the client approves the estimate. Upload the finals, and with &quot;Unlock downloads after delivery&quot; on,
                  the client can view everything but can&apos;t download until the project is delivered. Paying the balance by card through
                  Stripe Checkout, straight to your own Stripe account, moves it to Delivered automatically.
                </p>
              }
              bullets={["Receipts go out automatically", "Mark a check as paid by hand", "Stripe's standard processing fees apply"]}
              visual={<PaymentSteps />}
            />
            <FeatureSpotlight
              reverse
              eyebrow="Deliverables"
              title="Stills, films, tours, and maps behind one link"
              body={
                <p>
                  Photos in folders, finished films with resumable uploads, Kuula 360 tours, and documents sit on the project. Process maps and
                  models where you already do, paste the share link, and they appear next to the stills and the video. Clients leave
                  time-stamped notes on films and approve everything else item by item.
                </p>
              }
              bullets={[
                <>Embeds from {EMBEDS.join(", ")}</>,
                "Full-size (original) or MLS-size (2048px), one file or a ZIP",
                <>
                  More on{" "}
                  <Link href="/video-review-approval-software" className={linkCls}>
                    video review
                  </Link>
                </>,
              ]}
              visual={<ProductPreview view="client-portal" />}
              caption="Real ShootPortal screen: a finished project in the client's portal, with Download All, the gallery and project status (sample client data)."
            />
          </div>
          <p className="mx-auto mt-16 max-w-2xl text-center text-sm leading-relaxed text-[#64748B]">
            ShootPortal doesn&apos;t plan flights, keep flight logs, track batteries, handle LAANC or Remote ID, or process imagery.{" "}
            <Link href="/features#not-included" className={linkCls}>
              See what&apos;s not included
            </Link>
            .
          </p>
        </Section>

        <Section
          tone="dark"
          eyebrow="Drone workflows"
          title="How commercial aerial jobs run in ShootPortal"
          intro="Same system, different jobs. These are example workflows with fictional clients."
        >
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

        <HowItConnects
          body="Each flight is one project: the request, estimate, reschedule, payment, and delivery all happen on it, so nothing is typed in twice."
          links={[
            { href: "/photography-booking-software", label: "Booking and scheduling" },
            { href: "/photography-invoicing-software", label: "Deposits and payments" },
            { href: "/photo-video-delivery-software", label: "Photo and video delivery" },
          ]}
        />

        <PageClose
          ctx={ctx}
          ctaPrefix={`seo:${PAGE.key}`}
          testimonials={["Brenden B.", "Precise Vision Solutions"]}
          faqTitle="Drone business management software questions"
          faq={[
            {
              q: "What is drone business management software?",
              a: (
                <p>
                  The term covers two kinds of tools. Flight operations software handles flight planning, logs, fleet maintenance, and airspace.
                  Business management software handles clients: quotes, scheduling, payments, and delivery. ShootPortal is the second kind, built
                  for aerial photo and video businesses.
                </p>
              ),
            },
            {
              q: "Does ShootPortal log flights, track batteries, or request LAANC authorization?",
              a: (
                <p>
                  No. ShootPortal doesn&apos;t plan flights, keep flight logs, track fleet or battery maintenance, request airspace authorization,
                  or handle Remote ID. Keep a dedicated flight operations app for that and use ShootPortal for the client side.
                </p>
              ),
            },
            {
              q: "Can I deliver DroneDeploy or Pix4D maps to clients?",
              a: (
                <p>
                  Yes, as embeds. Process the map or model in DroneDeploy, Pix4D or another supported platform, then add its share link to the
                  project. ShootPortal doesn&apos;t process imagery itself.
                </p>
              ),
            },
            {
              q: "How do travel fees work?",
              a: (
                <p>
                  ShootPortal measures the driving distance from your business address to the job and applies your tiers or per-mile rate, with an optional
                  cap. Jobs outside your area can be set to need a quote.
                </p>
              ),
            },
            {
              q: "What happens when weather cancels a flight?",
              a: (
                <p>
                  Propose a new time on the same project. The client confirms it or suggests another, and the confirmed time is written
                  to your Google or Outlook calendar. Before a shoot is confirmed, you can offer up to three times checked against your
                  calendar and drive time.
                </p>
              ),
            },
          ]}
          keepReading={{
            articles: ["drone-photography-pricing-guide", "how-to-start-drone-photography-business"],
            tools: ["drone-pricing"],
            resources: ["drone-photography-quote"],
          }}
          finalTitle="You handle the flying. Let ShootPortal handle the clients."
          finalBody="Quote your next aerial job with the travel fee, confirm the date, collect the deposit, and deliver in a portal with your name on it."
        />
      </MarketingShell>
    </BrandProvider>
  );
}

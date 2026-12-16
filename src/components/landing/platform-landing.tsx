import Link from "next/link";
import {
  formatAnnualSavingsLabel,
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
import { PriceLockInNote } from "@/components/marketing/price-lock-in-note";
import { MarketingFaq } from "@/components/marketing/marketing-faq";
import { FOUNDER_LINE } from "@/lib/blog/authors";
import type { SolutionImageAsset } from "@/lib/solution-media";
import { ConsolidationPills } from "@/components/marketing/home/consolidation-pills";
import { LoopVideo } from "@/components/solutions/solution-media";
import { DemoShowcase, TrialFacts } from "@/components/solutions/solution-sections";
import { DEMO_LINKS, MEDIA } from "@/lib/solution-media";
import { AppWindow, CAPTURE_NOTE, DeviceDuo, LiveExampleLink, PhoneFrame, WinRunEarn } from "@/components/marketing/growth/growth-parts";
import { jsonLdString } from "@/lib/blog/structured-data";
import { graph, webPageNode, websiteNode, softwareNode } from "@/lib/marketing-jsonld";
import { SITE, siteDefinitionWithPrice } from "@/lib/site-metadata";
import { Testimonials } from "@/components/marketing/testimonials";
import { ArrowRight, Check } from "lucide-react";
import { listPricesAt, priceFigures } from "@/lib/pricing-schedule";
import { loadPriceSchedule } from "@/lib/pricing-schedule-store";

/** The seven buying questions shown on the homepage; the rest live on /pricing and /features. */
const HOME_FAQ = [
  "Who is ShootPortal for?",
  "What does ShootPortal replace?",
  "How much does ShootPortal cost?",
  "Do my clients need an account?",
  "Will my website rank on Google?",
  "Can I move my existing website and domain?",
  "Can I switch from Aryeo, HoneyBook or Pixieset?",
] as const;

type Outcome = {
  key: string;
  eyebrow: string;
  title: string;
  body: string;
  bullets: string[];
  links: { href: string; label: string }[];
  live?: { href: string; label: string };
  image?: SolutionImageAsset;
  url?: string;
  caption: string;
};

/** Lead with money, not features: three outcomes a photographer can put a number on. */
const OUTCOMES: Outcome[] = [
  {
    key: "booked",
    eyebrow: "GET BOOKED",
    title: "Get found, and let clients book themselves.",
    body: "Your website and a page for every town you serve go live during setup. Clients request a shoot, see an instant estimate, and pick a real open time.",
    bullets: ["A business website in six designs, on your own domain", "Open times that respect your hours, calendar, and drive time", "Every booking becomes a project, with nothing to retype"],
    links: [
      { href: "/real-estate-photography-website", label: "Website" },
      { href: "/local-seo-for-photographers", label: "City pages" },
      { href: "/photography-booking-software", label: "Instant Booking" },
    ],
    live: { href: DEMO_LINKS.website, label: "See a live website" },
    image: MEDIA.growth.bookingTimes,
    url: "yourbusiness.com/request/schedule",
    caption: "The client picks an open time right after requesting, with the instant estimate above. Real screens, sample data.",
  },
  {
    key: "paid",
    eyebrow: "GET PAID FIRST",
    title: "Get paid before they download.",
    body: "Take a deposit when the client approves the proposal. Downloads can stay locked until the balance is paid, and the money goes straight to your own Stripe account.",
    bullets: ["Card, wallet, or bank payments in a checkout with your brand", "Receipts and payment emails go out on their own", "ShootPortal takes 0% of your client payments"],
    links: [
      { href: "/photography-invoicing-software", label: "Payments" },
      { href: "/photography-client-portal", label: "Client portal" },
      { href: "/photo-video-delivery-software", label: "Delivery" },
    ],
    caption: "The client taps Pay Now, gets a receipt, and their downloads unlock.",
  },
  {
    key: "earn",
    eyebrow: "EARN MORE PER LISTING",
    title: "Sell one property website and the month is paid for.",
    body: "Every delivered listing comes with a property website and a social media kit, built from your photos. Offer them to the agent as add-ons, or include them to win the account.",
    bullets: ["Six designs, with the agent's branding or unbranded for the MLS", "You set the price (the defaults are $49 and $29)", "The agent pays you directly; ShootPortal takes no cut"],
    links: [{ href: "/property-websites", label: "Property websites" }],
    live: { href: DEMO_LINKS.propertyWebsite, label: "Open a live property website" },
    image: MEDIA.growth.clientOffer,
    url: "portal.yourbusiness.com",
    caption: "The agent's offer on a delivered listing. Real screens, sample data.",
  },
];


function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#4F46E5]">
      {children}
    </p>
  );
}

export async function PlatformLanding({
  trialDays,
  plans,
}: {
  trialDays: number;
  plans: PlanRow[];
}) {
  const studioPlan =
    plans.find((p) => p.key === "studio") ?? plans.find((p) => p.key !== "founding") ?? plans[0];
  const monthlyPriceLabel = studioPlan
    ? formatPlanPrice(studioPlan.price_monthly_cents)
    : priceFigures(listPricesAt(new Date(), await loadPriceSchedule())).monthly;
  const annualPriceLabel = studioPlan?.price_annual_cents
    ? formatPlanPrice(studioPlan.price_annual_cents)
    : monthlyPriceLabel;
  const annualSavingsLabel = studioPlan
    ? formatAnnualSavingsLabel(studioPlan.price_monthly_cents, studioPlan.price_annual_cents)
    : null;
  const trialDaysLabel = formatTrialDaysLabel(trialDays);

  const finalTrialNote =
    trialDays > 0
      ? `${monthlyPriceLabel} a month after your ${trialDays}-day trial. Cancel anytime.`
      : `${monthlyPriceLabel} a month. Cancel anytime.`;

  return (
    <MarketingShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            graph(
              websiteNode(),
              softwareNode(studioPlan ? monthlyPriceLabel : null, trialDays, studioPlan?.price_annual_cents != null ? annualPriceLabel : null),
              webPageNode("/", SITE.title, siteDefinitionWithPrice(monthlyPriceLabel))
            )
          ),
        }}
      />
      {/* 1. Hero: what it is, who it's for, three outcomes, the client's side of the product */}
      <section className="relative overflow-hidden border-b border-[#E2E8F0]">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(79,70,229,0.14), transparent 55%), linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 72%, #F1F5F9 100%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-6 pt-14 sm:px-6 sm:pt-16 lg:px-8 lg:pb-10 lg:pt-16">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mx-auto max-w-[17ch] text-balance text-[2.125rem] font-bold leading-[1.12] tracking-tight text-[#0F172A] sm:max-w-none sm:text-5xl sm:leading-[1.08] lg:text-[3.25rem] lg:leading-[1.05]">
              The business app for real estate and drone photographers.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg sm:leading-relaxed">
              Clients find you, book and pay online, and download from your branded portal. You get your evenings back. One plan,{" "}
              {monthlyPriceLabel} a month.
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
          </div>

          {/* Phones: one large phone screen right under the buttons. Larger screens: the client's portal and booking. */}
          <figure className="mx-auto mt-10 max-w-[260px] sm:hidden">
            <PhoneFrame image={MEDIA.growth.bookingEstimatePhone} />
            <figcaption className="mt-3 text-center text-xs text-[#64748B]">What your client sees: an instant estimate, then an open time to book.</figcaption>
          </figure>
          <figure className="relative mx-auto mt-10 hidden max-w-5xl sm:block lg:mt-12">
            <div
              className="pointer-events-none absolute -inset-x-10 -bottom-10 top-10 rounded-[3rem] bg-gradient-to-b from-[#4F46E5]/25 via-[#7C3AED]/15 to-transparent blur-3xl"
              aria-hidden
            />
            <DeviceDuo desktop={MEDIA.portal.desktop} phone={MEDIA.growth.bookingTimesPhone} url="portal.yourbusiness.com" priority className="relative" />
            <figcaption className="mt-3 text-center text-xs text-[#64748B]">
              What your client sees: a delivered listing, paid and ready to download, and booking a time on their phone. {CAPTURE_NOTE}
            </figcaption>
          </figure>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-sm">
            <span className="w-full text-center text-[#64748B] sm:w-auto sm:pr-1">See a live example:</span>
            {[
              { href: DEMO_LINKS.website, label: "Business website" },
              { href: DEMO_LINKS.cityPage, label: "City page" },
              { href: DEMO_LINKS.propertyWebsite, label: "Property website" },
            ].map((l) => (
              <LiveExampleLink
                key={l.label}
                href={l.href}
                className="min-h-11 rounded-full border border-[#C7D2FE] bg-white px-4 hover:border-[#4F46E5] hover:bg-[#EEF2FF] hover:no-underline"
              >
                {l.label}
              </LiveExampleLink>
            ))}
          </div>
        </div>
        <div className="pointer-events-none h-10 bg-gradient-to-b from-transparent to-white" aria-hidden />
      </section>

      {/* 2. What it replaces */}
      <section className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.16em] text-[#64748B]">ONE SUBSCRIPTION INSTEAD OF</p>
          <h2 className="mt-3 text-center text-2xl font-semibold tracking-tight text-[#0F172A] sm:text-3xl">
            The tools most media businesses pay for separately
          </h2>
          <ConsolidationPills />
          <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed text-[#475569]">
            All of them connected to the same job, for {monthlyPriceLabel} a month.{" "}
            <Link href="/pricing#what-it-replaces" className="font-semibold text-[#4F46E5] underline-offset-4 hover:underline">
              Add up what you pay today
            </Link>
          </p>
          <WinRunEarn className="mt-10" />
        </div>
      </section>

      {/* 3. Three outcomes, each with one real screen */}
      <section id="outcomes" className="scroll-mt-20 border-b border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="mx-auto max-w-6xl space-y-20 px-4 py-16 sm:px-6 lg:space-y-28 lg:px-8 lg:py-24">
          {OUTCOMES.map((o, i) => (
            <div key={o.key} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
              <div className={i % 2 === 1 ? "lg:order-2" : undefined}>
                <SectionEyebrow>{o.eyebrow}</SectionEyebrow>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">{o.title}</h2>
                <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">{o.body}</p>
                <ul className="mt-5 space-y-2">
                  {o.bullets.map((b) => (
                    <li key={b} className="flex gap-2.5 text-[0.98rem] text-[#1E293B]">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#4F46E5]" aria-hidden />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                  {o.links.map((l) => (
                    <Link key={l.href} href={l.href} className="inline-flex items-center gap-1 font-semibold text-[#4F46E5] hover:text-[#4338CA]">
                      {l.label} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                  ))}
                  {o.live ? <LiveExampleLink href={o.live.href}>{o.live.label}</LiveExampleLink> : null}
                </div>
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : undefined}>
                {o.key === "paid" ? <LoopVideo video={MEDIA.shared.checkout} frame="dark" /> : <AppWindow image={o.image!} url={o.url} />}
                <p className="mt-3 text-center text-xs text-[#64748B]">{o.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. The 90-second tour */}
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

      {/* 5. Proof: customers and the founder */}
      <Testimonials />
      <section className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 px-4 pb-14 text-center sm:flex-row sm:text-left">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0F172A] to-[#312E81] text-sm font-bold text-white" aria-hidden>
            JB
          </span>
          <p className="text-base leading-relaxed text-[#334155]">
            {FOUNDER_LINE}{" "}
            <Link href="/about" className="font-semibold text-[#4F46E5] hover:underline">
              Read the story
            </Link>
          </p>
        </div>
      </section>

      {/* 6. Price */}
      <section id="pricing" className="scroll-mt-20 border-b border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <SectionEyebrow>SIMPLE PRICING</SectionEyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">Everything above for {monthlyPriceLabel} a month.</h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              No tiers and no per-project fees. Client payments go straight to your own Stripe account, and ShootPortal takes no cut.
            </p>
          </div>
          <div className="mt-10">
            <MarketingHomePricing plan={studioPlan ?? null} trialDays={trialDays} ctaId="home:pricing" notice={<PriceLockInNote />} />
          </div>
        </div>
      </section>

      {/* 7. The buying questions, then the final call to action */}
      <section className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <h2 className="text-center text-3xl font-semibold tracking-tight text-[#0F172A]">Straight answers.</h2>
          <div className="mt-10">
            <MarketingFaq
              only={HOME_FAQ}
              trialDaysLabel={trialDaysLabel}
              monthlyPriceLabel={monthlyPriceLabel}
              annualPriceLabel={annualPriceLabel}
              annualSavingsLabel={annualSavingsLabel}
            />
          </div>
          <p className="mt-8 text-center text-sm text-[#64748B]">
            More questions?{" "}
            <Link href="/pricing" className="font-semibold text-[#4F46E5] hover:underline">
              Pricing FAQ
            </Link>{" "}
            ·{" "}
            <Link href="/features" className="font-semibold text-[#4F46E5] hover:underline">
              Every feature
            </Link>{" "}
            ·{" "}
            <Link href="/contact" className="font-semibold text-[#4F46E5] hover:underline">
              Talk to us
            </Link>
          </p>
        </div>
      </section>

      <MarketingCtaBand
        title="Get your website live and your next shoot booked."
        body="Start free. Your website, booking link, and client portal are ready in about 10 minutes, and your next job runs from request to paid in one place."
        trialLabel={finalTrialNote}
        secondaryHref="/how-it-works"
        secondaryLabel="See how it works"
      />
    </MarketingShell>
  );
}

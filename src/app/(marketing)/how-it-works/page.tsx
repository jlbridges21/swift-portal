import type { Metadata } from "next";
import Link from "next/link";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { InteractiveWorkflow } from "@/components/marketing/how-it-works/interactive-workflow";
import { BeforeAfterConverge } from "@/components/marketing/how-it-works/before-after";
import { InteractiveTour, LoopVideo, ShowcaseImage } from "@/components/solutions/solution-media";
import { REAL_CAPTURE_NOTE, Section, SolutionFaq, TrialFacts, VideoJsonLd } from "@/components/solutions/solution-sections";
import { DEMO_LINKS, MEDIA } from "@/lib/solution-media";
import { AppWindow, CAPTURE_NOTE, DeviceDuo, FlowSteps, LiveExampleLink } from "@/components/marketing/growth/growth-parts";
import { jsonLdString } from "@/lib/blog/structured-data";
import { graph, webPageNode } from "@/lib/marketing-jsonld";
import { Check } from "lucide-react";
import { OutcomeCards } from "@/components/marketing/how-it-works/outcome-cards";
import { platformPortalBrand } from "@/lib/public-host-chrome";
import { requirePlatformMarketingHost } from "@/lib/marketing-host";
import { marketingPageMetadata } from "@/lib/marketing";
import {
  assertActivePlanKey,
  listPublicPlans,
  resolvePlanTrialDays,
  FALLBACK_TRIAL_DAYS,
} from "@/lib/entitlements";
import { formatPlanPrice } from "@/lib/plan-catalog";
import { Button } from "@/components/ui/button";
import { listPricesAt, priceFigures } from "@/lib/pricing-schedule";
import { loadPriceSchedule } from "@/lib/pricing-schedule-store";

export const revalidate = 300;

export const metadata: Metadata = marketingPageMetadata({
    fileOgImage: true,
  title: "How It Works: Booking to Paid Delivery",
  description:
    "Clients find your site and book an open time. You shoot and upload, and they approve, pay and download from one branded link. See every step, start to finish.",
  path: "/how-it-works",
});

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#4F46E5]">
      {children}
    </p>
  );
}

export default async function HowItWorksPage() {
  await requirePlatformMarketingHost();

  let trialDays = FALLBACK_TRIAL_DAYS;
  let studioPlan: Awaited<ReturnType<typeof listPublicPlans>>[number] | null = null;
  try {
    const studio = await assertActivePlanKey("studio");
    trialDays = resolvePlanTrialDays(studio, "how_it_works");
    studioPlan = studio;
  } catch {
    try {
      const plans = await listPublicPlans();
      studioPlan =
        plans.find((p) => p.key === "studio") ??
        plans.find((p) => p.key !== "founding") ??
        plans[0] ??
        null;
    } catch {
      /* fallback */
    }
  }

  // Fallbacks (plans could not load) follow the price schedule, read per render.
  const scheduled = priceFigures(listPricesAt(new Date(), await loadPriceSchedule()));
  const monthlyPriceLabel =
    studioPlan?.price_monthly_cents != null
      ? formatPlanPrice(studioPlan.price_monthly_cents)
      : scheduled.monthly;
  const annualPriceLabel =
    studioPlan?.price_annual_cents != null
      ? formatPlanPrice(studioPlan.price_annual_cents)
      : scheduled.annualPerMonth;

  const trialNote =
    trialDays > 0
      ? `${trialDays} days free. No credit card required.`
      : "Create your studio. Subscribe when you are ready.";

  const pricingNote =
    studioPlan?.price_annual_cents != null
      ? `Then ${monthlyPriceLabel} per month, or ${annualPriceLabel} per month billed annually.`
      : `Then ${monthlyPriceLabel} per month.`;

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdString(
              graph(
                webPageNode("/how-it-works", "How ShootPortal works", "Clients find your website, book an open time, approve and pay; you shoot, edit and deliver; the finished job feeds your portfolio and a property website.", [{ name: "How it works", path: "/how-it-works" }])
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
          <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-14 sm:px-6 sm:pt-16 lg:px-8 lg:pb-14 lg:pt-20">
            <div className="mx-auto max-w-3xl text-center">
              <SectionEyebrow>HOW IT WORKS</SectionEyebrow>
              <h1 className="mt-4 text-[2rem] font-bold leading-[1.12] tracking-tight text-[#0F172A] sm:text-5xl sm:leading-[1.08] lg:text-[3.25rem] lg:leading-[1.05]">
                From the first Google search to paid and delivered.
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
                Clients find your website, book a time, and approve the estimate. You shoot, deliver,
                and get paid, and the finished work goes back on your website. Every step stays on one
                project, with no jumping between texts, calendars, file links, and payment apps.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link href="/signup" className="inline-flex" data-sp-cta="hiw:hero">
                  <Button className="min-h-12 bg-[#4F46E5] px-7 text-base font-semibold text-white shadow-md shadow-indigo-500/25 hover:bg-[#4338CA] focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2">
                    {trialDays > 0 ? `Start your ${trialDays}-day free trial` : "Start free"}
                  </Button>
                </Link>
                <a href="#workflow" className="inline-flex">
                  <Button
                    variant="outline"
                    className="min-h-12 border-[#E2E8F0] bg-white/80 px-6 text-base font-medium text-[#0F172A] hover:bg-white focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
                  >
                    See the workflow
                  </Button>
                </a>
              </div>
              <TrialFacts trialDays={trialDays} className="mt-5 justify-center" />
            </div>

            <div className="relative mx-auto mt-12 max-w-5xl lg:mt-14">
              <div
                className="pointer-events-none absolute -inset-x-10 -bottom-10 top-10 rounded-[3rem] bg-gradient-to-b from-[#4F46E5]/25 via-[#7C3AED]/15 to-transparent blur-3xl"
                aria-hidden
              />
              <VideoJsonLd video={MEDIA.growth.overview} />
              <InteractiveTour video={MEDIA.growth.overview} className="relative" tone="light" />
              <p className="relative mt-3 text-center text-xs text-[#64748B]">
                The whole job in 90 seconds, from your website to booking, delivery, and a property website. Real ShootPortal screens, with
                music and no narration. Tap a chapter to jump.
              </p>
            </div>
          </div>
        </section>

        {/* Stage zero: how the client finds you */}
        <section id="get-found" className="scroll-mt-24 border-b border-[#E2E8F0] bg-[#F8FAFC]">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="mx-auto max-w-2xl text-center">
              <SectionEyebrow>BEFORE THE REQUEST</SectionEyebrow>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">It starts with being found.</h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                An agent searches for a photographer in their town, lands on your website or one of your city pages, and books.
                ShootPortal builds all of it, and the booking becomes the project.
              </p>
            </div>
            <FlowSteps
              className="mt-10"
              steps={[
                { title: "Searched on Google", body: "“Real estate photographer in Orange Beach.” Your city page is built for that search." },
                { title: "Lands on your site", body: "Your website and city pages show your services, local work, and testimonials." },
                { title: "Books a time", body: "An instant estimate, then an open time that fits your route and calendar." },
                { title: "Project created", body: "The client, address, services, and shoot time are on one project, ready to run." },
              ]}
            />
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <AppWindow image={MEDIA.growth.siteCity} url="yourbusiness.com/service-areas/orange-beach-al" tone="dark" />
              <AppWindow image={MEDIA.growth.bookingTimes} url="yourbusiness.com/request/schedule" />
            </div>
            <p className="mt-4 text-center text-xs text-[#64748B]">
              {CAPTURE_NOTE} <LiveExampleLink href={DEMO_LINKS.cityPage} className="ml-1 text-xs">Open the live city page</LiveExampleLink>
            </p>
          </div>
        </section>

        {/* Interactive workflow */}
        <section id="workflow" className="scroll-mt-24 border-b border-[#E2E8F0] bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="mx-auto max-w-2xl text-center">
              <SectionEyebrow>ONE PROJECT. ONE WORKFLOW.</SectionEyebrow>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
                See exactly what happens next.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                Every step of the job stays connected, so you always know where a project stands and
                what needs your attention.
              </p>
            </div>
            <div className="mt-10 lg:mt-12">
              <InteractiveWorkflow />
            </div>
          </div>
        </section>

        {/* After delivery */}
        <section id="after-delivery" className="scroll-mt-24 border-b border-[#E2E8F0] bg-[#F8FAFC]">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="mx-auto max-w-2xl text-center">
              <SectionEyebrow>AFTER DELIVERY</SectionEyebrow>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">Delivered work brings in the next job.</h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                The job isn&apos;t over at the download. The delivered project feeds your portfolio and city pages, and the listing gets a
                property website you can sell to the agent.
              </p>
            </div>
            <FlowSteps
              className="mt-10"
              steps={[
                { title: "Delivered", body: "The client pays and downloads. Files unlock automatically if you want them to." },
                { title: "Suggested for your portfolio", body: "The project waits under Portfolio → Suggested. You add it with the photos you choose." },
                { title: "On your website", body: "It shows in your portfolio and on the matching city page. Addresses and clients stay private." },
                { title: "Offer a property website", body: "The agent sees the listing site and social kit, built from your photos, and unlocks them." },
              ]}
            />
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <AppWindow image={MEDIA.growth.portfolioSuggested} url="yourbusiness.shootportal.app/admin/sites" />
              <DeviceDuo desktop={MEDIA.growth.property.showcase} phone={MEDIA.growth.propertyPhone.showcase} url="listings.yourbusiness.com/27-harbor-light-lane" />
            </div>
            <p className="mt-4 text-center text-sm text-[#475569]">
              <Link href="/property-websites" className="font-semibold text-[#4F46E5] hover:underline">How property websites work</Link>
              {" · "}
              <Link href="/real-estate-photography-website" className="font-semibold text-[#4F46E5] hover:underline">How the website builder works</Link>
            </p>
          </div>
        </section>

        {/* Pain to solution */}
        <section className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="mx-auto max-w-2xl text-center">
              <SectionEyebrow>LESS ADMIN. MORE SHOOTING.</SectionEyebrow>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
                Stop running every job through five different apps.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                A lot of media businesses start with texts, calendar apps, Dropbox, Stripe,
                spreadsheets, and whatever else gets the job done. It works until the volume picks
                up.
              </p>
            </div>
            <div className="mt-10 lg:mt-12">
              <BeforeAfterConverge />
            </div>
          </div>
        </section>

        {/* Admin side */}
        <section className="border-b border-[#E2E8F0] bg-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-8 lg:py-20">
            <div>
              <SectionEyebrow>YOUR STUDIO</SectionEyebrow>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
                Everything you need to run the job.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Projects, scheduling, messages, media, invoices, and client details stay connected
                to the same project. When you need something, open the job instead of searching
                through five different apps.
              </p>
            </div>
            <figure>
              <ShowcaseImage image={MEDIA.realEstate.heroDashboard} frame="none" sizes="(min-width: 1024px) 560px, 100vw" />
              <figcaption className="mt-2 text-center text-xs text-[#64748B]">Your Command Center on desktop and phone. {REAL_CAPTURE_NOTE}</figcaption>
            </figure>
          </div>
        </section>

        {/* Client side */}
        <section className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-8 lg:py-20">
            <figure className="order-2 lg:order-1">
              <LoopVideo video={MEDIA.portal.film} frame="dark" />
              <figcaption className="mt-2 text-center text-xs text-[#64748B]">What your client sees: projects, progress, proposals, payments, and media.</figcaption>
            </figure>
            <div className="order-1 lg:order-2">
              <SectionEyebrow>CLIENT PORTAL</SectionEyebrow>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
                A better experience for your clients too.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Your client gets one clean place to approve the project, confirm the shoot, review
                media, pay, and download the final files. No account juggling. No mystery folders.
                No hunting through old emails.
              </p>
              <p className="mt-4 text-sm font-medium text-[#0F172A]">
                You look more professional without adding more work.
              </p>
            </div>
          </div>
        </section>

        {/* What runs on its own */}
        <section className="border-b border-[#E2E8F0] bg-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12 lg:px-8 lg:py-20">
            <div>
              <SectionEyebrow>WHAT RUNS ON ITS OWN</SectionEyebrow>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
                The hand-offs happen while you&apos;re shooting.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                When a client acts, ShootPortal takes the next step. You keep the decisions; the busywork moves on its own.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "A request creates the project, the client record, and a confirmation email",
                  "A preliminary estimate can go out the moment the request arrives",
                  "Approving a proposal can create the payment link",
                  "Payment sends a receipt and can open the downloads",
                ].map((t) => (
                  <li key={t} className="flex gap-3 text-[0.98rem] text-[#1E293B]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50">
                      <Check className="h-3 w-3 text-emerald-600" strokeWidth={3} aria-hidden />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <Link href="/real-estate-photography-workflow-software" className="mt-6 inline-flex text-sm font-semibold text-[#4F46E5] hover:underline">
                See exactly what&apos;s automatic and what stays with you
              </Link>
            </div>
            <figure>
              <ShowcaseImage image={MEDIA.workflow.hero} frame="dark" sizes="(min-width: 1024px) 620px, 100vw" />
              <figcaption className="mt-2 text-center text-xs text-[#64748B]">Automatic client emails and optional payment automations. {REAL_CAPTURE_NOTE}</figcaption>
            </figure>
          </div>
        </section>

        {/* Outcomes */}
        <section className="border-b border-[#E2E8F0] bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="mx-auto max-w-2xl text-center">
              <SectionEyebrow>WHAT CHANGES</SectionEyebrow>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
                Before ShootPortal, and after.
              </h2>
            </div>
            <div className="mt-10">
              <OutcomeCards />
            </div>
          </div>
        </section>

        <Section eyebrow="FAQ" title="Questions about the process" tone="cloud">
          <SolutionFaq
            items={[
              {
                q: "What happens when a client books?",
                a: (
                  <p>
                    ShootPortal creates the project with the client, address, services, and shoot time, and emails the client a confirmation.
                    With Instant Booking, the time is held for 10 minutes while they finish, so no one else can take it. The shoot goes on your
                    calendar, and on your Google or Outlook calendar if you connect one.
                  </p>
                ),
              },
              {
                q: "Do clients need an account?",
                a: (
                  <p>
                    No. Clients send a request without a password or login. Emails take them straight to their project, and payment links work
                    without signing in. They can turn on a portal login later if they want one.
                  </p>
                ),
              },
              {
                q: "What if the client wants a different time?",
                a: (
                  <p>
                    When booking is optional, the client can send the request without picking a time. You can then offer up to 3 times that
                    ShootPortal has checked against your calendar and drive time, and the client picks one. You can also give each client a
                    personal booking link.
                  </p>
                ),
              },
              {
                q: "When do downloads unlock?",
                a: (
                  <p>
                    You decide. Files can be ready to download right away, or locked until the project is delivered. When a payment clears the
                    full balance, the project can move to Delivered on its own, the downloads unlock, and the client gets a receipt.
                  </p>
                ),
              },
              {
                q: "How do I deliver video for review?",
                a: (
                  <p>
                    Upload the video to the project. The client leaves time-stamped comments, optionally pinned to a spot on the frame, you reply and resolve them,
                    then upload the next numbered version. The client approves each deliverable when it&apos;s right.{" "}
                    <Link href="/video-review-approval-software">How video review works</Link>.
                  </p>
                ),
              },
            ]}
          />
        </Section>

        {/* Final CTA */}
        <section className="relative overflow-hidden bg-[#0F172A]">
          <div
            className="pointer-events-none absolute inset-0 opacity-80"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at 70% 20%, rgba(79,70,229,0.35), transparent 55%)",
            }}
          />
          <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#A5B4FC]">
                READY TO TRY IT?
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Put your next shoot in ShootPortal.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Start with one real project and see how much easier it is when the client,
                schedule, messages, media, invoice, and payment all stay together.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link href="/signup" className="inline-flex" data-sp-cta="hiw:final">
                  <Button className="min-h-12 bg-[#4F46E5] px-7 text-base font-semibold text-white hover:bg-[#4338CA]">
                    Start your free trial
                  </Button>
                </Link>
                <Link href="/pricing" className="inline-flex">
                  <Button
                    variant="outline"
                    className="min-h-12 border-white/20 bg-transparent px-6 text-base font-medium text-white hover:bg-white/10"
                  >
                    View pricing
                  </Button>
                </Link>
              </div>
              {trialDays > 0 ? (
                <p className="mt-4 text-sm text-slate-300">{trialNote}</p>
              ) : null}
              <p className="mt-2 text-sm text-slate-400">{pricingNote}</p>
            </div>
          </div>
        </section>
      </MarketingShell>
    </BrandProvider>
  );
}

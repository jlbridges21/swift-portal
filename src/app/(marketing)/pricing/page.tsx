import type { Metadata } from "next";
import Link from "next/link";
import {
  BadgeCheck,
  Ban,
  Check,
  CornerDownRight,
  CreditCard,
  FileSpreadsheet,
  Globe,
  GraduationCap,
  HardDrive,
  Infinity as InfinityIcon,
  Percent,
} from "lucide-react";
import { BrandProvider } from "@/components/brand/brand-provider";
import { ReviewCard, Testimonials } from "@/components/marketing/testimonials";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { MarketingHomePricing } from "@/components/marketing/marketing-home-pricing";
import { PriceLockInNote } from "@/components/marketing/price-lock-in-note";
import { listPricesAt } from "@/lib/pricing-schedule";
import { loadPriceSchedule } from "@/lib/pricing-schedule-store";
import { platformPortalBrand } from "@/lib/public-host-chrome";
import { requirePlatformMarketingHost } from "@/lib/marketing-host";
import { marketingPageMetadata } from "@/lib/marketing";
import { assertActivePlanKey, listPublicPlans, resolvePlanTrialDays, FALLBACK_TRIAL_DAYS } from "@/lib/entitlements";
import { formatAnnualSavingsLongLabel, formatPlanPrice, type PlanRow } from "@/lib/plan-catalog";
import { introOfferTerms } from "@/lib/intro-offer";
import { formatUsd } from "@/lib/trial-conversion";
import {
  FeatureCards,
  FinalCta,
  GradientText,
  Section,
  SolutionFaq,
  StepTimeline,
  TrialButton,
  TrialFacts,
} from "@/components/solutions/solution-sections";
import { ShowcaseImage } from "@/components/solutions/solution-media";
import { DEMO_LINKS, MEDIA } from "@/lib/solution-media";
import { AppWindow, CAPTURE_NOTE, LiveExampleLink } from "@/components/marketing/growth/growth-parts";
import { AddOnEarnings, SavingsCalculator } from "@/components/marketing/growth/savings-calculator";
import { jsonLdString } from "@/lib/blog/structured-data";
import { graph, webPageNode, softwareNode } from "@/lib/marketing-jsonld";

/** Revalidate so /platform plan edits show up without a redeploy. */
export const revalidate = 60;

const PRICING_DESCRIPTION =
  "One ShootPortal plan with every feature: website, city pages, Instant Booking, client portal, delivery, payments and property websites. Free trial.";

/** Title uses the live monthly price, so it can never disagree with the plan card. */
export async function generateMetadata(): Promise<Metadata> {
  let price: string | null = null;
  let trialDays = FALLBACK_TRIAL_DAYS;
  try {
    const plans = await listPublicPlans();
    const studio = plans.find((p) => p.key === "studio") ?? plans.find((p) => p.key !== "founding") ?? plans[0] ?? null;
    price = studio?.price_monthly_cents != null ? formatPlanPrice(studio.price_monthly_cents) : null;
    if (studio) trialDays = resolvePlanTrialDays(studio, "pricing_page");
  } catch {
    /* fall back to a title without a price */
  }
  return marketingPageMetadata({
    fileOgImage: true,
    title: price ? `Pricing: ${price}/mo, Every Feature, ${trialDays}-Day Free Trial` : `Pricing: One Plan, Every Feature, ${trialDays}-Day Free Trial`,
    description: price
      ? `ShootPortal is ${price} a month for every feature: website, Instant Booking, client portal, delivery and payments. Try it free for ${trialDays} days, no card.`
      : PRICING_DESCRIPTION,
    path: "/pricing",
  });
}

/** Public plan limits. Admin seat caps are dormant on the public catalog, so they are not advertised. */
function planLimits(plan: PlanRow | null) {
  const limits = (plan?.limits ?? {}) as Record<string, unknown>;
  const storage = typeof limits.storage_gb === "number" ? limits.storage_gb : null;
  const projects = limits.projects_per_month;
  return {
    storage: storage ? `${storage} GB of media storage` : null,
    projects: projects === null ? "Unlimited projects and clients" : typeof projects === "number" ? `${projects} projects a month` : null,
  };
}

/** Each item links to its entry on /features (or the page that covers it in depth). */
const INCLUDED: { group: string; items: { label: string; href: string }[] }[] = [
  {
    group: "Get booked",
    items: [
      { label: "Business website in six designs, on your own domain", href: "/features#website" },
      { label: "Service area pages and map for every city you serve", href: "/features#service-areas" },
      { label: "Sitemaps, structured data, and automatic search-engine notification", href: "/features#technical-seo" },
      { label: "SEO & Visibility dashboard with Google Search Console", href: "/features#seo-dashboard" },
      { label: "Portfolio from your delivered projects", href: "/features#portfolio" },
      { label: "Instant Booking with drive time and calendar busy times", href: "/features#instant-booking" },
      { label: "Instant estimates with travel fees by driving distance", href: "/features#request-form" },
    ],
  },
  {
    group: "Run the job",
    items: [
      { label: "Official proposals with versions, a valid-until date, and PDF", href: "/features#proposals" },
      { label: "Google and Outlook calendars, reminders, team availability", href: "/features#calendar" },
      { label: "Project pipeline, client records, and messaging", href: "/features#pipeline" },
      { label: "Photo editor that opens RAW files and merges HDR brackets", href: "/features#photo-editor" },
      { label: "Time-stamped video review with versions", href: "/features#video-review" },
    ],
  },
  {
    group: "Get paid",
    items: [
      { label: "Deposits, invoices, and payments to your own Stripe", href: "/features#payments" },
      { label: "Downloads that stay locked until delivery, if you choose", href: "/features#delivery" },
      { label: "Property website for every listing, in six designs", href: "/features#property-websites" },
      { label: "Social Media Kit: posts, Stories, carousel, print flyer", href: "/features#social-kit" },
      { label: "Sell them as add-ons and keep 100%", href: "/features#add-ons" },
    ],
  },
  {
    group: "Grow",
    items: [
      { label: "Your logo, colors, domains, and email sender", href: "/features#branding" },
      { label: "Branded delivery with Print, MLS, and ZIP downloads", href: "/features#delivery" },
      { label: "Staff permissions and team pay statements", href: "/team-scheduling-and-pay" },
      { label: "Revenue, pipeline, and import of past payments", href: "/features#analytics" },
      { label: "Installable app for your phone, plus the ShootPortal Academy", href: "/features#app" },
    ],
  },
];

/** "How we compare": categories only, never competitor names or prices. */
const COMPARE_ROWS: { category: string; typical: string; href: string }[] = [
  { category: "Website builder", typical: "A website builder subscription", href: "/features#website" },
  { category: "Booking and scheduling", typical: "A scheduling app", href: "/features#instant-booking" },
  { category: "CRM and proposals", typical: "A CRM or client management tool", href: "/features#crm" },
  { category: "Invoicing and payment links", typical: "An invoicing or payments app", href: "/features#payments" },
  { category: "Gallery and file delivery", typical: "A gallery or file delivery service", href: "/features#delivery" },
  { category: "Video review", typical: "A separate video review tool", href: "/features#video-review" },
  { category: "Property websites", typical: "A single-property website service", href: "/features#property-websites" },
  { category: "Team pay", typical: "Spreadsheets or a payroll add-on", href: "/features#team-pay" },
];

export default async function PricingPage() {
  await requirePlatformMarketingHost();

  const plans = await listPublicPlans();
  const studioPlan = plans.find((p) => p.key === "studio") ?? plans.find((p) => p.key !== "founding") ?? plans[0] ?? null;

  let trialDays = FALLBACK_TRIAL_DAYS;
  try {
    const studio = await assertActivePlanKey("studio");
    trialDays = resolvePlanTrialDays(studio, "pricing_page");
  } catch {
    /* fallback */
  }

  const monthly = studioPlan?.price_monthly_cents != null ? formatPlanPrice(studioPlan.price_monthly_cents) : null;
  const annual = studioPlan?.price_annual_cents != null ? formatPlanPrice(studioPlan.price_annual_cents) : null;
  // One price anchor: the monthly price. Annual savings are shown on the plan card.
  const startingAt = monthly ?? annual;
  const savings = studioPlan ? formatAnnualSavingsLongLabel(studioPlan.price_monthly_cents, studioPlan.price_annual_cents) : null;
  const limits = planLimits(studioPlan);
  // Calculators: the live plan price, else the price schedule (read per render, never cached at import).
  const planMonthly = (studioPlan?.price_monthly_cents ?? listPricesAt(new Date(), await loadPriceSchedule()).monthlyCents) / 100;

  const ctx = { trialDays, studioMonthly: monthly, studioAnnual: annual };

  // Subscribe & Save is offered inside the trial; the pricing FAQ explains it, from the same terms checkout applies.
  const introMonthly = introOfferTerms("monthly");
  const introAnnual = introOfferTerms("annual");
  const introParts = [
    introMonthly && studioPlan?.price_monthly_cents != null
      ? `${formatUsd(introMonthly.amountOffCents)} off each of your first ${introMonthly.discountedInvoices} monthly bills`
      : null,
    introAnnual && studioPlan?.price_annual_cents != null ? `${formatUsd(introAnnual.amountOffCents)} off your first annual bill` : null,
  ].filter(Boolean);
  const annualSavingsWords = savings ? savings.replace(/^Save /, "").replace(/ per year with annual billing$/, "") : null;
  const introNote = introParts.length
    ? `Yes. Subscribe before your free trial ends and you get ${introParts.join(", or ")}.${
        introAnnual && annualSavingsWords ? ` On annual, that comes on top of the ${annualSavingsWords} a year that annual billing saves.` : ""
      } If a partner referred you, their referral discount applies instead; the two don't stack.`
    : null;

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdString(
              graph(
                webPageNode("/pricing", "ShootPortal pricing", "One ShootPortal plan with every feature, monthly or annual.", [{ name: "Pricing", path: "/pricing" }]),
                softwareNode(monthly, trialDays, annual)
              )
            ),
          }}
        />
        {/* Hero: copy + live plan card above the fold */}
        <section className="relative overflow-hidden border-b border-[#E2E8F0]">
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(ellipse 80% 55% at 50% -10%, rgba(79,70,229,0.15), transparent 60%), linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 85%)" }}
            aria-hidden
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:px-8 lg:pb-20 lg:pt-20">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#4F46E5]">Pricing</p>
              <h1 className="mt-4 text-[2.15rem] font-bold leading-[1.08] tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.25rem]">
                One plan. Every feature.{" "}
                {startingAt ? <GradientText>{startingAt} a month.</GradientText> : <GradientText>No add-ons.</GradientText>}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-[#475569]">
                Your website and city pages, online booking, estimates, client portal, video review, delivery, payments, and property
                websites to sell, in one subscription instead of a stack of separate tools.
              </p>
              <div className="mt-6 lg:hidden">
                <TrialButton ctaId="pricing:hero" trialDays={trialDays} />
              </div>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {[
                  { icon: BadgeCheck, text: trialDays > 0 ? `${trialDays}-day free trial` : "Start free" },
                  { icon: CreditCard, text: "No credit card to start" },
                  { icon: Percent, text: "0% of your client payments" },
                  { icon: Ban, text: "No per-project or per-delivery fees" },
                  ...(limits.projects ? [{ icon: InfinityIcon, text: limits.projects }] : []),
                  ...(limits.storage ? [{ icon: HardDrive, text: limits.storage }] : []),
                ].map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-center gap-2.5 text-[0.98rem] text-[#1E293B]">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#4F46E5]">
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                    {text}
                  </li>
                ))}
              </ul>
              <ReviewCard excerpt="pricing" className="mt-8 max-w-md" />
            </div>
            <div>
              <MarketingHomePricing
                plan={studioPlan}
                trialDays={trialDays}
                ctaId="pricing:card"
                headingLevel="h2"
                notice={<PriceLockInNote />}
              />
              <p className="mx-auto mt-4 max-w-lg text-center text-xs leading-relaxed text-[#64748B]">
                Client card payments go to your own Stripe account at Stripe&apos;s standard rates.
              </p>
            </div>
          </div>
        </section>

        {/* Everything included */}
        <Section
          eyebrow="Everything included"
          title="No tiers. No feature hunting."
          intro="Every ShootPortal account gets the whole platform. Here's what the one plan covers."
        >
          <div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {INCLUDED.map((g) => (
                <div key={g.group} className="mk-reveal">
                  <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[#4F46E5]">{g.group}</h3>
                  <ul className="mt-3 space-y-2">
                    {g.items.map((it) => (
                      <li key={it.label} className="flex gap-2.5 text-sm leading-relaxed text-[#1E293B]">
                        <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" aria-hidden />
                        <Link href={it.href} className="underline decoration-[#C7D2FE] underline-offset-[3px] transition-colors hover:text-[#4F46E5] hover:decoration-[#4F46E5]">
                          {it.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Earn more: the Marketing Kit pays for the plan */}
        <section className="relative overflow-hidden border-b border-white/10 bg-[#0B1124]">
          <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 50% at 80% 0%, rgba(99,102,241,0.3), transparent 60%)" }} aria-hidden />
          <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#A5B4FC]">Earn more</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">The plan that pays for itself on one listing</h2>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  Every listing you shoot can get a property website and a social media kit, built from your photos. Offer them to the agent as
                  paid add-ons (the defaults are $49 and $29, and you set the price), or include them to win the account. One property website
                  sale covers a month of ShootPortal.
                </p>
                <LiveExampleLink href={DEMO_LINKS.propertyWebsite} className="mt-5 text-[#A5B4FC]">Open a live property website</LiveExampleLink>
              </div>
              <AppWindow image={MEDIA.growth.kitPricing} url="yourbusiness.shootportal.app/admin/settings" tone="dark" />
            </div>
            <AddOnEarnings planMonthly={planMonthly} className="mx-auto mt-12 max-w-3xl" />
            <p className="mt-4 text-center text-xs text-slate-400">Example numbers; your prices and results will vary. {CAPTURE_NOTE}</p>
          </div>
        </section>

        {/* What it replaces */}
        <Section
          id="what-it-replaces"
          eyebrow="Compare the alternative"
          title="What ShootPortal can replace"
          intro="Most media businesses pay for a website builder, a booking tool, a CRM, invoicing, galleries, and a property website tool, then stitch them together by hand. Add up what you pay today."
          tone="cloud"
        >
          <SavingsCalculator planMonthly={planMonthly} className="mx-auto max-w-3xl" />
          <div className="mx-auto mt-12 max-w-4xl">
            <h3 className="text-center text-xl font-semibold tracking-tight text-[#0F172A]">How ShootPortal compares to a typical tool stack</h3>
            {/* Phones: one card per row instead of a table that scrolls sideways. */}
            <ul className="mt-5 space-y-3 sm:hidden">
              {COMPARE_ROWS.map((r) => (
                <li key={r.category} className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
                  <Link href={r.href} className="font-semibold text-[#0F172A] hover:text-[#4F46E5] hover:underline">
                    {r.category}
                  </Link>
                  <p className="mt-1 text-sm text-[#475569]">Typical tool stack: {r.typical}</p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-[#1E293B]">
                    <Check className="h-4 w-4 text-emerald-600" strokeWidth={3} aria-hidden />
                    Included in ShootPortal
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-5 hidden overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white sm:block">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="bg-[#F8FAFC] text-xs font-semibold uppercase tracking-[0.08em] text-[#64748B]">
                  <tr>
                    <th scope="col" className="px-4 py-3">What you need</th>
                    <th scope="col" className="px-4 py-3">Typical tool stack</th>
                    <th scope="col" className="px-4 py-3 text-[#4F46E5]">ShootPortal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {COMPARE_ROWS.map((r) => (
                    <tr key={r.category}>
                      <th scope="row" className="px-4 py-3 font-semibold text-[#0F172A]">
                        <Link href={r.href} className="hover:text-[#4F46E5] hover:underline">{r.category}</Link>
                      </th>
                      <td className="px-4 py-3 text-[#475569]">{r.typical}</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1.5 font-medium text-[#1E293B]">
                          <Check className="h-4 w-4 text-emerald-600" strokeWidth={3} aria-hidden />
                          Included
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-center text-xs leading-relaxed text-[#64748B]">
              Keep your accounting software, and your favorite editor if you like.{" "}
              <Link href="/features#not-included" className="font-medium text-[#4F46E5] hover:underline">See what ShootPortal doesn&apos;t do</Link>.
            </p>
          </div>
        </Section>

        {/* Switching */}
        <Section
          id="switching"
          eyebrow="Switching?"
          title="Bring your business with you"
          intro="Moving from another set of tools doesn't mean starting over."
        >
          <FeatureCards
            columns={4}
            items={[
              {
                icon: FileSpreadsheet,
                title: "Import past payments",
                body: "Upload a Stripe payments export or any spreadsheet with dates and amounts (for example from Square, PayPal or QuickBooks). Past revenue shows in your Command Center charts.",
              },
              {
                icon: Globe,
                title: "Keep your domain",
                body: "Connect the domain you already own to your ShootPortal website. Your portal and property websites can use your domain too.",
              },
              {
                icon: CornerDownRight,
                title: "Redirect old pages",
                body: "Point up to 30 old page addresses to their new pages, so existing links and bookmarks still work.",
              },
              {
                icon: GraduationCap,
                title: "Learn it with the Academy",
                body: "Short video lessons inside the app walk you through setup, your domain, Stripe, projects, delivery, and your team.",
              },
            ]}
          />
        </Section>

        {/* First week */}
        <Section eyebrow="How the trial works" title={trialDays > 0 ? `Your ${trialDays} days, step by step` : "Getting started, step by step"}>
          <StepTimeline
            steps={[
              { tag: "No card", title: "Create your studio", body: "Sign up with Google, or with your business name, email and a password. No card." },
              { tag: "Guided", title: "Add your brand and services", body: "Upload your logo, set colors, and start from service templates with your prices. Your website is built from them and goes live." },
              { tag: "5 minutes", title: "Add the cities you serve", body: "Enter your ZIP code and a radius. Each city gets its own page, and search engines are notified." },
              { tag: "Optional", title: "Connect Stripe", body: "Link your own Stripe account so clients can pay deposits and balances by card." },
              { tag: "Real job", title: "Send your request link", body: "Run one real client job from request to paid and delivered before you decide." },
            ]}
          />
          <TrialFacts trialDays={trialDays} className="mt-8 justify-center" />
        </Section>

        <Testimonials title="What photographers say about ShootPortal" />

        <Section eyebrow="FAQ" title="Pricing questions" tone="cloud">
          <SolutionFaq
            items={[
              {
                q: "Is there really just one plan?",
                a: <p>Yes. Every account gets the full feature set. You choose monthly or annual billing{savings ? `; ${savings.charAt(0).toLowerCase()}${savings.slice(1)}` : ""}.</p>,
              },
              ...(introNote ? [{ q: "Is there a discount for subscribing early?", a: <p>{introNote}</p> }] : []),
              {
                q: "Do I need a credit card for the trial?",
                a: (
                  <p>
                    No. {trialDays > 0 ? `You get ${trialDays} days free. ` : ""}When the trial ends, subscribe to keep running your business in ShootPortal.
                    Nothing is charged automatically, because we never asked for a card.
                  </p>
                ),
              },
              {
                q: "Does ShootPortal take a percentage of my client payments?",
                a: <p>No. Client payments go directly to your own Stripe account, and ShootPortal takes 0%. Stripe&apos;s standard processing fees apply.</p>,
              },
              {
                q: "Are there per-project, per-client, or per-delivery fees?",
                a: <p>No. The subscription is flat{limits.projects ? `, with ${limits.projects.toLowerCase()}` : ""}{limits.storage ? ` and ${limits.storage}` : ""}.</p>,
              },
              {
                q: "Can I add my team?",
                a: <p>Yes. Invite staff with the permissions their role needs, assign them to projects, give each photographer their own availability, and track their pay.</p>,
              },
              {
                q: "Is the website included, or extra?",
                a: <p>Included. Your business website, service area pages, portfolio, and SEO tools are part of the one plan, and so is connecting your own domain.</p>,
              },
              {
                q: "If I sell property websites, does ShootPortal take a cut?",
                a: <p>No. You set the price, the agent pays through your Stripe account, and ShootPortal takes 0%. Stripe&apos;s standard processing fees apply.</p>,
              },
              {
                q: "Can I cancel? Is there a contract?",
                a: <p>There&apos;s no contract. Pay monthly or yearly, cancel anytime from billing, and your plan runs to the end of the period you&apos;ve paid for.</p>,
              },
              {
                q: "What payment fees will my clients or I pay?",
                a: (
                  <p>
                    Only Stripe&apos;s standard processing fees, paid from your own Stripe account. ShootPortal adds nothing. If you want, you can pass a
                    card fee of up to 3% on to the client (never on ACH), and clients can pay by ACH bank transfer if your Stripe account supports it.
                  </p>
                ),
              },
              {
                q: "I already use other tools. How hard is it to switch?",
                a: (
                  <p>
                    Connect the domain you already own, redirect up to 30 old page addresses to your new pages, and import past payments from a
                    Stripe or spreadsheet CSV so your revenue history comes with you. The Academy videos walk you through setup.
                  </p>
                ),
              },
            ]}
          />
          <p className="mt-8 text-center text-sm text-[#64748B]">
            Want to see the workflow first?{" "}
            <Link href="/how-it-works" className="font-semibold text-[#4F46E5] hover:underline">
              See how it works
            </Link>
          </p>
        </Section>

        <FinalCta
          ctaId="pricing:final"
          ctx={ctx}
          secondary={{ href: "/how-it-works", label: "See how it works" }}
          title="Run your next job in ShootPortal"
          body="One plan with everything. Start free, put a real client job through it, and subscribe when you're convinced."
        />
      </MarketingShell>
    </BrandProvider>
  );
}

import type { Metadata } from "next";
import {
  CalendarRange,
  CircleDollarSign,
  Clock,
  HardDrive,
  MessageSquare,
  MousePointerClick,
  PieChart,
  Users,
  Zap,
} from "lucide-react";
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
import { ShowcaseImage } from "@/components/solutions/solution-media";
import { AppWindow, CAPTURE_NOTE } from "@/components/marketing/growth/growth-parts";
import { MEDIA } from "@/lib/solution-media";

const PAGE = getSolutionPage("analytics");
const cta = (p: CtaPlacement) => solutionCtaId(PAGE.key, p);
const APP_URL = "yourbusiness.shootportal.app/admin";

export const revalidate = 300;
export const metadata: Metadata = solutionMetadata(PAGE);

export default async function PhotographyBusinessAnalyticsPage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(solutionJsonLd(PAGE, ctx)) }} />

        <SolutionHero
          eyebrow="Business analytics"
          title={
            <>
              Know where your business stands, <GradientText>every morning</GradientText>
            </>
          }
          subtitle={
            <>
              The Command Center is the first screen you see in ShootPortal. Revenue against the prior period, every job waiting on you,
              what you sell most, and how the weeks are trending. It&apos;s built from the work you already do in the app, so there&apos;s
              nothing to enter.
            </>
          }
          ctaId={cta("hero")}
          ctx={ctx}
          visual={
            <figure>
              <AppWindow image={MEDIA.analytics.commandCenter} url={APP_URL} priority />
              <figcaption className="mt-3 text-center text-xs text-[#64748B]">
                The Command Center for the last 90 days. The numbers are sample data. {CAPTURE_NOTE}
              </figcaption>
            </figure>
          }
        />

        <DemoShowcase
          title="Business analytics in 24 seconds"
          intro="Real ShootPortal screens from a demo business, with music."
          video={MEDIA.analytics.video}
          points={["Revenue against the prior period", "The pipeline that needs you today", "Projects by service, by day, week or month"]}
          ctaId={cta("demo")}
          trialDays={ctx.trialDays}
        />

        <Section
          eyebrow="What you see"
          title="Photography business analytics that come from the work itself"
          intro="Bookings, invoices, payments, and deliveries all happen in ShootPortal. The dashboard reads them, so the numbers stay current without a spreadsheet."
        >
          <div className="space-y-20 lg:space-y-28">
            <FeatureSpotlight
              eyebrow="Revenue"
              title="Revenue, compared with the period before"
              body={
                <>
                  <p>
                    Pick a range and see revenue, new projects, and clients for it. Each one shows its change against the prior period of the
                    same length, so the last 30 days are compared with the 30 days before them.
                  </p>
                  <p>
                    Count revenue as payments received or as invoices issued. Payments received counts each deposit and balance on the day it
                    was paid. Invoices issued counts each payment request on the day it was sent, leaving out drafts and cancelled or expired
                    requests.
                  </p>
                </>
              }
              bullets={[
                "Ranges for the last 7, 30, or 90 days, the last 12 months, or your own dates",
                "Card fees a client pays on top are not counted as your revenue",
                "Bank payments count once they settle",
              ]}
              visual={<ShowcaseImage image={MEDIA.analytics.revenueChart} frame="none" className="mx-auto max-w-md overflow-hidden rounded-2xl shadow-[0_30px_70px_-45px_rgba(15,23,42,0.5)]" />}
              caption={`Sample data. ${CAPTURE_NOTE}`}
            />
            <FeatureSpotlight
              reverse
              eyebrow="Pipeline"
              title="The pipeline that shows what needs attention"
              body={
                <p>
                  Six counts sit under the totals: new requests, quotes, upcoming shoots, editing, in review, and awaiting payment. Each one is a
                  link. Click Awaiting Payment and you land on the projects that still owe you money.
                </p>
              }
              bullets={[
                "Upcoming shoots listed with their dates",
                "Recent messages from clients",
                "An activity feed of uploads, approvals, payments, and more",
              ]}
              visual={<ShowcaseImage image={MEDIA.analytics.pipeline} frame="none" className="mx-auto max-w-3xl overflow-hidden rounded-2xl shadow-[0_30px_70px_-45px_rgba(15,23,42,0.5)]" />}
              caption={`Sample data. ${CAPTURE_NOTE}`}
            />
            <FeatureSpotlight
              eyebrow="Services"
              title="Projects by service, to see what sells"
              body={
                <p>
                  A donut chart splits the projects in your range by the services on them: photos, drone, video, floor plans, or whatever you
                  offer. Your top services get their own slice and the rest are grouped as Other. Click a slice to see the projects behind it.
                </p>
              }
              visual={<ShowcaseImage image={MEDIA.analytics.byService} frame="none" className="mx-auto max-w-lg overflow-hidden rounded-2xl shadow-[0_30px_70px_-45px_rgba(15,23,42,0.5)]" />}
              caption={`Sample data. ${CAPTURE_NOTE}`}
            />
            <FeatureSpotlight
              reverse
              eyebrow="Trends"
              title="Trends by day, week, or month"
              body={
                <p>
                  The revenue chart groups your range by day, week, or month. Show revenue, new projects, or both on the same chart. Click any
                  bar to open the projects created, paid, or invoiced in that period, in a table whose columns you can show, hide, and reorder.
                </p>
              }
              bullets={["Daily, Weekly, and Monthly views", "Revenue and New Projects toggles", "Days follow your business time zone"]}
              visual={<AppWindow image={MEDIA.analytics.commandCenter} url={APP_URL} />}
              caption={`Sample data. ${CAPTURE_NOTE}`}
            />
          </div>
        </Section>

        <Section
          eyebrow="Switching over"
          title="Bring your past payments with you"
          intro="Your revenue history doesn't have to start the day you join. Import what you were paid before, and the charts show it from the start."
          tone="cloud"
        >
          <StepTimeline
            steps={[
              {
                tag: "Export",
                title: "Download a CSV",
                body: "Use a Stripe payments export, or any spreadsheet with a date column and an amount column, from Square, PayPal, QuickBooks, or your own records.",
              },
              {
                tag: "Check",
                title: "Confirm the columns",
                body: "Stripe files are read automatically. For other files, ShootPortal guesses the date and amount columns and you can change the guess.",
              },
              {
                tag: "Import",
                title: "Review the totals",
                body: "See the gross, refunds, net, and date range before you import. Failed and test-mode Stripe charges are skipped.",
              },
              {
                tag: "Done",
                title: "Revenue goes back further",
                body: "Imported payments count toward Payments received on the day they were paid.",
              },
            ]}
          />
          <ul className="mx-auto mt-10 grid max-w-4xl gap-3 text-sm text-[#475569] sm:grid-cols-3">
            <li className="rounded-2xl border border-[#E2E8F0] bg-white p-5">Upload the same file again and nothing is counted twice.</li>
            <li className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
              Payments you already took through ShootPortal are skipped, so they aren&apos;t counted twice either.
            </li>
            <li className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
              Imports stay separate from projects and invoices, and you can remove one anytime.
            </li>
          </ul>
        </Section>

        <Section eyebrow="Details" title="Built into the Command Center">
          <FeatureCards
            columns={4}
            items={[
              { icon: CircleDollarSign, title: "Two ways to count revenue", body: "Payments received or invoices issued. Switch with one tap." },
              { icon: CalendarRange, title: "Any date range", body: "Presets for 7, 30, and 90 days and 12 months, or pick From and To dates." },
              { icon: Users, title: "Clients", body: "Your total client count, plus how many are new in the range." },
              { icon: HardDrive, title: "Media storage", body: "How much of your plan's storage you've used, with a bar that turns amber near the limit." },
              { icon: MousePointerClick, title: "Click to see the jobs", body: "Chart bars, service slices, and pipeline counts all open the projects behind them." },
              { icon: PieChart, title: "Projects by service", body: "See which services show up on the most projects in the range." },
              { icon: MessageSquare, title: "Recent messages", body: "The latest client conversations, with unread ones marked." },
              { icon: Zap, title: "Quick actions", body: "New project, upload media, new client, and send a message from the same screen." },
            ]}
          />
        </Section>

        <Section
          eyebrow="Metrics worth watching"
          title="Three real estate photography KPIs you can read from the dashboard"
          intro="No benchmarks here, because every market and price list is different. These are ways to read your own numbers over time."
          tone="cloud"
        >
          <FeatureCards
            columns={3}
            items={[
              {
                icon: CircleDollarSign,
                title: "Average job value",
                body: "Divide revenue by projects for the same range for a rough average. Compare it month to month to see whether add-ons and price changes are moving it.",
              },
              {
                icon: PieChart,
                title: "Share of work by service",
                body: "Projects by service shows how often each service is booked. If drone or video shows up on more jobs, that's a signal for what to promote.",
              },
              {
                icon: Clock,
                title: "Time from request to paid",
                body: "Watch the pipeline. A growing Awaiting Payment count, or work piling up in In Review, shows where jobs are slowing down before you get paid.",
              },
            ]}
          />
        </Section>

        <Section title="Where it fits">
          <ScopeCard
            does={[
              "Revenue, projects, and clients against the prior period",
              "Pipeline counts from new requests to awaiting payment",
              "Revenue and new-project trends by day, week, or month",
              "Your past payments imported from a CSV",
            ]}
            doesNot={[
              "Accounting or bookkeeping (keep QuickBooks or Xero for taxes and the books)",
              "Expense or profit tracking; it shows revenue, not costs",
              "A custom report builder or a CSV export of the dashboard",
            ]}
          />
          <div className="mt-10 flex justify-center">
            <TrialButton ctaId={cta("mid")} trialDays={ctx.trialDays} label="See your own Command Center" />
          </div>
        </Section>

        <Section eyebrow="Pricing" title="Business analytics are included in the one plan" tone="cloud">
          <PricingStrip ctx={ctx} ctaId={cta("pricing")} />
        </Section>

        <Section eyebrow="FAQ" title="Business analytics questions">
          <SolutionFaq
            items={[
              {
                q: "Where do the numbers come from?",
                a: (
                  <p>
                    From the projects, payment requests, and payments in your ShootPortal account. Nothing is typed in by hand, except past
                    payments you choose to import from a CSV.
                  </p>
                ),
              },
              {
                q: "What is the difference between payments received and invoices issued?",
                a: (
                  <p>
                    Payments received counts money on the day it was paid, deposits and balances included. Invoices issued counts payment
                    requests on the day they were sent, without drafts or cancelled and expired requests. Use the first for cash in and the
                    second for work billed.
                  </p>
                ),
              },
              {
                q: "Can I see revenue from before I used ShootPortal?",
                a: (
                  <p>
                    Yes. Import a Stripe payments export or a spreadsheet CSV from Square, PayPal, QuickBooks, or your own records. Imported
                    payments count toward Payments received on the day they were paid.
                  </p>
                ),
              },
              {
                q: "Does it replace QuickBooks or Xero?",
                a: (
                  <p>
                    No. It is an operational dashboard for running the business day to day. It does not track expenses, profit, or taxes, so keep
                    your accounting software for the books.
                  </p>
                ),
              },
              {
                q: "Can I export the dashboard or build custom reports?",
                a: (
                  <p>
                    Not today. The dashboard has set charts and counts, and you can click into the projects behind each one, but there is no report
                    builder or dashboard export.
                  </p>
                ),
              },
              {
                q: "How far back can I look?",
                a: (
                  <p>
                    Choose the last 7, 30, or 90 days, the last 12 months, or custom From and To dates. Each range is compared with the prior
                    period of the same length.
                  </p>
                ),
              },
            ]}
          />
        </Section>

        <Section eyebrow="Keep reading" title="Guides on pricing and getting paid" tone="cloud">
          <RelatedReading slugs={PAGE.relatedArticles} />
        </Section>

        <Section eyebrow="More of ShootPortal" title="Where the numbers come from">
          <RelatedSolutions keys={["invoicing", "crm", "business-management"]} />
        </Section>

        <FinalCta
          ctaId={cta("final")}
          ctx={ctx}
          title="See your business on one screen"
          body="Start free, import your past payments, and open the Command Center to see where things stand."
        />
      </MarketingShell>
    </BrandProvider>
  );
}

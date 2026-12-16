import type { Metadata } from "next";
import Link from "next/link";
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
  Section,
  SolutionHero,
} from "@/components/solutions/solution-sections";
import { ShowcaseImage } from "@/components/solutions/solution-media";
import { AppWindow, CAPTURE_NOTE } from "@/components/marketing/growth/growth-parts";
import { MEDIA } from "@/lib/solution-media";

const PAGE = getSolutionPage("analytics");
const cta = (p: CtaPlacement) => solutionCtaId(PAGE.key, p);
const APP_URL = "yourbusiness.shootportal.app/admin";
const A = "font-medium text-[#4F46E5] underline underline-offset-2";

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
          eyebrow="Photography business analytics"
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
                The Command Center for the last 90 days. {CAPTURE_NOTE}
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
                "Group by day, week, or month, and click any bar to open the projects behind it",
                "Card fees a client pays on top are not counted as your revenue",
              ]}
              visual={<ShowcaseImage image={MEDIA.analytics.revenueChart} frame="none" className="mx-auto max-w-md overflow-hidden rounded-2xl shadow-[0_30px_70px_-45px_rgba(15,23,42,0.5)]" />}
              caption={CAPTURE_NOTE}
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
              caption={CAPTURE_NOTE}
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
              caption={CAPTURE_NOTE}
            />
            <FeatureSpotlight
              reverse
              eyebrow="Past payments"
              title="Bring your past payments with you"
              body={
                <p>
                  Your revenue history doesn&apos;t have to start the day you join. Upload a Stripe payments export, or any spreadsheet with a
                  date column and an amount column, from Square, PayPal, QuickBooks, or your own records. Review the gross, refunds, net, and
                  date range before you import, and imported payments count toward Payments received on the day they were paid.
                </p>
              }
              visual={
                <ul className="mx-auto grid max-w-md gap-3 text-sm text-[#475569]">
                  <li className="rounded-2xl border border-[#E2E8F0] bg-white p-5">Upload the same file again and nothing is counted twice.</li>
                  <li className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                    Payments you already took through ShootPortal are skipped, so they aren&apos;t counted twice either.
                  </li>
                  <li className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                    Imports stay separate from projects and invoices, and you can remove one anytime.
                  </li>
                </ul>
              }
            />
          </div>
          <p className="mx-auto mt-16 max-w-3xl text-center text-sm leading-relaxed text-[#64748B]">
            It shows revenue, not costs: there&apos;s no expense or profit tracking, report builder, or dashboard export, and refunds you issue in
            Stripe aren&apos;t subtracted from revenue. See{" "}
            <Link href="/features#not-included" className={A}>
              what&apos;s not included
            </Link>
            .
          </p>
        </Section>

        <HowItConnects
          body="Payments taken on a project count as revenue, new requests and shoots fill the pipeline, and every count and chart opens the projects behind it."
          links={[
            { href: "/photography-invoicing-software", label: "Payments" },
            { href: "/real-estate-photography-crm", label: "Client CRM" },
            { href: "/features", label: "All features" },
          ]}
        />

        <PageClose
          ctx={ctx}
          ctaPrefix={`seo:${PAGE.key}`}
          faqTitle="Business analytics questions"
          faq={[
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
          ]}
          keepReading={{ articles: PAGE.relatedArticles.slice(0, 2), solutions: ["invoicing", "business-management"] }}
          finalTitle="See your business on one screen"
          finalBody="Start free, import your past payments, and open the Command Center to see where things stand."
        />
      </MarketingShell>
    </BrandProvider>
  );
}

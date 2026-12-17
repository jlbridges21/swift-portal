import type { Metadata } from "next";
import Link from "next/link";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { platformPortalBrand } from "@/lib/public-host-chrome";
import { requirePlatformMarketingHost } from "@/lib/marketing-host";
import { marketingPageMetadata } from "@/lib/marketing";
import { loadBlogRenderContext } from "@/lib/blog/render-context";
import { getArticle } from "@/lib/blog/registry";
import { jsonLdString } from "@/lib/blog/structured-data";
import { faqNode, graph, webAppNode, webPageNode } from "@/lib/marketing-jsonld";
import { getTool } from "@/lib/tools/registry";
import { HOURLY_DEFAULTS, IRS_SE_TAX_URL, IRS_TOPIC_554_URL, SS_WAGE_BASE_2026, requiredRate, usd0, usd2 } from "@/lib/tools/hourly-rate-calc";
import { HourlyRateCalculator } from "@/components/tools/hourly-rate-calculator";
import { Guide, RelatedNext, ToolHero, WorkedExample } from "@/components/tools/tool-page-parts";
import { FinalCta, SECTION_X, Section, SolutionFaq } from "@/components/solutions/solution-sections";
import { ShowcaseImage } from "@/components/solutions/solution-media";
import { MEDIA } from "@/lib/solution-media";
import { Ext } from "@/components/blog/article-parts";

const TOOL = getTool("hourly-rate");

export const revalidate = 300;
export const metadata: Metadata = {
  ...marketingPageMetadata({ fileOgImage: true, title: TOOL.seoTitle, description: TOOL.description, path: TOOL.path }),
  keywords: [TOOL.primaryKeyword, ...TOOL.secondaryKeywords],
};

const EX = requiredRate(HOURLY_DEFAULTS);
const EX_20 = requiredRate({ ...HOURLY_DEFAULTS, nonBillablePct: 20 });
const EX_60 = requiredRate({ ...HOURLY_DEFAULTS, nonBillablePct: 60 });

const FAQ = [
  {
    q: "How much should a photographer charge per hour?",
    a: "Enough to cover your take-home goal, your business costs and your taxes across the hours clients actually pay for. With this page's example numbers ($60,000 take-home, $11,700 of yearly costs, 24 billable hours a week for 48 weeks) that comes to about $80 an hour. Your own numbers will give a different answer.",
  },
  {
    q: "What is a cost of doing business calculation?",
    a: "It adds up what it costs to run your business for a year, adds what you want to earn and the tax on it, and divides by the hours you can bill. The result is the least you can charge per billable hour without losing money or underpaying yourself.",
  },
  {
    q: "What are billable hours for a photographer?",
    a: "Hours a client pays for: on site, driving to the job, and editing. Marketing, quoting, bookkeeping, gear upkeep and learning are real work but no client pays for them directly, so they are non-billable. Many solo photographers find a large share of their week is non-billable.",
  },
  {
    q: "How is self-employment tax worked out?",
    a: "The IRS sets the self-employment tax rate at 15.3%: 12.4% for Social Security and 2.9% for Medicare. It generally applies to 92.35% of your net earnings from self-employment, and the Social Security part stops at $184,500 of earnings for 2026. You can deduct the employer-equivalent half when working out income tax. This is general information, not tax advice.",
  },
  {
    q: "What income tax rate should I enter?",
    a: "Your own estimate of federal plus state income tax as a share of your business profit. It depends on your filing status, deductions, other income and state, so the calculator doesn't assume one. A tax professional, or last year's return, is the best source.",
  },
  {
    q: "Is anything I enter saved or sent anywhere?",
    a: "The calculator runs in your browser. Your numbers are saved in this browser and in the page link if you want to share it. Nothing is sent to ShootPortal.",
  },
];

export default async function HourlyRateCalculatorPage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();
  const articles = TOOL.articles
    .map((s) => getArticle(s))
    .filter((a): a is NonNullable<typeof a> => !!a)
    .map((a) => ({ slug: a.slug, title: a.title }));

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdString(
              graph(
                webPageNode(TOOL.path, "Photographer Hourly Rate Calculator", TOOL.description, [
                  { name: "Free tools", path: "/tools" },
                  { name: "Hourly rate calculator", path: TOOL.path },
                ]),
                webAppNode(TOOL.path, "Photographer Hourly Rate Calculator", TOOL.description),
                faqNode(FAQ)
              )
            ),
          }}
        />

        <ToolHero
          crumbs={[{ name: "Home", href: "/" }, { name: "Free tools", href: "/tools" }, { name: "Hourly rate calculator" }]}
          title="Photographer hourly rate calculator"
          intro={
            <p>
              Start from what you want to take home. Add your gear, insurance, software and vehicle costs, self-employment tax and your income tax rate,
              then the hours you can actually bill. You get the hourly rate your business needs and the price for a shoot of any length.
            </p>
          }
        />

        <section id="calculator" className="scroll-mt-24 border-b border-[#E2E8F0] bg-[#F8FAFC]">
          <div className={`${SECTION_X} py-10 lg:py-14`}>
            <HourlyRateCalculator />
          </div>
        </section>

        <Guide title="How the rate is worked out">
          <p>
            Most photographers set prices by looking at what others charge. That tells you what the market will pay, not whether a price keeps your
            business running. A cost of doing business calculation works from the other end: what you need, divided by the hours you can sell.
          </p>
          <ol>
            <li>
              <strong>Business costs for a year.</strong> Gear is spread over the years it lasts: a {usd0(9_000)} kit that lasts three years costs{" "}
              {usd0(3_000)} a year. Add insurance, software, the business share of your vehicle and everything else.
            </li>
            <li>
              <strong>Profit before tax.</strong> The calculator finds the profit that leaves your take-home goal after self-employment tax and income tax.
            </li>
            <li>
              <strong>Revenue needed.</strong> Profit plus business costs.
            </li>
            <li>
              <strong>Hourly rate.</strong> Revenue divided by billable hours a year: hours a week, minus the share you can&apos;t bill, times the weeks
              you work.
            </li>
          </ol>
          <WorkedExample
            caption="The example in the calculator (example numbers, not recommended rates)"
            rows={[
              { label: "Take-home goal", value: usd0(HOURLY_DEFAULTS.takeHome) },
              { label: "Self-employment tax", value: usd0(EX.seTax), note: "15.3% on 92.35% of profit" },
              { label: "Income tax", value: usd0(EX.incomeTax), note: "12% placeholder rate, after deducting half of SE tax" },
              { label: "Business costs", value: usd0(EX.businessCosts), note: "Gear over 3 years, insurance, software, vehicle, other" },
              { label: "Revenue needed", value: usd0(EX.revenue) },
              { label: "Billable hours a year", value: EX.billableHoursPerYear.toLocaleString("en-US"), note: "40 hours a week, 40% non-billable, 48 weeks" },
            ]}
            total={{ label: "Hourly rate", value: `${usd2(EX.hourly)}/hr` }}
          />
          <p>
            At three billable hours a shoot (on site, drive and editing), that&apos;s about {usd0(EX.perShoot)} a shoot, and about {Math.round(EX.shootsPerWeek)}{" "}
            shoots a week to hit the goal.
          </p>
        </Guide>

        <Guide title="Billable hours change everything" tone="cloud">
          <p>
            The share of your week you can bill moves the rate more than any cost does. With the same example, a business that bills 80% of its hours
            needs {usd2(EX_20.hourly)} an hour. One that bills 40% needs {usd2(EX_60.hourly)}. Most solo photographers spend real time on marketing,
            quotes, scheduling, bookkeeping and gear, and none of it is billed.
          </p>
          <p>
            Be honest with this number. If you count only the hours you hold a camera, the rate will look high, and it should: the rest of the business
            runs on those hours too. The table under the result shows your rate at five different shares.
          </p>
          <h3>Ways to raise your billable share</h3>
          <ul>
            <li>Cut the back-and-forth on each booking: a request form, a clear price list and self-scheduling save messages.</li>
            <li>Group shoots by area to cut drive time between them.</li>
            <li>Take payment before delivery so you don&apos;t spend hours chasing invoices.</li>
          </ul>
        </Guide>

        <Guide title="Checking the rate against your market">
          <p>
            The rate from the calculator is a floor, not a price list. Once you have it, compare it with what clients in your area pay for the work you
            do. Three things can happen:
          </p>
          <ul>
            <li>
              <strong>The market pays more than your floor.</strong> Good: price to the market, and the difference is margin you can put toward savings,
              better gear or time off.
            </li>
            <li>
              <strong>The market pays about the same.</strong> Your prices work, but there&apos;s little room for a slow month. Look for ways to bill a
              bigger share of your week before raising prices.
            </li>
            <li>
              <strong>The market pays less.</strong> Something has to change: lower costs, more billable hours, a smaller take-home goal for now, or
              higher-value services such as video, drone or twilight work that justify a higher price.
            </li>
          </ul>
          <p>
            Run the numbers again whenever a big cost changes, such as new gear, a new vehicle or a jump in insurance, and at least once a year before
            you update your price list.
          </p>
        </Guide>

        <Guide title="Taxes, in plain terms" tone="cloud">
          <p>
            If you work for yourself in the US, you generally pay self-employment tax on top of income tax. The{" "}
            <Ext href={IRS_SE_TAX_URL}>IRS</Ext> sets the rate at 15.3%: 12.4% for Social Security and 2.9% for Medicare. Per{" "}
            <Ext href={IRS_TOPIC_554_URL}>IRS Topic 554</Ext>, it generally applies to 92.35% of your net earnings from self-employment. For 2026, the
            Social Security part applies to the first {usd0(SS_WAGE_BASE_2026)} of combined wages and self-employment earnings; Medicare has no cap. You
            can deduct the employer-equivalent half of the tax when working out your income tax. (Checked on irs.gov in December 2026.)
          </p>
          <p>
            Income tax depends on your filing status, deductions, credits, state and other income, so the calculator asks for your own rate instead of
            assuming one. It also leaves out the additional 0.9% Medicare tax on high earnings and any deduction beyond the self-employment one. Treat the
            result as a planning number, not tax advice.
          </p>
          <p>
            For what you may be able to deduct, read <Link href="/blog/photography-business-tax-deductions">photography business tax deductions</Link>. To
            turn the rate into packages, see the <Link href="/blog/real-estate-photography-pricing-guide">real estate photography pricing guide</Link>,
            the <Link href="/blog/videography-pricing-guide">videography pricing guide</Link> and the{" "}
            <Link href="/blog/drone-photography-pricing-guide">drone photography pricing guide</Link>. To check a single job against your rate, use the{" "}
            <Link href="/tools/photography-profit-calculator">profit per shoot calculator</Link>.
          </p>
        </Guide>

        <section className="tool-page-chrome border-b border-[#E2E8F0] bg-[#0B1124]">
          <div className={`${SECTION_X} grid gap-10 py-14 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:py-20`}>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">Fewer unpaid hours on each job</h2>
              <p className="mt-3 leading-relaxed text-slate-300">
                In ShootPortal, clients request a shoot and see an estimate from your prices, you send a proposal they approve with a deposit, and payment
                links and delivery run through your branded portal. Clients pay by card or, when your Stripe account supports it, ACH, straight to your
                Stripe account. ShootPortal doesn&apos;t do bookkeeping or taxes. See{" "}
                <Link href="/photography-invoicing-software" className="font-medium text-white underline underline-offset-2">
                  photography invoicing software
                </Link>
                .
              </p>
            </div>
            <figure>
              <ShowcaseImage image={MEDIA.invoicing.dashboard} frame="dark" />
              <figcaption className="mt-2 text-center text-xs text-slate-400">Real ShootPortal screens, shown with sample client data.</figcaption>
            </figure>
          </div>
        </section>

        <Section eyebrow="FAQ" title="Hourly rate questions">
          <SolutionFaq items={FAQ.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />
        </Section>

        <RelatedNext tools={["profit-per-shoot", "real-estate-pricing"]} resources={TOOL.resources} articles={articles} solution={TOOL.solution} />

        <div className="tool-page-chrome">
          <FinalCta
            ctaId="toolpage:hourly-rate:final"
            ctx={ctx}
            title="Bill more of your week."
            body={
              ctx.studioMonthly
                ? `ShootPortal takes requests, estimates, scheduling, payment and delivery off your plate for ${ctx.studioMonthly} a month, and takes 0% of what your clients pay.`
                : "ShootPortal takes requests, estimates, scheduling, payment and delivery off your plate, and takes 0% of what your clients pay."
            }
            secondary={{ href: "/photography-invoicing-software", label: "Invoicing software" }}
          />
        </div>
      </MarketingShell>
    </BrandProvider>
  );
}

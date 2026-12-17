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
import {
  IRS_MILEAGE_2026_H1_CENTS,
  IRS_MILEAGE_2026_H2_CENTS,
  IRS_MILEAGE_URL,
  PROFIT_DEFAULTS,
  hoursText,
  profitPerShoot,
  usd,
} from "@/lib/tools/profit-calc";
import { ProfitCalculator } from "@/components/tools/profit-calculator";
import { Guide, RelatedNext, ToolHero, WorkedExample } from "@/components/tools/tool-page-parts";
import { FinalCta, SECTION_X, Section, SolutionFaq } from "@/components/solutions/solution-sections";
import { ShowcaseImage } from "@/components/solutions/solution-media";
import { MEDIA } from "@/lib/solution-media";
import { Ext } from "@/components/blog/article-parts";

const TOOL = getTool("profit-per-shoot");

export const revalidate = 300;
export const metadata: Metadata = {
  ...marketingPageMetadata({ fileOgImage: true, title: TOOL.seoTitle, description: TOOL.description, path: TOOL.path }),
  keywords: [TOOL.primaryKeyword, ...TOOL.secondaryKeywords],
};

const EX = profitPerShoot(PROFIT_DEFAULTS);
const EX_FAR = profitPerShoot({ ...PROFIT_DEFAULTS, driveMinutes: 120, driveMiles: 90 });
const EX_FAR_FEE = profitPerShoot({ ...PROFIT_DEFAULTS, driveMinutes: 120, driveMiles: 90, travelFee: 50 });
const perHr = (n: number | null) => (n == null ? "n/a" : `${usd(n, { cents: true })}/hr`);

const FAQ = [
  {
    q: "How much profit does a photographer make per shoot?",
    a: "It depends on your price, how far you drive, how long you edit and what you pay for software and card fees. With this page's example numbers, a $250 shoot leaves about $204 in profit before tax, which works out to about $53 an hour once drive, editing and admin time are counted. Put in your own numbers to see yours.",
  },
  {
    q: "What is effective hourly pay?",
    a: "Profit on the job divided by every hour you spent on it: on site, driving both ways, editing and admin. It's a better test of a price than the price itself, because two shoots at the same price can pay very different hourly amounts once drive time and editing are counted.",
  },
  {
    q: "Should I count mileage as a cost if I already own my car?",
    a: "Yes. Every mile adds fuel, tires, maintenance and wear. The IRS business standard mileage rate is a common way to put a number on it: 72.5 cents a mile for the first half of 2026 and 76 cents a mile from July 1, 2026. Use your own cost per mile if you know it.",
  },
  {
    q: "Is this profit before or after tax?",
    a: "Before. The calculator subtracts business costs only. Income tax and self-employment tax come out of this profit later. To set prices that cover tax, use the photographer hourly rate calculator, which adds self-employment tax and your own income tax rate.",
  },
  {
    q: "Should I outsource editing?",
    a: "Compare the two in the calculator. Outsourcing raises your costs but takes editing hours off your plate, so your hourly pay can go up even though your profit per shoot goes down. It pays off when you use the freed hours for more shoots or for work you can't hand off.",
  },
  {
    q: "Is anything I enter saved or sent anywhere?",
    a: "The calculator runs in your browser. Your numbers are saved in this browser and in the page link so you can share a scenario. Nothing is sent to ShootPortal.",
  },
];

export default async function ProfitCalculatorPage() {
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
                webPageNode(TOOL.path, "Photography Profit per Shoot Calculator", TOOL.description, [
                  { name: "Free tools", path: "/tools" },
                  { name: "Profit per shoot calculator", path: TOOL.path },
                ]),
                webAppNode(TOOL.path, "Photography Profit per Shoot Calculator", TOOL.description),
                faqNode(FAQ)
              )
            ),
          }}
        />

        <ToolHero
          crumbs={[{ name: "Home", href: "/" }, { name: "Free tools", href: "/tools" }, { name: "Profit per shoot calculator" }]}
          title="Photography profit per shoot calculator"
          intro={
            <p>
              Enter the price, your drive, your editing and your costs. You get the profit on the shoot, what it pays you per hour of your time, where the
              money goes, and which small change would move your hourly pay the most.
            </p>
          }
        />

        <section id="calculator" className="scroll-mt-24 border-b border-[#E2E8F0] bg-[#F8FAFC]">
          <div className={`${SECTION_X} py-10 lg:py-14`}>
            <ProfitCalculator />
          </div>
        </section>

        <Guide title="Price is not pay">
          <p>
            A shoot price tells you what comes in. It doesn&apos;t tell you what you keep, or what your time is worth once the car, the editing and the
            fees are paid for. Two jobs at the same price can pay very different hourly amounts: one is ten minutes away and edits in an hour, the other is
            an hour each way with a long edit.
          </p>
          <p>The calculator works it out in three steps:</p>
          <ol>
            <li>
              <strong>Revenue</strong> is the price plus any travel fee you charge.
            </li>
            <li>
              <strong>Profit</strong> is revenue minus the money each job costs: mileage, the card fee, outsourced editing, software and anything else.
            </li>
            <li>
              <strong>Effective hourly pay</strong> is profit divided by every hour on the job: on site, driving both ways, editing and admin.
            </li>
          </ol>
          <WorkedExample
            caption="The example in the calculator: a $250 shoot, 40 miles and an hour of driving round trip (example numbers)"
            rows={[
              { label: "Revenue", value: usd(EX.revenue, { cents: true }) },
              { label: "Mileage", value: `-${usd(EX.costs.mileage, { cents: true })}`, note: "40 miles at the IRS rate of $0.76" },
              { label: "Card fee", value: `-${usd(EX.costs.card, { cents: true })}`, note: "2.9% + $0.30" },
              { label: "Software", value: `-${usd(EX.costs.software, { cents: true })}` },
              { label: "Profit", value: usd(EX.profit, { cents: true }) },
              { label: "Hours on the job", value: hoursText(EX.hours), note: "1.5 on site, 1 driving, 1 editing, 20 min admin" },
            ]}
            total={{ label: "Effective hourly pay", value: perHr(EX.hourly) }}
          />
          <p>
            Now move the same job an hour further away each way: 90 miles and two hours round trip. Profit drops to {usd(EX_FAR.profit, { cents: true })} and
            hourly pay to {perHr(EX_FAR.hourly)}. A {usd(50)} travel fee brings it back to {perHr(EX_FAR_FEE.hourly)}. That&apos;s the case for a{" "}
            <Link href="/tools/photography-travel-fee-calculator">travel fee</Link> on far-away jobs.
          </p>
        </Guide>

        <Guide title="The costs people leave out" tone="cloud">
          <h3>Mileage</h3>
          <p>
            Fuel is the part you notice. Tires, oil, repairs and the car losing value add up too. The{" "}
            <Ext href={IRS_MILEAGE_URL}>IRS business standard mileage rate</Ext> was {IRS_MILEAGE_2026_H1_CENTS} cents a mile from January 1 to June 30,
            2026, and {IRS_MILEAGE_2026_H2_CENTS} cents a mile from July 1, 2026 (checked on irs.gov in December 2026). It&apos;s a tax figure, not a
            price, but it&apos;s a fair estimate of what a business mile costs. The calculator uses it as an example default you can change.
          </p>
          <h3>Card fees</h3>
          <p>
            A processor takes a percentage plus a small fixed amount from every card payment. Stripe&apos;s standard US online card rate is 2.9% + 30¢, which
            is the example here. Square and PayPal publish their own rates; compare them on any invoice amount with the{" "}
            <Link href="/tools/credit-card-fee-calculator">credit card fee calculator</Link>.
          </p>
          <h3>Software spread across shoots</h3>
          <p>
            Gallery hosting, editing apps, cloud storage, scheduling and invoicing are monthly bills, but each shoot should carry its share. Add up the
            monthly total and divide by the shoots you do in a month. Twenty shoots and {usd(160)} a month of subscriptions is {usd(8)} a shoot.
          </p>
          <h3>Admin time</h3>
          <p>
            Replying to the agent, confirming the time, uploading, sending the invoice and chasing payment all take time that no one sees. Twenty minutes
            a job is a modest guess. In the &quot;what changes the most&quot; list, cutting admin time often moves hourly pay as much as a small price
            increase.
          </p>
          <h3>Your own editing time</h3>
          <p>
            Editing at home doesn&apos;t feel like part of the job, but it is. An hour of editing on a {usd(250)} shoot is an hour you could have spent on
            another shoot. Count it honestly, including culling, uploading and any revisions the client asks for. If you pay an editor, switch the
            calculator to &quot;I pay an editor&quot; to compare the two.
          </p>
        </Guide>

        <Guide title="Using the result">
          <ul>
            <li>
              <strong>Set a floor for hourly pay.</strong> Decide the least an hour of your time should earn, and look again at any job type that falls
              below it. The <Link href="/tools/photographer-hourly-rate-calculator">photographer hourly rate calculator</Link> works out that floor from
              your income goal, costs and taxes.
            </li>
            <li>
              <strong>Look at the biggest lever first.</strong> The sensitivity list sorts changes by what they do to your hourly pay. If driving tops it,
              a travel fee or a tighter service area helps. If editing tops it, a faster workflow or an editor might.
            </li>
            <li>
              <strong>Run it for each job type.</strong> A small condo, a large home with video and a drone-only job usually have very different hourly
              pay. Copy the link for each scenario to compare.
            </li>
            <li>
              <strong>Remember tax comes later.</strong> Profit here is before income and self-employment tax. This is a planning tool, not tax or
              accounting advice.
            </li>
          </ul>
          <p>
            For pricing by home size and package, read the <Link href="/blog/real-estate-photography-pricing-guide">real estate photography pricing
            guide</Link>. For what you can deduct, see <Link href="/blog/photography-business-tax-deductions">photography business tax deductions</Link>,
            and for what the work pays across the industry, <Link href="/blog/how-much-do-real-estate-photographers-make">how much real estate
            photographers make</Link>.
          </p>
        </Guide>

        <section className="tool-page-chrome border-b border-[#E2E8F0] bg-[#0B1124]">
          <div className={`${SECTION_X} grid gap-10 py-14 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:py-20`}>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">Less admin time on every job</h2>
              <p className="mt-3 leading-relaxed text-slate-300">
                ShootPortal handles the part of each job that doesn&apos;t earn anything: requests with an estimate that includes your travel fee by
                driving distance, scheduling with drive time between shoots, payment links and delivery in your branded portal. It doesn&apos;t track
                expenses or mileage, and it doesn&apos;t calculate profit; keep using this calculator and your accounting software for that. See{" "}
                <Link href="/real-estate-photography-workflow-software" className="font-medium text-white underline underline-offset-2">
                  workflow software
                </Link>
                .
              </p>
            </div>
            <figure>
              <ShowcaseImage image={MEDIA.workflow.stages} frame="dark" />
              <figcaption className="mt-2 text-center text-xs text-slate-400">Real ShootPortal screens, shown with sample client data.</figcaption>
            </figure>
          </div>
        </section>

        <Section eyebrow="FAQ" title="Profit per shoot questions">
          <SolutionFaq items={FAQ.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />
        </Section>

        <RelatedNext tools={["hourly-rate", "travel-fee", "card-fee"]} resources={TOOL.resources} articles={articles} solution={TOOL.solution} />

        <div className="tool-page-chrome">
          <FinalCta
            ctaId="toolpage:profit-per-shoot:final"
            ctx={ctx}
            title="Spend your hours on the shoot, not the admin."
            body={
              ctx.studioMonthly
                ? `ShootPortal runs booking, scheduling, payment and delivery in one branded portal for ${ctx.studioMonthly} a month, and takes 0% of what your clients pay.`
                : "ShootPortal runs booking, scheduling, payment and delivery in one branded portal, and takes 0% of what your clients pay."
            }
            secondary={{ href: "/real-estate-photography-workflow-software", label: "Workflow software" }}
          />
        </div>
      </MarketingShell>
    </BrandProvider>
  );
}

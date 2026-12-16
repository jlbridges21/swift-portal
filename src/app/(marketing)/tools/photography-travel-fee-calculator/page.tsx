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
import { IRS_MILEAGE_URL, IRS_RATES_2026, TRAVEL_CALC_DEFAULTS, money, quoteTravel, type TravelCalcState } from "@/lib/tools/travel-fee-calc";
import { TravelFeeCalculator } from "@/components/tools/travel-fee-calculator";
import { Guide, RelatedNext, ToolHero } from "@/components/tools/tool-page-parts";
import { FinalCta, SECTION_X, Section, SolutionFaq } from "@/components/solutions/solution-sections";
import { ShowcaseImage } from "@/components/solutions/solution-media";
import { MEDIA } from "@/lib/solution-media";
import { Ext } from "@/components/blog/article-parts";

const TOOL = getTool("travel-fee");

export const revalidate = 300;
export const metadata: Metadata = {
  ...marketingPageMetadata({ fileOgImage: true, title: TOOL.seoTitle, description: TOOL.description, path: TOOL.path }),
  keywords: [TOOL.primaryKeyword, ...TOOL.secondaryKeywords],
};

const TIERS: TravelCalcState = { ...TRAVEL_CALC_DEFAULTS, model: "tiers" };
const PER_MILE_RT: TravelCalcState = { ...TRAVEL_CALC_DEFAULTS, model: "per_mile", freeMiles: 25, perMile: 1.5, roundTrip: true };
const PER_MILE_OW: TravelCalcState = { ...PER_MILE_RT, roundTrip: false };
const fee = (s: TravelCalcState, miles: number) => {
  const q = quoteTravel(s, miles);
  return q.outcome === "fee" ? money(q.feeCents) : q.outcome === "over_cap" ? "Quoted by hand" : "$0";
};

const FAQ = [
  {
    q: "How much should a photographer charge for travel?",
    a: "There's no standard rate. Most photographers include a local area in their prices and charge beyond it, either by distance tiers (for example $40 for jobs 25 to 50 miles away) or per mile past a set number of free miles. Base the numbers on what a mile costs you to drive plus the time you spend on the road.",
  },
  {
    q: "Should I charge travel one way or round trip?",
    a: "You drive both ways, so a round-trip per-mile rate covers the real distance. Some photographers prefer a one-way rate because it's simpler to explain. Either works if the policy says which one you use. With tiers the question doesn't come up, because the tier is set by how far away the job is.",
  },
  {
    q: "Should I use the IRS mileage rate as my travel fee?",
    a: "It's a useful reference, not a price. The IRS business standard mileage rate for 2026 was 72.5 cents a mile from January to June and 76 cents from July 1. It's a tax figure for the cost of driving, and it doesn't include your time on the road.",
  },
  {
    q: "What is a maximum travel fee for?",
    a: "It stops a far-away job from getting an automatic fee nobody expected. In this calculator, as in ShootPortal, a trip that would cost more than your maximum gets no automatic fee, and you quote the travel yourself.",
  },
  {
    q: "How do I measure the distance to a job?",
    a: "Use the one-way driving distance from where you start to the property, from any maps app. Driving distance is fairer than a straight line or a ZIP code, because it's the road you actually drive.",
  },
  {
    q: "Is anything I enter saved or sent anywhere?",
    a: "Your settings are saved in this browser so they're there next time, and in the page link if you want to share it. Nothing is sent to ShootPortal.",
  },
];

export default async function TravelFeeCalculatorPage() {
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
                webPageNode(TOOL.path, "Photography Travel Fee Calculator", TOOL.description, [
                  { name: "Free tools", path: "/tools" },
                  { name: "Travel fee calculator", path: TOOL.path },
                ]),
                webAppNode(TOOL.path, "Photography Travel Fee Calculator", TOOL.description),
                faqNode(FAQ)
              )
            ),
          }}
        />

        <ToolHero
          crumbs={[{ name: "Home", href: "/" }, { name: "Free tools", href: "/tools" }, { name: "Travel fee calculator" }]}
          title="Photography travel fee calculator"
          intro={
            <p>
              Set your travel rule as distance tiers or free miles plus a per-mile rate, add a maximum, and type how far away the job is. You get the fee,
              a travel policy to paste on your website, and the fee at 10, 25, 50 and 75 miles. It uses the same math ShootPortal uses on estimates.
            </p>
          }
        />

        <section id="calculator" className="scroll-mt-24 border-b border-[#E2E8F0] bg-[#F8FAFC]">
          <div className={`${SECTION_X} py-10 lg:py-14`}>
            <TravelFeeCalculator />
          </div>
        </section>

        <Guide title="Two ways to charge travel">
          <p>
            Agents and clients expect one price for a job in your usual area. Beyond it, a{" "}
            <Link href="/glossary#travel-fee">travel fee</Link> keeps a long drive from eating the margin on a small job. Almost every travel policy is
            one of two models, and the calculator handles both.
          </p>
          <h3>Distance tiers</h3>
          <p>
            You set bands by one-way distance, each with a flat fee: for example, no fee under 25 miles, {money(4000)} from 25 to 50 miles,{" "}
            {money(7500)} from 50 to 75, and {money(12500)} beyond. Tiers are easy to read on a price sheet and easy for a client to predict. The
            trade-off is the step at each boundary: a job 49 miles away and one 26 miles away pay the same, while 50 miles moves up a tier. A job exactly
            on a boundary uses the higher tier.
          </p>
          <h3>Free miles plus a per-mile rate</h3>
          <p>
            You include a set number of one-way miles, then charge a rate for each mile past them. With round trip on, the miles past your free miles
            count twice, because you drive there and back. This tracks your real cost more closely than tiers, but the fee is a less round number.
          </p>
          <figure className="my-6 overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
            <table className="w-full min-w-[30rem] text-sm">
              <caption className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3 text-left font-medium text-[#0F172A]">
                The same jobs under each model (example numbers, not recommended rates)
              </caption>
              <thead>
                <tr className="text-left text-xs text-[#64748B]">
                  <th scope="col" className="px-5 py-2 font-medium">
                    One-way miles
                  </th>
                  <th scope="col" className="px-5 py-2 text-right font-medium">
                    Tiers
                  </th>
                  <th scope="col" className="px-5 py-2 text-right font-medium">
                    $1.50 a mile, round trip
                  </th>
                  <th scope="col" className="px-5 py-2 text-right font-medium">
                    $1.50 a mile, one way
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9] tabular-nums">
                {[20, 40, 60, 100].map((m) => (
                  <tr key={m}>
                    <th scope="row" className="px-5 py-2.5 text-left font-medium text-[#0F172A]">
                      {m}
                    </th>
                    <td className="px-5 py-2.5 text-right">{fee(TIERS, m)}</td>
                    <td className="px-5 py-2.5 text-right">{fee(PER_MILE_RT, m)}</td>
                    <td className="px-5 py-2.5 text-right">{fee(PER_MILE_OW, m)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <figcaption className="border-t border-[#E2E8F0] px-5 py-2.5 text-xs text-[#64748B]">
              Tiers: no fee under 25 miles, $40 to 50 miles, $75 to 75 miles, $125 beyond. Per mile: 25 free miles. All with a $250 maximum.
            </figcaption>
          </figure>
        </Guide>

        <Guide title="Choosing your numbers" tone="cloud">
          <h3>Start from what a mile costs you</h3>
          <p>
            The <Ext href={IRS_MILEAGE_URL}>IRS standard mileage rate</Ext> for business driving was {IRS_RATES_2026[0].cents} cents a mile from
            January 1 to June 30, 2026, and {IRS_RATES_2026[1].cents} cents a mile from July 1, 2026. It&apos;s a tax figure meant to cover fuel, wear
            and other vehicle costs, so it&apos;s a reasonable reference for the cost of driving. It isn&apos;t a price you have to charge, and it
            doesn&apos;t pay for your time.
          </p>
          <h3>Then add your time</h3>
          <p>
            An hour in the car is an hour you can&apos;t shoot or edit. A two-hour round trip on a one-hour shoot is really a three-hour job. That&apos;s
            why many travel fees sit above the mileage rate. If you want to price the whole job from your costs, including drive time, use the{" "}
            <Link href="/tools/real-estate-photography-pricing-calculator">real estate photography pricing calculator</Link>.
          </p>
          <h3>Pick a free area you can live with</h3>
          <p>
            Your free miles, or your first no-fee tier, should cover the area where most of your work is. Too small, and regular clients feel nickel and
            dimed. Too large, and the drives you take most often aren&apos;t paid for. Look at where your last few months of jobs were and set the line
            just past most of them.
          </p>
          <h3>Set a maximum</h3>
          <p>
            A maximum keeps an unusual trip from getting an automatic fee nobody expected. Here, as in ShootPortal, a trip that would cost more than
            your maximum gets no automatic fee, and you quote that travel yourself. Set it to 0 if you never want a limit.
          </p>
        </Guide>

        <Guide title="Writing a travel policy clients understand">
          <ul>
            <li>
              <strong>Publish it before the quote.</strong> Put the policy on your website, price sheet and booking page so a fee is never a surprise on
              the invoice. The calculator writes one you can copy.
            </li>
            <li>
              <strong>Say how you measure.</strong> One-way driving distance from where you start is the clearest. Straight-line miles and ZIP codes
              under-count winding roads and bridges.
            </li>
            <li>
              <strong>Say whether per-mile fees are round trip.</strong> It&apos;s the most common source of confusion with per-mile policies.
            </li>
            <li>
              <strong>Show the fee as its own line.</strong> A separate travel line on the estimate explains a higher total and keeps your package
              prices the same everywhere. For package structure, see <Link href="/blog/photography-packages">photography packages</Link>.
            </li>
          </ul>
          <p>
            For how travel fits with the rest of your pricing, read the <Link href="/blog/real-estate-photography-pricing-guide">real estate photography
            pricing guide</Link> and the <Link href="/blog/drone-photography-pricing-guide">drone photography pricing guide</Link>.
          </p>
        </Guide>

        <section className="tool-page-chrome border-b border-[#E2E8F0] bg-[#0B1124]">
          <div className={`${SECTION_X} grid gap-10 py-14 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:py-20`}>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">Travel fees added to every estimate</h2>
              <p className="mt-3 leading-relaxed text-slate-300">
                In ShootPortal, clients fill in your request form and see a preliminary estimate from your prices, with the travel fee worked out from the
                driving distance to the property. You choose per mile with free miles or distance tiers, with a maximum: a trip that would cost more is
                quoted by hand, and addresses outside your area can require a quote. See{" "}
                <Link href="/photography-booking-software" className="font-medium text-white underline underline-offset-2">
                  photography booking software
                </Link>
                .
              </p>
            </div>
            <figure>
              <ShowcaseImage image={MEDIA.booking.twoViews} frame="dark" />
              <figcaption className="mt-2 text-center text-xs text-slate-400">Real ShootPortal screens, shown with sample client data.</figcaption>
            </figure>
          </div>
        </section>

        <Section eyebrow="FAQ" title="Travel fee questions">
          <SolutionFaq items={FAQ.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />
        </Section>

        <RelatedNext tools={["real-estate-pricing", "drone-pricing"]} resources={TOOL.resources} articles={articles} solution={TOOL.solution} />

        <div className="tool-page-chrome">
          <FinalCta
            ctaId="toolpage:travel-fee:final"
            ctx={ctx}
            title="Stop working out travel by hand."
            body="ShootPortal adds your travel fee to the client's estimate from real driving distance, then takes the job through scheduling, payment and delivery in your branded portal."
            secondary={{ href: "/photography-booking-software", label: "Booking software" }}
          />
        </div>
      </MarketingShell>
    </BrandProvider>
  );
}

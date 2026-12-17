import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  KeyTakeaways,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

// DJI's own Care Refresh information page (FAQ with availability, coverage and purchase rules).
const DJI_CARE = "https://www.dji.com/support/service/djicare-refresh/terms";
// Dealer article on the US discontinuation and US repairs.
const ALTITUDE_CARE_US = "https://www.altitudehobbies.com/blogs/news/what-you-need-to-know-about-dji-care-in-the-united-states";
// FCC: repairs and identical replacement parts remain allowed for covered drones.
const FCC_UAS_FAQ = "https://www.fcc.gov/covered-list-faqs-uas-and-uas-critical-components";
const FAA_PART_107_INSURANCE = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107";

export const article: BlogArticle = {
  slug: "dji-care-refresh-worth-it",
  title: "Is DJI Care Refresh worth it for a drone business?",
  seoTitle: "Is DJI Care Refresh worth it? What US drone pilots can do",
  description:
    "DJI's own FAQ doesn't list the US among the places DJI Care Refresh is sold, so US pilots can't buy it. See what it covered and what to use instead.",
  excerpt:
    "DJI Care Refresh is DJI's accidental damage replacement plan, but DJI's own FAQ no longer lists the US where it's sold. This guide explains what the plan covers where it is available, how to decide whether it's worth it, and how a US drone business covers crashes and flyaways instead: hull insurance, a spare aircraft, a repair fund and paid DJI repairs.",
  category: "drone-flying",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-31",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "dji care refresh worth it",
  secondaryKeywords: [
    "dji care refresh",
    "is dji care refresh worth it",
    "dji care refresh usa",
    "dji care refresh flyaway",
    "dji care refresh vs insurance",
    "dji care refresh alternative",
    "drone hull insurance vs dji care",
  ],
  readingMinutes: 7,
  cover: {
    variant: "review",
    tint: "amber",
    label: "Gear Review",
    alt: "Illustration of a review card with a checklist on an amber background",
  },
  quickAnswer: {
    heading: "Is DJI Care Refresh worth it?",
    points: [
      <>
        <strong>In the US, it&apos;s not an option right now.</strong> DJI&apos;s FAQ lists the countries where Care
        Refresh is sold, and the United States isn&apos;t one of them (checked December 16, 2026).
      </>,
      <>
        <strong>Where it&apos;s sold,</strong> the 1-year plan gives two replacements (one usable for a flyaway) and the
        2-year plan four (two for flyaways), each with a replacement fee.
      </>,
      <>
        <strong>It was never business insurance.</strong> It replaces your drone; it doesn&apos;t pay for damage you
        cause to people or property.
      </>,
      <>
        <strong>US alternatives:</strong> hull insurance, a spare aircraft, a repair fund priced into your rates, and
        paid DJI repairs.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>
          For a US drone business, the question of whether DJI Care Refresh is worth it has a short answer: you can&apos;t
          currently buy it.
        </strong>{" "}
        DJI&apos;s own <Ext href={DJI_CARE}>Care Refresh FAQ</Ext> lists the countries and regions where the plan is
        available, including Canada, the UK, EU countries, Australia and Japan, and the United States is not on the list.
      </p>
      <p>
        That still leaves a real decision: how do you cover a crash or a flyaway when the drone is how you get paid? This
        guide explains what Care Refresh covers where it&apos;s sold, how to judge whether a plan like it pays off, and the
        options US pilots use instead. Insurance details are in the full guide to{" "}
        <BlogLink slug="drone-insurance-for-business">drone insurance for business</BlogLink>.
      </p>
      <Callout tone="note" title="Checked December 16, 2026">
        <p>
          DJI changes its service plans and where they&apos;re sold. Check DJI&apos;s{" "}
          <Ext href={DJI_CARE}>Care Refresh page</Ext> for your country before you decide. This isn&apos;t insurance or
          legal advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "what-it-is",
      title: "What is DJI Care Refresh, and what does it cover?",
      tocLabel: "What it covers",
      body: () => (
        <>
          <p>
            DJI Care Refresh is DJI&apos;s after-sales plan for accidental damage. If the drone is damaged in normal use or
            an accident, you complete DJI&apos;s replacement process and get a working unit back for a replacement fee.
            Here is what DJI&apos;s <Ext href={DJI_CARE}>information page</Ext> lists:
          </p>
          <ComparisonTable
            caption="DJI Care Refresh plans, where sold (DJI Care Refresh FAQ, checked December 16, 2026)"
            columns={["", "1-Year Plan", "2-Year Plan"]}
            rows={[
              ["Replacements for damage", "Two in one year", "Four in two years"],
              ["Of those, usable for a flyaway", "Once", "Twice"],
              ["Fee per replacement", "Yes, set per model", "Yes, set per model"],
              ["Warranty on covered parts", "During the plan", "During the plan"],
              ["When you can buy it", "New unactivated drone, or within 48 hours of activation", "Same"],
            ]}
          />
          <p>Three conditions matter for a working pilot:</p>
          <ul>
            <li>
              <strong>The buying window is short.</strong> For aircraft, DJI requires a new unit or one activated within
              the last 48 hours; otherwise you need video verification or to send the drone in.
            </li>
            <li>
              <strong>Flyaway claims need setup in advance.</strong> The aircraft must be bound to your DJI account and to
              the remote controller before the flight, and only the owner of the bound account can file the flyaway
              report.
            </li>
            <li>
              <strong>Same country.</strong> DJI says the plan and the product must be bought in the same country or
              region. A plan bought abroad doesn&apos;t travel home with you for drones.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "us-status",
      title: "Can you still buy DJI Care Refresh in the US?",
      tocLabel: "US availability",
      body: () => (
        <>
          <p>
            Not as of December 16, 2026. DJI&apos;s <Ext href={DJI_CARE}>FAQ</Ext> says Care Refresh is &quot;only
            available&quot; in a listed set of countries and regions, and the US isn&apos;t among them. A US dealer, Altitude
            Hobbies, <Ext href={ALTITUDE_CARE_US}>reported</Ext> that DJI discontinued Care in the US on July 13, 2025,
            citing customs and import problems that left too few parts and replacement units. That date comes from the
            dealer, not from a DJI statement we could find.
          </p>
          <p>
            The same article notes that a newly activated drone may still show Care as active in the app even though the
            service can&apos;t be used in the US. Don&apos;t count on that screen. If you have a plan you bought earlier,
            contact DJI support and get the answer in writing before you rely on it.
          </p>
          <p>
            Repairs themselves haven&apos;t gone away. The dealer describes the US process as opening a service ticket on
            DJI&apos;s site and shipping the drone with a prepaid label, with turnaround that depends on parts. On the
            regulatory side, the FCC says its Covered List rules don&apos;t stop repairs of drones people already own or
            replacement with identical parts (<Ext href={FCC_UAS_FAQ}>FCC FAQ</Ext>). The background is in{" "}
            <BlogLink slug="dji-drone-ban-explained">the DJI ban explained</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "worth-it-math",
      title: "Where it's sold, is DJI Care Refresh worth it?",
      tocLabel: "Is it worth it",
      body: () => (
        <>
          <p>
            If you fly outside the US, or DJI brings the plan back, use the same math you&apos;d use for any protection
            plan. Prices and fees vary by model and country, so pull the real numbers from DJI&apos;s store for your
            drone, then compare:
          </p>
          <Steps
            items={[
              {
                title: "Cost of one bad day without it",
                body: <>The price of a replacement drone, plus the jobs you&apos;d lose or reschedule while you wait.</>,
              },
              {
                title: "Cost of one bad day with it",
                body: <>The plan price plus one replacement fee, plus the days the drone is in transit.</>,
              },
              {
                title: "How likely the bad day is",
                body: (
                  <>
                    Count your crashes and near misses. Tight neighborhoods, trees, <BlogLink slug="drone-wind-limits">wind off the water</BlogLink> and low proximity
                    shots raise the odds; open-field mapping lowers them.
                  </>
                ),
              },
              {
                title: "What else already covers it",
                body: (
                  <>
                    A hull policy on the same drone, or a spare aircraft in the bag, makes the plan less valuable.
                  </>
                ),
              },
            ]}
          />
          <p>
            In plain terms: plans like this tend to pay off for newer pilots, smaller drones flown close to obstacles, and
            anyone who would struggle to replace the aircraft out of pocket. They pay off less for experienced pilots
            with a backup drone, or businesses already paying for hull coverage.
          </p>
        </>
      ),
    },
    {
      id: "alternatives",
      title: "What should a US drone business use instead?",
      tocLabel: "US alternatives",
      body: () => (
        <>
          <p>
            Without Care Refresh, US pilots combine a few options. None is a perfect copy, and each covers a different
            risk:
          </p>
          <ComparisonTable
            caption="Ways to cover a crashed or lost drone in the US"
            columns={["Option", "Covers your drone?", "Covers damage you cause?", "Best for"]}
            rows={[
              ["Hull (physical damage) insurance", "Yes, per the policy", "No", "Expensive aircraft, frequent flying"],
              ["Liability insurance", "No", "Yes, per the policy", "Every paid job; clients often require it"],
              ["Spare aircraft", "Gets you flying the same day", "No", "Businesses with booked jobs every week"],
              ["Repair fund priced into rates", "Yes, out of pocket", "No", "Low-risk work, experienced pilots"],
              ["Paid DJI repair", "Fixes it for a fee", "No", "Repairable damage when you can wait"],
              ["Retailer protection plans", "Depends on the terms", "No", "Read exclusions for commercial use first"],
            ]}
          />
          <p>
            Liability is the line that matters most for a business. <BlogLink slug="how-to-get-part-107-license">Part 107</BlogLink> doesn&apos;t require insurance (
            <Ext href={FAA_PART_107_INSURANCE}>14 CFR Part 107</Ext> has no insurance rule), but agents, property managers
            and commercial clients often ask for a certificate of insurance. Care Refresh never covered that, so a US
            business was always going to need a policy anyway. The{" "}
            <BlogLink slug="drone-insurance-for-business">drone insurance guide</BlogLink> compares liability, hull,
            on-demand and annual cover.
          </p>
          <p>
            I once <BlogLink slug="drone-crash-flyaway-what-to-do">lost a drone</BlogLink> when return-to-home climbed into a tree canopy after an antenna fault. A replacement plan
            with flyaway cover, or hull insurance, is built for exactly that loss. Coverage pays for the drone, though,
            not the rescheduled shoot, so it&apos;s still worth setting the{" "}
            <SiteLink href="/glossary#return-to-home">return-to-home</SiteLink> altitude above the tallest trees around
            each property before takeoff.
          </p>
        </>
      ),
    },
    {
      id: "price-it-in",
      title: "How do you build crash risk into your prices?",
      tocLabel: "Price the risk in",
      body: () => (
        <>
          <p>
            Self-insuring only works if the money is there when the drone isn&apos;t. A simple way to do it: decide how
            long you want a drone to last, divide its replacement cost by the number of jobs you expect in that time, and
            treat the result as an equipment line inside every price. Add the same for <BlogLink slug="drone-battery-care">batteries and propellers</BlogLink>, which
            wear out faster. With new DJI models blocked from FCC authorization, a replacement may also cost more or take
            longer to find than when you bought the first one.
          </p>
          <p>
            The free <SiteLink href="/tools/drone-photography-pricing-calculator">drone photography pricing calculator</SiteLink>{" "}
            helps you check whether <BlogLink slug="drone-photography-pricing-guide">your current rates</BlogLink> leave room for that.
          </p>
          <ProductCallout title="Quote drone jobs with equipment and travel built in">
            <p>
              In ShootPortal, your services carry the prices you set, clients see an instant estimate with a travel fee
              from real driving distance, and an approved quote can collect a deposit. If a crash means rescheduling, you
              move the shoot from the reschedule panel and can have the client notified automatically.
            </p>
          </ProductCallout>
          <p>
            More on the business side is on the{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page.
          </p>
          <KeyTakeaways
            items={[
              <>DJI&apos;s FAQ doesn&apos;t list the US where Care Refresh is sold, as of December 16, 2026.</>,
              <>Where sold: 2 replacements in 1 year or 4 in 2 years, each with a fee, with limited flyaway use.</>,
              <>It never covered liability, which most business clients care about.</>,
              <>US pilots combine hull insurance, a spare drone, a repair fund and paid DJI repairs.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Does DJI Care Refresh cover a lost drone?",
      answerText:
        "Only as a flyaway, and only where the plan is sold. DJI's FAQ says the 1-year plan can be used once for a flyaway and the 2-year plan twice, with a replacement fee, and the aircraft must be bound to your DJI account and controller before the flight.",
      answer: (
        <p>
          Only as a flyaway, and only where the plan is sold. DJI&apos;s <Ext href={DJI_CARE}>FAQ</Ext> says the 1-year plan
          can be used once for a flyaway and the 2-year plan twice, with a replacement fee, and the aircraft must be bound
          to your DJI account and controller before the flight.
        </p>
      ),
    },
    {
      question: "Can I buy DJI Care Refresh in Canada and use it in the US?",
      answerText:
        "DJI says the plan and the product must be bought in the same country or region for the service to work normally, and drone plans aren't on its international coverage list, which only names handheld products such as Osmo and RS gimbals.",
      answer: (
        <p>
          DJI says the plan and the product must be bought in the same country or region for the service to work normally,
          and drone plans aren&apos;t on its international coverage list, which only names handheld products such as Osmo
          and RS gimbals (<Ext href={DJI_CARE}>DJI</Ext>).
        </p>
      ),
    },
    {
      question: "Is DJI Care Refresh the same as drone insurance?",
      answerText:
        "No. Care Refresh replaces or repairs your own DJI product for a fee. It doesn't pay for injury or property damage you cause, which is what liability insurance covers and what clients usually ask for.",
      answer: (
        <p>
          No. Care Refresh replaces or repairs your own DJI product for a fee. It doesn&apos;t pay for injury or property
          damage you cause, which is what liability insurance covers and what clients usually ask for. See{" "}
          <BlogLink slug="drone-insurance-for-business">drone insurance for business</BlogLink>.
        </p>
      ),
    },
    {
      question: "Can I still get my DJI drone repaired in the US?",
      answerText:
        "Yes. A US dealer describes the process as opening a service ticket on DJI's website and shipping the drone with a prepaid label, with turnaround that depends on parts. The FCC says its Covered List rules don't prohibit repairs of drones people already own.",
      answer: (
        <p>
          Yes. A US dealer describes the process as opening a service ticket on DJI&apos;s website and shipping the drone
          with a prepaid label, with turnaround that depends on parts (<Ext href={ALTITUDE_CARE_US}>Altitude Hobbies</Ext>).
          The FCC says its Covered List rules don&apos;t prohibit repairs of drones people already own (
          <Ext href={FCC_UAS_FAQ}>FCC FAQ</Ext>).
        </p>
      ),
    },
  ],
  related: ["drone-insurance-for-business", "dji-drone-ban-explained", "drone-crash-flyaway-what-to-do"],
  cta: {
    title: "Keep jobs moving when the gear doesn't cooperate.",
    body: "Clients request the shoot and see an instant estimate, you reschedule around real drive time when plans change, and finished aerials go out in a branded gallery that unlocks downloads when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

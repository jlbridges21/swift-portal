import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, SiteLink, Steps } from "@/components/blog/article-parts";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";

// Official sources (checked December 16, 2026).
const PART_107_RULE =
  "https://www.federalregister.gov/documents/2016/06/28/2016-15079/operation-and-certification-of-small-unmanned-aircraft-systems";
const ECFR_107_9 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-A/section-107.9";
const SKYWATCH_HOURLY = "https://www.skywatch.ai/us/product";
const SKYWATCH_ANNUAL = "https://www.skywatch.ai/us/annual-drone-insurance-plan";
const BWI_DRONE = "https://bwifly.com/drone-insurance/";
const GLOBAL_AERO_UAS =
  "https://www.global-aero.com/aviation-insurance-coverage/unmanned-aircraft-systems-uas-insurance/";
const VERIFLY_THIMBLE = "https://www.thimble.com/verifly-drone-insurance/";

export const article: BlogArticle = {
  slug: "drone-insurance-for-business",
  title: "Drone Business Insurance: Liability vs Hull, On-Demand vs Annual, and What Clients Ask For",
  seoTitle: "Drone Business Insurance: Coverage, Costs and COIs",
  description:
    "The FAA's 2016 Part 107 rule doesn't require insurance, but clients often do. Learn liability vs hull, on-demand vs annual, COIs and what drives your premium.",
  excerpt:
    "What drone business insurance covers and how to buy it: liability vs hull coverage, on-demand vs annual policies, certificates of insurance and additional insured requests, what affects the premium, and providers with prices only where their official pages show them. Part 107 doesn't require insurance; your clients often will.",
  category: "drone-business",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "drone business insurance",
  secondaryKeywords: [
    "drone insurance for business",
    "commercial drone insurance",
    "drone liability insurance",
    "drone hull insurance",
    "on-demand drone insurance",
    "part 107 insurance requirements",
    "drone certificate of insurance",
    "drone insurance cost",
  ],
  readingMinutes: 8,
  cover: {
    variant: "drone",
    tint: "emerald",
    label: "Business Guide",
    alt: "Illustration of a camera drone in flight on an emerald background",
  },
  quickAnswer: {
    heading: "What drone business insurance do you need?",
    points: [
      <>
        <strong>Part 107 doesn&apos;t require insurance.</strong> The FAA said in its 2016 final rule that its statutes
        don&apos;t authorize an insurance mandate, but you&apos;re still liable for damage you cause.
      </>,
      <>
        <strong>Liability is the core coverage:</strong> injury or property damage to others. Hull coverage for your own
        drone and gear is optional.
      </>,
      <>
        <strong>On-demand policies cover single flights;</strong> monthly and annual policies suit pilots who fly every
        week.
      </>,
      <>
        <strong>Clients often ask for a certificate of insurance</strong> and to be named as additional insured. Check
        both are available before you buy.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Drone business insurance</strong> usually means liability coverage, which pays for injury or damage you
        cause to other people and property, plus optional hull coverage for your own drone and equipment. The FAA
        doesn&apos;t require it for Part 107 work, but many commercial clients won&apos;t let you fly without a
        certificate of insurance.
      </p>
      <p>
        This guide explains liability vs hull, on-demand vs annual policies, what clients ask for, what drives the
        price, and where to get quotes. It is general information, not insurance advice: policies differ, so read the
        actual terms or ask a licensed agent before you buy.
      </p>
    </>
  ),
  sections: [
    {
      id: "is-insurance-required",
      title: "Is drone insurance required for a Part 107 business?",
      tocLabel: "Is it required?",
      body: () => (
        <>
          <p>
            Not by the FAA. In the{" "}
            <Ext href={PART_107_RULE}>2016 final rule that created Part 107</Ext>, the FAA addressed commenters who
            asked for mandatory liability insurance and declined, writing that its statutes &quot;do not authorize the
            agency to impose mandatory insurance requirements.&quot; The same section adds that remote pilots are
            responsible for their operations, could be held liable for any injury or damage, and should check whether
            their existing policies cover drone work.
          </p>
          <p>
            In practice, the requirement comes from elsewhere: client contracts, property managers, venues and
            sometimes state or local rules. A homeowner&apos;s or <BlogLink slug="photography-business-insurance">general business policy</BlogLink> may exclude aircraft, so
            don&apos;t assume you&apos;re covered. If you&apos;re still <BlogLink slug="how-to-get-part-107-license">getting licensed</BlogLink>, the{" "}
            <SiteLink href="/glossary#part-107">Part 107</SiteLink> glossary entry and our guide on{" "}
            <BlogLink slug="how-to-start-drone-photography-business">how to start a drone photography business</BlogLink>{" "}
            cover the rest of the setup.
          </p>
          <Callout tone="warning" title="Accidents have FAA reporting rules, insured or not">
            <p>
              Under <Ext href={ECFR_107_9}>14 CFR 107.9</Ext>, you must report to the FAA within 10 calendar days any
              operation that causes serious injury or loss of consciousness, or damage to property other than the drone
              unless repair costs (or the fair market value, if it&apos;s a total loss) don&apos;t exceed $500.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "liability-vs-hull",
      title: "What's the difference between drone liability and hull insurance?",
      tocLabel: "Liability vs hull",
      body: () => (
        <>
          <p>
            Liability and hull answer two different questions: who pays when you damage something else, and who pays
            when your own drone is damaged or lost.
          </p>
          <ComparisonTable
            caption="Drone liability vs hull coverage"
            columns={["", "Liability", "Hull (physical damage)"]}
            rows={[
              ["Covers", "Injury and property damage to others", "Your drone, and often payload and ground equipment if listed"],
              ["Who asks for it", "Clients, venues, property managers", "Nobody but you"],
              ["Typical limits", "Stated in dollars per occurrence; set by the limit you buy", "Insured value of your equipment, with a deductible"],
              ["Usually optional?", "The core of a business policy", "An add-on"],
              ["Worth it when", "Always for client work", "Your gear is expensive or hard to replace quickly"],
            ]}
            note="Limits shown are examples. BWI lists $500,000 as its minimum liability limit; SkyWatch lists liability limits from $0.5 million to $5 million."
          />
          <p>
            Hull coverage is a judgment call. I once <BlogLink slug="drone-crash-flyaway-what-to-do">lost a drone</BlogLink> when return-to-home climbed into a tree canopy, and
            that kind of loss is exactly what hull coverage exists for. Whether the premium is worth it depends on what
            your gear costs, the deductible, and whether you could absorb a replacement without missing jobs. Some
            policies also offer privacy or personal injury coverage, which matters when you fly over neighborhoods.
          </p>
        </>
      ),
    },
    {
      id: "on-demand-vs-annual",
      title: "Should you buy on-demand or annual drone insurance?",
      tocLabel: "On-demand vs annual",
      body: () => (
        <>
          <p>
            On-demand policies cover a specific flight window and are bought from an app before you fly. Monthly and
            annual policies cover every flight in the term.
          </p>
          <ComparisonTable
            caption="On-demand vs monthly vs annual drone insurance"
            columns={["", "On-demand (hourly or daily)", "Monthly", "Annual"]}
            rows={[
              ["Best for", "Occasional jobs, testing the business", "Seasonal work, changing gear", "Weekly or daily flying"],
              ["Example", "SkyWatch hourly: 1 hour to a full day", "SkyWatch monthly plan", "SkyWatch annual plan; BWI one-year policies"],
              ["Hull coverage", "Check the policy", "SkyWatch lists hull for drones and equipment", "SkyWatch lists a reduced hull rate"],
              ["Main risk", "Forgetting to buy it before a flight", "Paying more per month than annual", "Paying for months you don't fly"],
            ]}
            note={
              <>
                From <Ext href={SKYWATCH_HOURLY}>SkyWatch&apos;s hourly page</Ext>,{" "}
                <Ext href={SKYWATCH_ANNUAL}>SkyWatch&apos;s plan page</Ext> and{" "}
                <Ext href={BWI_DRONE}>BWI&apos;s drone insurance page</Ext>, checked December 16, 2026.
              </>
            }
          />
          <p>
            Once you&apos;re flying most weeks, an annual policy is usually simpler: one certificate covers every job,
            and you can&apos;t forget to activate it on a busy morning.
          </p>
        </>
      ),
    },
    {
      id: "what-clients-ask-for",
      title: "What do clients ask for: certificates of insurance and additional insured",
      tocLabel: "What clients ask for",
      body: () => (
        <>
          <p>
            Commercial clients, property managers and <BlogLink slug="construction-drone-photography">general contractors</BlogLink> often send an insurance requirement before
            the first job. Expect three requests:
          </p>
          <ul>
            <li>
              <strong>A certificate of insurance (COI).</strong> A one-page document showing your insurer, policy dates
              and limits. BWI says its certificates carry no extra charge, and notes that a certificate documents
              coverage but doesn&apos;t change the policy.
            </li>
            <li>
              <strong>Additional insured status.</strong> The client is added to your liability coverage for your work.
              SkyWatch says adding an additional insured is free and can be changed in its app; BWI says some client
              wording may need an endorsement, so send them the exact request.
            </li>
            <li>
              <strong>A minimum limit.</strong> Each client sets its own per-occurrence liability limit. Ask before
              you buy so you don&apos;t have to upgrade mid-term.
            </li>
          </ul>
          <p>
            Keep a current COI ready to send with your proposal. Agents and larger clients notice when it arrives
            before they ask. Our list of <BlogLink slug="drone-business-ideas">drone business ideas</BlogLink> notes
            that clients in almost every niche, from inspections to events, ask for proof of coverage.
          </p>
        </>
      ),
    },
    {
      id: "what-affects-cost",
      title: "How much does drone business insurance cost, and what affects it?",
      tocLabel: "What affects cost",
      body: () => (
        <>
          <p>
            Prices depend on your operation, so treat any published number as a starting point. Two official pages
            show figures:
          </p>
          <ul>
            <li>
              <Ext href={SKYWATCH_ANNUAL}>SkyWatch&apos;s plan page</Ext> shows a monthly plan at $44/month and an annual
              plan at $466/year, with liability limits from $0.5 million to $5 million; your quote depends on the
              limit and coverage you choose.
            </li>
            <li>
              <Ext href={BWI_DRONE}>BWI&apos;s drone insurance page</Ext> shows an illustrative $466 for one year of
              $500,000 liability for one drone without physical damage coverage, from a hypothetical scenario in its
              quoting portal. It says this is not a guaranteed price.
            </li>
          </ul>
          <p>BWI lists what moves the premium, and the factors are similar across insurers:</p>
          <ul>
            <li>Liability limit and any add-ons (hull, payload, ground equipment, non-owned equipment)</li>
            <li>The value of the drones and gear you insure</li>
            <li>The type of operations you fly and where</li>
            <li>Pilot experience and claims history</li>
          </ul>
          <p>
            Once you have a quote, spread the annual premium across your expected jobs and build it into your prices.
            Our <BlogLink slug="drone-photography-pricing-guide">drone photography pricing guide</BlogLink> shows how
            to add fixed costs like insurance to a per-job rate.
          </p>
        </>
      ),
    },
    {
      id: "providers",
      title: "Where can you get drone business insurance?",
      tocLabel: "Providers",
      body: () => (
        <>
          <p>A few providers with drone-specific pages, described from their official sites:</p>
          <ul>
            <li>
              <strong>SkyWatch</strong> (<Ext href={SKYWATCH_ANNUAL}>plans</Ext>): hourly, monthly and annual commercial
              drone insurance bought online or in its app, with optional hull coverage and free additional insureds.
            </li>
            <li>
              <strong>BWI</strong> (<Ext href={BWI_DRONE}>drone insurance</Ext>): online quotes for one-year policies,
              with liability from $500,000 and optional hull, payload, ground equipment and non-owned equipment
              coverage, subject to underwriting.
            </li>
            <li>
              <strong>Global Aerospace</strong> (<Ext href={GLOBAL_AERO_UAS}>UAS insurance</Ext>): coverage for single
              drones or fleets, including payload and ground equipment and privacy risks, with hourly liability through
              the SkyWatch app and underwriters for larger needs.
            </li>
            <li>
              <strong>Verifly</strong>: its site now redirects to Thimble, which{" "}
              <Ext href={VERIFLY_THIMBLE}>says it no longer offers drone coverage through the Verifly app</Ext>. Older
              guides that recommend Verifly are out of date.
            </li>
          </ul>
          <p>
            Brokers and agents who write aviation policies can also compare several insurers for you, which helps once
            you need higher limits, several drones or unusual work.
          </p>
        </>
      ),
    },
    {
      id: "how-to-buy",
      title: "How to buy drone business insurance: a checklist",
      tocLabel: "Buying checklist",
      body: (ctx) => (
        <>
          <Steps
            items={[
              {
                title: "Ask your best clients what they require",
                body: "Minimum liability limit, additional insured wording, and whether they need the COI before each job or once a year.",
              },
              {
                title: "List your equipment and its replacement value",
                body: "Drones, batteries, cameras, controllers and spares. This decides whether hull coverage is worth it and at what value.",
              },
              {
                title: "Get at least two quotes for the same limits",
                body: "Compare like for like: the liability limit, the deductible, what counts as covered equipment and any exclusions.",
              },
              {
                title: "Read the exclusions",
                body: "Check how the policy treats flights over people, at night, beyond visual line of sight, and outside the US.",
              },
              {
                title: "Save the COI where you can send it in seconds",
                body: "Request a certificate for each client who needs one, and renew before the policy end date.",
              },
            ]}
          />
          <ProductCallout title="Build the premium into every quote, then run the job in one place">
            <p>
              The <SiteLink href="/drone-business-management-software">drone business management software</SiteLink>{" "}
              in ShootPortal quotes jobs with your services and a travel fee by driving distance, schedules around drive
              time, and delivers photos and video with a payment link on the same project.
            </p>
          </ProductCallout>
          <Callout tone="note" title="Not insurance advice">
            <p>
              This guide is general information, checked against the sources linked above on December 16, 2026. Coverage,
              exclusions and prices depend on the policy and your state. Read the policy and talk to a licensed insurance
              agent before you rely on it.
            </p>
          </Callout>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Quote your next drone job with travel and costs built in"
            body={
              <>
                Set your services and travel fee once, send quotes clients can approve and pay from a link, and deliver
                the footage from the same project.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do I need insurance to fly a drone commercially under Part 107?",
      answerText:
        "Not by FAA rule. In the 2016 Part 107 final rule, the FAA said its statutes don't authorize it to require insurance. Clients, venues and some state or local rules may require it, and you are liable for damage you cause either way.",
      answer: (
        <p>
          Not by FAA rule. In the 2016 Part 107 final rule, the FAA said its statutes don&apos;t authorize it to require
          insurance. Clients, venues and some state or local rules may require it, and you are liable for damage you
          cause either way.
        </p>
      ),
    },
    {
      question: "How much liability coverage does a drone business need?",
      answerText:
        "Whatever your clients require: each sets its own per-occurrence limit, so ask your largest clients before you buy. BWI lists $500,000 as its minimum liability limit, and SkyWatch offers limits from $0.5 million to $5 million.",
      answer: (
        <p>
          Whatever your clients require: each sets its own per-occurrence limit, so ask your largest clients before
          you buy. BWI lists $500,000 as its minimum liability limit, and SkyWatch offers limits
          from $0.5 million to $5 million.
        </p>
      ),
    },
    {
      question: "Does drone liability insurance cover my own drone?",
      answerText:
        "No. Liability covers injury and damage to others. Damage to or loss of your own drone needs hull (physical damage) coverage, usually an add-on with a deductible. BWI notes that a liability-only quote does not insure your own drone.",
      answer: (
        <p>
          No. Liability covers injury and damage to others. Damage to or loss of your own drone needs hull (physical
          damage) coverage, usually an add-on with a deductible. BWI notes that a liability-only quote does not insure
          your own drone.
        </p>
      ),
    },
    {
      question: "What is a certificate of insurance for a drone business?",
      answerText:
        "A one-page document from your insurer showing your policy, dates and limits, which clients ask for before you fly their site. It proves coverage but doesn't change the policy; adding a client as additional insured is a separate request.",
      answer: (
        <p>
          A one-page document from your insurer showing your policy, dates and limits, which clients ask for before you
          fly their site. It proves coverage but doesn&apos;t change the policy; adding a client as additional insured
          is a separate request.
        </p>
      ),
    },
    {
      question: "Is on-demand drone insurance enough for a business?",
      answerText:
        "It can be while you fly occasionally, since you pay only for the hours or days you fly. Once you fly most weeks, monthly or annual coverage is usually simpler, and one certificate covers every job without activating a policy each time.",
      answer: (
        <p>
          It can be while you fly occasionally, since you pay only for the hours or days you fly. Once you fly most
          weeks, monthly or annual coverage is usually simpler, and one certificate covers every job without activating
          a policy each time.
        </p>
      ),
    },
  ],
  related: ["how-to-start-drone-photography-business", "drone-business-ideas", "drone-photography-pricing-guide"],
  cta: {
    title: "Price insurance into every drone quote, then deliver from one place.",
    body: "Set your services and travel fees once, send quotes clients approve and pay from a link, and deliver photos and video on the same project. One plan, and ShootPortal takes 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

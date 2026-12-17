import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, KeyTakeaways, SiteLink } from "@/components/blog/article-parts";
import { ChecklistCard } from "@/components/blog/business-diagrams";
import { ProductCallout } from "@/components/blog/conversion-parts";

const THUMBTACK_AERIAL = "https://www.thumbtack.com/p/aerial-photography-prices";
const THUMBTACK_PHOTO = "https://www.thumbtack.com/p/photographer-prices";
const THUMBTACK_RE = "https://www.thumbtack.com/p/real-estate-photography-prices";
const HOMEGUIDE_ROOF = "https://homeguide.com/costs/drone-roof-inspection-cost";
const ANGI_ROOF = "https://www.angi.com/articles/drone-roof-inspection-cost.htm";
const FAA_PILOT = "https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot";
const FAA_REGISTER = "https://www.faa.gov/uas/getting_started/register_drone";
const FAA_LAANC = "https://www.faa.gov/uas/getting_started/laanc";
const PART_107_RULE =
  "https://www.federalregister.gov/documents/2016/06/28/2016-15079/operation-and-certification-of-small-unmanned-aircraft-systems";

export const article: BlogArticle = {
  slug: "how-much-does-drone-photography-cost",
  title: "How Much Does Drone Photography Cost? Prices for Homes, Land and Businesses",
  seoTitle: "How Much Does Drone Photography Cost? 2026 Prices",
  description:
    "Drone photography costs $233 to $475 per job, about $333 on average, per Thumbtack. See prices by job type, what a fair quote includes and red flags.",
  excerpt:
    "A plain-language guide for agents, homeowners and businesses hiring a drone photographer: sourced price ranges by job type, what makes a quote higher or lower, what a fair quote should include, the questions to ask a pilot and the red flags to watch for.",
  category: "pricing-payments",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "how much does drone photography cost",
  secondaryKeywords: [
    "drone photography cost",
    "cost of aerial photography",
    "aerial photography cost",
    "cost of drone photography",
    "drone photographer prices",
    "how much is a drone photographer",
    "drone real estate photography cost",
  ],
  readingMinutes: 7,
  cover: {
    variant: "pricetag",
    tint: "teal",
    label: "Cost Guide",
    alt: "Illustration of a price tag beside a drone on a teal background",
  },
  quickAnswer: {
    heading: "How much does drone photography cost?",
    points: [
      <>
        <strong>About $233 to $475 per job, averaging $333</strong>, or $102 to $367 per hour, per Thumbtack&apos;s
        national figures.
      </>,
      <>
        <strong>Listing aerials:</strong> about $150 to $250 in Thumbtack&apos;s real estate examples, less when added
        to a photo shoot.
      </>,
      <>
        <strong>Video, commercial and inspections cost more:</strong> an edited real estate clip around $400 to $450; a
        drone roof inspection $120 to $600.
      </>,
      <>
        <strong>Price depends on</strong> deliverables, editing, travel, airspace, property size and usage rights.
      </>,
      <>
        <strong>Hire a pilot with a Part 107 certificate</strong> and liability insurance, and get the quote in writing.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>How much does drone photography cost?</strong> In the US, most drone photography jobs cost about $233 to
        $475, with an average around $333, or $102 to $367 per hour, according to Thumbtack&apos;s national price data.
        Simple real estate aerials added to a photo shoot often cost less, while edited video, commercial property and
        inspections cost more.
      </p>
      <p>
        This guide is for the person hiring: a listing agent, a homeowner, a builder or a business owner. It shows the
        published prices with their sources, explains what moves a quote up or down, lists what a fair quote should
        include, and gives the questions to ask before you book a pilot.
      </p>
    </>
  ),
  sections: [
    {
      id: "prices-by-job",
      title: "How much does drone photography cost by type of job?",
      tocLabel: "Prices by job type",
      body: () => (
        <>
          <p>
            Prices depend heavily on what you need. These are the published figures we could find, with the source for
            each. Single-provider examples show what one pro charges, not an average.
          </p>
          <ComparisonTable
            caption="Published drone photography prices by type of job"
            columns={["Job", "Published price", "Source"]}
            rows={[
              [
                "Aerial photography, per job",
                "$233 to $475 (average $333)",
                <span key="c1">
                  <Ext href={THUMBTACK_PHOTO}>Thumbtack photographer prices</Ext>, national
                </span>,
              ],
              [
                "Aerial photography, per hour",
                "$102 to $367 (average $125)",
                <span key="c2">
                  <Ext href={THUMBTACK_PHOTO}>Thumbtack photographer prices</Ext>, national
                </span>,
              ],
              [
                "Aerial photography, national range",
                "$180 to $377 (low $114, high $708)",
                <span key="c3">
                  <Ext href={THUMBTACK_AERIAL}>Thumbtack aerial guide</Ext>, national
                </span>,
              ],
              [
                "Real estate aerials added to a photo shoot",
                "+$150",
                <span key="c4">
                  <Ext href={THUMBTACK_RE}>Thumbtack real estate guide</Ext>, one pro
                </span>,
              ],
              [
                "Eight edited residential drone photos",
                "$200",
                <span key="c5">
                  <Ext href={THUMBTACK_RE}>Thumbtack real estate guide</Ext>, one pro
                </span>,
              ],
              [
                <>Real estate <BlogLink slug="how-much-to-charge-for-real-estate-video">video</BlogLink>, 60 to 90 seconds, edited</>,
                "$400 to $450",
                <span key="c6">
                  <Ext href={THUMBTACK_AERIAL}>Thumbtack aerial guide</Ext>, one pro
                </span>,
              ],
              [
                <><BlogLink slug="commercial-drone-photography-pricing">Commercial job</BlogLink> with multiple buildings</>,
                "Can exceed $2,000",
                <span key="c7">
                  <Ext href={THUMBTACK_PHOTO}>Thumbtack photographer prices</Ext>
                </span>,
              ],
              [
                <BlogLink key="ri" slug="drone-roof-inspection-pricing">Drone roof inspection</BlogLink>,
                "$150 to $600 (most about $375)",
                <span key="c8">
                  <Ext href={HOMEGUIDE_ROOF}>HomeGuide</Ext>
                </span>,
              ],
              [
                "Drone roof inspection",
                "$120 to $600 typical",
                <span key="c9">
                  <Ext href={ANGI_ROOF}>Angi</Ext>
                </span>,
              ],
            ]}
            note="Thumbtack pages last updated October 28, 2026, checked December 16, 2026. HomeGuide and Angi figures as published, checked October 15, 2026."
          />
          <p>
            Thumbtack&apos;s two pages report slightly different national ranges, which is normal for marketplace data.
            Read both as &quot;a few hundred dollars for a typical job,&quot; and expect your local market to differ.
            Thumbtack also notes that some pilots charge about $50 to $70 for each extra hour once a shoot runs past 90
            minutes.
          </p>
        </>
      ),
    },
    {
      id: "price-drivers",
      title: "What affects the cost of aerial photography?",
      tocLabel: "What affects the price",
      body: () => (
        <>
          <p>
            Two quotes for the &quot;same&quot; drone job can differ by hundreds of dollars. Usually it&apos;s because
            they don&apos;t include the same things.
          </p>
          <ul>
            <li>
              <strong>Deliverables.</strong> Ten edited photos, unlimited photos and a finished video are very different
              amounts of work. A finished video adds hours of editing.
            </li>
            <li>
              <strong>Bundling.</strong> Aerials added to a real estate photo shoot cost less than a separate drone trip,
              because the photographer is already there.
            </li>
            <li>
              <strong>Property size and complexity.</strong> Acreage, several buildings or a large commercial site take
              more flights and more editing.
            </li>
            <li>
              <strong>Travel.</strong> Many pilots charge a travel fee by distance beyond a free zone. Rural land often
              means a longer drive.
            </li>
            <li>
              <strong>Airspace.</strong> Near airports, a pilot needs <BlogLink slug="laanc-explained">FAA authorization</BlogLink>. The FAA&apos;s{" "}
              <Ext href={FAA_LAANC}>LAANC</Ext> system often approves requests quickly, but some sites take longer to
              authorize, which affects scheduling and sometimes price.
            </li>
            <li>
              <strong>Timing.</strong> Twilight shoots, rush delivery and weekend work usually cost extra.
            </li>
            <li>
              <strong>Usage.</strong> Business ads and long-term commercial use may be priced higher than a single home
              listing.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "fair-quote",
      title: "What should a fair drone photography quote include?",
      tocLabel: "What a fair quote includes",
      body: () => (
        <>
          <p>
            A fair quote is written, itemized and specific enough that you could compare it with another pilot&apos;s.
            Before you approve one, check that it covers:
          </p>
          <ChecklistCard
            groups={[
              {
                title: "What you get",
                items: [
                  "Number of edited photos, or unlimited",
                  "Video length and whether music is licensed",
                  "File sizes and how files are delivered",
                  "Turnaround time",
                ],
              },
              {
                title: "What it costs",
                items: [
                  "Each item priced, with travel on its own line",
                  "Any deposit and when the balance is due",
                  "Revision rounds included and the cost of more",
                  "Cancellation and weather rescheduling terms",
                ],
              },
              {
                title: "What you can do with it",
                items: [
                  "Who may use the images (you, your brokerage, the seller)",
                  "Whether ads or print use are included",
                ],
              },
            ]}
          />
          <ProductCallout title="Quotes with the travel fee already built in">
            <p>
              Photographers who use ShootPortal can let you request a shoot online and see a preliminary estimate from
              their prices, including the travel fee by driving distance. You approve the quote and pay any deposit
              from a link, without creating an account.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "questions-to-ask",
      title: "What should you ask a drone photographer before hiring?",
      tocLabel: "Questions to ask",
      body: () => (
        <>
          <ol>
            <li>
              <strong>Do you hold a <BlogLink slug="how-to-get-part-107-license">Part 107 Remote Pilot Certificate</BlogLink>?</strong> In the US, flying a drone for business
              requires one, according to the{" "}
              <Ext href={FAA_PILOT}>FAA</Ext>. It&apos;s reasonable to ask to see it. The glossary explains{" "}
              <SiteLink href="/glossary#part-107">Part 107</SiteLink> in plain language.
            </li>
            <li>
              <strong>Is the drone <BlogLink slug="how-to-register-drone-faa">registered</BlogLink>?</strong> Drones flown under Part 107 must be{" "}
              <Ext href={FAA_REGISTER}>registered with the FAA</Ext>.
            </li>
            <li>
              <strong>Do you carry <BlogLink slug="drone-insurance-for-business">liability insurance</BlogLink>?</strong> The FAA said in its{" "}
              <Ext href={PART_107_RULE}>2016 Part 107 rule</Ext> that it can&apos;t require insurance, so ask. Request a
              certificate of insurance if your brokerage, HOA or business requires one.
            </li>
            <li>
              <strong>Is the property in <BlogLink slug="drone-airspace-classes">controlled airspace</BlogLink>, and who handles the authorization?</strong> The pilot
              should check before confirming a date.
            </li>
            <li>
              <strong>Can I see recent work like mine?</strong> Real estate, land, commercial and inspection work all look
              different.
            </li>
            <li>
              <strong>What happens if the weather is bad?</strong> Ask who decides and whether rescheduling costs extra.
            </li>
          </ol>
          <Callout tone="note" title="Not legal advice">
            <p>
              Drone rules change. For the current requirements, check the FAA&apos;s pages linked above or ask the pilot
              which rules apply to your site.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "red-flags",
      title: "What are the red flags when hiring a drone photographer?",
      tocLabel: "Red flags",
      body: () => (
        <>
          <ul>
            <li>They can&apos;t or won&apos;t show a Part 107 certificate.</li>
            <li>No insurance, or vague answers about what it covers.</li>
            <li>A price far below everyone else&apos;s with no clear list of deliverables.</li>
            <li>No written quote, or a quote without terms for weather, revisions or usage.</li>
            <li>Promises to fly anywhere, anytime, including over crowds or near airports, with no mention of rules.</li>
            <li>A portfolio with no aerial work like yours.</li>
          </ul>
          <p>
            Selling a home? Ask the seller to clear the roof, driveway and yard before the flight. The checklist on{" "}
            <BlogLink slug="how-to-prepare-home-for-real-estate-photos">how to prepare a home for real estate photos</BlogLink>{" "}
            covers drone prep too.
          </p>
        </>
      ),
    },
    {
      id: "for-pilots",
      title: "Are you a pilot setting your own prices?",
      tocLabel: "For pilots",
      body: () => (
        <>
          <p>
            This page is written for clients. If you&apos;re the one quoting, the guide to{" "}
            <BlogLink slug="real-estate-drone-photography-pricing">real estate drone photography pricing</BlogLink>{" "}
            covers add-ons, video, land and travel from the pilot&apos;s side, and the free{" "}
            <SiteLink href="/tools/drone-photography-pricing-calculator">drone photography pricing calculator</SiteLink>{" "}
            turns your own hours and costs into a price. Just getting started? Read{" "}
            <BlogLink slug="how-to-start-drone-photography-business">how to start a drone photography business</BlogLink>,
            or see the tools on the{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page.
          </p>
          <KeyTakeaways
            items={[
              <>Thumbtack puts a typical drone job at $233 to $475, about $333 on average.</>,
              <>Listing aerials added to a photo shoot cost less; video, commercial and inspections cost more.</>,
              <>Deliverables, editing, travel, airspace and usage drive the price.</>,
              <>A fair quote is written and itemized, with travel, revisions and weather terms.</>,
              <>Hire a Part 107 certified pilot with insurance, and ask about airspace before booking.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How much does a drone photographer charge per hour?",
      answerText:
        "Thumbtack's national data puts aerial photography at $102 to $367 per hour, with an average of about $125. Many pilots quote per job instead, and some add about $50 to $70 per extra hour once a shoot runs past 90 minutes.",
      answer: (
        <p>
          Thumbtack&apos;s national data puts aerial photography at $102 to $367 per hour, with an average of about $125.
          Many pilots quote per job instead, and some add about $50 to $70 per extra hour once a shoot runs past 90
          minutes.
        </p>
      ),
    },
    {
      question: "How much do drone photos for a house listing cost?",
      answerText:
        "Thumbtack's real estate guide lists pros adding aerials to a photo shoot for $150, selling eight edited drone photos for $200 and unlimited aerials for $249. Prices vary by market and by what's included.",
      answer: (
        <p>
          Thumbtack&apos;s real estate guide lists pros adding aerials to a photo shoot for $150, selling eight edited drone
          photos for $200 and unlimited aerials for $249. Prices vary by market and by what&apos;s included.
        </p>
      ),
    },
    {
      question: "Does a drone photographer need a license?",
      answerText:
        "Yes, for paid work in the US. The FAA requires a Remote Pilot Certificate under Part 107 to fly a drone for business, and the drone must be registered. Ask to see the certificate before you book.",
      answer: (
        <p>
          Yes, for paid work in the US. The FAA requires a Remote Pilot Certificate under Part 107 to fly a drone for
          business, and the drone must be registered. Ask to see the certificate before you book.
        </p>
      ),
    },
    {
      question: "Why do some drone photographers charge a travel fee?",
      answerText:
        "Driving time and mileage are real costs, especially for rural land and sites outside the pilot's usual area. Many pilots include a free zone and charge by distance beyond it. A fair quote shows the travel fee on its own line.",
      answer: (
        <p>
          Driving time and mileage are real costs, especially for rural land and sites outside the pilot&apos;s usual
          area. Many pilots include a free zone and charge by distance beyond it. A fair quote shows the travel fee on its
          own line.
        </p>
      ),
    },
    {
      question: "Is drone photography cheaper as part of a real estate photo package?",
      answerText:
        "Usually. When the same photographer shoots the ground photos and the aerials, there's one trip and one edit, so the drone add-on costs less than booking a separate drone-only visit.",
      answer: (
        <p>
          Usually. When the same photographer shoots the ground photos and the aerials, there&apos;s one trip and one edit,
          so the drone add-on costs less than booking a separate drone-only visit.
        </p>
      ),
    },
  ],
  related: ["real-estate-drone-photography-pricing", "how-to-prepare-home-for-real-estate-photos", "drone-photography-pricing-guide"],
  cta: {
    title: "Send clients a drone quote with travel already included.",
    body: "Let clients request a flight online and see an instant estimate from your prices, with travel by driving distance, then approve and pay the deposit from one link. ShootPortal takes 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

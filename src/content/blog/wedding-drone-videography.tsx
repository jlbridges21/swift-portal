import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  KeyTakeaways,
  SiteLink,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

// Official sources (checked December 16, 2026).
const FAA_OVER_PEOPLE = "https://www.faa.gov/uas/commercial_operators/operations_over_people";
const ECFR_107_39 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.39";
const ECFR_107_29 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.29";
const FAA_REMOTE_ID = "https://www.faa.gov/uas/getting_started/remote_id";
const NPS_UAS = "https://www.nps.gov/articles/uncrewed-aircraft-in-the-national-parks.htm";
const THUMBTACK_WEDDING_VIDEO = "https://www.thumbtack.com/p/wedding-videography-prices";
const DRONE_U = "https://www.thedroneu.com/?p=42749";

export const article: BlogArticle = {
  slug: "wedding-drone-videography",
  title: "Wedding drone videography pricing and FAA rules for events",
  seoTitle: "Wedding Drone Videography: Pricing and FAA Rules",
  description:
    "Drone U's event examples run $150 to $350 an hour, and Part 107 limits flying over guests. See how to price wedding aerials, plan the shots and fly legally.",
  excerpt:
    "How to price wedding drone videography as an add-on, a subcontract for a videographer or a standalone package, with published rate examples; the shots couples want; and the FAA rules that matter at a wedding: flying over guests, open-air assemblies and Remote ID, twilight and night flights, airspace, and venue and park rules.",
  category: "drone-business",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-04",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "wedding drone videography",
  secondaryKeywords: [
    "wedding drone videography cost",
    "drone wedding video price",
    "wedding drone footage",
    "can you fly a drone at a wedding",
    "drone at wedding rules",
    "wedding aerial video",
    "drone wedding package",
  ],
  readingMinutes: 7,
  cover: {
    variant: "media",
    tint: "rose",
    label: "Guide",
    alt: "Illustration of video frames and a play button on a rose background",
  },
  quickAnswer: {
    heading: "What do you need to know about wedding drone videography?",
    points: [
      <>
        <strong>It&apos;s usually sold as an add-on</strong> to a wedding film, or subcontracted by a videographer, for
        venue, ceremony-setting and getaway aerials.
      </>,
      <>
        <strong>Published examples:</strong> Drone U lists event coverage at $150 to $350 an hour (illustrative), and one
        videographer on Thumbtack lists drone footage as a $500 wedding add-on.
      </>,
      <>
        <strong>Guests aren&apos;t participants.</strong> Part 107 bars flying over people unless the flight meets an
        operations over people category, and sustained flight over a crowd needs Remote ID compliance.
      </>,
      <>
        <strong>Sunset and reception flights</strong> need anti-collision lighting visible for 3 statute miles.
      </>,
      <>
        <strong>Get venue permission in writing,</strong> and expect no-drone rules at national parks and many other
        venues.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Wedding drone videography</strong> adds aerial shots of the venue, the ceremony setting, the couple and
        the getaway to a wedding film, and it&apos;s usually priced as an add-on to a videography package or as a day rate
        when a videographer hires a pilot. Paid wedding flights fall under the FAA&apos;s Part 107, which limits flying
        over guests and sets rules for flights after sunset.
      </p>
      <p>
        Weddings are a common <BlogLink slug="drone-business-ideas">second niche</BlogLink> for real estate and event pilots, and they&apos;re unforgiving: one shot at
        each moment, a crowd on the ground and a venue with its own rules. This guide covers how to price wedding aerials
        with the published numbers that exist, the shot list couples want, and the FAA rules that come up at almost every
        wedding.
      </p>
      <Callout tone="note" title="Rules change">
        <p>
          This guide is based on FAA.gov, the eCFR and NPS.gov as of December 2026. Check the linked official pages before
          you rely on any rule here. Not legal advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "pricing",
      title: "How much should you charge for wedding drone videography?",
      tocLabel: "Pricing",
      body: () => (
        <>
          <p>
            No survey reports a typical price for wedding drone coverage on its own. These are the published numbers that
            come closest; treat them as reference points, not a rate card.
          </p>
          <ComparisonTable
            caption="Published reference points for wedding aerial pricing"
            columns={["What", "Published figure", "Source"]}
            rows={[
              [
                "Hiring a videographer (any type)",
                "National average about $570 to $1,251",
                <span key="t1">
                  <Ext href={THUMBTACK_WEDDING_VIDEO}>Thumbtack</Ext>, updated Oct. 28, 2026. Consumer data.
                </span>,
              ],
              [
                "Drone footage as a wedding add-on",
                "$500 (one Bay Area company's listed price)",
                <span key="t2">
                  <Ext href={THUMBTACK_WEDDING_VIDEO}>Thumbtack</Ext>. A single example, not an average.
                </span>,
              ],
              [
                "Event coverage, hourly",
                "$150 to $350 an hour; half day $500, full day $800 (examples)",
                <span key="t3">
                  <Ext href={DRONE_U}>Drone U</Ext>, May 30, 2026. Illustrative operator rates.
                </span>,
              ],
              [
                "Wedding videography deposit",
                "Often averages 50 percent",
                <span key="t4">
                  <Ext href={THUMBTACK_WEDDING_VIDEO}>Thumbtack</Ext>, updated Oct. 28, 2026.
                </span>,
              ],
            ]}
          />
          <h3>Three ways to sell wedding aerials</h3>
          <ComparisonTable
            caption="Wedding drone pricing models"
            columns={["Model", "How it works", "Watch out for"]}
            rows={[
              ["Add-on to your own film", "A fixed price added to your videography package", "Editing time to cut aerials into the film"],
              ["Subcontract for a videographer", "A day or half-day rate; you deliver raw or lightly edited clips", "Who owns the footage and who talks to the couple"],
              ["Standalone aerial package", "Aerial clips and stills delivered as their own set", "Couples comparing you with full videographers"],
            ]}
          />
          <p>
            Whatever the model, price from your time: travel, the venue walk-through, the hours you&apos;re on site,
            editing and delivery, plus a share of equipment and <BlogLink slug="drone-insurance-for-business">insurance</BlogLink>. Add a twilight or night line if you fly the
            exit or reception, and a travel fee for distant venues. For the wider picture, see{" "}
            <BlogLink slug="drone-videography-pricing">drone videography pricing</BlogLink> and the{" "}
            <BlogLink slug="videography-pricing-guide">videography pricing guide</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "shot-list",
      title: "What drone shots do couples want at a wedding?",
      tocLabel: "Shot list",
      body: () => (
        <>
          <p>
            Most wedding aerials come from a handful of moments. Plan each one with the planner and the main videographer
            so you&apos;re never flying over the guests.
          </p>
          <ComparisonTable
            caption="Wedding drone shot list"
            columns={["Shot", "When", "How to keep it legal and calm"]}
            rows={[
              ["Venue establishing shots", "Before guests arrive", "Fly the grounds while they're empty"],
              ["Ceremony setting", "Before seating, or a wide from the side", "Shoot from beside the crowd, not above it"],
              ["Couple portraits", "Portrait session", "Fly beside and in front of the couple, not over them"],
              ["Large group photo", "Between ceremony and reception", "Shoot from in front at an angle, not hovering overhead"],
              ["Getaway or exit", "End of the night", "Twilight and night lighting rules apply"],
              ["Reception exterior", "Dusk", "Lighted venue from a distance, no flight over the party"],
            ]}
          />
          <p>
            Keep flights short during the ceremony itself, or skip them. Prop noise carries during vows, and many
            officiants and planners will ask you to stay grounded. Agree on that before the day, not during it.
          </p>
        </>
      ),
    },
    {
      id: "faa-rules",
      title: "Can you legally fly a drone at a wedding? The FAA rules",
      tocLabel: "FAA rules",
      body: () => (
        <>
          <p>
            Yes, with care. A paid wedding flight is a commercial operation under Part 107. These rules come up at nearly
            every wedding.
          </p>
          <h3>Flying over guests</h3>
          <p>
            Under <Ext href={ECFR_107_39}>14 CFR 107.39</Ext>, you may fly over a person only if they&apos;re directly
            participating in the operation, under a covered structure or inside a stationary vehicle, or if the flight
            meets one of the operations over people categories. Wedding guests aren&apos;t participants. The FAA&apos;s{" "}
            <Ext href={FAA_OVER_PEOPLE}>operations over people page</Ext> explains the four categories; Categories 1, 2 and
            4 require Remote ID compliance for sustained flight over open-air assemblies, and Category 3 can&apos;t fly over
            open-air assemblies at all. The FAA says sustained flight includes hovering above a crowd, flying back and forth
            over it, or circling above it. A brief, one-time transit that&apos;s incidental to a point-to-point flight
            unrelated to the gathering doesn&apos;t count.
          </p>
          <p>
            Some consumer guides still say you need a waiver to fly over people at a wedding. Under the current rule, the
            question is whether your aircraft and flight meet a category; if they don&apos;t, plan the shots so you never
            fly over guests. <BlogLink slug="drone-operations-over-people">Drone operations over people</BlogLink> explains
            how each category works, and{" "}
            <BlogLink slug="remote-id-drone-requirements">Remote ID drone requirements</BlogLink> covers compliance. The
            FAA&apos;s <Ext href={FAA_REMOTE_ID}>Remote ID page</Ext> says registered drones, including those flown for
            business, must comply.
          </p>
          <h3>Sunset exits and receptions</h3>
          <p>
            <Ext href={ECFR_107_29}>14 CFR 107.29</Ext> requires anti-collision lighting visible for at least 3 statute
            miles during civil twilight and at night, and night flight requires a knowledge test or training completed
            after April 6, 2021. You may dim the lighting for safety but not turn it off. See{" "}
            <BlogLink slug="part-107-night-flying-rules">Part 107 night flying rules</BlogLink>.
          </p>
          <h3>Airspace, venues and parks</h3>
          <ul>
            <li>
              <strong>Airspace:</strong> venues near airports may need authorization, usually through{" "}
              <BlogLink slug="laanc-explained">LAANC</BlogLink>. Check for temporary flight restrictions on the day.
            </li>
            <li>
              <strong>Venue permission:</strong> get it in writing, with any areas or times you must avoid. Many venues
              have their own drone policy or insurance requirements.
            </li>
            <li>
              <strong>National parks:</strong> the NPS says its 2014 policy memo, which has superintendents prohibit
              launching, landing or operating uncrewed aircraft on park lands and waters, is{" "}
              <Ext href={NPS_UAS}>still in force with a few exceptions</Ext>. Check the specific park, and see{" "}
              <BlogLink slug="fly-drone-national-parks">flying a drone in national parks</BlogLink>. State and local parks
              and beaches set their own rules.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "booking-and-contract",
      title: "What should a wedding drone booking and contract cover?",
      tocLabel: "Booking and contract",
      body: () => (
        <>
          <p>
            Weddings are booked months ahead and can&apos;t be rescheduled, so the contract carries more weight than on a
            listing shoot. Cover these points:
          </p>
          <ul>
            <li>
              <strong>Deposit and balance:</strong> a <SiteLink href="/glossary#deposit">deposit</SiteLink> to hold the
              date and when the balance is due. See{" "}
              <BlogLink slug="photography-deposit-and-cancellation-policy">photography deposit and cancellation policy</BlogLink>.
            </li>
            <li>
              <strong>No-fly contingency:</strong> what happens if <BlogLink slug="drone-wind-limits">weather, wind</BlogLink>, airspace, a TFR or the venue prevents
              flying. Many pilots swap aerials for extra ground coverage or refund the drone portion.
            </li>
            <li>
              <strong>Safety authority:</strong> the pilot decides whether a flight is safe and legal, and can stop at any
              time.
            </li>
            <li>
              <strong>Deliverables and turnaround:</strong> clips, stills, edited film, and when they arrive.
            </li>
            <li>
              <strong>Usage:</strong> whether you may use the footage in your portfolio.
            </li>
          </ul>
          <p>
            Have a lawyer in your state review your contract; the{" "}
            <BlogLink slug="photography-contract-template">photography contract template</BlogLink> is a starting point.
          </p>
        </>
      ),
    },
    {
      id: "delivery-and-review",
      title: "How do you deliver wedding drone footage and handle revisions?",
      tocLabel: "Delivery and revisions",
      body: () => (
        <>
          <p>
            Couples and planners watch the film more closely than any listing client. Give them <BlogLink slug="how-to-share-videos-with-clients">one place to review</BlogLink>, so
            feedback doesn&apos;t arrive as a long email with vague timestamps, and keep the download for when the balance
            is paid.
          </p>
          <ProductCallout title="Book the date, take the deposit and collect timestamped feedback on the film" href="/how-it-works">
            <p>
              In ShootPortal, couples send a request and see an instant estimate from your prices, with travel by driving
              distance. They approve the estimate online, and a deposit can be collected on approval. Upload your own
              contract as a PDF and send a login-free link to e-sign it (there are no contract templates). Deliver the film
              for <SiteLink href="/video-review-approval-software">video review</SiteLink>: the couple leaves timestamped
              comments, you upload new versions, and they approve each deliverable. Downloads can stay locked until the
              project is Delivered. See{" "}
              <SiteLink href="/photography-booking-software">booking software</SiteLink> for the request and scheduling
              side.
            </p>
          </ProductCallout>
          <KeyTakeaways
            items={[
              <>Sell aerials as an add-on, a subcontract day rate or a standalone package, priced from your time.</>,
              <>Guests aren&apos;t participants: plan shots beside the crowd, not over it.</>,
              <>Sustained flight over an open-air assembly needs a qualifying category and Remote ID compliance.</>,
              <>Sunset and night flights need 3-statute-mile anti-collision lighting.</>,
              <>Write a no-fly contingency and the deposit terms into the contract.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do I need a Part 107 certificate to fly at a wedding?",
      answerText:
        "Yes, if you're paid or flying for a business. The FAA treats that as a Part 107 operation, so you need a Remote Pilot Certificate and a drone registered for Part 107.",
      answer: (
        <p>
          Yes, if you&apos;re paid or flying for a business. The FAA treats that as a Part 107 operation, so you need a
          <BlogLink slug="how-to-get-part-107-license">Remote Pilot Certificate</BlogLink> and a drone registered for Part 107.
        </p>
      ),
    },
    {
      question: "Can a drone fly over wedding guests?",
      answerText:
        "Only if the flight meets one of the FAA's operations over people categories (or the guests are under a covered structure or in a stationary vehicle). Sustained flight over an open-air assembly also requires Remote ID compliance, and Category 3 can't fly over one at all.",
      answer: (
        <p>
          Only if the flight meets one of the FAA&apos;s <Ext href={FAA_OVER_PEOPLE}>operations over people</Ext>{" "}
          categories (or the guests are under a covered structure or in a stationary vehicle). Sustained flight over an
          open-air assembly also requires Remote ID compliance, and Category 3 can&apos;t fly over one at all.
        </p>
      ),
    },
    {
      question: "How much do pilots charge for wedding drone footage?",
      answerText:
        "There's no national average. One videographer on Thumbtack lists drone footage as a $500 wedding add-on, and Drone U's illustrative event rates run $150 to $350 an hour. Price from your own time and costs.",
      answer: (
        <p>
          There&apos;s no national average. One videographer on <Ext href={THUMBTACK_WEDDING_VIDEO}>Thumbtack</Ext> lists
          drone footage as a $500 wedding add-on, and <Ext href={DRONE_U}>Drone U</Ext>&apos;s illustrative event rates run
          $150 to $350 an hour. Price from your own time and costs.
        </p>
      ),
    },
    {
      question: "Can I fly the sparkler exit after dark?",
      answerText:
        "Under Part 107, yes, if you completed the knowledge test or training after April 6, 2021, and the drone has anti-collision lighting visible for at least 3 statute miles (14 CFR 107.29). You still can't fly over the guests lining the exit unless a category allows it.",
      answer: (
        <p>
          Under Part 107, yes, if you completed the knowledge test or training after April 6, 2021, and the drone has
          anti-collision lighting visible for at least 3 statute miles (<Ext href={ECFR_107_29}>14 CFR 107.29</Ext>). You
          still can&apos;t fly over the guests lining the exit unless a category allows it.
        </p>
      ),
    },
    {
      question: "Can I fly a drone at a wedding in a national park?",
      answerText:
        "Generally no. The NPS says its policy prohibiting launching, landing or operating uncrewed aircraft on park lands and waters is still in force with a few exceptions. Check the specific park's rules.",
      answer: (
        <p>
          Generally no. The <Ext href={NPS_UAS}>NPS</Ext> says its policy prohibiting launching, landing or operating
          uncrewed aircraft on park lands and waters is still in force with a few exceptions. Check the specific
          park&apos;s rules.
        </p>
      ),
    },
  ],
  related: ["drone-operations-over-people", "drone-videography-pricing", "videography-pricing-guide"],
  cta: {
    title: "Book the wedding, collect the deposit, deliver the film for review.",
    body: "Couples request a date and see an instant estimate, approve and pay the deposit online, then leave timestamped comments on the film before downloads unlock.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

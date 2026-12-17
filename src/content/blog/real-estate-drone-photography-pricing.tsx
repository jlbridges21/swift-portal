import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  InlineCta,
  KeyTakeaways,
  SiteLink,
} from "@/components/blog/article-parts";
import { ChecklistCard, SampleEstimate } from "@/components/blog/business-diagrams";
import { FreeResourceCallout } from "@/components/blog/free-resource-callout";

const THUMBTACK_RE = "https://www.thumbtack.com/p/real-estate-photography-prices";
const THUMBTACK_AERIAL = "https://www.thumbtack.com/p/aerial-photography-prices";
const THUMBTACK_PHOTO = "https://www.thumbtack.com/p/photographer-prices";
const DRONE_U = "https://www.thedroneu.com/?p=42749";
const FAA_LAANC = "https://www.faa.gov/uas/getting_started/laanc";
const FAA_AIRSPACE = "https://www.faa.gov/uas/commercial_operators/part_107_airspace_authorizations";

export const article: BlogArticle = {
  slug: "real-estate-drone-photography-pricing",
  title: "Real Estate Drone Photography Pricing: What to Charge for Listing Aerials",
  seoTitle: "Real Estate Drone Photography Pricing: Rates and Add-Ons",
  description:
    "Thumbtack lists real estate drone work from $150 as an add-on to $249 for unlimited aerials. See sourced rates, an example add-on menu and a calculator.",
  excerpt:
    "What real estate drone work sells for, with every number sourced and dated: aerials as an add-on versus a standalone job, photo versus video, land and commercial listings, travel and airspace time, and an example add-on menu you can adapt.",
  category: "pricing-payments",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "real estate drone photography pricing",
  secondaryKeywords: [
    "real estate aerial photography pricing",
    "drone real estate photography pricing",
    "drone real estate photography cost",
    "real estate drone photography rates",
    "how much to charge for real estate drone photos",
    "drone add-on pricing real estate",
    "commercial drone photography pricing",
  ],
  readingMinutes: 9,
  cover: {
    variant: "drone",
    tint: "indigo",
    label: "Pricing Guide",
    alt: "Illustration of a drone above a house with a price tag on an indigo background",
  },
  quickAnswer: {
    heading: "What should you charge for real estate drone photography?",
    points: [
      <>
        <strong>As an add-on to a photo shoot:</strong> Thumbtack lists pros adding aerials for $150 and selling eight
        edited drone shots for $200.
      </>,
      <>
        <strong>Unlimited aerials or a small package:</strong> $249 on Thumbtack; Drone U&apos;s example is $300 for 20
        photos and a short video.
      </>,
      <>
        <strong>Aerial video:</strong> $400 to $450 for a 60 to 90 second edited real estate clip (Thumbtack), $600 for a
        video package (Drone U example).
      </>,
      <>
        <strong>Land and commercial:</strong> quote per project. One pro&apos;s commercial packages start at $400, and
        multi-structure jobs can pass $2,000.
      </>,
      <>
        <strong>Charge travel and airspace work on their own lines</strong> so the package price stays the same across
        your area.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Real estate drone photography pricing</strong> usually runs from about $150 as an add-on to a listing
        shoot to $200 to $300 for an aerial package, with edited aerial video around $400 to $600. Those
        figures come from Thumbtack&apos;s 2026 cost guides and Drone U&apos;s pricing guide, and land, acreage and
        commercial listings are quoted higher, per project.
      </p>
      <p>
        I&apos;m Jackson, a <BlogLink slug="how-to-get-part-107-license">Part 107 pilot</BlogLink> and real estate photographer on the Gulf Coast of Alabama. This guide shows the
        published numbers with their sources, then how to turn them into a price for each kind of listing: aerials as an
        add-on or on their own, photos or video, large lots and commercial property, travel and airspace time, and what
        to put in the package. For drone pricing beyond real estate (inspections, events, mapping), see{" "}
        <BlogLink slug="drone-photography-pricing-guide">how much to charge for drone photography</BlogLink>.
      </p>
    </>
  ),
  sections: [
    {
      id: "published-rates",
      title: "How much does real estate drone photography cost?",
      tocLabel: "Published rates",
      body: () => (
        <>
          <p>
            There is no national survey of real estate drone rates. What exists is a few consumer price guides that quote
            individual pros, and pilot-training sites with example rate cards. Treat these as reference points, not a
            market average.
          </p>
          <ComparisonTable
            caption="Published real estate drone and aerial prices by source"
            columns={["Service", "Published price", "Source"]}
            rows={[
              [
                "Aerials added to a basic photo shoot",
                "+$150 (on a $250 shoot)",
                <span key="r1">
                  <Ext href={THUMBTACK_RE}>Thumbtack real estate guide</Ext>, one pro&apos;s example
                </span>,
              ],
              [
                "Eight retouched residential drone shots",
                "$200",
                <span key="r2">
                  <Ext href={THUMBTACK_RE}>Thumbtack real estate guide</Ext>, one pro
                </span>,
              ],
              [
                "Unlimited aerial images",
                "$249",
                <span key="r3">
                  <Ext href={THUMBTACK_RE}>Thumbtack real estate guide</Ext>, one pro
                </span>,
              ],
              [
                "20 edited photos plus a short marketing video",
                "$300",
                <span key="r4">
                  <Ext href={DRONE_U}>Drone U pricing guide</Ext> (May 30, 2026), illustrative
                </span>,
              ],
              [
                "60 to 90 second real estate video, edited",
                "$400 to $450",
                <span key="r5">
                  <Ext href={THUMBTACK_AERIAL}>Thumbtack aerial guide</Ext>, one pro
                </span>,
              ],
              [
                "Real estate video package (fly, edit, deliver)",
                "$600",
                <span key="r6">
                  <Ext href={DRONE_U}>Drone U</Ext>, illustrative
                </span>,
              ],
              [
                "Commercial real estate packages",
                "From $400",
                <span key="r7">
                  <Ext href={THUMBTACK_RE}>Thumbtack real estate guide</Ext>, one pro
                </span>,
              ],
              [
                "Commercial job with multiple structures",
                "Can exceed $2,000",
                <span key="r8">
                  <Ext href={THUMBTACK_PHOTO}>Thumbtack photographer prices</Ext>
                </span>,
              ],
              [
                "Aerial photography in general, per job",
                "$233 to $475 (average $333)",
                <span key="r9">
                  <Ext href={THUMBTACK_PHOTO}>Thumbtack photographer prices</Ext>, national range
                </span>,
              ],
            ]}
            note="Thumbtack pages last updated October 28, 2026; all prices checked December 16, 2026. Single-provider examples are not averages."
          />
          <p>
            Two patterns stand out. Listing aerials sell in a tight band, roughly $150 to $300, because agents compare
            them with the cost of the whole photo package. Video and commercial work spread out much more, because scope
            does. Drone U is clear that its numbers are illustrative, not recommended rates. To turn your own hours and
            costs into a price, run the free{" "}
            <SiteLink href="/tools/drone-photography-pricing-calculator">drone photography pricing calculator</SiteLink>.
          </p>
        </>
      ),
    },
    {
      id: "add-on-vs-standalone",
      title: "Should drone photos be an add-on or a standalone service?",
      tocLabel: "Add-on vs standalone",
      body: () => (
        <>
          <p>
            Most residential aerials are sold as an add-on to ground photography, and that changes how you price them.
            You&apos;re already on site, already driving, already editing the listing. The real cost of the add-on is the
            extra flight time, the extra edits and the extra risk.
          </p>
          <ComparisonTable
            caption="Pricing drone work as an add-on or on its own"
            columns={["", "Add-on to a photo package", "Drone-only job"]}
            rows={[
              ["Who buys it", "Listing agents ordering photos", "Agents with their own photographer, land sellers, builders"],
              ["What you charge for", "Extra flight time and editing", "The whole trip: travel, setup, flight, editing, admin"],
              ["Travel", "Already covered by the photo job", "Charge it in full"],
              ["Published examples", "$150 add-on (one Thumbtack pro)", "None found; aerial packages run $200 to $300"],
              ["Pricing risk", "Underpricing because it feels small", "Losing to bundled photographers on price"],
            ]}
            note="Price ranges from the sources in the table above."
          />
          <p>
            A simple rule: a drone-only job should cost noticeably more than the add-on, because the client is paying
            for a trip you weren&apos;t making anyway. Many photographers also set a minimum price for drone-only work.
            The <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink>{" "}
            covers building aerials into tiered listing packages.
          </p>
        </>
      ),
    },
    {
      id: "photo-vs-video",
      title: "How should you price aerial photos versus aerial video?",
      tocLabel: "Photos vs video",
      body: () => (
        <>
          <p>
            Aerial stills and aerial video take about the same time in the air. The difference is the edit. Stills need
            color, verticals and sometimes <BlogLink slug="sky-replacement-real-estate">sky work</BlogLink>; video needs clip selection, stabilization checks, color matching,
            music and an export for each format the agent wants.
          </p>
          <ul>
            <li>
              <strong>Aerial photos:</strong> price by the set (for example 5, 10 or unlimited) rather than per image.
              Agents compare sets, and unlimited stops a per-image debate.
            </li>
            <li>
              <strong>Aerial video clips:</strong> a few unedited or lightly edited clips the agent can drop into their own
              video. Cheaper than a finished film, and easy to add.
            </li>
            <li>
              <strong>Finished aerial video:</strong> price the edit separately in your head and state the length, <BlogLink slug="royalty-free-music-real-estate-video">music
              licensing</BlogLink> and revision rounds. Thumbtack&apos;s example of $400 to $450 for a 60 to 90 second edited clip is
              a useful reference point.
            </li>
            <li>
              <strong>Vertical versions:</strong> a 9:16 cut for social is a separate export and often a separate edit.
              Charge for it as its own add-on.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "land-and-commercial",
      title: "How do you price drone photography for land, acreage and commercial listings?",
      tocLabel: "Land and commercial",
      body: () => (
        <>
          <p>
            <BlogLink slug="commercial-drone-photography-pricing">Large lots and commercial property</BlogLink> break a flat package. There are more angles to capture, more flight time,
            more coordination with owners or tenants, and often a longer edit. Quote these per project.
          </p>
          <ul>
            <li>
              <strong>Acreage and land:</strong> agents want boundaries, access roads, water and nearby landmarks. Ask
              for the parcel size and whether they want boundary lines drawn on photos, then price the flight and the
              graphics work. If you add line overlays, say they are approximate unless they come from a survey.
            </li>
            <li>
              <strong>Commercial listings:</strong> more structures, parking, signage and context shots. Thumbtack lists
              one pro&apos;s commercial packages from $400 and notes multi-structure jobs above $2,000.
            </li>
            <li>
              <strong>Mapping or orthomosaics:</strong> a different service. The only public per-acre figure we found is
              Drone U&apos;s illustrative $5 to $20 per acre. Don&apos;t sell survey-grade accuracy unless you&apos;re
              qualified to.
            </li>
          </ul>
          <Callout tone="note" title="Usage rights matter more on commercial work">
            <p>
              Brokers and owners may use <BlogLink slug="commercial-real-estate-photography">commercial aerials</BlogLink> in ads and leasing materials for years. Say on the quote who
              can use the images and for what, and price wider usage accordingly.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "travel-and-airspace",
      title: "How much should you charge for travel and airspace authorization?",
      tocLabel: "Travel and airspace",
      body: () => (
        <>
          <p>
            Travel and airspace are the two costs that vary most from listing to listing, so keep them off the package
            price and on their own lines.
          </p>
          <h3>Travel</h3>
          <p>
            Charge by driving distance beyond a free zone, either per mile or by distance tiers, with a maximum for far
            sites. On an add-on, travel is usually covered by the photo job. On a drone-only job, charge it in full.
          </p>
          <h3>Airspace authorization</h3>
          <p>
            Many listings sit in{" "}
            <BlogLink slug="drone-airspace-classes">controlled airspace near airports</BlogLink>. Under <BlogLink slug="how-to-get-part-107-license">Part 107</BlogLink> you need an
            authorization to fly there. The FAA&apos;s <Ext href={FAA_LAANC}>LAANC</Ext> system gives near real-time
            approvals in many areas below the published altitude limits, and its further coordination requests can ask
            for more, with at least 72 hours&apos; notice. Where LAANC isn&apos;t available, the{" "}
            <Ext href={FAA_AIRSPACE}>Part 107 airspace authorization</Ext> process through FAA DroneZone takes longer, so
            you may need to book the shoot further out. <BlogLink slug="laanc-explained">LAANC explained</BlogLink> shows a
            request step by step.
          </p>
          <ul>
            <li>Check airspace when the request comes in, before you confirm a date.</li>
            <li>
              Add a small planning fee for sites that need an authorization request, or build it into your controlled
              airspace price.
            </li>
            <li>Say on the quote what happens if authorization is denied: ground-only photos, a new date or a refund.</li>
          </ul>
          <p>
            New to the term? The glossary explains <SiteLink href="/glossary#laanc">LAANC</SiteLink> in plain language.
            Rules change, so check the FAA&apos;s current guidance before you quote a site near an airport.
          </p>
        </>
      ),
    },
    {
      id: "what-to-include",
      title: "What should a real estate drone package include?",
      tocLabel: "What to include",
      body: () => (
        <>
          <p>
            A clear package prevents most pricing arguments. Write down what the agent gets, and what costs extra.
          </p>
          <ChecklistCard
            groups={[
              {
                title: "Deliverables",
                items: [
                  "Number of edited aerial photos, or unlimited",
                  "Video length, music and number of revision rounds",
                  "File sizes: MLS-size and full-size",
                  "Turnaround time",
                ],
              },
              {
                title: "Terms",
                items: [
                  "Weather policy: who decides, and how rescheduling works",
                  "What happens if airspace authorization is denied",
                  "Usage rights for the agent, the brokerage and the seller",
                  "Travel fee rule and service area",
                ],
              },
            ]}
          />
          <p>
            Prep matters too. Aerials show the roof, driveway and yard, so send the seller a checklist before the flight;
            the guide on{" "}
            <BlogLink slug="how-to-prepare-home-for-real-estate-photos">how to prepare a home for real estate photos</BlogLink>{" "}
            has one you can copy.
          </p>
          <p>
            For the shots and heights that make up an aerial set, see these <BlogLink slug="real-estate-drone-photography-tips">real estate drone photography tips</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "example-menu",
      title: "What does a real estate drone add-on menu look like?",
      tocLabel: "Example add-on menu",
      body: (ctx) => (
        <>
          <p>
            Here is an example menu built inside the published ranges above. It is an illustration, not a
            recommendation: set your own numbers from your costs and your market.
          </p>
          <ComparisonTable
            caption="Example real estate drone menu (illustrative prices, not market rates)"
            columns={["Item", "Example price", "Notes"]}
            rows={[
              ["Aerial photos, add-on (up to 10)", "$150", "Added to a ground photo package"],
              ["Unlimited aerial photos, add-on", "$200", "Same flight, more frames"],
              ["Drone-only aerial package", "$275", "Includes travel within the free zone"],
              ["Aerial video clips (3 to 5, lightly edited)", "$125", "For the agent's own video"],
              ["Edited aerial video, 60 to 90 seconds", "$425", "Licensed music, one revision round"],
              ["Vertical social cut", "$75", "9:16 export from the same footage"],
              ["Twilight aerials", "$150", "Second visit or extended stay"],
              ["Land or commercial", "Quote", "Per project, usage stated"],
              ["Controlled airspace planning", "$25", "Sites needing an authorization request"],
            ]}
            note="Example numbers only. Run your own with the calculator."
          />
          <Figure caption="A sample listing estimate with a drone add-on, a travel fee by driving distance and a deposit. Illustrative numbers, not market rates.">
            <SampleEstimate
              title="Listing media: 14 Dune Crest Drive"
              client="Harbor Realty"
              depositPercent={25}
              lines={[
                { label: "Listing photos: 30 edited images", detail: "Interior, exterior, MLS and full size", amount: 225 },
                { label: "Aerial photos add-on", detail: "Up to 10 edited aerials", amount: 150 },
                { label: "Edited aerial video, 60 seconds", detail: "Licensed music, one revision round", amount: 425 },
                { label: "Travel fee (38 miles)", detail: "25 to 50 mile tier, driving distance", amount: 40 },
              ]}
            />
          </Figure>
          <FreeResourceCallout
            tool="drone-pricing"
            note="Enter your flight time, editing hours, travel and overhead to see what each item on your menu should cost."
          />
          <p>
            I started ShootPortal partly because a free instant quote on my own website set me apart from other local
            photographers. A menu like this one, with clear items and prices, is what makes an instant quote possible.
          </p>
          <InlineCta
            trialDays={ctx.trialDays}
            title="Quote drone add-ons in seconds, with travel built in"
            body="ShootPortal turns your menu into a request form with an instant estimate, including travel by driving distance, then takes the deposit when the agent approves your proposal."
          />
          <p>
            See what else it handles for pilots on the{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page.
          </p>
        </>
      ),
    },
    {
      id: "client-side",
      title: "What do clients expect to pay?",
      tocLabel: "The client's view",
      body: () => (
        <>
          <p>
            Agents and sellers usually compare your drone price with what they&apos;ve paid before and with the whole
            listing package. If you&apos;re writing for them or want to share a plain-language explainer, the guide to{" "}
            <BlogLink slug="how-much-does-drone-photography-cost">how much drone photography costs</BlogLink> covers
            prices from the buyer&apos;s side, what a fair quote includes and what to ask a pilot.
          </p>
          <KeyTakeaways
            items={[
              <>Published listing aerials cluster around $150 to $300; edited video runs about $400 to $600.</>,
              <>Price add-ons by the extra flight and edit time; price drone-only jobs for the whole trip.</>,
              <>Price photo sets and video separately, and charge vertical cuts as their own item.</>,
              <>Quote land and commercial listings per project, with usage rights stated.</>,
              <>Keep travel and airspace planning on their own lines, and say what happens if a flight can&apos;t go ahead.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How much do real estate drone photos cost?",
      answerText:
        "Thumbtack's real estate photography guide lists individual pros adding aerials to a shoot for $150, selling eight edited drone shots for $200 and unlimited aerials for $249. Drone U's illustrative example is $300 for 20 photos and a short video. Commercial and land listings are usually quoted per project.",
      answer: (
        <p>
          Thumbtack&apos;s real estate photography guide lists individual pros adding aerials to a shoot for $150, selling
          eight edited drone shots for $200 and unlimited aerials for $249. Drone U&apos;s illustrative example is $300 for
          20 photos and a short video. Commercial and land listings are usually quoted per project.
        </p>
      ),
    },
    {
      question: "Should I charge per photo or per package for drone shots?",
      answerText:
        "Per package or per set usually works better for listings. Agents compare packages, and a set such as up to 10 aerials or unlimited avoids per-image debates. Per-image pricing can make sense for a single hero shot added to a ground shoot.",
      answer: (
        <p>
          Per package or per set usually works better for listings. Agents compare packages, and a set such as up to 10
          aerials or unlimited avoids per-image debates. Per-image pricing can make sense for a single hero shot added to a
          ground shoot.
        </p>
      ),
    },
    {
      question: "How much should I charge for real estate drone video?",
      answerText:
        "Thumbtack's aerial guide quotes one pro at $400 to $450 for a 60 to 90 second edited real estate video, and Drone U uses $600 as an example video package. State the length, music licensing and revision rounds on the quote, because editing is where video time grows.",
      answer: (
        <p>
          Thumbtack&apos;s aerial guide quotes one pro at $400 to $450 for a 60 to 90 second edited real estate video, and
          Drone U uses $600 as an example video package. State the length, music licensing and revision rounds on the
          quote, because editing is where video time grows.
        </p>
      ),
    },
    {
      question: "Do I need FAA authorization to fly real estate listings near an airport?",
      answerText:
        "If the property is in controlled airspace, yes. Part 107 pilots request authorization through LAANC, which gives near real-time approvals in many areas, or through FAA DroneZone where LAANC isn't available. Check the FAA's current guidance for each site before you confirm the shoot.",
      answer: (
        <p>
          If the property is in controlled airspace, yes. Part 107 pilots request authorization through LAANC, which gives
          near real-time approvals in many areas, or through FAA DroneZone where LAANC isn&apos;t available. Check the
          FAA&apos;s current guidance for each site before you confirm the shoot.
        </p>
      ),
    },
    {
      question: "Should drone-only jobs cost more than a drone add-on?",
      answerText:
        "Usually, yes. An add-on rides on a trip and an edit you were already doing. A drone-only job carries its own travel, setup and admin, so many pilots set a higher price or a minimum for it.",
      answer: (
        <p>
          Usually, yes. An add-on rides on a trip and an edit you were already doing. A drone-only job carries its own
          travel, setup and admin, so many pilots set a higher price or a minimum for it.
        </p>
      ),
    },
  ],
  related: ["drone-photography-pricing-guide", "how-much-does-drone-photography-cost", "real-estate-photography-pricing-guide"],
  cta: {
    title: "Turn your drone menu into instant quotes agents can approve.",
    body: "Add your aerial add-ons once, set travel by driving distance, and let agents see an instant estimate, then approve your proposal and pay the deposit without a call. ShootPortal takes 0% of your payments.",
    secondaryHref: "/pricing",
    secondaryLabel: "See pricing",
  },
};

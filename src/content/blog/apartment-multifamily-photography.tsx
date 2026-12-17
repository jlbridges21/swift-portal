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

const FAIR_HOUSING_ADS = "https://www.law.cornell.edu/cfr/text/24/100.75";
const ECFR_107_39 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.39";
const FAA_OOP = "https://www.faa.gov/uas/commercial_operators/operations_over_people";
const FAA_LAANC = "https://www.faa.gov/uas/getting_started/laanc";

export const article: BlogArticle = {
  slug: "apartment-multifamily-photography",
  title: "Apartment and multifamily photography: shooting units and amenities at scale",
  seoTitle: "Apartment photography: units and amenities at scale",
  description:
    "Apartment photography is shot per floor plan, not per unit, and fair housing rules cover the people in it. Get a shot list, scheduling plan and pricing model.",
  excerpt:
    "Apartment communities buy photos in volume: every floor plan, every amenity, the leasing office, aerials of the community, and refreshes after renovations. This guide covers who buys multifamily photography, how to shoot units and amenities efficiently, fair housing and drone rules, naming and delivery at scale, and how to price it.",
  category: "real-estate-photography",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-23",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "apartment photography",
  secondaryKeywords: [
    "multifamily photography",
    "apartment complex photography",
    "apartment community photography",
    "property management photography",
    "apartment amenity photography",
    "multifamily real estate photography",
    "apartment photography pricing",
  ],
  readingMinutes: 8,
  cover: {
    variant: "folders",
    tint: "emerald",
    label: "Guide",
    alt: "Illustration of organized folders representing apartment units on an emerald background",
  },
  quickAnswer: {
    heading: "How do you photograph an apartment community?",
    points: [
      <>
        <strong>Shoot by floor plan, not by unit:</strong> one finished, vacant or model unit per floor plan, plus the
        views that differ by building or floor.
      </>,
      <>
        <strong>Amenities sell the community:</strong> pool, fitness, clubhouse, coworking, dog park, parking and the
        leasing office.
      </>,
      <>
        <strong>Fair housing applies:</strong> housing ads can&apos;t use photographs that signal a preference for or
        against a protected group.
      </>,
      <>
        <strong>Aerials need planning</strong> around residents, cars and nearby airports.
      </>,
      <>
        <strong>Deliver in folders by floor plan and amenity,</strong> and price by floor plan count plus amenities, or by
        the day.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Apartment photography</strong> for multifamily communities is shot by floor plan and amenity rather than
        by unit: one well-prepared unit for each floor plan, every shared space, the exterior and aerials, delivered so a
        leasing team can find any photo in seconds. The client is a property manager, owner or developer who needs the
        same set on their own website and every rental listing site.
      </p>
      <p>
        It&apos;s a volume niche. One community can have a dozen floor plans and a long list of amenities, and a
        management company can have many communities that need refreshes after renovations or a change of ownership.
        The work rewards a photographer who can plan, schedule and deliver at scale, and sometimes run a second shooter.
      </p>
    </>
  ),
  sections: [
    {
      id: "who-buys",
      title: "Who buys apartment and multifamily photography?",
      tocLabel: "Who buys it",
      body: () => (
        <>
          <ComparisonTable
            caption="Multifamily photography buyers and what they need"
            columns={["Buyer", "What they need", "How often"]}
            rows={[
              ["Property management company", "Floor plans, amenities and exteriors for leasing sites and listings", "New communities, renovations, refreshes"],
              ["Owner or investor", "Photos and aerials for refinancing, sale or investor reports", "Around transactions"],
              ["Developer", "Construction progress, model units, grand opening set", "Through lease-up"],
              ["Leasing or marketing agency", "Lifestyle and amenity shoots for campaigns", "Campaign by campaign"],
              ["Investment sales broker", "Full property package for the offering", "When a community sells"],
            ]}
          />
          <p>
            The best relationship is with a regional manager or marketing director who oversees several communities. Win
            one community, deliver cleanly and on time, and ask for the next. For developers, the work overlaps with{" "}
            <BlogLink slug="new-construction-photography">new construction photography</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "shot-list",
      title: "What shots does an apartment community need?",
      tocLabel: "Shot list",
      body: () => (
        <>
          <p>Build the shot list from the community&apos;s floor plan list and amenity list, then add exteriors.</p>
          <ComparisonTable
            caption="Apartment photography shot list"
            columns={["Area", "Shots", "Notes"]}
            rows={[
              ["Each floor plan", "Living, kitchen, dining, each bedroom, each bath, closet, balcony, washer and dryer", "Use a model or freshly turned unit; note finish level if it varies"],
              ["Views", "From balconies or windows on a high floor, by building or side", "Only if the view is typical of that floor plan; label it"],
              ["Amenities", "Pool, fitness, clubhouse, coworking, package room, dog park, grills, playground", "Shoot each from 2 or 3 angles; morning for pools"],
              ["Leasing office", "Entrance, lounge, tour start point", "Often the first impression on a tour"],
              ["Exteriors", "Entrance and signage, buildings, courtyards, parking and garages, landscaping", "Sun on the main facades; twilight for signage"],
              ["Aerials", "Community overview, location context, nearby roads and retail", "Plan around residents and cars"],
              ["Neighborhood", "Nearby parks, retail, transit", "Optional, but leasing teams use them"],
            ]}
          />
          <p>
            For pool decks and outdoor spaces, see{" "}
            <BlogLink slug="photograph-pools-outdoor-amenities">photographing pools and outdoor amenities</BlogLink>.
            Many communities also want floor plan drawings; those are a separate deliverable, covered in{" "}
            <BlogLink slug="how-to-make-floor-plans-real-estate">how to make real estate floor plans</BlogLink> (see the{" "}
            <SiteLink href="/glossary#floor-plan">floor plan</SiteLink> glossary entry).
          </p>
        </>
      ),
    },
    {
      id: "scale",
      title: "How do you shoot units and amenities at scale?",
      tocLabel: "Shooting at scale",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Get the unit list a week ahead",
                body: "Ask the manager for one ready unit per floor plan, with unit numbers, keys or codes, and whether each is vacant, a model or occupied.",
              },
              {
                title: "Order the day by light",
                body: "Amenities and exteriors when the sun is on them, units in the middle of the day, signage and clubhouse at twilight.",
              },
              {
                title: "Group units by building",
                body: "Walk the property in a loop. Moving gear between buildings is where the day disappears.",
              },
              {
                title: "Use the same angles for every floor plan",
                body: "A consistent set (living from the entry, kitchen from the living room, bedroom from the door) makes the gallery feel like one community and speeds editing.",
              },
              {
                title: "Shoot a slate for each unit",
                body: "One frame of the unit number or a note card before each unit, so files can be sorted by floor plan later.",
              },
              {
                title: "Split the work on large communities",
                body: "One photographer on units, one on amenities and exteriors. See how much to pay a second shooter and how to brief them.",
              },
            ]}
          />
          <p>
            For pay rates and briefs, see{" "}
            <BlogLink slug="how-much-to-pay-second-shooter">how much to pay a second shooter</BlogLink> and{" "}
            <BlogLink slug="manage-multiple-photographers-one-account">managing several photographers in one account</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "fair-housing-drone",
      title: "What rules apply to people and drones at apartment communities?",
      tocLabel: "Fair housing and drones",
      body: () => (
        <>
          <p>
            <strong>Fair housing.</strong> Federal rules make it unlawful to publish housing ads that use words,
            photographs or illustrations conveying that dwellings are available or not available to particular groups
            because of race, color, religion, sex, handicap, familial status or national origin (
            <Ext href={FAIR_HOUSING_ADS}>24 CFR 100.75</Ext>). Lifestyle shoots with models are common in multifamily
            marketing, so let the client&apos;s marketing team choose the casting and get signed releases from everyone
            identifiable. For residents who happen to be at the pool or gym, wait, reframe or remove them.
          </p>
          <p>
            <strong>Drones.</strong> Communities are full of people and moving cars. <BlogLink slug="drone-operations-over-people">Flying over people</BlogLink> is restricted by{" "}
            <Ext href={ECFR_107_39}>14 CFR 107.39</Ext> unless the aircraft and operation qualify under one of the FAA&apos;s{" "}
            <Ext href={FAA_OOP}>operations over people categories</Ext>. Many suburban communities also sit near airports,
            so check airspace and request a <Ext href={FAA_LAANC}>LAANC authorization</Ext> when needed. Fly early, keep
            off to the side of pool decks and parking lots, and ask the manager to tell residents a drone will be up.
          </p>
          <Callout tone="note" title="Not legal advice">
            <p>
              Fair housing and FAA rules change and have state and local layers. Check the official pages and the
              client&apos;s compliance team before a lifestyle shoot or a flight over an occupied community.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "delivery",
      title: "How should you deliver apartment photos at scale?",
      tocLabel: "Delivery",
      body: () => (
        <>
          <p>
            A leasing team will pull photos for a website, several listing sites, ads and printed material. Make that easy:
          </p>
          <ul>
            <li>
              <strong>Folders by floor plan and amenity,</strong> for example &quot;2BR-B2 Maple&quot;, &quot;Amenities -
              Pool&quot;, &quot;Exteriors&quot;, &quot;Aerials&quot;.
            </li>
            <li>
              <strong>File names that sort,</strong> such as community-floorplan-room-number.
            </li>
            <li>
              <strong>Two sizes:</strong> full resolution for print and a web size for listing sites.
            </li>
            <li>
              <strong>One link for the whole team,</strong> so the regional manager, leasing office and agency all pull
              from the same place.
            </li>
          </ul>
          <ProductCallout title="Schedule the team and deliver one organized gallery per community">
            <p>
              In ShootPortal, assign photographers to each project and see every shoot on one calendar colored by
              assignee. Upload into folders in the Media Library, then share a folder link (view or download, with
              optional expiry) or invite the client&apos;s team by email. Clients download full-size or MLS-size files, or
              a ZIP of everything. If you pay a team, Team pay can calculate per-shoot, per-service, hourly or percentage
              pay and produce pay statements; it doesn&apos;t move money.
            </p>
          </ProductCallout>
          <p>
            More on team tools: <SiteLink href="/team-scheduling-and-pay">team scheduling and pay</SiteLink>.
          </p>
        </>
      ),
    },
    {
      id: "pricing",
      title: "How much should you charge for apartment photography?",
      tocLabel: "Pricing",
      body: () => (
        <>
          <p>
            No public survey of multifamily photography rates turned up in our research, so build the quote from time
            and scope. Three common structures:
          </p>
          <ComparisonTable
            caption="Apartment photography pricing structures"
            columns={["Structure", "How it works", "Best for"]}
            rows={[
              ["Per floor plan + amenities", "A price per floor plan shot, plus a price per amenity area and exteriors", "Communities with a clear list; easy to compare"],
              ["Day rate", "Half or full day on site, editing priced per final image", "Large or unclear scopes; lifestyle shoots"],
              ["Portfolio agreement", "Set prices for every community a manager sends, with refresh rates", "Management companies with many properties"],
            ]}
          />
          <p>
            Add aerials, <BlogLink slug="twilight-real-estate-photography">twilight</BlogLink>, video and floor plan drawings as separate lines, and charge travel for distant
            communities; the free{" "}
            <SiteLink href="/tools/photography-travel-fee-calculator">travel fee calculator</SiteLink> helps there. The{" "}
            <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink> covers
            cost-plus pricing in detail.
          </p>
          <KeyTakeaways
            items={[
              <>Shoot one ready unit per floor plan, every amenity, exteriors and aerials.</>,
              <>Order the day by light and building, with consistent angles for every floor plan.</>,
              <>Follow fair housing ad rules for people and the FAA rules for flights over residents.</>,
              <>Deliver in folders by floor plan and amenity, in print and web sizes, from one link.</>,
              <>Price per floor plan and amenity, by the day, or with a portfolio agreement.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do I need to photograph every apartment unit?",
      answerText:
        "No. Communities usually need one ready unit per floor plan, because units of the same floor plan look the same. Shoot extra units only when finishes or views differ, and label those photos so renters aren't misled.",
      answer: (
        <p>
          No. Communities usually need one ready unit per floor plan, because units of the same floor plan look the same.
          Shoot extra units only when finishes or views differ, and label those photos so renters aren&apos;t misled.
        </p>
      ),
    },
    {
      question: "Can I photograph an occupied apartment?",
      answerText:
        "Only with the resident's and manager's permission, and it's rarely worth it. Ask for a vacant, freshly turned or model unit for each floor plan. If you must shoot an occupied unit, remove personal items, photos and anything with a name on it.",
      answer: (
        <p>
          Only with the resident&apos;s and manager&apos;s permission, and it&apos;s rarely worth it. Ask for a vacant,
          freshly turned or model unit for each floor plan. If you must shoot an occupied unit, remove personal items,
          photos and anything with a name on it.
        </p>
      ),
    },
    {
      question: "How long does it take to photograph an apartment community?",
      answerText:
        "It depends on floor plans and amenities. A small community with a few floor plans can fit in half a day; a large one with many floor plans, amenities, aerials and twilight can take a full day or two photographers. Get the floor plan and amenity list before you quote.",
      answer: (
        <p>
          It depends on floor plans and amenities. A small community with a few floor plans can fit in half a day; a large
          one with many floor plans, amenities, aerials and twilight can take a full day or two photographers. Get the floor
          plan and amenity list before you quote.
        </p>
      ),
    },
    {
      question: "Are people allowed in apartment marketing photos?",
      answerText:
        "Yes, but housing ads can't use photographs that signal a preference for or against a protected group under federal fair housing rules. Use signed releases, let the client's marketing team decide on casting, and keep residents out of shots unless they've agreed.",
      answer: (
        <p>
          Yes, but housing ads can&apos;t use photographs that signal a preference for or against a protected group under
          federal fair housing rules. Use signed releases, let the client&apos;s marketing team decide on casting, and keep
          residents out of shots unless they&apos;ve agreed.
        </p>
      ),
    },
    {
      question: "How often do apartment communities need new photos?",
      answerText:
        "Whenever something visible changes: renovated units, a new amenity, new ownership or a new management company, and when photos start to look dated next to competing communities. Offer refresh pricing so the client comes back to you.",
      answer: (
        <p>
          Whenever something visible changes: renovated units, a new amenity, new ownership or a new management company,
          and when photos start to look dated next to competing communities. Offer refresh pricing so the client comes
          back to you.
        </p>
      ),
    },
  ],
  related: ["manage-multiple-photographers-one-account", "photograph-pools-outdoor-amenities", "commercial-real-estate-photography"],
  cta: {
    title: "Run multifamily shoots with your team on one calendar.",
    body: "Assign photographers to each community, deliver organized folders the whole leasing team can download from, and track team pay per shoot, all on the same projects.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

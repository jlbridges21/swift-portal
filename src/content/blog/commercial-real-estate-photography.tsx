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

const THUMBTACK_RE = "https://www.thumbtack.com/p/real-estate-photography-prices";
const FAA_LAANC = "https://www.faa.gov/uas/getting_started/laanc";
const FAA_OOP = "https://www.faa.gov/uas/commercial_operators/operations_over_people";
const ECFR_107_39 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.39";

export const article: BlogArticle = {
  slug: "commercial-real-estate-photography",
  title: "Commercial real estate photography: offices, retail and industrial",
  seoTitle: "Commercial real estate photography: office, retail, more",
  description:
    "Commercial real estate photography is priced by scope, and Thumbtack lists CRE drone packages from $400. Get shot lists by property type and a quote template.",
  excerpt:
    "Commercial property is a different job from a home listing: different buyers, longer shot lists, access and tenant logistics, drone work over busy sites, and a license that has to cover years of marketing. This guide covers what offices, retail and industrial properties need, how to plan the shoot, and how to quote it.",
  category: "real-estate-photography",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-19",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "commercial real estate photography",
  secondaryKeywords: [
    "commercial property photography",
    "office building photography",
    "retail space photography",
    "industrial property photography",
    "commercial real estate photographer",
    "commercial real estate drone photography",
    "cre photography pricing",
  ],
  readingMinutes: 8,
  cover: {
    variant: "layers",
    tint: "indigo",
    label: "Guide",
    alt: "Illustration of stacked layers representing a commercial building on an indigo background",
  },
  quickAnswer: {
    heading: "What is commercial real estate photography?",
    points: [
      <>
        <strong>Photos, aerials and video of income property</strong> (offices, retail, industrial, multifamily, land) for
        leasing, sale, owner and investor marketing.
      </>,
      <>
        <strong>The buyer is a broker, owner or developer,</strong> and the photos sell location, access, condition and
        income potential more than finishes.
      </>,
      <>
        <strong>Aerials carry more weight</strong> and more rules: controlled airspace near city airports and limits on
        flying over people.
      </>,
      <>
        <strong>Quote by scope and usage,</strong> not a residential package. Thumbtack lists commercial drone packages
        starting at $400 against $200 for a residential drone set.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Commercial real estate photography</strong> is photography of income property (offices, retail centers,
        warehouses, multifamily and land) for leasing and sale marketing, and it is quoted by scope rather than square
        footage. The client is usually a broker, owner or developer who needs the photos to show location, access and
        condition to tenants and investors.
      </p>
      <p>
        For a residential photographer, it&apos;s the natural step up in ticket size: fewer jobs, larger invoices, longer
        relationships. It also comes with longer shot lists, access and tenant coordination, aerials in busier airspace,
        and licensing that has to cover years of use. Here is what each property type needs and how to quote it.
      </p>
    </>
  ),
  sections: [
    {
      id: "how-different",
      title: "How is commercial real estate photography different from residential?",
      tocLabel: "Commercial vs residential",
      body: () => (
        <>
          <ComparisonTable
            caption="Residential listing shoot vs commercial shoot"
            columns={["", "Residential listing", "Commercial property"]}
            rows={[
              ["Client", "Listing agent", "Leasing or sales broker, owner, developer, property manager"],
              ["What sells", "Rooms, finishes, light", "Location, access, signage, parking, loading, condition, amenities"],
              ["Scope", "One package, one visit", "Custom scope; often several visits or phases"],
              ["Access", "Seller lets you in", "Property manager, tenants, security, after-hours windows"],
              ["Aerials", "Nice to have", "Often the lead image: site, roads, neighbors"],
              ["Use of the photos", "One listing, a few months", "Brochures, websites, investor decks, signage, for years"],
              ["Turnaround", "Next day", "Days, with a proof round"],
            ]}
          />
          <p>
            The usage point is the one most residential photographers miss. A listing photo lives on the MLS for a few
            months. A commercial photo may end up in an offering memorandum, a leasing site, a printed brochure and a
            building sign for years. That longer, wider use is worth pricing, and your{" "}
            <SiteLink href="/glossary#usage-license">usage license</SiteLink> should say what is included. Who owns
            what is covered in <BlogLink slug="real-estate-photo-copyright">real estate photo copyright</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "property-types",
      title: "What shots do offices, retail and industrial properties need?",
      tocLabel: "Shots by property type",
      body: () => (
        <>
          <p>Each property type sells something different. Build the shot list from what a tenant or buyer checks first.</p>
          <ComparisonTable
            caption="Commercial shot lists by property type"
            columns={["Property type", "Must-have shots", "What the photos need to prove"]}
            rows={[
              [
                "Office",
                "Facade and entrance, lobby, elevator lobby, a typical floor or suite, conference and break rooms, views from upper floors, parking, amenities (fitness, roof deck)",
                "Quality of the building, light, layout flexibility, commute and parking",
              ],
              [
                "Retail",
                "Storefront and signage, frontage from the street, parking field, anchor tenants, pylon sign, interior of the vacant space, traffic and neighbors from the air",
                "Visibility, traffic, co-tenancy, access from main roads",
              ],
              [
                "Industrial / flex",
                "Exterior with dock doors, loading area and truck court, clear height (with something for scale), warehouse floor, office area, yard, aerial of access roads",
                "Logistics: doors, clearance, circulation, highway access",
              ],
              [
                "Multifamily",
                "Exterior, leasing office, model units, amenities, community aerial",
                "Lifestyle and occupancy appeal; see our apartment guide",
              ],
              [
                "Land",
                "Aerials from several heights and directions, frontage, entrances, surroundings",
                "Size, access, what's nearby",
              ],
            ]}
          />
          <p>
            Multifamily is its own discipline with its own buyers; see{" "}
            <BlogLink slug="apartment-multifamily-photography">apartment and multifamily photography</BlogLink>. For
            building exteriors and interiors shot with an architectural eye (corrected perspective, clean lines, time of
            day), see <BlogLink slug="architectural-photography-tips">architectural photography tips</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "planning",
      title: "How do you plan a commercial property shoot?",
      tocLabel: "Planning the shoot",
      body: () => (
        <>
          <p>
            Most commercial problems are logistics, not photography. A short planning call saves a second trip.
          </p>
          <Steps
            items={[
              {
                title: "Confirm the brief and the use",
                body: "Who is the audience (tenants, investors), where the photos will appear, and how long. This sets both the shot list and the license.",
              },
              {
                title: "Get a site contact and access windows",
                body: "Property manager or building engineer, keys or badges, alarm codes, and whether occupied suites can be photographed.",
              },
              {
                title: "Plan around people and vehicles",
                body: "Retail parking fields are best early on a weekend morning; office lobbies before opening. Get written releases if anyone identifiable will appear.",
              },
              {
                title: "Check airspace before you quote aerials",
                body: "Many commercial sites sit inside controlled airspace near city airports. Check whether you need a LAANC authorization or a longer FAA approval.",
              },
              {
                title: "Prep the property",
                body: "Lights on, blinds even, dumpsters closed, signage lit, parking lot swept, temporary signs removed.",
              },
              {
                title: "Agree on a proof round",
                body: "Commercial clients often want to choose the hero shots. One proof round in the scope prevents endless revisions.",
              },
            ]}
          />
          <Callout tone="note" title="Drone rules for commercial sites">
            <p>
              Under Part 107 you need FAA authorization to fly in controlled airspace. LAANC gives near-real-time
              authorization at many airports (<Ext href={FAA_LAANC}>FAA LAANC</Ext>). <BlogLink slug="drone-operations-over-people">Flying over people</BlogLink> is restricted by{" "}
              <Ext href={ECFR_107_39}>14 CFR 107.39</Ext> unless your aircraft and operation meet one of the operations
              over people categories (<Ext href={FAA_OOP}>FAA operations over people</Ext>). Busy retail centers and
              downtown offices are where this bites. Rules change; check the FAA pages before each job. Our guide to{" "}
              <BlogLink slug="laanc-explained">LAANC authorization</BlogLink> walks through the request.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "pricing",
      title: "How much should you charge for commercial real estate photography?",
      tocLabel: "Pricing",
      body: () => (
        <>
          <p>
            Published data on commercial rates is thin. Thumbtack&apos;s real estate photography page shows a commercial
            data point: drone packages for commercial real estate starting at $400, compared with $200 for an eight-photo
            residential drone set, and a national average of $185 to $343 for real estate photography overall (
            <Ext href={THUMBTACK_RE}>Thumbtack</Ext>, updated October 28, 2026). Those are single-vendor examples and a
            consumer average, not a commercial survey, so build your quote from scope.
          </p>
          <ComparisonTable
            caption="Building a commercial photography quote"
            columns={["Line", "How to price it"]}
            rows={[
              ["Shoot time", "Half day or full day rate, or hours on site with a minimum"],
              ["Editing", "Per final image, with more time for retouching (signage, glass, parking lines)"],
              ["Aerials", "Separate line; add for authorization lead time and complex sites"],
              ["Twilight or after-hours", "Separate visit or premium; lit signage and lobbies"],
              ["Video", "Separate scope with its own revision rounds"],
              ["Usage license", "Included for the stated uses; added fee for advertising, print runs or third-party use"],
              ["Travel", "By driving distance beyond your free zone"],
              ["Re-shoots and phases", "Per visit, for construction or lease-up progress"],
            ]}
          />
          <p>
            Our <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink>{" "}
            covers cost-plus pricing, and{" "}
            <BlogLink slug="commercial-drone-photography-pricing">commercial drone photography pricing</BlogLink> goes deeper
            on aerial-only work. The free{" "}
            <SiteLink href="/tools/photography-quote-builder">photography quote builder</SiteLink> turns these lines into
            a quote you can send.
          </p>
          <ProductCallout title="Send a custom commercial proposal and collect the deposit on approval">
            <p>
              In ShootPortal, mark a commercial service as &quot;Custom Proposal Required&quot; so your booking form takes
              the request without showing a price. Then send an itemized proposal with deposit terms (percent, fixed or
              invoice later). The client approves with a click and pays the deposit online. If the client needs a signed
              agreement, upload your PDF and they e-sign it from a link without creating an account. On larger jobs, assign
              a second photographer to the project and see every shoot on one shared calendar.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "getting-clients",
      title: "How do you get commercial real estate photography clients?",
      tocLabel: "Getting clients",
      body: () => (
        <>
          <ul>
            <li>
              <strong>Start with residential agents who also do commercial.</strong> Many small-market brokerages handle
              both and already know your work.
            </li>
            <li>
              <strong>Look at current commercial listings in your area.</strong> Weak photos on a vacant retail space or
              flex building are your pitch: offer to reshoot one property as a sample.
            </li>
            <li>
              <strong>Property managers and owners</strong> need photos for leasing, refinancing and investor reports, often
              on a schedule.
            </li>
            <li>
              <strong>Developers and contractors</strong> need progress and completion photos; see{" "}
              <BlogLink slug="construction-drone-photography">construction drone photography</BlogLink>.
            </li>
          </ul>
          <p>
            Put a commercial page on your website with <BlogLink slug="real-estate-photography-portfolio">examples by property type</BlogLink>, so a broker can see you&apos;ve shot a
            warehouse, not just kitchens.
          </p>
          <KeyTakeaways
            items={[
              <>Commercial photos sell location, access and condition to tenants and investors.</>,
              <>Build shot lists by property type: office, retail, industrial, multifamily, land.</>,
              <>Most problems are access, people and airspace. Plan them before the shoot day.</>,
              <>Quote by scope and usage, with aerials, twilight, video and license as separate lines.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do commercial real estate photographers charge more than residential?",
      answerText:
        "Usually, because the scope is larger and the photos are used longer and more widely. Thumbtack's page shows one vendor's commercial drone packages starting at $400 against $200 for a residential drone set. Quote from your hours, editing, aerials and license rather than a residential package.",
      answer: (
        <p>
          Usually, because the scope is larger and the photos are used longer and more widely. Thumbtack&apos;s page shows
          one vendor&apos;s commercial drone packages starting at $400 against $200 for a residential drone set. Quote from
          your hours, editing, aerials and license rather than a residential package.
        </p>
      ),
    },
    {
      question: "Do I need a different license to fly a drone over commercial property?",
      answerText:
        "No separate license, but you need a Part 107 Remote Pilot Certificate for paid work, FAA authorization (often through LAANC) in controlled airspace, and you must follow the operations over people rules at busy sites. Rules change, so check the FAA pages for each job.",
      answer: (
        <p>
          No separate license, but you need a <BlogLink slug="how-to-get-part-107-license">Part 107 Remote Pilot Certificate</BlogLink> for paid work, FAA authorization (often
          through LAANC) in controlled airspace, and you must follow the operations over people rules at busy sites. Rules
          change, so check the FAA pages for each job.
        </p>
      ),
    },
    {
      question: "Who owns the photos from a commercial real estate shoot?",
      answerText:
        "Under US copyright law the photographer generally owns the photos unless they shot them as the client's employee or signed the rights over in writing. The client gets the uses your license grants. Commercial clients often need broad, long-term rights, so state the uses, the term and whether third parties such as tenants may use the images.",
      answer: (
        <p>
          Under US copyright law the photographer generally owns the photos unless they shot them as the client&apos;s employee or signed the rights over in writing. The client
          gets the uses your license grants. Commercial clients often need broad, long-term rights, so state the uses, the
          term and whether third parties such as tenants may use the images.
        </p>
      ),
    },
    {
      question: "What's the best time of day to photograph a commercial building?",
      answerText:
        "When the main facade is lit by the sun and the parking lot is empty, which often means early morning on a weekend for retail. Twilight works well for office towers and retail with lit signage. Check sun direction for the facade before you book.",
      answer: (
        <p>
          When the main facade is lit by the sun and the parking lot is empty, which often means early morning on a
          weekend for retail. <BlogLink slug="twilight-real-estate-photography">Twilight</BlogLink> works well for office towers and retail with lit signage. Check sun direction for
          the facade before you book.
        </p>
      ),
    },
    {
      question: "Should commercial photos include people?",
      answerText:
        "Sometimes, for lifestyle shots of an office or retail center in use, but get a signed release from anyone identifiable. For vacant spaces and listing photos, most clients prefer empty spaces so the tenant can picture their own business.",
      answer: (
        <p>
          Sometimes, for lifestyle shots of an office or retail center in use, but get a signed release from anyone
          identifiable. For vacant spaces and listing photos, most clients prefer empty spaces so the tenant can picture
          their own business.
        </p>
      ),
    },
  ],
  related: ["real-estate-photography-pricing-guide", "commercial-drone-photography-pricing", "architectural-photography-tips"],
  cta: {
    title: "Quote commercial shoots with custom proposals and deposits on approval.",
    body: "Take commercial requests without a public price, send an itemized proposal with deposit terms, get uploaded agreements e-signed, and deliver to the broker from one project.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

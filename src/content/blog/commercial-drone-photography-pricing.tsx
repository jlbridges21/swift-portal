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
import { ChecklistCard } from "@/components/blog/business-diagrams";
import { ProductCallout } from "@/components/blog/conversion-parts";

const THUMBTACK_PHOTO = "https://www.thumbtack.com/p/photographer-prices";
const THUMBTACK_RE = "https://www.thumbtack.com/p/real-estate-photography-prices";
const DRONE_U = "https://www.thedroneu.com/blog/drone-service-cost-guide/";
const DRONEDEPLOY = "https://www.dronedeploy.com/pricing";
const ECFR_107_39 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.39";
const FAA_OOP = "https://www.faa.gov/uas/commercial_operators/operations_over_people";
const ECFR_107_51 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.51";

export const article: BlogArticle = {
  slug: "commercial-drone-photography-pricing",
  title: "Commercial drone photography pricing: construction, real estate developers and brands",
  seoTitle: "Commercial drone photography pricing: rates by client",
  description:
    "Thumbtack's average commercial photography job is $440 and Drone U puts construction drone work at $250 to $600 an hour. See rates by client type and a quote.",
  excerpt:
    "How to price commercial drone photography for construction companies, real estate developers, commercial brokers and brands: published rates, per-visit and per-acre models, usage licensing, the site rules that add cost, and a sample quote you can copy.",
  category: "pricing-payments",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-23",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "commercial drone photography pricing",
  secondaryKeywords: [
    "commercial drone photography rates",
    "construction drone photography pricing",
    "commercial aerial photography cost",
    "drone progress photos pricing",
    "commercial real estate drone photography cost",
    "drone photography for developers",
    "drone mapping price per acre",
  ],
  readingMinutes: 9,
  cover: {
    variant: "invoice",
    tint: "emerald",
    label: "Pricing Guide",
    alt: "Illustration of an invoice document on an emerald background",
  },
  quickAnswer: {
    heading: "How much is commercial drone photography?",
    points: [
      <>
        <strong>Single commercial shoots:</strong> Thumbtack&apos;s commercial photography average is $440 a job ($299 to
        $645), and it notes multi-structure commercial jobs can exceed $2,000.
      </>,
      <>
        <strong>Construction and surveying:</strong> Drone U puts it at $250 to $600 an hour; mapping at $5 to $20 an
        acre.
      </>,
      <>
        <strong>Recurring progress flights</strong> are priced per visit; Drone U&apos;s example went from $300 to $450 once
        site wait time was counted.
      </>,
      <>
        <strong>Commercial quotes should state usage rights,</strong> deliverables, insurance and payment terms, not just
        a price.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Commercial drone photography pricing usually starts around $400 to $650 for a single shoot and rises to $2,000 or
        more for multi-building sites, according to Thumbtack, while construction and surveying work runs $250 to $600 an
        hour in Drone U&apos;s guide. The price depends less on the drone than on the client: what they&apos;ll do with
        the images, how often you return, and what the site demands.
      </p>
      <p>
        This guide breaks commercial work into the clients who actually buy it (construction companies, real estate
        developers, commercial brokers and brands), shows published rates for each, explains usage licensing and the
        site rules that add cost, and ends with a sample quote. For residential listing work, see{" "}
        <BlogLink slug="real-estate-drone-photography-pricing">real estate drone photography pricing</BlogLink>.
      </p>
    </>
  ),
  sections: [
    {
      id: "published-rates",
      title: "What do published sources say commercial drone photography costs?",
      tocLabel: "Published rates",
      body: () => (
        <>
          <ComparisonTable
            caption="Published commercial and aerial rates"
            columns={["Work", "Published price", "Source"]}
            rows={[
              ["Commercial photography, any kind", "$440 average job ($299 to $645); $198 average an hour", <Ext key="1" href={THUMBTACK_PHOTO}>Thumbtack</Ext>],
              ["Aerial photography", "$333 average job ($233 to $475); $125 average an hour", <Ext key="2" href={THUMBTACK_PHOTO}>Thumbtack</Ext>],
              ["Commercial real estate drone package", "From $400 (one business's example)", <Ext key="3" href={THUMBTACK_RE}>Thumbtack</Ext>],
              ["Multi-structure commercial job", "Can exceed $2,000", <Ext key="4" href={THUMBTACK_PHOTO}>Thumbtack</Ext>],
              ["Construction and surveying", "$250 to $600 an hour", <Ext key="5" href={DRONE_U}>Drone U</Ext>],
              ["Roof and building inspections", "$200 to $500 an hour", <Ext key="6" href={DRONE_U}>Drone U</Ext>],
              ["Mapping", "$5 to $20 an acre; one orthomosaic at $250 (example)", <Ext key="7" href={DRONE_U}>Drone U</Ext>],
            ]}
            note="Thumbtack pages updated October 28, 2026; Drone U guide updated November 12, 2026; all checked December 16, 2026. National figures; local rates vary."
          />
          <p>
            Thumbtack&apos;s figures reflect what customers report paying, including a lot of small jobs. Drone U&apos;s
            hourly ranges are an operator&apos;s view of what to charge. Use both as a frame and price from your own costs.
            Our <BlogLink slug="drone-photography-pricing-guide">drone photography pricing guide</BlogLink> shows how to
            build that cost-plus number.
          </p>
        </>
      ),
    },
    {
      id: "construction",
      title: "How should you price construction drone photography?",
      tocLabel: "Construction",
      body: () => (
        <>
          <p>
            Construction clients buy documentation, not pretty pictures. They want the same angles on a schedule so the
            owner, lender and project team can see progress, and sometimes maps or measurements on top.
          </p>
          <ul>
            <li>
              <strong>Price per visit, sold as a schedule.</strong> A monthly or biweekly visit with a fixed shot list and
              flight plan. Repeat flights get faster, which is where your margin comes from.
            </li>
            <li>
              <strong>Count site time.</strong> Drone U&apos;s <Ext href={DRONE_U}>pricing guide</Ext> gives the example of
              a pilot charging $300 per progress flight who lost about 20 minutes a visit waiting for site clearance; after
              adding that time, the rate went to $450 without pushback.
            </li>
            <li>
              <strong>Charge for data separately.</strong> <BlogLink slug="drone-mapping-software">Orthomosaics, 3D models and measurements</BlogLink> need processing
              software and hours. Many platforms price by quote; DroneDeploy&apos;s{" "}
              <Ext href={DRONEDEPLOY}>pricing page</Ext>, for example, routes you to sales for an estimate. Pass that cost
              through and price per deliverable or per acre.
            </li>
            <li>
              <strong>People on site.</strong> Workers below a flight path matter.{" "}
              <Ext href={ECFR_107_39}>14 CFR 107.39</Ext> prohibits flying over people unless they&apos;re directly
              participating, under a covered structure or in a stationary vehicle, or the operation meets an FAA{" "}
              <Ext href={FAA_OOP}>operations over people</Ext> category. Plan flight paths around crews, and coordinate
              with the site superintendent.
            </li>
          </ul>
          <p>
            For the shooting side, see{" "}
            <BlogLink slug="construction-drone-photography">construction drone photography</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "developers-brokers",
      title: "What should real estate developers and commercial brokers pay?",
      tocLabel: "Developers and brokers",
      body: () => (
        <>
          <p>
            Developers and commercial brokers sit between real estate and corporate work. A commercial listing might need
            the property, access roads, nearby anchors and traffic corridors in context. A developer may want a pre-build
            site record, progress flights, then marketing images when the project opens.
          </p>
          <ul>
            <li>
              <strong>Commercial listings:</strong> quote per property, with more for multiple buildings, large lots or
              annotated location graphics. Thumbtack&apos;s example of commercial real estate drone packages starting at
              $400, against $200 for a residential set from the same business, shows the usual premium.
            </li>
            <li>
              <strong>Developments:</strong> bundle a site record, a set number of progress visits and a final marketing
              shoot into one agreement, with a schedule and a per-visit price for extras.
            </li>
            <li>
              <strong>Tall buildings:</strong> under <Ext href={ECFR_107_51}>14 CFR 107.51</Ext> you can <BlogLink slug="drone-altitude-limit-400-feet">exceed 400 feet
              above ground</BlogLink> only within 400 feet of a structure and no higher than 400 feet above its top. Rooftop and
              skyline angles often take more planning.
            </li>
          </ul>
          <p>
            For ground photography of the same properties, see{" "}
            <BlogLink slug="commercial-real-estate-photography">commercial real estate photography</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "brands",
      title: "How do you price drone photography for brands and businesses?",
      tocLabel: "Brands",
      body: () => (
        <>
          <p>
            Brands (resorts, hotels, <BlogLink slug="golf-course-drone-flyovers">golf courses</BlogLink>, manufacturers, tourism boards) pay for how the images will be used.
            The same flight can be worth very different amounts as a website banner, a national print ad or a billboard.
          </p>
          <ul>
            <li>
              <strong>Separate creative fee and usage.</strong> Quote the shoot and editing, then a license that names
              where, how long and whether it&apos;s exclusive. A{" "}
              <SiteLink href="/glossary#usage-license">usage license</SiteLink> that says &quot;web and social, two
              years&quot; protects you when the image turns up on a billboard.
            </li>
            <li>
              <strong>Pre-production counts.</strong> Scouting, airspace checks, permissions from the property and talent
              or vehicle coordination are billable time.
            </li>
            <li>
              <strong>Video bundles.</strong> Brands often want stills and motion from the same flight; price the edit as
              its own line. See{" "}
              <BlogLink slug="drone-videography-pricing">drone videography pricing</BlogLink>.
            </li>
          </ul>
          <Callout tone="note" title="Rules change">
            <p>
              FAA rules cited are from the eCFR and FAA.gov as of December 16, 2026. Check the official pages before each
              job. Not legal advice.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "sample-quote",
      title: "What does a commercial drone photography quote look like?",
      tocLabel: "Sample quote",
      body: () => (
        <>
          <p>
            Here is an example quote for a quarterly progress package for a mid-size commercial build. Every price is an
            illustration; replace them with your own.
          </p>
          <ComparisonTable
            caption="Example quote: commercial construction progress package"
            columns={["Line item", "Example price"]}
            rows={[
              ["Site record flight before ground-breaking (25 edited stills)", "$650"],
              ["Monthly progress visit, same 15 angles each time (x 6)", "$450 each, $2,700"],
              ["Orthomosaic from each visit (x 6)", "$250 each, $1,500"],
              ["Grand-opening marketing shoot (30 stills, web and social license, 2 years)", "$950"],
              ["Travel", "Priced from driving distance"],
              ["Total before travel", "$5,800"],
              ["Terms", "30% deposit on approval; each visit invoiced on delivery"],
            ]}
            note="Illustrative prices built from the published ranges above, not a market survey."
          />
          <ChecklistCard
            groups={[
              {
                title: "Put in every commercial quote",
                items: [
                  "Deliverables: count, format, resolution and turnaround",
                  "Schedule: number of visits and the window for each",
                  "Usage license: where, how long, exclusive or not",
                  "Weather and airspace policy: how reschedules work",
                ],
              },
              {
                title: "Have ready before they sign",
                items: [
                  "Part 107 certificate and drone registration",
                  "Certificate of insurance naming the client if asked",
                  "Your W-9 for their accounts payable team",
                  "Payment terms: deposit, due dates, late fee",
                ],
              },
            ]}
          />
          <p>
            Need a starting document? The free{" "}
            <SiteLink href="/tools/photography-quote-builder">photography quote builder</SiteLink> makes a PDF quote with
            your logo, services, deposit and terms, and our{" "}
            <BlogLink slug="drone-insurance-for-business">drone business insurance</BlogLink> guide covers the policy
            commercial clients ask about.
          </p>
          <ProductCallout title="Send commercial proposals with line items, a deposit and your W-9">
            <p>
              In ShootPortal, you build a proposal with line items and discounts, choose a deposit (a percentage or fixed
              amount), and the client approves it from a link; the deposit invoice is created automatically. You can
              e-sign your own PDF contract with the client from the project&apos;s files, <BlogLink slug="send-w9-to-brokerage">send your W-9</BlogLink> as an encrypted
              single-download link, and invoice each progress visit against the proposal. See how it fits pilots on the{" "}
              <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "set-rates",
      title: "How do you set commercial rates you can defend?",
      tocLabel: "Set your rates",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Start from cost",
                body: <>Hours on site, travel, processing, software, insurance and gear wear per job, plus your margin.</>,
              },
              {
                title: "Add the commercial premium where it's earned",
                body: <>Usage scope, site complexity, safety planning and data deliverables are real costs and value.</>,
              },
              {
                title: "Sell schedules, not single flights",
                body: <>Recurring visits lower your per-visit time and give the client a predictable budget.</>,
              },
              {
                title: "Review after three jobs",
                body: <>Compare quoted hours with real ones and adjust. Commercial jobs drift more than residential ones.</>,
              },
            ]}
          />
          <KeyTakeaways
            items={[
              <>Thumbtack&apos;s commercial average is $440 a job; multi-structure jobs can pass $2,000.</>,
              <>Construction and surveying runs $250 to $600 an hour in Drone U&apos;s guide; mapping $5 to $20 an acre.</>,
              <>Price recurring progress work per visit and data per deliverable.</>,
              <>Every commercial quote needs usage terms, deliverables, insurance and payment terms.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How much do drone pilots charge for construction progress photos?",
      answerText:
        "Drone U's guide puts construction and surveying work at $250 to $600 an hour, and gives an example progress flight priced at $300 that rose to $450 once site wait time was counted. Most pilots sell progress photos as a per-visit price on a monthly or biweekly schedule.",
      answer: (
        <p>
          <Ext href={DRONE_U}>Drone U&apos;s</Ext> guide puts construction and surveying work at $250 to $600 an hour, and
          gives an example progress flight priced at $300 that rose to $450 once site wait time was counted. Most pilots
          sell progress photos as a per-visit price on a monthly or biweekly schedule.
        </p>
      ),
    },
    {
      question: "Is commercial drone photography more expensive than residential?",
      answerText:
        "Usually. Thumbtack's commercial photography average is $440 a job versus $333 for aerial photography in general, and one business on Thumbtack's real estate page charges $200 for a residential drone set and from $400 for commercial packages. Larger sites, usage rights and safety planning drive the difference.",
      answer: (
        <p>
          Usually. <Ext href={THUMBTACK_PHOTO}>Thumbtack&apos;s</Ext> commercial photography average is $440 a job versus
          $333 for aerial photography in general, and one business on Thumbtack&apos;s real estate page charges $200 for a
          residential drone set and from $400 for commercial packages. Larger sites, usage rights and safety planning drive
          the difference.
        </p>
      ),
    },
    {
      question: "Should I charge per acre for commercial drone work?",
      answerText:
        "Per-acre pricing fits mapping and large sites, where area drives the work. Drone U puts mapping at $5 to $20 an acre. For marketing photos, price per deliverable or per shoot instead, because a small site can need as many angles as a large one.",
      answer: (
        <p>
          Per-acre pricing fits mapping and large sites, where area drives the work. Drone U puts mapping at $5 to $20 an
          acre. For marketing photos, price per deliverable or per shoot instead, because a small site can need as many
          angles as a large one.
        </p>
      ),
    },
    {
      question: "Do commercial clients need a usage license?",
      answerText:
        "They should get one in writing. Commercial clients may use images in ads, print and signage. A license that states where, for how long and whether it's exclusive lets you price broader use higher and protects you if images are reused beyond what was paid for.",
      answer: (
        <p>
          They should get one in writing. Commercial clients may use images in ads, print and signage. A license that
          states where, for how long and whether it&apos;s exclusive lets you price broader use higher and protects you if
          images are reused beyond what was paid for. See{" "}
          <BlogLink slug="real-estate-photo-copyright">real estate photo copyright</BlogLink> for the basics.
        </p>
      ),
    },
    {
      question: "Can I fly over construction workers?",
      answerText:
        "Only in limited cases. 14 CFR 107.39 bars flying over people unless they are directly participating in the operation, under a covered structure or in a stationary vehicle, or the operation meets one of the FAA's operations-over-people categories. Plan flight paths around crews. Not legal advice.",
      answer: (
        <p>
          Only in limited cases. <Ext href={ECFR_107_39}>14 CFR 107.39</Ext> bars flying over people unless they are
          directly participating in the operation, under a covered structure or in a stationary vehicle, or the operation
          meets one of the FAA&apos;s operations-over-people categories. Plan flight paths around crews. Not legal advice.
        </p>
      ),
    },
  ],
  related: ["drone-photography-pricing-guide", "construction-drone-photography", "drone-videography-pricing"],
  cta: {
    title: "Win the commercial job with a proposal they can approve today.",
    body: "Itemized proposals, deposits on approval, e-signed PDF contracts and invoices per visit, all on one project with the client's delivery.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

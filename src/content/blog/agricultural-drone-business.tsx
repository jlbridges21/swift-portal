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
import { CostBreakdown } from "@/components/blog/business-diagrams";
import { ProductCallout } from "@/components/blog/conversion-parts";

const FAA_137 = "https://www.faa.gov/uas/advanced_operations/dispensing_chemicals";
const ECFR_137_11 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-G/part-137/subpart-B/section-137.11";
const ECFR_137_19 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-G/part-137/subpart-B/section-137.19";
const FAA_COST = "https://www.faa.gov/faq/how-much-does-it-cost-get-remote-pilot-certificate";
const EPA_CERT = "https://www.epa.gov/pesticide-worker-safety/certification-standards-pesticide-applicators";
const MU_AG = "https://extension.missouri.edu/publications/g1274";
const FARM_BUREAU = "https://www.fb.org/intel/markets/drones-taking-off-in-ag";
const FCC_FAQ = "https://www.fcc.gov/covered-list-faqs-uas-and-uas-critical-components";

export const article: BlogArticle = {
  slug: "agricultural-drone-business",
  title: "Agricultural drone business: spraying, Part 137 and what it costs to start",
  seoTitle: "Agricultural drone business: Part 137, costs and rates",
  description:
    "Custom drone spraying runs about $12 to $18 an acre for row crops, says the Farm Bureau, and needs Part 137 approval. See the FAA steps, costs and break-even.",
  excerpt:
    "How an agricultural drone business works: the FAA approvals behind spraying (Part 107, a Section 44807 exemption and a Part 137 certificate), state pesticide licensing, what a custom spraying setup costs according to University of Missouri Extension, what farmers pay per acre, and the acreage you need to break even.",
  category: "drone-business",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-05",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "agricultural drone business",
  secondaryKeywords: [
    "drone spraying business",
    "part 137 drone",
    "ag drone business",
    "how to start a drone spraying business",
    "drone spraying cost per acre",
    "agricultural drone certification",
    "spray drone exemption 44807",
  ],
  readingMinutes: 9,
  cover: {
    variant: "roadmap",
    tint: "emerald",
    label: "Business Guide",
    alt: "Illustration of a roadmap with milestones on an emerald background",
  },
  quickAnswer: {
    heading: "What does it take to start an agricultural drone business?",
    points: [
      <>
        <strong>FAA approvals:</strong> a Part 107 Remote Pilot Certificate, a registered drone, a Section 44807
        exemption, then a Part 137 Agricultural Aircraft Operator Certificate.
      </>,
      <>
        <strong>State licensing:</strong> applying pesticides commercially generally needs a state applicator license, and
        EPA rules require a specialized aerial certification for restricted use pesticides.
      </>,
      <>
        <strong>Equipment:</strong> University of Missouri Extension budgets about $94,500 for a two-drone custom setup
        including batteries, generator, trailer, tank and a share of a truck.
      </>,
      <>
        <strong>Rates:</strong> about $12 to $18 an acre for row crops and $18 to $35 for orchards and specialty crops,
        per the American Farm Bureau Federation.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        An agricultural drone business mostly means custom spraying: applying crop protection products, fertilizer or seed
        from a drone for farmers, at roughly $12 to $18 an acre for row crops. It takes more than a Part 107 license: the
        FAA also requires an exemption and a Part 137 agricultural operator certificate, most states require a pesticide
        applicator license, and a working two-drone setup can cost close to $100,000.
      </p>
      <p>
        It&apos;s also one of the fastest-growing corners of the drone industry. The American Farm Bureau Federation reports
        drone-treated acreage grew from about 3.7 million acres in 2023 to 16.4 million in 2025. This guide covers the
        approvals in order, what it costs to start, what you can charge, and the acreage you need before it pays. For
        lower-cost ways into drone work, compare it with other{" "}
        <BlogLink slug="drone-business-ideas">drone business ideas</BlogLink>.
      </p>
      <Callout tone="note" title="Rules change">
        <p>
          This guide is based on FAA.gov, the eCFR, EPA.gov and extension sources as of December 16, 2026. The FAA updated
          its Part 137 drone page on October 28, 2026 and processes change often. Check the official pages before you
          apply. Not legal advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "services",
      title: "What does an agricultural drone business actually sell?",
      tocLabel: "Services",
      body: () => (
        <>
          <p>
            The Farm Bureau&apos;s <Ext href={FARM_BUREAU}>October 2026 Market Intel report</Ext> describes custom drone
            services as crop protection applications, cover crop seeding and field scouting. In practice the work splits
            into two kinds:
          </p>
          <ul>
            <li>
              <strong>Dispensing:</strong> spraying fungicides, herbicides and insecticides, applying liquid fertilizer, and
              spreading seed for cover crops. This is the main revenue, and it&apos;s what Part 137 covers.
            </li>
            <li>
              <strong>Imaging:</strong> scouting flights, stand counts and multispectral or NDVI maps. These need only Part
              107 and a camera drone, and they&apos;re a lower-cost way to meet farmers before you spray.
            </li>
          </ul>
          <p>
            Drones fill gaps rather than replace ground rigs and airplanes: wet fields a sprayer can&apos;t enter, small or
            irregular fields, steep ground and spot treatments. The Farm Bureau counts about 5,500 registered agricultural
            spray drones in 2025, linked to 2,588 operations with FAA Part 137 status.
          </p>
        </>
      ),
    },
    {
      id: "faa-approvals",
      title: "What FAA approvals do you need to spray with a drone?",
      tocLabel: "FAA approvals",
      body: () => (
        <>
          <p>
            Under <Ext href={ECFR_137_11}>14 CFR 137.11</Ext>, no one may conduct agricultural aircraft operations without
            an agricultural aircraft operator certificate, and the FAA&apos;s{" "}
            <Ext href={FAA_137}>Part 137 drone page</Ext> confirms that drones are included. Part 137 covers dispensing any
            economic poison (the FAA counts disinfectants here too), anything for plant nourishment, soil treatment, plant
            propagation or pest control, and dispensing that directly affects agriculture, horticulture or forest
            preservation. The FAA&apos;s streamlined process runs in this order:
          </p>
          <Steps
            items={[
              {
                title: "Get your Part 107 Remote Pilot Certificate",
                body: (
                  <>
                    The FAA lists a Remote Pilot Certificate as a basic requirement. The initial knowledge test costs about{" "}
                    <Ext href={FAA_COST}>$175</Ext>; see{" "}
                    <BlogLink slug="how-to-get-part-107-license">how to get a Part 107 license</BlogLink>.
                  </>
                ),
              },
              {
                title: "Register the drone",
                body: (
                  <>
                    Drones under 55 pounds (including the load being dispensed) fly under Part 107 and get an <BlogLink slug="how-to-register-drone-faa">FA number
                    through FAADroneZone</BlogLink>. Drones of 55 pounds or more fly under Parts 91 and 137 and need an N-number
                    through the FAA aircraft registry.
                  </>
                ),
              },
              {
                title: "Petition for a Section 44807 exemption",
                body: (
                  <>
                    Under 55 pounds, you need relief from 107.36 (carriage of hazardous material) and several Part 137 rules;
                    heavier drones need exemptions from parts of Parts 61, 91 and 137. File through the federal docket at
                    least 120 days before you need it, with your operator details, chief supervisor, pilot certificate
                    number and each aircraft&apos;s make, model and registration.
                  </>
                ),
              },
              {
                title: "Apply for the Agricultural Aircraft Operator Certificate (AAOC)",
                body: (
                  <>
                    Only after your exemption is granted: complete FAA Form 8710-3 and email it with your exemption number
                    to the FAA&apos;s Part 137 UAS mailbox. The applicant name must match the exemption holder. You no
                    longer submit documents to a local Flight Standards District Office.
                  </>
                ),
              },
            ]}
          />
          <p>
            Two details matter for a business. First, <Ext href={ECFR_137_19}>14 CFR 137.19</Ext> distinguishes private
            certificates (spraying your own land) from commercial ones (for hire), and requires knowledge and skill tests
            covering pesticide handling, poisoning symptoms, aircraft limits and safe application. Second, the FAA says it
            is running operational validations and sending requests for information to exemption holders after finding
            operators working outside their exemption conditions. If you don&apos;t answer an RFI, the FAA can close your
            petition.
          </p>
        </>
      ),
    },
    {
      id: "state-license",
      title: "Do you need a state pesticide applicator license?",
      tocLabel: "State license",
      body: () => (
        <>
          <p>
            Usually, yes. FAA approval covers the aircraft and the operation, not the chemicals. Pesticide use is
            regulated by EPA and your state. EPA&apos;s{" "}
            <Ext href={EPA_CERT}>certification standards</Ext> cover anyone applying restricted use pesticides, require
            specialized certification for aerial application, and set a maximum recertification interval of 5 years.
            States run the certification programs and often require a commercial applicator license for anyone applying
            pesticides for hire, even for general use products.
          </p>
          <p>
            Requirements, categories and exam dates differ by state, so call your state department of agriculture (or the
            lead pesticide agency) before you buy equipment, and ask specifically about drone or aerial categories and
            liability insurance minimums.
          </p>
        </>
      ),
    },
    {
      id: "startup-costs",
      title: "How much does it cost to start a drone spraying business?",
      tocLabel: "Startup costs",
      body: () => (
        <>
          <p>
            The best public cost model comes from University of Missouri Extension&apos;s{" "}
            <Ext href={MU_AG}>economics of drone ownership for spraying</Ext> (March 2025), built around the DJI Agras T40.
            Its custom operator setup has two drones and five batteries:
          </p>
          <CostBreakdown
            totalLabel="MU Extension custom operator setup (new prices)"
            items={[
              { label: "Two drone packages with chargers", amount: 46000, note: "$23,000 each" },
              { label: "Five batteries", amount: 12500, note: "$2,500 each" },
              { label: "Generator", amount: 7500 },
              { label: "Trailer", amount: 14500 },
              { label: "Tank, pump and transfer system", amount: 1500 },
              { label: "Truck share (25% of $50,000)", amount: 12500, note: "Truck counted at 25% use" },
            ]}
          />
          <p>
            MU totals the custom operation at $94,500. Treat that as a 2025 baseline: prices change, and your truck, models
            and battery count will differ. On top of the equipment, budget for the Part 107 test, state licensing and
            exams, liability insurance, mixing and safety equipment, and recordkeeping. Our{" "}
            <BlogLink slug="drone-insurance-for-business">drone business insurance</BlogLink> guide covers the policy
            side; ask insurers specifically about spray operations, which aren&apos;t covered by a typical photography
            drone policy.
          </p>
          <Callout tone="warning" title="Check equipment availability first">
            <p>
              On December 22, 2025, the FCC added foreign-produced drones and drone critical components to its Covered
              List. New models on the list can&apos;t get FCC authorization for import or sale, though the FCC says the
              listing doesn&apos;t restrict previously authorized models or drones you already own (
              <Ext href={FCC_FAQ}>FCC FAQ</Ext>). Ask your dealer which models and parts they can still supply. More in{" "}
              <BlogLink slug="dji-drone-ban-explained">the DJI drone ban explained</BlogLink>.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "rates",
      title: "How much do farmers pay for drone spraying per acre?",
      tocLabel: "Per-acre rates",
      body: () => (
        <>
          <ComparisonTable
            caption="Published per-acre rates for application work"
            columns={["Application", "Rate per acre", "Source"]}
            rows={[
              ["Drone, row crops", "About $12 to $18", <Ext key="1" href={FARM_BUREAU}>American Farm Bureau Federation</Ext>],
              ["Drone, orchards and specialty crops", "About $18 to $35", <Ext key="2" href={FARM_BUREAU}>American Farm Bureau Federation</Ext>],
              ["Drone, custom hire (typical)", "About $16", <Ext key="3" href={MU_AG}>MU Extension</Ext>],
              ["Ground spraying", "About $6 to $12", <Ext key="4" href={FARM_BUREAU}>American Farm Bureau Federation</Ext>],
              ["Airplane application", "About $10 to $18", <Ext key="5" href={FARM_BUREAU}>American Farm Bureau Federation</Ext>],
            ]}
            note="Farm Bureau Market Intel, October 2026; MU Extension, March 2025. Rates vary by region, crop, product and field complexity."
          />
          <p>
            Drones generally cost farmers more per acre than ground rigs, so the pitch isn&apos;t price. It&apos;s timing
            and access: treating a wet field, a small or odd-shaped field, or a hot spot when a ground rig can&apos;t go or
            an airplane won&apos;t come for a small job.
          </p>
        </>
      ),
    },
    {
      id: "break-even",
      title: "How many acres does a drone spraying business need to break even?",
      tocLabel: "Break-even acres",
      body: () => (
        <>
          <p>
            MU Extension&apos;s model puts a custom operator&apos;s cost at about $7.39 an acre when spraying 4,000 acres a
            year, and says costs drop below a $7.50 target at 3,900 acres or more. With custom rates around $16 an acre,
            that leaves room for margin, but only at volume. Below that, fixed costs (depreciation, interest, insurance,
            batteries) spread over too few acres.
          </p>
          <p>
            Time is the other limit. MU notes that one farmer drone covering 2,000 acres would need about 77 flight hours,
            and spray windows are short. That&apos;s why custom operators run two drones and plan routes around a few
            anchor customers. <BlogLink slug="drone-battery-care">Battery replacement</BlogLink> is one of the largest running costs, and MU found that a 2-point drop in
            interest rate (9% to 7%) cut custom operator costs by $0.43 an acre.
          </p>
          <ComparisonTable
            caption="Agricultural drone business at a glance"
            columns={["Question", "Answer"]}
            rows={[
              ["FAA approvals", "Part 107, registration, Section 44807 exemption, Part 137 AAOC"],
              ["Lead time", "File the exemption at least 120 days before you need it"],
              ["Other licenses", "State pesticide applicator license; check your state agency"],
              ["Example startup equipment", "$94,500 for two drones (MU Extension, 2025 prices)"],
              ["Typical rate", "$12 to $18 an acre for row crops"],
              ["Example cost at volume", "About $7.39 an acre at 4,000 acres a year"],
            ]}
          />
        </>
      ),
    },
    {
      id: "run-the-business",
      title: "How do you run the business side of a spray operation?",
      tocLabel: "Running the business",
      body: () => (
        <>
          <p>
            Spray work is seasonal and relationship driven. Most operators build a base of farmers and agronomists, book
            them before the season, and fill gaps with scouting and imaging. A written plan helps with financing; the free{" "}
            <SiteLink href="/resources/drone-photography-business-plan-template">drone business plan template</SiteLink>{" "}
            covers services, pricing and startup costs, and you can adapt its sections for spraying. If you&apos;re still
            choosing a niche, compare the income math in{" "}
            <BlogLink slug="drone-pilot-salary">how much drone pilots make</BlogLink>.
          </p>
          <ProductCallout title="Quote, invoice and get paid for scouting and imaging work">
            <p>
              ShootPortal is built for photo, video and drone imaging businesses. If you also sell scouting flights,
              aerial maps or marketing media for farms, it handles the quote, deposit, invoice and branded delivery on one
              project. It doesn&apos;t log flights or keep pesticide application records, so keep a dedicated system for
              those. See what it covers on the{" "}
              <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page.
            </p>
          </ProductCallout>
          <KeyTakeaways
            items={[
              <>Spraying needs Part 107, a registered drone, a 44807 exemption and a Part 137 AAOC, in that order.</>,
              <>Most states also require a pesticide applicator license; ask your state agency before buying.</>,
              <>MU Extension&apos;s two-drone custom setup costs about $94,500 at 2025 prices.</>,
              <>At about $12 to $18 an acre, profit depends on reaching thousands of acres a year.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do you need Part 137 to spray with a drone?",
      answerText:
        "Yes, for agricultural dispensing. 14 CFR 137.11 requires an agricultural aircraft operator certificate, and the FAA's Part 137 drone page says that requirement remains in place for drones. You get the Section 44807 exemption first, then apply for the certificate with Form 8710-3.",
      answer: (
        <p>
          Yes, for agricultural dispensing. <Ext href={ECFR_137_11}>14 CFR 137.11</Ext> requires an agricultural aircraft
          operator certificate, and the FAA&apos;s <Ext href={FAA_137}>Part 137 drone page</Ext> says that requirement
          remains in place for drones. You get the Section 44807 exemption first, then apply for the certificate with Form
          8710-3.
        </p>
      ),
    },
    {
      question: "How long does it take to get Part 137 approval for a drone?",
      answerText:
        "The FAA asks you to file your exemption petition at least 120 days before you need it to take effect, and you can only apply for the Part 137 certificate after the exemption is granted. Plan for several months, and answer any FAA request for information quickly or the petition can be closed.",
      answer: (
        <p>
          The FAA asks you to file your exemption petition at least 120 days before you need it to take effect, and you can
          only apply for the Part 137 certificate after the exemption is granted. Plan for several months, and answer any
          FAA request for information quickly or the petition can be closed.
        </p>
      ),
    },
    {
      question: "How much does a spray drone cost?",
      answerText:
        "University of Missouri Extension's 2025 model priced a DJI Agras T40 drone package with charger at $23,000 and each extra battery at $2,500. Manufacturers don't publish US list prices for most spray drones, so get dealer quotes, and check which models are still available after the FCC's Covered List update.",
      answer: (
        <p>
          University of Missouri Extension&apos;s <Ext href={MU_AG}>2025 model</Ext> priced a DJI Agras T40 drone package
          with charger at $23,000 and each extra battery at $2,500. Manufacturers don&apos;t publish US list prices for most
          spray drones, so get dealer quotes, and check which models are still available after the FCC&apos;s Covered List
          update.
        </p>
      ),
    },
    {
      question: "Is an agricultural drone business profitable?",
      answerText:
        "It can be at volume. MU Extension estimates a custom operator's cost at about $7.39 an acre at 4,000 acres a year, against typical custom rates around $16 an acre. At low acreage, fixed costs like depreciation, interest and batteries eat the margin.",
      answer: (
        <p>
          It can be at volume. MU Extension estimates a custom operator&apos;s cost at about $7.39 an acre at 4,000 acres a
          year, against typical custom rates around $16 an acre. At low acreage, fixed costs like depreciation, interest and
          batteries eat the margin.
        </p>
      ),
    },
    {
      question: "Can I start with crop scouting instead of spraying?",
      answerText:
        "Yes. Scouting, stand counts and multispectral mapping need only a Part 107 certificate and a camera drone, with no Part 137 certificate or pesticide license. It's a lower-cost way to build farm relationships before you invest in spraying.",
      answer: (
        <p>
          Yes. Scouting, stand counts and multispectral mapping need only a Part 107 certificate and a camera drone, with
          no Part 137 certificate or pesticide license. It&apos;s a lower-cost way to build farm relationships before you
          invest in spraying. For mapping tools, see{" "}
          <BlogLink slug="drone-mapping-software">drone mapping software</BlogLink>.
        </p>
      ),
    },
  ],
  related: ["drone-business-ideas", "drone-pilot-salary", "how-to-get-part-107-license"],
  cta: {
    title: "Run the imaging side of your drone business in one place.",
    body: "Instant estimates with travel from real driving distance, deposits on approval, invoices and branded delivery for scouting, mapping and marketing work.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

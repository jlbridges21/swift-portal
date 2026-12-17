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

const INDEED = "https://www.indeed.com/career/drone-pilot/salaries";
const BLS_PHOTO = "https://www.bls.gov/ooh/media-and-communication/photographers.htm";
const FAA_NUMBERS = "https://www.faa.gov/node/54496";
const FAA_COST = "https://www.faa.gov/faq/how-much-does-it-cost-get-remote-pilot-certificate";
const FAA_REGISTER = "https://www.faa.gov/uas/getting_started/register_drone";
const THUMBTACK_PHOTO = "https://www.thumbtack.com/p/photographer-prices";
const THUMBTACK_AERIAL = "https://www.thumbtack.com/p/aerial-photography-prices";
const DRONE_U = "https://www.thedroneu.com/blog/drone-service-cost-guide/";
const MU_AG = "https://extension.missouri.edu/publications/g1274";
const IRS_SE = "https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes";

export const article: BlogArticle = {
  slug: "drone-pilot-salary",
  title: "How much do drone pilots make? Drone pilot salary, day rates and business income",
  seoTitle: "Drone pilot salary: what drone pilots make in 2026",
  description:
    "Indeed puts the average drone pilot salary at $83,816 a year from 245 job postings. See day rates by job type, real costs, and how business income works.",
  excerpt:
    "What drone pilots actually earn, from the sources that exist: salaried job postings on Indeed, hourly and per-job rates from Thumbtack and Drone U, what it costs to get licensed and equipped, and a worked example of how self-employed pilot income adds up after costs and taxes.",
  category: "drone-business",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-17",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "drone pilot salary",
  secondaryKeywords: [
    "how much do drone pilots make",
    "drone pilot pay",
    "commercial drone pilot salary",
    "drone pilot hourly rate",
    "drone pilot day rate",
    "part 107 pilot salary",
    "drone operator salary",
    "how much do drone photographers make",
  ],
  readingMinutes: 9,
  cover: {
    variant: "drone",
    tint: "teal",
    label: "Earnings Guide",
    alt: "Illustration of a drone over a map grid on a teal background",
  },
  quickAnswer: {
    heading: "How much do drone pilots make?",
    points: [
      <>
        <strong>Salaried drone pilots</strong> average $83,816 a year on Indeed, from 245 job postings, with a typical
        range of about $45,882 to $153,114.
      </>,
      <>
        <strong>Freelance pilots charge by the job or hour:</strong> Thumbtack lists aerial photography at about $333 a
        job and $125 an hour; Drone U puts most services at $150 to $700 an hour depending on the work.
      </>,
      <>
        <strong>Rate is not income.</strong> Gear, insurance, software, driving and self-employment tax (15.3%) come out
        before you get paid.
      </>,
      <>
        <strong>Getting licensed is cheap:</strong> about $175 for the Part 107 test and $5 per drone to register. The
        drone, insurance and finding clients are the real costs.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The average drone pilot salary in the US is $83,816 a year, according to 245 salaries in Indeed job postings, with
        most falling between about $46,000 and $153,000. <BlogLink slug="zeitview-pilot-review">Most drone pilots aren&apos;t salaried</BlogLink>, though: they run their own
        business and charge per job, typically $150 to $400 an hour for aerial photo and video and more for inspections,
        thermal and mapping work.
      </p>
      <p>
        That gap between a posted salary and what a freelance pilot keeps is what this guide is about. It covers what the
        salary data shows and leaves out, the rates pilots charge by job type, what it costs to get started, and a worked
        example of how business income adds up. If you&apos;re deciding which kind of drone work to chase, pair it with{" "}
        <BlogLink slug="drone-business-ideas">drone business ideas</BlogLink>.
      </p>
    </>
  ),
  sections: [
    {
      id: "salary-data",
      title: "What is the average drone pilot salary?",
      tocLabel: "Average salary",
      body: () => (
        <>
          <p>
            The Bureau of Labor Statistics doesn&apos;t publish a separate wage figure for drone pilots, so the best
            public number comes from job boards. Indeed&apos;s <Ext href={INDEED}>drone pilot salary page</Ext> (updated
            December 2026) reports:
          </p>
          <ComparisonTable
            caption="Drone pilot salary from Indeed job postings"
            columns={["Measure", "Figure"]}
            rows={[
              ["Average base salary", "$83,816 a year"],
              ["Low end", "$45,882 a year"],
              ["High end", "$153,114 a year"],
              ["Sample", "245 salaries from Indeed job postings in the past 36 months"],
            ]}
            note="Source: Indeed, drone pilot salaries in the United States, checked December 16, 2026. Job-posting data, not a survey of working pilots."
          />
          <p>
            Read that number with care. The same page lists the highest-paying employers as energy, education and defense
            companies, including an aircraft manufacturer and the Department of Defense. Those jobs often fly larger
            aircraft, need extra training or clearances, or bundle drone work with another role. Meanwhile the entry-level
            listings shown on the page are hourly: an agricultural spray-drone crew at $21 to $27 an hour and a field
            capture technician at $24 to $27 an hour.
          </p>
          <p>
            So a salaried job is a real path, but it isn&apos;t where most pilots are. The FAA counts{" "}
            <Ext href={FAA_NUMBERS}>481,760 certificated remote pilots</Ext> (as of November 2025), far more than there are
            full-time drone pilot jobs. Most fly as freelancers or add drone work to an existing photography, inspection or
            surveying business.
          </p>
          <p>
            For a sense of the closest official benchmark, the BLS reports a median wage of $44,660 for{" "}
            <Ext href={BLS_PHOTO}>photographers</Ext> (May 2025), and about 67% of photographers are self-employed. Many
            aerial photographers sit in that group. Our guide to{" "}
            <BlogLink slug="how-much-do-real-estate-photographers-make">how much real estate photographers make</BlogLink>{" "}
            breaks that data down further.
          </p>
        </>
      ),
    },
    {
      id: "rates-by-job",
      title: "How much do drone pilots charge per job or per hour?",
      tocLabel: "Rates by job type",
      body: () => (
        <>
          <p>
            Freelance income starts with rates. Two kinds of source exist: consumer cost guides, which show what customers
            report paying, and pilot-side pricing guides, which show what operators recommend charging. They don&apos;t
            agree, and the difference is useful.
          </p>
          <ComparisonTable
            caption="Published drone service rates by job type"
            columns={["Job type", "Published rate", "Source"]}
            rows={[
              ["Aerial photography (consumer view)", "About $333 a job ($233 to $475); $125 an hour", <Ext key="t" href={THUMBTACK_PHOTO}>Thumbtack</Ext>],
              ["Aerial photo and video (operator view)", "$150 to $400 an hour", <Ext key="d1" href={DRONE_U}>Drone U</Ext>],
              ["Event coverage", "$150 to $350 an hour", <Ext key="d2" href={DRONE_U}>Drone U</Ext>],
              [<BlogLink key="r1" slug="drone-roof-inspection-pricing">Roof and building inspections</BlogLink>, "$200 to $500 an hour", <Ext key="d3" href={DRONE_U}>Drone U</Ext>],
              [<BlogLink key="r3" slug="construction-drone-photography">Construction and surveying</BlogLink>, "$250 to $600 an hour", <Ext key="d4" href={DRONE_U}>Drone U</Ext>],
              ["Thermal and infrared inspections", "$300 to $700 an hour", <Ext key="d5" href={DRONE_U}>Drone U</Ext>],
              [<BlogLink key="r2" slug="drone-mapping-software">Mapping</BlogLink>, "$5 to $20 an acre", <Ext key="d6" href={DRONE_U}>Drone U</Ext>],
              ["Agricultural spraying (custom hire)", "About $16 an acre", <Ext key="m" href={MU_AG}>University of Missouri Extension</Ext>],
            ]}
            note="Thumbtack updated October 28, 2026; Drone U guide updated November 12, 2026; MU Extension published March 2025. National figures; local markets vary."
          />
          <p>
            The pattern is consistent: simple photography sits at the bottom, and pay rises with risk, equipment and the
            data you deliver. <BlogLink slug="thermal-drone-inspections">Thermal, mapping and inspection work</BlogLink> pays more per hour because it needs specialized sensors,
            software and reporting skills, and because clients use the results to make expensive decisions.
          </p>
          <p>
            An hourly rate also isn&apos;t a day of income. Drone U&apos;s guide uses a full-day event at $800 as a day-rate
            example. A one-hour real estate flight still costs you the drive, setup, editing and delivery, which is why most
            pilots price by the job. Our{" "}
            <BlogLink slug="drone-photography-pricing-guide">drone photography pricing guide</BlogLink> shows how to build
            a per-job price from your real hours, and the{" "}
            <SiteLink href="/tools/drone-photography-pricing-calculator">drone photography pricing calculator</SiteLink>{" "}
            does the math for you.
          </p>
        </>
      ),
    },
    {
      id: "what-affects-pay",
      title: "What decides how much a drone pilot earns?",
      tocLabel: "What affects pay",
      body: () => (
        <>
          <p>Five things move a pilot&apos;s income more than skill on the sticks:</p>
          <ul>
            <li>
              <strong>The niche.</strong> Real estate and events are easy to enter and crowded. Inspections, mapping,
              thermal and agriculture need more training and gear but carry higher rates. See the{" "}
              <BlogLink slug="agricultural-drone-business">agricultural drone business</BlogLink> guide for the
              highest-capital example.
            </li>
            <li>
              <strong>Volume and repeat clients.</strong> A real estate agent who books you every week is worth more than
              a one-off job at twice the price.
            </li>
            <li>
              <strong>Market.</strong> Indeed&apos;s city figures swing widely, and freelance rates follow local
              competition and cost of living.
            </li>
            <li>
              <strong>Bundling.</strong> Pilots who also shoot ground photos, video or <BlogLink slug="how-to-make-virtual-tour">3D tours</BlogLink> sell bigger packages to
              the same client.
            </li>
            <li>
              <strong>Time off the clock.</strong> Driving, editing, quoting and chasing invoices are unpaid unless you
              <SiteLink href="/tools/photographer-hourly-rate-calculator">price them in</SiteLink>.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "startup-costs",
      title: "What does it cost to become a paid drone pilot?",
      tocLabel: "Costs to start",
      body: () => (
        <>
          <p>
            The license itself is the cheap part. Under Part 107 you need a Remote Pilot Certificate to fly for money.
            Knowledge testing centers charge about <Ext href={FAA_COST}>$175 for the initial test</Ext>, and{" "}
            <Ext href={FAA_REGISTER}>registering a drone</Ext> costs $5 per drone for three years. I passed my Part 107
            with a 92 (70 is passing) after one to two weeks of study, so the test is a real but manageable hurdle; the
            steps are in{" "}
            <BlogLink slug="how-to-get-part-107-license">how to get a Part 107 license</BlogLink>.
          </p>
          <p>The bigger costs are the ones that keep you working:</p>
          <ul>
            <li>A capable drone, spare batteries and a backup aircraft once clients depend on you.</li>
            <li>
              Liability insurance, which many commercial and real estate clients ask to see. Our{" "}
              <BlogLink slug="drone-insurance-for-business">drone business insurance</BlogLink> guide covers what to buy.
            </li>
            <li>Editing software, a computer that can handle 4K video, and storage.</li>
            <li>A website, booking and invoicing, and a way to deliver files that looks professional.</li>
            <li>Vehicle costs, since nearly every job starts with a drive.</li>
          </ul>
          <Callout tone="note" title="Prices change">
            <p>
              Test fees and registration costs are from FAA.gov as of December 16, 2026. Check the FAA pages linked above
              before you budget.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "business-income",
      title: "How much does a self-employed drone pilot actually keep?",
      tocLabel: "Business income example",
      body: () => (
        <>
          <p>
            There&apos;s no reliable public survey of freelance drone pilot profits, so the honest way to answer is with
            math you can rerun on your own numbers. The example below is illustrative, not a typical result: a pilot doing
            real estate and small commercial jobs at an average of $300 a job (within Thumbtack&apos;s aerial range),
            three jobs a week, 48 weeks a year.
          </p>
          <CostBreakdown
            totalLabel="Example yearly revenue: 144 jobs at $300"
            items={[
              { label: "Gear replacement and repairs", amount: 4000, note: "Example: one drone and batteries replaced over time" },
              { label: "Insurance", amount: 1000, note: "Example: annual liability policy" },
              { label: "Software, website and delivery tools", amount: 1500, note: "Example: editing, booking and delivery" },
              { label: "Vehicle and fuel", amount: 5000, note: "Example: driving to every job" },
              { label: "Left before income tax and SE tax", amount: 31700, note: "What the business earns" },
            ]}
          />
          <p>
            In this example, $43,200 in revenue becomes about $31,700 in profit before taxes. Then self-employment tax
            applies: the IRS sets it at <Ext href={IRS_SE}>15.3%</Ext> (12.4% Social Security plus 2.9% Medicare) on net
            earnings, on top of income tax. Every cost line here is an assumption, so replace each with your own quotes and
            receipts.
          </p>
          <p>
            The lever that matters most isn&apos;t the rate, it&apos;s how many jobs you book without extra admin. Raising
            the average job from $300 to $375 with a twilight or video add-on, or adding one more job a week, moves profit
            more than shaving costs. Getting those jobs is its own skill; start with{" "}
            <BlogLink slug="how-to-get-drone-photography-clients">how to get drone photography clients</BlogLink>.
          </p>
          <ProductCallout title="Quote every drone job in seconds, with travel priced in">
            <p>
              ShootPortal puts a request form on your website that shows clients an instant estimate from your price list,
              adds a travel fee from the real driving distance to the property, and collects a deposit when they approve
              the proposal. A free instant quote on my own website is what first set my business apart, and it&apos;s why
              I built this. See the full setup for pilots on the{" "}
              <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "salary-vs-business",
      title: "Should you take a drone pilot job or start a business?",
      tocLabel: "Job or business",
      body: () => (
        <>
          <p>Both work. They suit different people.</p>
          <ComparisonTable
            caption="Salaried drone pilot vs self-employed drone pilot"
            columns={["", "Salaried job", "Own business"]}
            rows={[
              ["Pay", "Steady salary or hourly wage", "Per job; uneven month to month"],
              ["Gear and insurance", "Usually provided", "You buy and insure it"],
              ["Taxes", "Employer withholds and pays half of payroll tax", "You pay 15.3% self-employment tax plus income tax"],
              ["Ceiling", "Set by the role", "Set by volume, rates and team"],
              ["Admin", "Little", "Quotes, scheduling, invoices, delivery"],
              ["Typical work", "Inspection, mapping, ag crews, public sector", "Real estate, events, marketing, small commercial"],
            ]}
          />
          <Steps
            items={[
              {
                title: "Get your Part 107 certificate first",
                body: <>Both paths require it. Budget about $175 for the test and a week or two of study.</>,
              },
              {
                title: "Pick one niche to start",
                body: <>Real estate is the fastest way to get paid flight hours; inspection and mapping pay more but need more gear.</>,
              },
              {
                title: "Price from your costs, not a competitor's ad",
                body: <>Add up your hours, driving, gear and overhead per job, then add margin. Use the calculator linked above.</>,
              },
              {
                title: "Track what each job really earns",
                body: <>Revenue by client and job type shows you which work to chase and which to drop.</>,
              },
            ]}
          />
          <KeyTakeaways
            items={[
              <>Indeed&apos;s average is $83,816 a year for salaried postings; most pilots are freelancers instead.</>,
              <>Published rates run from about $125 an hour for simple aerial photos to $700 an hour for thermal work.</>,
              <>Your take-home is revenue minus gear, insurance, software, driving and 15.3% self-employment tax.</>,
              <>More jobs per week and bigger packages raise income faster than a higher hourly rate.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How much do drone pilots make an hour?",
      answerText:
        "Salaried hourly listings on Indeed run from about $21 to $27 an hour for entry-level crew and field capture jobs. Freelance pilots charge more per hour because they cover their own gear and time off the clock: Thumbtack lists aerial photography at about $125 an hour, and Drone U puts most services at $150 to $700 an hour.",
      answer: (
        <p>
          Salaried hourly listings on <Ext href={INDEED}>Indeed</Ext> run from about $21 to $27 an hour for entry-level crew
          and field capture jobs. Freelance pilots charge more per hour because they cover their own gear and time off the
          clock: Thumbtack lists aerial photography at about $125 an hour, and <Ext href={DRONE_U}>Drone U</Ext> puts most
          services at $150 to $700 an hour.
        </p>
      ),
    },
    {
      question: "Do you need a license to get paid as a drone pilot?",
      answerText:
        "Yes. Flying for any business purpose in the US requires an FAA Remote Pilot Certificate under Part 107. The initial knowledge test costs about $175 at a testing center, and each drone must be registered for $5, valid for three years.",
      answer: (
        <p>
          Yes. Flying for any business purpose in the US requires an FAA Remote Pilot Certificate under Part 107. The
          initial knowledge test costs about <Ext href={FAA_COST}>$175</Ext> at a testing center, and each drone must be{" "}
          <Ext href={FAA_REGISTER}>registered for $5</Ext>, valid for three years.
        </p>
      ),
    },
    {
      question: "What drone jobs pay the most?",
      answerText:
        "Thermal and infrared inspections, construction and surveying, and mapping pay the most per hour in Drone U's guide ($250 to $700 an hour), because they need specialized sensors, software and reporting. Agricultural spraying pays per acre and can earn well at volume, but it needs extra FAA approvals and much more expensive equipment.",
      answer: (
        <p>
          Thermal and infrared inspections, construction and surveying, and mapping pay the most per hour in Drone U&apos;s
          guide ($250 to $700 an hour), because they need specialized sensors, software and reporting. Agricultural
          spraying pays per acre and can earn well at volume, but it needs extra FAA approvals and much more expensive
          equipment; see the <BlogLink slug="agricultural-drone-business">agricultural drone business</BlogLink> guide.
        </p>
      ),
    },
    {
      question: "Can you make a full-time living as a drone pilot?",
      answerText:
        "Yes, but usually by running a business with steady repeat clients, not by waiting for salaried listings. There is no reliable public survey of freelance pilot profits, so work out your own numbers: jobs per week times average job price, minus gear, insurance, software, driving and self-employment tax.",
      answer: (
        <p>
          Yes, but usually by running a business with steady repeat clients, not by waiting for salaried listings. There is
          no reliable public survey of freelance pilot profits, so work out your own numbers: jobs per week times average
          job price, minus gear, insurance, software, driving and self-employment tax. The{" "}
          <SiteLink href="/tools/drone-photography-pricing-calculator">pricing calculator</SiteLink> helps.
        </p>
      ),
    },
    {
      question: "Is the Indeed drone pilot salary reliable?",
      answerText:
        "It's a useful benchmark but a small, mixed sample: 245 salaries from job postings over 36 months, including defense, energy and education employers. It describes salaried jobs, not what freelance pilots earn, and posted pay isn't always what people are paid.",
      answer: (
        <p>
          It&apos;s a useful benchmark but a small, mixed sample: 245 salaries from job postings over 36 months, including
          defense, energy and education employers. It describes salaried jobs, not what freelance pilots earn, and posted
          pay isn&apos;t always what people are paid.
        </p>
      ),
    },
  ],
  related: ["drone-business-ideas", "drone-photography-pricing-guide", "how-to-start-drone-photography-business"],
  cta: {
    title: "Turn your drone rate card into booked, paid jobs.",
    body: "Clients get an instant estimate with travel priced from real driving distance, approve a proposal and pay the deposit, and the aerials go out in a branded gallery.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

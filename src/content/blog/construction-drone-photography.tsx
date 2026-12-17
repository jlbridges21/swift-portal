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

// Official sources (checked December 16, 2026).
const ECFR_107_51 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.51";
const ECFR_107_39 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.39";
const FAA_OVER_PEOPLE = "https://www.faa.gov/uas/commercial_operators/operations_over_people";
const FAA_PILOT = "https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot";
const DRONE_U = "https://www.thedroneu.com/?p=42749";
const NCEES_LICENSURE = "https://ncees.org/licensure/";

export const article: BlogArticle = {
  slug: "construction-drone-photography",
  title: "Construction drone photography: progress shoots, pricing and recurring contracts",
  seoTitle: "Construction Drone Photography: Progress Shoots and Pricing",
  description:
    "Drone U lists construction drone work at $250 to $600 an hour. See how to plan repeatable progress shoots, price a monthly contract and stay legal on site.",
  excerpt:
    "Construction drone photography is repeat work: the same views of the same site every week or month. This guide covers what contractors want, how to make progress shoots repeatable, the Part 107 rules that matter on an active site, how to price per visit and per month, and how to write a recurring contract.",
  category: "drone-business",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-21",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "construction drone photography",
  secondaryKeywords: [
    "construction progress drone photography",
    "drone construction progress photos",
    "construction drone services pricing",
    "aerial construction photography",
    "drone site progress monitoring",
    "construction drone retainer",
    "how to get construction drone clients",
  ],
  readingMinutes: 9,
  cover: {
    variant: "timeline",
    tint: "teal",
    label: "Guide",
    alt: "Illustration of a timeline of repeat site visits on a teal background",
  },
  quickAnswer: {
    heading: "How does construction drone photography work as a business?",
    points: [
      <>
        <strong>It&apos;s progress documentation:</strong> the same angles of the same site on a set schedule, usually
        weekly or monthly, for owners, lenders and the contractor&apos;s own records.
      </>,
      <>
        <strong>Repeatability is the product:</strong> fixed shot points, altitudes, headings and times of day, written
        into a shot plan you reuse every visit.
      </>,
      <>
        <strong>Published pilot rates</strong> for construction and surveying run about $250 to $600 an hour (Drone U,
        May 2026, illustrative), but most contractors buy a per-visit or monthly price.
      </>,
      <>
        <strong>Part 107 still applies on site:</strong> workers aren&apos;t automatically &quot;participants,&quot; and
        the 400-foot limit has a structure exception that matters near cranes and towers.
      </>,
      <>
        <strong>Sell a recurring agreement</strong> with a visit count, deliverables, turnaround, weather rules and a
        review date.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Construction drone photography</strong> means flying a building site on a regular schedule and
        delivering matching aerial photos and video that show how the project has progressed. Contractors, developers and
        lenders buy it as a recurring service, so one signed site can mean a visit every week or month until the project
        closes out.
      </p>
      <p>
        That repeat schedule is why it&apos;s one of the steadier niches in the list of{" "}
        <BlogLink slug="drone-business-ideas">drone business ideas</BlogLink>. It also changes what good work looks like.
        A real estate client wants one beautiful set. A construction client wants the same set, shot the same way, forty
        times. This guide covers what contractors expect, how to make every visit repeatable, the FAA rules that bite on an
        active site, how to price it and how to write the contract.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-clients-want",
      title: "What do construction clients want from drone photos?",
      tocLabel: "What clients want",
      body: () => (
        <>
          <p>
            Different people on a project use the same aerials for different jobs. Knowing who reads them tells you what
            to shoot and how fast to deliver.
          </p>
          <ComparisonTable
            caption="Who uses construction progress aerials, and for what"
            columns={["Buyer", "What they use the aerials for", "What they care about"]}
            rows={[
              ["General contractor", "Owner reports, project meetings, marketing finished jobs", "Consistent angles, fast turnaround"],
              ["Developer or owner", "Investor updates, pre-leasing and sales marketing", "Clean, attractive frames and video"],
              ["Lender or inspector", "Checking work in place before releasing draws", "Dated, complete coverage of the site"],
              ["Architect or engineer", "Comparing work against plans", "Overhead views, maps and models"],
              ["Marketing team", "Groundbreaking to grand opening story", "A finished time-lapse of the whole build"],
            ]}
          />
          <p>
            Most progress packages include a fixed set of oblique stills from the same points, one straight-down overhead,
            and a short video orbit or flyover. Some clients add an orthomosaic map or a 3D model, which is a mapping job
            with its own software; see <BlogLink slug="drone-mapping-software">drone mapping software</BlogLink> before you
            promise one. If the client needs measured, certified data, that&apos;s surveying. States license land
            surveyors, and <Ext href={NCEES_LICENSURE}>NCEES</Ext> tells candidates to check the requirements in the state
            where they plan to practice. Keep your deliverables described as visual documentation unless you hold that
            license or work under someone who does.
          </p>
        </>
      ),
    },
    {
      id: "repeatable-shoots",
      title: "How do you shoot construction progress so every visit matches?",
      tocLabel: "Repeatable progress shoots",
      body: () => (
        <>
          <p>
            The value of a progress set is in the comparison. If visit 12 is framed differently from visit 11, the client
            can&apos;t see what changed. Build a shot plan on the first visit and reuse it every time.
          </p>
          <Steps
            items={[
              {
                title: "Walk the site with the superintendent first",
                body: "Agree on launch and landing spots, areas to avoid, crane swing zones, and who you check in with on arrival. Get site safety rules and PPE requirements in writing.",
              },
              {
                title: "Fix your shot points",
                body: "Pick four to eight positions (usually each corner plus key elevations) and record the GPS location, altitude, heading and gimbal angle for each. Many flight apps can save waypoints or a repeatable mission.",
              },
              {
                title: "Lock the time of day",
                body: "Shoot each visit at roughly the same time so shadows fall the same way. Mid-morning on a fixed weekday is a common choice.",
              },
              {
                title: "Keep camera settings consistent",
                body: "Same lens, aspect ratio and white balance every visit. Consistent color makes a smoother time-lapse at the end of the project.",
              },
              {
                title: "Name files by date and shot point",
                body: "For example 2027-03-14_NW-corner_120ft.jpg. The client can find any view from any month, and you can build the final time-lapse in minutes.",
              },
              {
                title: "Deliver within the agreed window",
                body: "Progress photos lose value fast. Many contracts set a 24 to 48 hour delivery so the images make the next owner meeting.",
              },
            ]}
          />
          <p>
            New buildings also need ground-level coverage once the shell is up. If you shoot the finished interiors and
            exteriors too, the guide to <BlogLink slug="new-construction-photography">new construction photography</BlogLink>{" "}
            covers that side.
          </p>
        </>
      ),
    },
    {
      id: "faa-rules",
      title: "What FAA rules apply on an active construction site?",
      tocLabel: "FAA rules on site",
      body: () => (
        <>
          <p>
            Construction flying is commercial, so you need a <BlogLink slug="how-to-get-part-107-license">Remote Pilot Certificate</BlogLink> under{" "}
            <SiteLink href="/glossary#part-107">Part 107</SiteLink> and a registered aircraft. The FAA&apos;s{" "}
            <Ext href={FAA_PILOT}>become a drone pilot page</Ext> lists the steps. Three rules come up on almost every site:
          </p>
          <ul>
            <li>
              <strong>Flying over workers.</strong> Under <Ext href={ECFR_107_39}>14 CFR 107.39</Ext>, you may fly over a
              person only if they&apos;re directly participating in the operation, under a covered structure or inside a
              stationary vehicle, or if the flight meets one of the operations over people categories. A framer on the
              deck is not a participant just because the GC hired you. The FAA&apos;s{" "}
              <Ext href={FAA_OVER_PEOPLE}>operations over people page</Ext> explains the categories; Category 3, for
              example, allows flight over a closed- or restricted-access site where everyone on site is on notice that a
              drone may fly over them, with other conditions. The simplest plan is flight paths that stay off the crews.
              More detail is in <BlogLink slug="drone-operations-over-people">drone operations over people</BlogLink>.
            </li>
            <li>
              <strong>Altitude near tall structures.</strong> <Ext href={ECFR_107_51}>14 CFR 107.51</Ext> caps flight at
              <BlogLink slug="drone-altitude-limit-400-feet">400 feet above ground level</BlogLink>, unless the drone is within a 400-foot radius of a structure and no higher than
              400 feet above the structure&apos;s top. That exception can help on high-rise jobs, but airspace
              authorization rules still apply.
            </li>
            <li>
              <strong>Airspace.</strong> Many urban sites sit in <BlogLink slug="drone-airspace-classes">controlled airspace</BlogLink> near an airport. You&apos;ll need
              authorization, usually through <BlogLink slug="laanc-explained">LAANC</BlogLink>, and on a recurring job you
              file it for every visit.
            </li>
          </ul>
          <Callout tone="warning" title="Cranes, steel and signal">
            <p>
              Tower cranes move, and steel structures can interfere with compass and radio signals. Keep clear of crane
              swing radius, confirm crane activity with the operator or superintendent before launch, and set a
              return-to-home altitude that clears the tallest object on site. Rules change, so check the FAA pages linked
              here before you fly. This guide is general information, not legal advice.
            </p>
          </Callout>
          <p>
            Many GCs will also ask for a certificate of insurance naming them as additional insured. The guide to{" "}
            <BlogLink slug="drone-insurance-for-business">drone business insurance</BlogLink> covers liability limits and
            how to get one issued.
          </p>
        </>
      ),
    },
    {
      id: "pricing",
      title: "How much should you charge for construction drone photography?",
      tocLabel: "Pricing",
      body: () => (
        <>
          <p>
            There&apos;s no national survey of construction drone rates. The most specific published numbers come from
            Drone U&apos;s <Ext href={DRONE_U}>drone service pricing guide</Ext> (May 30, 2026), which lists construction and
            surveying at $250 to $600 an hour and drone mapping at about $5 to $20 an acre. The guide calls these
            illustrative examples, not standards. Contractors rarely want an hourly bill, though, so turn your hourly
            target into a per-visit price and then a monthly price.
          </p>
          <ComparisonTable
            caption="Three ways to price construction progress work"
            columns={["Structure", "How it works", "Best for"]}
            rows={[
              ["Per visit", "One price per site visit, with a fixed deliverable set", "Short projects, first-time clients"],
              ["Monthly contract", "A set number of visits per month at one monthly price", "Projects of six months or more"],
              ["Project package", "All visits from groundbreaking to completion, plus a final time-lapse", "Developers who want one budget line"],
            ]}
          />
          <h3>Build the per-visit price from your time</h3>
          <p>
            Add up a visit: drive time, site check-in and setup, flying, culling and editing, upload and delivery. Price
            that time at your hourly target, then add a share of equipment, software and insurance. Add mapping or a 3D
            model as a separate line, because processing time scales with acreage. The free{" "}
            <SiteLink href="/tools/drone-photography-pricing-calculator">drone photography pricing calculator</SiteLink>{" "}
            does this math for one job.
          </p>
          <h3>Then discount for commitment, not for volume alone</h3>
          <p>
            A monthly contract is worth something to you: guaranteed work and no sales time. A modest per-visit discount in
            exchange for a minimum term is common. Keep extras (rush delivery, extra visits, mapping, a finished time-lapse
            edit) priced separately so the base price stays honest. For a wider look at commercial rates, see{" "}
            <BlogLink slug="commercial-drone-photography-pricing">commercial drone photography pricing</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "recurring-contracts",
      title: "What should a recurring construction drone contract include?",
      tocLabel: "Recurring contracts",
      body: () => (
        <>
          <p>
            A progress contract is closer to a <SiteLink href="/glossary#retainer">retainer</SiteLink> than a one-off quote.
            Put these terms in writing before the first visit:
          </p>
          <ul>
            <li>
              <strong>Schedule and visit count:</strong> for example, every other Tuesday, with how far a visit can slide
              for weather.
            </li>
            <li>
              <strong>Deliverables per visit:</strong> number of stills, overhead, video length, file format and resolution.
            </li>
            <li>
              <strong>Turnaround:</strong> hours or business days from the flight to delivery.
            </li>
            <li>
              <strong>Weather and site access:</strong> who calls off a visit, and whether a visit missed for site reasons
              is billed.
            </li>
            <li>
              <strong>Usage and ownership:</strong> who can use the images for marketing, including yours for your
              portfolio.
            </li>
            <li>
              <strong>Billing and term:</strong> per visit or monthly, payment terms, minimum term, and a price review date.
            </li>
            <li>
              <strong>Insurance:</strong> the limits you carry and how certificates are issued.
            </li>
          </ul>
          <p>
            Have a contract reviewed by a lawyer in your state before you rely on it. The{" "}
            <SiteLink href="/resources/drone-photography-quote-template">drone photography quote template</SiteLink> is a
            useful starting point for the price page.
          </p>
          <ProductCallout title="Run each progress visit as its own job, with every visit in the client's portal" href="/how-it-works">
            <p>
              In ShootPortal, each site visit is a project under the contractor&apos;s client record, so every visit&apos;s
              photos and video sit in one branded portal the client can come back to. Send folder share links to owners or
              lenders with view or download access and an optional expiry, and add a 3D model or map by embed link from
              tools such as DroneDeploy or PIX4Dcloud. Clients approve each estimate online and pay by card, or by ACH where your Stripe account supports it, through
              your Stripe account.
            </p>
            <p>
              To be clear about limits: ShootPortal doesn&apos;t create recurring visits or recurring invoices, and it
              doesn&apos;t process maps. You set up each visit and bill it yourself. More on aerial jobs is on the{" "}
              <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "finding-clients",
      title: "How do you find construction drone photography clients?",
      tocLabel: "Finding clients",
      body: () => (
        <>
          <p>
            Construction work is sold to a short list of companies, so it rewards direct outreach more than ads. For general tactics, see <BlogLink slug="how-to-get-drone-photography-clients">how to get drone photography clients</BlogLink>.
          </p>
          <ul>
            <li>
              <strong>Watch for new projects.</strong> Building permits, site signs and local business news show who is
              breaking ground next.
            </li>
            <li>
              <strong>Pitch the project manager or marketing lead,</strong> not the front desk. Show a before-and-after pair
              from one site, shot from the same point.
            </li>
            <li>
              <strong>Offer one paid trial visit</strong> at the normal price, delivered fast, then propose the monthly
              contract with the trial set as proof.
            </li>
            <li>
              <strong>Finish strong.</strong> A clean groundbreaking-to-completion time-lapse is the best sales piece for
              your next GC, with the client&apos;s permission.
            </li>
          </ul>
          <KeyTakeaways
            items={[
              <>Construction clients buy consistency: the same views on a fixed schedule.</>,
              <>Write a shot plan with fixed points, altitudes, headings and time of day.</>,
              <>Workers on site aren&apos;t automatically participants under 14 CFR 107.39.</>,
              <>Price per visit from your time, then offer a monthly contract with a minimum term.</>,
              <>Put schedule, deliverables, turnaround, weather and usage in the contract.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How often should construction progress be photographed by drone?",
      answerText:
        "Weekly or monthly is most common. Fast-moving phases such as site work and framing suit weekly visits; long interior phases can drop to monthly. Let the client's reporting schedule (owner meetings, lender draws) set the rhythm.",
      answer: (
        <p>
          Weekly or monthly is most common. Fast-moving phases such as site work and framing suit weekly visits; long
          interior phases can drop to monthly. Let the client&apos;s reporting schedule (owner meetings, lender draws) set
          the rhythm.
        </p>
      ),
    },
    {
      question: "Can I fly a drone over construction workers?",
      answerText:
        "Only if they are directly participating in your operation, under a covered structure or in a stationary vehicle, or if your flight meets one of the FAA's operations over people categories (14 CFR 107.39). Plan flight paths that avoid crews.",
      answer: (
        <p>
          Only if they are directly participating in your operation, under a covered structure or in a stationary vehicle,
          or if your flight meets one of the FAA&apos;s operations over people categories (
          <Ext href={ECFR_107_39}>14 CFR 107.39</Ext>). Plan flight paths that avoid crews.
        </p>
      ),
    },
    {
      question: "Can I fly higher than 400 feet next to a building under construction?",
      answerText:
        "Part 107 allows it within a 400-foot radius of a structure, up to 400 feet above the structure's top (14 CFR 107.51). Airspace authorization rules still apply in controlled airspace.",
      answer: (
        <p>
          Part 107 allows it within a 400-foot radius of a structure, up to 400 feet above the structure&apos;s top (
          <Ext href={ECFR_107_51}>14 CFR 107.51</Ext>). Airspace authorization rules still apply in controlled airspace.
        </p>
      ),
    },
    {
      question: "Do I need a surveying license for construction drone work?",
      answerText:
        "Not for visual progress photos and video. Certified measurements and survey work are licensed by each state, so check your state board through NCEES before offering survey-grade deliverables.",
      answer: (
        <p>
          Not for visual progress photos and video. Certified measurements and survey work are licensed by each state, so
          check your state board through <Ext href={NCEES_LICENSURE}>NCEES</Ext> before offering survey-grade deliverables.
        </p>
      ),
    },
    {
      question: "What drone do I need for construction progress photos?",
      answerText:
        "A camera drone with a good sensor, reliable GPS and saved waypoints or missions covers most progress work. Mapping and 3D models need overlap-capable flight planning and processing software, which is a separate purchase.",
      answer: (
        <p>
          A camera drone with a good sensor, reliable GPS and saved waypoints or missions covers most progress work. Mapping
          and 3D models need overlap-capable flight planning and processing software, which is a separate purchase.
        </p>
      ),
    },
  ],
  related: ["drone-business-ideas", "commercial-drone-photography-pricing", "drone-mapping-software"],
  cta: {
    title: "Turn every site visit into a delivered, paid job.",
    body: "Quote each visit with an estimate the contractor approves online, deliver the progress set to a branded portal, and keep every month of the project under one client record.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

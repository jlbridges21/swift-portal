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

const FAA_PILOT = "https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot";
const FAA_PART_137 = "https://www.faa.gov/uas/advanced_operations/dispensing_chemicals";
const FAA_OVER_PEOPLE = "https://www.faa.gov/uas/commercial_operators/operations_over_people";
const NCEES_LICENSURE = "https://ncees.org/licensure/";
const PART_107_RULE =
  "https://www.federalregister.gov/documents/2016/06/28/2016-15079/operation-and-certification-of-small-unmanned-aircraft-systems";

export const article: BlogArticle = {
  slug: "drone-business-ideas",
  title: "Drone Business Ideas: 12 Ways to Make Money With a Drone, and Who Pays for Each",
  seoTitle: "Drone Business Ideas: 12 Niches and Who Pays for Each",
  description:
    "Every paid drone niche in the US starts with an FAA Part 107 certificate. Compare 12 drone business ideas by extra licenses, startup costs and who pays.",
  excerpt:
    "Twelve drone business ideas, from real estate and roof inspections to crop spraying, mapping and golf course flyovers. For each: what you need beyond Part 107, what drives startup cost, and who actually pays for the work.",
  category: "drone-business",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "drone business ideas",
  secondaryKeywords: [
    "ways to make money with a drone",
    "drone business opportunities",
    "drone services business ideas",
    "how to make money with a drone",
    "profitable drone business",
    "drone side hustle",
    "commercial drone services",
  ],
  readingMinutes: 10,
  cover: {
    variant: "drone",
    tint: "indigo",
    label: "Business Guide",
    alt: "Illustration of a drone on an indigo background for a guide to drone business ideas",
  },
  quickAnswer: {
    heading: "What are the best drone business ideas?",
    points: [
      <>
        <strong>Easiest to start:</strong> real estate aerials, events, golf course and tourism flyovers. They need a
        good camera drone and Part 107.
      </>,
      <>
        <strong>Steady repeat work:</strong> construction progress, roof and property inspections, insurance claims and
        solar inspections.
      </>,
      <>
        <strong>Highest barrier:</strong> crop spraying needs an FAA Part 137 certificate and exemptions, and
        survey-grade mapping may need a state surveying license.
      </>,
      <>
        <strong>Every paid niche needs Part 107:</strong> the FAA&apos;s Remote Pilot Certificate, a registered drone
        and recurrent training every 24 months.
      </>,
      <>
        <strong>Pick by who pays:</strong> agents, contractors, insurers, farms and venues buy differently, so choose
        the client you can reach first.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The best <strong>drone business ideas</strong> are real estate aerials, roof and property inspections,
        construction progress, events and weddings, agriculture, mapping, cinematography, golf course and tourism
        flyovers, insurance claims and solar inspections. Every one of them requires an FAA Part 107 Remote Pilot
        Certificate in the US, and some need more.
      </p>
      <p>
        The difference between them isn&apos;t the flying. It&apos;s who pays, how often they need you, and what you
        need beyond a camera drone and a certificate. Below, each idea gets the same three answers: what it takes beyond
        Part 107, what drives your startup cost, and who writes the check. There are no made-up income figures here,
        because the honest answer depends on your market and your rates.
      </p>
    </>
  ),
  sections: [
    {
      id: "compare",
      title: "Which drone business ideas need the least to start?",
      tocLabel: "All 12 compared",
      body: () => (
        <>
          <p>
            Start with the table, then read the ideas that fit the clients you can reach. &quot;Beyond Part 107&quot;
            means extra credentials, equipment or skills, not paperwork every pilot already handles.
          </p>
          <ComparisonTable
            caption="12 drone business ideas compared"
            columns={["Idea", "Beyond Part 107", "Main cost drivers", "Who pays"]}
            rows={[
              ["Real estate photography", "Editing skill, fast delivery", "Camera drone, editing software", "Listing agents, brokerages"],
              ["Roof and property inspection", "Report writing; thermal optional", "Zoom or thermal camera, insurance", "Homeowners, roofers, property managers"],
              ["Construction progress", "Consistent repeat flights", "Mapping software, travel", "General contractors, developers"],
              ["Events", "Crowd and venue rules", "Spare batteries, backup aircraft", "Venues, organizers, brands"],
              ["Weddings", "Venue permission, video editing", "Video editing, music licensing", "Couples, wedding videographers"],
              ["Agriculture and spraying", "FAA Part 137 certificate and exemptions", "Spray drone, chemical handling", "Farms, co-ops"],
              ["Mapping and surveying", "Possibly a state surveying license", "Mapping software, GNSS gear", "Engineers, surveyors, developers"],
              ["Cinematography", "Film crew experience", "Cinema-grade drone, crew", "Production companies, agencies"],
              ["Golf course flyovers", "Hole-by-hole planning", "Editing time per hole", "Golf courses, resorts"],
              ["Tourism and hospitality", "Location permissions", "Editing, travel", "Hotels, attractions, tourism boards"],
              ["Insurance claims", "Claims documentation discipline", "Travel, fast turnaround", "Adjusters, carriers, contractors"],
              ["Solar inspections", "Thermal imaging skill", "Radiometric thermal camera", "Solar installers, O&M companies"],
            ]}
          />
          <p>
            Whatever you choose, the certificate comes first. The step-by-step guide on{" "}
            <BlogLink slug="how-to-get-part-107-license">how to get a Part 107 license</BlogLink> covers the FAA test,
            registration and Remote ID.
          </p>
        </>
      ),
    },
    {
      id: "property-ideas",
      title: "Which drone businesses serve real estate and property owners?",
      tocLabel: "Real estate and property",
      body: () => (
        <>
          <h3>1. Real estate drone photography</h3>
          <p>
            The most common entry point. Agents need aerials of the property, the lot lines and the neighborhood, and
            good agents list often. Beyond Part 107 you need editing skill and fast turnaround, because listings have
            deadlines. Cost drivers are a capable camera drone and editing software. Listing agents and brokerages pay,
            usually per listing. My own first agent clients came through networking, not ads, which is typical: agents
            hire people they have met. See{" "}
            <BlogLink slug="real-estate-drone-photography-pricing">real estate drone photography pricing</BlogLink> for
            how to package it.
          </p>
          <h3>2. Roof and property inspections</h3>
          <p>
            Drones get photos of a roof without a ladder. Homeowners, roofers and property managers buy them, and roofers
            can send repeat work. Beyond Part 107, you need a clear report format, and thermal imaging is an optional
            upgrade. Cost drivers are a zoom or thermal camera and liability insurance, which many commercial clients
            ask for. Pricing, report tiers and an example menu are in the guide to{" "}
            <BlogLink slug="drone-roof-inspection-pricing">drone roof inspection pricing</BlogLink>.
          </p>
          <h3>3. Insurance claims documentation</h3>
          <p>
            After storms, adjusters and carriers need roof and property damage documented quickly and safely. Beyond Part
            107, you need disciplined documentation: dated images, locations on the roof and no opinions on coverage.
            Cost drivers are travel and the ability to turn work around fast. Adjusters, carriers and restoration
            contractors pay, often per claim, and work arrives in surges after weather events.
          </p>
          <h3>4. Solar inspections</h3>
          <p>
            <BlogLink slug="thermal-drone-inspections">Thermal imaging</BlogLink> can show panels and cells that run hotter than the rest of an array. Beyond Part 107, you
            need to know how to fly thermal missions and read the results. The main cost driver is a radiometric thermal
            camera. Solar installers and operations and maintenance companies pay, per site or on a recurring schedule.
          </p>
        </>
      ),
    },
    {
      id: "construction-mapping-ag",
      title: "Which drone businesses serve construction, land and agriculture?",
      tocLabel: "Construction, mapping, agriculture",
      body: () => (
        <>
          <h3>5. Construction progress</h3>
          <p>
            Contractors and developers want the same views of a <BlogLink slug="construction-drone-photography">site every week or month</BlogLink> for owners, lenders and their
            own records. Beyond Part 107 you need consistency: same angles, altitude and schedule. Cost drivers are
            mapping or flight-planning software and travel. General contractors and developers pay, ideally on a
            recurring agreement, which makes this one of the steadier niches.
          </p>
          <h3>6. Agriculture and crop spraying</h3>
          <p>
            Imaging fields is a camera job. <BlogLink slug="agricultural-drone-business">Spraying is a different business</BlogLink>. The FAA says{" "}
            <Ext href={FAA_PART_137}>14 CFR Part 137 governs the use of aircraft, including drones, to dispense or spray substances</Ext>
            . Spray drones under 55 pounds (including the load) can operate under Part 107 but need exemptions,
            including from the Part 107 rule on carrying hazardous materials, plus a Part 137 certificate. Heavier
            drones operate under Parts 91 and 137 with further exemptions. Cost drivers are the spray aircraft, the
            certification process and chemical handling. State pesticide applicator rules may also apply. Farms and
            co-ops pay, per acre or per season.
          </p>
          <Callout tone="warning" title="Check the current FAA process before you buy a spray drone">
            <p>
              The FAA&apos;s Part 137 page describes the exemption petition, which it says to file at least 120 days
              before you need it, and the certificate application. Read it in full and confirm the current steps on
              FAA.gov. This is not legal advice.
            </p>
          </Callout>
          <h3>7. Mapping and surveying</h3>
          <p>
            Drones produce <BlogLink slug="drone-mapping-software">orthomosaic maps</BlogLink>, 3D models and volume measurements for stockpiles and sites. Mapping for
            visual reference is open to any Part 107 pilot. Survey work that sets legal boundaries or certified
            measurements is different: states license land surveyors, and{" "}
            <Ext href={NCEES_LICENSURE}>NCEES</Ext> tells candidates to verify the requirements in the state where they
            plan to practice. Cost drivers are processing software, ground control points and accurate GNSS equipment.
            Engineers, surveyors, developers and aggregate companies pay, often per project or per acre.
          </p>
        </>
      ),
    },
    {
      id: "creative-ideas",
      title: "Which drone businesses are creative work for events, film and tourism?",
      tocLabel: "Events, film and tourism",
      body: () => (
        <>
          <h3>8. Events</h3>
          <p>
            Festivals, races, concerts and corporate events want aerial footage. Beyond Part 107 you need to plan around
            crowds: the FAA&apos;s <Ext href={FAA_OVER_PEOPLE}>operations over people</Ext> rule limits which aircraft may
            fly over people, and sustained flight over open-air assemblies requires <BlogLink slug="remote-id-drone-requirements">Remote ID compliance</BlogLink>. Get venue
            permission in writing. Cost drivers are spare batteries, a backup aircraft and insurance, which venues
            often require. Organizers, venues and sponsoring brands pay, usually by the half day or day.
          </p>
          <h3>9. Weddings</h3>
          <p>
            Couples and wedding videographers hire <BlogLink slug="wedding-drone-videography">drone pilots for venue and ceremony shots</BlogLink>. Beyond Part 107 you need
            venue permission, the same people-on-the-ground planning as events, and video editing that matches the main
            film. Cost drivers are editing time and music licensing. Couples pay directly, or a wedding videographer
            subcontracts you for the aerial portion.
          </p>
          <h3>10. Cinematography</h3>
          <p>
            Film, TV and commercial productions need aerial units. Beyond Part 107, productions expect crew experience,
            smooth repeatable moves and often a second operator on camera. Cost drivers are a cinema-grade aircraft and
            crew. Production companies and agencies pay day rates, and most work comes through referrals from crews
            you have worked with.
          </p>
          <h3>11. Golf course flyovers</h3>
          <p>
            Courses use <BlogLink slug="golf-course-drone-flyovers">hole-by-hole flyovers</BlogLink> on their websites, in apps and on tee signs. Beyond Part 107, you need a
            plan for each hole (tee to green, with the hazards visible) and to fly when no one is playing that hole.
            The cost driver is editing time, since each hole is its own clip. Courses and resorts pay per course or per
            hole. A golf course hired me to fly all 18 holes, then hired me again later for more flyovers, a 360 tour
            and marketing content. A course that likes the first set has a reason to come back.
          </p>
          <h3>12. Tourism and hospitality</h3>
          <p>
            Hotels, resorts, attractions and tourism boards use aerials to sell a location. Beyond Part 107, you need
            permission for each location and an eye for marketing content, including vertical clips for social.
            Check airspace and land manager rules for <BlogLink slug="fly-drone-national-parks">parks and beaches</BlogLink> before you quote. Cost drivers are editing and
            travel. Properties and tourism organizations pay per project, with seasonal refreshes.
          </p>
        </>
      ),
    },
    {
      id: "choose",
      title: "How do you choose the right drone business idea?",
      tocLabel: "Choosing a niche",
      body: () => (
        <>
          <p>Answer four questions before you buy anything beyond your first camera drone:</p>
          <ul>
            <li>
              <strong>Who can you reach this month?</strong> If you know agents, start with real estate. If you know
              contractors or roofers, start with progress or inspections. The first clients usually come from people
              you already know.
            </li>
            <li>
              <strong>Does the client need you again?</strong> Construction, solar and property management repeat.
              Weddings rarely do. Repeat niches lower your marketing cost per job.
            </li>
            <li>
              <strong>What does the extra credential cost in time?</strong> Part 137 and surveying licensure take far
              longer than buying a better camera.
            </li>
            <li>
              <strong>Can one aircraft cover two niches?</strong> A camera drone covers real estate, golf, tourism and
              events. Pairing one fast-paying niche with one repeat niche smooths out slow months.
            </li>
          </ul>
          <p>
            The FAA did not require insurance in its <Ext href={PART_107_RULE}>2016 Part 107 final rule</Ext>, saying it
            lacked the authority, but clients in almost every niche above <BlogLink slug="drone-insurance-for-business">ask for it</BlogLink>, so price it into every plan. The
            same applies to the FAA&apos;s <Ext href={FAA_PILOT}>recurrent training</Ext> every 24 calendar months.
          </p>
          <p>
            Once you have picked a niche, the full plan for getting licensed, insured and booked is in{" "}
            <BlogLink slug="how-to-start-drone-photography-business">how to start a drone photography business</BlogLink>.
            The free{" "}
            <SiteLink href="/resources/drone-photography-business-plan-template">drone business plan template</SiteLink>{" "}
            helps you write down the niche, clients, pricing and costs.
          </p>
          <ProductCallout title="Run every niche from one place, from quote to paid delivery">
            <p>
              ShootPortal gives drone businesses a website with a page for each town you serve, a request form with an
              instant estimate and travel by driving distance, estimates clients approve online, scheduling with drive
              time, payments straight to your Stripe account and delivery with downloads that unlock once the balance is paid. See{" "}
              <SiteLink href="/drone-business-management-software">drone business management software</SiteLink>.
            </p>
          </ProductCallout>
          <KeyTakeaways
            items={[
              <>Every paid drone niche in the US starts with a Part 107 Remote Pilot Certificate.</>,
              <>Spraying needs FAA Part 137 approval, and survey-grade mapping may need a state license.</>,
              <>Real estate, golf, tourism and events can share one camera drone.</>,
              <>Construction, solar and property management bring repeat work.</>,
              <>Choose the niche whose buyers you can reach first, then add a second that repeats.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the easiest drone business to start?",
      answerText:
        "Real estate aerial photography is usually the easiest, because a camera drone covers it, agents list homes often, and you can find clients through local networking. Golf course and tourism flyovers use the same equipment.",
      answer: (
        <p>
          Real estate aerial photography is usually the easiest, because a camera drone covers it, agents list homes
          often, and you can find clients through local networking. Golf course and tourism flyovers use the same
          equipment.
        </p>
      ),
    },
    {
      question: "Do I need a license to start a drone business?",
      answerText:
        "Yes. In the US, flying for pay requires an FAA Remote Pilot Certificate under Part 107, a registered drone that meets Remote ID rules, and recurrent training every 24 calendar months. Crop spraying also needs a Part 137 certificate, and survey work may need a state surveying license.",
      answer: (
        <p>
          Yes. In the US, flying for pay requires an FAA Remote Pilot Certificate under Part 107, a registered drone
          that meets Remote ID rules, and recurrent training every 24 calendar months. Crop spraying also needs a Part
          137 certificate, and survey work may need a state surveying license.
        </p>
      ),
    },
    {
      question: "Can I start a crop spraying drone business with just Part 107?",
      answerText:
        "No. The FAA says Part 137 governs drones that dispense or spray substances. Drones under 55 pounds can fly under Part 107 but need exemptions and a Part 137 certificate; heavier drones fly under Parts 91 and 137. State pesticide rules may also apply.",
      answer: (
        <p>
          No. The FAA says Part 137 governs drones that dispense or spray substances. Drones under 55 pounds can fly
          under Part 107 but need exemptions and a Part 137 certificate; heavier drones fly under Parts 91 and 137. State
          pesticide rules may also apply.
        </p>
      ),
    },
    {
      question: "Which drone business has the most repeat clients?",
      answerText:
        "Construction progress, solar inspections and property management inspections tend to repeat, because the client needs the same capture on a schedule. Real estate agents also repeat with every new listing.",
      answer: (
        <p>
          Construction progress, solar inspections and property management inspections tend to repeat, because the
          client needs the same capture on a schedule. Real estate agents also repeat with every new listing.
        </p>
      ),
    },
    {
      question: "Do I need insurance for a drone business?",
      answerText:
        "The FAA does not require it; its 2016 Part 107 rule said it lacked the authority. Most commercial clients, venues and contractors ask for proof of liability coverage, and you are liable for damage either way, so most drone businesses carry it.",
      answer: (
        <p>
          The FAA does not require it; its 2016 Part 107 rule said it lacked the authority. Most commercial clients,
          venues and contractors ask for proof of liability coverage, and you are liable for damage either way, so most
          drone businesses carry it.
        </p>
      ),
    },
  ],
  related: ["how-to-start-drone-photography-business", "drone-roof-inspection-pricing", "real-estate-drone-photography-pricing"],
  cta: {
    title: "Pick your niche, then run every job from quote to paid delivery in one place.",
    body: "Publish a website with your services and town pages, quote with travel by driving distance, schedule with drive time, take payments to your own Stripe account and deliver with downloads that unlock once the balance is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  InlineCta,
  KeyTakeaways,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";

const HOMEGUIDE_ROOF = "https://homeguide.com/costs/drone-roof-inspection-cost";
const ANGI_ROOF = "https://www.angi.com/articles/drone-roof-inspection-cost.htm";
const HOMEADVISOR_ROOF = "https://www.homeadvisor.com/cost/inspectors-and-appraisers/hire-a-roof-inspector/";
const FAA_PILOT = "https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot";
const FAA_OVER_PEOPLE = "https://www.faa.gov/uas/commercial_operators/operations_over_people";
const FAA_REGISTER = "https://www.faa.gov/uas/getting_started/register_drone";
const FAA_REMOTE_ID = "https://www.faa.gov/uas/getting_started/remote_id";
const PART_107_RULE =
  "https://www.federalregister.gov/documents/2016/06/28/2016-15079/operation-and-certification-of-small-unmanned-aircraft-systems";

export const article: BlogArticle = {
  slug: "drone-roof-inspection-pricing",
  title: "Drone Roof Inspection Pricing: How to Price Roof Jobs, Reports and Thermal Add-Ons",
  seoTitle: "Drone Roof Inspection Pricing: Per Roof, Square and Report",
  description:
    "Homeowners report paying $150 to $600 for a drone roof inspection, per HomeGuide. See the pricing models, report tiers and an example menu you can adapt.",
  excerpt:
    "Consumer cost guides put a drone roof inspection at roughly $150 to $600. This guide shows how pilots turn that into a price: per roof, per square or by report tier, with thermal as an add-on, plus what homeowners, roofers and insurers expect in the report and the FAA rules that apply.",
  category: "pricing-payments",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "drone roof inspection pricing",
  secondaryKeywords: [
    "how much to charge for drone roof inspection",
    "drone roof inspection cost",
    "drone roof inspection rates",
    "thermal roof inspection drone price",
    "drone roof report pricing",
    "drone inspection pricing per square",
    "roof inspection drone business",
  ],
  readingMinutes: 8,
  cover: {
    variant: "pricetag",
    tint: "teal",
    label: "Pricing Guide",
    alt: "Illustration of a price tag on a teal background for a drone roof inspection pricing guide",
  },
  quickAnswer: {
    heading: "How much should you charge for a drone roof inspection?",
    points: [
      <>
        <strong>Consumer guides put most jobs at about $150 to $600.</strong> HomeGuide says most homeowners pay about
        $375 for a standard visual inspection.
      </>,
      <>
        <strong>Thermal costs more:</strong> HomeGuide lists thermal drone inspections at $400 to $600, and a
        certification report for an insurer or lender at $75 to $200 extra.
      </>,
      <>
        <strong>Price the report, not the flight.</strong> Use a per-roof base with size bands, or price per roofing
        square on large and commercial roofs.
      </>,
      <>
        <strong>Sell report tiers:</strong> photos only, an annotated photo report, and a full report with
        measurements or thermal imaging.
      </>,
      <>
        <strong>Part 107 applies to every paid flight,</strong> and the FAA does not require insurance, but most
        roofers and insurers will ask for it.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Drone roof inspection pricing</strong> usually lands between about $150 and $600 per residential roof,
        based on what homeowners report paying in national cost guides. Most pilots charge a base price per roof by
        size, then add thermal imaging, measurements or a written report as separate line items.
      </p>
      <p>
        That range is wide because a roof inspection is really three products: the flight, the images and the report.
        A roofer may only want clear photos of every slope. An insurance adjuster may want annotated damage photos tied
        to a claim. A homeowner wants to know, in plain words, whether the roof needs work. This guide shows the
        published numbers, the pricing models pilots use, what each type of client expects in the report, the FAA rules
        that apply, and an example price menu you can adapt.
      </p>
    </>
  ),
  sections: [
    {
      id: "published-ranges",
      title: "How much does a drone roof inspection cost?",
      tocLabel: "Published price ranges",
      body: () => (
        <>
          <p>
            Three national consumer cost guides publish drone roof inspection prices. They measure what customers report
            paying, not what a sustainable inspection business should charge, so treat them as a market check rather
            than a rate card.
          </p>
          <ComparisonTable
            caption="Published drone roof inspection price ranges"
            columns={["Source", "What it reports", "Page date"]}
            rows={[
              [
                <Ext key="hg" href={HOMEGUIDE_ROOF}>
                  HomeGuide
                </Ext>,
                "$150 to $600; most pay about $375. Standard visual $150 to $400, thermal $400 to $600, LiDAR or 3D mapping $400 to $800. Certification report for an insurer or lender adds $75 to $200.",
                "Jan. 6, 2026",
              ],
              [
                <Ext key="angi" href={ANGI_ROOF}>
                  Angi
                </Ext>,
                "Typical $120 to $600; $80 to $250 per flight hour",
                "Updated Jul. 8, 2026",
              ],
              [
                <Ext key="ha" href={HOMEADVISOR_ROOF}>
                  HomeAdvisor
                </Ext>,
                "Average $150 to $400",
                "Jun. 19, 2026",
              ],
            ]}
            note="Figures as published on each page when last checked on October 15, 2026. The sites blocked automated access on December 16, 2026, so check each page for current numbers. National consumer data that won't match every local market."
          />
          <p>
            The three sources overlap around $150 to $600, which makes roof work the most consistent drone service in
            public cost data. The extras are where the spread comes from: thermal imaging, <BlogLink slug="drone-mapping-software">3D models</BlogLink> and certification
            reports each roughly double the job. For how roof work compares with listing aerials, video and mapping,
            see the broader guide on{" "}
            <BlogLink slug="drone-photography-pricing-guide">how much to charge for drone photography</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "pricing-models",
      title: "Should you price roof inspections per roof, per square or by report?",
      tocLabel: "Pricing models",
      body: () => (
        <>
          <p>
            Pick the model that matches how your client thinks about the job. Roofing contractors think in squares (one
            square is 100 square feet of roof). Homeowners think in one price for their house. Insurers and adjusters
            think in deliverables.
          </p>
          <ComparisonTable
            caption="Drone roof inspection pricing models"
            columns={["Model", "How it works", "Best for", "Watch out for"]}
            rows={[
              [
                "Per roof, by size band",
                "One flat price for small, medium and large homes",
                "Homeowners, home sale inspections",
                "Steep, cut-up roofs that take twice the photos",
              ],
              [
                "Per square",
                "A rate per 100 sq ft of roof, with a minimum",
                "Commercial flat roofs, roofers sending volume",
                "Clients who don't know their roof area; set a minimum",
              ],
              [
                "Report tiers",
                "Photos only, annotated report, full report",
                "Mixed clients; lets each buy what they need",
                "Report writing time; price it honestly",
              ],
              [
                "Hourly or per flight hour",
                "Angi lists $80 to $250 per flight hour",
                "Large or unusual sites with unclear scope",
                "Editing and report time sit outside the flight",
              ],
              [
                "Thermal as an add-on",
                "Base inspection plus a thermal line item",
                "Moisture and insulation questions, flat roofs",
                "Thermal needs the right weather and timing",
              ],
            ]}
          />
          <h3>Per roof with size bands</h3>
          <p>
            The simplest model for residential work. Set three bands by home size or roof area, and add a
            &quot;complex roof&quot; surcharge for steep pitches, many facets or tall homes that need more flights. One
            price for one house is easy for a homeowner to approve.
          </p>
          <h3>Per square</h3>
          <p>
            For commercial and large residential roofs, a rate per square scales with the work. Always pair it with a
            job minimum so a small roof still covers your drive and setup. If the client can&apos;t give you the roof
            area, quote from a satellite measurement and state the assumption on the estimate.
          </p>
          <h3>Report tiers</h3>
          <p>
            The report is what the client is buying, so tiering it is the cleanest way to serve different clients with
            one menu. A roofer who will climb up anyway might only need a photo set. A homeowner buying a house needs a
            written summary. <BlogLink slug="thermal-drone-inspections">Thermal and 3D</BlogLink> sit on top.
          </p>
          <p>
            Run your own numbers through the free{" "}
            <SiteLink href="/tools/drone-photography-pricing-calculator">drone photography pricing calculator</SiteLink>{" "}
            to check that each tier covers flight time, image review, report writing, travel and a margin.
          </p>
        </>
      ),
    },
    {
      id: "report-expectations",
      title: "What do homeowners, roofers and insurers expect in a drone roof report?",
      tocLabel: "What clients expect",
      body: () => (
        <>
          <p>
            Before you quote, ask who will read the report and what decision it supports. The same flight can produce
            three different deliverables.
          </p>
          <ComparisonTable
            caption="What each client type usually wants from a drone roof inspection"
            columns={["Client", "What they need", "What to include"]}
            rows={[
              [
                "Homeowner or buyer",
                "A clear answer on condition and next steps",
                "Overview photos, close-ups of problem areas, plain-language notes, a summary page",
              ],
              [
                "Roofing contractor",
                "Fast, complete coverage to estimate the job",
                "Every slope and facet, penetrations, flashing, gutters, consistent file names; measurements if offered",
              ],
              [
                "Insurance adjuster or carrier",
                "Documentation tied to a claim or policy",
                "Date and time of capture, address, location of each photo on the roof, annotated damage, no opinions on coverage",
              ],
              [
                "Property manager",
                "Condition over time across buildings",
                "The same angles every visit, a dated comparison, a short issues list",
              ],
            ]}
          />
          <Callout tone="warning" title="Describe what you saw, not what it costs to fix">
            <p>
              Unless you are a licensed roofer or inspector, report observations (&quot;lifted shingles on the north
              slope, photos 14 to 18&quot;) rather than repair estimates or causes of damage. Some states license home
              and roof inspectors, so check your state&apos;s rules before you call your product an
              &quot;inspection report.&quot; This is not legal advice.
            </p>
          </Callout>
          <p>A simple checklist for every roof report:</p>
          <ul>
            <li>Property address, date, time and weather at capture</li>
            <li>Overview images from all four sides and a top-down view</li>
            <li>Close-ups of each slope, ridge, valley, vent, chimney and skylight</li>
            <li>Every issue numbered and marked on an overview image</li>
            <li>Thermal images with the temperature scale shown, if thermal was purchased</li>
            <li>A one-page summary in plain language, and the original files on request</li>
          </ul>
        </>
      ),
    },
    {
      id: "example-menu",
      title: "What does a drone roof inspection price menu look like?",
      tocLabel: "Example price menu",
      body: (ctx) => (
        <>
          <p>
            Here is an example menu built on the published ranges above. The prices are illustrations only, not market
            rates: replace each with numbers from your own costs and local market.
          </p>
          <ComparisonTable
            caption="Example drone roof inspection price menu (illustrative, set your own)"
            columns={["Item", "What's included", "Example price"]}
            rows={[
              ["Photo set, roof up to 2,500 sq ft", "Overview and slope photos, delivered same day", "$175"],
              ["Photo set, roof over 2,500 sq ft", "Same, more facets and flights", "$250"],
              ["Annotated report", "Photo set plus numbered issues and a summary page", "+$125"],
              ["Thermal add-on", "Thermal images of the roof, scheduled for suitable conditions", "+$200"],
              ["Commercial roof", "Per square, with a job minimum", "$X per square, $400 minimum"],
              ["Travel", "By driving distance beyond your free zone", "Per mile or by distance tier"],
              ["Rush delivery", "Report within 24 hours", "+$75"],
            ]}
            note="Example prices only, chosen to sit inside the HomeGuide, Angi and HomeAdvisor ranges. They are not a recommendation for your market."
          />
          <Steps
            items={[
              {
                title: "Find your floor",
                body: (
                  <p>
                    Add on-site time, image review, report writing, drive time, an equipment reserve and insurance per
                    job. That total is the least you can charge.
                  </p>
                ),
              },
              {
                title: "Compare with the market",
                body: (
                  <p>
                    If your floor sits above the published ranges, cut report time with a template, not your margin. If
                    it sits far below, you are probably underpricing.
                  </p>
                ),
              },
              {
                title: "Price volume for roofers separately",
                body: (
                  <p>
                    A roofer sending several roofs a month may get a lower photo-set price, but keep the report tiers at
                    full price.
                  </p>
                ),
              },
              {
                title: "Write the scope on every estimate",
                body: (
                  <p>
                    Roof size assumed, deliverables, turnaround, weather rescheduling and what happens if the site
                    can&apos;t be flown safely.
                  </p>
                ),
              },
            ]}
          />
          <InlineCta
            trialDays={ctx.trialDays}
            title="Quote your next roof job with travel and a deposit built in"
            body="ShootPortal turns your roof menu into a service catalog, adds travel by driving distance to the client's instant estimate, sends estimates with versions and a valid-until date, and keeps downloads locked until the balance is paid."
          />
          <p>
            If you run inspections alongside real estate and video work, see how{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> keeps
            quotes, scheduling, payments and delivery on one project per job.
          </p>
        </>
      ),
    },
    {
      id: "faa-insurance",
      title: "What FAA rules and insurance apply to drone roof inspections?",
      tocLabel: "Part 107 and insurance",
      body: () => (
        <>
          <p>
            A paid roof inspection is a commercial flight, so it falls under the FAA&apos;s small drone rule. The basics:
          </p>
          <ul>
            <li>
              <strong>Remote Pilot Certificate.</strong> The FAA requires you to <BlogLink slug="part-107-study-guide">pass the knowledge test</BlogLink> and hold a{" "}
              <Ext href={FAA_PILOT}>Remote Pilot Certificate</Ext>, and to complete online recurrent training every 24
              calendar months. See the <SiteLink href="/glossary#part-107">Part 107</SiteLink> glossary entry for the
              short version.
            </li>
            <li>
              <strong>Registration and Remote ID.</strong> Drones flown under Part 107 must be{" "}
              <Ext href={FAA_REGISTER}>registered</Ext> and meet <Ext href={FAA_REMOTE_ID}>Remote ID</Ext> rules.
            </li>
            <li>
              <strong>Neighbors and roads.</strong> Residential roofs put you close to people who aren&apos;t part of
              the job. The FAA&apos;s <Ext href={FAA_OVER_PEOPLE}>operations over people</Ext> rule sets which aircraft
              may fly over people and moving vehicles, and says not to fly over non-participants who aren&apos;t under a
              covered structure or in a stationary covered vehicle unless your aircraft qualifies.
            </li>
            <li>
              <strong>Airspace.</strong> Homes near airports may <BlogLink slug="laanc-explained">need authorization before you fly</BlogLink>. Check the airspace
              when you quote, not on arrival.
            </li>
          </ul>
          <h3>Do you need insurance for roof inspections?</h3>
          <p>
            The FAA said in its <Ext href={PART_107_RULE}>2016 Part 107 final rule</Ext> that it lacks the authority to
            require insurance. In practice, roofing companies, property managers and insurers that hire inspection
            pilots commonly ask for <BlogLink slug="drone-insurance-for-business">proof of liability coverage</BlogLink>, and you are liable for damage either way. Get quotes
            for the limits your clients ask for and build the premium into every job price.
          </p>
          <Callout tone="note" title="Check the current rules">
            <p>
              FAA rules change, and states and cities may add their own. Confirm the current requirements on FAA.gov
              before you fly. This guide is not legal or insurance advice.
            </p>
          </Callout>
          <p>
            Still deciding whether roof work fits your business? The roundup of{" "}
            <BlogLink slug="drone-business-ideas">drone business ideas</BlogLink> compares inspections with real estate,
            mapping, events and other niches.
          </p>
          <KeyTakeaways
            items={[
              <>Published consumer ranges overlap around $150 to $600 per residential roof.</>,
              <>Thermal, 3D and certification reports are the main reasons a job costs more.</>,
              <>Use per-roof bands for homeowners, per-square pricing for commercial roofs and report tiers for both.</>,
              <>Ask who reads the report, then deliver what that reader needs.</>,
              <>Fly under Part 107, check airspace and people on the ground, and carry the insurance clients ask for.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How much does a drone roof inspection cost a homeowner?",
      answerText:
        "HomeGuide (January 2026) reports $150 to $600, with most homeowners paying about $375 for a standard visual inspection. Angi (July 2026) reports $120 to $600 typical, and HomeAdvisor (June 2026) averages $150 to $400.",
      answer: (
        <p>
          HomeGuide (January 2026) reports $150 to $600, with most homeowners paying about $375 for a standard visual
          inspection. Angi (July 2026) reports $120 to $600 typical, and HomeAdvisor (June 2026) averages $150 to $400.
        </p>
      ),
    },
    {
      question: "How much extra should I charge for a thermal roof inspection?",
      answerText:
        "HomeGuide lists thermal drone roof inspections at $400 to $600, compared with $150 to $400 for a standard visual inspection. Price thermal as an add-on that covers the camera, the extra flight in suitable conditions and the time to interpret the images.",
      answer: (
        <p>
          HomeGuide lists thermal drone roof inspections at $400 to $600, compared with $150 to $400 for a standard
          visual inspection. Price thermal as an add-on that covers the camera, the extra flight in suitable conditions
          and the time to interpret the images.
        </p>
      ),
    },
    {
      question: "Should I charge roofers less than homeowners?",
      answerText:
        "Many pilots offer roofers a lower photo-set price in exchange for regular volume, because the roofer needs coverage rather than a written report. Keep report tiers and thermal at full price, and set a job minimum so small roofs still cover your travel.",
      answer: (
        <p>
          Many pilots offer roofers a lower photo-set price in exchange for regular volume, because the roofer needs
          coverage rather than a written report. Keep report tiers and thermal at full price, and set a job minimum so
          small roofs still cover your travel.
        </p>
      ),
    },
    {
      question: "Do I need a Part 107 certificate for roof inspections?",
      answerText:
        "Yes. A paid roof inspection is a commercial flight, so the FAA requires a Remote Pilot Certificate, a registered drone that meets Remote ID rules, and recurrent training every 24 calendar months. Check FAA.gov for the current requirements.",
      answer: (
        <p>
          Yes. A paid roof inspection is a commercial flight, so the FAA requires a Remote Pilot Certificate, a
          registered drone that meets Remote ID rules, and recurrent training every 24 calendar months. Check FAA.gov for
          the current requirements.
        </p>
      ),
    },
    {
      question: "Is insurance required for drone roof inspections?",
      answerText:
        "Not by the FAA, which said in its 2016 Part 107 rule that it lacks authority to require insurance. Roofing companies, property managers and insurers commonly ask for proof of liability coverage, and you remain liable for damage, so most inspection pilots carry it.",
      answer: (
        <p>
          Not by the FAA, which said in its 2016 Part 107 rule that it lacks authority to require insurance. Roofing
          companies, property managers and insurers commonly ask for proof of liability coverage, and you remain liable
          for damage, so most inspection pilots carry it.
        </p>
      ),
    },
  ],
  related: ["drone-photography-pricing-guide", "drone-business-ideas", "how-to-get-part-107-license"],
  cta: {
    title: "Quote roof jobs the same way every time, and get paid before the report goes out.",
    body: "Turn your roof menu into instant estimates with driving-distance travel fees, take a deposit on approval, and deliver the photos with downloads that unlock once the balance is paid. ShootPortal takes 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

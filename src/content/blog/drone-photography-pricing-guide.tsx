import { FreeResourceCallout } from "@/components/blog/free-resource-callout";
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
  Steps,
} from "@/components/blog/article-parts";
import { CostBreakdown, SampleEstimate } from "@/components/blog/business-diagrams";
import { ProductCallout, TrialCard, WorkflowCoverageMap } from "@/components/blog/conversion-parts";
import { AllInOnePlatform, AppScreen, TwoSidedScreens } from "@/components/blog/app-screen";
import { JobPriceCalculator } from "@/components/blog/job-price-calculator";

const THUMBTACK_AERIAL = "https://www.thumbtack.com/p/aerial-photography-prices";
const THUMBTACK_PHOTO = "https://www.thumbtack.com/p/photographer-prices";
const THUMBTACK_RE = "https://www.thumbtack.com/p/real-estate-photography-prices";
const DRONE_U = "https://www.thedroneu.com/?p=42749";
const HOMEGUIDE_ROOF = "https://homeguide.com/costs/drone-roof-inspection-cost";
const ANGI_ROOF = "https://www.angi.com/articles/drone-roof-inspection-cost.htm";
const HOMEADVISOR_ROOF = "https://www.homeadvisor.com/cost/inspectors-and-appraisers/hire-a-roof-inspector/";
const PFRE_VIDEO = "https://photographyforrealestate.net/what-can-you-charge-for-real-estate-video/";

export const article: BlogArticle = {
  slug: "drone-photography-pricing-guide",
  title: "Drone Photography Pricing: How Much to Charge per Hour, per Job and for Travel",
  seoTitle: "Drone Photography Pricing: What to Charge per Job & Hour",
  description:
    "Drone photography pricing with sourced rates for real estate, video, inspections and mapping, travel fees by driving distance, add-ons and a cost-plus tool.",
  excerpt:
    "Published drone rates vary widely, and most numbers online are guesses. This guide separates what clients report paying from what pilots suggest, then shows how to build your price from your own costs, charge travel by driving distance, and sell add-ons.",
  category: "pricing-payments",
  authorId: "jackson-bridges",
  publishedAt: "2026-10-15",
  updatedAt: "2026-12-16",
  factsVerifiedAt: "2026-10-15",
  primaryKeyword: "how much to charge for drone photography",
  secondaryKeywords: [
    "drone photography rates",
    "aerial photography prices",
    "how much to charge for drone photography",
    "real estate drone photography pricing",
    "drone travel fee",
    "travel fee calculator by mileage",
    "drone video pricing",
    "drone roof inspection cost",
    "property website add-on",
  ],
  readingMinutes: 15,
  cover: {
    variant: "drone",
    tint: "amber",
    label: "Pricing Guide",
    alt: "Illustration of a drone over a price tag on an amber background",
  },
  quickAnswer: {
    heading: "How much should you charge for drone photography?",
    points: [
      <>
        <strong>Consumer data puts a typical drone photography job at about $180 to $377.</strong>{" "}
        Thumbtack&apos;s photographer price table lists aerial work at about $125 an hour and $333 a job. Pilot-side
        guides such as Drone U suggest higher rates.
      </>,
      <>
        <strong>Price by job type:</strong> real estate aerials, commercial property, video, roof inspections,
        construction progress and mapping each have their own logic.
      </>,
      <>
        <strong>Start from your costs:</strong> flight time, editing, admin, travel, equipment replacement and
        insurance, then add margin.
      </>,
      <>
        <strong>Charge travel by driving distance</strong> beyond a free zone, per mile or by distance tiers, so one
        package price works across your whole area.
      </>,
      <>
        <strong>Sell add-ons on real estate jobs:</strong> extra clips, twilight aerials, rush delivery, and listing
        marketing (a property website and Social Media Kit built from your aerials).
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>How much to charge for drone photography</strong> is confusing because everyone uses a different pricing model. Ask ten pilots
        what they charge and you&apos;ll get ten answers: some quote by the hour, some by the deliverable, and some have a
        single &quot;drone package&quot; that hasn&apos;t changed since their first aircraft. Clients are just as
        confused, seeing a bargain listing special in one place and a four-figure commercial quote in another.
      </p>
      <p>
        I&apos;m Jackson, a Part 107 drone and real estate photographer on the Gulf Coast. This guide collects the
        published rate data that exists, says where each number comes from and how old it is, and says plainly where no
        reliable public number exists. Then it shows how to build your own rates from your costs, how to charge travel
        by driving distance, which add-ons raise the value of a job, and how to quote the same way every time so the
        margin you priced in actually reaches your bank account.
      </p>
      <Callout tone="note" title="How to read the numbers in this guide">
        <p>
          Every market figure links to its source, with the publisher and date. Consumer cost guides (Thumbtack,
          HomeGuide, Angi, HomeAdvisor) reflect what customers report paying. Pilot-side guides (Drone U, PFRE) reflect
          what operators suggest charging. Neither is a survey of your local market. Figures marked as examples are for
          illustration only.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "what-published-data-says",
      title: "How much does drone photography cost? The published ranges",
      tocLabel: "Published price ranges",
      body: () => (
        <>
          <p>
            No national survey of drone service rates turned up in our research. What exists is a handful of consumer
            cost guides and pilot-education sites with example rate cards. Read this table as a rough map, not a price
            list.
          </p>
          <ComparisonTable
            caption="Published drone service price ranges by source"
            columns={["Service", "Published range", "Source and type"]}
            rows={[
              [
                "Drone/aerial photography, job total",
                "Typical $180 to $377 (low $114, high $708)",
                <span key="s1">
                  <Ext href={THUMBTACK_AERIAL}>Thumbtack aerial cost guide</Ext> (checked Dec. 16, 2026). Consumer guide.
                </span>,
              ],
              [
                "Aerial photography (photographer price table)",
                "Avg. $333 a job ($233 to $475); avg. $125/hr",
                <span key="s2">
                  <Ext href={THUMBTACK_PHOTO}>Thumbtack photography prices</Ext> (checked Dec. 16, 2026). Consumer guide.
                </span>,
              ],
              [
                "Aerial photo, hourly (pilot-quoted)",
                "$150 to $400/hr",
                <span key="s3">
                  <Ext href={DRONE_U}>Drone U pricing guide</Ext> (May 30, 2026). Operator guidance, not a survey.
                </span>,
              ],
              [
                "Drone roof inspection",
                "$150 to $600 (most pay about $375)",
                <span key="s4">
                  <Ext href={HOMEGUIDE_ROOF}>HomeGuide</Ext> (Jan. 6, 2026). Consumer guide.
                </span>,
              ],
              [
                "Drone roof inspection",
                "Typical $120 to $600; $80 to $250 per flight hour",
                <span key="s5">
                  <Ext href={ANGI_ROOF}>Angi</Ext> (updated Jul. 8, 2026). Consumer guide.
                </span>,
              ],
              [
                "Drone roof inspection",
                "Average $150 to $400",
                <span key="s6">
                  <Ext href={HOMEADVISOR_ROOF}>HomeAdvisor</Ext> (Jun. 19, 2026). Consumer guide.
                </span>,
              ],
              [
                "Event coverage (pilot-quoted)",
                "$150 to $350/hr; half day $500, full day $800 (examples)",
                <span key="s7">
                  <Ext href={DRONE_U}>Drone U</Ext> (May 30, 2026). Operator guidance.
                </span>,
              ],
              [
                "Construction / surveying (pilot-quoted)",
                "$250 to $600/hr",
                <span key="s8">
                  <Ext href={DRONE_U}>Drone U</Ext> (May 30, 2026). Operator guidance.
                </span>,
              ],
              [
                "Mapping (pilot-quoted)",
                "About $5 to $20/acre (illustrative)",
                <span key="s9">
                  <Ext href={DRONE_U}>Drone U</Ext> (May 30, 2026). Operator guidance.
                </span>,
              ],
              [
                "Drone footage for video production",
                "$200 to $5,000 per day",
                <span key="s10">
                  <Ext href={PFRE_VIDEO}>PFRE</Ext> (Feb. 11, 2022). Industry blog; older and very broad.
                </span>,
              ],
            ]}
            note="Prices as published on each page; Thumbtack checked December 16, 2026, other sources October 15, 2026. National figures that won't match every local market."
          />
          <h3>Why the sources disagree</h3>
          <p>
            Thumbtack&apos;s figures come from what customers on its marketplace report paying, which includes a
            lot of short, simple residential jobs. Drone U&apos;s $150 to $400 an hour is a training company&apos;s view
            of what a professional operator should quote, and its guide calls them examples, not standards. Consumer data
            tends to run lower than &quot;what you should charge&quot; guides. Both can be right: one measures the market
            as it is, the other where a sustainable business needs to be. Roof inspection is the most consistent set,
            with three consumer guides overlapping around $150 to $600.
          </p>
          <p>
            To turn these ranges into a price for one job, use the free{" "}
            <SiteLink href="/tools/drone-photography-pricing-calculator">drone photography pricing calculator</SiteLink>.
          </p>
          <p>
            Hiring a pilot rather than pricing your own work? See <BlogLink slug="how-much-does-drone-photography-cost">how much drone photography costs</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "pricing-structures",
      title: "Should you charge hourly, per project or per deliverable?",
      tocLabel: "Pricing structures",
      body: () => (
        <>
          <p>
            Pick a structure before you pick a number. The same pilot can use different structures for different
            clients; the mistake is using one for everything.
          </p>
          <ComparisonTable
            caption="Drone pricing structures compared"
            columns={["Structure", "Best for", "Watch out for"]}
            rows={[
              ["Hourly (with a minimum)", "Open-ended commercial work, crew days", "You earn less as you get faster"],
              ["Half-day / full-day", "Events, productions", "Define hours, breaks, overtime and whether editing is included"],
              ["Per project", "Most commercial and real estate clients", "Scope creep; put assumptions on the quote"],
              ["Per deliverable", "Repeat buyers such as agents", "Deliverables that hide long edit times"],
              ["Recurring retainer", "Construction progress, property managers", "Locking in a rate with no review date"],
            ]}
          />
          <h3>Hourly and day rates</h3>
          <p>
            Hourly pricing is easy to explain and protects you when scope is fuzzy. Thumbtack&apos;s aerial guide notes
            that shoots running past 90 minutes commonly add about $50 to $70 per extra hour, and many pilots treat a
            first hour or minimum call-out as the real base price. Day rates suit events and productions; Drone U&apos;s
            examples put event coverage around $500 for a half day and $800 for a full day.
          </p>
          <h3>Per project and per deliverable</h3>
          <p>
            A flat project price is what most clients prefer: one number, one approval. Build it from the cost-plus
            worksheet below and put the assumptions on the quote (acreage, number of flights, revision rounds) so changes
            become paid change orders. Real estate agents think in deliverables: Thumbtack&apos;s{" "}
            <Ext href={THUMBTACK_RE}>real estate photography guide</Ext> lists individual pros selling eight retouched
            drone shots for $200 and an aerial and exterior add-on for $150 (single-provider examples).
          </p>
          <h3>Recurring retainers</h3>
          <p>
            Construction and property management clients may want the same capture every week or month. The only
            sourced example we found is Drone U&apos;s progress flight priced at $300 and later raised to $450, with
            recurring contracts priced as &quot;custom.&quot; Build a per-visit cost-plus price, decide what commitment
            discount (if any) the guaranteed volume is worth, and write a rate review date into the agreement.
          </p>
        </>
      ),
    },
    {
      id: "pricing-by-job-type",
      title: "How to price each type of drone job",
      tocLabel: "Pricing by job type",
      body: () => (
        <>
          <h3>Real estate drone photography pricing</h3>
          <p>
            The highest-volume, most price-sensitive segment. Thumbtack&apos;s real estate guide shows pros offering
            unlimited aerials for $249 or eight retouched drone shots for $200; its aerial guide includes a pro quoting
            $400 to $450 for a 60 to 90 second real estate video with editing. Drone U&apos;s examples are 20 photos plus a
            short video for $300 and a video package for $600. Listing aerials are often an add-on to ground photography,
            so the profitable question is how much extra time the flight adds to a job you&apos;re already on. The{" "}
            <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink>{" "}
            covers packaging aerials into listing packages.
          </p>
          <p>
            The full breakdown, with an example add-on menu, is in <BlogLink slug="real-estate-drone-photography-pricing">real estate drone photography pricing</BlogLink>.
          </p>
          <h3>Commercial property</h3>
          <p>
            Brokers, owners and developers need more angles, more coordination, sometimes <BlogLink slug="drone-airspace-classes">controlled airspace</BlogLink>, and usage
            rights. One pro on Thumbtack&apos;s real estate page lists commercial drone packages from $400, and
            Thumbtack&apos;s photography page notes that a commercial job with multiple structures may exceed $2,000.
            Quote per project, list each deliverable and state the licensing terms.
          </p>
          <h3>Aerial videography</h3>
          <p>
            Video is where editing time can quietly double the job. PFRE&apos;s 2022 article cites drone footage at $200
            to $5,000 per day and editing at $65 to $175 per hour, a range so wide it mostly shows how much scope varies.
            Price capture and edit separately in your head, and spell out final length, <BlogLink slug="royalty-free-music-real-estate-video">music licensing</BlogLink> and included
            revision rounds. Revisions are where video margin leaks: a texted &quot;can we cut the part over the
            road?&quot; means scrubbing the timeline, then another round when you guessed wrong.
          </p>
          <Figure caption="Real ShootPortal screens: your video review with time-stamped comments, replies and Resolve buttons (left), and the client leaving a comment on their phone (right).">
            <TwoSidedScreens business="video-review" client="phone-video-review" />
          </Figure>
          <ProductCallout title="Video review that keeps revision rounds short">
            <p>
              In ShootPortal, clients leave time-stamped comments, optionally marking a point on the frame, you reply
              and resolve them across numbered versions, and the client approves the finished deliverable on the same
              project as the quote, invoice and delivery. It&apos;s included in the plan, so you&apos;re not paying for a separate review tool to protect a
              $150 add-on.
            </p>
          </ProductCallout>
          <h3>Construction progress</h3>
          <p>
            <BlogLink slug="construction-drone-photography">Progress documentation</BlogLink> rewards consistency: same angles, altitude and schedule. Price each visit from
            cost-plus, define the deliverable set exactly (stills from fixed points, a short overview clip, a map if you
            offer one), then offer the recurring rate.
          </p>
          <h3>Roof inspections</h3>
          <p>
            The best consumer data of any drone service. <Ext href={HOMEGUIDE_ROOF}>HomeGuide</Ext> (Jan. 6, 2026) puts
            standard visual inspections at $150 to $400, <BlogLink slug="thermal-drone-inspections">thermal at $400 to $600</BlogLink> and LiDAR or 3D mapping at $400 to $800,
            with a certification report for an insurer or lender adding $75 to $200. <Ext href={ANGI_ROOF}>Angi</Ext>{" "}
            (Jul. 8, 2026) reports $120 to $600 typical. The client is paying for the report and its findings, not the
            flight, so scope the report format before you quote.
          </p>
          <p>
            Report tiers and an example menu are in <BlogLink slug="drone-roof-inspection-pricing">drone roof inspection pricing</BlogLink>.
          </p>
          <h3>Events</h3>
          <p>
            Events are time-boxed and crowd rules matter, so half-day or day pricing usually fits. Drone U suggests $150
            to $350 per hour. Check venue permission and the <BlogLink slug="drone-operations-over-people">Part 107 rules for flying over people</BlogLink> before you quote.
          </p>
          <h3>Mapping and surveying</h3>
          <p>
            Usually priced per acre or per project. The only public figure we found is Drone U&apos;s illustrative $5 to
            $20 per acre. <BlogLink slug="drone-mapping-software">Processing software</BlogLink>, ground control and required accuracy drive cost. Don&apos;t sell
            survey-grade accuracy unless you&apos;re qualified and licensed to provide it where you work.
          </p>
          <Callout tone="warning" title="Where no reliable number exists">
            <p>
              We found no consumer guide or survey for recurring construction contracts, and the only per-acre mapping
              numbers are Drone U&apos;s examples. If a blog quotes a confident national average for either, check where
              it came from. Cost-plus is a more reliable starting point.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "cost-of-doing-business",
      title: "Know your costs: equipment, insurance, licensing and editing time",
      tocLabel: "Your real costs",
      body: () => (
        <>
          <p>
            Underpricing usually comes from forgetting a cost, not a bad rate card. A drone job has more hidden costs
            than most photography because the main tool wears out, can crash and needs specific coverage.
          </p>
          <h3>Equipment and a replacement reserve</h3>
          <p>
            Thumbtack&apos;s aerial guide estimates professional drone equipment at about $1,500 to $12,000+. As a dated
            reference, DJI&apos;s US store listed the <Ext href="https://store.dji.com/product/dji-mini-4-pro">Mini 4 Pro</Ext>{" "}
            at $759 and the <Ext href="https://store.dji.com/product/dji-air-3s">Air 3S</Ext> at $1,099 on October 15,
            2026, both shown as out of stock. Add batteries, ND filters, spare props, a backup aircraft, cases, a laptop
            and editing software.
          </p>
          <p>
            Then set a <strong>replacement reserve</strong>: divide what it would cost to replace your kit by the number
            of paid jobs you expect before you replace it, and put that amount in every job price. Availability adds
            risk: the FCC has added foreign-produced drones and components to its{" "}
            <Ext href="https://www.fcc.gov/supplychain/coveredlist">Covered List</Ext>, so check it before you count on
            replacing a crashed aircraft with the same model.
          </p>
          <h3>Licensing and registration</h3>
          <p>
            Commercial flying in the US requires a <BlogLink slug="how-to-get-part-107-license">Part 107 Remote Pilot Certificate</BlogLink>. The FAA lists the approximate
            knowledge test fee in its{" "}
            <Ext href="https://www.faa.gov/faq/how-much-does-it-cost-get-remote-pilot-certificate">FAQ</Ext>, drones
            flown under Part 107 must be{" "}
            <Ext href="https://www.faa.gov/uas/getting_started/register_drone">registered</Ext> and meet{" "}
            <Ext href="https://www.faa.gov/uas/getting_started/remote_id">Remote ID</Ext> rules, and{" "}
            <Ext href="https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot">recurrent training</Ext> keeps
            you current. These are small costs, but they belong in annual overhead.
          </p>
          <h3>Insurance</h3>
          <p>
            In its{" "}
            <Ext href="https://www.federalregister.gov/documents/2016/06/28/2016-15079/operation-and-certification-of-small-unmanned-aircraft-systems">
              2016 Part 107 final rule
            </Ext>{" "}
            the FAA said it lacks authority to mandate insurance. Clients, venues and some states or localities often
            require it, and you&apos;re liable for damage either way. Published prices vary by insurer, and even within
            one insurer&apos;s pages:
          </p>
          <ul>
            <li>
              <Ext href="https://www.skywatch.ai/us/monthly-plan">SkyWatch&apos;s plan page</Ext> lists $44/month or
              $466/year without naming the liability limit; its{" "}
              <Ext href="https://www.skywatch.ai/blog/how-much-should-your-drone-insurance-cost">pricing blog</Ext> says
              $1M coverage starts at $62/month or $750/year.
            </li>
            <li>
              BWI, a broker, gives three ranges for a $1M liability policy:{" "}
              <Ext href="https://bwifly.com/aviation-insurance/drone-liability-insurance/">$600 to $750/year</Ext>,{" "}
              <Ext href="https://bwifly.com/blog/drone-insurance-price-what-youll-really-pay-in-2025-and-how-to-lower-it/">
                $600 to $1,200/year
              </Ext>{" "}
              and <Ext href="https://bwifly.com/faqs/drone-insurance/">$500 to $1,500/year</Ext> on different pages.
            </li>
          </ul>
          <p>Get real quotes for your limits and equipment (our <BlogLink slug="drone-insurance-for-business">drone business insurance</BlogLink> guide explains coverage), then spread the annual premium across your expected jobs.</p>
          <h3>Editing and admin time</h3>
          <p>
            Editing is the cost pilots most underestimate. <BlogLink slug="drone-panorama-real-estate">Panoramas</BlogLink>, sky replacement, color matching and video edits can
            take longer than the flight. Admin counts too: quoting, airspace authorization, scheduling, uploading and
            chasing payment. <SiteLink href="/tools/photographer-hourly-rate-calculator">Track real hours for a few weeks</SiteLink> before you trust your estimates.
          </p>
          <p>
            Some of that time is easy to win back. ShootPortal&apos;s photo editor opens 38 RAW formats, including
            DJI DNG, by editing the full-size JPEG stored in the file (the RAW original is kept), merges 2 to 9 bracketed
            exposures into HDR, copies adjustments across a batch and saves straight to the client&apos;s gallery, with no
            export and re-upload.
          </p>
          <Figure caption="A conceptual breakdown of where a single drone job's price goes. Illustrative numbers, not market rates.">
            <CostBreakdown
              totalLabel="Example drone job price"
              items={[
                { label: "Flight time on site", amount: 90, note: "Including setup and airspace checks" },
                { label: "Editing", amount: 120, note: "Stills and a short clip" },
                { label: "Quoting, scheduling, delivery", amount: 45 },
                { label: "Travel", amount: 35, note: "Driving miles and time" },
                { label: "Equipment replacement reserve", amount: 40 },
                { label: "Insurance, software and fees", amount: 30 },
                { label: "Profit", amount: 90 },
              ]}
            />
          </Figure>
        </>
      ),
    },
    {
      id: "build-your-rate",
      title: "How to calculate your drone rate with cost-plus pricing",
      tocLabel: "Cost-plus worksheet",
      body: (ctx) => (
        <>
          <p>
            Market ranges tell you whether a price is plausible. Cost-plus tells you whether it&apos;s sustainable. Use
            both: calculate your floor, then compare with what clients in your area pay.
          </p>
          <Steps
            items={[
              {
                title: "Set what your hour is worth",
                body: (
                  <p>
                    The income you need for the year plus fixed overhead, divided by the hours you can realistically
                    bill. Weather days and admin count against you.
                  </p>
                ),
              },
              {
                title: "Estimate the hours for this job",
                body: <p>On-site time, editing and admin. Use tracked numbers from similar jobs where you can.</p>,
              },
              {
                title: "Add travel and per-job overhead",
                body: <p>Driving miles times vehicle cost, plus your share of insurance, equipment reserve and software.</p>,
              },
              {
                title: "Add margin, then sanity-check",
                body: (
                  <p>
                    If the result sits far above your market, look for hours to cut or a different client type. If it sits
                    far below, you&apos;re probably underpricing.
                  </p>
                ),
              },
            ]}
          />
          <Figure caption="Interactive cost-plus worksheet. The starting inputs are placeholders, not market rates. Replace each with your own numbers.">
            <JobPriceCalculator />
          </Figure>
          <p>
            Run it for each service you sell. You may find the add-on you sell most has the thinnest margin once editing
            is counted honestly. Watch the admin line in particular: it repeats on every job, and it&apos;s the one cost
            you can shrink without lowering your rate or your quality.
          </p>
          <InlineCta
            trialDays={ctx.trialDays}
            title="Shrink the admin line, not your rate"
            body="ShootPortal turns your rate card into instant estimates with travel by driving distance, collects the deposit on approval, and runs video revisions and delivery on the same project."
          />
          <FreeResourceCallout tool="drone-pricing" note="Run these steps with your own hours, travel, overhead and margin, and see the price update as you go." />
        </>
      ),
    },
    {
      id: "travel-fees",
      title: "How to charge travel fees for drone jobs by driving distance",
      tocLabel: "Travel fees",
      body: () => (
        <>
          <p>
            Drone work often means rural land, construction sites and properties at the edge of your area. If travel is
            buried in your package price, nearby clients overpay and distant ones get a discount they never asked for.
            Charge it on its own line, by the miles you actually drive.
          </p>
          <ComparisonTable
            caption="Drone travel fee models with example numbers (illustrative, set your own)"
            columns={["Model", "Example rule", "A site 40 driving miles away", "A site 70 driving miles away"]}
            rows={[
              ["Distance tiers", "0 to 25 mi free; 25 to 50 mi $40; 50 to 75 mi $75", "$40", "$75"],
              ["Per mile, one way", "25 free miles, then $1.50 per mile", "$22.50", "$67.50"],
              ["Per mile, round trip", "25 free miles, then $1.50 per mile both ways", "$45", "$135"],
            ]}
            note="Example rates only. Base yours on vehicle cost per mile plus the value of your time on the road."
          />
          <h3>Rules that keep travel fair</h3>
          <ul>
            <li>
              <strong>Use driving miles, not straight-line distance or ZIP codes.</strong> A site across a bay can be 10
              miles as the crow flies and 45 by road.
            </li>
            <li>
              <strong>Count your time.</strong> A two-hour round trip on a one-hour flight is a three-hour job. PFRE&apos;s
              older articles use $1.25 and $1.50 per mile as examples; your number should cover time, not just fuel.
            </li>
            <li>
              <strong>Set a maximum.</strong> When a trip would cost more than your maximum, quote travel by hand instead
              of sending a shocking number.
            </li>
            <li>
              <strong>Define a service area.</strong> Outside it, require a custom quote, which also covers overnight or
              multi-day jobs.
            </li>
          </ul>
          <Figure caption="Real ShootPortal screen: right after requesting a shoot, the client sees the instant estimate with travel included, and can pick an open time that already allows for drive time.">
            <AppScreen view="booking-times" />
          </Figure>
          <p>
            In ShootPortal, the travel fee comes from the real driving distance to the site: per mile after free miles
            (one way or round trip) or by distance tiers, with an optional maximum, measured from your business
            address. Addresses outside your service area can require a quote. The fee appears on the
            client&apos;s instant estimate, and the same drive times protect your schedule. If you turn on Instant
            Booking (optional; many pilots prefer to confirm flights themselves), open times already allow for real
            drive time between sites. See how it works on the{" "}
            <SiteLink href="/photography-booking-software">photography booking software</SiteLink> page.
          </p>
        </>
      ),
    },
    {
      id: "add-ons",
      title: "Drone add-ons that raise the value of every job",
      tocLabel: "Add-ons",
      body: () => (
        <>
          <p>
            The easiest margin is on add-ons sold to a client you&apos;re already flying for. A few that work, with how
            to price each:
          </p>
          <ComparisonTable
            caption="Drone add-ons and how to price them"
            columns={["Add-on", "How to price it", "Why it sells"]}
            rows={[
              ["Extra aerial video clip", "Edit time plus margin", "Agents and brands want vertical clips for social"],
              ["Twilight or sunrise aerials", "As a second short shoot", "Premium look on higher-end listings"],
              ["Rush delivery", "Flat fee per job", "Listings and events on tight deadlines"],
              ["Extended usage or licensing", "Percent of project or flat fee", "Commercial clients using footage in ads"],
              ["Property website", "Flat fee per listing", "Agents need a listing site to share anyway"],
              ["Social Media Kit", "Flat fee per listing", "Ready-made Just Listed posts, Stories and a flyer"],
            ]}
          />
          <h3>Listing marketing on real estate aerial jobs</h3>
          <p>
            Agents turn your aerials into marketing anyway. In ShootPortal, the delivered photos, video and tours become a
            property website in one of six designs (Modern, Luxury, Coastal, Architectural, Showcase or Editorial) and a
            Social Media Kit with 5 posts, 3 Stories, a carousel of up to 10 slides and a print flyer with a QR code. Set
            each as included, paid or not offered; the defaults are $49 and $29, with an optional bundle price and overrides per
            project. Once you turn on showing the kit to clients, the agent sees the offer in their portal, pays by card or adds it to the invoice, and the money goes to
            you.
          </p>
          <Figure caption="Real ShootPortal screen: the property website editor, with six designs and a live preview built from the listing's delivered media.">
            <AppScreen view="property-website-editor" />
          </Figure>
          <p>
            See the designs on the <SiteLink href="/property-websites">property websites</SiteLink> page, and read{" "}
            <BlogLink slug="how-to-sell-property-websites-to-agents">how to sell property websites to agents</BlogLink>{" "}
            for pitches that work.
          </p>
        </>
      ),
    },
    {
      id: "professional-quotes",
      title: "How to write a drone photography quote clients approve",
      tocLabel: "Writing quotes",
      body: () => (
        <>
          <p>
            A good drone quote shows the client exactly what they&apos;re getting, puts your assumptions in writing and
            makes saying yes easy. Break the price into deliverables, list travel on its own line, say how many revisions
            are included, set an expiry date and state the deposit up front.
          </p>
          <Figure caption="A sample commercial drone estimate with deliverable line items, a travel fee by driving distance and a deposit due on approval. Illustrative numbers, not market rates.">
            <SampleEstimate
              title="Aerial package: Northgate business park"
              client="Atlas Build"
              depositPercent={30}
              lines={[
                { label: "Aerial stills: 25 edited images", detail: "Multiple elevations, all four sides, site context", amount: 450 },
                { label: "Aerial video: 60-second edit", detail: "Licensed music, one revision round", amount: 550 },
                { label: "Flight planning and airspace authorization", detail: "Controlled airspace, LAANC request", amount: 75 },
                { label: "Travel fee (42 miles)", detail: "25 to 50 mile tier, driving distance", amount: 40 },
              ]}
            />
          </Figure>
          <p>
            For repeat clients, keep the quote short and package names consistent so they can approve from a phone. For
            new commercial clients, add the scope details that protect you: number of flights, weather rescheduling,
            usage rights, and what happens if airspace authorization is denied.
          </p>
          <h3>Deposits</h3>
          <p>
            A deposit on approval covers travel and a reserved day if the client cancels. It matters most for new
            clients, long drives and day-rate work. The guide to{" "}
            <BlogLink slug="get-paid-before-delivering-real-estate-photos">getting paid before you deliver</BlogLink>{" "}
            walks through deposits and payment-before-download.
          </p>
          <FreeResourceCallout resource="drone-photography-quote" />
        </>
      ),
    },
    {
      id: "quoting-in-shootportal",
      title: "From rate card to repeatable quotes in ShootPortal",
      tocLabel: "Quoting in ShootPortal",
      body: (ctx) => (
        <>
          <p>
            A rate only makes money if it&apos;s quoted the same way, approved before you fly, collected, and delivered
            without an evening of follow-up. Miss one and the margin leaks: travel forgotten on a rural job, a verbal
            &quot;yes&quot; that becomes a scope argument, a balance unpaid for three weeks. ShootPortal (our product)
            follows the same steps as this guide:
          </p>
          <ul>
            <li>
              <strong>Your rate card becomes a service catalog</strong> with descriptions, &quot;starting at&quot; labels,
              includes lists and line items. It shows on your business website, which can include a page for every town
              you fly, and Book a Shoot opens your request form.
            </li>
            <li>
              <strong>Travel is calculated, not remembered.</strong> The client&apos;s instant estimate includes the
              travel fee from driving distance, so the same site gets the same fee every time.
            </li>
            <li>
              <strong>Scope is written down.</strong> Estimates have versions, a valid-until date and a PDF, and the client
              approves or requests changes online.
            </li>
            <li>
              <strong>The deposit is part of the approval.</strong> Deposits as a percent or fixed amount, payment links
              that need no login, card, wallet or optional ACH straight to your own Stripe account. ShootPortal takes 0%.
              Downloads can stay locked until the balance is paid.
            </li>
            <li>
              <strong>Scheduling your way.</strong> Instant Booking can be off, optional or required. Or offer up to three
              checked times, or propose one the client accepts or asks to change. Confirmed flights are added to Google
              Calendar or Outlook (one way), with drive time between shoots on your calendar.
            </li>
            <li>
              <strong>Revisions stay on the frame</strong> with time-stamped comments on numbered versions and client approval.
            </li>
          </ul>
          <Figure caption="ShootPortal's features at each stage of a job.">
            <WorkflowCoverageMap highlight={["request", "estimate", "schedule", "review", "pay", "market"]} />
          </Figure>
          <p>
            Clients never create an account or a password: the link in each project email opens their project, already
            signed in. For a broader look at the options, see the comparison of{" "}
            <BlogLink slug="best-drone-business-management-software">drone business management software</BlogLink>, or{" "}
            <SiteLink href="/drone-business-management-software">ShootPortal for drone businesses</SiteLink>.
          </p>
          <AllInOnePlatform intro="Pricing is the start. One subscription runs your website and town pages, request form with travel fees, estimates, scheduling, editing, video review, payments, delivery and listing marketing, so you're not paying for five tools to protect one rate." />
          <TrialCard
            trialDays={ctx.trialDays}
            title="Load your drone rate card and quote a real job today"
            body={
              <>
                Add services from a starter template, set your travel rule by driving distance, and request a job from your
                own Book a Shoot form to see exactly what a client sees: the instant estimate, approval, a no-login pay
                link and video review on one project.
                {ctx.studioMonthly ? <> One plan with every feature, {ctx.studioMonthly}/month, and 0% of client payments.</> : null}
              </>
            }
            secondaryHref="/pricing"
            secondaryLabel="See pricing"
          />
        </>
      ),
    },
    {
      id: "avoid-underpricing",
      title: "How to avoid underpricing your drone work",
      tocLabel: "Avoiding underpricing",
      body: () => (
        <>
          <p>
            Underpricing is the most common mistake among newer pilots, and it&apos;s hard to undo once clients are
            anchored to your launch rate.
          </p>
          <ul>
            <li>
              <strong>Don&apos;t copy the cheapest listing in your area.</strong> You don&apos;t know their costs,
              insurance, or whether they&apos;ll be in business next year.
            </li>
            <li>
              <strong>Price the edit, not just the flight.</strong> If editing takes twice as long as flying, the price
              should show it.
            </li>
            <li>
              <strong>Charge for travel and complexity explicitly.</strong> Controlled airspace, early light and remote
              sites are real costs. Show them as line items.
            </li>
            <li>
              <strong>Use minimums.</strong> A minimum job price stops tiny jobs from costing you money.
            </li>
            <li>
              <strong>Review rates yearly.</strong> Equipment, insurance and vehicle costs move.
            </li>
            <li>
              <strong>Sell outcomes to commercial clients.</strong> A developer cares about marketing a property or
              documenting progress, not your flight time.
            </li>
          </ul>
          <p>
            Still setting up the business? The guide to{" "}
            <BlogLink slug="how-to-start-drone-photography-business">starting a drone photography business</BlogLink>{" "}
            covers certification, insurance, your website and finding first clients.
          </p>
          <KeyTakeaways
            items={[
              <>Consumer guides and pilot guides measure different things. Use them as a range, not a rate.</>,
              <>Pick a pricing structure per service: hourly, day rate, project, deliverable or recurring.</>,
              <>Build every price from your costs: time, editing, travel, equipment reserve, insurance and margin.</>,
              <>Charge travel by driving distance on its own line, with a maximum or quote rule for far sites.</>,
              <>Sell add-ons, including a property website and Social Media Kit on real estate aerial jobs.</>,
              <>Protect the margin with deposits on approval and short, documented video revision rounds.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How much should I charge for drone photography?",
      answerText:
        "Thumbtack's consumer data puts a typical drone and aerial photography job at about $180 to $377, and its photographer price table lists aerial work at about $125 an hour and $333 a job. Pilot-side guides such as Drone U suggest $150 to $400 per hour for aerial photography. Use those as context, then set your price from your costs, local market and the job's scope.",
      answer: (
        <p>
          Thumbtack&apos;s consumer data puts a typical drone and aerial photography job at about $180 to $377, and its
          photographer price table lists aerial work at about $125 an hour and $333 a job. Pilot-side guides such as Drone U suggest $150 to $400 per hour
          for aerial photography. Use those as context, then set your price from your costs, local market and the
          job&apos;s scope.
        </p>
      ),
    },
    {
      question: "Should I charge hourly or per project for drone work?",
      answerText:
        "Per project or per deliverable suits most real estate and commercial clients, who want one approved number. Hourly or day rates fit events, productions and open-ended work where the client controls the schedule. Many pilots use both, depending on the service.",
      answer: (
        <p>
          Per project or per deliverable suits most real estate and commercial clients, who want one approved number.
          Hourly or day rates fit events, productions and open-ended work where the client controls the schedule. Many
          pilots use both, depending on the service.
        </p>
      ),
    },
    {
      question: "How much does a drone roof inspection cost?",
      answerText:
        "HomeGuide (January 2026) reports $150 to $600, with most homeowners paying about $375 for a standard visual inspection. Angi (July 2026) reports $120 to $600 typical, and HomeAdvisor (June 2026) averages $150 to $400. Thermal inspections and certification reports cost more.",
      answer: (
        <p>
          HomeGuide (January 2026) reports $150 to $600, with most homeowners paying about $375 for a standard visual
          inspection. Angi (July 2026) reports $120 to $600 typical, and HomeAdvisor (June 2026) averages $150 to $400.
          Thermal inspections and certification reports cost more.
        </p>
      ),
    },
    {
      question: "How should I charge travel fees for drone jobs?",
      answerText:
        "Charge by driving distance beyond a free zone, on its own line. Use distance tiers (a flat fee per band of miles) or a per-mile rate after a set number of free miles, one way or round trip. Base the rate on vehicle cost and your time, set a maximum, and quote sites outside your service area by hand.",
      answer: (
        <p>
          Charge by driving distance beyond a free zone, on its own line. Use distance tiers (a flat fee per band of
          miles) or a per-mile rate after a set number of free miles, one way or round trip. Base the rate on vehicle
          cost and your time, set a maximum, and quote sites outside your service area by hand.
        </p>
      ),
    },
    {
      question: "Is drone insurance required for commercial work?",
      answerText:
        "Not by the FAA. In its 2016 Part 107 rule, the FAA said it lacks authority to require insurance. Clients, venues and some states or localities may require it, and you remain liable for damage, so most commercial operators carry liability coverage.",
      answer: (
        <p>
          Not by the FAA. In its 2016 Part 107 rule, the FAA said it lacks authority to require insurance. Clients,
          venues and some states or localities may require it, and you remain liable for damage, so most commercial
          operators carry liability coverage.
        </p>
      ),
    },
    {
      question: "How can drone pilots earn more on real estate jobs without flying longer?",
      answerText:
        "Sell add-ons built from work you already delivered: extra clips, rush delivery, and listing marketing. In ShootPortal, the delivered photos and video become a property website and a Social Media Kit with posts, Stories, a carousel and a print flyer. Set each as included or paid (defaults $49 and $29), and the agent pays by card or adds it to the invoice.",
      answer: (
        <p>
          Sell add-ons built from work you already delivered: extra clips, rush delivery, and listing marketing. In
          ShootPortal, the delivered photos and video become a property website and a Social Media Kit with posts,
          Stories, a carousel and a print flyer. Set each as included or paid (defaults $49 and $29), and the agent pays
          by card or adds it to the invoice.
        </p>
      ),
    },
    {
      question: "How do I keep drone video revisions from eating my margin?",
      answerText:
        "State how many revision rounds are included, then collect feedback in one place. ShootPortal's video review lets clients pin comments to a moment, optionally marking a point on the frame; you reply and resolve each note, and the client approves the finished video on the same project as the invoice, with no separate review tool to pay for.",
      answer: (
        <p>
          State how many revision rounds are included, then collect feedback in one place. ShootPortal&apos;s video
          review lets clients pin comments to a moment, optionally marking a point on the frame; you reply and resolve
          each note, and the client approves the finished video on the same project as the invoice, with no separate review tool to pay for.
        </p>
      ),
    },
  ],
  related: [
    "how-to-start-drone-photography-business",
    "real-estate-photography-pricing-guide",
    "best-drone-business-management-software",
  ],
  cta: {
    title: "Quote every flight the same way, and keep the margin you priced in.",
    body: "Turn your rate card into instant estimates with driving-distance travel fees, take the deposit on approval, run video revisions with time-stamped comments, and sell listing marketing on real estate jobs. ShootPortal takes 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

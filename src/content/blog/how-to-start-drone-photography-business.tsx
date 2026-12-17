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
import { WorkflowDiagram } from "@/components/blog/diagrams";
import { ChecklistCard, RoadmapDiagram } from "@/components/blog/business-diagrams";
import { ProductPreview } from "@/components/blog/product-preview";
import { ProductCallout, TrialCard, TrialPlan } from "@/components/blog/conversion-parts";
import { AllInOnePlatform, AppScreen, PhoneScreen, TwoSidedScreens } from "@/components/blog/app-screen";

const FAA_BECOME_PILOT = "https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot";
const FAA_TEST_COST = "https://www.faa.gov/faq/how-much-does-it-cost-get-remote-pilot-certificate";
const FAA_REGISTER = "https://www.faa.gov/uas/getting_started/register_drone";
const FAA_REMOTE_ID = "https://www.faa.gov/uas/getting_started/remote_id";
const FAA_LAANC = "https://www.faa.gov/uas/getting_started/laanc";
const ECFR_PART_107 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107";

export const article: BlogArticle = {
  slug: "how-to-start-drone-photography-business",
  title: "How to Start a Drone Photography Business: 8 Steps From Part 107 to Paying Clients",
  seoTitle: "How to Start a Drone Photography Business in 8 Steps",
  description:
    "How to start a drone photography business: Part 107, registration, insurance, gear, pricing, a website with city pages, booking, and your first clients.",
  excerpt:
    "A working pilot's step-by-step path from FAA Part 107 to paying clients: certification and registration, insurance, gear, pricing with travel fees, a website with a page for every town you serve, booking, video review and delivery.",
  category: "drone-business",
  authorId: "jackson-bridges",
  publishedAt: "2026-10-15",
  updatedAt: "2026-12-16",
  factsVerifiedAt: "2026-10-15",
  primaryKeyword: "how to start a drone photography business",
  secondaryKeywords: [
    "start a drone business",
    "drone photography business",
    "Part 107 business",
    "drone business startup checklist",
    "drone photography website",
    "service area pages",
    "local SEO for drone photographers",
    "online booking for drone pilots",
    "drone business software",
    "drone video review for clients",
  ],
  readingMinutes: 13,
  cover: {
    variant: "checklist",
    tint: "indigo",
    label: "Startup Guide",
    alt: "Illustration of a startup checklist with ticked items on an indigo background",
  },
  disclosure: true,
  quickAnswer: {
    heading: "How to start a drone photography business",
    points: [
      <>
        <strong>Get legal before you fly for pay:</strong> earn your FAA Part 107 Remote Pilot Certificate, register
        every drone you fly under Part 107, and confirm Remote ID compliance. Check the FAA&apos;s own pages for current
        fees and steps.
      </>,
      <>
        <strong>Pick one or two niches:</strong> real estate and construction progress are common starting points;
        mapping and inspection usually need extra training and software.
      </>,
      <>
        <strong>Set up the business:</strong> entity, bank account, bookkeeping, liability insurance (not required by
        the FAA, but many clients ask for it) and simple written terms.
      </>,
      <>
        <strong>Get found and make booking easy:</strong> launch a website with your aerial portfolio, a page for every
        town you serve and a Book a Shoot form with instant estimates and travel fees by driving distance.
      </>,
      <>
        <strong>Run every job the same way:</strong> request, estimate, flight, video review, payment and delivery on
        one record, so a solo pilot can take on more work without dropping balls.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Plenty of people fly well. Far fewer know <strong>how to start a drone photography business</strong> that books
        steadily and gets paid on time. The gap usually isn&apos;t piloting. It&apos;s the groundwork: certification,
        registration, insurance, pricing, a website clients can actually find, and a way to run jobs that doesn&apos;t
        live in your text messages.
      </p>
      <p>
        I&apos;m Jackson, a Part 107 drone and real estate photographer on the Gulf Coast. This guide walks through the
        launch in the order you actually need to do things: the FAA requirements (with links to the official sources),
        equipment, business setup, pricing, getting found online with a website and town pages, booking, and the
        workflow that keeps clients coming back.
      </p>
      <p>
        One shortcut up front: you don&apos;t need to stitch together a website builder, a booking tool, an invoicing
        app, a file-sharing service and a video review tool. ShootPortal (our product) gives a new drone business a
        website with a page for every town you serve, a Book a Shoot form with instant estimates, optional online
        booking, payments, branded delivery and time-stamped video review on one subscription.
      </p>
      <Callout tone="note" title="Not legal or tax advice">
        <p>
          FAA rules change, and state and local rules vary. Treat this as a starting point, confirm current
          requirements on the FAA&apos;s website and with your state and city, and talk to an accountant or attorney
          about your business structure and taxes.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "opportunities",
      title: "Where is the paid work for drone photographers?",
      tocLabel: "Where the work is",
      body: () => (
        <>
          <p>
            See published rates and price a job with the free <SiteLink href="/tools/drone-photography-pricing-calculator">drone photography pricing calculator</SiteLink>.
          </p>
          <p>
            For listing work specifically, see <BlogLink slug="real-estate-drone-photography-pricing">real estate drone photography pricing</BlogLink>.
          </p>
          <p>
            &quot;Drone photography&quot; is really several businesses that share a tool. Each has its own buyers,
            deliverables and technical depth. Choosing one or two to focus on makes every later decision easier, from
            which drone to buy to what goes in your portfolio and on your website.
          </p>
          <ComparisonTable
            caption="Common drone service niches: who buys, what they expect, and what extra skills are involved"
            columns={["Niche", "Typical buyer", "Typical deliverables", "Extra skills or tools"]}
            rows={[
              ["Real estate", "Listing agents, builders, property managers", "Aerial stills, short video clips", "Fast turnaround, MLS-ready files"],
              ["Construction progress", "General contractors, developers", "Recurring photos and video from the same angles", "Repeatable flight paths, consistent scheduling"],
              ["Roofing and inspection", "Roofers, insurers, property owners", "Detailed stills, sometimes reports", "Inspection technique; thermal needs specialist training"],
              ["Events", "Venues, organizers, couples", "Video clips, overview stills", "Planning around people and venue rules"],
              ["Commercial and brand", "Resorts, agencies, businesses", "Cinematic video, hero stills", "Video editing, usage and licensing terms"],
              ["Mapping and modeling", "Surveyors, engineers, land managers", "Orthomosaics, 3D models", "Photogrammetry software and training"],
            ]}
            note="Mapping, inspection and thermal work often need training and software beyond Part 107. Don't sell what you can't yet deliver accurately."
          />
          <p>
            Real estate is the most common entry point because demand is steady and deliverables are simple.
            Construction progress is recurring by nature: the same site, the same angles, every week or month. Mapping
            and inspection can pay more per job, but clients rely on your data for decisions, so accuracy and domain
            knowledge matter as much as flying. If you also shoot ground-level listing photos, our guide on{" "}
            <BlogLink slug="how-to-start-real-estate-photography-business">starting a real estate photography business</BlogLink>{" "}
            covers that side.
          </p>
          <p>
            Compare 12 options in <BlogLink slug="drone-business-ideas">drone business ideas</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "faa-part-107",
      title: "Step 1: Get your FAA Part 107 Remote Pilot Certificate",
      tocLabel: "1. FAA Part 107",
      body: () => (
        <>
          <p>
            For every step and cost, see <BlogLink slug="how-to-get-part-107-license">how to get a Part 107 license</BlogLink>, and use our <BlogLink slug="part-107-study-guide">Part 107 study guide</BlogLink> for the test. <BlogLink slug="drone-airspace-classes">Drone airspace classes</BlogLink> explains where you need LAANC.
          </p>
          <p>
            In the US, flying a small drone for work or business falls under the FAA&apos;s Part 107 rules, and the
            pilot must hold a Remote Pilot Certificate. If the flight is for business, plan on Part 107 from the start.
          </p>
          <p>
            The FAA&apos;s <Ext href={FAA_BECOME_PILOT}>Become a Drone Pilot page</Ext> lists the eligibility rules
            (including a minimum age and English proficiency) and the initial knowledge test, &quot;Unmanned Aircraft
            General, Small (UAG).&quot; The process looks like this:
          </p>
          <Steps
            items={[
              {
                title: "Get an FAA Tracking Number (FTN)",
                body: <>Create a profile in IACRA, the FAA&apos;s certification system.</>,
              },
              {
                title: "Schedule and pass the UAG knowledge test",
                body: (
                  <>
                    Book at an FAA-approved Knowledge Testing Center. The FAA&apos;s{" "}
                    <Ext href={FAA_TEST_COST}>cost FAQ</Ext> gives the approximate test fee; confirm it when you book.
                  </>
                ),
              },
              {
                title: "Apply in IACRA",
                body: <>Use the exam ID from your test results to complete the remote pilot application.</>,
              },
              {
                title: "Clear the TSA security check",
                body: <>Once it clears, the FAA emails instructions for a temporary certificate; the permanent card is mailed.</>,
              },
              {
                title: "Stay current",
                body: <>Complete the FAA&apos;s <BlogLink slug="part-107-recurrent-training">online recurrent training</BlogLink> on the schedule the FAA sets, and carry your certificate when you fly.</>,
              },
            ]}
          />
          <p>
            Pilots who already hold a Part 61 certificate have a separate path described on the same FAA page.
          </p>
          <h3>Airspace, night and people</h3>
          <p>
            Certification is the start. Many real estate and construction jobs <BlogLink slug="laanc-explained">sit near airports</BlogLink>, so you&apos;ll use{" "}
            <Ext href={FAA_LAANC}>LAANC</Ext>, which gives near-real-time authorization for controlled airspace through
            FAA-approved apps. LAANC covers airspace authorization only; you still check NOTAMs, weather and local
            restrictions. Night operations and operations over people have their own conditions in{" "}
            <Ext href={ECFR_PART_107}>14 CFR Part 107</Ext>, and beyond-visual-line-of-sight work generally needs a
            waiver. The FAA has proposed a dedicated BVLOS rule; check the FAA site for its current status before you
            sell any BVLOS work.
          </p>
        </>
      ),
    },
    {
      id: "registration-insurance",
      title: "Step 2: Register your drones, meet Remote ID and get insured",
      tocLabel: "2. Registration and insurance",
      body: () => (
        <>
          <h3>Registration</h3>
          <p>
            Per the FAA&apos;s <Ext href={FAA_REGISTER}>registration page</Ext>, drones flown under Part 107 <BlogLink slug="how-to-register-drone-faa">must be
            registered through FAADroneZone</BlogLink>, including small drones that recreational flyers could fly unregistered.
            That catches out a lot of new business owners who start with a sub-250-gram drone. The same page lists the
            fee, how long registration lasts and how to mark the aircraft.
          </p>
          <h3>Remote ID</h3>
          <p>
            Drones that must be registered also have to meet{" "}
            <Ext href={FAA_REMOTE_ID}>Remote ID</Ext>. The FAA describes the ways to comply: a Standard Remote ID drone,
            a <BlogLink slug="remote-id-drone-requirements">Remote ID broadcast module</BlogLink>, or flying within an FAA-Recognized Identification Area (FRIA). Check which
            applies before you buy, especially a used or older model.
          </p>
          <h3>Insurance</h3>
          <p>
            In the{" "}
            <Ext href="https://www.federalregister.gov/documents/2016/06/28/2016-15079/operation-and-certification-of-small-unmanned-aircraft-systems">
              2016 Part 107 final rule
            </Ext>
            , the FAA said its statutes don&apos;t give it authority to require insurance. In practice, many commercial
            clients ask for proof of liability coverage before you fly their site, and some venues, states or localities
            have their own rules. Common options are on-demand, monthly or annual policies. Get quotes for your
            operation, and ask your bigger prospects what limits they expect before you buy.
          </p>
          <p>
            Our <BlogLink slug="drone-insurance-for-business">drone business insurance</BlogLink> guide explains liability vs hull and certificates of insurance.
          </p>
          <Callout tone="warning" title="Accidents have reporting rules too">
            <p>
              Part 107 requires reporting certain accidents to the FAA within a set number of days (see section 107.9 in{" "}
              <Ext href={ECFR_PART_107}>14 CFR Part 107</Ext>). Know the rule before you need it.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "equipment",
      title: "Step 3: Choose drone equipment for the work you sell",
      tocLabel: "3. Equipment",
      body: () => (
        <>
          <p>
            Our comparison of the <BlogLink slug="best-drone-for-real-estate-photography">best drone for real estate photography</BlogLink> covers specs and US availability, and these <BlogLink slug="real-estate-drone-photography-tips">real estate drone photography tips</BlogLink> include a preflight checklist.
          </p>
          <p>
            New pilots tend to over-invest in the aircraft and under-invest in everything that keeps it flying. Buy
            for the jobs in your niche, and think in categories:
          </p>
          <ul>
            <li>
              <strong>Aircraft and camera.</strong> For real estate and general aerials, a larger sensor helps at
              sunrise and sunset. For inspection, zoom and stable hovering matter more. For mapping, check compatibility
              with your processing software.
            </li>
            <li>
              <strong>Batteries and charging.</strong> Enough to finish a typical job without waiting, plus car
              charging.
            </li>
            <li>
              <strong>A backup.</strong> A second aircraft, even a smaller one, keeps one crash from cancelling a booked
              job.
            </li>
            <li>
              <strong>Storage and editing.</strong> Fast cards, a computer that handles your video resolution, and
              backup drives. Drone video files grow quickly.
            </li>
            <li>
              <strong>Field kit.</strong> Landing pad, ND filters for video, a visible vest and a written preflight
              checklist.
            </li>
          </ul>
          <h3>What drones cost</h3>
          <p>
            As a dated reference point, on October 15, 2026 DJI&apos;s US online store listed the{" "}
            <Ext href="https://store.dji.com/product/dji-mini-4-pro">DJI Mini 4 Pro</Ext> at $759 and the{" "}
            <Ext href="https://store.dji.com/product/dji-air-3s">DJI Air 3S</Ext> at $1,099, both shown as out of stock
            that day. Thumbtack&apos;s{" "}
            <Ext href="https://www.thumbtack.com/p/aerial-photography-prices">aerial photography cost guide</Ext> puts
            professional drone equipment at roughly $1,500 to $12,000 or more.
          </p>
          <p>
            US availability of foreign-made drones is in flux: the FCC has added foreign-produced drones and components
            to its <Ext href="https://www.fcc.gov/supplychain/coveredlist">Covered List</Ext>, with exceptions that have
            changed over time. Check the FCC page and current retailer stock before you budget around a specific model.
          </p>
        </>
      ),
    },
    {
      id: "business-setup",
      title: "Step 4: Set up the business side",
      tocLabel: "4. Business setup",
      body: () => (
        <>
          <p>
            The least exciting part of starting out, and the most annoying to fix later. Treat this as a list of
            questions for an accountant or attorney rather than a set of answers.
          </p>
          <ul>
            <li>
              <strong>Business structure.</strong> <BlogLink slug="llc-for-photographers">Sole proprietorship, LLC or another entity</BlogLink>, each with different
              liability and tax implications.
            </li>
            <li>
              <strong>EIN and bank account.</strong> Many owners get an EIN from the IRS and keep business money out of
              personal accounts from the first job.
            </li>
            <li>
              <strong>Bookkeeping.</strong> Record <BlogLink slug="photography-business-tax-deductions">equipment, insurance, software, mileage</BlogLink> and income as they happen.
            </li>
            <li>
              <strong>Local licenses and sales tax.</strong> Some cities and counties require a business license, and
              states treat <BlogLink slug="sales-tax-photography-services">sales tax on photography</BlogLink> differently.
            </li>
            <li>
              <strong>Simple written terms.</strong> What&apos;s included, revision limits, weather rescheduling,
              cancellation, payment timing and image usage.
            </li>
          </ul>
          <Figure caption="Startup checklist for a new drone photography business. Requirements vary by location; confirm with official sources and professionals.">
            <ChecklistCard
              groups={[
                {
                  title: "Legal and FAA",
                  items: [
                    "Pass the UAG knowledge test",
                    "Receive your Remote Pilot Certificate",
                    "Register every drone flown under Part 107",
                    "Confirm Remote ID compliance",
                    "Set a reminder for recurrent training",
                  ],
                },
                {
                  title: "Business",
                  items: [
                    "Choose a business structure",
                    "Get an EIN and a business bank account",
                    "Set up bookkeeping",
                    "Check local licenses and sales tax",
                    "Get liability insurance quotes",
                  ],
                },
                {
                  title: "Equipment",
                  items: [
                    "Primary drone suited to your niche",
                    "Enough batteries for a full job",
                    "Backup aircraft or plan",
                    "Editing computer and backup storage",
                    "Written preflight checklist",
                  ],
                },
                {
                  title: "Get found and booked",
                  items: [
                    "Website with your aerial portfolio",
                    "A page for every town you serve",
                    "Google Business Profile",
                    "Book a Shoot form with prices and travel rule",
                    "Payment and delivery process",
                  ],
                },
              ]}
            />
          </Figure>
          <FreeResourceCallout resource="drone-photography-business-plan" />
        </>
      ),
    },
    {
      id: "portfolio-pricing",
      title: "Step 5: Build a portfolio and set your prices",
      tocLabel: "5. Portfolio and pricing",
      body: () => (
        <>
          <h3>A portfolio that matches what clients buy</h3>
          <p>
            Your portfolio should look like the job the client is about to hire you for. A roofer wants clear roof
            detail; a builder wants <BlogLink slug="construction-drone-photography">consistent progress shots</BlogLink>; an agent wants a home that looks inviting from above with
            the neighborhood in context. Fifteen strong images and two short clips in one niche beat a hundred mixed
            shots. Early on, shoot spec work: a friend&apos;s property, a local business that agrees to it, a landmark
            where flying is permitted. Always check airspace and get the property owner&apos;s permission.
          </p>
          <h3>Pricing</h3>
          <p>
            New pilots most often undercut themselves by forgetting the hours after the flight: travel, planning,
            editing, uploads and client communication. Build prices from your real costs and time, then sanity-check
            against the market. For context, Thumbtack&apos;s{" "}
            <Ext href="https://www.thumbtack.com/p/photographer-prices">2025 photography prices page</Ext> listed an
            average drone and aerial photography job at about $333, with a typical range of $233 to $475. Your niche and
            market can differ a lot.
          </p>
          <p>
            Charge travel separately so one price works across your whole area. The fair way is by driving distance:
            free up to a set number of miles, then per mile or by distance bands, with a far-away limit where you quote
            by hand. Our <BlogLink slug="drone-photography-pricing-guide">drone photography pricing guide</BlogLink>{" "}
            covers hourly versus package pricing, inspection and construction rates, travel fees and a cost-plus
            worksheet.
          </p>
          <FreeResourceCallout tool="drone-pricing" />
        </>
      ),
    },
    {
      id: "website-booking",
      title: "Step 6: Launch your drone photography website, city pages and booking",
      tocLabel: "6. Website, city pages, booking",
      body: (ctx) => (
        <>
          <p>
            Clients check your website before they reply to your email, and local clients find new pilots by searching
            &quot;drone photographer&quot; plus their town. So before you go looking for work, build the place you will
            send people: a website that shows your aerial work, a page for each town you serve, and a booking flow that
            turns a visit into a request.
          </p>
          <h3>Your drone photography website</h3>
          <p>
            It doesn&apos;t need to be elaborate, but it must look professional, play aerial video well on a phone, list
            your services and make booking obvious.
          </p>
          <Figure caption="Real ShootPortal screens: the website editor on your side (design, logo, accent color, live preview), and the published business website your clients see, with your portfolio and a Book a Shoot button.">
            <TwoSidedScreens business="website-editor" client="business-website" />
          </Figure>
          <p>
            ShootPortal builds your website during setup from your services and branding, in one of six designs
            (Modern, Luxury, Cinematic, Studio, Architectural or Minimal), and it&apos;s live at your ShootPortal address
            right away. You get Home, Portfolio, Services, Contact and Book a Shoot pages, optional About, FAQ and Service
            Areas pages, a hero photo or video, up to 24 testimonials and your social links. Connect your own domain, and add up to 30
            redirects if you&apos;re moving from an old site. Delivered jobs show up as portfolio suggestions, so adding
            fresh work means picking the frames and publishing, and addresses and client names are never shown. See the{" "}
            <SiteLink href="/real-estate-photography-website">website builder</SiteLink> for the designs.
          </p>
          <h3>A page for every town you serve</h3>
          <p>
            Drone pilots usually cover a wide area: a metro, the county around it, the lake or coast towns an hour out.
            One homepage can&apos;t rank for all of them. Service area pages give each town its own page with your
            services there, local work, reviews, an FAQ and Book a Shoot.
          </p>
          <Figure caption="Real ShootPortal screen: the Service Areas page on a business website, with 41 cities and interstate and highway numbers labeled on the map.">
            <AppScreen view="site-map" />
          </Figure>
          <p>
            In ShootPortal, enter your ZIP code and a radius of 10 to 100 miles (or add towns by name), choose from U.S.
            Census town lists, and publish a page for each, up to 1,000 cities. Copy comes from a written template library
            (no AI) and mentions only services you sell. Behind the scenes, every site gets a sitemap, structured data
            for your business, services and FAQs, and change notices to Bing and other IndexNow engines, sent in batches
            about every 10 minutes. Once you connect Google Search Console, your sitemap is resubmitted to Google when
            pages change, and the SEO &amp; Visibility dashboard shows each page&apos;s index status plus your clicks,
            impressions and top searches. Nothing can promise
            rankings, but this is the groundwork that helps you get found. Learn more about{" "}
            <SiteLink href="/local-seo-for-photographers">local SEO for photographers</SiteLink>.
          </p>
          <h3>Booking that fits how you want to work</h3>
          <p>
            Weather, airspace and site access make drone scheduling fiddly, and many pilots want to confirm every flight
            themselves. That is fine. In ShootPortal, Book a Shoot opens your branded request form with address lookup
            and your services, and the client sees an instant estimate including a travel fee from the real driving
            distance. From there you choose: Instant Booking off, optional or required. When it&apos;s on, clients pick
            an open time that already accounts for your hours, buffers, existing shoots, Google or Outlook busy times and
            drive time between sites. When it&apos;s off, offer up to three checked times or propose one, and move it
            when the weather changes.
          </p>
          <Figure caption="Real ShootPortal screens: your service catalog with aerial packages and starting prices, and the client's instant estimate on a phone, with Book a time now or Request without scheduling.">
            <TwoSidedScreens business="services" client="phone-booking-estimate" />
          </Figure>
          <ProductCallout title="Website, city pages and booking on the plan you already pay for">
            <p>
              No separate website builder, SEO plugin or scheduling app. Clients never create an account: the link in
              each project email opens their project in your branded portal, already signed in. See how scheduling works
              on the <SiteLink href="/photography-booking-software">photography booking software</SiteLink> page.
            </p>
          </ProductCallout>
          <InlineCta
            trialDays={ctx.trialDays}
            title="Look established from your first job"
            body="Publish your drone website, add the towns you cover, set your services and travel rule, and get paid online through your own Stripe account."
          />
        </>
      ),
    },
    {
      id: "finding-customers",
      title: "Step 7: Find your first drone clients",
      tocLabel: "7. Finding clients",
      body: () => (
        <>
          <p>
            First clients rarely come from ads. They come from people who already need aerial work and meet you directly
            or find you in a local search. With your website and town pages live, every channel has somewhere to point:
          </p>
          <ul>
            <li>
              <strong><BlogLink slug="google-business-profile-for-photographers">Google Business Profile</BlogLink>.</strong> Set it up as a service-area business, link it to your website,
              and ask every client for a review. ShootPortal gives you a review link with a QR code to share.
            </li>
            <li>
              <strong>Go where buyers are.</strong> Real estate offices, builders&apos; associations, roofing suppliers
              and local business groups. Bring printed examples that match their work.
            </li>
            <li>
              <strong>Offer recurring schedules.</strong> Construction progress is naturally repeatable. Propose monthly
              flights from the same positions instead of a single shoot.
            </li>
            <li>
              <strong>Partner with ground photographers.</strong> Many real estate photographers don&apos;t fly. Being
              their reliable aerial subcontractor can fill your calendar while you build direct clients.
            </li>
            <li>
              <strong>Give agents a reason to come back.</strong> A property website and ready-made Just Listed posts
              built from your aerials make the agent look good to their seller. ShootPortal builds{" "}
              <SiteLink href="/property-websites">property websites</SiteLink> and a Social Media Kit from the delivered
              project, and you can include them or sell them as add-ons.
            </li>
          </ul>
          <p>
            If real estate is your niche, read{" "}
            <BlogLink slug="how-to-get-real-estate-photography-clients">how to get real estate photography clients</BlogLink>{" "}
            and our guide to{" "}
            <BlogLink slug="local-seo-for-real-estate-photographers">local SEO for real estate photographers</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "operations",
      title: "Step 8: Run every job the same way: estimates, video review, payment and delivery",
      tocLabel: "8. Operations",
      body: (ctx) => (
        <>
          <p>
            Once jobs come in, the business lives or dies on how smoothly each one moves from first message to final
            payment. Write down the path every job follows, then make it the same every time.
          </p>
          <Figure caption="Conceptual diagram: the request-to-delivery workflow every drone job should follow.">
            <WorkflowDiagram />
          </Figure>
          <h3>Client communication</h3>
          <p>
            Weather moves dates, airspace authorization needs lead time, and site access depends on someone else. Keep
            all of that on the job record, not scattered across texts, and tell clients up front how weather
            rescheduling works.
          </p>
          <h3>Estimates and payment</h3>
          <p>
            Send a written estimate before you fly and <BlogLink slug="collect-deposits-online-photographers">collect a deposit</BlogLink> on larger or custom jobs. Request the balance
            when the media is ready, and make paying easy. In ShootPortal, estimates have versions, an expiry date and a
            PDF; the client approves online, deposits can be collected automatically, and payments go by card, wallet or
            optional ACH straight to your own Stripe account. ShootPortal takes 0% of them. Our guide to{" "}
            <BlogLink slug="photography-workflow-automation">photography workflow automation</BlogLink> covers which
            hand-offs to automate.
          </p>
          <h3>Delivery and video review</h3>
          <p>
            4K masters exceed email limits, and clients get frustrated with links that expire. Deliver through one
            organized place where clients can preview, approve and download. Our guide on{" "}
            <BlogLink slug="how-to-send-large-video-files-to-clients">how to send large video files to clients</BlogLink>{" "}
            compares the options.
          </p>
          <Figure caption="Real ShootPortal screen: video review on the client's phone. They pin comments to the exact moment, optionally marking a point on the frame, with no app to install.">
            <PhoneScreen view="phone-video-review" />
          </Figure>
          <p>
            Feedback by email (&quot;around 40 seconds, the pan feels fast&quot;) is slow to act on. In ShootPortal,
            clients leave time-stamped comments, optionally marking a spot on the frame, you reply and resolve them and
            upload numbered versions, and the client approves the deliverable on the same project as the invoice and the
            files. Finished films can also go
            out on a public video page or an embeddable player.
          </p>
          <h3>One system or five tools?</h3>
          <ComparisonTable
            caption="Running a new drone business on separate tools versus one project record per job"
            columns={["Job step", "Typical starter stack", "What goes wrong as volume grows", "On one project record"]}
            rows={[
              ["Get found", "Free site builder, no town pages", "Only ranks for your home town, if at all", "Website plus a page for every town you serve"],
              ["Request", "Email, texts, social DMs", "Site address and deliverables scattered", "One form; the job is created with details attached"],
              ["Estimate", "Document template", "Travel priced differently each time", "Estimate from your services, travel by driving distance"],
              ["Scheduling", "Personal calendar", "Weather reschedules agreed by text and lost", "Client books an open time, or picks from times you offer"],
              ["Delivery", "Cloud folder link", "Large files, expired links, no record of approval", "Files, review comments and approvals stay with the job"],
              ["Payment", "Payment app", "Hard to tell which delivered jobs are unpaid", "Deposit and balance status on the same job"],
            ]}
            note='The real question is how many places you have to check to answer "where is this job?"'
          />
          <p>
            Your flight-ops app keeps logs and airspace checks; the business platform is where you win, run and get paid
            for the job. Our comparison of{" "}
            <BlogLink slug="best-drone-business-management-software">drone business management software</BlogLink>{" "}
            separates the two.{" "}
            {ctx.studioMonthly ? (
              <>
                ShootPortal is one plan with every feature, {ctx.studioMonthly}/month
                {ctx.studioAnnual ? <> or {ctx.studioAnnual}/month billed annually</> : null}, with no per-project fees.
              </>
            ) : (
              <>
                See <SiteLink href="/pricing">current pricing</SiteLink>: one plan with every feature and no per-project
                fees.
              </>
            )}
          </p>
          <AllInOnePlatform intro="Everything a new drone business needs on the client side, from the first search to the final download, on one subscription." />
          <Figure caption="Real ShootPortal screen: drone and photo jobs organized by stage (sample client data).">
            <ProductPreview view="projects" />
          </Figure>
          <h3>A first-week test before your first paying client</h3>
          <TrialPlan
            steps={[
              {
                title: "Publish your website",
                body: "Sign up with Google or your email, pick a design, and add the towns you serve.",
              },
              {
                title: "Add services and your travel rule",
                body: "Start from a service template, add your aerial packages, set travel by driving distance, choose your booking mode, and connect Stripe.",
              },
              {
                title: "Run your spec shoot as a job",
                body: "Request it from your own Book a Shoot form, send the estimate, schedule the flight, and upload the stills and clip.",
              },
              {
                title: "Open it as your client",
                body: "Approve, leave a time-stamped comment on the video, pay, and download, so you know what your first real client will see.",
              },
            ]}
          />
          <TrialCard
            trialDays={ctx.trialDays}
            title="Launch your drone business with everything in place"
            body={
              <>
                A website with town pages, a Book a Shoot form, instant estimates with driving-distance travel fees,
                optional online booking, video review, payments and branded delivery, ready before your first client.
              </>
            }
          />
          <p>
            More for pilots: <SiteLink href="/drone-business-management-software">drone business management software</SiteLink>.
          </p>
        </>
      ),
    },
    {
      id: "first-90-days",
      title: "Your first 90 days, and how to scale past one pilot",
      tocLabel: "First 90 days",
      body: () => (
        <>
          <p>
            Starting a drone business is a sequence, not a single launch. Here is one reasonable order. Timing depends on
            your available hours and how quickly you pass the test.
          </p>
          <Figure caption="Illustrative roadmap: one way to sequence your first 90 days. Timing varies; this is not a forecast of results.">
            <RoadmapDiagram
              phases={[
                {
                  title: "Get legal",
                  when: "Weeks 1 to 4",
                  items: ["Study for and pass the UAG test", "Register drones in DroneZone", "Confirm Remote ID", "Pick your first niche"],
                },
                {
                  title: "Set up",
                  when: "Weeks 3 to 6",
                  items: ["Entity, bank, bookkeeping", "Insurance quotes", "Simple written terms", "Prices and travel rule"],
                },
                {
                  title: "Get found",
                  when: "Weeks 5 to 9",
                  items: ["Shoot spec projects", "Publish website and town pages", "Google Business Profile", "Test booking end to end"],
                },
                {
                  title: "Find clients",
                  when: "Weeks 8 to 13",
                  items: ["Visit offices and associations", "Offer recurring schedules", "Ask every client for a review", "Review what each job cost"],
                },
              ]}
            />
          </Figure>
          <h3>Scaling past one pilot</h3>
          <p>
            Growth usually comes in order: raise prices and drop work that doesn&apos;t fit, outsource editing or add a
            second pilot for overflow, then add a specialty once you&apos;ve trained for it. Each step is easier if every
            job already follows the same workflow. ShootPortal staff accounts are not limited and come with permission
            presets, so an editor never sees the money, and booking can give each open time to the best-placed pilot on
            your team.
          </p>
          <KeyTakeaways
            items={[
              "Part 107 certification, registration and Remote ID come first; check the FAA's own pages for current details.",
              "Insurance isn't required by the FAA, but many commercial clients ask for proof of coverage.",
              "Start with one or two niches; mapping and inspection need extra training and software.",
              "Price from your real costs, and charge travel by driving distance.",
              "Launch a website with a page for every town you serve, and decide whether clients can self-book.",
              "Run requests, estimates, video review, payment and delivery on one record per job.",
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do I need a license to start a drone photography business?",
      answerText:
        "Yes. In the US, flying a small drone for business falls under FAA Part 107, and the pilot needs a Remote Pilot Certificate, earned by passing the FAA's UAG knowledge test, applying in IACRA and clearing a TSA security check. Your state or city may also require a business license.",
      answer: (
        <p>
          Yes. In the US, flying a small drone for business falls under FAA Part 107, and the pilot needs a Remote Pilot
          Certificate, earned by passing the FAA&apos;s UAG knowledge test, applying in IACRA and clearing a TSA security
          check. Your state or city may also require a business license.
        </p>
      ),
    },
    {
      question: "How much does it cost to get Part 107 certified?",
      answerText:
        "The main cost is the initial knowledge test fee charged by the testing center. The FAA publishes the approximate fee in its FAQ, and you should confirm it when you book. Drone registration under Part 107 has its own small fee listed on the FAA's registration page.",
      answer: (
        <p>
          The main cost is the initial knowledge test fee charged by the testing center. The FAA publishes the
          approximate fee in its <Ext href={FAA_TEST_COST}>FAQ</Ext>, and you should confirm it when you book. Drone
          registration under Part 107 has its own small fee listed on the FAA&apos;s{" "}
          <Ext href={FAA_REGISTER}>registration page</Ext>.
        </p>
      ),
    },
    {
      question: "Do I need to register a drone under 250 grams for business use?",
      answerText:
        "Yes. The FAA requires drones flown under Part 107 to be registered regardless of weight. The under-250-gram exception applies to recreational flying.",
      answer: (
        <p>
          Yes. The FAA requires drones flown under Part 107 to be registered regardless of weight. The under-250-gram
          exception applies to recreational flying.
        </p>
      ),
    },
    {
      question: "Is drone insurance required?",
      answerText:
        "The FAA does not require insurance for Part 107 operations. Many commercial clients ask for proof of liability insurance, and some venues, states or localities have their own requirements, so most working drone businesses carry liability coverage.",
      answer: (
        <p>
          The FAA does not require insurance for Part 107 operations. Many commercial clients ask for proof of
          liability insurance, and some venues, states or localities have their own requirements, so most working drone
          businesses carry liability coverage.
        </p>
      ),
    },
    {
      question: "What is the best niche for a new drone business?",
      answerText:
        "Real estate and construction progress are common starting points because demand is steady and deliverables are straightforward. Mapping, inspection and thermal work can pay more but usually require additional training and specialist software.",
      answer: (
        <p>
          Real estate and construction progress are common starting points because demand is steady and deliverables
          are straightforward. Mapping, inspection and thermal work can pay more but usually require additional training
          and specialist software.
        </p>
      ),
    },
    {
      question: "Do I need a website to start a drone photography business?",
      answerText:
        "Yes. Most clients check your website before they hire you, and local clients search by town. Show a focused portfolio, list your services, add a page for each town you serve and make booking easy. ShootPortal builds a business website in one of six designs with service area pages and a Book a Shoot form, in the same subscription as booking, payments and delivery.",
      answer: (
        <p>
          Yes. Most clients check your website before they hire you, and local clients search by town. Show a focused
          portfolio, list your services, add a page for each town you serve and make booking easy. ShootPortal builds a
          business website in one of six designs with service area pages and a Book a Shoot form, in the same
          subscription as booking, payments and delivery.
        </p>
      ),
    },
    {
      question: "Should drone clients be able to book flights online?",
      answerText:
        "Only if you want them to. Weather and airspace make some pilots prefer to confirm every flight by hand. In ShootPortal, Instant Booking can be off, optional or required; open times account for your hours, buffers, existing shoots, calendar busy times and drive time between sites, or you can offer up to three times or propose one.",
      answer: (
        <p>
          Only if you want them to. Weather and airspace make some pilots prefer to confirm every flight by hand. In
          ShootPortal, Instant Booking can be off, optional or required; open times account for your hours, buffers,
          existing shoots, calendar busy times and drive time between sites, or you can offer up to three times or
          propose one.
        </p>
      ),
    },
  ],
  related: ["drone-photography-pricing-guide", "best-drone-business-management-software", "local-seo-for-real-estate-photographers"],
  cta: {
    title: "Fly the job. Let one system run the business around it.",
    body: "A website with a page for every town you serve, a Book a Shoot form with instant estimates and driving-distance travel fees, optional online booking, video review, payments and delivery, all under your brand.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

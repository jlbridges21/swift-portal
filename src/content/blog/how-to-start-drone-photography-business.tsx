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
import { AllInOnePlatform, PhoneScreen, TwoSidedScreens } from "@/components/blog/app-screen";

export const article: BlogArticle = {
  slug: "how-to-start-drone-photography-business",
  title: "How to Start a Drone Photography Business in 2026: Step-by-Step Guide",
  seoTitle: "How to Start a Drone Photography Business (2026 Guide)",
  description:
    "How to start a drone photography business in 2026: Part 107, registration, Remote ID, insurance, equipment, business setup, pricing and finding clients.",
  excerpt:
    "A practical, step-by-step path from FAA Part 107 certification to your first paying clients, with a startup checklist, a 90-day plan, and how to launch with a website, booking, payments, delivery, and video review from day one.",
  category: "drone-business",
  authorId: "jackson-bridges",
  publishedAt: "2026-10-15",
  updatedAt: "2026-12-03",
  factsVerifiedAt: "2026-10-15",
  primaryKeyword: "how to start a drone photography business",
  secondaryKeywords: [
    "start a drone business",
    "drone photography business",
    "Part 107 business",
    "commercial drone pilot business",
    "drone business startup checklist",
    "drone photography website",
    "drone business software",
    "drone video review for clients",
    "Dropbox Replay alternative",
  ],
  readingMinutes: 15,
  cover: {
    variant: "checklist",
    tint: "indigo",
    label: "Startup Guide",
    alt: "Illustration of a startup checklist with ticked items on an indigo background",
  },
  disclosure: true,
  quickAnswer: {
    heading: "The short answer",
    points: [
      <>
        <strong>Launch with the business side already built.</strong> A new drone business needs a website,
        booking, pricing, invoicing, delivery, and video review. ShootPortal gives you all of it, under your own brand,
        for one subscription from day one.
      </>,
      <>
        <strong>Get legal before you fly for pay.</strong> Flying for business means FAA Part 107: pass the UAG knowledge test, get
        your Remote Pilot Certificate, and register every drone you fly commercially ($5 each, valid 3 years).
      </>,
      <>
        <strong>Pick one or two niches to start.</strong> Real estate and construction progress are common entry
        points; mapping and inspection usually need extra training and software.
      </>,
      <>
        <strong>Buy for the work, not the spec sheet.</strong> Image quality, reliability, spare batteries, and
        Remote ID compliance matter more than the newest model.
      </>,
      <>
        <strong>Set up the business properly:</strong> entity, bank account, bookkeeping, and liability insurance,
        which the FAA doesn&apos;t require but many commercial clients ask for.
      </>,
      <>
        <strong>Build systems early.</strong> A repeatable path from request to estimate, flight, video review,
        payment, and delivery is what lets a solo pilot take on more jobs without dropping balls.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Plenty of people can fly a drone well. Far fewer turn that skill into a business that books steadily, gets
        paid on time, and doesn&apos;t eat every evening in admin. The gap usually isn&apos;t piloting. It&apos;s the
        unglamorous groundwork: certification, registration, insurance, pricing, a portfolio that matches what
        clients buy, and a way to run jobs that doesn&apos;t live in your text messages.
      </p>
      <p>
        This guide walks through <strong>how to start a drone photography business</strong> in 2026, in the order you
        actually need to do things. We cover the FAA requirements with links to the official sources, what equipment
        matters, how to set up the business side, where the first clients usually come from, and how to build a
        workflow you won&apos;t have to rebuild when you get busy.
      </p>
      <p>
        One shortcut up front: you don&apos;t need to stitch together a website builder, a booking form, an invoicing
        app, a file-sharing service, and a video review tool. ShootPortal, built by a working Part 107 pilot, gives a
        new drone business a professional website with a Book a Shoot button, instant estimates, online payments,
        branded delivery, and frame-accurate video review on one subscription, so you look established from your first
        job.
      </p>
      <Callout tone="note" title="Not legal or tax advice">
        <p>
          Rules change, and they vary by location. Treat this as a starting point and confirm current requirements
          with the FAA, your state, and your local jurisdiction, and talk to an accountant or attorney about your
          business structure and taxes.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "opportunities",
      title: "Where the paid work is for drone photographers",
      tocLabel: "Where the work is",
      body: () => (
        <>
          <p>
            &quot;Drone photography&quot; is really several different businesses that happen to use the same tool. Each
            one has its own buyers, deliverables, and level of technical depth. Choosing one or two to focus on makes
            every later decision easier, from which drone to buy to what goes in your portfolio.
          </p>
          <ComparisonTable
            caption="Common drone service niches: who buys, what they expect, and what extra skills are involved"
            columns={["Niche", "Typical buyer", "Typical deliverables", "Extra skills or tools"]}
            rows={[
              ["Real estate", "Listing agents, builders, property managers", "Aerial stills, short video clips", "Fast turnaround, MLS-ready files"],
              ["Construction progress", "General contractors, developers", "Recurring photos and video from the same angles", "Repeatable flight paths, consistent scheduling"],
              ["Roofing and inspection", "Roofers, insurers, property owners", "Detailed stills, sometimes reports", "Inspection technique; thermal work needs specialist training"],
              ["Events", "Venues, organizers, couples", "Video clips, overview stills", "Careful planning around people and venue rules"],
              ["Commercial and brand", "Resorts, agencies, businesses", "Cinematic video, hero stills", "Video editing, usage and licensing terms"],
              ["Mapping and modeling", "Surveyors, engineers, land managers", "Orthomosaics, 3D models", "Photogrammetry software and training"],
            ]}
            note="Mapping, inspection, and thermal work often require additional training and specialist software beyond Part 107. Don't sell what you can't yet deliver accurately."
          />
          <p>
            Real estate is the most common entry point because demand is steady and the deliverables are
            straightforward. Construction progress is attractive because it&apos;s recurring by nature: the same site,
            the same angles, every week or month. Mapping and inspection can pay more per job, but the client is
            usually relying on your data for decisions, so accuracy, processing software, and domain knowledge matter
            as much as flying.
          </p>
          <p>
            A sensible plan is to start with one niche you can deliver well now, and add a second once your workflow
            is steady. If you also shoot ground-level listing photography, our guide on{" "}
            <BlogLink slug="how-to-start-real-estate-photography-business">starting a real estate photography business</BlogLink>{" "}
            covers that side in depth.
          </p>
        </>
      ),
    },
    {
      id: "faa-part-107",
      title: "Step 1: Get your FAA Part 107 Remote Pilot Certificate",
      tocLabel: "FAA Part 107",
      body: () => (
        <>
          <p>
            In the US, flying a drone under 55 pounds for work or business falls under the FAA&apos;s Part 107 rules,
            and the pilot must hold a Remote Pilot Certificate. If the flight is for work or business, plan on Part 107
            from the start.
          </p>
          <p>
            Per the FAA&apos;s{" "}
            <Ext href="https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot">Become a Drone Pilot page</Ext>,
            you must be at least 16, able to read, speak, write, and understand English, in physical and mental
            condition to fly safely, and pass the initial knowledge test, called &quot;Unmanned Aircraft General –
            Small (UAG).&quot; The process looks like this:
          </p>
          <Steps
            items={[
              {
                title: "Get an FAA Tracking Number (FTN)",
                body: <>Create a profile in IACRA, the FAA&apos;s certification system, to receive your FTN.</>,
              },
              {
                title: "Schedule and pass the UAG knowledge test",
                body: (
                  <>
                    Book at an FAA-approved Knowledge Testing Center and bring government photo ID. The FAA says{" "}
                    <Ext href="https://www.faa.gov/faq/how-much-does-it-cost-get-remote-pilot-certificate">
                      testing centers charge approximately $175
                    </Ext>{" "}
                    for the initial test; confirm the fee when you book.
                  </>
                ),
              },
              {
                title: "Apply in IACRA with Form 8710-13",
                body: <>Use the 17-digit exam ID from your test results. The FAA notes it can take up to 48 hours to appear.</>,
              },
              {
                title: "Complete the TSA security background check",
                body: <>Once it clears, you&apos;ll get an email that lets you print a temporary certificate. The permanent card arrives by mail.</>,
              },
              {
                title: "Stay current",
                body: (
                  <>
                    Complete the FAA&apos;s free online recurrent training every 24 calendar months. Keep your
                    certificate easily accessible whenever you fly.
                  </>
                ),
              },
            ]}
          />
          <p>
            If you already hold a Part 61 pilot certificate with a flight review in the past 24 months, the FAA offers a
            different path: an online course through FAASTeam instead of the knowledge test.
          </p>
          <h3>Airspace, night, and people</h3>
          <p>
            Certification is the start, not the finish. Many real estate and construction jobs sit near airports, so
            you&apos;ll use{" "}
            <Ext href="https://www.faa.gov/uas/getting_started/laanc">LAANC</Ext>, the FAA and industry system that
            gives near-real-time authorization for controlled airspace at or below 400 feet through approved service
            suppliers. LAANC handles airspace authorization only; you still check NOTAMs and weather. Since April 21,
            2021, Part 107 pilots may fly at night and over people or moving vehicles without a waiver if they meet the
            rule&apos;s requirements. Beyond-visual-line-of-sight work still generally needs a waiver or exemption: the
            FAA&apos;s proposed BVLOS rule (a new Part 108){" "}
            <Ext href="https://www.federalregister.gov/documents/2025/08/07/2025-14992/normalizing-unmanned-aircraft-systems-beyond-visual-line-of-sight-operations">
              was published as a proposal in August 2025
            </Ext>{" "}
            and, as of October 2026, has not been issued as a final rule.
          </p>
        </>
      ),
    },
    {
      id: "registration-insurance",
      title: "Step 2: Register your drones, meet Remote ID, and get insured",
      tocLabel: "Registration and insurance",
      body: () => (
        <>
          <h3>Registration</h3>
          <p>
            Under Part 107,{" "}
            <Ext href="https://www.faa.gov/uas/getting_started/register_drone">every drone you fly must be registered</Ext>,
            including drones under 250 grams. The under-250-gram exemption applies only to recreational flying, which
            catches out a lot of new business owners who start with a small drone. Registration costs $5 per drone,
            lasts three years, and is done through FAADroneZone. Mark the registration number on the drone.
          </p>
          <h3>Remote ID</h3>
          <p>
            Any drone that must be registered also has to comply with{" "}
            <Ext href="https://www.faa.gov/uas/getting_started/remote_id">Remote ID</Ext>. The FAA lists three ways to
            comply: fly a Standard Remote ID drone; attach a Remote ID broadcast module (in which case you must keep
            the drone within visual line of sight); or fly within an FAA-Recognized Identification Area (FRIA). Confirm
            which option applies to a drone before you buy it, especially if it&apos;s used or an older model.
          </p>
          <h3>Insurance</h3>
          <p>
            The FAA does not require insurance for Part 107 operations. In the{" "}
            <Ext href="https://www.federalregister.gov/documents/2016/06/28/2016-15079/operation-and-certification-of-small-unmanned-aircraft-systems">
              2016 final rule
            </Ext>
            , the agency said its governing statutes don&apos;t give it authority to mandate insurance. That
            doesn&apos;t make insurance optional in practice. Many commercial clients ask for proof of liability
            insurance before you fly their site, and some venues, states, or localities have their own requirements.
          </p>
          <p>
            Common options are on-demand or monthly policies and annual policies, with liability limits from $500,000
            up. As one reference point, broker BWI&apos;s{" "}
            <Ext href="https://bwifly.com/blog/drone-insurance-price-what-youll-really-pay-in-2025-and-how-to-lower-it/">
              November 2025 pricing article
            </Ext>{" "}
            puts a $1M liability policy at roughly $600–$1,200 per year. Get quotes for your own operation, and ask
            your bigger prospective clients what limits they expect before you buy.
          </p>
          <Callout tone="warning" title="Accidents have reporting rules too">
            <p>
              Part 107 requires reporting to the FAA within 10 days for accidents involving serious injury, loss of
              consciousness, or property damage of $500 or more. Know the rule before you need it.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "equipment",
      title: "Step 3: Choose equipment for the work you sell",
      tocLabel: "Equipment",
      body: () => (
        <>
          <p>
            New pilots tend to over-invest in the aircraft and under-invest in everything that keeps it flying. Buy
            for the jobs in your chosen niche, and think in categories rather than models:
          </p>
          <ul>
            <li>
              <strong>The aircraft and camera.</strong> For real estate and general aerial photography, a larger
              sensor helps with dynamic range at sunrise and sunset. For inspection, zoom and stable hovering matter
              more. For mapping, check compatibility with the processing software you plan to use.
            </li>
            <li>
              <strong>Batteries and charging.</strong> Enough batteries to finish a typical job without waiting, plus a
              way to charge in the car.
            </li>
            <li>
              <strong>A backup.</strong> A second aircraft, even a smaller one, keeps you from cancelling a booked job
              because of one crash or a failed part.
            </li>
            <li>
              <strong>Storage and editing.</strong> Fast memory cards, a laptop or desktop that can handle your video
              resolution, and backup drives. Video files grow quickly.
            </li>
            <li>
              <strong>Safety and field kit.</strong> Landing pad, ND filters for video, a visible vest, and a written
              preflight checklist.
            </li>
          </ul>
          <h3>What drones cost right now</h3>
          <p>
            As a reference point, on October 15, 2026, DJI&apos;s US online store listed the{" "}
            <Ext href="https://store.dji.com/product/dji-mini-3">DJI Mini 3</Ext> at $419, the{" "}
            <Ext href="https://store.dji.com/product/dji-mini-4-pro">DJI Mini 4 Pro</Ext> at $759 (Fly More Combo with
            RC 2 at $1,099), and the <Ext href="https://store.dji.com/product/dji-air-3s">DJI Air 3S</Ext> at $1,099,
            with both the Mini 4 Pro and Air 3S shown as out of stock that day. Thumbtack&apos;s{" "}
            <Ext href="https://www.thumbtack.com/p/aerial-photography-prices">aerial photography cost guide</Ext>{" "}
            puts professional drone equipment at roughly $1,500 to $12,000 or more for operators.
          </p>
          <p>
            US availability of foreign-made drones is in flux. In December 2025 the FCC added uncrewed aircraft systems
            and critical components produced in a foreign country to its{" "}
            <Ext href="https://www.fcc.gov/supplychain/coveredlist">Covered List</Ext>, with specific exceptions, and the
            entry has been updated several times since. What that means for a particular model can change, so check the
            FCC page and current retailer availability before you budget around a specific drone.
          </p>
        </>
      ),
    },
    {
      id: "business-setup",
      title: "Step 4: Set up the business side",
      tocLabel: "Business setup",
      body: () => (
        <>
          <p>
            The business setup is the least exciting part of starting out and the most annoying to fix later. The
            details depend on your state and situation, so treat this as a list of questions to bring to an accountant
            or attorney rather than a set of answers.
          </p>
          <ul>
            <li>
              <strong>Business structure.</strong> Sole proprietorship, LLC, or another entity. Each has different
              liability and tax implications.
            </li>
            <li>
              <strong>EIN.</strong> Many owners get an Employer Identification Number from the IRS so they can open a
              business bank account and avoid giving clients their Social Security number on tax forms.
            </li>
            <li>
              <strong>Separate bank account.</strong> Keep business income and expenses out of your personal account
              from the first job.
            </li>
            <li>
              <strong>Bookkeeping.</strong> Pick a bookkeeping method on day one and record equipment purchases,
              insurance, software, mileage, and income as they happen.
            </li>
            <li>
              <strong>Local licenses and sales tax.</strong> Some cities and counties require a business license, and
              states treat sales tax on photography differently.
            </li>
            <li>
              <strong>Simple written terms.</strong> What&apos;s included, revision limits, weather rescheduling,
              cancellation, payment timing, and image usage.
            </li>
          </ul>
          <Figure caption="Startup checklist for a new drone photography business. Requirements vary by location; confirm with official sources and professionals.">
            <ChecklistCard
              groups={[
                {
                  title: "Legal and FAA",
                  items: [
                    "Pass the UAG knowledge test",
                    "Receive Remote Pilot Certificate",
                    "Register every drone under Part 107",
                    "Confirm Remote ID compliance",
                    "Set a reminder for recurrent training",
                  ],
                },
                {
                  title: "Business",
                  items: [
                    "Choose a business structure",
                    "Get an EIN and open a business bank account",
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
                  title: "Sales and operations",
                  items: [
                    "Portfolio for one or two niches",
                    "Service list with clear pricing",
                    "Business website with a Book a Shoot form",
                    "Estimate, payment, and delivery process",
                    "Simple written terms",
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
      tocLabel: "Portfolio and pricing",
      body: (ctx) => (
        <>
          <h3>A portfolio that matches what clients buy</h3>
          <p>
            Your portfolio should look like the job the client is about to hire you for. A roofing contractor wants to
            see clear, well-lit roof detail; a builder wants consistent progress shots; an agent wants a home that looks
            inviting from above with the neighborhood in context. Fifteen strong images and two short clips in one
            niche beat a hundred mixed shots.
          </p>
          <p>
            Early on, shoot your own spec work: a friend&apos;s property, a local business that agrees to it, a public
            landmark where flying is permitted. Always check airspace and get permission from property owners. Then
            present the work on a website where the client can see it, understand what you offer, and request a job in
            one click.
          </p>
          <h3>Your drone photography website</h3>
          <p>
            Clients check your website before they reply to your email. It doesn&apos;t need to be elaborate, but it
            does need to look professional, load your aerial video well, list your services, and make booking obvious.
          </p>
          <Figure caption="Real ShootPortal screens: the Sites editor on your side (design, logo, accent color, live preview), and the published business website your clients see, with your portfolio and a Book a Shoot button.">
            <TwoSidedScreens business="website-editor" client="business-website" />
          </Figure>
          <ProductCallout title="A business website is included, not another subscription">
            <p>
              ShootPortal builds your website during setup from your services and branding, in one of six designs
              (Modern, Luxury, Cinematic, Studio, Architectural, or Minimal), and it&apos;s live right away at
              yourstudio.shootportal.app or on your own domain. You get a hero photo or video (including YouTube), a
              portfolio of projects with up to 60 media each, featured services, an About section, pasted-in
              testimonials, social links, and SEO settings. Delivered jobs show up as suggestions, so adding one to
              your portfolio takes one click. Website inquiries land in a leads inbox, and Book a Shoot goes straight
              to your request form. See the{" "}
              <SiteLink href="/real-estate-photography-website">website builder</SiteLink> for the designs.
            </p>
          </ProductCallout>
          <h3>Pricing</h3>
          <p>
            Pricing is where new pilots most often undercut themselves, usually by forgetting the hours after the
            flight: travel, planning, editing, uploads, and client communication. Build prices from your real costs and
            time, then sanity-check them against the market. For context, Thumbtack&apos;s{" "}
            <Ext href="https://www.thumbtack.com/p/photographer-prices">2025 photography prices page</Ext> lists an
            average drone and aerial photography job at about $333, with a typical range of $233 to $475, though your
            local market and niche can differ a lot.
          </p>
          <p>
            Our <BlogLink slug="drone-photography-pricing-guide">drone photography pricing guide</BlogLink> goes deeper
            into hourly versus package pricing, inspection and construction rates from published sources, and a
            cost-plus worksheet you can use for your own numbers.
          </p>
          <FreeResourceCallout tool="drone-pricing" />
          <p>
            Once you have numbers, put them in a service catalog so every quote starts the same way. In ShootPortal you
            start from service templates with &quot;starting at&quot; prices and set an automatic travel fee by driving
            distance (tiers, or a free radius plus a per-mile rate). Clients see a preliminary estimate the moment they
            submit a request.
          </p>
          <InlineCta
            trialDays={ctx.trialDays}
            title="Look established from your first job"
            body="Publish a drone business website, add your services and travel rule, and get paid online through your own Stripe account. One subscription, no card needed to start."
          />
        </>
      ),
    },
    {
      id: "finding-customers",
      title: "Step 6: Find your first customers",
      tocLabel: "Finding customers",
      body: () => (
        <>
          <p>
            The first clients rarely come from ads. They come from people who already need aerial work and meet you
            directly. A few approaches that tend to work for new drone businesses:
          </p>
          <ul>
            <li>
              <strong>Go where the buyers are.</strong> Real estate offices, builders&apos; associations, roofing
              suppliers, and local business groups. Bring printed examples that match their work.
            </li>
            <li>
              <strong>Offer a recurring arrangement.</strong> Construction progress is naturally repeatable. Propose a
              schedule (for example, monthly from the same positions) instead of a single shoot.
            </li>
            <li>
              <strong>Partner with ground photographers.</strong> Many real estate photographers don&apos;t fly. Being
              their reliable aerial subcontractor can fill your calendar while you build direct clients.
            </li>
            <li>
              <strong>Set up a Google Business Profile.</strong> A service-area profile helps local clients find you
              when they search, and gives happy clients a place to leave reviews. Point it at your website so a search
              turns into a Book a Shoot request. A page for each town you cover helps too; our guide to{" "}
              <SiteLink href="/local-seo-for-photographers">local SEO for photographers</SiteLink> explains how.
            </li>
            <li>
              <strong>Give agents a reason to come back.</strong> For real estate work, offering a property website and
              ready-made Just Listed posts with the aerials makes the agent look good to their seller, which is how one
              job becomes a standing order. ShootPortal builds{" "}
              <SiteLink href="/property-websites">property websites</SiteLink> from the delivered project, and you can
              include them or sell them to the agent.
            </li>
          </ul>
          <p>
            If real estate is your niche, our guide on{" "}
            <BlogLink slug="how-to-get-real-estate-photography-clients">how to get real estate photography clients</BlogLink>{" "}
            covers agent outreach, brokerage presentations, and Google Business Profile in detail.
          </p>
        </>
      ),
    },
    {
      id: "operations",
      title: "Step 7: Communication, invoicing, delivery, and repeatable workflows",
      tocLabel: "Operations and workflow",
      body: (ctx) => (
        <>
          <p>
            Once jobs start coming in, the business lives or dies on how smoothly each one moves from first message to
            final payment. Write down the path every job follows, then make that path the same every time.
          </p>
          <Figure caption="Conceptual diagram: the request-to-delivery workflow every drone job should follow.">
            <WorkflowDiagram />
          </Figure>
          <h3>Requests and booking</h3>
          <p>
            Every inquiry should land in the same place with the same details: site address, what needs capturing,
            preferred date, and notes. A branded request form does that, and replying &quot;here&apos;s my booking
            link&quot; to every text or DM keeps it that way.
          </p>
          <Figure caption="Real ShootPortal screens: your service catalog with aerial, video, and twilight services and starting prices, and the branded Book a Shoot form clients fill in. No account needed; the client and project are created automatically.">
            <TwoSidedScreens business="services" client="request-form" />
          </Figure>
          <h3>Client communication</h3>
          <p>
            Drone jobs have more moving parts than they look. Weather moves dates, airspace authorization needs lead
            time, and site access depends on someone else. Keep all of that on the job record, not scattered across
            texts and email, and tell clients up front how weather rescheduling works.
          </p>
          <h3>Estimates and invoicing</h3>
          <p>
            Send a written estimate with what&apos;s included before you fly, and collect a deposit for larger or
            custom jobs. Request the balance when the media is ready, and make online payment easy. Our guide to{" "}
            <BlogLink slug="photography-workflow-automation">photography workflow automation</BlogLink> breaks down
            which of these hand-offs you can automate.
          </p>
          <h3>Media delivery</h3>
          <p>
            Drone video files are large. 4K masters regularly exceed email attachment limits, and clients get
            frustrated with links that expire or folders they can&apos;t navigate. Deliver through one organized place
            where clients can preview, approve, and download. Our guide on{" "}
            <BlogLink slug="how-to-send-large-video-files-to-clients">how to send large video files to clients</BlogLink>{" "}
            compares the options.
          </p>
          <h3>Video review without Dropbox Replay or Frame.io</h3>
          <p>
            Video clients will want changes, and feedback by email (&quot;around 40 seconds, the pan feels fast&quot;)
            is slow to act on. Many pilots add a review tool such as Dropbox Replay or Frame.io for this, which is one
            more subscription and one more link for the client. A better setup keeps review on the same job as the
            invoice and the delivery.
          </p>
          <Figure caption="Real ShootPortal screen: video review on the client's phone. They watch the film, pin comments to the exact moment (and a point on the frame), and approve or request changes, with no app to install.">
            <PhoneScreen view="phone-video-review" />
          </Figure>
          <p>
            In ShootPortal, clients leave time-stamped comments, you reply in threads, mark notes resolved or reopen
            them, and upload V2 as a numbered version. Comment notifications are batched, so a long review doesn&apos;t
            flood your inbox. It&apos;s included in the plan, with no per-user add-on. Finished films can also go out
            on a public watch page or an embeddable player for the client&apos;s own website.
          </p>
          <h3>One system or five tools?</h3>
          <p>
            Most new pilots assemble the business side from whatever is free: an email inbox for requests, a document
            template for quotes, a calendar, a cloud folder for delivery, and a payment app. Each tool works. The
            problem is that a single job ends up in all five, and the only thing connecting them is your memory. That
            holds up at three jobs a month. It starts to slip when a construction client wants weekly flights and two
            real estate agents want aerials the same week.
          </p>
          <ComparisonTable
            caption="Running a new drone business on separate tools versus one project record per job"
            columns={["Job step", "Typical starter stack", "What goes wrong as volume grows", "On one project record"]}
            rows={[
              ["Request", "Email, texts, social DMs", "Site address and deliverables scattered across threads", "Client fills in one form; the job is created with the details attached"],
              ["Estimate", "Document or spreadsheet template", "Travel and revisions priced differently each time", "Estimate built from your service list, approved in writing"],
              ["Scheduling", "Personal calendar", "Weather reschedules agreed by text and never recorded", "Client books an open time, or picks from times you offer, on the job"],
              ["Delivery", "Cloud folder link", "Large video files, expired links, and no record of approval", "Files, review comments, and approvals stay with the job"],
              ["Payment", "Payment app or invoice", "Hard to tell which delivered jobs are unpaid", "Deposit and balance status visible on the same job"],
            ]}
            note='The question is how many places you have to check to answer "where is this job?"'
          />
          <p>
            Our comparison of{" "}
            <BlogLink slug="best-drone-business-management-software">drone business management software</BlogLink>{" "}
            separates flight-operations tools (logs, airspace, compliance) from client-facing business tools. Your
            flight-ops app keeps your logs and airspace checks; the business platform is where you win, run, and get
            paid for the job.
          </p>
          <h3>Why ShootPortal is the easiest way to launch a drone business</h3>
          <p>
            ShootPortal (our product) runs the whole business side, and it was built by the owner of a Part 107 drone
            photography business. It starts with your website: clients find your portfolio and click Book a Shoot. Each
            job is then a project that moves through stages from new request to delivered. A client requests a flight
            through your branded form, gets an estimate (including a travel fee calculated
            from driving distance, which matters when sites are spread across a county), and approves it in their
            portal. With Instant Booking, they pick an open time that already accounts for your other shoots, your
            Google or Outlook calendar, and drive time between sites. You can also offer up to three checked times, or
            set the time yourself, and move it when weather changes the plan. They review stills and video with time-stamped comments, pay by card, Apple Pay, Google Pay, or
            bank transfer straight to your Stripe account, and download full-size or MLS-size files from a portal with
            your logo and colors. ShootPortal takes 0% of those payments. For mapping and modeling clients, you can
            embed 3D model and tour links alongside photos and video. If you also shoot
            ground-level photo or video work, our{" "}
            <SiteLink href="/photography-business-management-software">photography business management software</SiteLink>{" "}
            page covers the same workflow for any client-commissioned shoot.
          </p>
          <p>
            The client never installs an app or remembers a password for a portal they use twice a year: everything
            arrives as a link in a branded email. You get less admin and faster payment, because the estimate, the
            approval, the video notes, the balance, and the download all live on one page.{" "}
            {ctx.studioMonthly ? (
              <>
                It&apos;s one plan with every feature, {ctx.studioMonthly}/month
                {ctx.studioAnnual ? <> or {ctx.studioAnnual}/month billed annually</> : null}, with no per-project or
                per-delivery fees.
              </>
            ) : (
              <>
                See <SiteLink href="/pricing">current pricing</SiteLink>: one plan with every feature, and no per-project
                or per-delivery fees.
              </>
            )}
          </p>
          <AllInOnePlatform intro="Everything a new drone business needs on the client side, from the first website visit to the final download, on one subscription." />
          <Figure caption="Real ShootPortal screen: drone and photo jobs organized by stage in ShootPortal (sample client data).">
            <ProductPreview view="projects" />
          </Figure>
          <h3>A first-week test before your first paying client</h3>
          <p>
            The best time to set up a workflow is before anyone is waiting on you. If you want to try ShootPortal, run
            your spec shoot through it as if it were a paid job:
          </p>
          <TrialPlan
            steps={[
              {
                title: "Create your business",
                body: "Sign up with Google or a five-field form, choose your portal address, and publish your business website.",
              },
              {
                title: "Add your first services",
                body: "Start from a service template, add your aerial packages and travel rule, and connect your Stripe account. You can skip any step and come back to it.",
              },
              {
                title: "Run your spec shoot as a job",
                body: "Create the project, send the estimate, book a flight time, and upload the edited stills and clip.",
              },
              {
                title: "Open it as your client",
                body: "Approve the estimate, leave a time-stamped comment on the video, pay, and download, so you know what your first real client will see.",
              },
            ]}
          />
          <TrialCard
            trialDays={ctx.trialDays}
            title="Launch your drone business with everything in place"
            body={
              <>
                A professional website, a Book a Shoot form, instant estimates with travel fees, scheduling, video
                review, online payments, and branded delivery, ready before your first paying client.
              </>
            }
          />
          <p>
            When you&apos;re ready to set up the client side, see{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> built for working pilots.
          </p>
        </>
      ),
    },
    {
      id: "first-90-days",
      title: "Your first 90 days: how to start a drone photography business and scale it",
      tocLabel: "First 90 days and scaling",
      body: () => (
        <>
          <p>
            Starting a drone business is a sequence, not a single launch. This is one reasonable order of operations
            for the first few months. Timing depends on how much time you can commit and how quickly you pass the test.
          </p>
          <Figure caption="Illustrative roadmap: one way to sequence your first 90 days. Timing varies; this is not a forecast of results.">
            <RoadmapDiagram
              phases={[
                {
                  title: "Get legal",
                  when: "Weeks 1–4",
                  items: ["Study for and pass the UAG test", "Register drones in DroneZone", "Confirm Remote ID", "Pick your first niche"],
                },
                {
                  title: "Set up",
                  when: "Weeks 3–6",
                  items: ["Choose entity, bank, bookkeeping", "Get insurance quotes", "Write simple terms", "Set prices and packages"],
                },
                {
                  title: "Build proof",
                  when: "Weeks 5–9",
                  items: ["Shoot spec projects", "Publish your website and portfolio", "Set up Google Business Profile", "Build request-to-delivery workflow"],
                },
                {
                  title: "Find clients",
                  when: "Weeks 8–13",
                  items: ["Visit offices and associations", "Offer recurring schedules", "Ask every client for a review", "Review what each job really cost"],
                },
              ]}
            />
          </Figure>
          <h3>Scaling past one pilot</h3>
          <p>
            Growth usually comes in a predictable order. First, you raise prices and drop work that doesn&apos;t fit.
            Then you outsource editing or bring in a second pilot for overflow. Then you add a specialty, like
            inspection or mapping, once you&apos;ve trained for it. Each of those steps is much easier if every job
            already follows the same documented workflow, and if team members can be given access to the specific jobs
            they work on. ShootPortal includes unlimited staff accounts with permission presets (for example, an
            Editor who never sees the money), so adding a second pilot or editor doesn&apos;t change your plan.
          </p>
          <p>
            You can see how a complete request-to-delivery workflow fits together on our{" "}
            <SiteLink href="/how-it-works">How it works page</SiteLink>.
          </p>
          <KeyTakeaways
            items={[
              "Part 107 certification and registration of every drone come first, including drones under 250 g.",
              "Insurance isn't federally required, but many commercial clients will ask for proof of coverage.",
              "Start with one or two niches; mapping and inspection need extra training and software.",
              "Price from your real costs and time, including everything after the flight.",
              "Launch with a website, booking, payments, delivery, and video review in one system instead of five apps.",
              "Set up a repeatable request-to-delivery workflow before volume forces you to.",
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
        "Yes. In the US, flying a drone under 55 pounds for business falls under FAA Part 107, and the pilot needs a Remote Pilot Certificate. You get it by passing the FAA's Unmanned Aircraft General – Small (UAG) knowledge test, applying in IACRA, and clearing a TSA background check. Your state or city may have separate business licensing requirements.",
      answer: (
        <p>
          Yes. In the US, flying a drone under 55 pounds for business falls under FAA Part 107, and the pilot needs a
          Remote Pilot Certificate. You get it by passing the FAA&apos;s &quot;Unmanned Aircraft General – Small
          (UAG)&quot; knowledge test, applying in IACRA, and clearing a TSA background check. Your state or city may
          have separate business licensing requirements.
        </p>
      ),
    },
    {
      question: "How much does it cost to get Part 107 certified?",
      answerText:
        "The FAA says knowledge testing centers charge approximately $175 for the initial test. Confirm the fee when you book. Recurrent training every 24 calendar months is free online, and drone registration under Part 107 costs $5 per drone for three years.",
      answer: (
        <p>
          The FAA says knowledge testing centers charge approximately $175 for the initial test; confirm the fee when
          you book. Recurrent training every 24 calendar months is free online, and registration under Part 107 costs
          $5 per drone for three years.
        </p>
      ),
    },
    {
      question: "Do I need to register a drone under 250 grams for business use?",
      answerText:
        "Yes. The FAA requires every drone flown under Part 107 to be registered, regardless of weight. The under-250-gram exemption only applies to recreational flying.",
      answer: (
        <p>
          Yes. The FAA requires every drone flown under Part 107 to be registered, regardless of weight. The
          under-250-gram exemption only applies to recreational flying.
        </p>
      ),
    },
    {
      question: "Is drone insurance required?",
      answerText:
        "The FAA does not require insurance for Part 107 operations. However, many commercial clients ask for proof of liability insurance, and some venues, states, or localities have their own requirements, so most working drone businesses carry liability coverage.",
      answer: (
        <p>
          The FAA does not require insurance for Part 107 operations. However, many commercial clients ask for proof of
          liability insurance, and some venues, states, or localities have their own requirements, so most working
          drone businesses carry liability coverage.
        </p>
      ),
    },
    {
      question: "What is the best niche for a new drone business?",
      answerText:
        "Real estate and construction progress are common starting points because demand is steady and deliverables are straightforward. Mapping, inspection, and thermal work can pay more but usually require additional training and specialist software.",
      answer: (
        <p>
          Real estate and construction progress are common starting points because demand is steady and deliverables
          are straightforward. Mapping, inspection, and thermal work can pay more but usually require additional
          training and specialist software.
        </p>
      ),
    },
    {
      question: "Do I need a website to start a drone photography business?",
      answerText:
        "Yes, most clients check your website before they hire you. It should show a focused portfolio, list your services, and make booking easy. ShootPortal includes a business website builder with a portfolio, services, testimonials, and a Book a Shoot button that feeds your request form, on your own domain, in the same subscription as booking, payments, and delivery.",
      answer: (
        <p>
          Yes, most clients check your website before they hire you. It should show a focused portfolio, list your
          services, and make booking easy. ShootPortal includes a business website builder with a portfolio, services,
          testimonials, and a Book a Shoot button that feeds your request form, on your own domain, in the same
          subscription as booking, payments, and delivery.
        </p>
      ),
    },
    {
      question: "How should a drone business collect video feedback from clients?",
      answerText:
        "Use a review tool that pins comments to the exact moment in the video instead of collecting notes by email. ShootPortal's video review works like a Dropbox Replay or Frame.io replacement for client feedback: time-stamped comments, threaded replies, resolve and reopen, numbered versions, and approve or request changes, on the same project as the invoice and delivery, with no per-user add-on.",
      answer: (
        <p>
          Use a review tool that pins comments to the exact moment in the video instead of collecting notes by email.
          ShootPortal&apos;s video review works like a Dropbox Replay or Frame.io replacement for client feedback:
          time-stamped comments, threaded replies, resolve and reopen, numbered versions, and approve or request
          changes, on the same project as the invoice and delivery, with no per-user add-on.
        </p>
      ),
    },
  ],
  related: ["best-drone-business-management-software", "drone-photography-pricing-guide", "how-to-send-large-video-files-to-clients"],
  cta: {
    title: "Fly the job. Let one system run the business around it.",
    body: "Your website, Book a Shoot form, instant estimates with driving-distance travel fees, online booking, video review, payments, and delivery on one project per job, all under your brand. One subscription from day one.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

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
import { ChecklistCard, FunnelDiagram, RoadmapDiagram, ServiceMenu } from "@/components/blog/business-diagrams";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { AllInOnePlatform, AppScreen, ScreenTrio, TwoSidedScreens } from "@/components/blog/app-screen";

export const article: BlogArticle = {
  slug: "how-to-start-real-estate-photography-business",
  title: "How to Start a Real Estate Photography Business: A 9-Step Launch Plan",
  seoTitle: "How to Start a Real Estate Photography Business: 9 Steps",
  description:
    "How to start a real estate photography business in 9 steps: gear, editing, pricing, a website with city pages, booking, and landing your first agents.",
  excerpt:
    "A working photographer's launch plan: the gear that matters, how to shoot and price listings, how to get found with a website and a page for every town you serve, how to set up booking and travel fees, and how to win and keep agents.",
  category: "real-estate-photography",
  authorId: "jackson-bridges",
  publishedAt: "2026-10-15",
  updatedAt: "2026-12-16",
  primaryKeyword: "how to start a real estate photography business",
  secondaryKeywords: [
    "real estate photography business",
    "start real estate photography",
    "real estate photography equipment",
    "real estate photography website",
    "service area pages",
    "local SEO for photographers",
    "online booking for photographers",
    "real estate photography packages",
    "property website for listings",
    "how to get real estate photography clients",
  ],
  readingMinutes: 15,
  cover: {
    variant: "roadmap",
    tint: "rose",
    label: "Launch Plan",
    alt: "Illustration of a business roadmap with connected milestones on a rose background",
  },
  quickAnswer: {
    heading: "How to start a real estate photography business",
    points: [
      <>
        <strong>Learn the look, then buy lean:</strong> a camera that brackets, a rectilinear wide-angle lens and a
        solid tripod cover most listings. Straight verticals and a consistent edit matter more than the camera body.
      </>,
      <>
        <strong>Build a 20 to 30 image portfolio</strong> from homes you can access, then set two or three packages
        plus add-ons (drone, video, twilight, floor plans, listing marketing).
      </>,
      <>
        <strong>Get found before you pitch:</strong> launch a real estate photography website with a page for every
        town you serve, a Google Business Profile and a Book a Shoot button. Agents look you up before they reply.
      </>,
      <>
        <strong>Make booking and payment easy:</strong> a request form with an instant estimate, travel fees by
        driving distance, online payment and branded delivery. Letting agents self-book is optional.
      </>,
      <>
        <strong>Win agents in person, keep them with service:</strong> fast turnaround, simple downloads and listing
        marketing that makes them look good to their sellers.
      </>,
    ],
  },
  intro: (ctx) => (
    <>
      <p>
        If you want to know <strong>how to start a real estate photography business</strong>, the camera is the easy
        part. The hard part is everything around it: getting found by agents, quoting the same way every time,
        scheduling shoots without crossing town twice, getting paid before the files go out, and delivering fast
        enough that the agent books you again next week.
      </p>
      <p>
        I&apos;m Jackson, a real estate and drone photographer on the Gulf Coast, and I built ShootPortal because I
        ran my own listings through texts, a calendar and Google Drive links for too long. This guide is the launch
        plan I&apos;d follow if I were starting over: the gear, the shooting and editing basics, packages and pricing,
        and the business setup most guides skip, including a website with a page for every town you serve, a booking
        flow with travel fees by driving distance, and a delivery experience that makes a new photographer look
        established.
      </p>
      <p>
        ShootPortal (our product) runs that whole business side on one subscription: website, city pages, SEO tools,
        booking, payments, delivery, a photo editor and listing marketing you can sell.
        {ctx.trialDays > 0 ? <> You can set it up during a {ctx.trialDays}-day free trial with no credit card.</> : null}{" "}
        If you also plan to fly, the companion guide on{" "}
        <BlogLink slug="how-to-start-drone-photography-business">starting a drone photography business</BlogLink>{" "}
        covers FAA Part 107 and drone-specific setup.
      </p>
    </>
  ),
  sections: [
    {
      id: "opportunity",
      title: "Is real estate photography a good business to start?",
      tocLabel: "Is it a good business?",
      body: () => (
        <>
          <p>
            For a photographer who likes repeatable work and local clients, yes. Listing photos are usually the first
            thing a buyer sees, often on a phone. In NAR&apos;s{" "}
            <Ext href="https://www.nar.realtor/sites/default/files/2024-11/2024-profile-of-home-buyers-and-sellers-highlights-11-04-2024_2.pdf">
              2024 Profile of Home Buyers and Sellers highlights
            </Ext>
            , photos topped the list of website features buyers found very useful (41 percent), ahead of detailed
            property information (39 percent). Agents know this, and many treat professional photography as a standard
            cost of marketing a listing.
          </p>
          <p>That gives the business a few traits worth planning around:</p>
          <ul>
            <li>
              <strong>Recurring clients.</strong> An active listing agent needs photos for every new listing, so one
              relationship can produce steady work.
            </li>
            <li>
              <strong>Short, repeatable shoots.</strong> Most residential jobs follow the same pattern, which rewards a
              documented process.
            </li>
            <li>
              <strong>Tight turnaround.</strong> Agents want listings live fast, so delivery speed is part of the
              product. Next-day delivery is a common expectation.
            </li>
            <li>
              <strong>Room to grow revenue per listing.</strong> Aerials, video, twilight, <BlogLink slug="how-to-make-floor-plans-real-estate">floor plans</BlogLink>, 3D tours and
              listing marketing (a property website, social posts, a flyer) all sell on top of the photos.
            </li>
            <li>
              <strong>Local search matters.</strong> Agents new to the area, builders and sellers search for
              &quot;real estate photographer near me&quot; or by town name. A site that answers those searches works
              while you shoot.
            </li>
          </ul>
          <p>
            Order data from marketplace HomeJab shows how buying habits shift. Its{" "}
            <Ext href="https://homejab.com/top-real-estate-photography-services-of-2025/">October 2025 review</Ext>{" "}
            reported video walkthroughs at nearly 17% of orders on average in 2025 and aerials at 13 to 16%. That is one
            marketplace&apos;s mix, but it is a good reason to plan add-ons even if you start with stills only.
          </p>
        </>
      ),
    },
    {
      id: "launch-steps",
      title: "How to start a real estate photography business in 9 steps",
      tocLabel: "The 9 steps",
      body: () => (
        <>
          <p>
            Here is the whole launch in order. Each step has its own section below with the details, examples and
            mistakes to avoid.
          </p>
          <Steps
            items={[
              {
                title: "Buy the core kit",
                body: <>Camera with bracketing, rectilinear wide-angle lens, tripod, and one flash if you plan to use it.</>,
              },
              {
                title: "Learn the look agents pay for",
                body: <>Straight verticals, bright natural interiors, clean windows, and the same edit on every listing.</>,
              },
              {
                title: "Shoot a portfolio of 20 to 30 images",
                body: <>Your home, friends&apos; homes, a rental between tenants, or a free shoot for a newer agent.</>,
              },
              {
                title: "Set two or three packages plus add-ons",
                body: <>Price from your costs and local market, with a travel rule for jobs outside your core area.</>,
              },
              {
                title: "Handle the business basics",
                body: <>Business structure, bank account, liability insurance and simple written terms. Ask an accountant about your state.</>,
              },
              {
                title: "Launch your website and city pages",
                body: <>Portfolio, services, FAQ, a page for every town you serve, and a Book a Shoot button on every page.</>,
              },
              {
                title: "Set up booking, payments and delivery",
                body: <>A request form with an instant estimate, online payment to your own account, and branded downloads.</>,
              },
              {
                title: "Find your first agents",
                body: <>Google Business Profile, brokerage visits, personal outreach to active listing agents, and referrals.</>,
              },
              {
                title: "Deliver fast and sell more per listing",
                body: <>Next-day delivery, MLS-size and full-size files, and listing marketing that makes the agent look good.</>,
              },
            ]}
          />
          <Callout tone="tip" title="Do steps 6 and 7 before step 8">
            <p>
              The most common launch mistake I see is pitching agents before there is anywhere to send them. An agent
              who gets your email will search your name. If they find a real website with listings like theirs and a
              clear way to book, the email works. If they find nothing, it doesn&apos;t.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "equipment",
      title: "What equipment do you need to start real estate photography?",
      tocLabel: "Equipment",
      body: () => (
        <>
          <p>
            Choosing gear? See the <BlogLink slug="best-camera-for-real-estate-photography">best camera for real estate photography</BlogLink> and the <BlogLink slug="best-lens-for-real-estate-photography">best lens for real estate photography</BlogLink>.
          </p>
          <p>
            You don&apos;t need the most expensive kit. You need gear that handles wide interiors, bright windows and a
            long day of setups without slowing you down.
          </p>
          <ComparisonTable
            caption="Real estate photography starter kit: what to buy now and what can wait"
            columns={["Item", "Buy now?", "What to look for"]}
            rows={[
              ["Camera", "Yes", "Shoots RAW, automatic exposure bracketing, good dynamic range. Full-frame is not required."],
              ["Wide-angle lens", "Yes (most important)", "A rectilinear ultra-wide zoom that fits small rooms without heavy distortion."],
              ["Tripod", "Yes", "Sturdy enough for brackets to align; a head that levels quickly."],
              ["Flash and trigger", "Optional at first", "One speedlight with a wireless trigger if you shoot flash or a flash-ambient blend."],
              ["Computer and backup", "Yes", "Fast enough to process a day of shoots; two copies of every delivered job."],
              ["Drone", "When you sell it", "Requires an FAA Part 107 certificate for paid work in the US."],
              ["Video gimbal or 3D camera", "When you sell it", "Add when agents ask and you can price it profitably."],
            ]}
            note="Buying ahead of demand ties up cash that does more good in marketing during your first months."
          />
          <p>
            For aerials, the drone is the easy purchase. The certificate, registration and <BlogLink slug="remote-id-drone-requirements">Remote ID rules</BlogLink> take longer,
            and our{" "}
            <BlogLink slug="how-to-start-drone-photography-business">drone business guide</BlogLink> walks through them
            with links to the FAA&apos;s own pages.
          </p>
        </>
      ),
    },
    {
      id: "techniques-editing",
      title: "How to shoot and edit listing photos agents will pay for",
      tocLabel: "Shooting and editing",
      body: () => (
        <>
          <p>
            New to shooting interiors? Start with <BlogLink slug="how-to-photograph-real-estate">how to photograph real estate</BlogLink>.
          </p>
          <p>
            Work from a <SiteLink href="/resources/real-estate-photography-shot-list">real estate photography shot list</SiteLink> so no room gets missed.
          </p>
          <h3>Core shooting techniques</h3>
          <ul>
            <li>
              <strong>Straight verticals.</strong> Keep the camera level and walls vertical. Converging lines are the
              most common sign of amateur listing photos.
            </li>
            <li>
              <strong>Camera height.</strong> Roughly chest height or a little lower shows furniture and floor space
              naturally. High angles make rooms feel cramped.
            </li>
            <li>
              <strong>Composition.</strong> Shoot into corners for depth, show flow between rooms, and avoid flat
              walls. Ask the agent to have clutter cleared before you arrive.
            </li>
            <li>
              <strong>Window views.</strong> Agents and sellers notice whether the view is visible or blown out. Your
              lighting approach decides this.
            </li>
          </ul>
          <h3>Bracketing and HDR vs. flash</h3>
          <p>
            Bracketing captures several exposures and blends them (<BlogLink slug="hdr-real-estate-photography">HDR</BlogLink> or exposure fusion). It is fast on site and easy
            to learn, though colors can drift and need careful editing. Flash adds light to the room so window and
            interior read more evenly, which usually gives cleaner color but takes more time and skill. Many
            photographers use a hybrid: brackets for the base, plus a <BlogLink slug="flambient-photography">flash frame for color</BlogLink>.
          </p>
          <h3>Twilight</h3>
          <p>
            <BlogLink slug="twilight-real-estate-photography">Twilight exteriors</BlogLink>, shot just after sunset with interior lights on, are a popular premium add-on. Real
            twilight means scheduling around sunset; <BlogLink slug="day-to-dusk-photoshop">virtual twilight edits a daytime photo</BlogLink>. Offer whichever you can
            deliver consistently.
          </p>
          <h3>Edit in-house or outsource?</h3>
          <ComparisonTable
            caption="In-house editing versus outsourced editing for real estate photography"
            columns={["Factor", "Edit in-house", "Outsource editing"]}
            rows={[
              ["Control over style", "Full control", "Depends on clear instructions and review"],
              ["Your time", "Evenings go to editing", "Frees time for shooting and sales"],
              ["Cost", "Your time plus software", "A per-image or per-set fee"],
              ["Turnaround", "Depends on your schedule", "Depends on the editor's queue and time zone"],
              ["Best for", "Starting out; learning your style", "Higher volume with a defined style"],
            ]}
            note="Most photographers edit in-house while they develop a style, then outsource once volume grows and they can write clear instructions."
          />
          <ProductCallout title="Edit and merge brackets where the listing already lives">
            <p>
              ShootPortal&apos;s built-in photo editor opens 38 RAW formats (CR2, CR3, NEF, ARW, RAF, DNG and
              more) by editing the full-size image the camera stores in the file, and keeps the RAW original. It merges
              2 to 9 bracketed shots into HDR with auto-align and deghosting, copies adjustments across a batch, and
              saves straight back to the project, so the agent&apos;s gallery updates without an export and re-upload.
              For deep RAW development, keep your desktop editor; for the finishing pass, you may not need to leave the
              job.
            </p>
          </ProductCallout>
          <FreeResourceCallout resource="real-estate-photography-shot-list" />
        </>
      ),
    },
    {
      id: "portfolio-packages",
      title: "How to build a portfolio and price your first packages",
      tocLabel: "Portfolio and pricing",
      body: () => (
        <>
          <h3>Build your first portfolio</h3>
          <p>
            Before your first paying job, photograph homes you can access: your own, friends&apos; and family&apos;s, a
            rental between tenants, or a listing for a newer agent who agrees to let you shoot it. Aim for 20 to 30
            strong images with bright interiors, straight lines, inviting exteriors and one consistent edit. Shoot homes
            like the ones your target agents list. Ten great images beat forty average ones.
          </p>
          <p>
            See <BlogLink slug="real-estate-photography-portfolio">real estate photography portfolio</BlogLink> for what to include.
          </p>
          <h3>Package your services</h3>
          <p>
            Agents book faster when choices are simple. Most real estate photographers offer <BlogLink slug="photography-packages">two or three core packages</BlogLink>
            by photo count or home size, with add-ons for the extras. Here is one way to structure it:
          </p>
          <Figure caption="Example package menu. Illustrative numbers, not market rates. Set your own prices from your costs and local market.">
            <ServiceMenu
              packages={[
                {
                  name: "Essentials",
                  price: "$150",
                  blurb: "Smaller homes and condos",
                  includes: ["Up to 20 edited photos", "Interiors and exteriors", "MLS and full-size files", "Next-day delivery"],
                },
                {
                  name: "Signature",
                  price: "$250",
                  blurb: "Most single-family listings",
                  includes: ["Up to 35 edited photos", "Flash-assisted interiors", "Two aerial photos", "Next-day delivery"],
                  highlight: true,
                },
                {
                  name: "Premier",
                  price: "$400",
                  blurb: "Larger and luxury homes",
                  includes: ["Up to 50 edited photos", "Aerial photos and short clip", "One twilight image", "Property website included"],
                },
              ]}
              addons={[
                { name: "Aerial photo set", price: "$100" },
                { name: "Real twilight shoot", price: "$150" },
                { name: "Listing video", price: "$250" },
                { name: "Floor plan", price: "$75" },
                { name: "Property website", price: "$49" },
                { name: "Social Media Kit", price: "$29" },
                { name: "Travel beyond 25 miles", price: "By driving distance" },
              ]}
            />
          </Figure>
          <p>
            For market context, Thumbtack&apos;s{" "}
            <Ext href="https://www.thumbtack.com/p/real-estate-photography-prices">real estate photography pricing page</Ext>{" "}
            put the average single-property total at about $286 (2025 edition), but local markets vary widely. Our{" "}
            <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink>{" "}
            compares published sources, shows how to tier by square footage, and covers travel fees and add-on pricing
            in depth.
          </p>
          <FreeResourceCallout tool="real-estate-pricing" />
          <h3>Handle the business basics</h3>
          <p>
            Before the first paid job, decide on a <BlogLink slug="llc-for-photographers">business structure</BlogLink>, pick a name (see <BlogLink slug="photography-business-name-ideas">photography business name ideas</BlogLink>), open a separate bank account, get <BlogLink slug="photography-business-insurance">liability insurance</BlogLink> (many brokerages and sellers expect it), and write simple terms: what&apos;s included, revision
            limits, rescheduling, cancellation, payment timing and image usage. Rules and taxes vary by state, so treat
            this as a list of questions for an accountant, not legal advice.
          </p>
        </>
      ),
    },
    {
      id: "website-city-pages",
      title: "Set up your real estate photography website and city pages",
      tocLabel: "Website and city pages",
      body: () => (
        <>
          <p>
            This is the step that decides whether the rest of your marketing works. Agents, builders and sellers will
            look you up before they reply to an email or call you back. Your website is where that look turns into a
            request, and pages for each town you serve are how you show up when someone searches &quot;real estate
            photographer&quot; plus the name of their town.
          </p>
          <Figure caption="Conceptual diagram: how a new real estate photography business turns a search into a repeat client.">
            <FunnelDiagram
              stages={[
                { label: "Get found", detail: "Website, a page for every town you serve, Google Business Profile" },
                { label: "Get booked", detail: "Book a Shoot form, instant estimate, travel fee by driving distance" },
                { label: "Run the job", detail: "Calendar with drive time, editing, delivery" },
                { label: "Get paid", detail: "Online payment, downloads unlock after payment" },
                { label: "Sell more", detail: "Property website and Social Media Kit on every listing" },
              ]}
            />
          </Figure>
          <h3>What your real estate photography website needs</h3>
          <ul>
            <li>
              <strong>A portfolio of listings like theirs,</strong> organized by property, with your best image first.
            </li>
            <li>
              <strong>Services with &quot;starting at&quot; prices</strong> so agents can qualify themselves.
            </li>
            <li>
              <strong>An FAQ</strong> that answers turnaround, travel area, rescheduling and payment.
            </li>
            <li>
              <strong>A Book a Shoot button on every page,</strong> not just a contact form.
            </li>
            <li>
              <strong>Your own domain</strong> and fast pages on a phone, where most agents will see it.
            </li>
          </ul>
          <p>
            In ShootPortal, setup builds this site from your services and branding in one of six designs (Modern,
            Luxury, Cinematic, Studio, Architectural or Minimal), and it is live at your ShootPortal address right away.
            Pages include Home, Portfolio, Services, Contact and Book a Shoot, plus About, FAQ and Service Areas pages
            you can switch on. Connect your
            own domain when you&apos;re ready, and if you are moving from an old site you can add up to 30 redirects so
            old links still land. The{" "}
            <SiteLink href="/real-estate-photography-website">real estate photography website</SiteLink> page shows all
            six designs.
          </p>
          <h3>Add a page for every town you serve</h3>
          <p>
            One homepage can&apos;t speak to every town you work in. A service area page for each town gives search
            engines and agents a page that is actually about that place: your services there, local work, reviews, an
            FAQ and a way to book. Writing those by hand takes days, which is why most new photographers skip it.
          </p>
          <Figure caption="Real ShootPortal screens: adding service areas by ZIP code and radius (left), and the published city page for Orange Beach, Alabama, with its own headline, local copy and Book a Shoot button (right).">
            <TwoSidedScreens business="service-areas-search" client="site-city" />
          </Figure>
          <p>
            In ShootPortal you pick towns by ZIP code and a radius of 10 to 100 miles, or add them by name, from U.S.
            Census data, up to 1,000 cities. Each page&apos;s copy comes from a written template library (no AI) and
            mentions only the services you actually sell, plus local portfolio work, your testimonials, your FAQ and Book
            a Shoot.
            The Service Areas page shows a map of your region with interstates and highway numbers labeled, so an agent
            can see at a glance that you cover their side of the county.
          </p>
          <h3>Let delivered work fill your portfolio</h3>
          <p>
            A new business should add fresh work every week. ShootPortal suggests delivered projects for the
            portfolio; pick the photos and publish them to your portfolio and the matching city page.
            Property addresses and client names are never shown.
          </p>
          <h3>Technical SEO and the SEO dashboard</h3>
          <p>
            No website can promise rankings, but you can remove the technical reasons a site gets ignored. ShootPortal
            sites include a sitemap, social share images, and structured data describing your business, services and
            FAQs. When a page changes, Bing and other IndexNow engines are notified in a batch about every 10 minutes, and
            once Search Console is connected, your sitemap is resubmitted to Google.
          </p>
          <Figure caption="Real ShootPortal screen: the SEO & Visibility overview with a setup checklist, recommended actions and website health.">
            <AppScreen view="seo-overview" />
          </Figure>
          <p>
            Once you connect Google Search Console, the SEO &amp; Visibility dashboard lists each published page with its
            index status, lets you resubmit your sitemap, and shows clicks, impressions, positions and the searches that
            find you. It also includes a Google Business Profile setup guide and a review link with a QR code to hand
            agents after a great delivery, and once your verified profile is connected you can edit it, reply to reviews
            and publish posts from the same place. For the full local playbook, read our guide to{" "}
            <BlogLink slug="local-seo-for-real-estate-photographers">local SEO for real estate photographers</BlogLink>{" "}
            or see how{" "}
            <SiteLink href="/local-seo-for-photographers">local SEO for photographers</SiteLink> works in ShootPortal.
            Comparing builders? Our roundup of the{" "}
            <BlogLink slug="best-website-builder-for-real-estate-photographers">
              best website builders for real estate photographers
            </BlogLink>{" "}
            goes through the options.
          </p>
        </>
      ),
    },
    {
      id: "booking-payments",
      title: "Set up booking, travel fees and payments before your first job",
      tocLabel: "Booking and payments",
      body: (ctx) => (
        <>
          <p>
            Every listing goes through the same sequence: request, price, schedule, shoot, edit, payment, delivery.
            Set that sequence up once, before you&apos;re busy, and every new agent gets the same professional
            experience.
          </p>
          <h3>1. A request form with an instant estimate</h3>
          <p>
            Collect everything with the request: address, home size, occupied or vacant, access, package and preferred
            dates. In ShootPortal, Book a Shoot opens your branded request form with address lookup, your service
            catalog, a preferred date and a notes box for details like size and access. When the agent submits, they see a preliminary estimate from your prices, and the client record and
            project are created for you. Clients never create an account or a password.
          </p>
          <h3>2. Travel fees by driving distance</h3>
          <p>
            Set a travel rule now so you never waive a fee because you didn&apos;t want to look it up. ShootPortal
            prices travel from the real driving distance between your business address and the property, not a ZIP code: per mile after a number of free
            miles, or by distance tiers (for example, free up to 25 miles, then a flat fee per band). You can set a
            maximum, and addresses outside your service area can require a custom quote instead.
          </p>
          <h3>3. Scheduling: self-booking is optional</h3>
          <p>
            Many photographers want to control their own schedule, and that is a perfectly good way to run the
            business. ShootPortal lets you choose. With Instant Booking set to optional or required, the agent picks an
            open time that already accounts for your working hours, service lengths, buffers, existing shoots, Google
            or Outlook busy times and estimated drive time between shoots. The time is held for 10 minutes while they
            finish. Prefer control? Turn it off and offer up to three checked times, or propose one time the agent
            accepts or asks to change.
          </p>
          <Figure caption="Real ShootPortal screens: the scheduled listing on your side, and Instant Booking on the agent's phone, showing open times that already allow for drive time.">
            <TwoSidedScreens business="project-scheduled" client="phone-booking-times" />
          </Figure>
          <p>
            Confirmed shoots go on a calendar with drive time between shoots, and are sent to Google Calendar or
            Outlook. See how it fits together on the{" "}
            <SiteLink href="/photography-booking-software">photography booking software</SiteLink> page, or compare tools
            in our roundup of{" "}
            <BlogLink slug="best-real-estate-photography-booking-software">real estate photography booking software</BlogLink>.
          </p>
          <h3>4. Payments to your own account</h3>
          <p>
            Decide your payment policy before your first job: pay at booking, <BlogLink slug="collect-deposits-online-photographers">deposit then balance</BlogLink>, or pay before
            download. Online payment removes most of the chasing, especially when downloads unlock automatically once
            the agent pays. In ShootPortal, agents pay by card, wallet or optional ACH through Stripe, straight to your
            own account, and ShootPortal takes 0% of what they pay. Our guide on{" "}
            <BlogLink slug="get-paid-before-delivering-real-estate-photos">getting paid before delivering</BlogLink>{" "}
            covers the options and how to word them.
          </p>
          <InlineCta
            trialDays={ctx.trialDays}
            title="Launch your website, city pages and booking this week"
            body="Pick a design, add the towns you serve, load your packages and travel rule, and connect Stripe. Your first agent sees a real business, not a new one."
          />
        </>
      ),
    },
    {
      id: "finding-agents",
      title: "How do you get your first real estate agent clients?",
      tocLabel: "Finding agents",
      body: () => (
        <>
          <p>
            Your first clients will most likely come from direct contact with active listing agents. With a website and
            city pages live, every one of these channels has somewhere to send people:
          </p>
          <ul>
            <li>
              <strong>Google Business Profile.</strong> Set it up as a service-area business, link it to your website,
              and ask every happy client for a review from day one.
            </li>
            <li>
              <strong>Personal outreach.</strong> Find agents with active listings that have weak photos and write a
              short, specific note. No mass emails.
            </li>
            <li>
              <strong>Brokerage visits.</strong> Ask to present for five minutes at a sales meeting, with printed
              before-and-after examples from local homes.
            </li>
            <li>
              <strong>Newer agents.</strong> They are building their brand, have fewer vendor relationships and often
              grow with you.
            </li>
            <li>
              <strong>Referrals.</strong> One happy agent tells their team. Make it easy with fast delivery and a
              listing website they can share.
            </li>
          </ul>
          <h3>A short outreach template</h3>
          <Callout tone="note" title="Example first email to a listing agent">
            <p>
              Hi Dana, I saw your new listing on Pine Street. I&apos;m a real estate photographer in Fairhope and I
              shoot homes like it every week, with next-day delivery and MLS-ready files. Here are three recent
              listings near you: [link to your city page]. If you have one coming up, you can see packages and book on
              my site. Happy to shoot your next one at my standard rate with a free property website for the listing.
            </p>
          </Callout>
          <p>
            Notice the link goes to the city page for the agent&apos;s town, which shows local work and a Book a Shoot
            button. We cover outreach, brokerage presentations and follow-up in depth in{" "}
            <BlogLink slug="how-to-get-real-estate-photography-clients">how to get real estate photography clients</BlogLink>.
          </p>
          <Callout tone="tip" title="Send a prep checklist before every shoot">
            <p>
              A short checklist for the agent or seller (lights on, counters cleared, cars out of the driveway, pets
              secured) improves your photos and shows you&apos;re organized before you arrive.
            </p>
          <p>
            Copy ours: <BlogLink slug="how-to-prepare-home-for-real-estate-photos">how to prepare a home for real estate photos</BlogLink>.
          </p>
          </Callout>
        </>
      ),
    },
    {
      id: "delivery-marketing",
      title: "Deliver fast, then sell listing marketing on every job",
      tocLabel: "Delivery and listing marketing",
      body: () => (
        <>
          <p>
            Agents need MLS-size files for the listing and full-size files for print, delivered quickly through a link
            that works on a phone. A shared folder works at the start, but a branded delivery page keeps every listing
            organized and looks like a business. In ShootPortal, agents download full-size, MLS-size (2048px) or a ZIP
            of everything from your branded portal, and downloads can unlock after payment. Our guide on{" "}
            <BlogLink slug="how-to-deliver-real-estate-photos">how to deliver real estate photos</BlogLink> compares the
            methods.
          </p>
          <h3>Sell the marketing that uses your photos</h3>
          <p>
            After delivery, the agent still has to market the listing. Most new photographers stop at the photos. Selling
            the marketing that uses them adds revenue per listing for almost no extra time when the software builds it
            for you.
          </p>
          <Figure caption="Real ShootPortal screens: the Social Media Kit, a print flyer with a QR code, and a property website, all built from the listing photos you delivered.">
            <ScreenTrio views={["social-kit", "listing-flyer", "property-website"]} />
          </Figure>
          <ul>
            <li>
              <strong>Property website:</strong> every delivered listing can become a single-property site in one of
              six designs (Modern, Luxury, Coastal, Architectural, Showcase or Editorial), with status labels from
              Coming Soon to Sold and an unbranded switch for MLS use.
            </li>
            <li>
              <strong>Social Media Kit:</strong> 5 posts, 3 Stories, a carousel of up to 10 slides and a <BlogLink slug="photographer-marketing-flyer-templates">print flyer</BlogLink>
              with a QR code, downloaded as a ZIP.
            </li>
          </ul>
          <ProductCallout title="Include them free or sell them as add-ons">
            <p>
              Include each product, sell it as a paid add-on or don&apos;t offer it. The defaults are $49 for the
              property website and $29 for the Social Media Kit, and you can set a bundle price or change prices per
              project. Once you show the kit to clients, the agent sees the offer in their project and pays by card or
              adds it to the invoice, and the money goes to you. Learn more on the{" "}
              <SiteLink href="/property-websites">property websites</SiteLink> page, or read{" "}
              <BlogLink slug="how-to-sell-property-websites-to-agents">how to sell property websites to agents</BlogLink>.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "scaling",
      title: "How to grow: second shooters, editors and systems",
      tocLabel: "Growing the business",
      body: () => (
        <>
          <p>
            At some point you hit the ceiling of what one person can shoot and edit. The usual path past it looks like
            this:
          </p>
          <Figure caption="Illustrative roadmap for growing a real estate photography business. Phases and timing vary; not a forecast of results.">
            <RoadmapDiagram
              phases={[
                {
                  title: "Launch",
                  when: "Starting out",
                  items: ["Core kit and editing workflow", "Portfolio of 20 to 30 images", "Website and city pages live", "First agent clients"],
                },
                {
                  title: "Establish",
                  when: "Steady bookings",
                  items: ["Consistent next-day delivery", "Reviews on Google", "Listing marketing on every job", "Add drone or video"],
                },
                {
                  title: "Delegate",
                  when: "Booked solid",
                  items: ["Outsource editing", "Document your shooting style", "Automate client emails", "Raise prices"],
                },
                {
                  title: "Scale",
                  when: "Team",
                  items: ["Second shooter for overflow", "Team scheduling", "Pay plans per shoot or hour", "Review margins per package"],
                },
              ]}
            />
          </Figure>
          <h3>Adding a second shooter or editor</h3>
          <p>
            A <BlogLink slug="hire-train-real-estate-photographers">second photographer</BlogLink> only works if your style is written down: a shot list per package, settings,
            composition rules and an editing guide. Give each person access only to what they need. In ShootPortal,
            staff accounts are not limited, with more than two dozen permissions and presets, assignments per project,
            per-photographer availability so booking gives each open time to the best-placed photographer, and team pay
            plans by the hour,
            shoot, service, percent, drive time or mileage.
          </p>
          <h3>Automate the routine hand-offs</h3>
          <p>
            Confirmations, payment requests, receipts and delivery emails follow the same rules on every listing, so
            they are good candidates for automation. Our guide to{" "}
            <BlogLink slug="real-estate-photography-automation">real estate photography automation</BlogLink> covers
            what to automate and what to keep personal.
          </p>
        </>
      ),
    },
    {
      id: "mistakes",
      title: "Mistakes new real estate photographers make",
      tocLabel: "Mistakes to avoid",
      body: () => (
        <>
          <ul>
            <li>
              <strong>Pitching before there is a website.</strong> Agents search you first. Launch the site and city
              pages, then reach out.
            </li>
            <li>
              <strong>Pricing below cost to win the first agents.</strong> It is hard to <SiteLink href="/resources/photography-price-increase-letter">raise prices</SiteLink> on a client base
              anchored to launch rates. Use a launch offer (a free property website, say) instead of a lower rate.
            </li>
            <li>
              <strong>No travel rule.</strong> A 50-mile drive on a $150 package is a loss. Charge by driving distance
              beyond a free zone.
            </li>
            <li>
              <strong>Delivering before getting paid</strong> with no policy in writing. Decide once, apply to everyone.
            </li>
            <li>
              <strong>Buying gear ahead of demand.</strong> A drone or 3D camera before anyone asks for it is cash that
              could have gone to marketing.
            </li>
            <li>
              <strong>Running jobs from texts.</strong> It holds at two listings a week and breaks at ten. Start on one
              system now.
            </li>
          </ul>
          <ChecklistCard
            groups={[
              {
                title: "Before you pitch",
                items: ["Portfolio of 20 to 30 images", "Packages and add-ons priced", "Website live with Book a Shoot", "City pages for your core towns"],
              },
              {
                title: "Before your first job",
                items: ["Travel rule by driving distance", "Payment policy and Stripe connected", "Delivery page tested on a phone", "Prep checklist for agents"],
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "software",
      title: "What software do you need to run a real estate photography business?",
      tocLabel: "Software",
      body: (ctx) => (
        <>
          <p>
            Most new photographers start with a website builder, a calendar, a cloud folder and a payment app. Each
            works alone. The trouble is that one listing ends up in all of them, and the only thing connecting them is
            your memory. Our comparison of{" "}
            <BlogLink slug="best-real-estate-photography-software">real estate photography software</BlogLink> covers
            the main platforms and how they charge.
          </p>
          <p>
            ShootPortal was built around the workflow in this guide. Every listing is one project, and the request,
            estimate, shoot time, project-tagged messages, edits, files, payment and listing marketing all live on it. Your website and
            city pages feed that same project list, so a search turns into a booked job without retyping anything.
          </p>
          <AllInOnePlatform intro="Everything a new real estate photography business runs on, from the website and city pages that get you found to the listing marketing that brings agents back, on one subscription." />
          <h3>Common questions before switching</h3>
          <ul>
            <li>
              <strong>&quot;Isn&apos;t it cheaper to stack free tools?&quot;</strong> A website builder, a scheduling app,
              a delivery service and a video review tool each charge monthly. ShootPortal is one plan with every
              feature
              {ctx.studioMonthly ? (
                <>
                  , {ctx.studioMonthly}/month
                  {ctx.studioAnnual ? <> or {ctx.studioAnnual}/month billed annually</> : null}
                </>
              ) : null}
              , with no per-listing fees and 0% of client payments (Stripe&apos;s standard processing fees apply).
            </li>
            <li>
              <strong>&quot;Will agents have to learn something?&quot;</strong> No. Clients never create an account or a
              password. The link in each project email opens their project, already signed in, where they approve, pay
              and download.
            </li>
            <li>
              <strong>&quot;How long does setup take?&quot;</strong> Guided setup covers your logo and colors, a starter
              service menu and Stripe, and builds your website from those answers. You can skip any step and come back.
            </li>
          </ul>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Launch with the systems most photographers add in year two"
            body={
              <>
                Publish your website, add the towns you serve, set your travel rule and booking mode, then run a
                portfolio shoot through it as a real listing, from request to download to a ready-made property website.
              </>
            }
            secondaryHref="/pricing"
            secondaryLabel="See pricing"
          />
          <p>
            See the full request-to-delivery flow on our <SiteLink href="/how-it-works">How it works page</SiteLink>.
          </p>
          <KeyTakeaways
            items={[
              "A bracketing camera, a rectilinear wide-angle lens and a solid tripod cover most listings.",
              "Straight verticals and one consistent edit are what agents pay for.",
              "Offer two or three clear packages plus add-ons, priced from your costs and local market.",
              "Launch a website with a page for every town you serve before you pitch agents.",
              "Set travel fees by driving distance and decide whether agents can self-book; both are your call.",
              "Deliver fast, get paid online, and sell a property website and Social Media Kit on every listing.",
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How do I start a real estate photography business with no experience?",
      answerText:
        "Learn the core techniques first: straight verticals, bracketing or flash, and composition. Practice on homes you can access until you have 20 to 30 strong images. Set two or three simple packages, launch a website with your portfolio and a page for each town you serve, then contact active listing agents directly with examples near their listings.",
      answer: (
        <p>
          Learn the core techniques first: straight verticals, bracketing or flash, and composition. Practice on homes
          you can access until you have 20 to 30 strong images. Set two or three simple packages, launch a website with
          your portfolio and a page for each town you serve, then contact active listing agents directly with examples
          near their listings.
        </p>
      ),
    },
    {
      question: "What equipment do I need for real estate photography?",
      answerText:
        "A camera that shoots RAW with automatic exposure bracketing, a rectilinear wide-angle lens, a sturdy tripod, and optionally a speedlight with a wireless trigger. Add a computer that can process a day of shoots and a backup system. A drone, video gear or 3D camera can wait until you sell those services.",
      answer: (
        <p>
          A camera that shoots RAW with automatic exposure bracketing, a rectilinear wide-angle lens, a sturdy tripod,
          and optionally a speedlight with a wireless trigger. Add a computer that can process a day of shoots and a
          backup system. A drone, video gear or 3D camera can wait until you sell those services.
        </p>
      ),
    },
    {
      question: "Do I need a website to start a real estate photography business?",
      answerText:
        "Yes. Agents look you up before they reply, so you need a site with your portfolio, services, FAQ and an easy way to book. Pages for each town you serve help you show up in local searches. ShootPortal builds a business website in one of six designs with service area pages and a Book a Shoot button, on your own domain, in the same plan as booking, payments and delivery.",
      answer: (
        <p>
          Yes. Agents look you up before they reply, so you need a site with your portfolio, services, FAQ and an easy
          way to book. Pages for each town you serve help you show up in local searches. ShootPortal builds a business
          website in one of six designs with service area pages and a Book a Shoot button, on your own domain, in the
          same plan as booking, payments and delivery.
        </p>
      ),
    },
    {
      question: "Should I let real estate agents book shoots online?",
      answerText:
        "It is optional. Some photographers prefer to control their schedule and confirm every time by hand. Others let agents pick an open time to save back-and-forth. In ShootPortal, Instant Booking can be off, optional or required, and open times already account for your hours, buffers, existing shoots, calendar busy times and drive time between shoots. You can also offer up to three times or propose one.",
      answer: (
        <p>
          It is optional. Some photographers prefer to control their schedule and confirm every time by hand. Others let
          agents pick an open time to save back-and-forth. In ShootPortal, Instant Booking can be off, optional or
          required, and open times already account for your hours, buffers, existing shoots, calendar busy times and
          drive time between shoots. You can also offer up to three times or propose one.
        </p>
      ),
    },
    {
      question: "Should I charge real estate agents a travel fee?",
      answerText:
        "Yes, beyond a core area. Charge by driving distance, either per mile after a set number of free miles or by distance tiers, and set a maximum or require a custom quote for far-away jobs. ShootPortal calculates the fee from the real driving distance and shows it on the agent's instant estimate.",
      answer: (
        <p>
          Yes, beyond a core area. Charge by driving distance, either per mile after a set number of free miles or by
          distance tiers, and set a maximum or require a custom quote for far-away jobs. ShootPortal calculates the fee
          from the real driving distance and shows it on the agent&apos;s instant estimate.
        </p>
      ),
    },
    {
      question: "Do I need a drone license to offer aerial real estate photos?",
      answerText:
        "In the US, flying a drone for business requires an FAA Part 107 Remote Pilot Certificate, and drones flown under Part 107 must be registered with the FAA. See our guide to starting a drone photography business and the FAA's own pages for the current process.",
      answer: (
        <p>
          In the US, flying a drone for business requires an FAA Part 107 Remote Pilot Certificate, and drones flown
          under Part 107 must be registered with the FAA. See our guide to{" "}
          <BlogLink slug="how-to-start-drone-photography-business">starting a drone photography business</BlogLink> and
          the FAA&apos;s own pages for the current process.
        </p>
      ),
    },
    {
      question: "Can real estate photographers sell property websites and social media posts to agents?",
      answerText:
        "Yes. In ShootPortal, each delivered listing can become a property website in one of six designs and a Social Media Kit with 5 posts, 3 Stories, a carousel of up to 10 slides and a print flyer with a QR code. Include them free or sell them (defaults $49 and $29); the agent pays by card or adds them to the invoice, and the money goes to you.",
      answer: (
        <p>
          Yes. In ShootPortal, each delivered listing can become a property website in one of six designs and a Social
          Media Kit with 5 posts, 3 Stories, a carousel of up to 10 slides and a print flyer with a QR code. Include them
          free or sell them (defaults $49 and $29); the agent pays by card or adds them to the invoice, and the money
          goes to you.
        </p>
      ),
    },
  ],
  related: ["how-to-get-real-estate-photography-clients", "real-estate-photography-pricing-guide", "local-seo-for-real-estate-photographers"],
  cta: {
    title: "Launch your real estate photography business on one system",
    body: "A website with a page for every town you serve, a Book a Shoot form with instant estimates and driving-distance travel fees, optional self-booking, online payments, branded delivery and listing marketing you can sell.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

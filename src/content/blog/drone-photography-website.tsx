import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  KeyTakeaways,
  No,
  PickGrid,
  SiteLink,
  Steps,
  Yes,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

const SQUARESPACE = "https://www.squarespace.com/pricing";
const ACUITY = "https://acuityscheduling.com/pricing";
const WIX = "https://www.wix.com/plans";
const WIX_BLOG = "https://www.wix.com/blog/how-much-is-a-wix-website";
const SHOWIT = "https://showit.com/pricing/";
const SMUGMUG = "https://www.smugmug.com/plans";
const PIXIESET = "https://pixieset.com/pricing/";
const FAA_PILOT = "https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot";
const GOOGLE_IMAGES = "https://developers.google.com/search/docs/appearance/google-images";

export const article: BlogArticle = {
  slug: "drone-photography-website",
  title: "Drone photography website: the best platforms for drone pilots (portfolio + booking)",
  seoTitle: "Drone photography website: 6 platforms compared (2027)",
  description:
    "Squarespace starts at $19 a month billed yearly, but booking is extra. Compare 6 drone photography website platforms on price, video, booking and town pages.",
  excerpt:
    "A drone photography website has to show aerial video well, tell clients where you fly, and let them request a job with a price. We compare ShootPortal, Squarespace, Wix, Showit, SmugMug and Pixieset with prices checked on each official page, and say plainly which fits which kind of drone business.",
  category: "getting-clients",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-21",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "drone photography website",
  secondaryKeywords: [
    "best website for drone pilots",
    "drone pilot website builder",
    "drone business website",
    "aerial photography website",
    "drone photography portfolio website",
    "drone website with booking",
    "website builder for drone photographers",
  ],
  readingMinutes: 13,
  disclosure: true,
  cover: {
    variant: "drone",
    tint: "amber",
    label: "6 Platforms Compared",
    alt: "Illustration of a drone above a website layout on an amber background",
  },
  quickAnswer: {
    heading: "What is the best drone photography website platform?",
    points: [
      <>
        <strong>For real estate and local commercial drone work:</strong> ShootPortal (our product). The website,
        town pages, instant estimates with travel, booking, delivery and payment are one system.
      </>,
      <>
        <strong>For a design-first portfolio with a blog:</strong> Squarespace or Showit, adding a scheduler such as
        Acuity for bookings.
      </>,
      <>
        <strong>For the most add-on apps:</strong> Wix, with its booking app on a plan that takes payments.
      </>,
      <>
        <strong>For selling prints or stock-style galleries:</strong> SmugMug or Pixieset.
      </>,
      <>
        <strong>Whatever you pick:</strong> show aerial video fast, list your service area, mention your Part 107
        certificate, and put a booking button on every page.
      </>,
    ],
  },
  intro: (ctx) => (
    <>
      <p>
        The best <strong>drone photography website</strong> shows your aerial photos and video in the first screen,
        says exactly which towns you fly in, and lets a client request a job and see a price without emailing you. For
        real estate and local commercial drone work we recommend ShootPortal (our product), because the website,
        service area pages, quotes, booking and delivery run in one place. For an art-first portfolio with a blog,
        Squarespace and Showit are stronger.
      </p>
      <p>
        I fly real estate and condo jobs on the Gulf Coast of Alabama. The single thing that set my site apart was a
        free instant quote: an agent could pick services, enter the address and see a price before calling anyone. That
        is why ShootPortal exists. Below we compare six platforms on price, video, booking and local pages, with each
        competitor&apos;s price taken from its official page on December 16, 2026
        {ctx.trialDays > 0 ? <>, and you can test ShootPortal with a {ctx.trialDays}-day free trial</> : null}.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-a-drone-website-needs",
      title: "What does a drone photography website need?",
      tocLabel: "What it needs",
      body: () => (
        <>
          <p>
            Drone clients come in two kinds: people who found you on Google and want a price, and repeat clients (agents,
            builders, property managers) who want to book quickly. A good site serves both. Use this checklist when you
            compare platforms.
          </p>
          <ComparisonTable
            caption="Checklist: what a drone photography website should do"
            columns={["Need", "Why it matters for drone work", "What to look for"]}
            rows={[
              ["Fast aerial video", "Clients judge aerial work by motion", "Hero video that loads quickly, YouTube or hosted video embeds"],
              ["Portfolio by job type", "Real estate, construction, events and inspections sell differently", "Separate galleries or project pages per type"],
              ["Service area", "Drone jobs are local and travel adds cost", "A clear list or map of towns, ideally a page per town"],
              ["Prices or instant estimate", "Visitors leave if they must email for a number", "Starting prices or a quote form that calculates"],
              ["Booking", "Repeat clients want to pick a time", "Request form or scheduler tied to your calendar"],
              ["Credentials", "Commercial clients ask for proof of certification and insurance", "An About or FAQ section listing Part 107 and coverage"],
              ["Own domain", "Looks professional and builds search history", "Custom domain support and redirects from an old site"],
            ]}
          />
          <p>
            On credentials: the FAA requires a Remote Pilot Certificate to fly a drone for commercial purposes, which
            its <Ext href={FAA_PILOT}>Part 107 pilot certification page</Ext> explains. Clients increasingly ask, so say
            on your site that you&apos;re certified and insured. If you&apos;re not certified yet, see{" "}
            <BlogLink slug="how-to-get-part-107-license">how to get a Part 107 license</BlogLink> first.
          </p>
        </>
      ),
    },
    {
      id: "comparison-table",
      title: "Drone photography website platforms compared",
      tocLabel: "Comparison table",
      body: (ctx) => (
        <>
          <p>
            Entry prices are the lowest website plan listed on each official page on December 16, 2026. &quot;Add-on&quot;
            means you need another product or app for that job.
          </p>
          <ComparisonTable
            caption="Six website platforms for drone pilots, compared"
            highlightColumn={1}
            columns={["Platform", "Entry price", "Booking", "Instant price quotes", "Town pages", "Blog", "Delivery and payment"]}
            rows={[
              [
                "ShootPortal",
                ctx.studioMonthly ? `${ctx.studioMonthly}/mo, every feature` : "One plan, every feature",
                <Yes key="b1">Request form; optional instant booking</Yes>,
                <Yes key="q1">Estimate with travel</Yes>,
                <Yes key="t1">Up to 1,000</Yes>,
                <No key="bl1" />,
                <Yes key="d1">Built in</Yes>,
              ],
              ["Squarespace", "$19/mo billed yearly ($25 monthly)", "Add-on (Acuity)", <No key="q2">Not built in</No>, "Build by hand", <Yes key="bl2" />, "Commerce plans; no client galleries"],
              ["Wix", "$17/mo on a yearly plan", "Booking app", <No key="q3">Not built in</No>, "Build by hand", <Yes key="bl3" />, "Payments from Core plan"],
              ["Showit", "$22/mo billed yearly ($27 monthly)", "Add-on", <No key="q4">Not built in</No>, "Build by hand", "From $27/mo yearly plan", "Add-on"],
              ["SmugMug", "$20/mo billed yearly", "Not stated", <No key="q5">Not built in</No>, "Not stated", "Not stated", "Galleries and print sales"],
              ["Pixieset", "Check pricing page", "Separate product", <No key="q6">Not built in</No>, "Not stated", "Not stated", "Client galleries; free plan 3 GB"],
            ]}
            note={
              <>
                Prices checked December 16, 2026 on{" "}
                <Ext href={SQUARESPACE}>Squarespace</Ext>, <Ext href={WIX}>Wix</Ext> (yearly prices as stated on{" "}
                <Ext href={WIX_BLOG}>Wix&apos;s own blog</Ext>), <Ext href={SHOWIT}>Showit</Ext>,{" "}
                <Ext href={SMUGMUG}>SmugMug</Ext> and <Ext href={PIXIESET}>Pixieset</Ext>. Pixieset&apos;s website
                plan prices weren&apos;t shown on its main pricing page when we checked. &quot;Not stated&quot; means we
                couldn&apos;t confirm it on the vendor&apos;s site. &quot;Build by hand&quot; means you can create a page
                per town yourself, one at a time.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "platform-reviews",
      title: "The 6 platforms, reviewed for drone pilots",
      tocLabel: "Platform reviews",
      body: (ctx) => (
        <>
          <p>
            ShootPortal comes first because it&apos;s our product and our pick for real estate and local commercial drone
            businesses. The others are reviewed from their official pages, including where they do the job better.
          </p>

          <h3>1. ShootPortal: website, quotes, booking and delivery in one</h3>
          <p>
            ShootPortal is business software for real estate photographers, drone pilots and videographers, and the
            website is one part of it. Setup builds a site from your services and branding in one of six designs
            (Modern, Luxury, Cinematic, Studio, Architectural and Minimal), with Home, Portfolio, Services, About, FAQ,
            Service Areas, Contact and Book a Shoot pages. The homepage hero can be a photo, an uploaded video or a
            YouTube background video, which suits aerial reels.
          </p>
          <p>
            What makes it fit drone work is what happens after the visit. The Book a Shoot form looks up the address,
            lets the client pick services from your catalog and shows a preliminary estimate with travel fees calculated
            from the actual driving route. The request lands in your CRM as a client and a project. With Instant Booking
            on, the client then picks an open time that already accounts for your working hours, other shoots and drive
            time between them. You can also pick towns by ZIP code and radius and publish a{" "}
            <SiteLink href="/local-seo-for-photographers">service area page</SiteLink> for each one, up to 1,000 U.S.
            towns, each with local work, your testimonials, an FAQ and a booking button.
          </p>
          <p>
            Your portfolio fills from delivered projects: you choose which photos, videos and tours to publish (up to 60
            media items and 10 tours per project), and street addresses and client names are never shown. Connect your
            own domain and add up to 30 redirects from an old site.
          </p>
          <p>
            <strong>Price:</strong>{" "}
            {ctx.studioMonthly ? <>{ctx.studioMonthly}/month for one plan with every feature</> : <>one plan with every feature</>}
            {ctx.trialDays > 0 ? <>, {ctx.trialDays}-day free trial with no card</> : null}.
          </p>
          <p>
            <strong>Where it falls short:</strong> no blog on your site, no online store or print sales, no
            drag-and-drop page builder or custom pages beyond the fixed set, no font picker, and no Meta Pixel or visitor
            analytics (Search Console data is built in). Service area pages are U.S. only. If you mainly sell fine-art
            aerial prints, it&apos;s the wrong tool.
          </p>
          <ProductCallout title="Let clients price a drone job from your website">
            <p>
              Clients enter the address, pick aerial photos, video or both, and see an estimate with travel included
              before they ever call. See the{" "}
              <SiteLink href="/real-estate-photography-website">website builder for photographers and drone pilots</SiteLink>{" "}
              for the six designs and town pages.
            </p>
          </ProductCallout>

          <h3>2. Squarespace: polished templates, scheduling as an add-on</h3>
          <p>
            Squarespace has some of the cleanest templates for full-screen photos and video, and a built-in blog. Its{" "}
            <Ext href={SQUARESPACE}>pricing page</Ext> lists Basic at $19 a month billed yearly ($25 monthly), Core at
            $29 yearly ($39 monthly), Plus at $49 yearly ($65 monthly) and Advanced at $99 yearly ($139 monthly). The
            plan comparison has no scheduling row; booking runs through <BlogLink slug="acuity-vs-calendly-photographers">Acuity Scheduling</BlogLink>, a separate Squarespace
            product whose <Ext href={ACUITY}>pricing page</Ext> lists Starter at $16 a month paid annually ($20 monthly),
            Standard at $27 ($34) and Premium at $55 ($69).
          </p>
          <p>
            <strong>Best for:</strong> pilots who want a design-led portfolio and a blog. <strong>Watch out:</strong>{" "}
            quotes with travel, client delivery and invoicing need other tools, and town pages are built one at a time.
          </p>

          <h3>3. Wix: the most apps and flexibility</h3>
          <p>
            Wix lets you drag elements anywhere and add features from a large app market, including its own booking app.
            According to <Ext href={WIX_BLOG}>Wix&apos;s blog</Ext>, plans on a yearly subscription paid up front cost
            Light $17, Core $29, Business $39 and Business Elite $159 per month, and taking payments starts with Core.
            Check the <Ext href={WIX}>Wix plans page</Ext> for monthly billing and which plan your booking setup needs.
          </p>
          <p>
            <strong>Best for:</strong> pilots who like to customize every page and add apps. <strong>Watch out:</strong>{" "}
            freedom cuts both ways; heavy pages with large video can load slowly on phones, so compress and test.
          </p>

          <h3>4. Showit: design freedom for creative brands</h3>
          <p>
            Showit is popular with wedding and portrait photographers for its free-form design, with blogging through
            WordPress on higher plans. Its <Ext href={SHOWIT}>pricing page</Ext> lists the site-only plan at $22 a month
            billed yearly ($27 monthly), Basic Starter Blog at $27 yearly ($34 monthly) and Advanced Blog at $39 yearly
            ($49 monthly), with a 14-day trial and no credit card.
          </p>
          <p>
            <strong>Best for:</strong> <BlogLink slug="wedding-drone-videography">aerial wedding</BlogLink> and lifestyle work where the brand look matters most.{" "}
            <strong>Watch out:</strong> booking, quotes, delivery and payments all need other tools.
          </p>

          <h3>5. SmugMug: galleries and print sales</h3>
          <p>
            SmugMug is built around photo galleries, with unlimited photo storage on all plans and print sales. Its{" "}
            <Ext href={SMUGMUG}>plans page</Ext> lists Direct at $20 a month, Portfolio at $23.50 and Pro at $37, billed
            annually, with RAW storage as a paid add-on.
          </p>
          <p>
            <strong>Best for:</strong> pilots who sell landscape and aerial prints or license images.{" "}
            <strong>Watch out:</strong> the plans page doesn&apos;t mention client booking, and it&apos;s not built for
            quoting local service jobs.
          </p>

          <h3>6. Pixieset: client galleries first</h3>
          <p>
            Pixieset started as client gallery delivery and added websites and a studio manager as separate products.
            Its <Ext href={PIXIESET}>pricing page</Ext> lists a free Client Gallery plan with 3 GB of storage and a 15%
            commission on store sales. Website and suite prices weren&apos;t shown there when we checked, so look at
            the current page before comparing.
          </p>
          <p>
            <strong>Best for:</strong> pilots who also shoot portraits or events and want galleries and a site from one
            company. <strong>Watch out:</strong> quotes with travel and town pages aren&apos;t its focus.
          </p>
        </>
      ),
    },
    {
      id: "drone-website-mistakes",
      title: "What mistakes do drone pilots make with their websites?",
      tocLabel: "Common mistakes",
      body: () => (
        <>
          <p>
            Most drone websites lose clients for the same few reasons, whatever platform they run on. Fix these before
            you spend money on a new builder.
          </p>
          <h3>A slow, heavy homepage</h3>
          <p>
            A full-length 4K file set to autoplay on the homepage looks great on a studio monitor and stalls on a phone
            in a parking lot, which is where many agents and property managers first open your link. Use a short,
            compressed reel or a YouTube embed with a poster image, and test the page on mobile data, not office Wi-Fi.
          </p>
          <h3>A portfolio of only sunsets and beaches</h3>
          <p>
            Pretty landscape shots show you can fly, but a builder wants to see construction progress, and an agent
            wants to see a <BlogLink slug="real-estate-drone-photography-tips">house with the lot lines readable from the air</BlogLink>. Show the kinds of jobs you want more of,
            grouped by type, with a sentence on what each client used the images for.
          </p>
          <h3>No prices and no service area</h3>
          <p>
            &quot;Contact us for a quote&quot; with no town list makes a visitor do two pieces of work before they know
            if you&apos;re a fit. Show starting prices and the towns you cover. If travel changes the price, say how
            (for example a free radius and then a per-mile or per-tier fee) so nobody is surprised.
          </p>
          <h3>A contact form that goes nowhere</h3>
          <p>
            A generic form that lands in an inbox you check twice a week loses jobs to the pilot who replies first.
            Whatever platform you choose, the form should collect the address, the services wanted and a preferred date,
            and notify you right away. Better still, it should create the client and job in the system you use to run
            the work, so nothing gets copied by hand.
          </p>
          <h3>No proof you&apos;re legal and insured</h3>
          <p>
            Commercial clients and property managers often need to see that you&apos;re <BlogLink slug="drone-insurance-for-business">certified and insured</BlogLink> before
            they can hire you. A short credentials line on the About page and in the FAQ saves a round of emails and
            makes you look like the professional option next to hobbyists.
          </p>
        </>
      ),
    },
    {
      id: "which-to-choose",
      title: "Which drone website platform should you choose?",
      tocLabel: "Which to choose",
      body: () => (
        <>
          <p>Match the platform to how your clients buy, not to which template looks best in a demo.</p>
          <PickGrid
            items={[
              {
                who: "Real estate and local commercial drone work",
                pick: "ShootPortal",
                why: "Instant estimates with travel, booking around drive time, town pages and paid delivery in one system.",
              },
              {
                who: "Design-first portfolio with a blog",
                pick: "Squarespace or Showit",
                why: "Strong templates and blogging; add a scheduler and a delivery tool.",
              },
              {
                who: "You want to customize everything",
                pick: "Wix",
                why: "Drag-and-drop editing and a large app market, including bookings.",
              },
              {
                who: "Prints, licensing and galleries",
                pick: "SmugMug or Pixieset",
                why: "Gallery-first platforms with print sales and storage.",
              },
            ]}
          />
          <p>
            If you also shoot ground-level listing photos, our comparison of the{" "}
            <BlogLink slug="best-website-builder-for-real-estate-photographers">best website builders for real estate photographers</BlogLink>{" "}
            looks at the same question from that side.
          </p>
        </>
      ),
    },
    {
      id: "build-the-site",
      title: "How to build a drone photography website that books jobs",
      tocLabel: "Build it step by step",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Choose a name and domain",
                body: (
                  <>
                    A short name that says aerial or drone plus your area helps clients remember you. Our list of{" "}
                    <BlogLink slug="drone-business-name-ideas">drone business name ideas</BlogLink> has patterns that work.
                  </>
                ),
              },
              {
                title: "Lead with a 20 to 40 second aerial reel",
                body: <>Your best three or four moves, no intro titles. Host it on YouTube or your platform&apos;s video hosting so the page loads fast.</>,
              },
              {
                title: "Organize the portfolio by job type",
                body: (
                  <>
                    Real estate, <BlogLink slug="construction-drone-photography">construction progress</BlogLink>, events, inspections. Give images descriptive file names and alt
                    text; Google&apos;s <Ext href={GOOGLE_IMAGES}>image SEO guidance</Ext> calls alt text the most
                    important attribute for describing an image. See{" "}
                    <BlogLink slug="real-estate-photography-portfolio">how to build a portfolio that sells</BlogLink>.
                  </>
                ),
              },
              {
                title: "Show prices or an instant estimate",
                body: (
                  <>
                    Starting prices at minimum. Work them out with the free{" "}
                    <SiteLink href="/tools/drone-photography-pricing-calculator">drone photography pricing calculator</SiteLink>{" "}
                    and our <BlogLink slug="drone-photography-pricing-guide">drone photography pricing guide</BlogLink>.
                  </>
                ),
              },
              {
                title: "List every town you serve",
                body: (
                  <>
                    A page per town with local work ranks better than one long list. Our guide to{" "}
                    <BlogLink slug="local-seo-for-real-estate-photographers">local SEO for photographers</BlogLink>{" "}
                    explains why.
                  </>
                ),
              },
              {
                title: "Add credentials and an FAQ",
                body: <>Part 107 certification, insurance, what happens if weather cancels the flight, and how fast you deliver.</>,
              },
              {
                title: "Put a booking button on every page",
                body: <>Same label everywhere (&quot;Book a flight&quot; or &quot;Get a quote&quot;), and test the form on your phone.</>,
              },
            ]}
          />
          <Callout tone="tip" title="Moving from an old site?">
            <p>
              Redirect your old page addresses (like /gallery or /book-now) to the new ones so links and search
              history carry over. Most platforms, ShootPortal included, let you add redirects.
            </p>
          </Callout>
          <p>
            Once the site is live, use it as the landing page for everything else you do to find work; our guide to{" "}
            <BlogLink slug="how-to-get-drone-photography-clients">getting drone photography clients</BlogLink> covers the
            outreach side.
          </p>
          <KeyTakeaways
            items={[
              "Lead with aerial video and a clear booking button.",
              "Show prices, or better, an instant estimate that includes travel.",
              "List every town you serve, ideally a page per town.",
              "State your Part 107 certification and insurance.",
              "Pick the platform by how clients buy: service jobs, portfolio-and-blog, or prints.",
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best website builder for drone pilots?",
      answerText:
        "For real estate and local commercial drone work, ShootPortal (our product) combines the website, instant estimates with travel, booking, town pages and delivery. For a design-led portfolio with a blog, Squarespace or Showit are stronger. For print sales, SmugMug or Pixieset fit better.",
      answer: (
        <p>
          For real estate and local commercial drone work, ShootPortal (our product) combines the website, instant
          estimates with travel, booking, town pages and delivery. For a design-led portfolio with a blog, Squarespace or
          Showit are stronger. For print sales, SmugMug or Pixieset fit better.
        </p>
      ),
    },
    {
      question: "How much does a drone photography website cost?",
      answerText:
        "As listed on December 16, 2026: Squarespace from $19 a month billed yearly, Wix from $17 a month on a yearly plan, Showit from $22 a month billed yearly and SmugMug from $20 a month billed annually, plus a domain and any booking or delivery add-ons. ShootPortal is one plan that includes the website, booking and delivery.",
      answer: (
        <p>
          As listed on December 16, 2026: Squarespace from $19 a month billed yearly, Wix from $17 a month on a yearly
          plan, Showit from $22 a month billed yearly and SmugMug from $20 a month billed annually, plus a domain and any
          booking or delivery add-ons. ShootPortal is one plan that includes the website, booking and delivery.
        </p>
      ),
    },
    {
      question: "Should I show my Part 107 certificate on my website?",
      answerText:
        "Yes, state that you hold an FAA Remote Pilot Certificate and carry insurance. The FAA requires the certificate for commercial drone flights, and commercial clients often ask for proof. You don't need to post the certificate number publicly; share a copy when a client requests it.",
      answer: (
        <p>
          Yes, state that you hold an FAA Remote Pilot Certificate and carry insurance. The FAA requires the certificate
          for commercial drone flights, and commercial clients often ask for proof. You don&apos;t need to post the
          certificate number publicly; share a copy when a client requests it.
        </p>
      ),
    },
    {
      question: "Should I put prices on my drone website?",
      answerText:
        "Yes, at least starting prices. Visitors who must email for a price often leave. An instant estimate that includes travel is even better, because it answers the question for every address and filters out jobs that don't fit your budget or area.",
      answer: (
        <p>
          Yes, at least starting prices. Visitors who must email for a price often leave. An instant estimate that
          includes travel is even better, because it answers the question for every address and filters out jobs that
          don&apos;t fit your budget or area.
        </p>
      ),
    },
    {
      question: "How do I show drone video on my website without slowing it down?",
      answerText:
        "Keep the hero reel short, 20 to 40 seconds, and host it on YouTube or your platform's video hosting rather than uploading a huge file to the page. Use a poster image, test the page on a phone, and put longer project videos on their own pages.",
      answer: (
        <p>
          Keep the hero reel short, 20 to 40 seconds, and host it on YouTube or your platform&apos;s video hosting
          rather than uploading a huge file to the page. Use a poster image, test the page on a phone, and put longer
          project videos on their own pages.
        </p>
      ),
    },
  ],
  related: [
    "best-website-builder-for-real-estate-photographers",
    "how-to-get-drone-photography-clients",
    "how-to-start-drone-photography-business",
  ],
  cta: {
    title: "Give clients a drone website that quotes the job, travel included.",
    body: "Pick one of six designs, publish a page for every town you fly, and let clients request a flight with an instant estimate. Delivery and payment run on the same project.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

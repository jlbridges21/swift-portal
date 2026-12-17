import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  InlineCta,
  KeyTakeaways,
  No,
  PickGrid,
  SiteLink,
  Steps,
  ToolCard,
  Yes,
} from "@/components/blog/article-parts";
import { BeforeAfter, ChecklistCard } from "@/components/blog/business-diagrams";
import { BlogReview, ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { AllInOnePlatform, AppScreen, TwoSidedScreens } from "@/components/blog/app-screen";

export const article: BlogArticle = {
  slug: "best-website-builder-for-real-estate-photographers",
  title: "Best Website Builder for Real Estate Photographers (2027): Squarespace vs. Wix vs. Showit vs. ShootPortal",
  seoTitle: "Best Website Builder for Real Estate Photographers (2027)",
  description:
    "Squarespace, Wix, Showit and ShootPortal compared for real estate photographers: booking, town pages, SEO, delivery and real prices. See which one fits you.",
  excerpt:
    "A hands-on comparison of four ways to build a real estate photography website, scored on what actually brings in agents: portfolio, booking, a page for every town you serve, SEO basics, and what happens after someone clicks Book.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-03",
  updatedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-03",
  primaryKeyword: "best website builder for real estate photographers",
  secondaryKeywords: [
    "real estate photography website",
    "website builder for photographers",
    "squarespace vs wix vs showit",
    "photographer website with booking",
    "real estate photography website template",
    "service area pages",
    "online booking for photographers",
    "showit for photographers",
  ],
  readingMinutes: 13,
  cover: {
    variant: "versus",
    tint: "indigo",
    label: "4 Builders",
    alt: "Illustration comparing website builders side by side on an indigo background",
  },
  disclosure: true,
  quickAnswer: {
    heading: "Quick answer",
    points: [
      <>
        <strong>Best overall for real estate photographers: ShootPortal</strong> (our product). It&apos;s the only one
        of the four built for listing shoots: a Book a Shoot form with an instant estimate and driving-distance travel
        fees, a page for every town you serve, technical SEO built in, and the delivery and payments that follow.
      </>,
      <>
        <strong>Best for design freedom and blogging: Showit.</strong> You place every element yourself, and its blog
        plans run on WordPress.
      </>,
      <>
        <strong>Best for add-on apps: Wix,</strong> with a large app marketplace and general scheduling on Core and up.
      </>,
      <>
        <strong>Best for polished templates with little effort: Squarespace.</strong>
      </>,
      <>Competitor prices were checked on each official pricing page on December 3, 2026.</>,
    ],
  },
  intro: (ctx) => (
    <>
      <p>
        When I set up the website for my own real estate and drone business, the thing that made agents call was not
        the design. It was a free instant quote: an agent could see what a shoot would cost without waiting on me. That
        taught me what a real estate photography website is for. It&apos;s not a gallery. It&apos;s the front door to
        a booking.
      </p>
      <p>
        So this guide judges the <strong>best website builder for real estate photographers</strong> on what actually
        brings in agents: a portfolio that looks like their listings, a page for every town you serve, the SEO basics,
        and what happens after someone clicks Book. We compare Squarespace, Wix, Showit and ShootPortal. ShootPortal is
        our product, so we&apos;re clear about where the others are stronger, and competitor prices come from their
        official pricing pages, checked December 3, 2026.
      </p>
      <p>
        Short version: general builders make beautiful sites, and then the request arrives as an email and the rest of
        the job happens in other tools. ShootPortal builds the website as part of the business software, so a Book a
        Shoot click becomes a real job with an estimate, a calendar slot, delivery and payment
        {ctx.trialDays > 0 ? <>, and you can see your own site live during a {ctx.trialDays}-day free trial</> : null}.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-matters",
      title: "What should a real estate photography website have?",
      tocLabel: "What it needs",
      body: () => (
        <>
          <p>
            Agents look at a photographer&apos;s website quickly, usually on a phone between showings. Here&apos;s the
            checklist we used to judge each builder. Use it to judge your current site too.
          </p>
          <ChecklistCard
            groups={[
              {
                title: "Win the agent's trust",
                items: [
                  "A portfolio that looks like the agent's listings",
                  "Services with what's included and starting prices",
                  "Reviews or testimonials from agents",
                  "Fast, clean pages on a phone",
                ],
              },
              {
                title: "Get found",
                items: [
                  "Your own domain",
                  "A page for each town you serve",
                  "Sitemap, structured data and clean page titles",
                  "A way to see what Google has indexed",
                ],
              },
              {
                title: "Get booked",
                items: [
                  "A Book a Shoot button on every page",
                  "A price the agent sees right away, travel included",
                  "A clear next step for scheduling",
                  "The request lands in your workflow, not just your inbox",
                ],
              },
            ]}
          />
          <p>
            The first column is where general builders shine. The last two columns are where real estate
            photographers win or lose work, and where the builders differ most.
          </p>
        </>
      ),
    },
    {
      id: "comparison-table",
      title: "Squarespace vs. Wix vs. Showit vs. ShootPortal at a glance",
      tocLabel: "Comparison table",
      body: (ctx) => (
        <>
          <ComparisonTable
            caption="Website builders for real estate photographers compared. Competitor prices checked December 3, 2026."
            columns={["", "Squarespace", "Wix", "Showit", "ShootPortal"]}
            highlightColumn={4}
            rows={[
              [
                "Starting price (billed yearly)",
                "$19/mo (Basic)",
                "$17/mo (Light)",
                "$22/mo (no blog)",
                ctx.studioAnnual ? `${ctx.studioAnnual}/mo, everything included` : "See pricing",
              ],
              [
                "Billed monthly",
                "$25/mo (Basic)",
                "Higher than yearly; not listed on the plans page",
                "$27/mo (no blog)",
                ctx.studioMonthly ? `${ctx.studioMonthly}/mo, everything included` : "One plan",
              ],
              ["Design approach", "Templates and a section editor", "Drag and drop", <Yes key="s">Highest freedom: place anything anywhere</Yes>, "Six designs, switch any time"],
              ["Built for", "Any small business", "Any small business", "Creative businesses", "Real estate, drone and video businesses"],
              ["A page for every town you serve", "Build and write each by hand", "Build and write each by hand", "Build and write each by hand", <Yes key="sp4">From a ZIP code and radius, up to 1,000</Yes>],
              ["Map of your service area", "Embed one yourself", "Embed one yourself", "Embed one yourself", <Yes key="sp4m">Built in, highways labeled</Yes>],
              ["Booking", "Separate setup", "General scheduling on Core and up", "Separate tool", <Yes key="sp3">Book a Shoot form; Instant Booking optional</Yes>],
              ["Instant estimate with travel fee by driving distance", <No key="sq-e">Not built in</No>, <No key="w-e">Not built in</No>, <No key="sh-e">Not built in</No>, <Yes key="sp-e">Yes</Yes>],
              ["Portfolio from delivered jobs", "Upload by hand", "Upload by hand", "Upload by hand", <Yes key="sp-p">One click from each delivered project</Yes>],
              ["Delivery, client portal and payments", "Separate tools", "Separate tools", "Separate tools", <Yes key="sp5">Built in; Stripe, 0% of payments</Yes>],
              ["Property websites for listings", "Build each by hand", "Build each by hand", "Build each by hand", <Yes key="sp6">Built from every delivered listing</Yes>],
              ["Blog", <Yes key="sq">Yes</Yes>, <Yes key="w">Yes</Yes>, <Yes key="sh">WordPress blog, from $27/mo yearly</Yes>, <No key="sp">No</No>],
              ["Online store", <Yes key="sq2">Yes</Yes>, <Yes key="w2">Core and up</Yes>, "Through WordPress plugins on Advanced Blog", <No key="sp2">No</No>],
            ]}
            note={
              <>
                Competitor prices checked December 3, 2026 on the{" "}
                <Ext href="https://www.squarespace.com/pricing">Squarespace</Ext>,{" "}
                <Ext href="https://www.wix.com/plans">Wix</Ext> and <Ext href="https://showit.com/pricing/">Showit</Ext>{" "}
                official pricing pages, in USD before tax. Wix shows prices for yearly plans paid in full. Prices change;
                check the official pages before you buy.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "the-options",
      title: "The four best website builders for real estate photographers, reviewed",
      tocLabel: "The four options",
      body: (ctx) => (
        <>
          <ToolCard
            rank={1}
            id="builder-shootportal"
            name="ShootPortal"
            url="/"
            isShootPortal
            tagline="A real estate photography website that books the shoot, connected to the rest of your business"
            pricing={
              <>
                {ctx.studioMonthly ? (
                  <>
                    {ctx.studioMonthly}/month
                    {ctx.studioAnnual && ctx.studioAnnual !== ctx.studioMonthly ? <>, or {ctx.studioAnnual}/month billed yearly</> : null}
                    , one plan with every feature
                  </>
                ) : (
                  <>One plan with every feature</>
                )}
                {ctx.trialDays > 0 ? <>. {ctx.trialDays}-day free trial, no credit card.</> : "."}
              </>
            }
            bestFor="Real estate photographers, drone pilots and videographers who want the website to bring in booked jobs, not just emails."
            pros={[
              "Book a Shoot opens your request form with an instant estimate, including travel fees by driving distance",
              "A page for every town you serve from a ZIP code and radius, with a highway map of your area",
              "Sitemap, structured data and Search Console data built in",
              "Portfolio fills itself from delivered projects, without addresses or client names",
              "The same account runs scheduling, delivery, payments and property websites",
            ]}
            cons={["Six designs rather than a blank canvas", "No blog", "No online store or print sales"]}
          >
            <p>
              Setup builds your website from your services and branding in one of six designs (Modern, Luxury,
              Cinematic, Studio, Architectural, Minimal), and it&apos;s live at your ShootPortal address right away.
              Pages: Home, Portfolio, Services, About, FAQ, Service Areas, Contact and Book a Shoot. Connect your own
              domain when you&apos;re ready.
            </p>
          </ToolCard>
          <ToolCard
            rank={2}
            id="builder-showit"
            name="Showit"
            url="https://showit.com/pricing/"
            tagline="Full design control, with a WordPress blog on blog plans"
            pricing={
              <>
                Showit $22/mo billed yearly ($27 monthly) without a blog; Basic Starter Blog $27/mo yearly ($34
                monthly); Advanced Blog $39/mo yearly ($49 monthly). 14-day free trial, no credit card. Prices checked
                December 3, 2026. <Ext href="https://showit.com/pricing/">Official pricing</Ext>
              </>
            }
            bestFor="Photographers who care most about a one-of-a-kind look and plan to blog."
            pros={[
              "The most design freedom of the four",
              "WordPress blogging with Showit design",
              "Advanced Blog adds custom WordPress plugins",
            ]}
            cons={[
              "Blog features need a blog plan",
              "Booking, estimates, delivery and payments need other tools",
              "Town pages are designed and written one at a time",
            ]}
          />
          <ToolCard
            rank={3}
            id="builder-squarespace"
            name="Squarespace"
            url="https://www.squarespace.com/pricing"
            tagline="Polished templates that look good with little effort"
            pricing={
              <>
                Basic $19/mo and Core $29/mo billed yearly ($25 and $39 billed monthly); Plus and Advanced cost more.
                14-day free trial. Prices checked December 3, 2026.{" "}
                <Ext href="https://www.squarespace.com/pricing">Official pricing</Ext>
              </>
            }
            bestFor="Photographers who want a clean, professional portfolio site fast."
            pros={[
              "Consistently polished templates",
              "Built-in blog and selling tools",
              "CSS editor on every plan; code injection from Core",
            ]}
            cons={[
              "Booking, estimates and delivery live in other tools",
              "Service area pages are built and written one at a time",
            ]}
          />
          <ToolCard
            rank={4}
            id="builder-wix"
            name="Wix"
            url="https://www.wix.com/plans"
            tagline="Flexible drag and drop with a large app marketplace"
            pricing={
              <>
                Light $17/mo, Core $29/mo, Business $39/mo, Business Elite $159/mo, on yearly plans paid in full. A
                free plan exists; paid plans have a 14-day money-back guarantee. Prices checked December 3, 2026.{" "}
                <Ext href="https://www.wix.com/plans">Official pricing</Ext>
              </>
            }
            bestFor="Photographers who like adding features through apps and want general scheduling on the site."
            pros={[
              <>
                A large <Ext href="https://www.wix.com/app-market">app marketplace</Ext> for adding features
              </>,
              "Scheduling, payments and ecommerce from the Core plan up",
              "Free-form drag and drop editing",
            ]}
            cons={[
              "Light, the cheapest plan, doesn't list payments or scheduling",
              "Scheduling is for appointments in general, not listing shoots with travel fees and delivery",
            ]}
          />
        </>
      ),
    },
    {
      id: "local-seo",
      title: "Which website builder is best for local SEO?",
      tocLabel: "Best for local SEO",
      body: () => (
        <>
          <p>
            All four builders give you the SEO basics: your own domain, editable page titles and descriptions, and
            pages Google can read. The difference for a real estate photographer is the town pages.
          </p>
          <p>
            Agents search by town: &quot;real estate photographer Gulf Breeze,&quot; &quot;drone photography Orange
            Beach.&quot; To show up for those, you need a useful page for each town you serve. On Squarespace, Wix or
            Showit, every one of those pages is designed and written by hand. At even an hour or two per page, twenty
            towns is a few full days of work, and most photographers stop after three.
          </p>
          <p>
            ShootPortal does this part for you. Enter a ZIP code and a radius from 10 to 100 miles, tick the towns from
            the U.S. Census list, and it publishes a page for each one, up to 1,000. Each page&apos;s copy comes from a
            written template library (no AI) and mentions only services you sell, with your local portfolio work,
            your testimonials, an FAQ and Book a Shoot. A Service Areas page shows every town on a map with interstates and
            highway numbers labeled.
          </p>
          <Figure caption="Real ShootPortal screen: a service area page for Orange Beach, AL, with its own headline, local copy and a Book a Shoot button. Demo business.">
            <AppScreen view="site-city" />
          </Figure>
          <p>
            Underneath, every ShootPortal website gets a sitemap, canonical URLs, share images and structured data for
            your business, services and FAQs. Bing and other engines are notified through IndexNow within about 10
            minutes of a change, and once Search Console is connected, Google gets your updated sitemap. The SEO &amp; Visibility dashboard lists every published page
            with its index status and, once you connect Google Search Console, shows clicks, impressions, positions and
            top searches.
          </p>
          <Callout tone="note" title="No builder can promise rankings">
            <p>
              Whatever you choose, nobody can guarantee where you&apos;ll rank. What a builder can do is make useful
              local pages easy to publish and the technical basics automatic. The full playbook is in our guide to{" "}
              <BlogLink slug="local-seo-for-real-estate-photographers">local SEO for real estate photographers</BlogLink>.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "booking",
      title: "Which website builder has the best booking for photographers?",
      tocLabel: "Best for booking",
      body: (ctx) => (
        <>
          <p>
            General scheduling tools were built for appointments at a fixed place: a haircut, a consultation. A listing
            shoot is different. It happens at the property, the price depends on the home and how far you drive, and
            the time has to fit around <BlogLink slug="scheduling-app-drive-time-real-estate-photographers">the drive from your last shoot</BlogLink>.
          </p>
          <ul>
            <li>
              <strong>Squarespace and Showit:</strong> booking is a separate setup or tool. The site links out, or a
              form emails you, and you quote by hand.
            </li>
            <li>
              <strong>Wix:</strong> general scheduling on Core and up. Good for fixed appointments; travel fees by
              distance and delivery are not part of it.
            </li>
            <li>
              <strong>ShootPortal:</strong> Book a Shoot opens your request form. The agent picks services from your
              catalog, enters the address, and sees an instant estimate from your prices, including the travel fee by
              driving distance (per mile with free miles, or distance tiers, with a maximum fee, above which you quote by hand). Addresses outside
              your area can require a quote.
            </li>
          </ul>
          <p>
            Scheduling is your call. With Instant Booking set to optional or required, the agent picks an open time
            that already accounts for your working hours, service lengths, buffers, existing shoots, Google or Outlook
            busy times and the real drive time between shoots. Times are held for 10 minutes so two agents can&apos;t
            grab the same slot. Prefer to control your day? Leave it off and offer up to three checked times, or propose
            one time and let the agent accept it or suggest another. Plenty of photographers work this way.
          </p>
          <Figure caption="Real ShootPortal screen: right after requesting a shoot, the agent sees the instant estimate and, with Instant Booking on, picks an open time that already accounts for drive time. Demo business.">
            <AppScreen view="booking-times" />
          </Figure>
          <p>
            Agents never create an account. The link in each project email opens their project already signed in, and
            payment links work without a login. Our{" "}
            <BlogLink slug="best-real-estate-photography-booking-software">real estate photography booking software comparison</BlogLink>{" "}
            goes deeper on scheduling tools.
          </p>
          <InlineCta
            trialDays={ctx.trialDays}
            title="See what agents see when they click Book a Shoot"
            body="Set up your services and travel fees, open your own website, and request a shoot as if you were an agent. The instant estimate is the moment it clicks."
          />
        </>
      ),
    },
    {
      id: "portfolio",
      title: "Keeping your portfolio fresh without the busywork",
      tocLabel: "Portfolio",
      body: () => (
        <>
          <p>
            An agent scanning your <BlogLink slug="real-estate-photography-portfolio">portfolio</BlogLink> wants to know one thing: will my listings look like this? Fresh work that
            matches their price range answers it. The problem is time. On a general builder, every new project means
            exporting, uploading, captioning and placing photos by hand, so most portfolios go stale within months.
          </p>
          <p>
            In ShootPortal, every delivered project shows up as a portfolio suggestion. Click Add to Portfolio, pick the
            photos, a cover and a category, and it&apos;s live on your portfolio and on the matching town page. Property
            addresses and client names are never shown.
          </p>
          <Figure caption="Real ShootPortal screen: delivered projects suggested for the website, each with an Add to Portfolio button. Demo business.">
            <AppScreen view="portfolio-suggested" />
          </Figure>
          <p>
            Whatever you build on, keep 20 to 30 of your best images, mostly from homes like the ones your target
            agents list, and swap in new work every month.
          </p>
        </>
      ),
    },
    {
      id: "where-each-wins",
      title: "Which builder should you choose?",
      tocLabel: "Which to choose",
      body: () => (
        <>
          <p>It depends on what you want your website to do.</p>
          <PickGrid
            items={[
              {
                who: "You want the website to bring in booked shoots",
                pick: "ShootPortal",
                why: "Book a Shoot with an instant estimate, a page for every town, and the job, delivery and payment connected to the same site.",
              },
              {
                who: "You want a one-of-a-kind look and a blog",
                pick: "Showit",
                why: "Place design elements freely instead of filling in a template, and blog through WordPress.",
              },
              {
                who: "You want polish with the least effort",
                pick: "Squarespace",
                why: "Templates that look professional out of the box, with a blog and selling tools.",
              },
              {
                who: "You want to add features through apps",
                pick: "Wix",
                why: "A large app marketplace, plus general scheduling and payments on Core and up.",
              },
            ]}
          />
          <h3>What about blogging?</h3>
          <p>
            Showit, Squarespace and Wix all have blogs. ShootPortal websites don&apos;t. Its local SEO approach is a
            useful page for every town you serve, which targets the searches agents actually make (&quot;real estate
            photographer + town&quot;) rather than articles. If you already have a blog that brings in traffic, you can
            keep it running where it is.
          </p>
          <h3>Selling prints or products</h3>
          <p>
            Squarespace and Wix have online stores, and Showit&apos;s Advanced Blog plan can add WordPress store
            plugins. ShootPortal doesn&apos;t sell prints or products. What it sells are your services and listing
            add-ons, like property websites and social media kits for agents.
          </p>
          <h3>What about WordPress or a real estate media platform?</h3>
          <p>
            A self-hosted WordPress site can do almost anything, but you&apos;re responsible for hosting, updates,
            plugins and security. Real estate media platforms such as Aryeo and HDPhotoHub focus on ordering and
            delivery; their pricing pages (checked December 3, 2026) don&apos;t list a business website builder or town
            pages. See our <BlogLink slug="best-aryeo-alternatives">Aryeo alternatives</BlogLink> guide if you&apos;re
            weighing one.
          </p>
        </>
      ),
    },
    {
      id: "total-cost",
      title: "How much does a real estate photography website really cost?",
      tocLabel: "Total cost",
      body: () => (
        <>
          <p>
            The plan price on a website builder is only part of what most real estate photographers pay. A website on
            its own takes the request. Everything after that needs other tools.
          </p>
          <BeforeAfter
            beforeTitle="Website builder plus a stack"
            afterTitle="ShootPortal"
            before={[
              "Website builder for the portfolio and contact form",
              "A scheduling tool, or texts back and forth",
              "Quotes typed by hand, travel fee guessed",
              "A gallery or cloud drive for delivery",
              "An invoicing or payments app",
              "A separate tool for listing websites and social posts",
            ]}
            after={[
              "Website in six designs with a page for every town",
              "Instant Booking, or up to 3 offered times, with drive time",
              "Instant estimate with travel fees by driving distance",
              "Branded client portal with full-size, MLS-size and ZIP downloads",
              "Card and wallet payments to your own Stripe, 0% taken",
              "Property websites and a Social Media Kit from every listing",
            ]}
          />
          <p>
            Each separate tool has its own subscription, its own login and its own copy of the agent&apos;s details.
            Write down what you pay today for each piece, add them up, and compare the total. Then count the time: a
            request that arrives as an email and gets retyped into three tools costs you time on every job, and the
            agent waits to hear a price.
          </p>
          <AllInOnePlatform intro="The website is one part of ShootPortal. The same plan covers everything that happens after an agent clicks Book a Shoot." />
        </>
      ),
    },
    {
      id: "switching",
      title: "How to switch website builders without losing Google traffic",
      tocLabel: "Switching builders",
      body: () => (
        <>
          <p>Switching is less work than it sounds if you follow a few steps in order.</p>
          <Steps
            items={[
              {
                title: "List your current pages",
                body: <>Write down every page address on your old site, especially any that get traffic in Search Console.</>,
              },
              {
                title: "Build the new site at a temporary address",
                body: (
                  <>
                    In ShootPortal, your website is live at your ShootPortal address right after setup, so you can finish
                    it before touching your domain.
                  </>
                ),
              },
              {
                title: "Set up redirects",
                body: (
                  <>
                    Point each old address to its new page so old links and bookmarks keep working. ShootPortal supports up
                    to 30 redirects, and common paths like /gallery, /book-now and /pricing already go to the right pages.
                  </>
                ),
              },
              {
                title: "Move your domain",
                body: <>Connect the domain you already use, so agents and Google find you at the same address.</>,
              },
              {
                title: "Resubmit your sitemap and update profiles",
                body: (
                  <>
                    Resubmit the sitemap in Search Console (ShootPortal has a button for it), and update your Google
                    Business Profile and social links if any addresses changed.
                  </>
                ),
              },
            ]}
          />
          <p>
            A move is also a good time to cut your portfolio down to listings that look like the ones your agents have.
          </p>
        </>
      ),
    },
    {
      id: "shootportal",
      title: "What ShootPortal does differently",
      tocLabel: "ShootPortal",
      body: (ctx) => (
        <>
          <p>
            ShootPortal is all-in-one business software for real estate photographers, drone pilots and videographers.
            The website isn&apos;t a separate product; it&apos;s the front door to the rest of the business. Here&apos;s
            how the story runs.
          </p>
          <ul>
            <li>
              <strong>Get found:</strong> a website in one of six designs, a page for every town you serve, technical
              SEO built in, and Search Console data in your SEO &amp; Visibility dashboard.
            </li>
            <li>
              <strong>Get booked:</strong> Book a Shoot with an instant estimate and driving-distance travel fees, and
              Instant Booking only if you want it.
            </li>
            <li>
              <strong>Run the job:</strong> the request becomes a project in your pipeline and on your calendar, with
              confirmed shoots sent to Google Calendar or Outlook and the drive between shoots shown.
            </li>
            <li>
              <strong>Get paid:</strong> branded delivery with downloads that can wait for payment, paid by card to your
              own Stripe. ShootPortal takes 0% of client payments.
            </li>
            <li>
              <strong>Sell more:</strong> a property website and Social Media Kit from every delivered listing, included
              free or sold to the agent.
            </li>
          </ul>
          <Figure caption="Real ShootPortal screens: the Business Website editor with six designs and a live preview (left), and the published website (right). Demo business.">
            <TwoSidedScreens
              business="website-editor"
              client="business-website"
              clientLabel="What agents see"
            />
          </Figure>
          <ProductCallout title="Switching is the easy part" href="/pricing" linkLabel="See pricing">
            <p>
              Setup builds the first version from your business details and services in about ten minutes. Keep your
              domain, add up to 30 redirects, and turn off the &quot;Powered by ShootPortal&quot; credit if you like. One
              plan covers the website and everything behind it, with no per-listing fees.
            </p>
          </ProductCallout>
          <p>
            See all six designs on our{" "}
            <SiteLink href="/real-estate-photography-website">real estate photography website</SiteLink> page, and the
            town pages on <SiteLink href="/local-seo-for-photographers">local SEO for photographers</SiteLink>.
          </p>
          <BlogReview excerpt="website" />
          <TrialCard
            trialDays={ctx.trialDays}
            title="See your website live before your next shoot"
            body={
              <>
                Sign up, add your logo and services, and your website is live with a Book a Shoot button that gives
                agents an instant estimate. Add your towns from a ZIP code and you&apos;ll have a page for each one too.
              </>
            }
            secondaryHref="/pricing"
            secondaryLabel="See pricing"
          />
        </>
      ),
    },
    {
      id: "summary",
      title: "The best website builder for real estate photographers: summary",
      tocLabel: "Summary",
      body: () => (
        <>
          <KeyTakeaways
            items={[
              "Judge a builder by what happens after an agent clicks Book, not just by the templates.",
              "ShootPortal is the best fit when you want a website that books shoots, with town pages, instant estimates, delivery and payments connected.",
              "Showit leads on design freedom and WordPress blogging.",
              "Squarespace leads on polished templates with little effort.",
              "Wix leads on add-on apps and general scheduling.",
              "Compare the total cost of the website plus every tool around it.",
            ]}
          />
          <p>
            Looking at the rest of your stack too? Read our{" "}
            <BlogLink slug="best-real-estate-photography-software">real estate photography software guide</BlogLink>,
            and once your site is live, our guide on{" "}
            <BlogLink slug="how-to-get-real-estate-photography-clients">how to get real estate photography clients</BlogLink>{" "}
            covers what to do with it.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best website builder for real estate photographers?",
      answerText:
        "For a website that brings in booked shoots, ShootPortal, because it connects the website to a Book a Shoot form with instant estimates, a page for every town you serve, delivery and payments. Showit gives the most design freedom and WordPress blogging, Squarespace has polished templates, and Wix has a large app marketplace.",
      answer: (
        <p>
          For a website that brings in booked shoots, ShootPortal, because it connects the website to a Book a Shoot
          form with instant estimates, a page for every town you serve, delivery and payments. Showit gives the most
          design freedom and WordPress blogging, Squarespace has polished templates, and Wix has a large app
          marketplace.
        </p>
      ),
    },
    {
      question: "What should a real estate photography website include?",
      answerText:
        "A portfolio that looks like your target agents' listings, services with starting prices, reviews, a page for each town you serve, your own domain, and an easy way to book, ideally with a price the agent sees right away.",
      answer: (
        <p>
          A portfolio that looks like your target agents&apos; listings, services with starting prices, <BlogLink slug="how-to-get-reviews-from-real-estate-agents">reviews</BlogLink>, a page
          for each town you serve, your own domain, and an easy way to book, ideally with a price the agent sees right
          away.
        </p>
      ),
    },
    {
      question: "How much does Squarespace cost for a photography website?",
      answerText:
        "As of December 3, 2026, Squarespace Basic is $19 a month billed yearly or $25 billed monthly, and Core is $29 a month billed yearly or $39 billed monthly. Booking and delivery tools are extra. Check Squarespace's pricing page for current prices.",
      answer: (
        <p>
          As of December 3, 2026, Squarespace Basic is $19 a month billed yearly or $25 billed monthly, and Core is $29
          a month billed yearly or $39 billed monthly. Booking and delivery tools are extra. Check Squarespace&apos;s
          pricing page for current prices.
        </p>
      ),
    },
    {
      question: "Is Showit good for real estate photographers?",
      answerText:
        "Showit is strong if a custom design and blogging matter most. Plans start at $22 a month billed yearly without a blog, as of December 3, 2026. Booking, estimates, delivery and payments need other tools.",
      answer: (
        <p>
          Showit is strong if a custom design and blogging matter most. Plans start at $22 a month billed yearly without
          a blog, as of December 3, 2026. Booking, estimates, delivery and payments need other tools.
        </p>
      ),
    },
    {
      question: "Does ShootPortal include a website?",
      answerText:
        "Yes. The business website in six designs, portfolio, service area pages and SEO tools are part of the one ShootPortal plan. There's no website add-on, and the site is live at your ShootPortal address right after setup.",
      answer: (
        <p>
          Yes. The business website in six designs, portfolio, service area pages and SEO tools are part of the one
          ShootPortal plan. There&apos;s no website add-on, and the site is live at your ShootPortal address right after
          setup.
        </p>
      ),
    },
    {
      question: "Can I use my own domain with ShootPortal?",
      answerText:
        "Yes. Connect your own domain, and add up to 30 redirects from your old site's page addresses so existing links keep working.",
      answer: (
        <p>
          Yes. Connect your own domain, and add up to 30 redirects from your old site&apos;s page addresses so existing
          links keep working.
        </p>
      ),
    },
    {
      question: "Do clients have to book online, or can I control my schedule?",
      answerText:
        "In ShootPortal it's your choice. Instant Booking can be off, optional or required. Leave it off and offer up to three times, or propose one time the client can accept or answer with another. Clients never need an account either way.",
      answer: (
        <p>
          In ShootPortal it&apos;s your choice. Instant Booking can be off, optional or required. Leave it off and offer
          up to three times, or propose one time the client can accept or answer with another. Clients never need an
          account either way.
        </p>
      ),
    },
    {
      question: "Does ShootPortal have a blog or online store?",
      answerText:
        "No. ShootPortal websites don't include a blog, and ShootPortal doesn't sell prints or products. Its local SEO approach is a useful page for every town you serve, and what it sells are your services and listing add-ons like property websites.",
      answer: (
        <p>
          No. ShootPortal websites don&apos;t include a blog, and ShootPortal doesn&apos;t sell prints or products. Its
          local SEO approach is a useful page for every town you serve, and what it sells are your services and listing
          add-ons like property websites.
        </p>
      ),
    },
  ],
  related: [
    "local-seo-for-real-estate-photographers",
    "best-real-estate-photography-booking-software",
    "best-real-estate-photography-software",
  ],
  cta: {
    title: "A website that books shoots, not just collects emails",
    body: "Six designs, a page for every town you serve, a Book a Shoot button with instant estimates, and the delivery and payments that follow, in one plan.",
    secondaryHref: "/pricing",
    secondaryLabel: "See pricing",
  },
};

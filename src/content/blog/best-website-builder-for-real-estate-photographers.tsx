import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  ComparisonTable,
  Ext,
  Figure,
  KeyTakeaways,
  No,
  PickGrid,
  SiteLink,
  ToolCard,
  Yes,
} from "@/components/blog/article-parts";
import { BestFitPanel, TrialCard } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

export const article: BlogArticle = {
  slug: "best-website-builder-for-real-estate-photographers",
  title: "Best Website Builder for Real Estate Photographers: Squarespace vs. Wix vs. Showit vs. ShootPortal",
  seoTitle: "Best Website Builder for Real Estate Photographers",
  description:
    "Squarespace, Wix, Showit, and ShootPortal compared for real estate photographers: design, blogging, booking, city pages, delivery, and current prices.",
  excerpt:
    "A fair look at four ways to build a real estate photography website. Where Squarespace, Wix, and Showit win, where ShootPortal wins, and what each costs today.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-03",
  updatedAt: "2026-12-03",
  factsVerifiedAt: "2026-12-03",
  primaryKeyword: "best website builder for real estate photographers",
  secondaryKeywords: [
    "real estate photography website",
    "squarespace vs wix vs showit",
    "photography website builder",
    "website for real estate photographers",
    "showit for photographers",
    "photographer website with booking",
  ],
  readingMinutes: 11,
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
        <strong>For design freedom and blogging:</strong> Showit. You place every element yourself, and its blog
        plans run on WordPress.
      </>,
      <>
        <strong>For add-on apps and flexibility:</strong> Wix, with a large app marketplace and built-in scheduling
        on its Core plan and up.
      </>,
      <>
        <strong>For polished templates with little effort:</strong> Squarespace.
      </>,
      <>
        <strong>For a website connected to booking, estimates, delivery, and city pages:</strong> ShootPortal (our
        product). The website is one part of the business software, not a separate tool.
      </>,
      <>Prices below were checked on each official pricing page on December 3, 2026.</>,
    ],
  },
  intro: () => (
    <>
      <p>
        Every real estate photographer needs a website. The question is what else it needs to do. For some
        photographers, it&apos;s a portfolio and a contact form. For others, it&apos;s where agents book shoots, see a
        price, and come back for delivery.
      </p>
      <p>
        This guide compares four options for the <strong>best website builder for real estate photographers</strong>:
        Squarespace, Wix, Showit, and ShootPortal. ShootPortal is our product, so we&apos;ve tried to be clear about
        where the others are better. Prices were checked on official pricing pages on December 3, 2026, and can
        change.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-matters",
      title: "What a real estate photography website needs",
      tocLabel: "What matters",
      body: () => (
        <>
          <p>Agents look at a photographer&apos;s website quickly, usually on a phone. It should show:</p>
          <ul>
            <li>
              <strong>A portfolio</strong> that looks like the agent&apos;s listings.
            </li>
            <li>
              <strong>Services and starting prices,</strong> so agents know if you fit their budget.
            </li>
            <li>
              <strong>Where you work,</strong> ideally with a page for each town you serve.
            </li>
            <li>
              <strong>An easy way to book,</strong> not just &quot;contact me.&quot;
            </li>
            <li>
              <strong>Your own domain,</strong> fast pages, and good phone layouts.
            </li>
          </ul>
          <p>
            Beyond that, ask what happens after the agent clicks Book. On a general website builder, the request
            usually becomes an email, and the rest of the job (estimate, scheduling, delivery, payment) happens in
            other tools. That&apos;s fine if you like your other tools. It&apos;s worth knowing before you choose.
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
            caption="Website builders for real estate photographers compared. Prices checked December 3, 2026."
            columns={["", "Squarespace", "Wix", "Showit", "ShootPortal"]}
            highlightColumn={4}
            rows={[
              [
                "Starting price (billed yearly)",
                "$19/mo (Basic)",
                "$17/mo (Light)",
                "$22/mo (no blog)",
                ctx.studioAnnual ? `${ctx.studioAnnual}/mo` : "See pricing",
              ],
              [
                "Billed monthly",
                "$25/mo (Basic)",
                "Higher than yearly; not listed on the plans page",
                "$27/mo (no blog)",
                ctx.studioMonthly ? `${ctx.studioMonthly}/mo, everything included` : "One plan",
              ],
              ["Design freedom", "Templates and a section editor", "Drag and drop", <Yes key="s">Highest: place anything anywhere</Yes>, "Six designs"],
              ["Blog", <Yes key="sq">Yes</Yes>, <Yes key="w">Yes</Yes>, <Yes key="sh">WordPress blog, from $27/mo yearly</Yes>, <No key="sp">No</No>],
              ["Online store", <Yes key="sq2">Yes</Yes>, <Yes key="w2">Core and up</Yes>, "Through WordPress plugins on Advanced Blog", <No key="sp2">No</No>],
              ["Booking", "Separate setup", "Scheduling on Core and up", "Separate tool", <Yes key="sp3">Book a Shoot with instant estimate</Yes>],
              ["Pages per town", "Build each by hand", "Build each by hand", "Build each by hand", <Yes key="sp4">From ZIP + radius, up to 1,000</Yes>],
              ["Delivery and client payments", "Separate tools", "Separate tools", "Separate tools", <Yes key="sp5">Client portal, Stripe, 0% fee</Yes>],
            ]}
            note={
              <>
                Prices checked December 3, 2026 on{" "}
                <Ext href="https://www.squarespace.com/pricing">Squarespace</Ext>,{" "}
                <Ext href="https://www.wix.com/plans">Wix</Ext>, and <Ext href="https://showit.com/pricing/">Showit</Ext>{" "}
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
      title: "The four options, one by one",
      tocLabel: "The four options",
      body: (ctx) => (
        <>
          <ToolCard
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
            bestFor="Photographers who want a clean, professional site fast and don't mind separate booking and delivery tools."
            pros={[
              "Consistently polished templates",
              "Built-in blog and selling tools",
              "CSS editor on every plan; code injection from Core",
            ]}
            cons={[
              "Booking, estimates, and delivery live in other tools",
              "Service area pages are built and written one at a time",
            ]}
          />
          <ToolCard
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
            bestFor="Photographers who like adding features through apps and want general scheduling built in."
            pros={[
              <>
                A large <Ext href="https://www.wix.com/app-market">app marketplace</Ext> for adding features
              </>,
              "Scheduling, payments, and ecommerce from the Core plan up",
              "Free-form drag and drop editing",
            ]}
            cons={[
              "Light, the cheapest plan, doesn't list payments or scheduling",
              "Booking is for appointments in general, not listing shoots with travel fees and delivery",
            ]}
          />
          <ToolCard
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
            bestFor="Photographers who care most about a custom look and plan to blog."
            pros={[
              "The most design freedom of the four",
              "WordPress blogging with Showit design",
              "Advanced Blog adds custom WordPress plugins",
            ]}
            cons={[
              "Blog features need a blog plan",
              "Booking, delivery, and payments need other tools",
              "More design freedom also means more time spent designing",
            ]}
          />
          <ToolCard
            id="builder-shootportal"
            name="ShootPortal"
            url="/"
            isShootPortal
            tagline="A website connected to booking, estimates, delivery, and city pages"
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
            bestFor="Real estate photographers and drone pilots who want the website and the business running in one place."
            pros={[
              "Book a Shoot opens your request form with an instant estimate, including travel fees by driving distance",
              "City pages from a ZIP code and radius, with local portfolio work",
              "The same account runs scheduling, delivery, payments, and property websites",
            ]}
            cons={["Six designs and less design freedom", "No blog", "No online store or print sales"]}
          />
        </>
      ),
    },
    {
      id: "where-each-wins",
      title: "Where each builder wins",
      tocLabel: "Where each wins",
      body: () => (
        <>
          <p>
            None of these is the best for everyone. It depends on what you want your website to do.
          </p>
          <PickGrid
            items={[
              {
                who: "You want a one-of-a-kind look",
                pick: "Showit",
                why: "Place design elements freely instead of filling in a template, and blog through WordPress.",
              },
              {
                who: "You want to add features through apps",
                pick: "Wix",
                why: "A large app marketplace, plus scheduling and payments on Core and up.",
              },
              {
                who: "You want polish with the least effort",
                pick: "Squarespace",
                why: "Templates that look professional out of the box, with a blog and selling tools.",
              },
              {
                who: "You want the website to run the business",
                pick: "ShootPortal",
                why: "Booking, estimates, city pages, delivery, and payments are connected to the same site.",
              },
            ]}
          />
          <h3>Blogging</h3>
          <p>
            If writing articles is a big part of your marketing, Showit, Squarespace, and Wix all handle it.
            ShootPortal websites don&apos;t have a blog. Its local SEO approach is a page per town you serve,
            explained in our guide to{" "}
            <BlogLink slug="local-seo-for-real-estate-photographers">local SEO for real estate photographers</BlogLink>.
          </p>
          <h3>Selling prints or products</h3>
          <p>
            Squarespace and Wix have online stores, and Showit&apos;s Advanced Blog plan can add WordPress store
            plugins. ShootPortal doesn&apos;t sell prints or products. What it sells are services and listing
            add-ons like property websites.
          </p>
        </>
      ),
    },
    {
      id: "total-cost",
      title: "The real cost: the website plus everything around it",
      tocLabel: "Total cost",
      body: () => (
        <>
          <p>
            The plan price on a website builder is only part of what most real estate photographers pay. A typical
            setup looks like this:
          </p>
          <ul>
            <li>A website builder for the portfolio and contact page</li>
            <li>A booking or scheduling tool, unless the builder&apos;s own scheduling fits how you take orders</li>
            <li>A gallery or delivery tool for sending photos and video</li>
            <li>An invoicing or payments tool</li>
            <li>Sometimes a separate tool for listing marketing, like property websites</li>
          </ul>
          <p>
            Each of those has its own subscription, its own login, and its own copy of the client&apos;s details. That
            can work well, especially if you already like your tools. But compare the total, not just the website
            line. Write down what you pay today for each piece and what you&apos;d pay after switching.
          </p>
          <p>
            Time matters too. If a booking request arrives as an email and you retype it into three other tools, that
            retyping is part of the cost. So is the agent waiting hours to hear a price.
          </p>
          <p>
            None of this makes a general builder the wrong choice. If your website&apos;s main job is to look
            beautiful and host a blog, a dedicated builder may be worth it even with separate business tools. If its
            main job is to bring in bookings, a connected system may save more than it costs.
          </p>
        </>
      ),
    },
    {
      id: "switching",
      title: "Moving from your current website",
      tocLabel: "Switching builders",
      body: () => (
        <>
          <p>Switching builders is less work than it sounds if you plan a few things.</p>
          <ul>
            <li>
              <strong>Keep your domain.</strong> Point the domain you already use at the new site so agents and Google
              find you at the same address.
            </li>
            <li>
              <strong>Redirect old pages.</strong> List your old page addresses (portfolio, pricing, contact) and
              redirect each one to its new page, so old links and bookmarks still work.
            </li>
            <li>
              <strong>Update your Google Business Profile</strong> and social profiles if any page addresses changed.
            </li>
            <li>
              <strong>Resubmit your sitemap</strong> in Google Search Console after the switch, and watch for pages
              that drop out of the index.
            </li>
            <li>
              <strong>Bring your best work, not all of it.</strong> A move is a good time to cut the portfolio down to
              listings that look like the ones your agents have.
            </li>
          </ul>
          <p>
            If your current site has a blog with posts that bring in traffic, think carefully before moving to a
            builder without one. You&apos;d need to keep the blog somewhere or accept losing that traffic.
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
            ShootPortal is all-in-one business software for real estate photographers, drone pilots, and videographers.
            The website is built during setup from your services and branding, and it&apos;s live at your ShootPortal
            address right away. Connect your own domain when you&apos;re ready.
          </p>
          <ul>
            <li>
              <strong>Six designs:</strong> Modern, Luxury, Cinematic, Studio, Architectural, and Minimal. Switch any
              time; content carries over.
            </li>
            <li>
              <strong>Pages:</strong> Home, Portfolio, Services, About, FAQ, Service Areas, Contact, and Book a Shoot.
            </li>
            <li>
              <strong>Book a Shoot</strong> opens your request form with your services and an instant estimate. With
              Instant Booking on, agents pick an open time that accounts for your hours, existing shoots, and drive
              time.
            </li>
            <li>
              <strong>Portfolio from delivered work:</strong> one click publishes the photos you choose. Addresses and
              client names are never shown.
            </li>
            <li>
              <strong>Moving from another site:</strong> up to 30 redirects from your old page addresses.
            </li>
          </ul>
          <Figure caption="Real ShootPortal screen: the Business Website editor, with six designs and a live preview.">
            <AppScreen view="website-editor" />
          </Figure>
          <BestFitPanel
            fits={[
              { who: "You want fewer tools", why: "The website, booking, delivery, payments, and property websites share one account." },
              { who: "You serve many towns", why: "Add towns from a ZIP code and radius instead of writing every page." },
            ]}
            notFor={[
              "You want complete control over layout. There are six designs.",
              "Blogging is central to your marketing. There's no blog.",
              "You sell prints or products online.",
            ]}
          />
          <p>
            See the designs on our{" "}
            <SiteLink href="/real-estate-photography-website">real estate photography website</SiteLink> page.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="See your website before your next shoot"
            body={
              <>
                Sign up, add your logo and services, and your website is live with a Book a Shoot button that gives
                agents an instant estimate.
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
      title: "Choosing the best website builder for real estate photographers",
      tocLabel: "Summary",
      body: () => (
        <>
          <KeyTakeaways
            items={[
              "Showit wins on design freedom and WordPress blogging.",
              "Wix wins on apps and built-in general scheduling.",
              "Squarespace wins on polished templates with little effort.",
              "ShootPortal wins when you want the website connected to booking, delivery, payments, and city pages.",
              "ShootPortal's limits: six designs, no blog, no online store.",
            ]}
          />
          <p>
            Looking at the rest of your stack too? Read our{" "}
            <BlogLink slug="best-real-estate-photography-booking-software">booking software comparison</BlogLink> and
            our <BlogLink slug="best-real-estate-photography-software">real estate photography software guide</BlogLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best website builder for real estate photographers?",
      answerText:
        "It depends on what you need. Showit gives the most design freedom and WordPress blogging, Wix has a large app marketplace, Squarespace has polished templates, and ShootPortal connects the website to booking, estimates, delivery, payments, and city pages.",
      answer: (
        <p>
          It depends on what you need. Showit gives the most design freedom and WordPress blogging, Wix has a large app
          marketplace, Squarespace has polished templates, and ShootPortal connects the website to booking, estimates,
          delivery, payments, and city pages.
        </p>
      ),
    },
    {
      question: "How much does Squarespace cost for a photography website?",
      answerText:
        "As of December 3, 2026, Squarespace Basic is $19 a month billed yearly or $25 billed monthly, and Core is $29 a month billed yearly or $39 billed monthly. Check Squarespace's pricing page for current prices.",
      answer: (
        <p>
          As of December 3, 2026, Squarespace Basic is $19 a month billed yearly or $25 billed monthly, and Core is $29
          a month billed yearly or $39 billed monthly. Check Squarespace&apos;s pricing page for current prices.
        </p>
      ),
    },
    {
      question: "Is Showit good for real estate photographers?",
      answerText:
        "Showit is a strong choice if a custom design and blogging matter most. Plans start at $22 a month billed yearly without a blog, as of December 3, 2026. Booking, delivery, and payments need other tools.",
      answer: (
        <p>
          Showit is a strong choice if a custom design and blogging matter most. Plans start at $22 a month billed
          yearly without a blog, as of December 3, 2026. Booking, delivery, and payments need other tools.
        </p>
      ),
    },
    {
      question: "Does ShootPortal include a website?",
      answerText:
        "Yes. The business website, portfolio, service area pages, and SEO tools are part of the one ShootPortal plan. There's no website add-on.",
      answer: (
        <p>
          Yes. The business website, portfolio, service area pages, and SEO tools are part of the one ShootPortal plan.
          There&apos;s no website add-on.
        </p>
      ),
    },
    {
      question: "Can I use my own domain with ShootPortal?",
      answerText:
        "Yes. Connect your own domain, and add up to 30 redirects from your old site's page addresses.",
      answer: <p>Yes. Connect your own domain, and add up to 30 redirects from your old site&apos;s page addresses.</p>,
    },
    {
      question: "Does ShootPortal have a blog or online store?",
      answerText:
        "No. ShootPortal websites don't include a blog, and ShootPortal doesn't sell prints or products. If those matter most, Showit, Squarespace, or Wix may fit better.",
      answer: (
        <p>
          No. ShootPortal websites don&apos;t include a blog, and ShootPortal doesn&apos;t sell prints or products. If
          those matter most, Showit, Squarespace, or Wix may fit better.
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
    body: "Six designs, a Book a Shoot button with instant estimates, a page for every town you serve, and the delivery and payments that follow, in one plan.",
    secondaryHref: "/pricing",
    secondaryLabel: "See pricing",
  },
};

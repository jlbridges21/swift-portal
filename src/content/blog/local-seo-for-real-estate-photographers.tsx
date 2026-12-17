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
import { ChecklistCard, DocumentCard } from "@/components/blog/business-diagrams";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { AppScreen, PhoneScreen, TwoSidedScreens } from "@/components/blog/app-screen";

export const article: BlogArticle = {
  slug: "local-seo-for-real-estate-photographers",
  title: "Local SEO for Real Estate Photographers: How to Get Found by Agents in Every Town You Serve",
  seoTitle: "Local SEO for Real Estate Photographers: Step-by-Step",
  description:
    "Local SEO for real estate photographers, step by step: Google Business Profile, a page for every town you serve, reviews, Search Console and a 90-day plan.",
  excerpt:
    "The complete local SEO playbook for real estate and drone photographers: how map and website results work, Google Business Profile, service area pages that aren't thin, reviews, Search Console, and a 90-day plan you can follow.",
  category: "real-estate-photography",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-03",
  updatedAt: "2026-12-16",
  primaryKeyword: "local seo for real estate photographers",
  secondaryKeywords: [
    "local seo for photographers",
    "service area pages",
    "real estate photographer service area pages",
    "google business profile for photographers",
    "real estate photography website seo",
    "google search console for photographers",
    "local business structured data",
    "how to rank as a real estate photographer",
    "NAP consistency",
  ],
  readingMinutes: 18,
  cover: {
    variant: "checklist",
    tint: "teal",
    label: "Local SEO",
    alt: "Illustration of a local SEO checklist with map pins on a teal background",
  },
  quickAnswer: {
    heading: "The short answer",
    points: [
      <>
        <strong>Local SEO for real estate photographers means showing up when an agent searches for a photographer in
        their town.</strong> It has two halves: your Google Business Profile (the map results) and your website (the
        regular results). You need both.
      </>,
      <>
        <strong>Set up your Google Business Profile as a service-area business,</strong> list only the towns you
        really serve, and ask every happy client for a review with a direct link. Never offer anything in return.
      </>,
      <>
        <strong>Give every town you want work in its own page</strong> with the services you sell there, local work,
        reviews, an FAQ and a way to book. One homepage can&apos;t rank in twenty towns.
      </>,
      <>
        <strong>Handle the technical basics</strong> (sitemap, structured data, fast phone pages, one business name and
        phone everywhere) and connect Google Search Console so you can see what&apos;s working.
      </>,
      <>
        <strong>Expect weeks to months, not days.</strong> Nobody can guarantee a ranking. Consistent, useful local
        pages and steady reviews are what move the needle over time.
      </>,
    ],
  },
  intro: (ctx) => (
    <>
      <p>
        I shoot real estate and drone work on the Gulf Coast, and the towns I drive to every week are close together
        but not the same market. An agent listing a condo in Orange Beach doesn&apos;t search for &quot;Pensacola real
        estate photographer.&quot; She searches for a photographer in Orange Beach. If my website only talks about one
        city, I&apos;m invisible in every other town I serve.
      </p>
      <p>
        That&apos;s the whole job of <strong>local SEO for real estate photographers</strong>: making sure that when an
        agent searches for listing photos, drone shots or a walkthrough video in a town you serve, your business is one
        of the answers. This guide walks through it step by step: how local results work, your Google Business Profile,
        service area pages that are actually useful, reviews, the technical basics, Search Console, and a 90-day plan.
        Every claim about Google links to Google&apos;s own documentation.
      </p>
      <p>
        Most of the website side can be done for you. ShootPortal, the software I built for my own business, builds
        your website, publishes a page for every town you pick, handles the technical SEO, and shows your Search
        Console data in one dashboard
        {ctx.trialDays > 0 ? <>, and you can try it free for {ctx.trialDays} days</> : null}. I&apos;ll show where it
        fits as we go, and you can see it on our{" "}
        <SiteLink href="/local-seo-for-photographers">local SEO for photographers</SiteLink> page. Everything else in
        this guide works whatever you build your site on.
      </p>
    </>
  ),
  sections: [
    {
      id: "how-local-search-works",
      title: "How does local SEO work for real estate photographers?",
      tocLabel: "How local search works",
      body: () => (
        <>
          <p>
            When an agent searches &quot;real estate photographer Gulf Breeze,&quot; Google shows two kinds of results.
            The map results (often called the local pack) come from Google Business Profiles. The regular results below
            them come from websites. You can show up in either, and the work for each is different.
          </p>
          <p>
            For the map results, Google&apos;s help page on{" "}
            <Ext href="https://support.google.com/business/answer/7091">improving your local ranking</Ext> says results
            are mainly based on three things: relevance (how well your profile matches the search), distance (how far
            you are from the place in the search), and prominence (how well known your business is, including reviews
            and links). It also says plainly that there&apos;s no way to request or pay for a better local ranking.
          </p>
          <p>
            Distance is the catch for photographers. You can&apos;t move your business to every town you serve. That
            is why the website half matters so much: a strong, useful page about your work in Orange Beach can show up
            in the regular results for Orange Beach searches even when your profile is based twenty miles away.
          </p>
          <ComparisonTable
            caption="The two halves of local SEO for real estate photographers"
            columns={["", "Google Business Profile", "Your website"]}
            rows={[
              ["Where it shows", "Map results and the Business Profile panel", "Regular search results below the map"],
              ["What Google weighs", "Relevance, distance, prominence (reviews count)", "How useful and relevant each page is, plus technical health"],
              ["Best at", "Searches near where you're based", "Searches for each town and service you offer"],
              ["What you control", "Profile details, categories, photos, replies to reviews", "Every page, word, photo and link"],
              ["How many towns it covers well", "Mostly the area near your base", "As many as you build useful pages for"],
            ]}
          />
          <h3>What agents actually type</h3>
          <p>
            Before you build anything, write down the searches you want to show up for. For most real estate
            photographers they follow a few patterns:
          </p>
          <ul>
            <li>
              <strong>Service + town:</strong> &quot;real estate photographer Navarre,&quot; &quot;drone photography
              Orange Beach,&quot; &quot;listing video Gulf Shores.&quot;
            </li>
            <li>
              <strong>Service + near me:</strong> &quot;real estate photographer near me.&quot; Google uses the
              searcher&apos;s location, so this mostly comes down to the map results and your nearby town pages.
            </li>
            <li>
              <strong>Specific deliverables:</strong> &quot;Matterport [town],&quot; &quot;<BlogLink slug="twilight-real-estate-photography">twilight photos</BlogLink>
              [town],&quot; &quot;floor plans for listings [town].&quot;
            </li>
            <li>
              <strong>Your business name:</strong> agents who heard about you at an office meeting and look you up.
              Make sure you own this one first.
            </li>
          </ul>
          <p>
            Every pattern except the last one has a town in it. That is the single biggest reason a photographer
            needs a page per town, not one page that lists twenty towns in a sentence.
          </p>
        </>
      ),
    },
    {
      id: "local-seo-audit",
      title: "Start here: a 20-minute local SEO audit",
      tocLabel: "20-minute audit",
      body: () => (
        <>
          <p>
            Before changing anything, find out where you stand. Open a private browser window (so your own history
            doesn&apos;t skew results) and work through this.
          </p>
          <Steps
            items={[
              {
                title: "Search your business name",
                body: (
                  <>
                    Does your website come up first? Does a Business Profile panel show on the right (or at the top on a
                    phone)? If not, fix this before anything else. Agents who already heard of you can&apos;t find you.
                  </>
                ),
              },
              {
                title: "Search three money searches",
                body: (
                  <>
                    Try &quot;real estate photographer [your main town]&quot; and the same for two towns you want more
                    work in. Note who shows up in the map and in the first five website results, and whether they have a
                    page for that town.
                  </>
                ),
              },
              {
                title: "Check what Google has indexed",
                body: (
                  <>
                    Search <code>site:yourdomain.com</code>. The results are a rough list of your pages Google knows
                    about. If you see only a handful, or old pages you deleted, your sitemap and structure need work.
                  </>
                ),
              },
              {
                title: "Open your site on your phone",
                body: (
                  <>
                    Most agents will. Can you see your work, your services, where you work and a way to book within a few
                    seconds, without pinching and zooming?
                  </>
                ),
              },
              {
                title: "Compare your name and phone",
                body: (
                  <>
                    Look at your website footer, your Google Business Profile, Facebook, Instagram and any directory
                    listings. Write down every version of your business name and phone number you find.
                  </>
                ),
              },
            ]}
          />
          <p>
            Most photographers find the same three gaps: no page for the towns they want work in, a Business Profile
            that was never finished, and no idea whether Google has indexed their site. The rest of this guide fixes
            all three.
          </p>
        </>
      ),
    },
    {
      id: "google-business-profile",
      title: "How to set up Google Business Profile as a real estate photographer",
      tocLabel: "Google Business Profile",
      body: () => (
        <>
          <p>
            You travel to properties, so Google treats you as a service-area business. Its{" "}
            <Ext href="https://support.google.com/business/answer/9157481">service area guidance</Ext> says to remove
            your address from your profile if you don&apos;t serve customers there. You can list up to 20 service
            areas by city or postal code, and the overall area shouldn&apos;t extend more than about two hours of
            driving from where your business is based.
          </p>
          <h3>The setup checklist</h3>
          <ul>
            <li>
              <strong>Name:</strong> your real business name, exactly as it appears on your website and invoices.
              Google&apos;s{" "}
              <Ext href="https://support.google.com/business/answer/3038177">guidelines for representing your business</Ext>{" "}
              say not to add keywords or locations that aren&apos;t part of it. &quot;Coastal Light Media&quot; is fine;
              &quot;Coastal Light Media Best Real Estate Photographer Pensacola&quot; risks suspension.
            </li>
            <li>
              <strong>Categories:</strong> pick the most specific primary category that describes your core service
              (Photographer is the usual starting point), then add a few secondary categories only if they truly fit,
              such as one for aerial or video work if you offer it.
            </li>
            <li>
              <strong>Service areas:</strong> the towns you actually drive to and want work in, not the whole state.
            </li>
            <li>
              <strong>Services:</strong> list each one you sell (listing photos, drone, video, 3D tours, <BlogLink slug="how-to-make-floor-plans-real-estate">floor plans</BlogLink>,
              twilight) with a short description.
            </li>
            <li>
              <strong>Website link:</strong> your homepage, or your Book a Shoot page if you want to send people straight
              to booking.
            </li>
            <li>
              <strong>Photos:</strong> your own work. A few strong exteriors, interiors, aerials and twilights, refreshed
              as you shoot.
            </li>
            <li>
              <strong>Hours and phone:</strong> the number you actually answer, the same one on your website.
            </li>
          </ul>
          <h3>Keep it alive</h3>
          <p>
            A profile you set up once and forget looks abandoned next to a competitor who adds new photos every month.
            Add a few photos from recent shoots, post an update when you add a service, and answer every review. It
            takes ten minutes a month.
          </p>
          <p>
            Our <BlogLink slug="google-business-profile-for-photographers">Google Business Profile for photographers</BlogLink> guide covers verification, posts and photo specs.
          </p>
          <ProductCallout title="Manage your profile and reviews from your SEO dashboard">
            <p>
              ShootPortal&apos;s SEO &amp; Visibility dashboard includes a step-by-step Google Business Profile setup
              guide. Save your review link there and ShootPortal makes a QR code you can download and print for leave-behinds
              and open house tables. Once you connect your Google account and your profile is verified, you can also edit
              your profile details, reply to reviews, add posts and photos, and see how the profile performs without
              leaving ShootPortal.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "reviews",
      title: "How to get more Google reviews from agents (without breaking the rules)",
      tocLabel: "Reviews",
      body: () => (
        <>
          <p>
            Reviews are part of how Google judges prominence, and they&apos;re what a new agent reads before trying you.
            Google&apos;s <Ext href="https://support.google.com/business/answer/3474122">review tips</Ext> suggest
            asking customers through a link or QR code and replying to reviews in a short, personal way. The same page
            says offering incentives, like free or discounted services, in exchange for reviews is prohibited.
          </p>
          <h3>When to ask</h3>
          <p>
            Right after a smooth delivery, when the agent has just opened the photos and is happy. Not a month later in
            a batch email. In my experience, the <BlogLink slug="how-to-get-reviews-from-real-estate-agents">agents who leave reviews</BlogLink> are the ones you ask personally, with the link
            right there, while the listing is still exciting.
          </p>
          <Figure caption="A review request you can adapt. Send it the same day you deliver.">
            <DocumentCard eyebrow="Review request" title="Quick favor?">
              <p>Hi Jordan,</p>
              <p>
                Glad the photos for Seagrove Walk landed well. If you have a minute, a short Google review helps other
                agents find me, and it means a lot to a small business.
              </p>
              <p>Here&apos;s the direct link: [your review link]</p>
              <p>Thanks either way, and good luck with the launch.</p>
            </DocumentCard>
          </Figure>
          <h3>How to reply</h3>
          <p>
            Thank them by name, mention something specific about the shoot (&quot;that sunset over the bay was worth the
            wait&quot;), and keep it short. Don&apos;t paste the same reply on every review, and don&apos;t stuff town
            names into replies. Answer critical reviews calmly and offer to fix the problem offline.
          </p>
          <Callout tone="warning" title="Don't trade discounts for reviews">
            <p>
              &quot;Ten percent off your next shoot for a review&quot; is an incentive, and Google prohibits it. Ask
              honestly, make it easy, and let reviews build at their own pace. The same goes for asking friends who never
              hired you.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "service-area-pages",
      title: "How to build service area pages that help you rank (and aren't doorway pages)",
      tocLabel: "Service area pages",
      body: () => (
        <>
          <p>
            A service area page (also called a city page or town page) is a page on your website for one town you
            serve, such as &quot;Real estate photography in Gulf Breeze, FL.&quot; It&apos;s the main way a
            photographer based in one town can show up for searches in the next one over.
          </p>
          <p>
            Done badly, it&apos;s the same paragraph with a different town name pasted in, and Google has a name for
            that. Its <Ext href="https://developers.google.com/search/docs/essentials/spam-policies">spam policies</Ext>{" "}
            describe doorway abuse, including pages targeted at specific regions or cities that funnel users to one
            page, and scaled content abuse, where many pages are generated mainly to manipulate rankings without adding
            value. The fix isn&apos;t to avoid town pages. It&apos;s to make each one genuinely useful to an agent in
            that town.
          </p>
          <h3>The anatomy of a useful town page</h3>
          <ComparisonTable
            caption="What goes on a real estate photography service area page"
            columns={["Element", "Example", "Why it matters"]}
            rows={[
              ["Title tag", "Real Estate Photography in Gulf Breeze, FL | Coastal Light Media", "What shows in the search result. Service and town first."],
              ["Headline (H1)", "Real estate photography in Gulf Breeze", "Confirms the agent landed on the right page."],
              ["Services you sell there", "Listing photos, drone, video, 3D tours", <>Only what you really offer in that town. No aerials <BlogLink slug="drone-laws-by-state">where you can&apos;t fly</BlogLink>.</>],
              ["Local work", "Three or four recent listings from the area", "Proof you shoot there. Never show addresses or client names."],
              ["Local knowledge", "Waterfront homes, condo towers, HOA rules on drone flights", "The part a copy-and-paste page can't fake."],
              ["Practical details", "Travel fee, turnaround, how scheduling works", "Answers the agent's next question before they ask."],
              ["Reviews and FAQ", "Two short reviews, three local questions", "Trust and more relevant text."],
              ["Book a Shoot", "A button to your request form", "The page exists to start a job, not just to rank."],
            ]}
          />
          <h3>Which towns to include</h3>
          <p>Not every town on the map deserves a page. Sort them into three tiers:</p>
          <ul>
            <li>
              <strong>Tier 1:</strong> towns where you already shoot most weeks. Build these first and make them the
              best pages on your site.
            </li>
            <li>
              <strong>Tier 2:</strong> towns within an easy drive where you want more work. These are the pages that
              grow your business.
            </li>
            <li>
              <strong>Tier 3:</strong> towns you&apos;d drive to for the right job, usually with a travel fee. Worth a
              page if you&apos;ll happily take the shoot.
            </li>
          </ul>
          <p>
            Leave out towns you&apos;d never drive to. A page for a town two hours away sends you agents you&apos;ll turn
            down and adds nothing for anyone.
          </p>
          <h3>A local paragraph you can write in five minutes</h3>
          <p>
            The fastest way to make a template page your own is one short paragraph of real local knowledge. Use this
            pattern: the kind of homes, what agents there need, and one practical detail.
          </p>
          <DocumentCard eyebrow="Local paragraph pattern" title="Real estate photography in Orange Beach">
            <p>
              Most of what I shoot in Orange Beach is Gulf-front condos and canal homes, so I schedule exteriors for the
              light on the water and fly the drone to show the beach access. For condo listings I photograph the
              building amenities too, because buyers ask about the pool and the view from the balcony before they ask
              about the kitchen.
            </p>
          </DocumentCard>
          <p>
            Two or three sentences like that, plus a few photos from the area, turn a page an agent skims past into one
            that tells them you know their market.
          </p>
          <h3>URLs and internal links</h3>
          <p>
            Keep every town page under one folder with a clean address, such as{" "}
            <code>/service-areas/orange-beach-al</code>. Link them all from a Service Areas page (a map helps here),
            link to them from your footer or services page, and link from each town page to your Book a Shoot page.
            Pages that nothing links to are hard for search engines to find and easy for them to ignore.
          </p>
        </>
      ),
    },
    {
      id: "service-areas-in-shootportal",
      title: "Building every town page in minutes instead of weekends",
      tocLabel: "Town pages in ShootPortal",
      body: (ctx) => (
        <>
          <p>
            Writing and designing twenty good town pages by hand takes days, which is why most photographers never
            finish them. This is the part ShootPortal automates.
          </p>
          <ul>
            <li>
              <strong>Pick towns by ZIP code and radius, or by name.</strong> Enter a ZIP and a radius from 10 to 100
              miles, and ShootPortal lists the towns from U.S. Census data, closest first. Tick the ones you serve, or
              add towns by name. Up to 1,000 cities.
            </li>
            <li>
              <strong>Written from a template library, not AI.</strong> Each page&apos;s copy comes from a library of
              sections written for media businesses and mentions only services you sell, with your local portfolio work,
              your testimonials, an FAQ and a Book a Shoot button. Edit any headline, intro or photo, and add your own local
              paragraph.
            </li>
            <li>
              <strong>Local work in one click.</strong> Delivered projects show up as portfolio suggestions. One click
              publishes the photos you choose to your portfolio and the matching city page. Addresses and client names
              are never shown.
            </li>
            <li>
              <strong>A map of your area.</strong> The Service Areas page shows every town you serve with interstates
              and highway numbers labeled, drawn from Census geography, so there are no map fees.
            </li>
          </ul>
          <Figure caption="Real ShootPortal screens: adding every town within 25 miles of a ZIP code (left), and the published Orange Beach page on an agent's phone (right). Demo business with sample data.">
            <TwoSidedScreens
              business="service-areas-search"
              client="phone-site-city"
              clientLabel="What an agent in Orange Beach sees"
            />
          </Figure>
          <Figure caption="Real ShootPortal screen: the Service Areas page with every town on a map, interstates and highway numbers labeled. Demo business.">
            <AppScreen view="site-map" />
          </Figure>
          <InlineCta
            trialDays={ctx.trialDays}
            title="Have a page for every town you serve by tonight"
            body="Enter your ZIP code, tick the towns you want work in, and ShootPortal publishes a page for each, with your services, local work, a map and a Book a Shoot button."
          />
        </>
      ),
    },
    {
      id: "website-pages",
      title: "The rest of your website: homepage, services and portfolio",
      tocLabel: "Homepage, services, portfolio",
      body: () => (
        <>
          <p>
            Town pages do the heavy lifting for local searches, but they sit on top of the rest of your site. A few
            things make the whole website stronger.
          </p>
          <h3>Homepage</h3>
          <p>
            Say what you do and where in the first line agents see: &quot;Real estate photography, drone and video for
            Pensacola and the Alabama coast.&quot; Then show your best work, your services and a Book a Shoot button.
            Your homepage title tag should follow the same pattern: service, main area, business name.
          </p>
          <h3>Services</h3>
          <p>
            Give each main service a clear section or page with what&apos;s included, turnaround and a starting price
            if you publish prices. &quot;Drone photography&quot; and &quot;<BlogLink slug="how-to-make-virtual-tour">3D tours</BlogLink>&quot; are searches in their own
            right. If your services page comes from the same price list as your estimates, it never goes stale.
          </p>
          <h3>Portfolio</h3>
          <p>
            Show recent work that looks like the listings your agents have. Fresh work matters for agents, and a
            <BlogLink slug="real-estate-photography-portfolio">portfolio that grows every month</BlogLink> gives search engines a reason to come back. Use descriptive photo alt text
            (&quot;Aerial of a Gulf-front condo tower at sunset&quot;), never the street address.
          </p>
          <h3>Speed and phones</h3>
          <p>
            Most agents will open your site on a phone between showings. Compress big photos, avoid heavy sliders and
            pop-ups, and test every page on your own phone. Google&apos;s{" "}
            <Ext href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide">SEO starter guide</Ext>{" "}
            is a good plain-language reference for the basics.
          </p>
          <p>
            Choosing where to build all this? Our{" "}
            <BlogLink slug="best-website-builder-for-real-estate-photographers">
              website builder comparison for real estate photographers
            </BlogLink>{" "}
            looks at Squarespace, Wix, Showit and ShootPortal side by side, including how each handles town pages.
          </p>
        </>
      ),
    },
    {
      id: "nap-consistency",
      title: "NAP consistency and local listings: name, address and phone",
      tocLabel: "NAP and listings",
      body: () => (
        <>
          <p>
            NAP stands for name, address and phone. Local SEO guides have long recommended keeping them identical
            everywhere your business appears: your Google Business Profile, your website, social profiles and
            directories. Consistent details help search engines connect every mention back to the same business.
          </p>
          <p>
            If you hide your address as a service-area business, the same idea applies to your name and phone. Pick
            one version of your business name (&quot;Coastal Light Media,&quot; not sometimes &quot;Coastal Light
            Photography LLC&quot;) and one phone number, and use them everywhere. When either changes, update every
            place in the same afternoon.
          </p>
          <h3>Where to list your business</h3>
          <ul>
            <li>
              <Ext href="https://www.bingplaces.com/">Bing Places</Ext>, which can import your Google profile.
            </li>
            <li>
              <Ext href="https://businessconnect.apple.com/">Apple Business Connect</Ext>, for Apple Maps and Siri.
            </li>
            <li>Facebook and <BlogLink slug="instagram-for-real-estate-photographers">Instagram business profiles</BlogLink>, with the same name, phone and website.</li>
            <li>Your local REALTOR&reg; association&apos;s affiliate or vendor directory, if you join as an affiliate.</li>
            <li>Your chamber of commerce and any brokerage preferred-vendor lists you can get on.</li>
          </ul>
          <p>
            The last two matter more than any generic directory. They&apos;re local, they&apos;re about real estate, and
            agents actually look at them.
          </p>
        </>
      ),
    },
    {
      id: "technical-seo",
      title: "Technical SEO for photographers: sitemaps, structured data and indexing",
      tocLabel: "Technical SEO",
      body: () => (
        <>
          <p>
            Technical SEO is the behind-the-scenes work that helps search engines find, read and trust your pages. You
            don&apos;t need to be a developer, but you should know what each piece does.
          </p>
          <ul>
            <li>
              <strong>Sitemap.</strong> A file listing every page on your site and when it last changed. Submit it in
              Search Console so Google knows what exists.
            </li>
            <li>
              <strong>Structured data.</strong> Code that describes the page in a format search engines read: your local
              business, the services you sell, your FAQ, the breadcrumb trail. Google&apos;s{" "}
              <Ext href="https://developers.google.com/search/docs/appearance/structured-data/sd-policies">
                structured data guidelines
              </Ext>{" "}
              say it doesn&apos;t guarantee rich results even when the markup is correct, so treat it as good hygiene,
              not a shortcut.
            </li>
            <li>
              <strong>Canonical URLs.</strong> One official address per page, so the same page at two addresses
              doesn&apos;t compete with itself.
            </li>
            <li>
              <strong>Share images.</strong> The preview image when an agent pastes your link into a text or a post.
              Not a ranking factor, but it makes your links look professional.
            </li>
            <li>
              <strong>Change notifications.</strong> <Ext href="https://www.indexnow.org/">IndexNow</Ext> lets a site
              tell Bing and other participating engines the moment a page changes. Google doesn&apos;t use IndexNow; it
              picks up changes from your sitemap.
            </li>
          </ul>
          <ProductCallout title="All of this is built into every ShootPortal website">
            <p>
              Every ShootPortal website gets a sitemap, canonical URLs, share images, and structured data that describes
              your business, services, FAQs and breadcrumbs. When a page changes, Bing and other IndexNow engines are
              notified within about 10 minutes. Google picks up the change from your sitemap, and if Search Console is
              connected, ShootPortal resubmits the sitemap for you. There are no plugins to install or settings to
              remember.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "search-console",
      title: "How to use Google Search Console to see what's working",
      tocLabel: "Search Console",
      body: () => (
        <>
          <p>
            <Ext href="https://search.google.com/search-console/about">Google Search Console</Ext> is free, and it is
            the most honest way to see whether your local SEO work is doing anything. Verify your domain, submit your
            sitemap, then check four things every few weeks.
          </p>
          <ComparisonTable
            caption="What to look for in Search Console and what to do about it"
            columns={["What you see", "What it means", "What to do"]}
            rows={[
              ["A town page isn't indexed", "Google hasn't added it to search yet", "Make sure it's in your sitemap and linked from your Service Areas page; give it a few weeks; improve thin pages."],
              ["Lots of impressions, few clicks", "You show up but people don't choose you", "Rewrite the title so it names the service and town clearly."],
              ["Average position 8 to 20 for a town", "You're close to page one", "Add local work, a local paragraph and a review to that town page."],
              ["Searches you didn't expect", "Agents look for things you haven't covered", "Add the service to the page, or a question to your FAQ."],
            ]}
          />
          <p>
            Don&apos;t check daily. Positions move around, and a week of noise tells you nothing. Look at 28-day or
            three-month comparisons.
          </p>
          <Figure caption="Real ShootPortal screen: SEO & Visibility lists every published page, including each city page, with index status once Search Console is connected. Demo business, not connected, so no search data is shown.">
            <AppScreen view="seo-pages" />
          </Figure>
          <p>
            In ShootPortal, you connect Search Console from the SEO &amp; Visibility dashboard in a few clicks. It then
            shows clicks, impressions, average position and top searches, index status for every published page, and a
            button to resubmit your sitemap, so you don&apos;t have to dig through Search Console yourself.
          </p>
        </>
      ),
    },
    {
      id: "turn-searches-into-bookings",
      title: "Turn local searches into booked shoots",
      tocLabel: "From search to booking",
      body: () => (
        <>
          <p>
            Getting found is half the job. An agent who lands on your Gulf Breeze page and sees only a contact form
            might fill it in. Or she might hit the back button and call the next photographer in the results. The page
            needs to answer two questions on the spot: what will this cost, and when can you shoot?
          </p>
          <ul>
            <li>
              <strong><BlogLink slug="real-estate-photography-pricing-guide">Show a price fast.</BlogLink></strong> A request form that gives a preliminary estimate from your prices the
              moment the agent submits beats &quot;I&apos;ll get back to you with a quote.&quot;
            </li>
            <li>
              <strong>Price travel by real driving distance.</strong> Town pages bring in work from farther away, so set
              travel fees by driving miles (per mile after some free miles, or by distance tiers, with a maximum fee, above which you quote by hand)
              rather than guessing. Addresses outside your area can require a quote instead.
            </li>
            <li>
              <strong>Decide how much scheduling control you want.</strong> Some photographers let agents pick an open
              time on the spot. Many prefer to offer a few times or propose one. Either is fine; what matters is that
              the agent knows what happens next.
            </li>
          </ul>
          <div className="grid items-center gap-6 sm:grid-cols-[1fr_200px]">
            <p>
              In ShootPortal, every town page has a Book a Shoot button that opens your request form. The agent picks
              services, enters the address, and sees an instant estimate that includes the travel fee by driving
              distance. Instant Booking is optional: turn it on and, after sending the request, the agent picks an open time that already accounts
              for your working hours, buffers, existing shoots, Google or Outlook busy times and the real drive between
              shoots. Leave it off and offer up to three times, or propose one time for the agent to accept. More on
              this in our{" "}
              <BlogLink slug="best-real-estate-photography-booking-software">booking software comparison</BlogLink>{" "}
              and on the <SiteLink href="/photography-booking-software">booking software</SiteLink> page.
            </p>
            <PhoneScreen view="phone-booking-estimate" />
          </div>
        </>
      ),
    },
    {
      id: "timelines",
      title: "How long does local SEO take? A realistic 90-day plan",
      tocLabel: "Timelines and 90-day plan",
      body: () => (
        <>
          <p>
            Google&apos;s{" "}
            <Ext href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide">SEO starter guide</Ext>{" "}
            says some changes take effect in a few hours and others can take several months, and suggests waiting a few
            weeks before judging whether a change worked.
          </p>
          <p>
            For a real estate photographer, new pages usually get indexed within days to weeks, and movement in
            rankings takes weeks to months. A town with one other photographer moves faster than a metro with fifty.
            Nobody can guarantee a ranking, and anyone who does is guessing.
          </p>
          <ChecklistCard
            groups={[
              {
                title: "Week 1: foundations",
                items: [
                  "Run the 20-minute audit above",
                  "Claim or finish your Google Business Profile as a service-area business",
                  "Make your business name and phone identical everywhere",
                  "Connect Google Search Console and submit your sitemap",
                ],
              },
              {
                title: "Weeks 2 to 4: pages",
                items: [
                  "Publish pages for your tier 1 and tier 2 towns",
                  "Add a local paragraph and local work to each tier 1 page",
                  "Link every town page from a Service Areas page",
                  "Send a review link with every delivery",
                ],
              },
              {
                title: "Months 2 to 3: improve",
                items: [
                  "Check index status for every town page",
                  "Rewrite titles on pages with impressions but few clicks",
                  "Add new local work to the matching town page as you shoot",
                  "Reply to every review and add photos to your profile monthly",
                ],
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "mistakes",
      title: "Local SEO mistakes real estate photographers make",
      tocLabel: "Mistakes to avoid",
      body: () => (
        <>
          <ul>
            <li>
              <strong>One page listing twenty towns.</strong> &quot;Serving Pensacola, Gulf Breeze, Navarre,
              Milton...&quot; in a footer won&apos;t rank for any of them.
            </li>
            <li>
              <strong>Copy-and-paste town pages.</strong> The same text with a new town name is what Google&apos;s spam
              policies describe. Add services, work and knowledge that are true for that town.
            </li>
            <li>
              <strong>Keywords in your Business Profile name.</strong> It can get your profile suspended.
            </li>
            <li>
              <strong>Pages for towns you won&apos;t serve.</strong> They bring in agents you&apos;ll disappoint.
            </li>
            <li>
              <strong>Showing client addresses.</strong> Portfolio and town pages should never show the street
              address or the client&apos;s name.
            </li>
            <li>
              <strong>Buying reviews or trading discounts for them.</strong> Prohibited, and it can cost you every
              review you have.
            </li>
            <li>
              <strong>Never checking Search Console.</strong> Without it you&apos;re guessing whether any of this works.
            </li>
            <li>
              <strong>A page with no way to book.</strong> Every page should end in a Book a Shoot button or a clear
              next step.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "shootportal",
      title: "Local SEO in ShootPortal: what's done for you and what's still yours",
      tocLabel: "In ShootPortal",
      body: (ctx) => (
        <>
          <p>
            ShootPortal is all-in-one software for real estate photographers, drone pilots and videographers. The
            website, town pages and SEO tools are part of the one plan
            {ctx.studioMonthly ? <> ({ctx.studioMonthly} a month)</> : null}, alongside booking, delivery and payments.
            Here is an honest split of the work.
          </p>
          <ComparisonTable
            caption="Local SEO tasks: what ShootPortal does and what you do"
            columns={["Task", "ShootPortal", "You"]}
            rows={[
              ["Business website", "Built during setup in one of six designs, live at your ShootPortal address right away; connect your own domain", "Pick a design, add your best work"],
              ["A page per town", "Towns from a ZIP and radius or by name, up to 1,000; copy from a written template library", "Choose towns; add a local paragraph to your best ones"],
              ["Local work on pages", "Delivered projects suggested; one click publishes to the portfolio and city page", "Choose the photos"],
              ["Technical SEO", "Sitemap, canonical URLs, share images, structured data, IndexNow notifications", "Nothing"],
              ["Search Console", "Clicks, impressions, positions, top searches and index status in one dashboard", "Connect it once"],
              ["Google Business Profile", "Setup guide, review link and printable QR code; once connected, edit the profile, reply to reviews, add posts and photos, and see performance", "Create and verify the profile on Google, then connect it"],
              ["Reviews", "QR code and saved link to share", "Ask every happy client"],
              ["Booking from the page", "Book a Shoot with instant estimate and driving-distance travel fees; Instant Booking if you want it", "Set your prices and scheduling rules"],
            ]}
            highlightColumn={1}
          />
          <Figure caption="Real ShootPortal screen: the SEO & Visibility overview with the website status, a setup checklist, recommended actions and website health. Demo business.">
            <AppScreen view="seo-overview" />
          </Figure>
          <Callout tone="tip" title="Template pages get better with you in them">
            <p>
              Template copy is a solid starting point, and ShootPortal suggests which pages would benefit most from a
              personal touch. A sentence or two of your own local knowledge and recent work from that town makes each
              page more useful to agents. Up to 1,000 cities is a limit, not a goal: start with the towns you really
              want work in.
            </p>
          </Callout>
          <p>
            Switching from another website? Connect your existing domain and add up to 30 redirects from your old page
            addresses, so links and bookmarks keep working. Our{" "}
            <SiteLink href="/real-estate-photography-website">real estate photography website</SiteLink> page shows the
            six designs.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Put your business on the map, town by town"
            body={
              <>
                Publish your website, add the towns you serve from a ZIP code and radius, connect Search Console, and let
                every page send agents to your Book a Shoot form. Clients never need an account to book or pay.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "summary",
      title: "Local SEO for real estate photographers: the short version",
      tocLabel: "Summary",
      body: () => (
        <>
          <KeyTakeaways
            items={[
              "Local SEO has two halves: your Google Business Profile for the map and your website for everything else.",
              "Set up as a service-area business, keep your name and phone identical everywhere, and list only towns you serve.",
              "Ask for reviews with a direct link right after delivery, reply to every one, and never offer incentives.",
              "Give each town you want work in its own useful page: real services, local work, local knowledge and a way to book.",
              "Handle the technical basics, connect Search Console, and judge results over months, not days.",
              "Make every page end in a booking, with a price the agent can see right away.",
            ]}
          />
          <p>
            Search is one channel among several. For office meetings, outreach and referrals, read{" "}
            <BlogLink slug="how-to-get-real-estate-photography-clients">how to get real estate photography clients</BlogLink>
            . And once agents are booking, property websites that carry your credit put your work in front of every
            buyer; see{" "}
            <BlogLink slug="how-to-sell-property-websites-to-agents">how to sell property websites to agents</BlogLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is local SEO for real estate photographers?",
      answerText:
        "It's the work that helps your business show up when agents search for a photographer in a town you serve. It has two halves: your Google Business Profile, which drives the map results, and your website, especially a useful page for each town, which drives the regular results.",
      answer: (
        <p>
          It&apos;s the work that helps your business show up when agents search for a photographer in a town you serve.
          It has two halves: your Google Business Profile, which drives the map results, and your website, especially a
          useful page for each town, which drives the regular results.
        </p>
      ),
    },
    {
      question: "Do real estate photographers need a Google Business Profile?",
      answerText:
        "Yes. It's the main way to appear in Google's map results for local searches. Set it up as a service-area business, remove your address if you don't serve clients there, and list up to 20 service areas by city or postal code.",
      answer: (
        <p>
          Yes. It&apos;s the main way to appear in Google&apos;s map results for local searches. Set it up as a
          service-area business, remove your address if you don&apos;t serve clients there, and list up to 20 service
          areas by city or postal code.
        </p>
      ),
    },
    {
      question: "Are service area pages bad for SEO?",
      answerText:
        "Not when they're useful. Google's spam policies warn against doorway pages and pages generated at scale without value. A page with the services you really offer in that town, local work, practical details, reviews and a way to book is a different thing.",
      answer: (
        <p>
          Not when they&apos;re useful. Google&apos;s spam policies warn against doorway pages and pages generated at
          scale without value. A page with the services you really offer in that town, local work, practical details,
          reviews and a way to book is a different thing.
        </p>
      ),
    },
    {
      question: "How many service area pages should a photographer have?",
      answerText:
        "One for each town where you already work or want more work and would happily drive. For most solo photographers that's somewhere between a handful and a few dozen. Start with the towns you shoot in most and add more as you take jobs there.",
      answer: (
        <p>
          One for each town where you already work or want more work and would happily drive. For most solo
          photographers that&apos;s somewhere between a handful and a few dozen. Start with the towns you shoot in most
          and add more as you take jobs there.
        </p>
      ),
    },
    {
      question: "How long does local SEO take for a photographer?",
      answerText:
        "New pages are usually indexed within days to weeks, and rankings move over weeks to months. Google says some changes take effect in hours and others take several months. It depends on your market and competition, and no one can guarantee a ranking.",
      answer: (
        <p>
          New pages are usually indexed within days to weeks, and rankings move over weeks to months. Google says some
          changes take effect in hours and others take several months. It depends on your market and competition, and no
          one can guarantee a ranking.
        </p>
      ),
    },
    {
      question: "Can I offer a discount for Google reviews?",
      answerText:
        "No. Google's review guidance says offering incentives, like free or discounted services, in exchange for reviews is prohibited. Share a direct review link or QR code right after delivery instead.",
      answer: (
        <p>
          No. Google&apos;s review guidance says offering incentives, like free or discounted services, in exchange for
          reviews is prohibited. Share a direct review link or QR code right after delivery instead.
        </p>
      ),
    },
    {
      question: "Does ShootPortal use AI to write city pages?",
      answerText:
        "No. City pages are assembled from a library of copy written for media businesses and mention only the services you sell, plus your local portfolio work, your testimonials, an FAQ and a Book a Shoot button. You can edit any headline, intro or photo.",
      answer: (
        <p>
          No. City pages are assembled from a library of copy written for media businesses and mention only the
          services you sell, plus your local portfolio work, your testimonials, an FAQ and a Book a Shoot button. You can edit any
          headline, intro or photo.
        </p>
      ),
    },
    {
      question: "Does ShootPortal manage my Google Business Profile?",
      answerText:
        "Yes, once you connect it. You create and verify the profile on Google, then connect your Google account in ShootPortal's SEO & Visibility dashboard. From there you can edit your profile details, reply to reviews, add posts and photos, and see performance. Before you connect, ShootPortal gives you a step-by-step setup guide, a place to save your review link and a printable QR code.",
      answer: (
        <p>
          Yes, once you connect it. You create and verify the profile on Google, then connect your Google account in
          ShootPortal&apos;s SEO &amp; Visibility dashboard. From there you can edit your profile details, reply to
          reviews, add posts and photos, and see performance. Before you connect, ShootPortal gives you a step-by-step
          setup guide, a place to save your review link and a printable QR code.
        </p>
      ),
    },
  ],
  related: [
    "best-website-builder-for-real-estate-photographers",
    "how-to-get-real-estate-photography-clients",
    "best-real-estate-photography-booking-software",
  ],
  cta: {
    title: "Get found in every town you serve",
    body: "A website in six designs, a page for every town from a ZIP code and radius, technical SEO handled, Search Console in one dashboard, and a Book a Shoot button on every page.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

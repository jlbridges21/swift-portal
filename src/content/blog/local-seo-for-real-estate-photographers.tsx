import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  KeyTakeaways,
  SiteLink,
} from "@/components/blog/article-parts";
import { ChecklistCard } from "@/components/blog/business-diagrams";
import { BestFitPanel, ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

export const article: BlogArticle = {
  slug: "local-seo-for-real-estate-photographers",
  title: "Local SEO for Real Estate Photographers: Service Area Pages, Google Business Profile, and Reviews",
  seoTitle: "Local SEO for Real Estate Photographers",
  description:
    "Local SEO for real estate photographers: useful service area pages, Google Business Profile and reviews, NAP consistency, Search Console, and timelines.",
  excerpt:
    "A plain guide to getting found by agents searching in your area: service area pages that are actually useful, a service-area Google Business Profile, honest review requests, Search Console, and what to expect on timing.",
  category: "real-estate-photography",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-03",
  updatedAt: "2026-12-03",
  primaryKeyword: "local seo for real estate photographers",
  secondaryKeywords: [
    "real estate photographer service area pages",
    "google business profile for photographers",
    "service area business",
    "photography reviews",
    "NAP consistency",
    "google search console for photographers",
    "local business structured data",
  ],
  readingMinutes: 11,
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
        <strong>Local SEO has two halves:</strong> your Google Business Profile (the map results) and your website
        (the regular results). Work on both.
      </>,
      <>
        <strong>Set up your profile as a service-area business,</strong> list the towns you really serve, and ask
        every happy client for a review with a direct link, never with an incentive.
      </>,
      <>
        <strong>Build service area pages that help someone in that town:</strong> real local work, the services you
        offer there, and practical details. Thin copy-and-paste pages can hurt more than help.
      </>,
      <>
        <strong>Keep your name and phone the same everywhere,</strong> connect Google Search Console, and use
        structured data.
      </>,
      <>
        <strong>Expect weeks to months, not days.</strong> Results depend on your market, and nobody can guarantee a
        ranking.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        When an agent needs a photographer in a town they don&apos;t usually work, or a new agent needs their first
        one, many of them search. &quot;Real estate photographer near me.&quot; &quot;Drone photography
        [town].&quot; The photographers who show up are the ones who look local, look active, and have a website that
        answers the question.
      </p>
      <p>
        This guide covers <strong>local SEO for real estate photographers</strong> in practical terms: how local
        search works, how to set up Google Business Profile, how to build service area pages that aren&apos;t thin,
        and what results to expect. Where we cite Google, the link goes to Google&apos;s own documentation.
      </p>
      <p>
        At the end, we show how ShootPortal, our product, handles the website side with city pages and an SEO
        dashboard, and what it doesn&apos;t do. You can also see it on our{" "}
        <SiteLink href="/local-seo-for-photographers">local SEO for photographers</SiteLink> page.
      </p>
    </>
  ),
  sections: [
    {
      id: "how-local-search-works",
      title: "How local search works for photographers",
      tocLabel: "How local search works",
      body: () => (
        <>
          <p>
            Google shows local results in two places. The map results come from Google Business Profiles. The regular
            results below come from websites. A real estate photographer can show up in either, and the work for each
            is different.
          </p>
          <p>
            For the map results, Google&apos;s help page on{" "}
            <Ext href="https://support.google.com/business/answer/7091">improving your local ranking</Ext> says
            results are mainly based on relevance, distance, and how well known the business is. It also says more
            reviews and positive ratings can help, and that there&apos;s no way to request or pay for a better local
            ranking.
          </p>
          <ComparisonTable
            caption="The two halves of local SEO for real estate photographers"
            columns={["", "Google Business Profile", "Your website"]}
            rows={[
              ["Where it shows", "Map results and the Business Profile panel", "Regular search results"],
              ["What helps", "Complete profile, accurate service areas, reviews", "Useful pages per service and town, fast pages, structured data"],
              ["What you control", "Profile details, photos, replies to reviews", "Every word, page, and link"],
            ]}
          />
        </>
      ),
    },
    {
      id: "google-business-profile",
      title: "Google Business Profile for real estate photographers",
      tocLabel: "Google Business Profile",
      body: () => (
        <>
          <p>
            You travel to properties, so Google treats you as a service-area business. Its{" "}
            <Ext href="https://support.google.com/business/answer/9157481">service area guidance</Ext> says to remove
            your address from your profile if you don&apos;t serve customers there. You can list up to 20 service
            areas by city or postal code, and the overall area shouldn&apos;t be more than about two hours of driving
            from where your business is based.
          </p>
          <h3>The basics</h3>
          <ul>
            <li>Use your real business name. Don&apos;t add keywords or town names that aren&apos;t part of it.</li>
            <li>Choose the most specific categories that describe what you do.</li>
            <li>Add your website, phone number, hours, and services.</li>
            <li>Upload your own work: a few strong exteriors, interiors, and aerials.</li>
            <li>List the towns you actually travel to, not every town in the state.</li>
          </ul>
          <h3>Reviews</h3>
          <p>
            Google&apos;s{" "}
            <Ext href="https://support.google.com/business/answer/3474122">review tips</Ext> suggest asking customers
            to leave a review through a link or QR code, and replying to reviews in a short, personal way. The same
            page says offering incentives, like free or discounted services, in exchange for reviews is strictly
            prohibited.
          </p>
          <p>
            The best time to ask is right after a smooth delivery. Send the direct link with the delivery or the
            receipt, so leaving a review takes the agent a minute. Reply to every review, and don&apos;t copy the same
            thank-you each time.
          </p>
          <Callout tone="warning" title="Don't trade discounts for reviews">
            <p>
              &quot;Ten percent off your next shoot for a review&quot; is an incentive. Ask honestly, make it easy, and
              let reviews come at their own pace.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "service-area-pages",
      title: "Service area pages done well",
      tocLabel: "Service area pages",
      body: () => (
        <>
          <p>
            A service area page is a page on your website for one town you serve, such as &quot;Real estate
            photography in Gulf Breeze.&quot; Done well, it helps an agent in that town see that you work there and
            what you offer. Done badly, it&apos;s the same paragraph with a different town name pasted in.
          </p>
          <p>
            Google&apos;s{" "}
            <Ext href="https://developers.google.com/search/docs/essentials/spam-policies">spam policies</Ext> describe
            doorway abuse, including pages targeted at specific regions or cities that funnel users to one page, and
            scaled content abuse, where many pages are generated mainly to manipulate rankings without adding value.
            The fix isn&apos;t to avoid town pages. It&apos;s to make each one useful.
          </p>
          <h3>What makes a town page useful</h3>
          <ul>
            <li>
              <strong>Real local work.</strong> Photos from listings you shot in or near that town (without the
              address or client name).
            </li>
            <li>
              <strong>The services you really offer there.</strong> If you don&apos;t fly drones in a town because of
              airspace, don&apos;t list aerials for it.
            </li>
            <li>
              <strong>Practical details.</strong> Travel fees, typical turnaround, and how to book.
            </li>
            <li>
              <strong>Local knowledge.</strong> A sentence or two about the homes you shoot there: waterfront, new
              construction, historic districts, condos.
            </li>
            <li>
              <strong>An FAQ and reviews</strong> that answer the questions agents ask.
            </li>
          </ul>
          <h3>Which towns to include</h3>
          <p>
            Start with the towns where you already work and want more work. Add towns as you shoot there. A page for a
            town you&apos;d never drive to sends the wrong agents your way and adds nothing for anyone.
          </p>
        </>
      ),
    },
    {
      id: "nap-consistency",
      title: "NAP consistency: name, address, and phone",
      tocLabel: "NAP consistency",
      body: () => (
        <>
          <p>
            NAP stands for name, address, and phone. Local SEO guides have long recommended keeping them identical
            everywhere your business appears: your Google Business Profile, your website, social profiles, and
            directories.
          </p>
          <p>
            If you hide your address as a service-area business, the same idea applies to your name and phone. Pick
            one version of your business name (&quot;Coastal Light Media,&quot; not sometimes &quot;Coastal Light
            Photography LLC&quot;) and one phone number, and use them everywhere. When you change either, update every
            place at once.
          </p>
        </>
      ),
    },
    {
      id: "search-console",
      title: "Google Search Console and structured data",
      tocLabel: "Search Console and structured data",
      body: () => (
        <>
          <h3>Search Console</h3>
          <p>
            <Ext href="https://search.google.com/search-console/about">Google Search Console</Ext> is free. It shows
            which searches your site appears for, how many people click, your average position, and whether Google has
            indexed each page. Verify your domain, submit your sitemap, and check it every few weeks. It&apos;s the most
            honest way to see whether your local SEO work is doing anything.
          </p>
          <h3>Structured data</h3>
          <p>
            Structured data is code that tells search engines what a page is about, such as a local business, a
            service, or an FAQ. It helps search engines understand your site. Google is clear in its{" "}
            <Ext href="https://developers.google.com/search/docs/appearance/structured-data/sd-policies">
              structured data guidelines
            </Ext>{" "}
            that it doesn&apos;t guarantee your structured data will show up in search results, even when it&apos;s
            correct. Treat it as good hygiene, not a shortcut.
          </p>
        </>
      ),
    },
    {
      id: "timelines",
      title: "Realistic timelines for local SEO",
      tocLabel: "Timelines",
      body: () => (
        <>
          <p>
            Google&apos;s{" "}
            <Ext href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide">SEO starter guide</Ext>{" "}
            says some changes take effect in a few hours and others can take several months, and suggests waiting a
            few weeks before judging whether a change worked.
          </p>
          <p>
            For a real estate photographer, that usually means new pages get indexed within days to weeks, and any
            movement in rankings takes weeks to months. How long depends on your market: a town with one other
            photographer is different from a metro with fifty. Nobody can guarantee a ranking, and anyone who does is
            guessing.
          </p>
          <ChecklistCard
            groups={[
              {
                title: "First week",
                items: [
                  "Set up or claim your Google Business Profile as a service-area business",
                  "Make your name and phone identical everywhere",
                  "Connect Google Search Console and submit your sitemap",
                ],
              },
              {
                title: "First month",
                items: [
                  "Publish pages for the towns you actually serve",
                  "Add local portfolio work and a local sentence to each",
                  "Send a review link with every delivery",
                ],
              },
              {
                title: "Ongoing",
                items: [
                  "Add new local work as you shoot it",
                  "Reply to every review",
                  "Check Search Console every few weeks",
                ],
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "shootportal",
      title: "Local SEO in ShootPortal",
      tocLabel: "In ShootPortal",
      body: (ctx) => (
        <>
          <p>
            ShootPortal handles the website side of local SEO as part of the one plan. Here&apos;s what it does.
          </p>
          <ul>
            <li>
              <strong>City pages from a ZIP code and radius.</strong> Enter a ZIP code and a radius from 10 to 100
              miles, and ShootPortal lists the towns from U.S. Census data, closest first. Pick the ones you want, or
              add towns by name. Up to 1,000 cities.
            </li>
            <li>
              <strong>Written from a template library, not AI.</strong> Each page&apos;s copy comes from a library of
              written sections and mentions only services you sell, with local portfolio work, reviews, an FAQ, and
              Book a Shoot.
            </li>
            <li>
              <strong>Local work in one click.</strong> Delivered projects show up as suggestions, and one click
              publishes the photos you choose to your portfolio and the matching city page. Addresses and client names
              are never shown.
            </li>
            <li>
              <strong>A map of your area</strong> with interstates and highway numbers, drawn on the server with no
              map fees.
            </li>
            <li>
              <strong>Technical SEO built in.</strong> Sitemap, canonical URLs, and structured data (ProfessionalService,
              Service, FAQPage, BreadcrumbList). IndexNow notifies Bing and other engines when pages change; Google
              reads your sitemap.
            </li>
            <li>
              <strong>SEO &amp; Visibility dashboard.</strong> A checklist, website health, and every published page.
              Connect Search Console to see clicks, impressions, average position, top searches, and index status per
              page, and resubmit your sitemap.
            </li>
          </ul>
          <Figure caption="Real ShootPortal screen: a business website built in ShootPortal, with Book a Shoot. Service area pages link from the same site.">
            <AppScreen view="business-website" />
          </Figure>
          <ProductCallout title="Google Business Profile: a guide, not management">
            <p>
              ShootPortal gives you a step-by-step Google Business Profile setup guide and a review link with a QR
              code. It doesn&apos;t manage your profile for you. You set it up and update it on Google.
            </p>
          </ProductCallout>
          <BestFitPanel
            heading="Where ShootPortal fits for local SEO"
            fits={[
              { who: "You want a page for each town without writing them all", why: "Pick towns by ZIP and radius, and each page is assembled from services you actually sell." },
              { who: "You want local SEO tied to your booking", why: "Every city page has Book a Shoot, which opens your request form with an instant estimate." },
            ]}
            notFor={[
              "You expect guaranteed rankings. No tool can promise that.",
              "You want someone to manage your Google Business Profile for you.",
              "You serve areas outside the U.S. (town lists come from U.S. Census data).",
            ]}
          />
          <Callout tone="tip" title="Pages still get better with you in them">
            <p>
              Template pages are a starting point. Adding a sentence or two of your own local knowledge and recent
              work from that town makes each page more useful. Up to 1,000 cities is a limit, not a goal.
            </p>
          </Callout>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Put your business on the map, town by town"
            body={
              <>
                Publish your website, add the towns you serve from a ZIP code and radius, and connect Search Console to
                see what&apos;s getting found.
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
              "Work on both your Google Business Profile and your website.",
              "Set up as a service-area business and list only towns you really serve.",
              "Ask for reviews with a direct link, reply to them, and never offer incentives.",
              "Make each town page useful with real local work and practical details.",
              "Keep your business name and phone identical everywhere.",
              "Use Search Console to see what's working, and give it weeks to months.",
            ]}
          />
          <p>
            Local search is one channel among several. For in-person and referral strategies, read{" "}
            <BlogLink slug="how-to-get-real-estate-photography-clients">how to get real estate photography clients</BlogLink>
            . If you&apos;re choosing where to build your site, see our{" "}
            <BlogLink slug="best-website-builder-for-real-estate-photographers">website builder comparison</BlogLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do real estate photographers need a Google Business Profile?",
      answerText:
        "It's one of the main ways to appear in Google's map results for local searches. Set it up as a service-area business, remove your address if you don't serve clients there, and list up to 20 service areas.",
      answer: (
        <p>
          It&apos;s one of the main ways to appear in Google&apos;s map results for local searches. Set it up as a
          service-area business, remove your address if you don&apos;t serve clients there, and list up to 20 service
          areas.
        </p>
      ),
    },
    {
      question: "Are service area pages bad for SEO?",
      answerText:
        "Not when they're useful. Google's spam policies warn against doorway pages and pages generated at scale without value. Pages with real local work, the services you offer there, and practical details are a different thing.",
      answer: (
        <p>
          Not when they&apos;re useful. Google&apos;s spam policies warn against doorway pages and pages generated at
          scale without value. Pages with real local work, the services you offer there, and practical details are a
          different thing.
        </p>
      ),
    },
    {
      question: "How long does local SEO take for a photographer?",
      answerText:
        "Usually weeks to months. Google says some changes take effect in hours and others take several months. It depends on your market and competition, and no one can guarantee a ranking.",
      answer: (
        <p>
          Usually weeks to months. Google says some changes take effect in hours and others take several months. It
          depends on your market and competition, and no one can guarantee a ranking.
        </p>
      ),
    },
    {
      question: "Can I offer a discount for Google reviews?",
      answerText:
        "No. Google's review guidance says offering incentives, like free or discounted services, in exchange for reviews is prohibited. Share a direct review link or QR code instead.",
      answer: (
        <p>
          No. Google&apos;s review guidance says offering incentives, like free or discounted services, in exchange for
          reviews is prohibited. Share a direct review link or QR code instead.
        </p>
      ),
    },
    {
      question: "Does ShootPortal manage my Google Business Profile?",
      answerText:
        "No. ShootPortal gives you a step-by-step setup guide and a review link with a QR code. You manage the profile itself on Google.",
      answer: (
        <p>
          No. ShootPortal gives you a step-by-step setup guide and a review link with a QR code. You manage the profile
          itself on Google.
        </p>
      ),
    },
    {
      question: "Does ShootPortal use AI to write city pages?",
      answerText:
        "No. City pages are assembled from a library of written copy and mention only the services you sell, plus your local work, reviews, and FAQ.",
      answer: (
        <p>
          No. City pages are assembled from a library of written copy and mention only the services you sell, plus
          your local work, reviews, and FAQ.
        </p>
      ),
    },
  ],
  related: [
    "how-to-get-real-estate-photography-clients",
    "best-website-builder-for-real-estate-photographers",
    "how-to-start-real-estate-photography-business",
  ],
  cta: {
    title: "A page for every town you serve, tied to your booking form",
    body: "City pages from a ZIP code and radius, a map of your area, structured data, and an SEO dashboard with Search Console, all in the one plan.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, Figure, SiteLink, Steps } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

// Official sources checked December 16, 2026.
const FAA_COMMERCIAL = "https://www.faa.gov/uas/commercial_operators";
const GBP_GUIDELINES = "https://support.google.com/business/answer/3038177";

export const article: BlogArticle = {
  slug: "how-to-get-drone-photography-clients",
  title: "How to get drone clients: 12 channels that work for drone photography businesses",
  seoTitle: "How to Get Drone Clients: 12 Channels That Work",
  description:
    "Flying for clients needs an FAA Remote Pilot Certificate, so start there. Then work these 12 client channels, from agents to roofers, with a 30-day plan.",
  excerpt:
    "Drone clients come from a short list of buyers who need aerials over and over: real estate agents, builders, roofers, construction firms, golf courses, resorts and event videographers. This guide ranks 12 channels, shows the first move for each, and gives a 30-day plan to land your first repeat clients.",
  category: "getting-clients",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-19",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "how to get drone clients",
  secondaryKeywords: [
    "how to get drone photography clients",
    "find drone pilot jobs",
    "drone business marketing",
    "how to market a drone business",
    "drone photography clients",
    "get clients for drone services",
    "drone real estate clients",
  ],
  readingMinutes: 7,
  cover: {
    variant: "drone",
    tint: "emerald",
    label: "Getting Clients",
    alt: "Illustration of a drone on an emerald background",
  },
  quickAnswer: {
    heading: "How do you get drone clients?",
    points: [
      <>
        <strong>Sell to repeat buyers first:</strong> real estate agents, builders, roofers, construction firms, golf
        courses and resorts need aerials again and again.
      </>,
      <>
        <strong>Pitch with a sample, not a rate card:</strong> fly one property or site, then show the owner the result.
      </>,
      <>
        <strong>Network where buyers already are:</strong> brokerage meetings, builder associations, golf clubs and
        chambers of commerce.
      </>,
      <>
        <strong>Build inbound:</strong> a Google Business Profile, a website with town pages and an instant quote, and
        reviews from every happy client.
      </>,
      <>
        <strong>Be legal before you sell:</strong> the FAA requires a Remote Pilot Certificate to fly for business.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>How to get drone clients</strong> comes down to two things: pitch the businesses that buy aerials over
        and over (agents, builders, roofers, construction firms, golf courses, resorts), and make it easy for people
        searching locally to find you, see your work and get a price. A client who books every month keeps your
        calendar fuller than a string of one-off jobs.
      </p>
      <p>
        My own first agent clients didn&apos;t come from ads. I was working at a golf course, got to know the golfers,
        and several of them were real estate agents. I flew 18-hole flyovers for that course, and the course later hired
        me again for more flyovers plus a 360 tour. Relationships first, then a portfolio people could see. Here are the
        12 channels that work, in the order I&apos;d try them.
      </p>
    </>
  ),
  sections: [
    {
      id: "before-you-pitch",
      title: "What do you need before you look for drone clients?",
      tocLabel: "Before you pitch",
      body: () => (
        <>
          <p>
            Three things, because clients will ask. First, your certificate: the FAA says that to fly a drone under 55
            pounds <Ext href={FAA_COMMERCIAL}>for work or business under Part 107</Ext>, you pass the knowledge test and
            get a Remote Pilot Certificate. If you don&apos;t have one yet, start with{" "}
            <BlogLink slug="how-to-get-part-107-license">how to get your Part 107 license</BlogLink>. I passed with a 92
            after one to two weeks of study; 70 is the passing score.
          </p>
          <p>
            Second, liability insurance: builders, property managers and commercial clients often ask for a certificate
            of insurance before you fly their site. Our guide to{" "}
            <BlogLink slug="drone-insurance-for-business">drone insurance for business</BlogLink> covers the options.
          </p>
          <p>
            Third, a short portfolio: six to ten aerial photos and one 60-second video, ideally of the property types you
            want to sell to. Fly a friend&apos;s house, a church or a local business for free to fill the gaps, with
            permission and within the rules.
          </p>
          <Callout tone="note" title="Rules change">
            <p>
              FAA requirements, airspace authorizations and local rules change. Check the FAA&apos;s Part 107 pages before
              each new type of job, especially near airports, over people or <BlogLink slug="part-107-night-flying-rules">at night</BlogLink>.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "channels",
      title: "Where do drone clients come from? 12 channels ranked",
      tocLabel: "12 client channels",
      body: () => (
        <>
          <ComparisonTable
            caption="Drone client channels, roughly in order of how quickly they repeat"
            columns={["#", "Channel", "Who buys", "First move"]}
            rows={[
              ["1", "Real estate agents", "Listing agents, teams", "Fly a current listing free and send the agent the photos"],
              ["2", "Home builders", "Builders, developers, land sellers", "Offer progress aerials plus a finished-home set"],
              ["3", "Roofers and contractors", "Roofing, solar, gutter companies", "Show a roof inspection image set with measurements noted"],
              ["4", "Construction progress", "General contractors, owners", "Pitch a monthly flight from the same angles"],
              ["5", "Golf courses and resorts", "Course managers, resort marketing", "Offer hole-by-hole flyovers for their website"],
              ["6", "Vacation rentals and hotels", "Rental managers, hotel marketing", "Pitch aerials that show the beach, pool or view"],
              ["7", "Commercial real estate", "CRE brokers, property managers", "Show site, access and neighborhood context shots"],
              ["8", "Videographers and photographers", "Wedding and event shooters without a drone", "Offer aerial clips as a subcontractor"],
              ["9", "Local businesses and venues", "Marinas, farms, wedding venues, chambers", "Join the chamber and offer a member rate"],
              ["10", "Google Business Profile", "Anyone searching nearby", "Set up a service-area profile and ask for reviews"],
              ["11", "Your website and town pages", "Searchers in each town you serve", "One page per town plus an instant quote"],
              ["12", "Referrals and repeat clients", "Your happy clients", "Ask after every delivery; reward referrals"],
            ]}
          />
          <p>
            Channels 1 to 7 are outbound: you go to them. Channels 10 to 12 are inbound and take months to build, so start
            them on day one and let them compound while you pitch.
          </p>
        </>
      ),
    },
    {
      id: "real-estate-and-builders",
      title: "How do you get real estate agents and builders to hire a drone pilot?",
      tocLabel: "Agents and builders",
      body: () => (
        <>
          <p>
            Agents are the most frequent buyers, because every listing is a new job. The pitch that works is a sample:
            find a listing with no aerials, ask the agent if you can fly it, and send the finished set. If they like it,
            they have a reason to call you for the next one. Our guide on{" "}
            <BlogLink slug="how-to-get-real-estate-photography-clients">how to get real estate photography clients</BlogLink>{" "}
            has the full outreach playbook, and the{" "}
            <BlogLink slug="cold-email-templates-real-estate-agents">cold email templates for agents</BlogLink> give you
            the wording.
          </p>
          <p>
            In my market, the Gulf Coast of Alabama, the selling points are the beach, the water views and where a condo
            sits relative to the shore. Find the feature your area sells and lead with it. For agents, offer aerials as <BlogLink slug="how-to-upsell-real-estate-agents">an
            add-on</BlogLink> to ground photos too, so they don&apos;t have to coordinate two vendors.
          </p>
          <p>
            Builders buy differently: they want progress photos for lenders and marketing, then a finished-home set. One
            builder can mean a flight per phase on every lot. See{" "}
            <BlogLink slug="construction-drone-photography">construction drone photography</BlogLink> for pricing and
            deliverables.
          </p>
        </>
      ),
    },
    {
      id: "niche-buyers",
      title: "Which niche clients pay well for drone work?",
      tocLabel: "Niche buyers",
      body: () => (
        <>
          <p>
            <strong>Roofers and inspectors</strong> save a ladder climb with every flight, and many need images for
            insurance claims. See <BlogLink slug="drone-roof-inspection-pricing">drone roof inspection pricing</BlogLink>{" "}
            for published rates.
          </p>
          <p>
            <strong>Golf courses and resorts</strong> need hole flyovers for their website and booking pages, and they
            refresh them when the course changes. That was my own first repeat client. Our guide to{" "}
            <BlogLink slug="golf-course-drone-flyovers">golf course drone flyovers</BlogLink> covers the shot plan.
          </p>
          <p>
            <strong>Videographers without a drone</strong> are an overlooked channel. <BlogLink slug="wedding-drone-videography">Wedding and event shooters</BlogLink> often
            need aerial clips for one or two moments and would rather subcontract than buy and certify. Agree on rates and
            image rights in writing before the first job.
          </p>
          <p>
            For more service ideas, see <BlogLink slug="drone-business-ideas">drone business ideas</BlogLink>, and price
            each one with the free{" "}
            <SiteLink href="/tools/drone-photography-pricing-calculator">drone photography pricing calculator</SiteLink>.
          </p>
        </>
      ),
    },
    {
      id: "inbound",
      title: "How do clients find a drone pilot online?",
      tocLabel: "Inbound: Google and your site",
      body: (ctx) => (
        <>
          <p>
            Most people search &quot;drone photography near me&quot; or &quot;drone photographer [town]&quot;. Two assets
            catch that search.
          </p>
          <p>
            <strong>A Google Business Profile.</strong> A drone pilot who travels to clients is a service-area business.
            Google&apos;s <Ext href={GBP_GUIDELINES}>guidelines for representing your business</Ext> say a business with
            no storefront that travels to customers can have one profile, should hide a home address, and should keep its
            service area within about two hours of driving time from its base. Our{" "}
            <BlogLink slug="google-business-profile-for-photographers">Google Business Profile guide</BlogLink> walks
            through setup and reviews.
          </p>
          <p>
            <strong>A website with a page for each town.</strong> A single homepage rarely ranks in every town you
            serve. A page per town, with local work and a clear way to book, gives each search something specific to
            land on. Read more on{" "}
            <SiteLink href="/local-seo-for-photographers">local SEO for photographers</SiteLink> and on building a{" "}
            <BlogLink slug="drone-photography-website">drone photography website</BlogLink>.
          </p>
          <p>
            The thing that set my business apart early was a free instant quote on the website. Clients could see a
            price before they ever called, and that alone made me look more organized than pilots who answered every
            inquiry with &quot;it depends&quot;.
          </p>
          <ProductCallout
            title="Turn local searches into booked drone jobs"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              ShootPortal builds your business website from your services and branding, with optional service-area pages
              for each town you cover and a portfolio from delivered projects you choose to publish. The Book a Shoot form
              gives each client an instant preliminary estimate from your own prices, with a travel fee from real driving
              distance, and Instant Booking can let them pick an open time. Review-link tools give you a copyable request
              message and a QR code for your Google reviews.
            </p>
          </ProductCallout>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: a service-area page for one town.">
            <AppScreen view="site-city" />
          </Figure>
          <p>
            See how the <SiteLink href="/real-estate-photography-website">website builder with town pages</SiteLink> works.
          </p>
        </>
      ),
    },
    {
      id: "plan",
      title: "A 30-day plan to land your first drone clients",
      tocLabel: "30-day plan",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Days 1 to 3: get the basics in place",
                body: "Certificate, drone registration, insurance quote, a simple price list and a portfolio of six to ten aerials plus one short video.",
              },
              {
                title: "Days 4 to 7: start inbound",
                body: "Publish your website with town pages and pricing, create your Google Business Profile, and ask anyone you've flown for to leave a review.",
              },
              {
                title: "Days 8 to 15: send 20 samples",
                body: "Pick 20 listings or sites without aerials. Ask permission, fly five of them, and send each owner the finished set with a one-line offer.",
              },
              {
                title: "Days 16 to 23: show up in person",
                body: "Attend one brokerage meeting, one builder or chamber event, and visit a golf course or resort with a printed sample.",
              },
              {
                title: "Days 24 to 30: follow up and ask",
                body: "Follow up with everyone who saw a sample. After every paid job, ask for a review and a referral, and offer a reward for referrals that book.",
              },
            ]}
          />
          <p>
            For referral rewards that don&apos;t cheapen your work, see{" "}
            <BlogLink slug="photographer-referral-program-ideas">photographer referral program ideas</BlogLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do I need a license to get paid for drone photography?",
      answerText:
        "Yes. The FAA says that to fly a drone under 55 pounds for work or business under Part 107, you must pass the knowledge test and get a Remote Pilot Certificate. Your drone also needs to be registered, and some flights need airspace authorization.",
      answer: (
        <p>
          Yes. The FAA says that to fly a drone under 55 pounds for work or business under Part 107, you must pass the
          knowledge test and get a Remote Pilot Certificate. Your drone also needs to be registered, and some flights need
          airspace authorization.
        </p>
      ),
    },
    {
      question: "Who hires drone pilots the most?",
      answerText:
        "Repeat buyers: real estate agents for every listing, home builders for each phase, roofers and inspectors, construction firms for progress flights, and golf courses, resorts and vacation rental managers for marketing. Wedding and event videographers also subcontract aerial clips.",
      answer: (
        <p>
          Repeat buyers: real estate agents for every listing, home builders for each phase, roofers and inspectors,
          construction firms for progress flights, and golf courses, resorts and vacation rental managers for marketing.
          Wedding and event videographers also subcontract aerial clips.
        </p>
      ),
    },
    {
      question: "Should I fly for free to get drone clients?",
      answerText:
        "A few free sample flights for clients you want long term can work, because they see real results on their own property. Limit it to a set number, always get permission, follow the rules as you would on a paid job, and make the offer clear: the next one is paid.",
      answer: (
        <p>
          A few free sample flights for clients you want long term can work, because they see real results on their own
          property. Limit it to a set number, always get permission, follow the rules as you would on a paid job, and
          make the offer clear: the next one is paid.
        </p>
      ),
    },
    {
      question: "Can a drone business have a Google Business Profile without an office?",
      answerText:
        "Yes. Google's guidelines say a business without a storefront that travels to customers can have one service-area profile. Hide your home address and keep your service area within about two hours of driving from your base.",
      answer: (
        <p>
          Yes. Google&apos;s guidelines say a business without a storefront that travels to customers can have one
          service-area profile. Hide your home address and keep your service area within about two hours of driving from
          your base.
        </p>
      ),
    },
    {
      question: "How long does it take to get regular drone clients?",
      answerText:
        "It varies by market. Outbound channels such as sample flights for agents and builders can bring work within weeks, while a website and Google profile usually take months to bring steady inquiries. Start both on day one.",
      answer: (
        <p>
          It varies by market. Outbound channels such as sample flights for agents and builders can bring work within
          weeks, while a website and Google profile usually take months to bring steady inquiries. Start both on day one.
        </p>
      ),
    },
  ],
  related: ["how-to-get-real-estate-photography-clients", "golf-course-drone-flyovers", "drone-photography-website"],
  cta: {
    title: "Give every drone lead an instant quote and a time to book",
    body: "A business website with town pages, a Book a Shoot form with instant estimates and driving-distance travel fees, and online booking, all tied to the same project, invoice and delivery.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

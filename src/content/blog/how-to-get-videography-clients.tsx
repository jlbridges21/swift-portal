import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  KeyTakeaways,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

const BLS_OOH = "https://www.bls.gov/ooh/media-and-communication/film-and-video-editors-and-camera-operators.htm";
const GBP_GUIDELINES = "https://support.google.com/business/answer/3038177";

export const article: BlogArticle = {
  slug: "how-to-get-videography-clients",
  title: "How to get videography clients: 10 channels for local video businesses",
  seoTitle: "How to get videography clients: 10 channels that work",
  description:
    "BLS data shows about 35% of video camera operators are self-employed, so most compete locally. Learn 10 channels to get videography clients and a 30-day plan.",
  excerpt:
    "Most video businesses get clients from a mix of Google, referrals and a few repeat niches. This guide ranks 10 channels for local videographers by cost and speed, from your Google Business Profile and town pages to real estate agents, partner referrals and production crews, with a 30-day plan.",
  category: "getting-clients",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-24",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "how to get videography clients",
  secondaryKeywords: [
    "how to find videography clients",
    "getting clients as a videographer",
    "videography marketing ideas",
    "how to market a videography business",
    "local videographer marketing",
    "freelance videographer clients",
    "videography leads",
  ],
  readingMinutes: 9,
  cover: {
    variant: "media",
    tint: "indigo",
    label: "How-to",
    alt: "Illustration of video frames and a play button arranged like a media library on an indigo background",
  },
  quickAnswer: {
    heading: "How do you get videography clients?",
    points: [
      <>
        <strong>Get found locally:</strong> a complete Google Business Profile and a website with a page for each
        service and town you cover.
      </>,
      <>
        <strong>Pick one or two repeat niches</strong> (real estate, local businesses, events) instead of chasing every
        kind of job.
      </>,
      <>
        <strong>Build referral partners:</strong> photographers who don&apos;t shoot video, wedding planners, venues and
        marketing agencies.
      </>,
      <>
        <strong>Make past clients easy to rebook</strong> and ask each one for a review and a referral.
      </>,
      <>
        <strong>Use marketplaces and crew work to fill gaps,</strong> not as your main source.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>How to get videography clients</strong> comes down to three things: be easy to find on Google in the
        towns you serve, focus on one or two niches that hire video again and again, and build referral partners who
        send you work. Cold pitching and marketplaces help at the start, but repeat clients and referrals are what
        keep a local video business booked.
      </p>
      <p>
        Video is a crowded, local market. The U.S. Bureau of Labor Statistics&apos;{" "}
        <Ext href={BLS_OOH}>Occupational Outlook Handbook</Ext> reports that 35% of video and film camera operators and
        35% of film and video editors are self-employed, and projects 3% job growth from 2025 to 2035 for the combined
        occupation. Lots of independents, modest growth: you win by being the obvious choice for a specific kind of
        client in a specific area. Below are 10 channels ranked by cost and speed, and a 30-day plan.
      </p>
    </>
  ),
  sections: [
    {
      id: "channels-compared",
      title: "Which channels bring videography clients fastest?",
      tocLabel: "10 channels compared",
      body: () => (
        <>
          <p>
            Speed and cost vary a lot. Direct outreach and marketplaces can land a job this month; search and referrals
            take longer but compound. Use the table to pick two fast channels and two slow ones.
          </p>
          <ComparisonTable
            caption="Ten client channels for local video businesses, by cost and speed"
            columns={["Channel", "Cost", "Speed to first client", "Best for"]}
            rows={[
              ["1. Google Business Profile", "Free", "Weeks to months", "Every local video business"],
              ["2. Website with service and town pages", "Website cost", "Months", "Ranking for searches in nearby towns"],
              ["3. Real estate agents", "Your time", "Weeks", "Steady listing video work"],
              ["4. Photographer partners", "Free", "Weeks", "Video add-ons on their shoots"],
              ["5. Wedding and event vendors", "Free to low", "Months", "Event and wedding video"],
              ["6. Local business outreach", "Your time", "Weeks", "Brand, social and promo video"],
              ["7. YouTube and short-form social", "Your time", "Months", "Proof of skill and search reach"],
              ["8. Production companies and crews", "Free to low", "Weeks", "Day-rate crew work"],
              ["9. Marketplaces", "Lead or service fees", "Days to weeks", "Filling a thin calendar"],
              ["10. Past clients", "Free", "Immediate", "Rebooking and referrals"],
            ]}
            note="Costs and speeds are general guidance, not survey data. Marketplace fees vary; check each platform's current pricing."
          />
        </>
      ),
    },
    {
      id: "get-found-on-google",
      title: "Channels 1 and 2: how do videographers get found on Google?",
      tocLabel: "Google: profile and website",
      body: () => (
        <>
          <h3>1. Google Business Profile</h3>
          <p>
            When someone searches &quot;videographer near me,&quot; the map results come from Google Business Profiles.
            Fill in every field: the primary category that fits (such as videographer), services, service area, hours,
            photos and a link to your booking page. If you work from home and travel to clients, Google&apos;s{" "}
            <Ext href={GBP_GUIDELINES}>Business Profile guidelines</Ext> say a service-area business should hide its
            address and list the areas it serves instead. Reviews matter too, and Google doesn&apos;t allow paying or
            discounting for them. Our guide to{" "}
            <BlogLink slug="google-business-profile-for-photographers">Google Business Profile for photographers</BlogLink>{" "}
            walks through setup.
          </p>
          <h3>2. A website with service and town pages</h3>
          <p>
            Your profile gets you on the map; your website wins searches like &quot;wedding videographer in [town]&quot;
            or &quot;real estate video [county].&quot; Give each service its own section with sample videos, starting
            prices and a booking button, and add a page for each town you actually serve with local work on it. Our
            guide to <BlogLink slug="local-seo-for-real-estate-photographers">local SEO for real estate photographers</BlogLink>{" "}
            applies to video businesses too.
          </p>
          <ProductCallout title="Publish your video website and a page for every town you serve">
            <p>
              ShootPortal builds a business website in one of six designs, with a hero video (upload or YouTube),
              portfolio from delivered projects, and a Book a Shoot page where clients pick services and see a
              preliminary estimate. Pick your towns by ZIP code and radius and it publishes a{" "}
              <SiteLink href="/local-seo-for-photographers">service area page</SiteLink> for each one, up to 1,000. It
              suits real estate, drone and commercial video work; wedding videographers who need contract templates and
              questionnaires may prefer a wedding CRM.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "niches-that-rebook",
      title: "Channels 3 to 6: which clients hire video again and again?",
      tocLabel: "Niches and partners",
      body: () => (
        <>
          <h3>3. Real estate agents</h3>
          <p>
            Listing video is one of the most repeatable kinds of local video work: an active agent may list many homes
            a year, and each listing needs media fast. Start with walkthrough videos and vertical <BlogLink slug="real-estate-reels-vertical-video">Reels</BlogLink>, and price them
            as packages. Our guide on{" "}
            <BlogLink slug="how-much-to-charge-for-real-estate-video">how much to charge for real estate video</BlogLink>{" "}
            covers packages and rates.
          </p>
          <h3>4. Photographers who don&apos;t shoot video</h3>
          <p>
            Many real estate, wedding and portrait photographers get asked for video and say no. Offer to be their
            video partner: they sell <BlogLink slug="how-to-upsell-real-estate-agents">the add-on</BlogLink>, you shoot it, and you agree on who invoices the client. It&apos;s one
            of the fastest ways into an established client base.
          </p>
          <h3>5. Wedding and event vendors</h3>
          <p>
            Planners, venues, DJs and florists recommend vendors they trust. Deliver a short highlight edit to the
            venue after a wedding (with the couple&apos;s permission) and they have a reason to remember you. If you
            fly at events, our guide to{" "}
            <BlogLink slug="wedding-drone-videography">wedding drone videography</BlogLink> covers the extra rules.
          </p>
          <h3>6. Local businesses</h3>
          <p>
            Restaurants, gyms, contractors, clinics and <BlogLink slug="how-to-pitch-real-estate-brokerages">real estate brokerages</BlogLink> need short social videos all year. Pick
            one industry, make a sample for a business you like (or a friend&apos;s), and pitch similar businesses with a
            clear monthly package. Recurring content work smooths out seasonal gaps.
          </p>
          <Callout tone="tip" title="One niche, one sample, one price">
            <p>
              Pitches land better when you show a sample from their industry and a specific package price. &quot;30-second
              menu video plus 3 vertical clips, [price]&quot; is easier to say yes to than &quot;I do video.&quot;
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "proof-and-fill-in-work",
      title: "Channels 7 to 10: social proof, crew work and past clients",
      tocLabel: "Social, crews, past clients",
      body: () => (
        <>
          <h3>7. YouTube and short-form social</h3>
          <p>
            Clients hiring video want to see video. A YouTube channel with your best work, titled by service and town,
            doubles as a search presence, and short vertical cuts on Instagram, Facebook and TikTok keep you visible to
            local businesses and agents. Post consistently; one strong clip a week beats a burst and silence.
          </p>
          <h3>8. Production companies and crews</h3>
          <p>
            Regional production companies and agencies hire freelance shooters and editors by the day. Crew work pays a
            day rate rather than a project fee, but it builds relationships and your reel. Keep a short crew reel and a
            gear list ready.
          </p>
          <h3>9. Marketplaces</h3>
          <p>
            Lead marketplaces and freelance platforms can fill a thin calendar quickly. They charge per lead or take a
            service fee, and clients there often compare on price. Check each platform&apos;s current fee page, use them
            to build reviews early, then move clients to direct booking.
          </p>
          <h3>10. Past clients</h3>
          <p>
            The cheapest client to win is one who already hired you. Follow up after each delivery, <BlogLink slug="how-to-get-reviews-from-real-estate-agents">ask for a review</BlogLink> and
            a referral, and send a short note when they&apos;re likely to need video again (a new listing season, an
            annual event, a product launch). See{" "}
            <BlogLink slug="photographer-referral-program-ideas">referral program ideas</BlogLink> for simple rewards.
          </p>
          <p>
            Make the client experience worth repeating, too: clear quotes, on-time delivery and an easy way to leave
            feedback. Video revisions are where most projects drag. Collecting time-stamped comments in one place, as{" "}
            <SiteLink href="/video-review-approval-software">video review and approval software</SiteLink> does, keeps
            clients happy enough to book again.
          </p>
        </>
      ),
    },
    {
      id: "thirty-day-plan",
      title: "A 30-day plan to get your first (or next) videography clients",
      tocLabel: "30-day plan",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Days 1 to 3: pick your niche and packages",
                body: (
                  <>
                    Choose one or two client types and write two or three packages with prices. Our{" "}
                    <BlogLink slug="videography-pricing-guide">videography pricing guide</BlogLink> and the free{" "}
                    <SiteLink href="/tools/photography-quote-builder">quote builder</SiteLink> help you set numbers.
                  </>
                ),
              },
              {
                title: "Days 4 to 7: fix your Google presence",
                body: <>Complete your Business Profile, hide your home address if you travel to clients, and make sure your website has a page per service with samples and a booking button.</>,
              },
              {
                title: "Days 8 to 14: contact 20 potential partners",
                body: <>Photographers, planners, venues and agents in your niche. A short, personal message with one relevant sample.</>,
              },
              {
                title: "Days 15 to 21: pitch 20 direct clients",
                body: <>Local businesses or agents, each with a package price. Follow up once after a week.</>,
              },
              {
                title: "Days 22 to 30: post, review, repeat",
                body: <>Post two or three clips, ask every client for a review, and note where each inquiry came from so you know which channel to double down on.</>,
              },
            ]}
          />
          <p>
            If you&apos;re still setting up the business itself (insurance, gear, entity), start with{" "}
            <BlogLink slug="how-to-start-videography-business">how to start a videography business</BlogLink>.
          </p>
          <KeyTakeaways
            items={[
              "Be easy to find: Google Business Profile plus a website with service and town pages.",
              "Focus on one or two niches that hire video repeatedly.",
              "Partners such as photographers and wedding vendors are the fastest warm source.",
              "Marketplaces fill gaps; move good clients to direct booking.",
              "Track where every inquiry comes from and double down on what works.",
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Where do most videographers find clients?",
      answerText:
        "There's no reliable national survey of client sources for videographers. In practice, local video businesses rely on Google search and their Business Profile, referrals from past clients and partner vendors, and one or two repeat niches such as real estate or local businesses.",
      answer: (
        <p>
          There&apos;s no reliable national survey of client sources for videographers. In practice, local video
          businesses rely on Google search and their Business Profile, referrals from past clients and partner vendors,
          and one or two repeat niches such as real estate or local businesses.
        </p>
      ),
    },
    {
      question: "How do I get videography clients with no experience?",
      answerText:
        "Build a small portfolio first: shoot two or three sample videos in the niche you want, such as a friend's business or a listing for an agent you know, at a reduced rate or as a test. Then pitch similar clients with those samples and a clear package price.",
      answer: (
        <p>
          Build a small portfolio first: shoot two or three sample videos in the niche you want, such as a
          friend&apos;s business or a listing for an agent you know, at a reduced rate or as a test. Then pitch similar
          clients with those samples and a clear package price.
        </p>
      ),
    },
    {
      question: "Should a videographer list a home address on Google?",
      answerText:
        "Not if you travel to clients from home. Google's Business Profile guidelines say service-area businesses should hide their address and list the areas they serve. Show an address only if you have a staffed location where clients visit during your stated hours.",
      answer: (
        <p>
          Not if you travel to clients from home. Google&apos;s Business Profile guidelines say service-area businesses
          should hide their address and list the areas they serve. Show an address only if you have a staffed location
          where clients visit during your stated hours.
        </p>
      ),
    },
    {
      question: "Are freelance marketplaces worth it for videographers?",
      answerText:
        "They can fill a thin calendar and earn early reviews, but they charge lead or service fees and clients often compare on price. Check each platform's current fee page, use marketplaces to get started, and move repeat clients to booking directly with you.",
      answer: (
        <p>
          They can fill a thin calendar and earn early reviews, but they charge lead or service fees and clients often
          compare on price. Check each platform&apos;s current fee page, use marketplaces to get started, and move
          repeat clients to booking directly with you.
        </p>
      ),
    },
    {
      question: "What niche is best for a local videography business?",
      answerText:
        "Pick niches that hire video repeatedly in your area. Real estate listing video and social content for local businesses both create recurring work; weddings and events pay more per job but are seasonal and one-time. Many video businesses combine one recurring niche with one higher-value niche.",
      answer: (
        <p>
          Pick niches that hire video repeatedly in your area. Real estate listing video and social content for local
          businesses both create recurring work; weddings and events pay more per job but are seasonal and one-time.
          Many video businesses combine one recurring niche with one higher-value niche.
        </p>
      ),
    },
  ],
  related: [
    "how-to-start-videography-business",
    "videography-pricing-guide",
    "google-business-profile-for-photographers",
  ],
  cta: {
    title: "Get found in every town you shoot, and let clients request a shoot with a price.",
    body: "Publish a video business website with a page for each town you serve, take requests with an instant estimate, and run revisions with time-stamped video comments on the same project.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

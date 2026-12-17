import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  InlineCta,
  KeyTakeaways,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";

const META_SAC = "https://developers.facebook.com/docs/marketing-api/audiences/special-ad-category";
const META_LOOKALIKE = "https://developers.facebook.com/docs/marketing-api/audiences/guides/lookalike-audiences";
const META_EXCLUSIONS = "https://developers.facebook.com/blog/post/2025/01/21/removal-of-detailed-targeting-exclusions/";
const META_AD_LIBRARY = "https://www.facebook.com/ads/library/";

export const article: BlogArticle = {
  slug: "facebook-ads-real-estate-photographers",
  title: "Facebook ads for photographers: how real estate photographers target agents on a small budget",
  seoTitle: "Facebook ads for photographers: target agents on a budget",
  description:
    "Meta needs at least 100 people from one country to build a lookalike audience, so start with warm audiences. See targeting, budgets and ad ideas for agents.",
  excerpt:
    "Facebook and Instagram ads can put your work in front of local agents for a few dollars a day, but cold interest targeting is weak and Meta keeps removing options. This guide shows which audiences work for agent clients, how the housing ad rules apply, a small-budget plan, ad ideas and where to send the click.",
  category: "getting-clients",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-04",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "facebook ads for photographers",
  secondaryKeywords: [
    "facebook ads for real estate photographers",
    "instagram ads for photographers",
    "how to target real estate agents on facebook",
    "meta ads small budget photographers",
    "facebook retargeting for photographers",
    "lookalike audience photographers",
    "housing special ad category",
  ],
  readingMinutes: 9,
  cover: {
    variant: "ranking",
    tint: "rose",
    label: "How-to",
    alt: "Illustration of ranked ad cards rising on a rose background",
  },
  quickAnswer: {
    heading: "Do Facebook ads work for getting real estate agent clients?",
    points: [
      <>
        <strong>Yes, mostly as warm targeting:</strong> people who watched your videos or follow your page, plus your
        own agent list, respond far better than cold interest audiences.
      </>,
      <>
        <strong>Ads for your photography service are not housing ads,</strong> but boosting an agent&apos;s listing is,
        and that brings Meta&apos;s Housing category limits (no ZIP targeting, 15-mile minimum radius, no lookalikes).
      </>,
      <>
        <strong>Start small:</strong> one campaign, two ad sets (warm and cold), two or three ads, run for at least two
        weeks before judging.
      </>,
      <>
        <strong>Send the click to a booking page with prices,</strong> not your homepage, and ask every new agent how
        they found you.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Facebook ads for photographers</strong> work best when they target people who already know you: agents
        who watched your listing videos, follow your page or are on your client list. Cold targeting by interests
        alone is weak for reaching real estate agents, because Meta has been removing detailed targeting options and
        agents are a small slice of any local audience.
      </p>
      <p>
        That doesn&apos;t mean skip paid ads. A few dollars a day can keep your work in front of every agent in your
        area who has engaged with you, which turns a single Reel into repeated reminders. This guide covers the
        audiences that work in 2026, how Meta&apos;s housing ad rules apply to photographers, a small-budget campaign
        plan, ad ideas and where to send the click.
      </p>
    </>
  ),
  sections: [
    {
      id: "should-photographers-run-facebook-ads",
      title: "Should real estate photographers run Facebook ads at all?",
      tocLabel: "Are ads worth it?",
      body: () => (
        <>
          <p>
            Ads are a multiplier, not a starting point. If you have no portfolio, no reviews and no booking page, ads
            send agents to a thin first impression. Get those basics in place first: a{" "}
            <BlogLink slug="real-estate-photography-portfolio">real estate photography portfolio</BlogLink> that shows
            your best rooms and exteriors, and a few organic posts. Our guide to{" "}
            <BlogLink slug="instagram-for-real-estate-photographers">Instagram for real estate photographers</BlogLink>{" "}
            covers the organic side, and those posts become your ad creative later.
          </p>
          <p>
            Ads make sense when you have a clear offer (a package price or a first-shoot discount), a service area with
            enough active agents, and capacity for more shoots. They work alongside direct outreach, not instead of it.
            Emailing and visiting offices still wins most first agents, as our guide to{" "}
            <BlogLink slug="how-to-get-real-estate-photography-clients">getting real estate photography clients</BlogLink>{" "}
            explains.
          </p>
        </>
      ),
    },
    {
      id: "is-it-a-housing-ad",
      title: "Is an ad for real estate photography a housing ad?",
      tocLabel: "Housing ad rules",
      body: () => (
        <>
          <p>
            Meta requires advertisers to declare a Special Ad Category for ads about housing, employment, and financial
            products and services, and it limits targeting for those ads. Meta&apos;s{" "}
            <Ext href={META_SAC}>Special Ad Category documentation</Ext> lists the Housing limits:
          </p>
          <ul>
            <li>Age is generally fixed to 18 through 65+, and you can&apos;t choose a gender.</li>
            <li>ZIP codes and other small areas aren&apos;t supported; locations must cover at least a 15-mile radius.</li>
            <li>Behavior and demographic targeting and detailed targeting exclusions aren&apos;t allowed.</li>
            <li>Lookalike audiences are unavailable.</li>
          </ul>
          <p>
            An ad that sells your photography service to agents isn&apos;t advertising a home for sale or rent, so in
            general it doesn&apos;t fall in the Housing category. The line moves when the ad promotes a specific
            listing: if you boost an agent&apos;s listing video or run ads for a property as an add-on, declare Housing
            and accept those limits. When in doubt, read Meta&apos;s current rules in Ads Manager before you publish,
            because category rules are enforced at review.
          </p>
          <Callout tone="warning" title="Keep listing addresses out of your service ads">
            <p>
              An ad for your business that shows a street address and a price reads like a listing ad. Use photos
              without addresses, prices or &quot;for sale&quot; wording so the ad is clearly about your service.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "audiences-that-reach-agents",
      title: "Which Facebook audiences actually reach real estate agents?",
      tocLabel: "Audiences that work",
      body: () => (
        <>
          <p>
            Think in terms of warm and cold. Warm audiences know you already and are small but cheap to convert. Cold
            audiences are big but mostly not agents.
          </p>
          <ComparisonTable
            caption="Facebook and Instagram audience types for reaching real estate agents"
            columns={["Audience", "What it is", "Warm or cold", "Notes for photographers"]}
            rows={[
              ["Video engagers", "People who watched part of your videos or Reels", "Warm", "Best default: post listing Reels organically, then retarget viewers"],
              ["Page and profile engagers", "People who engaged with your Facebook Page or Instagram account", "Warm", "Includes agents who liked or commented on your work"],
              ["Customer list", "Upload your own agent emails and phone numbers", "Warm", "Use only contacts you collected yourself; great for win-back ads"],
              ["Website visitors", "People who visited your site", "Warm", "Requires the Meta Pixel on your site"],
              ["Lookalike", "People similar to a source audience", "Cold", "Needs at least 100 source people from one country"],
              ["Detailed targeting", "Interests and job-related options Meta offers", "Cold", "Options change often; exclusions were removed in 2025"],
              ["Broad local", "Everyone in your radius, Meta picks who sees it", "Cold", "Works only with clear agent-focused creative"],
            ]}
            note="Audience rules from Meta's developer documentation, checked December 16, 2026. Options in Ads Manager can differ by account and change without notice."
          />
          <h3>Warm audiences first</h3>
          <p>
            The cheapest way to build a warm audience of agents is organic video. Post listing Reels and short
            before-and-after clips, tag agents with permission, and the agents who watch become your retargeting pool.
            Our guide to <BlogLink slug="real-estate-reels-vertical-video">real estate Reels</BlogLink> covers how to
            make them.
          </p>
          <h3>Lookalikes from your client list</h3>
          <p>
            Meta&apos;s <Ext href={META_LOOKALIKE}>lookalike audience documentation</Ext> requires at least 100 seed
            audience members from a country. Once you have 100 or more agents on your client list, a lookalike built
            from it is usually a better cold audience than guessing interests.
          </p>
          <h3>Detailed targeting is shrinking</h3>
          <p>
            In January 2025 Meta announced it was{" "}
            <Ext href={META_EXCLUSIONS}>removing detailed targeting exclusions</Ext>, and it has removed other detailed
            options over time. Custom audience exclusions still exist, so you can exclude your current clients from a
            new-agent offer. Treat any interest or job-title option as a test, not a sure thing.
          </p>
        </>
      ),
    },
    {
      id: "small-budget-plan",
      title: "How to set up Facebook ads on a small budget",
      tocLabel: "Small-budget setup",
      body: () => (
        <>
          <p>
            A small budget needs a narrow plan. Splitting a few dollars a day across many ad sets means none of them
            gets enough delivery for Meta to learn. This structure keeps it simple.
          </p>
          <Steps
            items={[
              {
                title: "Pick one offer",
                body: <>For example a first-shoot discount for new agents, or your standard <BlogLink slug="photography-packages">listing package</BlogLink> with the price shown. One offer per campaign.</>,
              },
              {
                title: "Create one campaign with two ad sets",
                body: <>Ad set 1: warm (video viewers, page engagers, your customer list). Ad set 2: cold (a lookalike or broad local radius). Put most of the budget on warm while it is large enough to spend it.</>,
              },
              {
                title: "Exclude current clients from the new-agent offer",
                body: <>Upload your client list as a custom audience and exclude it, so regulars don&apos;t see a discount they can&apos;t use.</>,
              },
              {
                title: "Run two or three ads per ad set",
                body: <>Different hooks: a before-and-after, a 15-second listing Reel, a carousel of one home. Let Meta show the winner.</>,
              },
              {
                title: "Wait at least two weeks",
                body: <>Judge on booked shoots and agent inquiries, not likes. Small budgets need time to produce enough results to read.</>,
              },
              {
                title: "Check what others run",
                body: (
                  <>
                    Search the <Ext href={META_AD_LIBRARY}>Meta Ad Library</Ext> for photographers and media companies
                    in nearby markets to see which offers and formats they keep running.
                  </>
                ),
              },
            ]}
          />
          <p>
            How much to spend depends on your market and your price. A useful way to set it: decide what one new
            repeat agent is worth to you over a year, then cap ad spend per new agent well below that. The{" "}
            <SiteLink href="/tools/real-estate-photography-pricing-calculator">real estate photography pricing calculator</SiteLink>{" "}
            helps you see your margin per shoot first.
          </p>
        </>
      ),
    },
    {
      id: "ad-ideas-for-agents",
      title: "What should a Facebook ad for real estate agents show?",
      tocLabel: "Ad ideas",
      body: () => (
        <>
          <p>Agents scroll fast and care about three things: will the listing look great, will it be on time, and what does it cost. Good ads answer one of those in the first second.</p>
          <ul>
            <li><strong>Before and after:</strong> a phone snapshot next to your finished photo of the same room.</li>
            <li><strong>A 15-second listing Reel:</strong> drone push-in, <BlogLink slug="real-estate-video-shot-list">three interior moves</BlogLink>, done. Agents picture their own listing.</li>
            <li><strong>Turnaround proof:</strong> &quot;Shot at 10am, <BlogLink slug="fastest-way-to-deliver-real-estate-photos">delivered next morning</BlogLink>&quot; over a gallery, if that is your real turnaround.</li>
            <li><strong>Price clarity:</strong> &quot;Listing photos plus aerials from [your price]&quot; filters out bargain hunters.</li>
            <li><strong>An agent quote:</strong> a <BlogLink slug="how-to-get-reviews-from-real-estate-agents">short testimonial from a real client</BlogLink>, used with their permission.</li>
          </ul>
          <p>
            Write for agents directly in the first line (&quot;Agents in [town]: ...&quot;), keep the call to action
            specific (&quot;See packages and book a shoot&quot;), and avoid stock images. Your own work is the product.
          </p>
        </>
      ),
    },
    {
      id: "where-to-send-the-click",
      title: "Where should the ad send agents?",
      tocLabel: "Landing page",
      body: (ctx) => (
        <>
          <p>
            Send the click to a page where an agent can see your packages and request a shoot, not your homepage.
            Every extra click between the ad and the <BlogLink slug="set-up-booking-system-real-estate-photography">booking form</BlogLink> loses people. The page should show prices or a
            starting price, your service area, a few strong portfolio images and one booking button.
          </p>
          <p>
            Meta&apos;s instant forms (lead ads) are the other option: the agent fills a form without leaving Facebook.
            They produce more leads but often lower intent, so you need to follow up quickly by phone or email. For
            that follow-up, see our{" "}
            <BlogLink slug="cold-email-templates-real-estate-agents">email templates for real estate agents</BlogLink>.
          </p>
          <InlineCta
            title="Send ad clicks to a page that quotes and books the shoot"
            body={
              <>
                A ShootPortal <SiteLink href="/real-estate-photography-website">real estate photography website</SiteLink>{" "}
                has a Book a Shoot page where agents pick services and see an instant estimate, including travel fees
                based on the actual driving route, and the request lands in your CRM. Note that ShootPortal websites
                don&apos;t support the Meta Pixel, so track ad results by asking each new agent and noting the source on
                their client record.
                {ctx.studioMonthly ? <> One plan, {ctx.studioMonthly}/month.</> : null}
              </>
            }
            trialDays={ctx.trialDays}
            label="Build a booking page for your ads"
          />
          <h3>How to tell if the ads worked</h3>
          <p>
            Ads Manager reports clicks and cost, but the number that matters is cost per new agent who books and pays.
            Ask every new agent &quot;How did you hear about us?&quot; and record it. Add UTM tags to your ad links if
            your site has analytics, and compare bookings in the months you ran ads with months you didn&apos;t.
          </p>
          <KeyTakeaways
            items={[
              "Build warm audiences with organic Reels first, then retarget them.",
              "Service ads aren't housing ads; boosted listings are, with tighter targeting.",
              "One campaign, two ad sets, two or three ads, at least two weeks.",
              "Send clicks to a booking page with prices, not your homepage.",
              "Measure cost per booked agent, not cost per click.",
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How much should a photographer spend on Facebook ads?",
      answerText:
        "There's no standard figure, because costs vary by market and season. Start with a small daily budget you can hold for at least two weeks, put most of it on warm audiences, and cap your spend per new agent well below what one repeat agent is worth to you in a year.",
      answer: (
        <p>
          There&apos;s no standard figure, because costs vary by market and season. Start with a small daily budget you
          can hold for at least two weeks, put most of it on warm audiences, and cap your spend per new agent well below
          what one repeat agent is worth to you in a year.
        </p>
      ),
    },
    {
      question: "Can I target real estate agents by job title on Facebook?",
      answerText:
        "Sometimes, but don't count on it. Meta has removed many detailed targeting options over time, including detailed targeting exclusions in 2025, and what's available varies by account. Warm audiences from your videos and a lookalike of your client list are usually more reliable.",
      answer: (
        <p>
          Sometimes, but don&apos;t count on it. Meta has removed many detailed targeting options over time, including
          detailed targeting exclusions in 2025, and what&apos;s available varies by account. Warm audiences from your
          videos and a lookalike of your client list are usually more reliable.
        </p>
      ),
    },
    {
      question: "Do I need to choose the Housing special ad category?",
      answerText:
        "Only when the ad markets housing, for example a specific listing. An ad selling your photography service to agents generally isn't a housing ad. If you boost a listing, declare Housing and expect limits such as no ZIP targeting, a 15-mile minimum radius and no lookalike audiences.",
      answer: (
        <p>
          Only when the ad markets housing, for example a specific listing. An ad selling your photography service to
          agents generally isn&apos;t a housing ad. If you boost a listing, declare Housing and expect limits such as no
          ZIP targeting, a 15-mile minimum radius and no lookalike audiences.
        </p>
      ),
    },
    {
      question: "Is boosting a post the same as running Facebook ads?",
      answerText:
        "A boost is a simplified ad built from an existing post. It's fine for testing which posts agents respond to, but Ads Manager gives you more control over audiences, exclusions, placements and offers. Many photographers boost a strong Reel, then rebuild the winner as a proper campaign.",
      answer: (
        <p>
          A boost is a simplified ad built from an existing post. It&apos;s fine for testing which posts agents respond
          to, but Ads Manager gives you more control over audiences, exclusions, placements and offers. Many
          photographers boost a strong Reel, then rebuild the winner as a proper campaign.
        </p>
      ),
    },
    {
      question: "How big does my client list need to be for a lookalike audience?",
      answerText:
        "Meta's developer documentation requires at least 100 seed audience members from a country. Below that, use warm audiences such as video viewers and page engagers, and grow your list through direct outreach until you have enough agents to seed a lookalike.",
      answer: (
        <p>
          Meta&apos;s developer documentation requires at least 100 seed audience members from a country. Below that,
          use warm audiences such as video viewers and page engagers, and grow your list through direct outreach until
          you have enough agents to seed a lookalike.
        </p>
      ),
    },
  ],
  related: [
    "instagram-for-real-estate-photographers",
    "real-estate-reels-vertical-video",
    "how-to-get-real-estate-photography-clients",
  ],
  cta: {
    title: "Turn ad clicks into booked shoots with instant estimates.",
    body: "Give agents a Book a Shoot page that shows your packages and a preliminary estimate with travel priced from the real drive, and every request lands in your CRM as a client and a project.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

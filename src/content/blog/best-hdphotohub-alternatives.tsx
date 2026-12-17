import type { BlogArticle, BlogRenderContext } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  InlineCta,
  KeyTakeaways,
  PickGrid,
  SiteLink,
  ToolCard,
  Yes,
} from "@/components/blog/article-parts";
import { ToolCategoryMap, VideoReviewDiagram } from "@/components/blog/diagrams";
import { BestFitPanel, BlogReview, ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { ProductPreview } from "@/components/blog/product-preview";
import { AllInOnePlatform, AppScreen, TwoSidedScreens } from "@/components/blog/app-screen";

/** Parses "$59" to 59 so break-even math tracks live pricing. Null when unavailable. */
function monthlyPrice(ctx: BlogRenderContext): number | null {
  if (!ctx.studioMonthly) return null;
  const n = Number(ctx.studioMonthly.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : null;
}

export const article: BlogArticle = {
  slug: "best-hdphotohub-alternatives",
  title: "HDPhotoHub Alternatives: The 7 Best for Real Estate Photographers in 2027",
  seoTitle: "HDPhotoHub Alternatives (2027): 7 Compared + Pricing",
  description:
    "HDPhotoHub charges $5 or $10 per delivery. Compare 7 HDPhotoHub alternatives, including flat-priced ShootPortal, with break-even math and a feature table.",
  excerpt:
    "HDPhotoHub's pay-per-delivery model gets expensive as volume climbs. Here's the break-even math, what HDPhotoHub does well, and the alternatives worth comparing, led by a flat-priced all-in-one.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2026-10-15",
  updatedAt: "2026-12-16",
  factsVerifiedAt: "2026-10-15",
  primaryKeyword: "HDPhotoHub alternatives",
  secondaryKeywords: [
    "HDPhotoHub alternative",
    "HD PhotoHub alternative",
    "alternatives to HDPhotoHub",
    "HDPhotoHub pricing",
    "HDPhotoHub competitors",
    "pay per delivery vs subscription",
    "real estate photography website",
    "service area pages for photographers",
    "online booking for photographers",
    "travel fee calculator by mileage",
    "property website for listings",
  ],
  readingMinutes: 17,
  cover: { variant: "layers", label: "Alternatives Guide", alt: "Illustration of layered software panels on a dark indigo background" },
  disclosure: true,
  quickAnswer: {
    heading: "The short answer",
    points: [
      <>
        <strong>The best HDPhotoHub alternative overall is ShootPortal</strong> (our product). One flat monthly price
        instead of $5 or $10 per delivery, so your busiest month costs the same as your slowest.
      </>,
      <>
        <strong>It adds the part HDPhotoHub doesn&apos;t state: getting found.</strong> A business website, a page for
        each town you serve and an SEO dashboard with Google Search Console data, in the same plan.
      </>,
      <>
        <strong>It matches the marketing kit, and lets you charge for it.</strong> Property websites, social posts,
        Stories, a carousel and a print flyer for every listing, included free or sold to agents at your price.
      </>,
      <>
        <strong>Other options</strong> include Aryeo (Zillow Showcase delivery), Spiro ($5 per listing), Tonomo (team
        dispatch), Rela, RTV and PhotoFounder, each profiled below.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The best <strong>HDPhotoHub alternatives</strong> for real estate photographers are ShootPortal (our product,
        one flat monthly price instead of $5 or $10 per delivery), Aryeo (for Zillow Showcase), Spiro, Tonomo, Rela, RTV
        and PhotoFounder. If you want an HD PhotoHub alternative because your bill grows with every listing, the
        break-even math below shows the point where a flat plan costs less.
      </p>
      <p>
        HDPhotoHub has a loyal following, and it&apos;s easy to see why: no subscription to justify in a slow January,
        an unlimited team, and a download page agents don&apos;t have to log into. So why do growing businesses look
        elsewhere?
      </p>
      <p>
        Usually because the business changed shape. More deliveries a month than per-delivery pricing rewards. A
        marketing kit that doubles every delivery fee. A website that doesn&apos;t bring in new agents. More quoted
        aerial and video work that doesn&apos;t fit a cart.
      </p>
      <p>
        I&apos;m Jackson, a real estate and drone photographer on the Gulf Coast, and I built ShootPortal for my own
        jobs. For those businesses it&apos;s our pick: it covers what you use HDPhotoHub for (<BlogLink slug="get-paid-before-delivering-real-estate-photos">pay before download</BlogLink>,
        MLS-size files, property websites, flyers, social graphics) at one flat price, and adds your website and town
        pages, optional self-booking with real drive time, estimates, editing and video review. Below: what HDPhotoHub
        does well, the break-even math, and seven platforms worth comparing.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-hdphotohub-does-well",
      title: "What does HDPhotoHub do well?",
      tocLabel: "HDPhotoHub's strengths",
      body: () => (
        <>
          <p>
            Any fair comparison starts with what you&apos;d give up. According to HDPhotoHub&apos;s{" "}
            <Ext href="https://hdphotohub.com">home page</Ext> and{" "}
            <Ext href="https://hdphotohub.com/learn-paygpricing">pricing page</Ext>:
          </p>
          <ul>
            <li>
              <strong>No fixed cost.</strong> $5 per Basic Delivery or $10 per Full Delivery, in USD, with no
              subscription.
            </li>
            <li>
              <strong>Ordering and scheduling.</strong> A shopping cart that suggests add-ons, and scheduling that
              weighs drive time, duration and traffic.
            </li>
            <li>
              <strong>Delivery.</strong> A <BlogLink slug="white-label-photo-delivery">white-label, login-free delivery page</BlogLink> with MLS resizing, and <BlogLink slug="matterport-vs-zillow-3d-home-vs-iguide">Matterport,
              iGUIDE, Zillow 3D</BlogLink> or any embed link.
            </li>
            <li>
              <strong>Payments.</strong> Pay to Download, Stripe or Square, deposits, sales tax, tips and promo codes.
            </li>
            <li>
              <strong>Team.</strong> Unlimited team members at no extra cost.
            </li>
            <li>
              <strong>Marketing.</strong> Full Delivery adds property sites, flyers, social graphics, reels and a weekly
              traffic report.
            </li>
            <li>
              <strong>A white-label app.</strong> A branded mobile app for your clients (the fee isn&apos;t stated on
              the pages we checked).
            </li>
          </ul>
          <Callout tone="warning" title="Ignore old credit-based pricing pages">
            <p>
              Some older HDPhotoHub help pages still describe a credit system. The current{" "}
              <Ext href="https://hdphotohub.com/learn-paygpricing">pay-as-you-go pricing page</Ext> lists $5 and $10 per
              delivery, so use that when you compare.
            </p>
          </Callout>
          <ProductCallout title="What carries over to ShootPortal, at a flat price">
            <p>
              Downloads held until payment, full-size and MLS-size downloads, links that need no login, staff accounts
              that are not limited, tour and 3D embeds, and a property website and social kit for every listing. You keep
              what agents like about HDPhotoHub without a fee on every delivery.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "hdphotohub-pricing",
      title: "HDPhotoHub pricing",
      tocLabel: "HDPhotoHub pricing",
      body: () => (
        <>
          <p>
            HDPhotoHub <BlogLink slug="hdphotohub-pricing">charges per delivery</BlogLink>, with no subscription. Its{" "}
            <Ext href="https://hdphotohub.com/learn-paygpricing">pay-as-you-go pricing page</Ext> lists two tiers, in
            USD:
          </p>
          <ComparisonTable
            caption="HDPhotoHub pricing, from its official pay-as-you-go page"
            columns={["Tier", "Price", "Notes"]}
            rows={[
              ["Basic Delivery", "$5 per delivery", "The delivery itself; see HDPhotoHub's page for what each tier includes"],
              ["Full Delivery", "$10 per delivery", "Adds the marketing kit: property sites, flyers, social graphics, reels and a weekly traffic report"],
            ]}
            note={
              <>
                Checked on HDPhotoHub&apos;s official pricing and home pages on December 3, 2026. Payment processing fees
                from Stripe or Square are separate. Confirm current prices on{" "}
                <Ext href="https://hdphotohub.com/learn-paygpricing">HDPhotoHub&apos;s pricing page</Ext>.
              </>
            }
          />
          <ul>
            <li>
              <strong>Team members:</strong> unlimited, at no extra cost.
            </li>
            <li>
              <strong>Trial:</strong> you can open a free account; trial terms aren&apos;t stated.
            </li>
            <li>
              <strong>White-label app:</strong> offered, but the fee isn&apos;t stated on the pages we checked.
            </li>
          </ul>
          <p>
            What that means in practice: your HDPhotoHub bill is your delivery count times $5 or $10. Twenty Full
            Deliveries in a month is $200; a slow month with five is $50. The{" "}
            <a href="#break-even-math">break-even section</a> below compares that with a flat plan.
          </p>
        </>
      ),
    },
    {
      id: "why-look-elsewhere",
      title: "Why do photographers look for HDPhotoHub alternatives?",
      tocLabel: "Why people look elsewhere",
      body: () => (
        <>
          <p>
            Most reasons come back to one design choice: HDPhotoHub charges per delivery and is built around the
            listing order. That&apos;s a strength until your business outgrows it.
          </p>
          <h3>Costs grow one for one with volume</h3>
          <p>
            Per-delivery pricing costs the most in exactly the months you&apos;re busiest. Twice the listings, twice the
            platform bill. A flat plan works the other way: the more you deliver, the less each delivery costs.
          </p>
          <h3>The marketing kit doubles the per-delivery price</h3>
          <p>
            Full Delivery is $10 against $5 for Basic. On a per-delivery model, the kit is a cost you absorb. In
            ShootPortal it can be <BlogLink slug="how-to-sell-property-websites-to-agents">a product you sell</BlogLink>: set the property website and Social Media Kit to Included or Paid,
            and the agent buys it on delivery.
          </p>
          <h3>It doesn&apos;t help new agents find you</h3>
          <p>
            HDPhotoHub doesn&apos;t state a business website, town pages or SEO tools on the pages we checked. If your
            next ten agents are going to come from Google, you&apos;re paying for a <BlogLink slug="best-website-builder-for-real-estate-photographers">website builder</BlogLink> on the side and
            hoping one homepage ranks in every town you cover.
          </p>
          <h3>Non-listing work doesn&apos;t fit a cart</h3>
          <p>
            A cart is ideal for &quot;photos plus drone plus twilight&quot;. It&apos;s less natural for a construction
            progress series or a brand video where the price depends on scope and travel. That work needs estimates you
            can adjust and have approved before you schedule.
          </p>
          <h3>Video clients want revision rounds</h3>
          <p>
            HDPhotoHub doesn&apos;t state video review with comments. If you cut listing films or aerial reels, you may
            be paying for <BlogLink slug="frame-io-alternatives">Dropbox Replay or Frame.io</BlogLink> on the side and chasing feedback by email.
          </p>
          <Figure caption="Where a delivery-first platform and an all-in-one business platform overlap, and the gaps each tends to leave.">
            <ToolCategoryMap
              columns={[
                {
                  title: "Listing delivery & marketing",
                  examples: "e.g. HDPhotoHub, Rela, RTV",
                  covers: ["Cart ordering", "Pay to download", "MLS resizing", "Property sites & flyers"],
                  gaps: ["Your website and town pages", "Adjustable estimates", "Video revision rounds"],
                },
                {
                  title: "All-in-one business platform",
                  examples: "e.g. ShootPortal",
                  covers: [
                    "Website, town pages, SEO dashboard",
                    "Instant Booking with drive time",
                    "Estimates with mileage travel fees",
                    "Photo editor & video review",
                    "Payments & delivery",
                    "Property sites, social kit, flyers",
                  ],
                  gaps: ["Bookkeeping (payouts land in your own Stripe)"],
                  accent: true,
                },
                {
                  title: "Listing operations at scale",
                  examples: "e.g. Aryeo Pro, Tonomo, Spiro",
                  covers: ["Order forms", "Team dispatch", "Payments", "Delivery"],
                  gaps: ["Varies: check caps, add-ons, website and video review"],
                },
              ]}
            />
          </Figure>
        </>
      ),
    },
    {
      id: "break-even-math",
      title: "When does pay-per-delivery cost more than a subscription?",
      tocLabel: "Break-even math",
      body: (ctx) => {
        const price = monthlyPrice(ctx);
        return (
          <>
            <p>
              This is the question that decides most switches, so here&apos;s the arithmetic. The table compares
              HDPhotoHub&apos;s published prices with two round-number flat plans at $50 and $100 a month, chosen for
              illustration, not any vendor&apos;s price.
            </p>
            <ComparisonTable
              caption="Illustrative monthly platform cost: per delivery vs flat plan"
              columns={["Deliveries per month", "Basic Delivery ($5)", "Full Delivery ($10)", "Flat $50/mo", "Flat $100/mo"]}
              rows={[
                ["5", "$25", "$50", "$50", "$100"],
                ["10", "$50", "$100", "$50", "$100"],
                ["20", "$100", "$200", "$50", "$100"],
                ["40", "$200", "$400", "$50", "$100"],
                ["80", "$400", "$800", "$50", "$100"],
              ]}
              note={
                <>
                  Simple multiplication using HDPhotoHub&apos;s USD prices from its{" "}
                  <Ext href="https://hdphotohub.com/learn-paygpricing">official pricing page</Ext>, checked December 3,
                  2026. Excludes payment processing fees and add-ons. Compare Full Delivery against a plan that also
                  includes property sites and flyers.
                </>
              }
            />
            <p>
              The break-even rule: divide a plan&apos;s monthly price by $10 to find how many Full Deliveries it equals,
              or by $5 for Basic. A $50 plan breaks even at 5 Full or 10 Basic Deliveries a month.
              {price ? (
                <>
                  {" "}
                  ShootPortal is {ctx.studioMonthly}/month and includes property websites and the social kit, so the fair
                  comparison is Full Delivery: it breaks even at about {Math.ceil(price / 10)} Full Deliveries a month
                  (or {Math.ceil(price / 5)} Basic). Every listing beyond that adds nothing to your platform bill.
                </>
              ) : null}
            </p>
            <p>
              Two more things belong in the math. The stack around the platform: if you also pay for a website builder,
              town pages and a video review tool, a plan that includes them pulls the break-even down further. And the
              revenue side: sell property websites or social kits (default prices $49 and $29, and you set your own),
              and a few sales a month can cover the plan.
            </p>
          </>
        );
      },
    },
    {
      id: "feature-comparison",
      title: "HDPhotoHub vs the alternatives: features compared",
      tocLabel: "Feature comparison",
      body: () => (
        <>
          <p>
            Two tables: how each platform helps you get found and booked, then how it handles the job and the money.
            &quot;Not stated&quot; means we couldn&apos;t confirm it on the vendor&apos;s official site.
          </p>
          <ComparisonTable
            caption="HDPhotoHub alternatives: getting found and booked"
            columns={["Platform", "Business website", "Service area / city pages", "SEO dashboard", "Instant Booking with drive time", "Travel fees by driving distance"]}
            rows={[
              ["HDPhotoHub", "Not stated", "Not stated", "Not stated", "Cart ordering; scheduling weighs drive time, duration and traffic. Client self-booking not stated", "Not stated"],
              [
                "ShootPortal",
                <Yes key="w">Six designs, own domain, 30 redirects</Yes>,
                <Yes key="c">Up to 1,000 town pages</Yes>,
                <Yes key="s">Index status, Search Console data</Yes>,
                <Yes key="b">Optional; times allow for real drive time</Yes>,
                <Yes key="t">Per mile or tiers, with a maximum</Yes>,
              ],
              ["Aryeo", "Not stated", "Not stated", "Not stated", "Order forms; advanced scheduling on Pro. Drive time not stated", "Not stated"],
              ["Spiro", "Not stated", "Not stated", "Not stated", "Automated scheduling; drive time not stated", "Not stated"],
              ["Tonomo", "Not stated", "Not stated", "Not stated", "Scheduling with drive time", "Calculated (method not stated)"],
              ["Rela", "Not stated", "Not stated", "Not stated", "Order form with Storefront add-on", "Not stated"],
              ["RTV", "Not stated", "Not stated", "Not stated", "Real-time booking", "Not stated"],
              ["PhotoFounder", "Not stated", "Not stated", "Not stated", "Agent self-booking with drive-time padding", "Not stated"],
            ]}
          />
          <ComparisonTable
            caption="HDPhotoHub alternatives: pricing, delivery and marketing"
            columns={["Platform", "Pricing model", "Pay to download", "Property sites / kit", "Video review rounds", "Team members"]}
            rows={[
              ["HDPhotoHub", "$5 or $10 per delivery", <Yes key="a">Pay to Download</Yes>, <Yes key="b">Full Delivery</Yes>, "Not stated", "Unlimited, no extra cost"],
              [
                "ShootPortal",
                "Flat monthly, every feature",
                <Yes key="c">Optional</Yes>,
                <Yes key="d">Six designs plus social kit; include or sell</Yes>,
                <Yes key="d2">Time-stamped comments, numbered versions</Yes>,
                "Staff accounts not limited, more than two dozen permissions",
              ],
              ["Aryeo", "Free Lite; Pro $49 to $179/mo", "Not stated", "Marketing center on Pro", "Not stated", "1, 3 or 5 by Pro tier"],
              ["Spiro", "$5 per listing", "Not stated", <Yes key="e" />, "Not stated", "Not stated"],
              ["Tonomo", "$140 or $250/mo", <Yes key="f">Files released after payment</Yes>, <Yes key="g">Listing websites</Yes>, "Not stated", "1 or unlimited photographers by plan"],
              ["Rela", "$49 or $99/mo + per-site fees", <Yes key="h">With add-on</Yes>, <Yes key="i" />, "Not stated", "Not stated"],
              ["RTV", "$6 to $12 per project", <Yes key="j" />, <Yes key="k" />, "Not stated", "Not stated"],
              ["PhotoFounder", "$1,495/yr or $4,495 lifetime", "Not stated", <Yes key="l" />, "Not stated", "Unlimited"],
            ]}
            note={
              <>
                HDPhotoHub, Aryeo, Spiro and Tonomo checked on their official pages December 3, 2026; Rela, RTV and
                PhotoFounder on October 15, 2026. Features can depend on plan tier, so confirm on each pricing page.
              </>
            }
          />
          <p>
            Rethinking your own package prices at the same time? The{" "}
            <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink> walks
            through packages and add-ons.
          </p>
        </>
      ),
    },
    {
      id: "alternatives",
      title: "7 HDPhotoHub alternatives worth comparing",
      tocLabel: "The alternatives",
      body: (ctx) => (
        <>
          <p>
            ShootPortal is our product and our recommendation, so it&apos;s first and clearly flagged. The rest are in no
            particular order.
          </p>

          <ToolCard
            id="hd-alt-shootportal"
            name="ShootPortal"
            url="/"
            isShootPortal
            tagline="The flat-priced all-in-one: website, town pages, booking with drive time, editing, video review, payments, delivery and listing marketing"
            pricing={
              ctx.studioMonthly ? (
                <>
                  {ctx.studioMonthly}/month{ctx.studioAnnual ? <> or {ctx.studioAnnual}/month billed annually</> : null}.
                  One plan with every feature. No per-delivery fees, and 0% taken from client payments (Stripe&apos;s
                  standard processing fees apply).{" "}
                  {ctx.trialDays > 0 ? <>{ctx.trialDays}-day free trial, no card.</> : null}
                </>
              ) : (
                <>
                  Flat monthly subscription. See <SiteLink href="/pricing">current pricing</SiteLink>.
                </>
              )
            }
            bestFor="Real estate photographers, drone pilots and videographers who want HDPhotoHub's delivery and marketing kit at a flat price, plus a website that brings in new agents."
            pros={[
              "Flat price, so busy months don't raise your platform bill",
              "Business website in six designs and a page for each town you serve (up to 1,000), with a highway map of your area",
              "SEO & Visibility dashboard with index status and Google Search Console data",
              "Optional Instant Booking that allows for real drive time, or offer up to 3 checked times",
              "Instant estimate with travel fees by driving distance",
              "Property website, social posts, Stories, carousel and print flyer per listing, included or sold to agents",
              "Browser photo editor (38 RAW formats, HDR merge of 2 to 9 brackets) and time-stamped video review",
            ]}
            cons={["Payments run through Stripe only: no Square, tips or promo codes", "No video reels in the social kit"]}
          >
            <p>
              ShootPortal overlaps with HDPhotoHub on delivery and marketing: downloads held until payment, full-size or
              MLS (2048px) files, ZIPs, Matterport, Kuula and CloudPano tours, and a property website and social kit for
              every listing. It differs in how agents find you, how jobs start, how feedback works, and who pays for the
              marketing.
            </p>
          </ToolCard>

          <ToolCard
            id="hd-alt-aryeo"
            name="Aryeo"
            url="https://www.aryeo.com/pricing"
            tagline="Zillow-connected ordering, scheduling and delivery"
            pricing={
              <>
                Lite: free. Pro: $49, $99 or $179 a month (100, 250 or 500 listings a year; 1, 3 or 5 team members).{" "}
                <Ext href="https://www.aryeo.com/pricing">Official pricing</Ext>
              </>
            }
            bestFor="Photographers whose agents use Zillow Showcase."
            pros={["Delivers media for Zillow Showcase listings", "Free Lite plan with branded delivery pages", "Promo codes and automatic sales tax"]}
            cons={["Team members limited by tier, unlike HDPhotoHub's unlimited team", "Annual listing caps per tier", "No business website or town pages stated"]}
          >
            <p>
              Moving from HDPhotoHub to Aryeo is <BlogLink slug="zillow-showcase-for-photographers">usually about Showcase</BlogLink>, not price. Read{" "}
              <BlogLink slug="best-aryeo-alternatives">our Aryeo alternatives guide</BlogLink> to see the trade-offs in
              both directions.
            </p>
          </ToolCard>

          <ToolCard
            id="hd-alt-spiro"
            name="Spiro"
            url="https://www.spiro.media"
            tagline="Per-listing platform with ordering, assignment, a CRM and property websites"
            pricing={
              <>
                $5 per listing, no subscription. <Ext href="https://www.spiro.media">Official site</Ext>
              </>
            }
            bestFor="Photographers who like per-listing pricing with marketing kits included."
            pros={["Property websites and marketing kits", "Assignment by photographer skill and service area", "Pay at close through a Titus integration"]}
            cons={["Still scales with volume, like HDPhotoHub", "Trial terms not stated"]}
          />

          <ToolCard
            id="hd-alt-tonomo"
            name="Tonomo"
            url="https://www.tonomo.io/pricing"
            tagline="Booking and dispatch for multi-photographer teams"
            pricing={
              <>
                $140/mo (200 listings a year, 1 photographer) or $250/mo (425 listings, unlimited photographers), month
                to month. <Ext href="https://www.tonomo.io/pricing">Official pricing</Ext>
              </>
            }
            bestFor="Growing teams that want automatic assignment and are ready for a fixed monthly cost."
            pros={["Automatic assignment by time and skills", "Drive time and travel fees calculated", "Listing websites; Stripe and Square"]}
            cons={["Highest entry price here", "Listing caps per plan", "No free trial listed; demo only"]}
          />

          <ToolCard
            id="hd-alt-rela"
            name="Rela"
            url="https://www.relahq.com/pricing/photographers"
            tagline="Property websites first, with optional ordering and payments"
            pricing={
              <>
                Starter $49/mo, Pro $99/mo, plus per-site fees; Storefront +$25/mo.{" "}
                <Ext href="https://www.relahq.com/pricing/photographers">Official pricing</Ext>
              </>
            }
            bestFor="Photographers who'd miss HDPhotoHub's marketing kit more than its cart."
            pros={["14-day free trial, no card", "Property websites, floor plans, flyers", "White-labeled portal"]}
            cons={["Ordering and payments are an add-on", "Subscription plus per-site fees"]}
          />

          <ToolCard
            id="hd-alt-rtv"
            name="RTV (Real Tour Vision)"
            url="https://realtourvision.com/real-estate-photography-system/"
            tagline="Per-project delivery, 360-degree tours and property sites"
            pricing={
              <>
                $6 per project (media only) or $12 with marketing, plus a one-time $99 setup fee.{" "}
                <Ext href="https://realtourvision.com/real-estate-photography-system/">Official site</Ext>
              </>
            }
            bestFor="Tour-focused photographers who want to stay on per-project pricing."
            pros={["360-degree tour builder and floor plans with hotspots", "Pay to download; Stripe, PayPal or Square", "Free trial, no card"]}
            cons={["Higher per-project price than HDPhotoHub", "FAQ credit pricing differs from plan prices; confirm before buying"]}
          />

          <ToolCard
            id="hd-alt-photofounder"
            name="PhotoFounder"
            url="https://www.photofounder.com"
            tagline="Annual or lifetime license with booking, delivery and property sites"
            pricing={
              <>
                $1,495/year or $4,495 lifetime (installments available); AI edits billed separately.{" "}
                <Ext href="https://www.photofounder.com">Official site</Ext>
              </>
            }
            bestFor="Established, high-volume businesses that want to stop paying per listing."
            pros={["Agent self-booking with drive-time padding", "Unlimited team, full white-label, net terms", "Property websites and flyers"]}
            cons={["Large upfront commitment", "No free trial (14-day money-back instead)"]}
          />

          <InlineCta
            trialDays={ctx.trialDays}
            title="Get the marketing kit without the per-delivery fee"
            body="Your website and town pages, optional Instant Booking with real drive time, delivery, payments and property websites you can sell to agents, all on one flat ShootPortal plan."
          />
        </>
      ),
    },
    {
      id: "shootportal-for-hdphotohub-users",
      title: "What does ShootPortal give HDPhotoHub users?",
      tocLabel: "ShootPortal for HDPhotoHub users",
      body: (ctx) => {
        const price = monthlyPrice(ctx);
        return (
          <>
            <p>
              If you&apos;re considering ShootPortal, here&apos;s what carries over from HDPhotoHub and what you gain.
            </p>
            <h3>What carries over</h3>
            <ul>
              <li>Downloads can wait for the final payment, while clients can still view the media.</li>
              <li>Full-size and MLS (2048px) downloads, one at a time or as a ZIP.</li>
              <li>Matterport, Kuula and CloudPano tours, 3D model embeds and video on the same delivery.</li>
              <li>
                Share links for people without an account, such as a co-listing agent or stager, with an expiry date.
              </li>
              <li>Property websites, social graphics and print flyers for each listing.</li>
              <li>Staff accounts that are not limited, plus your logo, colors and domain on the client portal.</li>
            </ul>
            <Figure caption="Left: the listing photos on the project's Media tab. Right: the finished gallery the agent sees in your branded portal, ready to download.">
              <TwoSidedScreens business="project-media" client="portal-gallery" />
            </Figure>
            <h3>What you gain: agents who find you</h3>
            <p>
              Setup builds a <SiteLink href="/real-estate-photography-website">real estate photography website</SiteLink>{" "}
              in one of six designs, live at your ShootPortal address right away, with your own domain and up to 30
              redirects when you&apos;re ready. Then you enter your ZIP and a radius, and ShootPortal publishes a page
              for each town you serve, up to 1,000. Each page names only the services you sell and shows local portfolio
              work, your testimonials, an FAQ and Book a Shoot. Delivered projects show up as portfolio suggestions, and one click
              puts the photos on your portfolio and the matching town page (addresses and client names are never shown).
            </p>
            <Figure caption="A service area page for one town: its own headline, local copy and a Book a Shoot button.">
              <AppScreen view="site-city" />
            </Figure>
            <p>
              The SEO &amp; Visibility dashboard lists every published page with its index status, and once you connect
              Google Search Console it shows clicks, impressions, positions and top searches. It won&apos;t promise
              rankings; it shows you what&apos;s happening. See the{" "}
              <SiteLink href="/local-seo-for-photographers">local SEO tools</SiteLink>.
            </p>
            <h3>What you gain: booking that knows the drive</h3>
            <p>
              Agents request a shoot and see an instant estimate with a travel fee by driving distance (per mile after
              free miles, or distance tiers, with a maximum fee, above which you quote by hand). Then, only if you want, they book an open time that
              already allows for your working hours, buffers, existing shoots, Google and Outlook busy times and the real
              drive between shoots. Leave Instant Booking off and you offer up to three checked times instead. Want
              confirmations, reminders and receipts to go out on their own too? See{" "}
              <BlogLink slug="real-estate-photography-automation">real estate photography automation</BlogLink>.
            </p>
            <Figure caption="Left: Instant Booking, where the client picks an open time after the estimate. Right: the same step on a phone: book a time now, or request without scheduling.">
              <TwoSidedScreens business="booking-times" client="phone-booking-estimate" businessLabel="What your client sees on desktop" />
            </Figure>
            <h3>What you gain: marketing you can sell, and structured feedback</h3>
            <ul>
              <li>
                <strong>Marketing you can sell.</strong> Property websites in six designs (Modern, Luxury, Coastal,
                Architectural, Showcase, Editorial) with an unbranded switch for MLS use, plus 5 posts, 3 Stories, a
                carousel and a print flyer with a QR code. Offer each as included or as a paid add-on; the agent pays by
                card or on the invoice, and the money goes to you.
              </li>
              <li>
                <strong>Time-stamped video review.</strong> Comments at the exact second, optionally pinned to a spot on
                the frame, across numbered versions, with replies. Clients approve each deliverable in their portal.
              </li>
              <li>
                <strong>Finals fixed in place.</strong> The browser editor opens 38 RAW formats by editing the
                full-size image stored in the file (the RAW original is kept) and merges 2 to 9 brackets into HDR.
              </li>
            </ul>
            <Figure caption="The Social Media Kit for one listing: a Just Listed post made from the delivered photos.">
              <AppScreen view="social-kit" />
            </Figure>
            <Figure caption="Conceptual diagram: time-stamped video comments across numbered versions.">
              <VideoReviewDiagram />
            </Figure>
            <h3>The record behind the download page</h3>
            <p>
              A download page gets files to an agent fast. What it can&apos;t show is the business around it. In
              ShootPortal, the estimate, shoot time, review status, marketing kit and payments all live on one
              project, your client messages can be tagged to it, and clients see the same project from their side, in your branding, without an account. Our
              guide to <BlogLink slug="best-photography-client-portals">photography client portals</BlogLink> compares
              that client view across ten tools.
            </p>
            <Figure caption="A client's view of one ShootPortal project, from approved estimate to shoot, media, payment and files (sample data).">
              <ProductPreview view="client-portal" />
            </Figure>
            <BestFitPanel
              heading="When ShootPortal is the right HDPhotoHub alternative"
              fits={[
                {
                  who: "Your volume is growing",
                  why: price ? (
                    <>
                      At {ctx.studioMonthly}/month, the plan equals about {Math.ceil(price / 10)} Full Deliveries. Beyond
                      that, extra listings add nothing to your platform bill.
                    </>
                  ) : (
                    <>One flat plan, so extra deliveries in a busy month add nothing to your platform bill.</>
                  ),
                },
                {
                  who: "You want new agents to find you",
                  why: "A business website, town pages and Search Console data in the same plan.",
                },
                {
                  who: "You want the marketing kit to earn money",
                  why: "Property websites and social kits become a paid add-on instead of a per-delivery cost.",
                },
                {
                  who: "Your work doesn't all fit a cart",
                  why: "Aerials and brand videos get an estimate with a mileage-based travel fee, approved online before you schedule.",
                },
              ]}
            />
            <AllInOnePlatform
              title="What one flat ShootPortal plan covers"
              intro="HDPhotoHub charges per delivery for ordering, delivery and marketing. ShootPortal covers those plus your website, town pages, booking with drive time, editing and video review in one plan."
            />
            <BlogReview excerpt="pricing" />
            <TrialCard
              trialDays={ctx.trialDays}
              title="Run a real month through ShootPortal and compare the bill"
              body={
                <>
                  Count last month&apos;s deliveries, publish your website and town pages, then send your next few
                  listings through ShootPortal from request to paid and delivered. Turn on the property website as a paid
                  add-on and see what agents buy.
                </>
              }
              secondaryHref="/pricing"
              secondaryLabel="See pricing"
            />
          </>
        );
      },
    },
    {
      id: "how-to-choose",
      title: "How to choose the right HDPhotoHub alternative",
      tocLabel: "How to choose",
      body: () => (
        <>
          <p>Start with the reason you&apos;re looking. Here&apos;s how ShootPortal answers the common ones.</p>
          <PickGrid
            items={[
              {
                who: "High or growing volume",
                pick: "ShootPortal",
                why: "Past the break-even point, every extra delivery costs nothing more on the platform side.",
              },
              {
                who: "Your website doesn't bring in agents",
                pick: "ShootPortal website + town pages",
                why: "A page for every town you serve, a highway map and an SEO dashboard with Search Console data.",
              },
              {
                who: "You cover a wide area",
                pick: "ShootPortal booking",
                why: "Optional self-booking that allows for drive time, and travel fees by driving distance.",
              },
              {
                who: "Marketing kits are your upsell",
                pick: "ShootPortal property websites",
                why: "Six designs plus a Social Media Kit, sold at your price or included free.",
              },
              {
                who: "Seasonal business",
                pick: "ShootPortal, billed monthly",
                why: "One predictable price you can cancel anytime, with add-on sales that rise in your busy season.",
              },
              {
                who: "Video clients want revisions",
                pick: "ShootPortal video review",
                why: "Time-stamped comments, numbered versions and approvals on the same project as payment.",
              },
            ]}
          />
          <KeyTakeaways
            items={[
              "Most people leave HDPhotoHub over volume, job mix or getting found, not delivery quality.",
              "Divide any plan's monthly price by $10 to find its break-even against Full Delivery.",
              "A website and town pages are part of the cost comparison if you pay for them elsewhere.",
              <>
                For a head-to-head with Aryeo, read{" "}
                <BlogLink slug="shootportal-vs-aryeo-vs-hdphotohub">Aryeo vs HDPhotoHub</BlogLink> (with ShootPortal).
              </>,
              <>
                Broader shortlist? See the{" "}
                <BlogLink slug="best-real-estate-photography-software">best real estate photography software</BlogLink> roundup,
                or compare <BlogLink slug="best-real-estate-photography-delivery-software">real estate photo delivery software</BlogLink>{" "}
                and <BlogLink slug="best-real-estate-photography-booking-software">real estate photography booking software</BlogLink>{" "}
                on their own.
              </>,
            ]}
          />
          <p>
            The <SiteLink href="/real-estate-photography-software">real estate photography software</SiteLink> page shows
            the whole request-to-delivery workflow in one place.
          </p>
        </>
      ),
    },
    {
      id: "conclusion",
      title: "Final thoughts",
      body: () => (
        <>
          <p>
            HDPhotoHub&apos;s per-delivery model is easy to start on. The moment to move is when your monthly deliveries
            sit above a flat plan&apos;s break-even, when the marketing kit is a cost instead of a product, or when you
            need your website to bring in agents you don&apos;t know yet.
          </p>
          <p>
            Pull your delivery count for the last twelve months, run it through the formula above, and add what you
            spend on a website builder and a review tool. Then run one real listing through ShootPortal.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How much does HDPhotoHub cost?",
      answerText:
        "HDPhotoHub's pay-as-you-go pricing page lists $5 per Basic Delivery and $10 per Full Delivery in USD, with no subscription. Full Delivery adds property sites, flyers, social graphics, reels and a weekly traffic report.",
      answer: (
        <p>
          HDPhotoHub&apos;s <Ext href="https://hdphotohub.com/learn-paygpricing">pay-as-you-go pricing page</Ext> lists $5
          per Basic Delivery and $10 per Full Delivery in USD, with no subscription. Full Delivery adds property sites,
          flyers, social graphics, reels and a weekly traffic report.
        </p>
      ),
    },
    {
      question: "Is HDPhotoHub cheaper than a subscription platform?",
      answerText:
        "Only at low volume. Divide a plan's monthly price by $10 to find how many Full Deliveries it equals, or by $5 for Basic Deliveries. If you regularly deliver more than that each month, the flat plan costs less on platform fees, before counting any website or review tools it also replaces.",
      answer: (
        <p>
          Only at low volume. Divide a plan&apos;s monthly price by $10 to find how many Full Deliveries it equals, or
          by $5 for Basic Deliveries. If you regularly deliver more than that each month, the flat plan costs less on
          platform fees, before counting any website or review tools it also replaces.
        </p>
      ),
    },
    {
      question: "Which HDPhotoHub alternative includes a website and city pages?",
      answerText:
        "ShootPortal includes a business website in six designs and a service area page for each town you serve, up to 1,000, picked by ZIP code and radius. It also has an SEO & Visibility dashboard with index status and Google Search Console data. HDPhotoHub doesn't state a business website or city pages on its official pages.",
      answer: (
        <p>
          ShootPortal includes a business website in six designs and a service area page for each town you serve, up to
          1,000, picked by ZIP code and radius. It also has an SEO &amp; Visibility dashboard with index status and
          Google Search Console data. HDPhotoHub doesn&apos;t state a business website or city pages on its official
          pages.
        </p>
      ),
    },
    {
      question: "Does ShootPortal schedule around drive time like HDPhotoHub?",
      answerText:
        "Yes. ShootPortal's Instant Booking offers only open times that account for your working hours, service lengths, buffers, existing shoots, Google and Outlook busy times and real drive time between shoots. It's optional: you can turn it off and offer up to three checked times instead. Travel fees are calculated by driving distance.",
      answer: (
        <p>
          Yes. ShootPortal&apos;s Instant Booking offers only open times that account for your working hours, service
          lengths, buffers, existing shoots, Google and Outlook busy times and real drive time between shoots. It&apos;s
          optional: you can turn it off and offer up to three checked times instead. Travel fees are calculated by
          driving distance.
        </p>
      ),
    },
    {
      question: "Which HDPhotoHub alternative includes property websites and a marketing kit?",
      answerText:
        "ShootPortal includes a property website for each listing in six designs, plus 5 social posts, 3 Stories, a carousel and a print flyer with a QR code, in its flat plan. You can include them free or sell them to agents. Spiro, Tonomo, Rela, RTV and PhotoFounder also offer property sites.",
      answer: (
        <p>
          ShootPortal includes a property website for each listing in six designs, plus 5 social posts, 3 Stories, a
          carousel and a print flyer with a QR code, in its flat plan. You can include them free or sell them to agents.
          Spiro, Tonomo, Rela, RTV and PhotoFounder also offer property sites.
        </p>
      ),
    },
    {
      question: "Can I use Square with ShootPortal?",
      answerText:
        "No. ShootPortal takes payments through Stripe, paid to your own Stripe account, and takes 0% of what clients pay. You can import past Square payments from a CSV so your revenue history stays complete.",
      answer: (
        <p>
          No. ShootPortal takes payments through Stripe, paid to your own Stripe account, and takes 0% of what clients
          pay. You can import past Square payments from a CSV so your revenue history stays complete.
        </p>
      ),
    },
    {
      question: "Can I review video with clients in HDPhotoHub?",
      answerText:
        "HDPhotoHub doesn't state video review with comments on its official pages. ShootPortal has built-in video review: clients leave comments pinned to a timestamp, optionally with a spot on the frame, you reply and resolve them, and each cut is a numbered version. Clients approve each deliverable from their portal. Our guide to the best video review software covers the category.",
      answer: (
        <p>
          HDPhotoHub doesn&apos;t state video review with comments on its official pages. ShootPortal has built-in
          video review: clients leave comments pinned to a timestamp, optionally with a spot on the frame, you reply
          and resolve them, and each cut is a numbered version. Clients approve each deliverable from their portal. Our guide to the{" "}
          <BlogLink slug="best-video-review-approval-software">best video review software</BlogLink> covers the
          category.
        </p>
      ),
    },
  ],
  related: ["shootportal-vs-aryeo-vs-hdphotohub", "best-aryeo-alternatives", "best-real-estate-photography-software"],
  cta: {
    title: "Stop paying per delivery. Start selling the marketing kit.",
    body: "Your website and town pages, optional Instant Booking with real drive time, estimates, video review, payments, downloads and property websites agents can buy, on one flat price under your brand.",
    secondaryHref: "/pricing",
    secondaryLabel: "See pricing",
  },
};

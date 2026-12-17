import type { BlogArticle, BlogRenderContext } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  InlineCta,
  PickGrid,
  SiteLink,
  Steps,
  ToolCard,
  Yes,
} from "@/components/blog/article-parts";
import { BestFitPanel, BlogReview, ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { ProductPreview } from "@/components/blog/product-preview";
import { AllInOnePlatform, AppScreen, TwoSidedScreens } from "@/components/blog/app-screen";

/** Parses "$59" to 59 so the cost table tracks live pricing. Null when unavailable. */
function monthlyPrice(ctx: BlogRenderContext): number | null {
  if (!ctx.studioMonthly) return null;
  const n = Number(ctx.studioMonthly.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : null;
}

const usd = (n: number) => `$${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

export const article: BlogArticle = {
  slug: "best-aryeo-alternatives",
  title: "7 Best Aryeo Alternatives for Real Estate Photographers in 2027",
  seoTitle: "7 Best Aryeo Alternatives for Photographers (2027)",
  description:
    "Compare 7 Aryeo alternatives on price, listing caps, websites, city pages, booking with drive time and property sites. Checked on official vendor pages.",
  excerpt:
    "Why photographers look past Aryeo, what to check before you switch, and seven Aryeo alternatives compared on pricing, getting found, booking, delivery and listing marketing.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2026-10-15",
  updatedAt: "2026-12-16",
  factsVerifiedAt: "2026-10-15",
  primaryKeyword: "Aryeo alternatives",
  secondaryKeywords: [
    "Aryeo alternative",
    "apps like Aryeo",
    "Aryeo competitors",
    "Aryeo pricing",
    "Aryeo listing limits",
    "real estate photography website",
    "service area pages for photographers",
    "online booking for photographers",
    "property website for listings",
  ],
  readingMinutes: 18,
  cover: { variant: "swap", label: "Switching Guide", alt: "Illustration of two software panels swapping places on a dark indigo background" },
  disclosure: true,
  quickAnswer: {
    heading: "The short answer",
    points: [
      <>
        <strong>The best Aryeo alternative overall is ShootPortal</strong> (our product). One flat price with no
        listing caps or seat tiers, and it covers more of the business: your own website, a page for every town you
        serve, booking with real drive time, estimates, editing, video review, payments and delivery.
      </>,
      <>
        <strong>It helps new agents find you.</strong> Aryeo doesn&apos;t state a business website or city pages.
        ShootPortal builds both, with an SEO &amp; Visibility dashboard that shows Google Search Console data.
      </>,
      <>
        <strong>Property websites and social kits are included,</strong> and you can sell them to agents at your price,
        paid to your own Stripe.
      </>,
      <>
        <strong>What Aryeo keeps:</strong> Zillow Showcase delivery and a free Lite plan. If Showcase matters to your
        agents, count how often before you decide. The other six alternatives (HDPhotoHub, Spiro, Tonomo, Rela,
        Tourbuzz, RTV) are profiled below.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Aryeo is the default for a lot of real estate media businesses. It&apos;s polished, agents recognize it, and
        the free Lite plan makes it easy to start. But Pro tiers tie your bill to annual listing counts and team seats,
        Aryeo doesn&apos;t state a website or local pages to bring in new agents, and some photographers are uneasy
        running their client list through software owned by Zillow. That&apos;s why more photographers compare{" "}
        <strong>Aryeo alternatives</strong>.
      </p>
      <p>
        I&apos;m Jackson, a real estate and drone photographer on the Gulf Coast, and I built ShootPortal for my own
        business. It&apos;s our recommendation here: it replaces the ordering, delivery and payments you use Aryeo
        for, and adds the parts you probably pay for elsewhere, starting with the website and town pages that help
        agents find you.
      </p>
      <p>
        This guide covers why people leave, what Aryeo does well, what to check before you switch, and seven
        alternatives compared on how they charge and what they do differently. Competitor facts come from each
        vendor&apos;s own site, linked so you can confirm them.
      </p>
    </>
  ),
  sections: [
    {
      id: "why-photographers-leave",
      title: "Why do photographers look for Aryeo alternatives?",
      tocLabel: "Why people switch",
      body: () => (
        <>
          <p>
            We&apos;ve kept to reasons you can verify on official pages, plus one we hear from photographers all the
            time.
          </p>
          <h3>1. Paid tiers cap listings and seats</h3>
          <p>
            Aryeo Pro is $49 a month for 100 listings a year and one team member, $99 for 250 listings and three
            members, and $179 for 500 listings and five members (
            <Ext href="https://www.aryeo.com/pricing">Aryeo pricing</Ext>). That&apos;s a reasonable structure, but a
            good spring pushes you up a tier, and so does <BlogLink slug="how-much-to-pay-second-shooter">hiring a second shooter</BlogLink>.
          </p>
          <h3>2. Zillow owns it</h3>
          <p>
            Zillow announced its acquisition of Aryeo in August 2023 (
            <Ext href="https://www.inman.com/2023/08/02/empowered-with-great-products-zillow-acquires-aryeo/">Inman coverage</Ext>).
            For some photographers that&apos;s a non-issue, and it&apos;s why Aryeo can deliver for Zillow Showcase.
            For others it&apos;s uncomfortable to keep their client relationships and order history on software owned
            by the largest listing portal.
          </p>
          <h3>3. It doesn&apos;t help new agents find you</h3>
          <p>
            Aryeo is built for agents who already know you. On the pages we checked, it doesn&apos;t state a business
            website, town pages or SEO tools. So most Aryeo users also pay for <BlogLink slug="best-website-builder-for-real-estate-photographers">Squarespace or Wix</BlogLink> and still have one
            homepage trying to rank in a dozen towns.
          </p>
          <h3>4. Scheduling and travel fees by hand</h3>
          <p>
            Aryeo lists advanced scheduling on Pro, but its pricing and order pages we checked don&apos;t state drive
            time between shoots or how travel fees are calculated. If you cover a wide area, that&apos;s worth asking
            about on a demo.
          </p>
          <h3>5. Video revisions and quoted jobs live elsewhere</h3>
          <p>
            Aryeo doesn&apos;t state video review with comments. If you cut listing films, you may be paying for
            <BlogLink slug="frame-io-alternatives">Dropbox Replay or Frame.io</BlogLink> on the side. And jobs that need a custom quote (aerial surveys, construction
            progress, commercial work) don&apos;t always fit a listing order form.
          </p>
        </>
      ),
    },
    {
      id: "reasons-to-stay",
      title: "What does Aryeo do well?",
      tocLabel: "What Aryeo does well",
      body: () => (
        <>
          <p>A fair comparison starts with what you&apos;d give up, so you can weigh each piece for your own agents.</p>
          <ul>
            <li>
              <strong><BlogLink slug="zillow-showcase-for-photographers">Zillow Showcase delivery</BlogLink>.</strong> Aryeo delivers media for Showcase listings, and ShootPortal
              doesn&apos;t. Before that decides anything, count how many of your agents used Showcase in the past year.
            </li>
            <li>
              <strong>A free entry plan.</strong> Aryeo Lite is $0 and covers delivery pages and an agent login. It
              doesn&apos;t include a business website, video review or listing marketing you can charge for.
            </li>
            <li>
              <strong>Checkout extras.</strong> Promo codes and <BlogLink slug="sales-tax-photography-services">automatic sales tax</BlogLink> by location on order forms.
              ShootPortal has no promo codes at checkout.
            </li>
            <li>
              <strong>Zillow integrations.</strong> <BlogLink slug="matterport-vs-zillow-3d-home-vs-iguide">Zillow 3D Home</BlogLink>, Virtual Staging AI and other Zillow features on Pro.
            </li>
          </ul>
          <Callout tone="note" title="Agent familiarity matters less than you'd think">
            <p>
              Many agents have used Aryeo with other photographers. A replacement that <BlogLink slug="clients-book-online-without-account">needs no account</BlogLink> and no app
              takes no retraining: in ShootPortal, agents click the link in their email and land on their project,
              already signed in, to approve, pay and download.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "aryeo-pricing",
      title: "How much does Aryeo cost, and when does a flat plan cost less?",
      tocLabel: "Aryeo pricing",
      body: (ctx) => {
        const price = monthlyPrice(ctx);
        const sp = price ? usd(price * 12) : "See pricing";
        return (
          <>
          <p>
            For a direct two-way look, see <BlogLink slug="shootportal-vs-aryeo-vs-hdphotohub">Aryeo vs HDPhotoHub</BlogLink>. Leaving HDPhotoHub instead? See the <BlogLink slug="best-hdphotohub-alternatives">HDPhotoHub alternatives</BlogLink>.
          </p>
            <p>
              Aryeo Lite is free. Pro is $49, $99 or $179 a month by annual listings and seats, and Enterprise is custom.
              Here&apos;s a year of platform fees at three volumes:
            </p>
            <ComparisonTable
              caption="Illustrative annual platform cost: Aryeo Pro vs ShootPortal"
              columns={["Listings per year", "Team", "Aryeo Pro (tier that fits)", "ShootPortal (monthly billing)"]}
              highlightColumn={3}
              rows={[
                ["100", "Just you", "$588 ($49 tier)", sp],
                ["100", "You plus 2 shooters", "$1,188 ($99 tier, 3 seats)", sp],
                ["250", "Just you", "$1,188 ($99 tier)", sp],
                ["500", "Up to 5 people", "$2,148 ($179 tier)", sp],
                ["600", "6 people", "Above Pro limits: Enterprise (custom)", sp],
              ]}
              note={
                <>
                  Simple arithmetic from <Ext href="https://www.aryeo.com/pricing">Aryeo&apos;s pricing page</Ext>,
                  checked December 3, 2026, before payment processing fees. ShootPortal has no listing cap and staff
                  accounts are not limited.
                  {ctx.studioAnnual && ctx.studioAnnual !== ctx.studioMonthly ? <> Billed annually it&apos;s {ctx.studioAnnual}/month.</> : null}
                </>
              }
            />
            <p>
              Also price what sits around Aryeo: a website builder, someone to build town pages, a video review tool.
              ShootPortal includes those, and the property websites and social kits you sell can cover the plan on their
              own.
            </p>
          </>
        );
      },
    },
    {
      id: "comparison-table",
      title: "Aryeo alternatives at a glance",
      tocLabel: "Comparison tables",
      body: () => (
        <>
          <p>
            First, how each alternative charges and what you gain or give up against Aryeo. Then, how each one helps you
            get found and booked. &quot;Not stated&quot; means the vendor doesn&apos;t say on its official site.
          </p>
          <ComparisonTable
            caption="Aryeo alternatives: pricing, gains and trade-offs"
            columns={["Platform", "How it charges", "What you gain vs Aryeo", "What you give up"]}
            rows={[
              ["Aryeo (baseline)", "Free Lite; Pro $49, $99 or $179/mo with listing and seat caps", "Baseline", "Baseline"],
              [
                "ShootPortal",
                "Flat monthly plan, no listing caps, staff accounts not limited",
                "Business website and town pages, SEO dashboard, Instant Booking with drive time, mileage-based travel fees, video review, photo editor, sellable property websites",
                "Showcase delivery; promo codes; free plan",
              ],
              ["HDPhotoHub", "$5 or $10 per delivery, no subscription", "No monthly fee, unlimited team, Stripe or Square", "Showcase; cost grows per delivery"],
              ["Spiro", "$5 per listing, no subscription", "Marketing kits in the listing price, pay at close via Titus", "Showcase; cost grows per listing"],
              ["Tonomo", "$140 or $250/mo with listing caps", "Automatic assignment, drive time, two-way Google Calendar sync", "Showcase; still a capped subscription"],
              ["Rela", "$49 or $99/mo plus per-site fees", "Property websites, floor plans, flyers", "Ordering and payments need a +$25/mo add-on"],
              ["Tourbuzz", "Pay per item, no monthly fee", "Unbranded MLS links, native 3D tours", "Predictable monthly cost"],
              ["RTV", "$6 to $12 per project", "360-degree tours, pay to download, white-label", "Fewer team features confirmed"],
            ]}
          />
          <ComparisonTable
            caption="Aryeo alternatives: getting found and booked"
            columns={["Platform", "Business website", "Service area / city pages", "SEO dashboard", "Instant Booking with drive time", "Travel fees by driving distance"]}
            rows={[
              ["Aryeo", "Not stated", "Not stated", "Not stated", "Order forms; advanced scheduling on Pro. Drive time not stated", "Not stated"],
              [
                "ShootPortal",
                <Yes key="w">Six designs, own domain, 30 redirects</Yes>,
                <Yes key="c">Up to 1,000 town pages</Yes>,
                <Yes key="s">Index status and Search Console data</Yes>,
                <Yes key="b">Optional; times allow for drive time</Yes>,
                <Yes key="t">Per mile or tiers, with a maximum</Yes>,
              ],
              ["HDPhotoHub", "Not stated", "Not stated", "Not stated", "Scheduling weighs drive time, duration and traffic; client self-booking not stated", "Not stated"],
              ["Spiro", "Not stated", "Not stated", "Not stated", "Automated scheduling; drive time not stated", "Not stated"],
              ["Tonomo", "Not stated", "Not stated", "Not stated", "Scheduling with drive time", "Calculated (method not stated)"],
              ["Rela", "Not stated", "Not stated", "Not stated", "Order form with Storefront add-on", "Not stated"],
              ["Tourbuzz", "Not stated", "Not stated", "Not stated", "Online ordering", "Not stated"],
              ["RTV", "Not stated", "Not stated", "Not stated", "Booking with real-time availability", "Not stated"],
            ]}
            note={
              <>
                Aryeo, HDPhotoHub, Spiro and Tonomo checked on their official pages December 3, 2026; Rela, Tourbuzz and
                RTV on October 15, 2026. Confirm current terms through the links in each profile below.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "alternatives",
      title: "The 7 best Aryeo alternatives, compared",
      tocLabel: "The 7 alternatives",
      body: (ctx) => (
        <>
          <p>
            ShootPortal is listed first because it&apos;s ours and our recommendation, and we&apos;d rather say so up
            front. After that, each tool replaces a different slice of Aryeo.
          </p>

          <ToolCard
            rank={1}
            id="alt-shootportal"
            name="ShootPortal"
            url="/"
            isShootPortal
            tagline="The all-in-one Aryeo alternative: website, town pages, booking with drive time, delivery, payments and listing marketing"
            pricing={
              ctx.studioMonthly ? (
                <>
                  {ctx.studioMonthly}/month{ctx.studioAnnual ? <> or {ctx.studioAnnual}/month billed annually</> : null}.
                  One plan with every feature. No listing caps or per-listing fees, and 0% taken from client payments
                  (Stripe&apos;s standard processing fees apply).{" "}
                  {ctx.trialDays > 0 ? <>{ctx.trialDays}-day free trial, no card.</> : null}
                </>
              ) : (
                <>
                  Flat monthly subscription. See <SiteLink href="/pricing">current pricing</SiteLink>.
                </>
              )
            }
            bestFor="Real estate photographers, drone pilots and videographers leaving Aryeo who want one flat price, more agents finding them, and listing marketing they can sell."
            pros={[
              "One flat price with no annual listing cap or seat tiers; staff accounts are not limited",
              "Business website in six designs plus a page for each town you serve (up to 1,000) and a highway map of your area",
              "SEO & Visibility dashboard with index status and Google Search Console clicks, impressions and top searches",
              "Optional Instant Booking that allows for real drive time, buffers and Google or Outlook busy times, or offer up to 3 times",
              "Instant estimate with travel fees by driving distance, and estimates clients approve online",
              "Property websites (six designs) and Social Media Kit, included or sold to the agent, plus video review with time-stamped comments",
            ]}
            cons={["No Zillow Showcase delivery or MLS syndication", "No contract templates (it e-signs your own PDFs), and no promo codes at checkout"]}
          >
            <p>
              Where Aryeo is built around an agent storefront, ShootPortal is built around the whole business. A new
              agent finds your page for her town, clicks Book a Shoot, and sees a preliminary estimate with a travel fee
              from the driving distance. With Instant Booking on, she picks an open time that already accounts for your
              other shoots and the drive between them. With it off, you offer up to three checked times, or propose one
              and she accepts or suggests another. After the shoot she reviews photos and video, pays, and downloads
              full-size or MLS-size (2048px) files from the same link.
            </p>
            <p>
              Then ShootPortal builds a property website for the listing from the photos you delivered, plus a Social
              Media Kit with 5 posts, 3 Stories, a carousel and a print flyer with a QR code. Include it, or sell it at
              your price.
            </p>
            <Figure caption="Left: the property website editor, built from the delivered listing photos. Right: the finished property site as buyers see it on their phone.">
              <TwoSidedScreens business="property-website-editor" client="phone-property-website" clientLabel="What buyers see" />
            </Figure>
          </ToolCard>

          <ToolCard
            rank={2}
            id="alt-hdphotohub"
            name="HDPhotoHub"
            url="https://hdphotohub.com/learn-paygpricing"
            tagline="Pay-per-delivery listing platform with ordering, scheduling and a marketing kit"
            pricing={
              <>
                $5 per Basic Delivery or $10 per Full Delivery (adds the marketing kit), USD. No subscription.{" "}
                <Ext href="https://hdphotohub.com/learn-paygpricing">Official pricing</Ext>
              </>
            }
            bestFor="Aryeo users who want a full listing workflow without a monthly fee."
            pros={[
              "No subscription and no listing tiers",
              "Unlimited team members at no extra cost",
              "Pay to Download, Stripe or Square, deposits, tips and promo codes",
              "Scheduling that weighs drive time, duration and traffic; MLS resizing",
            ]}
            cons={["Cost grows one for one with volume", "Trial terms not stated", "No business website or town pages stated"]}
          >
            <p>
              The most direct like-for-like swap: shopping-cart ordering, scheduling, login-free download pages, tour
              embeds, and property sites and flyers in Full Delivery. The difference is how you pay. Our{" "}
              <BlogLink slug="best-hdphotohub-alternatives">HDPhotoHub alternatives guide</BlogLink> shows where
              per-delivery pricing starts to cost more than a flat plan.
            </p>
          </ToolCard>

          <ToolCard
            rank={3}
            id="alt-spiro"
            name="Spiro"
            url="https://www.spiro.media"
            tagline="Per-listing platform with ordering, assignment, a CRM and property websites"
            pricing={
              <>
                $5 per listing, no subscription. <Ext href="https://www.spiro.media">Official site</Ext>
              </>
            }
            bestFor="Businesses that want per-listing pricing with marketing kits included."
            pros={[
              "Property websites and marketing kits",
              "Photographer assignment by skill and service area",
              "Agents can pay at closing through a Titus integration",
            ]}
            cons={["Cost grows with every listing", "Trial terms not spelled out", "Not related to Spiro.ai, a sales CRM, which muddies search results"]}
          />

          <ToolCard
            rank={4}
            id="alt-tonomo"
            name="Tonomo"
            url="https://www.tonomo.io/pricing"
            tagline="Booking and dispatch for multi-photographer teams"
            pricing={
              <>
                $140/month (200 listings a year, 1 photographer) or $250/month (425 listings, unlimited photographers,
                white-label), month to month. <Ext href="https://www.tonomo.io/pricing">Official pricing</Ext>
              </>
            }
            bestFor="Teams where dispatch and photographer assignment are the daily headache."
            pros={[
              "Automatic assignment by time and skills, with drive time and travel fees calculated",
              "Two-way Google Calendar sync; Stripe and Square",
              "Listing websites; QuickBooks and Xero invoice sync",
            ]}
            cons={["Still a subscription with annual listing caps", "No free trial listed; demo only", "Highest entry price here"]}
          />

          <ToolCard
            rank={5}
            id="alt-rela"
            name="Rela"
            url="https://www.relahq.com/pricing/photographers"
            tagline="Property websites and delivery, with an optional storefront"
            pricing={
              <>
                Starter $49/month, Pro $99/month, plus per-property-site fees; Storefront add-on +$25/month for ordering,
                booking and payments. <Ext href="https://www.relahq.com/pricing/photographers">Official pricing</Ext>
              </>
            }
            bestFor="Photographers whose main upsell to agents is a single-property website."
            pros={["14-day free trial, no credit card", "Property websites, interactive floor plans and flyers", "White-labeled customer portal"]}
            cons={["Ordering and payments require the Storefront add-on", "Per-site fees on top of the subscription"]}
          />

          <ToolCard
            rank={6}
            id="alt-tourbuzz"
            name="Tourbuzz"
            url="https://www.tourbuzz.com/pricing"
            tagline="Pay-per-item tours, property websites and delivery"
            pricing={
              <>
                No monthly platform fee. Examples: media delivery $2.50 per order, single-property website $8, online
                orders $0.15 each. <Ext href="https://www.tourbuzz.com/pricing">Official pricing</Ext>
              </>
            }
            bestFor="Tour-heavy businesses that need branded and unbranded MLS links."
            pros={["Branded and unbranded (MLS-friendly) links", "Native 3D tour and floor plan product", "Full access from day one with no credit card"]}
            cons={["Many small line-item fees make monthly cost harder to forecast", "Hosting fees apply after the first 12 months"]}
          />

          <ToolCard
            rank={7}
            id="alt-rtv"
            name="RTV (Real Tour Vision)"
            url="https://realtourvision.com/real-estate-photography-system/"
            tagline="Per-project delivery, 360-degree tours and property sites"
            pricing={
              <>
                $6 per project (media only) or $12 per project with marketing, plus a one-time $99 setup fee for the
                marketing plan. <Ext href="https://realtourvision.com/real-estate-photography-system/">Official site</Ext>
              </>
            }
            bestFor="360-degree tour photographers who want low per-project pricing."
            pros={["Client booking with real-time availability", "Pay to download with Stripe, PayPal or Square", "Custom domain and white-label; free trial with no card"]}
            cons={["Its FAQ lists credit pricing that differs from the plan prices, so confirm before buying", "Team and dispatch features not confirmed"]}
          />

          <InlineCta
            trialDays={ctx.trialDays}
            title="Want the listing marketing without the listing caps?"
            body="ShootPortal gives you a website and town pages that help agents find you, optional Instant Booking with real drive time, delivery, payments and property websites you can sell, at one flat price."
          />
        </>
      ),
    },
    {
      id: "get-found",
      title: "Does Aryeo have a website builder or SEO tools?",
      tocLabel: "Website and local SEO",
      body: () => (
        <>
          <p>
            Not on the pages we checked: Aryeo&apos;s pricing and product pages don&apos;t state a business website,
            town pages or an SEO dashboard. That&apos;s the biggest gap most Aryeo users fill with another subscription,
            and it&apos;s where ShootPortal differs most.
          </p>
          <ul>
            <li>
              <strong>Your website, built during setup.</strong> A{" "}
              <SiteLink href="/real-estate-photography-website">real estate photography website</SiteLink> in one of
              six designs (Modern, Luxury, Cinematic, Studio, Architectural, Minimal) with Home, Portfolio, Services,
              About, FAQ, Service Areas, Contact and Book a Shoot pages. Live at your ShootPortal address right away;
              connect your domain and add up to 30 redirects from your old site.
            </li>
            <li>
              <strong>A page for every town you serve.</strong> Pick towns by ZIP code and a 10 to 100 mile radius, or by
              name, from U.S. Census data. Each page&apos;s copy comes from a written template library (no AI), names
              only the services you sell, and shows local portfolio work, your testimonials, an FAQ and Book a Shoot.
            </li>
            <li>
              <strong>A map with your highways.</strong> The Service Areas page draws your towns with interstate and
              highway numbers.
            </li>
            <li>
              <strong>Technical SEO and data.</strong> A sitemap, structured data for your business, services and FAQs,
              notice to Bing and other IndexNow engines within about 10 minutes of a change, and an SEO &amp; Visibility dashboard with
              index status and Google Search Console data once you connect it.
            </li>
          </ul>
          <Figure caption="The Service Areas page on a ShootPortal website: your towns on a map with interstates and highway numbers labeled.">
            <AppScreen view="site-map" />
          </Figure>
          <p>
            None of that promises a ranking, and nothing honest can. It gives Google clear local pages to work with and
            shows you what&apos;s working. Our{" "}
            <BlogLink slug="local-seo-for-real-estate-photographers">local SEO guide for real estate photographers</BlogLink>{" "}
            explains the mechanism, and the <SiteLink href="/local-seo-for-photographers">local SEO tools</SiteLink>{" "}
            page shows each screen.
          </p>
        </>
      ),
    },
    {
      id: "shootportal-vs-aryeo",
      title: "How does ShootPortal compare to Aryeo for booking, delivery and payments?",
      tocLabel: "ShootPortal vs Aryeo",
      body: (ctx) => (
        <>
          <p>Here&apos;s what changes when you move from Aryeo, for you and for your agents.</p>
          <h3>Booking: optional self-booking that knows the drive</h3>
          <p>
            Aryeo uses order forms with a product catalog, with advanced scheduling on Pro. In ShootPortal the agent
            requests a shoot from your website and sees an instant estimate. You choose whether Instant Booking is off,
            optional or required. When it&apos;s on, open times already account for your working hours, service lengths,
            buffers, existing shoots, Google and Outlook busy times and <BlogLink slug="scheduling-app-drive-time-real-estate-photographers">real drive time between shoots</BlogLink>, and a time is held
            for 10 minutes while the agent finishes. When it&apos;s off, you stay in control and offer times. See{" "}
            <SiteLink href="/photography-booking-software">photography booking software</SiteLink> for the details.
          </p>
          <Figure caption="Left: a scheduled listing shoot on your side. Right: Instant Booking on the agent's phone, showing open times for the chosen day.">
            <TwoSidedScreens business="project-scheduled" client="phone-booking-times" />
          </Figure>
          <h3>Travel fees by driving distance</h3>
          <p>
            Set a per-mile rate after free miles, or distance tiers, with a maximum fee (trips over it are quoted by hand). The fee appears in the
            agent&apos;s instant estimate, and addresses outside your area can require a quote.
          </p>
          <h3>Listing marketing you can charge for</h3>
          <p>
            <SiteLink href="/property-websites">Property websites</SiteLink> in six designs (Modern, Luxury, Coastal,
            Architectural, Showcase, Editorial), with an unbranded switch for MLS use, and a Social Media Kit for every
            delivered listing. Offer each as included or as a paid add-on (defaults are $49 and $29), and the agent buys
            it on delivery by card or on the invoice. The money goes to you.
          </p>
          <Figure caption="Marketing Kit settings: offer agents a property website and Social Media Kit as included extras or paid add-ons, at prices you set.">
            <AppScreen view="marketing-kit-tab" />
          </Figure>
          <h3>Video revisions and editing</h3>
          <p>
            Clients leave <BlogLink slug="best-video-review-approval-software">time-stamped comments</BlogLink>, optionally pinned to one spot on the frame, you reply and resolve them,
            and each cut is a numbered version. Clients approve or reject each deliverable in their portal. The browser photo editor opens 38 RAW formats (by editing the
            full-size image stored in the file, with the RAW original kept) and merges 2 to 9 brackets into HDR.
          </p>
          <h3>What your agents get</h3>
          <p>
            One branded link per project. No account, no password, no app. The link in each email opens their project
            already signed in, where they approve, pay by card or wallet, download MLS or full-size files and comment on
            video.
          </p>
          <Figure caption="Left: the project's payments with deposit and balance. Right: the agent's phone, with one Pay Now button.">
            <TwoSidedScreens business="payments" client="phone-portal-pay" />
          </Figure>
          <h3>Your side of the business</h3>
          <p>
            Real estate is repeat work. Each client record keeps their projects, balances and activity, so &quot;does
            this agent owe us anything?&quot; and &quot;what did we shoot at this address?&quot; are one click.
          </p>
          <Figure caption="A ShootPortal client list with project counts, revenue and outstanding balance per client (sample data).">
            <ProductPreview view="clients" />
          </Figure>
          <BestFitPanel
            heading="Leaving Aryeo? ShootPortal is our pick if:"
            fits={[
              {
                who: "Listing or seat caps are the reason",
                why: "One flat plan with no listing cap, and staff accounts are not limited.",
              },
              {
                who: "You want more agents finding you",
                why: "A business website, a page for each town you serve, and Search Console data in one dashboard.",
              },
              {
                who: "You cover a wide area",
                why: "Booking that allows for real drive time and travel fees by driving distance.",
              },
              {
                who: "You want to sell listing marketing",
                why: "Property websites and social kits at your price, paid straight to your Stripe.",
              },
            ]}
          />
          <AllInOnePlatform
            title="What one ShootPortal plan replaces"
            intro="Aryeo covers ordering and delivery. ShootPortal also covers the website, town pages, booking with drive time, editing, video review and listing marketing you'd otherwise pay for separately."
          />
          <BlogReview excerpt="pricing" />
          <TrialCard
            trialDays={ctx.trialDays}
            title="Send your next listing through ShootPortal"
            body={
              <>
                Keep old Aryeo delivery links alive while you switch. Publish your website and town pages, then run one
                new job through ShootPortal: estimate, shoot time, review, payment, delivery and a property website the
                agent can buy.
              </>
            }
          />
          <p>
            For a feature-by-feature table with HDPhotoHub too, see{" "}
            <BlogLink slug="shootportal-vs-aryeo-vs-hdphotohub">ShootPortal vs Aryeo vs HDPhotoHub</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "before-you-switch",
      title: "How to switch from Aryeo without losing agents",
      tocLabel: "How to switch",
      body: () => (
        <>
          <p>The software is the easy part. Everything that already points at Aryeo is the work. Do it in this order:</p>
          <Steps
            items={[
              {
                title: "Find every delivery link you've sent",
                body: "Agents bookmark galleries and forward them to stagers months later. Ask what happens to existing Aryeo delivery pages if you downgrade to Lite, and keep Lite running during the move.",
              },
              {
                title: "Export clients and order history",
                body: "Get agent names, emails and brokerages out as a CSV. ShootPortal imports clients from a CSV, so your list comes with you.",
              },
              {
                title: "Rebuild services and travel fees",
                body: "Start your service menu from a template with your prices, set travel fees by driving distance, and connect Stripe. Connect Google Calendar or Outlook so busy times block booking.",
              },
              {
                title: "Publish your website and town pages",
                body: "Pick a design, enter your ZIP and radius, and publish. If you had an old site, connect your domain and add redirects from old page addresses.",
              },
              {
                title: "Replace the order form everywhere",
                body: "Swap the Aryeo order link in your email signature, Google Business Profile and old site for your Book a Shoot page on the same day.",
              },
              {
                title: "Walk your top five agents through it",
                body: "Send a short email with a screenshot. There's no account to create, so the first order usually explains itself.",
              },
            ]}
          />
          <ProductCallout title="Setup is an afternoon, not a season">
            <p>
              The guided setup builds your website from your services and branding and connects Stripe. Town pages take a
              ZIP code and radius in the website editor. Any setup step can be skipped and finished later.
            </p>
          </ProductCallout>
          <Figure caption="Left: the website editor with six designs. Right: the published business website with Book a Shoot.">
            <TwoSidedScreens business="website-editor" client="business-website" />
          </Figure>
          <p>
            Pick a quieter month for the move if your market has one. Our guide to{" "}
            <BlogLink slug="real-estate-photography-client-management">managing real estate photography clients</BlogLink>{" "}
            is worth a read while you tidy your process.
          </p>
        </>
      ),
    },
    {
      id: "which-alternative",
      title: "Which Aryeo alternative fits your reason for leaving?",
      tocLabel: "Which one fits",
      body: () => (
        <>
          <p>Match the alternative to the problem you&apos;re trying to solve.</p>
          <PickGrid
            items={[
              {
                who: "Listing caps keep pushing you up a tier",
                pick: "ShootPortal",
                why: "One flat price with no listing cap, no per-listing fee, and 0% taken from client payments.",
              },
              {
                who: "New agents can't find you",
                pick: "ShootPortal website + town pages",
                why: "A page for each town you serve, a highway map, and Search Console data in the SEO dashboard.",
              },
              {
                who: "Booking ignores the drive",
                pick: "ShootPortal Instant Booking",
                why: "Optional self-booking of times that allow for real drive time, or up to three times you offer.",
              },
              {
                who: "Property websites are your upsell",
                pick: "ShootPortal property websites",
                why: "Six designs plus a Social Media Kit, sold at your price and paid to your Stripe.",
              },
              {
                who: "You don't want Zillow holding your client list",
                pick: "ShootPortal",
                why: "Your agents, history and payments live in a platform branded to you.",
              },
              {
                who: "Video revisions live in email",
                pick: "ShootPortal video review",
                why: "Time-stamped comments and numbered versions on the same project as payment.",
              },
            ]}
          />
          <p>
            Still deciding what kind of tool you need? The{" "}
            <BlogLink slug="best-real-estate-photography-software">best real estate photography software roundup</BlogLink>{" "}
            covers ten platforms, and the{" "}
            <BlogLink slug="best-real-estate-photography-delivery-software">delivery software comparison</BlogLink> goes
            deeper on download pages.
          </p>
        </>
      ),
    },
    {
      id: "conclusion",
      title: "Should you leave Aryeo?",
      body: () => (
        <>
          <p>
            If listing caps, Zillow ownership, or paying for a website and review tool on top of Aryeo are wearing on
            you, there&apos;s a better setup. ShootPortal gives you the ordering, delivery and payments you use Aryeo
            for, plus the website and town pages that help agents find you, booking that respects your drive time, and
            property websites you can sell, at one flat price.
          </p>
          <p>
            Do the migration homework first: keep old delivery links alive, export your client list, and run one real
            job through ShootPortal before you tell your agents.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best alternative to Aryeo?",
      answerText:
        "For most real estate photographers, ShootPortal is the best Aryeo alternative: one flat price with no listing caps, plus a business website, a page for each town you serve, an SEO dashboard, optional Instant Booking that accounts for drive time, travel fees by driving distance, video review, payments, delivery and property websites you can sell. HDPhotoHub and Spiro charge per delivery or listing, and Tonomo targets multi-photographer dispatch.",
      answer: (
        <p>
          For most real estate photographers, ShootPortal is the best Aryeo alternative: one flat price with no listing
          caps, plus a business website, a page for each town you serve, an SEO dashboard, optional Instant Booking that
          accounts for drive time, travel fees by driving distance, video review, payments, delivery and property
          websites you can sell. HDPhotoHub and Spiro charge per delivery or listing, and <BlogLink slug="tonomo-review">Tonomo targets
          multi-photographer dispatch</BlogLink>.
        </p>
      ),
    },
    {
      question: "How much does Aryeo cost?",
      answerText:
        "Aryeo Lite is free. Aryeo Pro is $49 a month for 100 listings a year and one team member, $99 for 250 listings and three members, and $179 for 500 listings and five members. Enterprise pricing is custom.",
      answer: (
        <p>
          Aryeo Lite is free. Aryeo Pro is $49 a month for 100 listings a year and one team member, $99 for 250 listings
          and three members, and $179 for 500 listings and five members. Enterprise pricing is custom. See{" "}
          <Ext href="https://www.aryeo.com/pricing">Aryeo&apos;s pricing page</Ext> for current terms.
        </p>
      ),
    },
    {
      question: "Is Aryeo owned by Zillow?",
      answerText:
        "Yes. Zillow announced its acquisition of Aryeo in August 2023. Aryeo is still sold under its own brand and connects to Zillow features, including delivery for Zillow Showcase listings.",
      answer: (
        <p>
          Yes. Zillow announced its acquisition of Aryeo in August 2023. Aryeo is still sold under its own brand and
          connects to Zillow features, including delivery for Zillow Showcase listings.
        </p>
      ),
    },
    {
      question: "Can I deliver to Zillow Showcase without Aryeo?",
      answerText:
        "Aryeo delivers media for Zillow Showcase listings, and none of the alternatives in this guide state Showcase delivery. ShootPortal does not. Count how many of your agents used Showcase last year before letting it decide your platform.",
      answer: (
        <p>
          Aryeo delivers media for Zillow Showcase listings, and none of the alternatives in this guide state Showcase
          delivery. ShootPortal does not. Count how many of your agents used Showcase last year before letting it
          decide your platform.
        </p>
      ),
    },
    {
      question: "Is there an Aryeo alternative with a website and city pages?",
      answerText:
        "Yes. ShootPortal builds a business website in six designs and a service area page for each town you serve, up to 1,000, picked by ZIP code and radius from U.S. Census data. Each page mentions only the services you sell and includes local portfolio work, your testimonials, an FAQ and Book a Shoot. An SEO & Visibility dashboard shows index status and Google Search Console data.",
      answer: (
        <p>
          Yes. ShootPortal builds a business website in six designs and a service area page for each town you serve, up
          to 1,000, picked by ZIP code and radius from U.S. Census data. Each page mentions only the services you sell
          and includes local portfolio work, your testimonials, an FAQ and Book a Shoot. An SEO &amp; Visibility dashboard shows
          index status and Google Search Console data.
        </p>
      ),
    },
    {
      question: "Can agents book a shoot time themselves outside Aryeo?",
      answerText:
        "In ShootPortal, yes, if you turn on Instant Booking. It can be off, optional or required. Open times already account for your working hours, buffers, existing shoots, Google and Outlook busy times and real drive time between shoots. Or you offer up to three checked times instead.",
      answer: (
        <p>
          In ShootPortal, yes, if you turn on Instant Booking. It can be off, optional or required. Open times already
          account for your working hours, buffers, existing shoots, Google and Outlook busy times and real drive time
          between shoots. Or you offer up to three checked times instead.
        </p>
      ),
    },
    {
      question: "What happens to my old delivery links if I leave Aryeo?",
      answerText:
        "Ask Aryeo before you cancel. Agents often reuse old gallery links for months, so the safest approach is to keep the free Lite plan active during the transition and send new jobs through the new platform.",
      answer: (
        <p>
          Ask Aryeo before you cancel. Agents often reuse old gallery links for months, so the safest approach is to
          keep the free Lite plan active during the transition and send new jobs through the new platform.
        </p>
      ),
    },
  ],
  related: ["shootportal-vs-aryeo-vs-hdphotohub", "best-hdphotohub-alternatives", "best-real-estate-photography-software"],
  cta: {
    title: "Leave the listing caps behind. Keep the listing marketing.",
    body: "Your website and town pages, optional Instant Booking with real drive time, estimates, video review, payments, downloads and property websites you can sell, on one flat price under your brand.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

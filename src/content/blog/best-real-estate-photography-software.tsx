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
  Steps,
  ToolCard,
  Yes,
} from "@/components/blog/article-parts";
import { ToolCategoryMap, ToolSprawlDiagram } from "@/components/blog/diagrams";
import { ChecklistCard } from "@/components/blog/business-diagrams";
import { BestFitPanel, ProductCallout, TrialCard, WorkflowCoverageMap } from "@/components/blog/conversion-parts";
import { AllInOnePlatform, AppScreen, ScreenTrio, TwoSidedScreens } from "@/components/blog/app-screen";

/** Parses "$59" to 59 so the cost table tracks live pricing. Null when unavailable. */
function monthlyPrice(ctx: BlogRenderContext): number | null {
  if (!ctx.studioMonthly) return null;
  const n = Number(ctx.studioMonthly.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : null;
}

const usd = (n: number) => `$${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

export const article: BlogArticle = {
  slug: "best-real-estate-photography-software",
  title: "The 10 Best Real Estate Photography Software Platforms for 2027, Compared",
  seoTitle: "10 Best Real Estate Photography Software (2027, Compared)",
  description:
    "The best real estate photography software for 2027: 10 platforms compared on price, websites, city pages, booking with drive time, delivery and payments.",
  excerpt:
    "ShootPortal, Aryeo, HDPhotoHub, Spiro, Tonomo, Rela and more, compared on how they charge, how agents find and book you, drive time and travel fees, delivery, payments and listing marketing.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2026-10-15",
  updatedAt: "2026-12-16",
  factsVerifiedAt: "2026-10-15",
  primaryKeyword: "best real estate photography software",
  secondaryKeywords: [
    "real estate photography business software",
    "real estate media software",
    "real estate photography software comparison",
    "real estate photography website",
    "service area pages for photographers",
    "local SEO for photographers",
    "online booking for photographers",
    "travel fee calculator by mileage",
    "property website for listings",
    "Aryeo vs HDPhotoHub",
  ],
  readingMinutes: 23,
  cover: { variant: "ranking", label: "2027 Buyer's Guide", alt: "Illustration of ranked software cards on a dark indigo background" },
  featured: true,
  disclosure: true,
  quickAnswer: {
    heading: "The short answer",
    points: [
      <>
        <strong>The best real estate photography software overall is ShootPortal</strong> (our product). It is the only
        platform in this guide that covers the whole business: a business website, a page for each town you serve,
        booking, scheduling with real drive time, estimates, editing, video review, payments, delivery and listing
        marketing, for one flat monthly price.
      </>,
      <>
        <strong>It helps agents find you, not just order from you.</strong> Your website, service area pages and an SEO
        &amp; Visibility dashboard with Google Search Console data come in the same plan. None of the other nine vendors
        state a business website or city pages on the pages we checked.
      </>,
      <>
        <strong>Booking stays on your terms.</strong> Instant Booking is optional. Clients can pick an open time that
        already allows for drive time between shoots, or you offer times yourself. Travel fees are calculated by driving
        distance.
      </>,
      <>
        <strong>The rest of the field is narrower.</strong> Aryeo is tied to Zillow and delivers for Showcase listings,
        HDPhotoHub and Spiro charge per delivery or listing, and Tonomo is built for multi-photographer dispatch. Each is
        profiled below with official pricing.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The <strong>best real estate photography software</strong> does more than host a gallery. It helps agents find
        you on Google, lets them book without ten texts, keeps your day from turning into a drive across three counties,
        gets you paid before the files go out, and gives you something extra to sell on every listing.
      </p>
      <p>
        I&apos;m Jackson, a real estate and drone photographer on the Gulf Coast. I built ShootPortal because my own
        week looked like this: agents booking by text, a Squarespace site that never brought in work, travel fees I
        guessed at, Dropbox links, and invoices I chased after delivery. Most tools I tried fixed one of those problems
        and left the rest.
      </p>
      <p>
        This guide compares ten platforms sold to real estate media businesses. For each one you get how it charges,
        what it covers from first search to final payment, and who it fits. ShootPortal is ours and it is listed first,
        and we say so plainly. Competitor facts come from each vendor&apos;s own site, with links so you can check them.
      </p>
    </>
  ),
  sections: [
    {
      id: "why-software",
      title: "Why do real estate photographers need business software?",
      tocLabel: "Why you need software",
      body: () => (
        <>
          <p>
            Most real estate photography businesses start the same way: agents text you to book, you put the shoot in
            your phone&apos;s calendar, upload to Dropbox or Google Drive, and send a payment link from Square or
            PayPal. It works at five listings a week. At twenty, the cracks show:
          </p>
          <ul>
            <li>
              <strong>New agents can&apos;t find you.</strong> A one-page site with a contact form doesn&apos;t show up
              when an agent in the next town searches for a real estate photographer near them.
            </li>
            <li>
              <strong>Booking happens in message threads.</strong> Lockbox codes, occupied-home notes and add-on
              requests get lost between texts and email, and you agree to a time before checking the drive from your
              last shoot.
            </li>
            <li>
              <strong>Travel fees are a guess.</strong> A flat &quot;out of area&quot; fee undercharges the long drives
              and overcharges the short ones.
            </li>
            <li>
              <strong>Payment and delivery aren&apos;t connected.</strong> You send the gallery, then chase the
              invoice, or you hold the files and answer &quot;are they ready yet?&quot; messages.
            </li>
            <li>
              <strong>Nothing shows where every job stands.</strong> Which listings are shot but not edited? Which are
              delivered but unpaid? Answering that means checking four apps.
            </li>
          </ul>
          <Figure caption="Conceptual diagram: the same listing tracked across disconnected tools versus one project record.">
            <ToolSprawlDiagram />
          </Figure>
          <p>
            Good software replaces those handoffs with one path: the agent finds you, requests or books, you shoot and
            deliver, they pay and download, and the listing&apos;s marketing goes out, all on one record.
          </p>
          <ProductCallout title="One project holds the whole listing, from first request to the Just Listed post">
            <p>
              The agent&apos;s request creates the client record and the project. The estimate, shoot time, drive time,
              edited photos, video comments, payment, downloads and the listing&apos;s property website all
              live on that one project, so &quot;where are we on Maple Street?&quot; is a single page.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "features",
      title: "What should real estate photography software do? A 10-point checklist",
      tocLabel: "Features checklist",
      body: () => (
        <>
          <p>
            Pricing pages all look alike. These are the questions that separate platforms once you use them every day.
            Score each finalist against them before you book a demo.
          </p>
          <h3>1. Does it help agents find you?</h3>
          <p>
            Agents search &quot;real estate photographer&quot; plus a town name, then check your website before they
            book. Look for a business website included in the plan, a separate page for each town you serve, and the
            technical basics search engines read (sitemap, structured data). Most delivery platforms leave this to
            Squarespace or Wix. Our{" "}
            <BlogLink slug="local-seo-for-real-estate-photographers">local SEO guide for real estate photographers</BlogLink>{" "}
            explains why town pages matter.
          </p>
          <h3>2. How does work come in?</h3>
          <p>
            Some platforms give agents a storefront-style order form. Others take a request, then you send an estimate.
            Storefronts are fast for repeat agents ordering standard packages. A request-and-estimate flow suits aerial,
            commercial and video work where the price depends on the job. The best tools do both.
          </p>
          <h3>3. Can clients book a time, and is that optional?</h3>
          <p>
            Self-booking saves back-and-forth, but plenty of photographers want to control their own schedule. Check
            whether online booking can be turned off, made optional, or required, and whether you can offer a few times
            instead.
          </p>
          <h3>4. Does scheduling know about drive time?</h3>
          <p>
            A calendar that only checks for overlaps will happily book you at 10:00 on one side of the county and 10:45
            on the other. Look for scheduling that accounts for the real drive between shoots, buffers and your Google
            or Outlook busy times. See the{" "}
            <BlogLink slug="best-real-estate-photography-booking-software">real estate photography booking software guide</BlogLink>{" "}
            for a deeper look.
          </p>
          <h3>5. How are travel fees calculated?</h3>
          <p>
            Fees by ZIP code or a flat out-of-area charge are rough. Driving distance from your base is fair to both
            sides. Check for free miles, per-mile rates or distance tiers, a cap, and a way to require a quote for
            addresses far outside your area.
          </p>
          <h3>6. Are payment and delivery linked?</h3>
          <p>
            Holding downloads until the invoice is paid is the single feature that most reduces collections work. Also
            check the payment processor, deposits, and whether the platform takes a cut. For policy wording, see{" "}
            <BlogLink slug="get-paid-before-delivering-real-estate-photos">how to get paid before delivering photos</BlogLink>.
          </p>
          <h3>7. Is delivery agent-friendly?</h3>
          <p>
            Agents need MLS-size and full-size files, video, tours and <BlogLink slug="how-to-make-floor-plans-real-estate">floor plans</BlogLink> in one place, on their phone, without
            creating an account. Our{" "}
            <BlogLink slug="best-real-estate-photography-delivery-software">delivery software comparison</BlogLink>{" "}
            covers this in detail.
          </p>
          <h3>8. Can clients review video on the frame?</h3>
          <p>
            If you sell listing films, revision rounds are where time disappears. Many businesses pay for Dropbox Replay
            or Frame.io on top of their delivery platform. Look for time-stamped comments, numbered versions and
            approvals on the same project as the invoice.
          </p>
          <h3>9. Can you sell listing marketing?</h3>
          <p>
            Property websites, social posts and flyers are a real revenue line if agents pay for them. The question is
            whether you can charge for them at your price, or whether they are bundled into a higher per-delivery fee
            you absorb.
          </p>
          <h3>10. How does it charge you?</h3>
          <p>
            Per delivery, per listing, a subscription with listing caps, a flat subscription, or a yearly license. Your
            volume and seasonality decide which model is cheapest. We run the numbers further down.
          </p>
          <Figure caption="How the main categories of real estate photography software overlap. An all-in-one platform covers what the other two split across several tools.">
            <ToolCategoryMap
              columns={[
                {
                  title: "Delivery & marketing platforms",
                  examples: "e.g. HDPhotoHub, Rela, Tourbuzz",
                  covers: ["Branded delivery pages", "Property websites", "MLS resizing", "Pay to download"],
                  gaps: ["Your business website and town pages", "Custom estimates", "Video revision rounds"],
                },
                {
                  title: "Ordering & operations platforms",
                  examples: "e.g. Aryeo, Spiro, Tonomo",
                  covers: ["Orders", "Scheduling", "Payments", "Delivery", "Client records"],
                  gaps: ["Varies: your website, town pages, video review, built-in editing"],
                },
                {
                  title: "All-in-one business platform",
                  examples: "e.g. ShootPortal",
                  covers: [
                    "Business website + town pages + SEO dashboard",
                    "Instant Booking with drive time",
                    "Estimates, travel fees, CRM",
                    "Photo editor + video review",
                    "Payments + delivery",
                    "Property websites + social kit",
                  ],
                  gaps: ["Bookkeeping (payouts land in your own Stripe)"],
                  accent: true,
                },
              ]}
            />
          </Figure>
        </>
      ),
    },
    {
      id: "comparison-table",
      title: "Real estate photography software comparison table",
      tocLabel: "Comparison tables",
      body: () => (
        <>
          <p>
            Two tables: how each platform helps you get found and booked, then how it handles pricing and the job
            itself. &quot;Not stated&quot; means we couldn&apos;t confirm it on the vendor&apos;s official site, not
            that the feature is missing.
          </p>
          <ComparisonTable
            caption="Get found and get booked: website, city pages, SEO, booking and travel fees"
            columns={[
              "Platform",
              "Business website",
              "Service area / city pages",
              "SEO dashboard",
              "Instant Booking with drive time",
              "Travel fees by driving distance",
            ]}
            rows={[
              [
                "ShootPortal",
                <Yes key="w1">Six designs, own domain, up to 30 redirects</Yes>,
                <Yes key="c1">Up to 1,000 town pages plus a highway map</Yes>,
                <Yes key="s1">Checklist, index status, Search Console data</Yes>,
                <Yes key="b1">Optional; open times allow for real drive time, or offer up to 3 times</Yes>,
                <Yes key="t1">Per mile with free miles, or distance tiers; maximum fee</Yes>,
              ],
              ["Aryeo", "Not stated", "Not stated", "Not stated", "Order forms; advanced scheduling on Pro. Drive time not stated", "Not stated"],
              ["HDPhotoHub", "Not stated", "Not stated", "Not stated", "Cart ordering; scheduling weighs drive time, duration and traffic. Client self-booking not stated", "Not stated"],
              ["Spiro", "Not stated", "Not stated", "Not stated", "Custom order pages; automated scheduling. Drive time not stated", "Not stated"],
              ["Tonomo", "Not stated", "Not stated", "Not stated", "Scheduling with drive time", "Calculated (method not stated)"],
              ["Rela", "Not stated", "Not stated", "Not stated", "Order form with the Storefront add-on", "Not stated"],
              ["Fotello", "Not stated", "Not stated", "Not stated", "Bookings on the free tier", "Not stated"],
              ["Tourbuzz", "Not stated", "Not stated", "Not stated", "Online ordering", "Not stated"],
              ["RTV", "Not stated", "Not stated", "Not stated", "Booking with real-time availability", "Not stated"],
              ["PhotoFounder", "Not stated", "Not stated", "Not stated", "Agent self-booking with drive-time padding", "Not stated"],
            ]}
            highlightColumn={undefined}
          />
          <ComparisonTable
            caption="Pricing and the job: how each platform charges and what it does after the booking"
            columns={[
              "Platform",
              "Pricing model",
              "Free trial / plan",
              "Pay to download",
              "Video review rounds",
              "Property websites",
              "Built-in photo editing",
            ]}
            rows={[
              ["ShootPortal", "Flat monthly plan, no listing caps, 0% of client payments", "Free trial, no card", <Yes key="a">Optional</Yes>, <Yes key="a2">Time-stamped comments, numbered versions</Yes>, <Yes key="b">Six designs, plus social kit; include or sell</Yes>, <Yes key="b2">RAW files, HDR merge</Yes>],
              ["Aryeo", "Free Lite; Pro $49, $99 or $179/mo with annual listing caps", "Free Lite plan; Pro via demo", "Not stated", "Not stated", "Marketing center on Pro", "Not stated"],
              ["HDPhotoHub", "$5 or $10 per delivery, no subscription", "Free account", <Yes key="c">Pay to Download</Yes>, "Not stated", <Yes key="d">Full Delivery</Yes>, "Not stated"],
              ["Spiro", "$5 per listing, no subscription", "Free to start; terms not stated", "Not stated", "Not stated", <Yes key="e" />, "Not stated"],
              ["Tonomo", "$140 or $250/mo with listing caps", "Demo only", <Yes key="f">Files released after payment</Yes>, "Not stated", <Yes key="tw">Listing websites</Yes>, "Not stated"],
              ["Rela", "$49 or $99/mo plus per-site fees", "14 days, no card", <Yes key="g">With add-on</Yes>, "Not stated", <Yes key="h" />, "Not stated"],
              ["Fotello", "Free tier; paid tiers priced per listing (editing)", "Free tier", "Not stated", "Not stated", <Yes key="i" />, "AI editing, priced per listing"],
              ["Tourbuzz", "Pay per item, no monthly fee", "Full access, no card", "Not stated", "Not stated", <Yes key="j" />, "Not stated"],
              ["RTV", "$6 to $12 per project", "Free trial, no card", <Yes key="k" />, "Not stated", <Yes key="l" />, "Not stated"],
              ["PhotoFounder", "$1,495/yr or $4,495 lifetime", "14-day money-back", "Not stated", "Not stated", <Yes key="m" />, "AI edits billed separately"],
            ]}
            note={
              <>
                Aryeo, HDPhotoHub, Spiro and Tonomo were checked on their official pages on December 3, 2026; Rela,
                Fotello, Tourbuzz, RTV and PhotoFounder on October 15, 2026. Vendors change pricing often, so follow the
                links in each profile below. &quot;Video review rounds&quot; means clients leave time-stamped feedback on
                successive cuts inside the platform; delivering a video file alone doesn&apos;t count.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "platforms",
      title: "The 10 best real estate photography software platforms, reviewed",
      tocLabel: "The 10 platforms",
      body: (ctx) => (
        <>
          <p>
            ShootPortal is first because it&apos;s our product and our recommendation, and we want that to be obvious.
            It&apos;s the only platform here that runs the whole business, from the Google search that brings an agent
            to your website to the property website you sell them after delivery. The other nine are grouped roughly by
            how established they are in real estate media.
          </p>

          <ToolCard
            rank={1}
            id="tool-shootportal"
            name="ShootPortal"
            url="/"
            isShootPortal
            tagline="The all-in-one pick: website, town pages, booking with drive time, editing, video review, payments, delivery and listing marketing at one flat price"
            pricing={
              ctx.studioMonthly ? (
                <>
                  {ctx.studioMonthly}/month{ctx.studioAnnual ? <>, or {ctx.studioAnnual}/month billed annually</> : null}.
                  One plan with every feature. No per-listing fees or listing caps, and ShootPortal takes 0% of client
                  payments (Stripe&apos;s standard processing fees apply).{" "}
                  {ctx.trialDays > 0 ? <>{ctx.trialDays}-day free trial, no card.</> : null}
                </>
              ) : (
                <>
                  Flat monthly subscription. See <SiteLink href="/pricing">current pricing</SiteLink>.
                </>
              )
            }
            bestFor="Real estate photographers, drone pilots and videographers, solo or with a team, who want one branded platform that helps them get found, get booked and get paid, with no per-listing fees."
            pros={[
              "Business website in six designs (Modern, Luxury, Cinematic, Studio, Architectural, Minimal), live at your ShootPortal address right after setup, on your own domain when you're ready",
              "A service area page for each town you serve (up to 1,000), picked by ZIP and radius from U.S. Census data, plus a map of your area with highway numbers",
              "SEO & Visibility dashboard: setup checklist, every published page with its index status, and Google Search Console clicks, impressions and top searches once connected",
              "Optional Instant Booking that only offers times you can make: working hours, service lengths, buffers, existing shoots, Google and Outlook busy times and real drive time",
              "Instant estimate on the request form, with travel fees by driving distance (per mile with free miles, or tiers, with a maximum fee, above which you quote by hand)",
              "Built-in photo editor that opens 38 RAW formats and merges 2 to 9 brackets into HDR, plus time-stamped video review with numbered versions",
              "Property website (six designs) and Social Media Kit per listing, included free or sold to the agent, paid to your own Stripe",
            ]}
            cons={[
              "No contract templates (it e-signs your own PDFs), no print sales, and no Zillow Showcase delivery or MLS syndication",
              "Payments run through Stripe only, with no promo codes at checkout",
            ]}
          >
            <p>
              Here&apos;s how a typical listing with an aerial add-on runs. An agent two towns over searches for a real
              estate photographer and lands on your page for her town. It shows your services, recent local work, your
              FAQ and a Book a Shoot button. She picks services, enters the address (no account needed) and sees a
              preliminary estimate right away, including a travel fee from the driving distance from your business address.
            </p>
            <p>
              If you&apos;ve turned on Instant Booking, she picks an open time that already accounts for your other
              shoots that day, your Google or Outlook busy times and the drive between jobs. The time is held for 10
              minutes while she finishes, so nobody else can grab it. If you&apos;d rather keep control, leave it off
              and offer up to three checked times, or propose one and let her accept or suggest another.
            </p>
            <Figure caption="Instant Booking: right after the request, the client sees the estimate and picks an open time that already allows for drive time. You decide whether this step is off, optional or required.">
              <AppScreen view="booking-times" />
            </Figure>
            <p>
              After the shoot you upload, fix the one dark bathroom in the built-in editor, and add the listing video
              and a Matterport or Kuula link. She leaves a comment at 0:42 of the video pinned to the spot she means. You
              post version 2, request the balance, and downloads open once it&apos;s paid if you&apos;ve turned that
              on. She grabs MLS-size files for the listing and full-size files for the brochure. Then ShootPortal builds
              a property website and social kit from the same photos, which you include or sell.
            </p>
            <p>
              Staff accounts are not limited, with more than two dozen permissions and presets, and the eight-stage pipeline (New
              Request through Delivered) shows what&apos;s shot, in review or awaiting payment across every job.
            </p>
          </ToolCard>

          <ToolCard
            rank={2}
            id="tool-aryeo"
            name="Aryeo"
            url="https://www.aryeo.com/pricing"
            tagline="Zillow-connected ordering, scheduling and delivery for real estate media"
            pricing={
              <>
                Lite: free. Pro: $49, $99 or $179 a month (100, 250 or 500 listings a year; 1, 3 or 5 team members).
                Enterprise: custom. <Ext href="https://www.aryeo.com/pricing">Official pricing</Ext>
              </>
            }
            bestFor="Photographers whose agents need media delivered for Zillow Showcase listings, or who only want free delivery pages."
            pros={[
              "Free Lite plan with branded delivery pages and an agent login portal",
              "Delivers media for Zillow Showcase listings, plus other Zillow integrations on Pro",
              "Promo codes and automatic sales tax on order forms",
            ]}
            cons={[
              "Pro tiers cap annual listings and team members, so cost rises with volume",
              "Pro is sold through a demo; no self-serve Pro trial stated",
              "No business website or town pages stated",
            ]}
          >
            <p>
              Aryeo is the best-known name in the category and leans into its Zillow connection: Showcase delivery,
              Zillow 3D Home and Virtual Staging AI appear on its pricing page. The trade-off is listing and seat caps on
              every paid tier. If you&apos;re weighing a move, read our{" "}
              <BlogLink slug="best-aryeo-alternatives">Aryeo alternatives guide</BlogLink>.
            </p>
          </ToolCard>

          <ToolCard
            rank={3}
            id="tool-hdphotohub"
            name="HDPhotoHub"
            url="https://hdphotohub.com/learn-paygpricing"
            tagline="Pay-per-delivery ordering, scheduling and delivery with an optional marketing kit"
            pricing={
              <>
                No subscription. $5 per Basic Delivery, $10 per Full Delivery (adds the marketing kit), USD.{" "}
                <Ext href="https://hdphotohub.com/learn-paygpricing">Official pricing</Ext>
              </>
            }
            bestFor="Seasonal or low-volume businesses that want to pay only when they deliver."
            pros={[
              "Shopping cart with add-on suggestions, and scheduling that weighs drive time, duration and traffic",
              "Pay to Download, Stripe or Square, deposits, sales tax, tips and promo codes",
              "Unlimited team members at no extra cost, and a white-label mobile app",
            ]}
            cons={[
              "Per-delivery fees grow one for one with volume",
              "Full Delivery doubles the per-delivery price",
              "No business website, town pages or video review stated",
            ]}
          >
            <p>
              HDPhotoHub covers ordering, scheduling, a login-free delivery page with MLS resizing, and payments. Full
              Delivery adds property sites, flyers, social graphics, reels and a weekly traffic report. We do the
              break-even math in{" "}
              <BlogLink slug="best-hdphotohub-alternatives">HDPhotoHub alternatives</BlogLink>.
            </p>
          </ToolCard>

          <ToolCard
            rank={4}
            id="tool-spiro"
            name="Spiro"
            url="https://www.spiro.media"
            tagline="Per-listing platform with ordering, assignment, a CRM and property websites"
            pricing={
              <>
                $5 per listing, no subscription. <Ext href="https://www.spiro.media">Official site</Ext>
              </>
            }
            bestFor="Businesses that want per-listing pricing with marketing kits included, or agents who want to pay at closing."
            pros={[
              "Photographer assignment by skill and service area",
              "Property websites and marketing kits",
              "Pay at close through a Titus integration",
            ]}
            cons={[
              "Cost grows with every listing",
              "Trial terms not stated on the site",
              "Not related to Spiro.ai, a sales CRM, which muddies search results",
            ]}
          />

          <ToolCard
            rank={5}
            id="tool-tonomo"
            name="Tonomo"
            url="https://www.tonomo.io/pricing"
            tagline="Booking and dispatch for multi-photographer real estate media teams"
            pricing={
              <>
                $140/mo (200 listings a year, 1 photographer, &quot;Powered by Tonomo&quot; footer) or $250/mo (425
                listings, unlimited photographers, white-label), month to month.{" "}
                <Ext href="https://www.tonomo.io/pricing">Official pricing</Ext>
              </>
            }
            bestFor="Teams with several photographers where dispatch and drive time are the daily bottleneck."
            pros={[
              "Automatic assignment by time and skills, with drive time and travel fees calculated",
              "Two-way Google Calendar sync; Stripe and Square",
              "Listing websites, and QuickBooks and Xero invoice sync",
            ]}
            cons={["Highest entry price in this list", "Annual listing caps on both plans", "No free trial listed; demo only"]}
          />

          <ToolCard
            rank={6}
            id="tool-rela"
            name="Rela"
            url="https://www.relahq.com/pricing/photographers"
            tagline="Property websites and media delivery, with an optional storefront for orders and payments"
            pricing={
              <>
                Starter $49/mo, Pro $99/mo, plus per-property-site fees. Ordering, booking and payments need the
                Storefront add-on (+$25/mo). <Ext href="https://www.relahq.com/pricing/photographers">Official pricing</Ext>
              </>
            }
            bestFor="Photographers whose main upsell is property websites and tours."
            pros={["14-day free trial, no credit card", "Property websites, floor plans and flyers", "White-labeled customer portal"]}
            cons={["Ordering and payments are a paid add-on", "Per-site fees on top of the subscription"]}
          />

          <ToolCard
            rank={7}
            id="tool-fotello"
            name="Fotello"
            url="https://www.fotello.co/pricing"
            tagline="AI editing bundled with a free booking and delivery platform"
            pricing={
              <>
                Free tier with Fotello branding and limited AI edits; paid plans priced per listing by editing volume.
                Pricing changed during our research, so check the <Ext href="https://www.fotello.co/pricing">official page</Ext>.
              </>
            }
            bestFor="Photographers who want editing and delivery from the same vendor."
            pros={["Booking, delivery, property websites and payments on the free tier", "Unlimited team members"]}
            cons={["Primarily an editing product; paid tiers are priced around editing volume", "Free tier carries Fotello branding"]}
          />

          <ToolCard
            rank={8}
            id="tool-tourbuzz"
            name="Tourbuzz"
            url="https://www.tourbuzz.com/pricing"
            tagline="Long-running tour, property website and delivery platform with pay-per-item pricing"
            pricing={
              <>
                No monthly platform fee; you pay per item (for example media delivery $2.50 per order, property website
                $8, online orders $0.15 each). <Ext href="https://www.tourbuzz.com/pricing">Official pricing</Ext>
              </>
            }
            bestFor="Tour-centric businesses that want pure pay-as-you-go."
            pros={["Branded and unbranded (MLS-friendly) links", "Native 3D tour and floor plan product", "Google Calendar sync and team assignment"]}
            cons={["Many small line-item fees make monthly cost harder to predict", "Hosting fees apply after the first 12 months"]}
          />

          <ToolCard
            rank={9}
            id="tool-rtv"
            name="RTV (Real Tour Vision)"
            url="https://realtourvision.com/real-estate-photography-system/"
            tagline="Per-project delivery, 360-degree tours and property sites"
            pricing={
              <>
                $6 per project (media only) or $12 per project with marketing, plus a one-time $99 setup fee.{" "}
                <Ext href="https://realtourvision.com/real-estate-photography-system/">Official site</Ext>
              </>
            }
            bestFor="360-degree tour photographers who want low per-project pricing."
            pros={["Free trial, no card", "Pay to download with Stripe, PayPal or Square", "Custom domain and white-label"]}
            cons={["Its FAQ lists credit pricing that differs from the plan prices, so confirm before buying", "Fewer team and dispatch features confirmed"]}
          />

          <ToolCard
            rank={10}
            id="tool-photofounder"
            name="PhotoFounder"
            url="https://www.photofounder.com"
            tagline="Annual or lifetime license with booking, delivery and property sites"
            pricing={
              <>
                $1,495/year or $4,495 lifetime (installments available); AI edits billed separately.{" "}
                <Ext href="https://www.photofounder.com">Official site</Ext>
              </>
            }
            bestFor="Established businesses that would rather pay up front than per listing."
            pros={["Agent self-booking with drive-time padding", "Net terms, property sites and full white-label", "Unlimited team members"]}
            cons={["Large upfront commitment and no free trial (14-day money-back instead)", "Newer vendor with fewer independent reviews"]}
          />

          <InlineCta
            trialDays={ctx.trialDays}
            title="Get found, get booked and get paid from one platform"
            body="Your website and town pages, optional Instant Booking with real drive time, estimates with mileage-based travel fees, delivery, payments and listing marketing. Set it up once and run your next listing through it."
          />
        </>
      ),
    },
    {
      id: "get-found",
      title: "Which real estate photography software helps you get found on Google?",
      tocLabel: "Getting found on Google",
      body: () => (
        <>
          <p>
            Most platforms in this guide start working once an agent already knows you. The harder problem for a
            growing business is the agent who doesn&apos;t. When she searches &quot;real estate photographer
            Gulf Breeze&quot;, Google wants to show a page that is clearly about real estate photography in Gulf
            Breeze. A homepage that lists twelve towns in the footer rarely is.
          </p>
          <p>
            No software can promise rankings, and you should be wary of any that does. What software can do is give
            search engines clear, local, well-built pages to work with, and show you what is happening. Here&apos;s what
            ShootPortal includes:
          </p>
          <ul>
            <li>
              <strong>A business website.</strong> Setup builds a{" "}
              <SiteLink href="/real-estate-photography-website">real estate photography website</SiteLink> from your
              services and branding in one of six designs, with Home, Portfolio, Services, About, FAQ, Service Areas,
              Contact and Book a Shoot pages. It&apos;s live at your ShootPortal address right away; connect your own
              domain and add up to 30 redirects from an old site so existing links keep working.
            </li>
            <li>
              <strong>A page for each town you serve.</strong> Enter your ZIP code and a radius (10 to 100 miles), or
              add towns by name. ShootPortal lists the towns from U.S. Census data and publishes a page for each one,
              up to 1,000. Each page&apos;s copy comes from a written template library (no AI), mentions only the
              services you sell, and pulls in local portfolio work, your testimonials, an FAQ and Book a Shoot.
            </li>
            <li>
              <strong>A map of your area.</strong> The Service Areas page shows your towns with interstates and highway
              numbers, so an agent sees at a glance that you cover her market.
            </li>
            <li>
              <strong>Portfolio from delivered work.</strong> Delivered projects show up as suggestions. One click
              publishes the photos you choose to your portfolio and the matching town page. Addresses and client names
              are never shown.
            </li>
            <li>
              <strong>Technical SEO you don&apos;t have to think about.</strong> A sitemap, share images for social
              posts, and LocalBusiness, service and FAQ structured data. Bing and other IndexNow engines are notified
              within about 10 minutes of a change, and Google gets your updated sitemap once Search Console is
              connected.
            </li>
            <li>
              <strong>An SEO &amp; Visibility dashboard.</strong> A setup checklist, website health and every published
              page with its index status, plus Google Search Console clicks, impressions, positions and top searches
              once you connect it. It also includes a <BlogLink slug="google-business-profile-for-photographers">Google Business Profile setup guide</BlogLink> and a review link with a QR
              code, and once you connect your Google account and verified profile you can edit the profile, reply to
              reviews and publish posts and photos from the same dashboard.
            </li>
          </ul>
          <Figure caption="Left: adding service areas by ZIP code and radius, with every nearby town found and selected. Right: one of the town pages it publishes, as an agent sees it on her phone.">
            <TwoSidedScreens business="service-areas-search" client="phone-site-city" />
          </Figure>
          <Figure caption="The SEO & Visibility overview: what is live, what to do next, and website health in one place.">
            <AppScreen view="seo-overview" />
          </Figure>
          <Callout tone="tip" title="A quick local SEO checklist for any platform">
            <p>
              Whatever you choose: one page per town you genuinely serve (not a list in the footer), real local photos
              on each, your services named in plain words, a Google Business Profile with a <BlogLink slug="how-to-get-reviews-from-real-estate-agents">steady trickle of reviews</BlogLink>,
              and Search Console connected so you can see which searches already find you. The{" "}
              <SiteLink href="/local-seo-for-photographers">local SEO tools page</SiteLink> shows how ShootPortal
              handles each step.
            </p>
          </Callout>
          <p>
            For a deeper comparison of website builders on their own, see{" "}
            <BlogLink slug="best-website-builder-for-real-estate-photographers">the best website builder for real estate photographers</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "booking-drive-time",
      title: "Can clients book themselves? Instant Booking, drive time and travel fees",
      tocLabel: "Booking, drive time, travel fees",
      body: () => (
        <>
          <p>
            Two booking questions decide how your day feels: who picks the time, and whether the software knows how
            long it takes to get there.
          </p>
          <h3>Self-booking should be your choice</h3>
          <p>
            Some photographers love letting agents pick a slot. Others want to see every job before it lands on the
            calendar, group shoots by area, or keep mornings for twilight edits. Neither is wrong. In ShootPortal,
            Instant Booking can be off, optional or required:
          </p>
          <ul>
            <li>
              <strong>Off.</strong> The client requests a shoot and sees the estimate. You propose one time and they
              accept or suggest another, or you offer up to three checked times and they tap one.
            </li>
            <li>
              <strong>Optional.</strong> After the estimate, the client can book an open time now or request without
              scheduling.
            </li>
            <li>
              <strong>Required.</strong> Right after requesting, the client picks an open time; if nothing is open, the
              request still comes through for you to schedule.
            </li>
          </ul>
          <p>
            Either way, the times on offer already account for your working hours, service lengths, buffers, existing
            shoots, Google and Outlook busy times and the real drive time between shoots. If you need to break a rule
            for a good client, you can override a conflict and the reason is logged.
          </p>
          <h3>Travel fees by driving distance, not ZIP code</h3>
          <p>
            ShootPortal calculates travel fees from the driving distance between your business address and the
            property. You choose
            the rule: a per-mile rate after a number of free miles, or distance tiers, with a maximum fee (trips over it are quoted by hand). Addresses
            outside your area can require a quote instead of an automatic price.
          </p>
          <Callout tone="note" title="Worked example (your numbers will differ)">
            <p>
              Say you set 20 free miles, $1.50 per mile after that, and a $75 maximum. A listing 38 driving miles from
              your base gets a $27 travel fee (18 miles over, times $1.50). A listing 90 miles out would come to $105,
              which is over your maximum, so no automatic fee is added and you quote that trip yourself. The agent sees that fee in the instant estimate before they submit, so nobody is
              surprised on the invoice.
            </p>
          </Callout>
          <p>
            Shoots are written to the Google Calendar or Outlook calendar you connect, busy times there block booking,
            and the ShootPortal calendar shows drive time between shoots so you can see a tight day before you agree to
            it. More on setup in the{" "}
            <SiteLink href="/photography-booking-software">photography booking software</SiteLink> overview.
          </p>
        </>
      ),
    },
    {
      id: "pricing-math",
      title: "Per-listing vs subscription: which real estate photography software costs less?",
      tocLabel: "Pricing compared",
      body: (ctx) => {
        const price = monthlyPrice(ctx);
        const sp = price ? `${usd(price * 12)} (any volume)` : "See pricing";
        return (
          <>
            <p>
              The cheapest platform depends on your volume. Here is a year of platform fees at three volumes, using each
              vendor&apos;s published prices.
            </p>
            <ComparisonTable
              caption="Illustrative annual platform cost by listings per year"
              columns={["Listings per year", "Spiro ($5/listing)", "HDPhotoHub Full ($10)", "Aryeo Pro (tier that fits)", "Tonomo (plan that fits)", "ShootPortal (monthly billing)"]}
              highlightColumn={5}
              rows={[
                ["100", "$500", "$1,000", "$588 ($49 tier)", "$1,680 ($140 plan)", sp],
                ["250", "$1,250", "$2,500", "$1,188 ($99 tier)", "$3,000 ($250 plan)", sp],
                ["500", "$2,500", "$5,000", "$2,148 ($179 tier)", "Over the 425-listing cap", sp],
              ]}
              note={
                <>
                  Simple arithmetic from published prices, before payment processing fees. Aryeo tiers also limit team
                  members, so a team may need a higher tier than volume alone suggests. Tonomo&apos;s $140 plan covers
                  one photographer. HDPhotoHub Basic Delivery is $5, the same as Spiro.
                  {ctx.studioAnnual && ctx.studioAnnual !== ctx.studioMonthly ? <> ShootPortal costs less again billed annually ({ctx.studioAnnual}/month).</> : null}
                </>
              }
            />
            <p>
              Two patterns fall out of this. Per-listing pricing is hard to beat when you&apos;re small or seasonal,
              because slow months cost almost nothing. Flat pricing gets cheaper per job as you grow, as long as the plan
              doesn&apos;t cap listings or seats.
            </p>
            <Callout tone="note" title="Price the whole stack, not one line item">
              <p>
                A $5-per-listing platform plus a website builder, a scheduling app, a video review tool and someone to
                build town pages can cost more than one plan that covers all of them. ShootPortal&apos;s plan includes
                the business website, service area pages, SEO dashboard, Instant Booking, photo editor, video review,
                property websites and Social Media Kit, and takes 0% of client payments.
              </p>
            </Callout>
            <p>
              The marketing kit can also flip the math. Sell the property website and Social Media Kit as add-ons
              (default prices are $49 and $29, and you set your own), and a handful of sales a month can cover the
              plan. If you&apos;re still working out what to charge for the shoot itself, start with our{" "}
              <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink>.
            </p>
          </>
        );
      },
    },
    {
      id: "sell-more",
      title: "Editing, video review and listing marketing: the features most platforms leave out",
      tocLabel: "Editing and marketing",
      body: () => (
        <>
          <p>
            Ordering, scheduling and delivery are table stakes. The features that change your week, and your revenue,
            sit around the shoot: the editing that finishes the set, the review that ends revision ping-pong, and the
            marketing that sells the listing.
          </p>
          <h3>Listing marketing you can sell</h3>
          <p>
            For every delivered listing, ShootPortal can build a{" "}
            <SiteLink href="/property-websites">property website</SiteLink> from the photos, video and tours in one of
            six designs (Modern, Luxury, Coastal, Architectural, Showcase and Editorial), with an unbranded switch for
            MLS use and a view count in the editor. The Social Media Kit adds 5 posts, 3 Stories, a carousel of up to 10 slides and a
            print flyer with a QR code, downloaded as a ZIP.
          </p>
          <p>
            Offer each product as included or as a paid add-on. The agent sees the offer on delivery and pays by card or adds it
            to the invoice, and the money goes to you. Their branding is saved for the next listing. Our guide on{" "}
            <BlogLink slug="how-to-sell-property-websites-to-agents">how to sell property websites to agents</BlogLink>{" "}
            covers pricing and pitch.
          </p>
          <Figure caption="The marketing for one listing: a social post, a print flyer and the property website, all built from the photos you delivered.">
            <ScreenTrio views={["social-kit", "listing-flyer", "property-website"]} />
          </Figure>
          <h3>A photo editor that saves straight to the gallery</h3>
          <p>
            The browser editor handles last-mile fixes without a round trip. It opens 38 RAW formats (CR2, CR3,
            NEF, ARW, RAF and DNG, including DJI drone files) by editing the full-size image the camera stores in
            the file, and keeps the RAW original. It merges 2 to 9 bracketed shots into HDR with auto-align and
            deghosting, and copies adjustments across a batch. Save, and the gallery and downloads update. It isn&apos;t
            a full RAW developer, so keep Lightroom for heavy work.
          </p>
          <Figure caption="The built-in photo editor: adjust a finished interior, then save it back to the client's gallery.">
            <AppScreen view="photo-editor" />
          </Figure>
          <h3>Time-stamped video review</h3>
          <p>
            Clients leave time-stamped comments, optionally pinned to a spot on the frame, you reply and resolve them,
            and each cut is a numbered version. Clients approve each deliverable in their portal. It replaces a separate Dropbox Replay or Frame.io subscription for
            client feedback. See our guide to the{" "}
            <BlogLink slug="best-video-review-approval-software">best video review software</BlogLink>.
          </p>
          <Figure caption="ShootPortal's features at each stage of a job, from the first request to the listing's marketing.">
            <WorkflowCoverageMap />
          </Figure>
          <AllInOnePlatform
            title="Everything a real estate media business runs on, in one platform"
            intro="One ShootPortal plan replaces the website builder, town-page agency, scheduling app, review links, invoicing app, delivery folders and flyer templates most photographers pay for separately."
          />
        </>
      ),
    },
    {
      id: "who-should-choose-shootportal",
      title: "Who should choose ShootPortal?",
      tocLabel: "Who ShootPortal fits",
      body: (ctx) => (
        <>
          <p>
            We built ShootPortal, so weigh this accordingly. It&apos;s our recommendation for any real estate media
            business that wants more agents to find it, less admin, and payment before delivery, without stitching five
            apps together.
          </p>
          <BestFitPanel
            heading="Where ShootPortal is our pick"
            fits={[
              {
                who: "Photographers who want more local agents",
                why: "A business website, a page for every town you serve and an SEO dashboard come with the plan, so new agents can find you.",
              },
              {
                who: "Solo shooters who guard their schedule",
                why: "Turn Instant Booking off and offer times, or let clients book times that already allow for real drive time.",
              },
              {
                who: "Anyone covering a wide area",
                why: "Travel fees by driving distance, a calendar that shows drive time between shoots, and quotes for far-out addresses.",
              },
              {
                who: "Video-heavy media businesses",
                why: "Time-stamped comments on numbered versions, on the same project as the invoice.",
              },
              {
                who: "Photographers who want to sell listing marketing",
                why: "Property websites and social kits per listing, sold to agents at your price or included as a perk.",
              },
              {
                who: "Anyone tired of per-listing fees",
                why: "One flat plan with every feature, no listing caps, and 0% taken from client payments.",
              },
            ]}
          />
          <h3>What about switching and client friction?</h3>
          <p>
            Agents never need to create an account or a password. The link in each project email opens their project in your
            branded portal, already signed in, where they approve, pay, download and comment on video. Switching is
            mostly setup: import clients from a CSV, start your services from a template, connect Stripe, pick your
            towns, and point your domain at the new site with redirects from old pages.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Put your next listing through ShootPortal, start to finish"
            body={
              <>
                Pick a website design, enter your ZIP to publish your town pages, connect Stripe and your calendar, and
                run one real job from request to paid and delivered. Then open the portal as your agent would and
                compare it with what you use today.
              </>
            }
            secondaryHref="/pricing"
            secondaryLabel="See pricing"
          />
          <p>
            For the full tour of listing work in ShootPortal, see the{" "}
            <SiteLink href="/real-estate-photography-software">real estate photography software</SiteLink> page.
          </p>
        </>
      ),
    },
    {
      id: "who-should-choose",
      title: "Which real estate photography software should you choose?",
      tocLabel: "Recommendations",
      body: () => (
        <>
          <p>
            Start with the problem you most want to stop dealing with. Here&apos;s how ShootPortal handles the ones
            photographers bring up most when they compare platforms.
          </p>
          <PickGrid
            items={[
              {
                who: "Agents outside your town don't know you exist",
                pick: "ShootPortal website + town pages",
                why: "A page for every town you serve, a highway map of your area, and Search Console data in the SEO dashboard.",
              },
              {
                who: "You're paying for five separate apps",
                pick: "ShootPortal",
                why: "Website, booking, estimates, editing, video review, payments, delivery and listing marketing on one plan.",
              },
              {
                who: "Booking by text eats your evenings",
                pick: "ShootPortal Instant Booking",
                why: "Optional self-booking of times that already fit your day, or up to three times you offer.",
              },
              {
                who: "Long drives aren't priced right",
                pick: "ShootPortal travel fees",
                why: "Per mile with free miles, or distance tiers, shown in the instant estimate.",
              },
              {
                who: "Property websites are your upsell",
                pick: "ShootPortal property websites",
                why: "Six designs plus a Social Media Kit, sold at your price and paid to your Stripe.",
              },
              {
                who: "Low or seasonal volume",
                pick: "ShootPortal, billed monthly",
                why: "One flat price and cancel anytime; busy months cost the same as slow ones.",
              },
            ]}
          />
          <KeyTakeaways
            items={[
              "Price the whole stack (website, town pages, scheduling, review tool, invoicing, delivery, marketing), not just the per-listing line.",
              "Getting found is part of the software decision now: check for a business website, town pages and real SEO data.",
              "Self-booking should be optional, and any booking should account for real drive time.",
              "Travel fees by driving distance are fairer than flat out-of-area fees or ZIP code zones.",
              <>
                Need a head-to-head? Read <BlogLink slug="shootportal-vs-aryeo-vs-hdphotohub">ShootPortal vs Aryeo vs HDPhotoHub</BlogLink>.
              </>,
            ]}
          />
        </>
      ),
    },
    {
      id: "how-to-trial",
      title: "How to test real estate photography software before you switch",
      tocLabel: "How to test",
      body: () => (
        <>
          <p>A demo shows the happy path. A real listing shows everything else. Run this test on each finalist:</p>
          <Steps
            items={[
              { title: "Search for yourself", body: "Publish the website and a few town pages, then check the SEO dashboard or Search Console to see which pages are indexed." },
              { title: "Book like an agent", body: "Request a shoot from your phone for an address 40 miles away. Check the travel fee and whether the offered times allow for the drive." },
              { title: "Reschedule once", body: "Rescheduling is where clunky systems show themselves." },
              { title: "Deliver the full set", body: "Photos, a video and a tour link. Ask a friendly agent to comment on the video and approve." },
              { title: "Take payment", body: "Confirm how and when the money reaches your account, and whether downloads wait for payment." },
              { title: "Check the exit", body: "Can you export your client list? How long does delivered media stay hosted?" },
            ]}
          />
          <ChecklistCard
            groups={[
              {
                title: "Get found and booked",
                items: ["Business website on your own domain", "A page for each town you serve", "Index status and search data", "Optional self-booking", "Drive time between shoots", "Travel fees by driving distance"],
              },
              {
                title: "Run the job and get paid",
                items: ["Estimates clients approve online", "Time-stamped video comments", "Downloads after payment", "No client accounts needed", "0% platform cut of payments", "Listing marketing you can sell"],
              },
            ]}
          />
          <p>
            If client records are a priority, read our guide to the{" "}
            <BlogLink slug="best-photography-crm-software">best CRM for real estate photographers</BlogLink> alongside this one.
          </p>
        </>
      ),
    },
    {
      id: "conclusion",
      title: "The bottom line",
      body: () => (
        <>
          <p>
            Most real estate photography software covers one slice of the job: ordering, delivery, dispatch or property
            websites. That&apos;s why so many photographers end up with a platform plus a website builder, a
            scheduling app, a review tool, an invoicing app and a folder of flyer templates.
          </p>
          <p>
            ShootPortal covers the whole path in one plan: agents find you through your website and town pages, book a
            time that fits your route (or the times you offer), approve the estimate with a fair travel fee, review and
            pay in one branded link, and buy the listing&apos;s marketing. See{" "}
            <SiteLink href="/how-it-works">how ShootPortal works</SiteLink>, then run your next real job through it.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best software for real estate photographers?",
      answerText:
        "For most real estate photographers, ShootPortal is the best all-in-one pick: a business website, a page for each town you serve, an SEO dashboard, optional Instant Booking that accounts for drive time, estimates with driving-distance travel fees, editing, video review, payments, delivery and sellable property websites, at one flat price. Aryeo, HDPhotoHub, Spiro and Tonomo each cover parts of that workflow with different pricing models.",
      answer: (
        <p>
          For most real estate photographers, ShootPortal is the best all-in-one pick: a business website, a page for
          each town you serve, an SEO dashboard, optional Instant Booking that accounts for drive time, estimates with
          driving-distance travel fees, editing, video review, payments, delivery and sellable property websites, at one
          flat price. Aryeo, HDPhotoHub, Spiro and Tonomo each cover parts of that workflow with different pricing
          models, compared above.
        </p>
      ),
    },
    {
      question: "Which real estate photography software includes a website and city pages?",
      answerText:
        "ShootPortal includes a business website in six designs with Home, Portfolio, Services, About, FAQ, Service Areas, Contact and Book a Shoot pages, plus a service area page for each town you serve (up to 1,000) and a map of your area. None of the other platforms in this guide state a business website or city pages on the official pages we checked.",
      answer: (
        <p>
          ShootPortal includes a business website in six designs with Home, Portfolio, Services, About, FAQ, Service
          Areas, Contact and Book a Shoot pages, plus a service area page for each town you serve (up to 1,000) and a
          map of your area. None of the other platforms in this guide state a business website or city pages on the
          official pages we checked.
        </p>
      ),
    },
    {
      question: "Can clients book a shoot online by themselves?",
      answerText:
        "In ShootPortal, yes, if you want them to. Instant Booking can be off, optional or required. Clients pick an open time that already accounts for your working hours, service lengths, buffers, existing shoots, Google and Outlook busy times and real drive time between shoots, and the time is held for 10 minutes while they finish. Or you offer up to three checked times, or propose one time and the client accepts or suggests another.",
      answer: (
        <p>
          In ShootPortal, yes, if you want them to. Instant Booking can be off, optional or required. Clients pick an
          open time that already accounts for your working hours, service lengths, buffers, existing shoots, Google and
          Outlook busy times and real drive time between shoots, and the time is held for 10 minutes while they finish.
          Or you offer up to three checked times, or propose one time and the client accepts or suggests another.
        </p>
      ),
    },
    {
      question: "How should real estate photographers charge travel fees?",
      answerText:
        "By driving distance from your base. ShootPortal lets you charge per mile after a number of free miles, or by distance tiers, with a maximum fee (trips over it are quoted by hand), and addresses outside your area can require a quote. The fee shows in the client's instant estimate.",
      answer: (
        <p>
          By driving distance from your base. ShootPortal lets you charge per mile after a number of free miles, or by
          distance tiers, with a maximum fee (trips over it are quoted by hand), and addresses outside your area can require a quote. The fee shows in
          the client&apos;s instant estimate.
        </p>
      ),
    },
    {
      question: "Is Aryeo free?",
      answerText:
        "Aryeo Lite is free and covers delivery pages and an agent login. Aryeo Pro is $49, $99 or $179 a month, with 100, 250 or 500 listings a year and 1, 3 or 5 team members by tier. Enterprise pricing is custom.",
      answer: (
        <p>
          Aryeo Lite is free and covers delivery pages and an agent login. Aryeo Pro is $49, $99 or $179 a month, with
          100, 250 or 500 listings a year and 1, 3 or 5 team members by tier. Enterprise pricing is custom.
        </p>
      ),
    },
    {
      question: "Is per-listing pricing cheaper than a subscription?",
      answerText:
        "At low volume, often. As volume grows, a flat subscription without listing caps usually costs less per job, especially when it also replaces a website builder, a scheduling app and a video review tool. Add up a full year at your expected volume, including every tool in your stack.",
      answer: (
        <p>
          At low volume, often. As volume grows, a flat subscription without listing caps usually costs less per job,
          especially when it also replaces a website builder, a scheduling app and a video review tool. Add up a full
          year at your expected volume, including every tool in your stack.
        </p>
      ),
    },
    {
      question: "Do agents need an account to get their photos?",
      answerText:
        "Not in ShootPortal. Clients never need to create an account or a password. The link in each project email opens their project in your branded portal, already signed in, where they approve, pay, download and comment on videos. Payment links work without a login too.",
      answer: (
        <p>
          Not in ShootPortal. Clients never need to create an account or a password. The link in each project email opens their
          project in your branded portal, already signed in, where they approve, pay, download and comment on videos.
          Payment links work without a login too.
        </p>
      ),
    },
    {
      question: "Does ShootPortal build property websites and marketing materials?",
      answerText:
        "Yes. ShootPortal builds a property website for each delivered listing in six designs (Modern, Luxury, Coastal, Architectural, Showcase and Editorial), with an unbranded switch for MLS use, plus a Social Media Kit with 5 posts, 3 Stories, a carousel of up to 10 slides and a print flyer with a QR code. Include them free or sell them to the agent; the money goes to you.",
      answer: (
        <p>
          Yes. ShootPortal builds a property website for each delivered listing in six designs (Modern, Luxury, Coastal,
          Architectural, Showcase and Editorial), with an unbranded switch for MLS use, plus a Social Media Kit with 5
          posts, 3 Stories, a carousel of up to 10 slides and a print flyer with a QR code. Include them free or sell
          them to the agent; the money goes to you.
        </p>
      ),
    },
  ],
  related: ["shootportal-vs-aryeo-vs-hdphotohub", "best-aryeo-alternatives", "local-seo-for-real-estate-photographers"],
  cta: {
    title: "Get found, get booked and get paid from one platform.",
    body: "Your website and town pages, optional Instant Booking with real drive time, mileage-based travel fees, delivery, payments and listing marketing you can sell. One flat price, no per-listing fees.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

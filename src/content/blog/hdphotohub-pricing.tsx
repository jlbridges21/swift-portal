import type { BlogArticle, BlogRenderContext } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  InlineCta,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { AppScreen } from "@/components/blog/app-screen";

const HDPH_PRICING = "https://hdphotohub.com/learn-paygpricing";
const HDPH_HOME = "https://hdphotohub.com";
const STRIPE_PRICING = "https://stripe.com/pricing";

/** Parses "$59" to 59 so the cost tables track live pricing. Null when unavailable. */
function monthlyPrice(ctx: BlogRenderContext): number | null {
  if (!ctx.studioMonthly) return null;
  const n = Number(ctx.studioMonthly.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : null;
}

const usd = (n: number) => `$${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

export const article: BlogArticle = {
  slug: "hdphotohub-pricing",
  title: "HDPhotoHub pricing: per-delivery costs and break-even math",
  seoTitle: "HDPhotoHub pricing (2027): per-delivery costs explained",
  description:
    "HDPhotoHub pricing is $5 per Basic Delivery or $10 per Full Delivery, with no subscription. See the monthly cost at your volume and the break-even math.",
  excerpt:
    "HDPhotoHub has no monthly fee: you pay $5 or $10 each time you deliver a listing. This breakdown covers what each delivery includes, how you're billed, what the pricing page leaves out, what it costs at 5 to 60 listings a month, and where a flat monthly plan starts to cost less.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-26",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "hdphotohub pricing",
  secondaryKeywords: [
    "hdphotohub cost",
    "hdphotohub basic vs full delivery",
    "hdphotohub pay as you grow",
    "hdphotohub per delivery price",
    "hdphotohub marketing kit",
    "hdphotohub subscription",
    "hdphotohub vs shootportal pricing",
  ],
  readingMinutes: 11,
  cover: {
    variant: "pricetag",
    tint: "rose",
    label: "Pricing Breakdown",
    alt: "Illustration of a price tag over a pricing panel on a rose background",
  },
  disclosure: true,
  quickAnswer: {
    heading: "HDPhotoHub pricing in short",
    points: [
      <>
        <strong>$5 per Basic Delivery</strong> (USD): a white-label, login-free delivery page with full-quality media.
      </>,
      <>
        <strong>$10 per Full Delivery:</strong> everything in Basic plus the Marketing Kit with property sites,
        flyers, social graphics and automatic video reels.
      </>,
      <>
        <strong>No subscription:</strong> team members, storage, scheduling and shopping carts are included at no
        extra charge.
      </>,
      <>
        <strong>The fee comes out of the client&apos;s payment</strong> when they pay through HDPhotoHub, or on a
        monthly invoice if you bill outside it.
      </>,
      <>
        <strong>Break-even:</strong> divide any flat monthly plan by $10 to see how many Full Deliveries a month it
        takes before the flat plan costs less.
      </>,
    ],
  },
  intro: (ctx) => (
    <>
      <p>
        <strong>HDPhotoHub pricing</strong> is pay-as-you-go: $5 for each Basic Delivery and $10 for each Full
        Delivery, in US dollars, with no monthly subscription. You pay once per delivered listing, and team members,
        storage and scheduling cost nothing extra.
      </p>
      <p>
        That makes HDPhotoHub cheap in a slow month and more expensive in a busy one. This guide covers what each
        delivery includes, how billing works, what the pricing page doesn&apos;t say, and the break-even math against
        a flat plan. HDPhotoHub figures come from its{" "}
        <Ext href={HDPH_PRICING}>Pay-As-You-Grow pricing page</Ext> and <Ext href={HDPH_HOME}>home page</Ext>, checked
        on December 16, 2026.
      </p>
      <p>
        I&apos;m Jackson, a real estate and drone photographer on the Gulf Coast of Alabama, and I built ShootPortal,
        a flat-price platform{ctx.studioMonthly ? <> at {ctx.studioMonthly} a month</> : null}. So we&apos;ll compare
        the two where the math calls for it, and say plainly where HDPhotoHub is the better deal.
      </p>
    </>
  ),
  sections: [
    {
      id: "prices",
      title: "How much does HDPhotoHub cost?",
      tocLabel: "Prices",
      body: () => (
        <>
          <ComparisonTable
            caption="HDPhotoHub Pay-As-You-Grow pricing (USD, checked December 16, 2026)"
            columns={["", "Basic Delivery", "Full Delivery"]}
            rows={[
              ["Price per delivery", "$5", "$10"],
              ["White-label delivery page, no HDPhotoHub branding", "Yes", "Yes"],
              ["Full-quality uploads and login-free client access", "Yes", "Yes"],
              ["Client portal with listing history", "Yes", "Yes"],
              ["Photos, video, walkthrough links, floor plans, PDFs", "Yes", "Yes"],
              ["Marketing Kit (property sites, flyers, social graphics)", "No", "Yes"],
              ["Automatic video reels and teaser videos", "No", "Yes"],
              ["Weekly traffic report", "No", "Yes"],
            ]}
            note={
              <>
                From <Ext href={HDPH_PRICING}>HDPhotoHub&apos;s pricing page</Ext>. The page also lists prices in other
                currencies; use its currency selector if you bill outside the US.
              </>
            }
          />
          <p>
            Everything else is included with any delivery: unlimited team members, shopping carts, smart scheduling,
            business automation, monthly performance stats, and, per the page, no storage or download limits.
            Larger businesses can ask about Enterprise, which uses tailored credit-based pricing.
          </p>
        </>
      ),
    },
    {
      id: "basic-vs-full",
      title: "What's the difference between Basic and Full Delivery?",
      tocLabel: "Basic vs Full",
      body: () => (
        <>
          <p>
            Basic is the delivery itself: a branded page where the agent views and downloads the photos, video,
            walkthrough links, floor plans and PDFs, with no login and no HDPhotoHub logos. It&apos;s what most
            photographers mean by &quot;delivery.&quot;
          </p>
          <p>
            Full Delivery adds the Marketing Kit, which is the listing marketing agents use after the photos: agent and
            office branding, branded and unbranded property sites, printable flyers, social media graphics, automatic
            <BlogLink slug="real-estate-reels-vertical-video">video reels</BlogLink>, teaser videos and a weekly traffic report.
          </p>
          <h3>Which one should you buy?</h3>
          <p>
            The extra $5 is worth it when the agent actually uses the kit, or when you charge for it. If you sell a
            property website for even $25, a Full Delivery pays for itself several times over. If your agents only
            want the photos for the MLS, Basic is enough. See{" "}
            <BlogLink slug="how-to-sell-property-websites-to-agents">how to sell property websites to agents</BlogLink>{" "}
            for pricing that add-on.
          </p>
        </>
      ),
    },
    {
      id: "billing",
      title: "How does HDPhotoHub bill you?",
      tocLabel: "How billing works",
      body: () => (
        <>
          <p>
            You&apos;re charged once per delivery, at the time the delivery is purchased. The pricing page describes two
            ways it&apos;s collected:
          </p>
          <ul>
            <li>
              <strong>When the client pays through HDPhotoHub,</strong> the delivery fee is deducted from that
              transaction, so you never see a separate bill.
            </li>
            <li>
              <strong>When you bill clients outside HDPhotoHub,</strong> you get a monthly invoice for the deliveries
              you purchased.
            </li>
          </ul>
          <p>
            The home page lists payments through Stripe or Square, with deposits, <BlogLink slug="sales-tax-photography-services">sales tax collection</BlogLink>, tips, promo
            codes and a Pay to Download option that requires agents to pay in full before they can download.
          </p>
          <h3>What the pricing page doesn&apos;t state</h3>
          <ul>
            <li>Payment processing fees (you&apos;ll pay your processor&apos;s rate either way)</li>
            <li>How long delivered media stays hosted</li>
            <li>Any free trial; the home page offers a free account</li>
            <li>The price of the white-label mobile app mentioned on the home page</li>
          </ul>
          <Callout tone="note" title="Count processing in your real cost">
            <p>
              Processing is a separate cost on every platform. Stripe&apos;s <Ext href={STRIPE_PRICING}>standard US
              rate</Ext> is 2.9% plus 30 cents per domestic card payment, so a $250 shoot costs about $7.55 to process,
              more than a Basic Delivery. Check your <BlogLink slug="stripe-vs-square-vs-paypal-for-photographers">Stripe or Square rate</BlogLink> when you compare platforms.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "monthly-cost",
      title: "What does HDPhotoHub cost per month at your volume?",
      tocLabel: "Monthly cost by volume",
      body: () => (
        <>
          <p>
            Because there&apos;s no subscription, your bill is just deliveries times price. Here&apos;s what that looks
            like across a range of volumes:
          </p>
          <ComparisonTable
            caption="HDPhotoHub cost by delivery volume (illustrative)"
            columns={["Deliveries a month", "All Basic ($5)", "All Full ($10)", "Full, per year"]}
            rows={[
              ["5", "$25", "$50", "$600"],
              ["10", "$50", "$100", "$1,200"],
              ["20", "$100", "$200", "$2,400"],
              ["40", "$200", "$400", "$4,800"],
              ["60", "$300", "$600", "$7,200"],
            ]}
            note="Simple arithmetic from HDPhotoHub's published per-delivery prices. Before payment processing."
          />
          <p>
            Most businesses mix the two: Full for agents who use the marketing kit and Basic for the rest. Real estate
            work is also seasonal, and per-delivery pricing follows the season down as well as up. A January with six
            listings costs $60 at most. That flexibility is the main reason photographers pick HDPhotoHub.
          </p>
        </>
      ),
    },
    {
      id: "seasonal-year",
      title: "What does HDPhotoHub cost over a full, seasonal year?",
      tocLabel: "A seasonal year",
      body: (ctx) => {
        const price = monthlyPrice(ctx);
        const months: [string, number][] = [
          ["Jan", 6], ["Feb", 8], ["Mar", 14], ["Apr", 20], ["May", 22], ["Jun", 20],
          ["Jul", 16], ["Aug", 14], ["Sep", 12], ["Oct", 12], ["Nov", 8], ["Dec", 6],
        ];
        const total = months.reduce((a, [, n]) => a + n, 0);
        return (
          <>
            <p>
              Monthly averages hide the real pattern. Here&apos;s an illustrative solo photographer whose volume peaks
              in spring and drops in winter, delivering every listing as a Full Delivery:
            </p>
            <ComparisonTable
              caption="An illustrative seasonal year on HDPhotoHub Full Delivery"
              columns={["Month", "Deliveries", "HDPhotoHub ($10 each)", "Flat plan (monthly billing)"]}
              highlightColumn={3}
              rows={[
                ...months.map(([m, n]) => [m, String(n), usd(n * 10), price ? usd(price) : "Flat"]),
                ["Year", String(total), usd(total * 10), price ? usd(price * 12) : "Flat"],
              ]}
              note="Delivery counts are an example, not data. Prices from HDPhotoHub's pricing page and ShootPortal's live plan, before processing."
            />
            <p>
              In this example, {total} deliveries cost {usd(total * 10)} on HDPhotoHub.
              {price ? (
                <>
                  {" "}The flat plan costs {usd(price * 12)} for the year, and it&apos;s cheaper in every month with more
                  than {Math.floor(price / 10)} deliveries.
                </>
              ) : null}{" "}
              If your winter is close to zero and your spring is modest, per-delivery pricing can still win. Run the
              table with your own counts.
            </p>
          </>
        );
      },
    },
    {
      id: "teams",
      title: "How much does HDPhotoHub cost for a team?",
      tocLabel: "Team costs",
      body: () => (
        <>
          <p>
            This is where HDPhotoHub&apos;s model is strongest. Team members are unlimited and free, so adding a <BlogLink slug="how-much-to-pay-second-shooter">second
            shooter</BlogLink> or an editor doesn&apos;t change your bill; only deliveries do. Compare that with a tiered platform
            like Aryeo, whose <Ext href="https://www.aryeo.com/pricing">pricing page</Ext> caps Pro at 1, 3 or 5 team
            members by tier:
          </p>
          <ComparisonTable
            caption="Team of three, platform cost per year (illustrative)"
            columns={["Listings a year", "HDPhotoHub (all Full)", "HDPhotoHub (all Basic)", "Aryeo Pro (3 seats)"]}
            rows={[
              ["100", "$1,000", "$500", "$1,188 ($99 tier)"],
              ["250", "$2,500", "$1,250", "$1,188 ($99 tier)"],
              ["400", "$4,000", "$2,000", "$2,148 ($179 tier)"],
            ]}
            note="Arithmetic from each vendor's published prices, checked December 16, 2026."
          />
          <p>
            A small team at modest volume pays less on HDPhotoHub. As volume climbs, tiered and flat plans pull
            ahead. ShootPortal doesn&apos;t charge for staff accounts either, so for a team it comes down to the same
            per-delivery break-even as for a solo shooter.
          </p>
        </>
      ),
    },
    {
      id: "break-even",
      title: "When does a flat monthly plan cost less than HDPhotoHub?",
      tocLabel: "Break-even math",
      body: (ctx) => {
        const price = monthlyPrice(ctx);
        const breakFull = price ? Math.ceil(price / 10) : null;
        const breakBasic = price ? Math.ceil(price / 5) : null;
        const sp = price ? usd(price) : "Flat";
        return (
          <>
            <p>
              The break-even point is simple: divide the flat plan&apos;s monthly price by the per-delivery fee. Below
              that number, HDPhotoHub costs less. Above it, the flat plan does, and every extra delivery widens the
              gap.
            </p>
            {price ? (
              <p>
                With ShootPortal at {ctx.studioMonthly} a month, the break-even is <strong>{breakFull} Full
                Deliveries a month</strong>, or <strong>{breakBasic} Basic Deliveries</strong>. A photographer delivering
                20 Full listings a month pays {usd(200)} on HDPhotoHub against {sp} flat.
              </p>
            ) : null}
            <ComparisonTable
              caption="HDPhotoHub Full Delivery vs ShootPortal, monthly platform cost"
              columns={["Deliveries a month", "HDPhotoHub (all Full)", "ShootPortal (monthly billing)", "Cheaper"]}
              highlightColumn={2}
              rows={[5, 10, 20, 40, 60].map((n) => [
                String(n),
                usd(n * 10),
                sp,
                price ? (n * 10 < price ? "HDPhotoHub" : n * 10 === price ? "Even" : "ShootPortal") : "Depends on plan price",
              ])}
              note={
                <>
                  HDPhotoHub from <Ext href={HDPH_PRICING}>its pricing page</Ext>, December 16, 2026. ShootPortal
                  includes unlimited deliveries and property websites on one plan
                  {ctx.studioAnnual && ctx.studioAnnual !== ctx.studioMonthly ? <>; billed annually it&apos;s {ctx.studioAnnual} a month</> : null}.
                  Both before payment processing.
                </>
              }
            />
            <p>
              The math only compares platform fees. To compare fairly, also count what each one does that you&apos;d
              otherwise pay for. HDPhotoHub includes video reels and Square support that ShootPortal doesn&apos;t.
              ShootPortal includes a business website, town pages and video review that HDPhotoHub doesn&apos;t state.
              The full feature table is on our <SiteLink href="/compare/hdphotohub">ShootPortal vs HDPhotoHub</SiteLink>{" "}
              page.
            </p>
          </>
        );
      },
    },
    {
      id: "models",
      title: "How do per-delivery, tiered and flat pricing compare?",
      tocLabel: "Three pricing models",
      body: (ctx) => (
        <>
          <p>
            Real estate media platforms charge in three ways. Knowing which model fits your business matters more
            than any single price:
          </p>
          <ComparisonTable
            caption="Three pricing models for real estate media platforms (checked December 16, 2026)"
            columns={["", "Per delivery (HDPhotoHub)", "Tiers (Aryeo Pro)", "Flat (ShootPortal)"]}
            highlightColumn={3}
            rows={[
              ["Price", "$5 or $10 per delivery", "$49, $99 or $179 a month", ctx.studioMonthly ? `${ctx.studioMonthly} a month` : "One monthly plan"],
              ["Slow month", "Very low", "Full tier price", "Full plan price"],
              ["Busy month", "Rises with every listing", "Same, until you outgrow the tier", "Same"],
              ["Adding a team member", "Free", "Can force a higher tier", "Free staff accounts"],
              ["Listing marketing", "In the $10 Full Delivery", "Marketing center on Pro", "Included; can be sold to agents"],
              ["Best fit", "Low or very uneven volume", "Steady volume inside one tier", "Steady or growing volume"],
            ]}
            note={
              <>
                Sources: <Ext href={HDPH_PRICING}>HDPhotoHub pricing</Ext> and{" "}
                <Ext href="https://www.aryeo.com/pricing">Aryeo pricing</Ext>. ShootPortal price from the live plan.
              </>
            }
          />
          <p>
            None of these is wrong. Per-delivery pricing protects you in your first year, when volume is uncertain.
            Once you have repeat agents and a predictable spring, a fixed monthly cost is easier to plan around and
            gets cheaper per listing as you grow.
          </p>
        </>
      ),
    },
    {
      id: "other-costs",
      title: "Which costs sit outside the per-delivery fee?",
      tocLabel: "Costs beyond delivery",
      body: () => (
        <>
          <p>
            The $5 or $10 is only the platform fee. Before you decide what a delivery really costs, list the rest:
          </p>
          <ul>
            <li>
              <strong>Payment processing.</strong> Stripe or Square takes its rate on every client payment, whatever
              platform you use.
            </li>
            <li>
              <strong>The white-label app,</strong> if you want one. HDPhotoHub&apos;s home page mentions it but
              doesn&apos;t list a price, so ask before you plan on it.
            </li>
            <li>
              <strong>Your business website.</strong> HDPhotoHub doesn&apos;t state a business website or town pages,
              so most users pay for a separate <BlogLink slug="best-website-builder-for-real-estate-photographers">website builder</BlogLink>.
            </li>
            <li>
              <strong>Video revisions.</strong> HDPhotoHub doesn&apos;t state <BlogLink slug="best-video-review-approval-software">video review</BlogLink> with comments. If you cut
              listing films, you may be using another tool for revision rounds.
            </li>
            <li>
              <strong>Your time.</strong> Every tool you add means another login and another place to copy an address
              or a payment status.
            </li>
          </ul>
          <p>
            Add these to both sides of the comparison. A platform that looks more expensive per month can cost less in
            total if it replaces two other subscriptions.
          </p>
        </>
      ),
    },
    {
      id: "hdph-wins",
      title: "When is HDPhotoHub the better deal?",
      tocLabel: "Where HDPhotoHub wins",
      body: () => (
        <>
          <ul>
            <li>
              <strong>Low or uneven volume.</strong> If you deliver only a few listings most months, $5 or $10 each can
              cost less than any subscription, and there&apos;s nothing to pay in a dead month.
            </li>
            <li>
              <strong>Square or more checkout options.</strong> HDPhotoHub supports Stripe or Square, tips and promo
              codes. ShootPortal uses Stripe only and has no tips or promo codes.
            </li>
            <li>
              <strong>Video reels in the kit.</strong> Full Delivery includes automatic video reels and teaser videos.
              ShootPortal&apos;s Social Media Kit has posts, Stories, a carousel and a print flyer, not video reels.
            </li>
            <li>
              <strong>Sales tax at checkout.</strong> HDPhotoHub lists sales tax collection. ShootPortal doesn&apos;t
              calculate sales tax.
            </li>
            <li>
              <strong>A white-label app.</strong> HDPhotoHub offers one. ShootPortal&apos;s portal installs to the
              Home Screen as a web app under your business name instead.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "flat-plan",
      title: "What does a flat plan include instead?",
      tocLabel: "ShootPortal at a flat price",
      body: (ctx) => (
        <>
          <p>
            I built ShootPortal because sending agents a Google Drive folder looked unprofessional, and because a
            free instant quote on my website was the thing that set my business apart. Both ideas are in the flat plan:
          </p>
          <ul>
            <li>
              <strong>Unlimited deliveries</strong> in a branded portal, with full-size, MLS-size (2048px) and ZIP
              downloads that can stay locked until the balance is paid.
            </li>
            <li>
              <strong>Book a Shoot with an instant estimate</strong> on your own business website, with travel fees
              from real driving distance and optional Instant Booking that allows for drive time.
            </li>
            <li>
              <strong>Payments to your own Stripe account,</strong> with ShootPortal taking 0% of what clients pay.
            </li>
            <li>
              <strong>Property websites in six designs and a Social Media Kit</strong> for each listing. Include them,
              or sell them as paid add-ons at your price (the defaults are $49 and $29, and you can change both).
            </li>
            <li>
              <strong>Video review</strong> with time-stamped comments, numbered versions and client approval.
            </li>
            <li>
              <strong>Staff accounts that aren&apos;t limited,</strong> with 31 permissions.
            </li>
          </ul>
          <p>
            The flip side of a flat plan: the property website is part of what you already pay for, so every site
            you sell is margin rather than a per-delivery cost. What ShootPortal doesn&apos;t do: Square, tips, promo
            codes, sales tax, video reels in the social kit, Zillow Showcase delivery or MLS syndication.
          </p>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: the property website editor, built from the delivered listing photos.">
            <AppScreen view="property-website-editor" />
          </Figure>
          <InlineCta
            title="Deliver every listing and sell its property website for one flat price"
            body="No per-delivery fees. Deliver unlimited listings, sell property websites to agents, and get paid to your own Stripe account."
            trialDays={ctx.trialDays}
          />
        </>
      ),
    },
    {
      id: "your-numbers",
      title: "How do you run the break-even with your own numbers?",
      tocLabel: "Run your numbers",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Count last year's deliveries by month",
                body: (
                  <p>
                    Use your real monthly counts, not an average. Seasonality decides whether per-delivery or flat
                    pricing wins for you.
                  </p>
                ),
              },
              {
                title: "Split them into Basic and Full",
                body: <p>How many agents used the marketing kit? Those are your $10 deliveries.</p>,
              },
              {
                title: "Total a year on each model",
                body: (
                  <p>
                    Add up the per-delivery fees for the year, then compare with 12 months of a flat plan. Ignore
                    processing fees; they apply either way.
                  </p>
                ),
              },
              {
                title: "Add the tools around each one",
                body: (
                  <p>
                    Website builder, booking tool, video review tool. Whichever platform replaces more of them saves
                    more than the table shows.
                  </p>
                ),
              },
              {
                title: "Check what you could sell",
                body: (
                  <p>
                    If property websites become a paid add-on, subtract that revenue from the platform cost. The{" "}
                    <SiteLink href="/tools/real-estate-photography-pricing-calculator">real estate photography pricing calculator</SiteLink>{" "}
                    helps you test the package price.
                  </p>
                ),
              },
            ]}
          />
          <p>
            Comparing more than two options? Our{" "}
            <BlogLink slug="best-hdphotohub-alternatives">guide to HDPhotoHub alternatives</BlogLink> covers six, our{" "}
            <BlogLink slug="aryeo-pricing">Aryeo pricing breakdown</BlogLink> shows the tiered model, and{" "}
            <BlogLink slug="shootportal-vs-aryeo-vs-hdphotohub">ShootPortal vs Aryeo vs HDPhotoHub</BlogLink> puts all
            three side by side.
          </p>
          <h3>If you switch, you don&apos;t have to move everything</h3>
          <p>
            Since HDPhotoHub has no subscription, there&apos;s nothing to cancel. Deliver new listings on the new
            platform and leave old ones where they are; you&apos;ve already paid for them. If you also want agents to
            pay before they download, our guide to{" "}
            <BlogLink slug="get-paid-before-delivering-real-estate-photos">getting paid before you deliver</BlogLink>{" "}
            covers how to set that up on any platform.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Does HDPhotoHub have a monthly fee?",
      answerText:
        "No. HDPhotoHub's Pay-As-You-Grow pricing has no subscription. You pay $5 per Basic Delivery or $10 per Full Delivery, once per delivery. Larger businesses can ask about Enterprise credit-based pricing.",
      answer: (
        <p>
          No. HDPhotoHub&apos;s Pay-As-You-Grow pricing has no subscription. You pay $5 per Basic Delivery or $10 per
          Full Delivery, once per delivery. Larger businesses can ask about Enterprise credit-based pricing.
        </p>
      ),
    },
    {
      question: "What's included in an HDPhotoHub Full Delivery?",
      answerText:
        "Everything in Basic (a white-label, login-free delivery page with full-quality media) plus the Marketing Kit: agent and office branding, branded and unbranded property sites, flyers, social graphics, automatic video reels, teaser videos and a weekly traffic report.",
      answer: (
        <p>
          Everything in Basic (a white-label, login-free delivery page with full-quality media) plus the Marketing Kit:
          agent and office branding, branded and unbranded property sites, flyers, social graphics, automatic video
          reels, teaser videos and a weekly traffic report.
        </p>
      ),
    },
    {
      question: "Does HDPhotoHub charge for team members?",
      answerText:
        "No. HDPhotoHub includes unlimited team members at no extra cost. ShootPortal doesn't charge for staff accounts either.",
      answer: (
        <p>
          No. HDPhotoHub includes unlimited team members at no extra cost. ShootPortal doesn&apos;t charge for staff
          accounts either.
        </p>
      ),
    },
    {
      question: "How is the HDPhotoHub fee paid?",
      answerText:
        "If your client pays through HDPhotoHub, the delivery fee is deducted from that payment. If you bill clients outside HDPhotoHub, you get a monthly invoice for the deliveries you purchased.",
      answer: (
        <p>
          If your client pays through HDPhotoHub, the delivery fee is deducted from that payment. If you bill clients
          outside HDPhotoHub, you get a monthly invoice for the deliveries you purchased.
        </p>
      ),
    },
    {
      question: "Does HDPhotoHub have a free trial?",
      answerText:
        "HDPhotoHub's pages don't describe a trial period. The home page offers a free account, and because there's no subscription, you only pay when you buy a delivery.",
      answer: (
        <p>
          HDPhotoHub&apos;s pages don&apos;t describe a trial period. The home page offers a free account, and because
          there&apos;s no subscription, you only pay when you buy a delivery.
        </p>
      ),
    },
    {
      question: "When is ShootPortal cheaper than HDPhotoHub?",
      answerText:
        "Divide ShootPortal's monthly price by $10. Once you deliver more Full Deliveries than that in a month, ShootPortal's flat plan costs less, and the gap grows with every listing. Below it, HDPhotoHub costs less.",
      answer: (
        <p>
          Divide ShootPortal&apos;s monthly price by $10. Once you deliver more Full Deliveries than that in a month,
          ShootPortal&apos;s flat plan costs less, and the gap grows with every listing. Below it, HDPhotoHub costs
          less.
        </p>
      ),
    },
  ],
  related: ["best-hdphotohub-alternatives", "aryeo-pricing", "shootportal-vs-aryeo-vs-hdphotohub"],
  cta: {
    title: "Deliver every listing for one flat price, with no per-delivery fees",
    body: "Agents book from your website, pay from a link with no login, and download from your branded portal. Sell property websites at your price.",
    secondaryHref: "/pricing",
    secondaryLabel: "See pricing",
  },
};

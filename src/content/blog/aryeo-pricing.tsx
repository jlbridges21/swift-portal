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

const ARYEO_PRICING = "https://www.aryeo.com/pricing";
const ARYEO_ORDERS = "https://www.aryeo.com/products/orders";
const ZILLOW_ARYEO =
  "https://www.zillowgroup.com/news/real-estate-media-software-platform-aryeo-joins-showingtime-to-help-deliver-richer-home-shopping-experiences";
const STRIPE_PRICING = "https://stripe.com/pricing";

/** Parses "$59" to 59 so the cost tables track live pricing. Null when unavailable. */
function monthlyPrice(ctx: BlogRenderContext): number | null {
  if (!ctx.studioMonthly) return null;
  const n = Number(ctx.studioMonthly.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : null;
}

const usd = (n: number) => `$${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
const usd2 = (n: number) => `$${n.toFixed(2)}`;

export const article: BlogArticle = {
  slug: "aryeo-pricing",
  title: "Aryeo pricing explained (plans, listing caps and fees)",
  seoTitle: "Aryeo pricing (2027): plans, listing caps and fees",
  description:
    "Aryeo pricing: Lite is free, and Pro is $49, $99 or $179 a month for 100, 250 or 500 listings a year. See cost per listing and when a flat plan costs less.",
  excerpt:
    "What Aryeo costs a real estate photographer in 2027: the free Lite plan, the three Pro tiers and their listing and team caps, the add-ons and fees the pricing page lists, the cost per listing at different volumes, and how it compares with a flat-price plan.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-25",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "aryeo pricing",
  secondaryKeywords: [
    "aryeo cost",
    "aryeo pro price",
    "aryeo lite free plan",
    "aryeo listing limits",
    "aryeo team member limits",
    "how much is aryeo per month",
    "aryeo enterprise pricing",
    "aryeo vs shootportal pricing",
  ],
  readingMinutes: 11,
  cover: {
    variant: "pricetag",
    tint: "amber",
    label: "Pricing Breakdown",
    alt: "Illustration of a price tag over a pricing panel on an amber background",
  },
  disclosure: true,
  quickAnswer: {
    heading: "Aryeo pricing in short",
    points: [
      <>
        <strong>Aryeo Lite is free:</strong> branded delivery pages, a content dashboard, an agent login portal and
        media delivery for Zillow Showcase listings.
      </>,
      <>
        <strong>Aryeo Pro is $49, $99 or $179 a month,</strong> covering 100, 250 or 500 listings a year and 1, 3 or 5
        team members.
      </>,
      <>
        <strong>Enterprise is custom,</strong> booked through a call with Aryeo.
      </>,
      <>
        <strong>Extras listed:</strong> SMS notifications ($19 a month) and a branded mobile app ($179 a month). The
        page doesn&apos;t state payment processing fees or overage charges.
      </>,
      <>
        <strong>Cost per listing</strong> runs from about $4.30 to $5.88 at full use of a tier, and rises fast when you
        use less of it.
      </>,
    ],
  },
  intro: (ctx) => (
    <>
      <p>
        <strong>Aryeo pricing</strong> starts with a free Lite plan for delivery, then three Pro tiers at $49, $99 and
        $179 a month, set by how many listings you deliver a year (100, 250 or 500) and how many team members you need
        (1, 3 or 5). Larger businesses move to a custom Enterprise plan.
      </p>
      <p>
        This guide breaks down what each plan includes, what the listing and team caps mean in practice, the fees the
        pricing page does and doesn&apos;t state, and what Aryeo costs per listing at different volumes. Every Aryeo
        figure comes from its <Ext href={ARYEO_PRICING}>official pricing page</Ext>, checked on December 16, 2026.
      </p>
      <p>
        I&apos;m Jackson, a real estate and drone photographer on the Gulf Coast of Alabama, and I built ShootPortal,
        a flat-price alternative{ctx.studioMonthly ? <> at {ctx.studioMonthly} a month</> : null}. So we&apos;ll
        compare the two where it&apos;s useful, and say plainly where Aryeo is the better fit.
      </p>
    </>
  ),
  sections: [
    {
      id: "plans",
      title: "How much does Aryeo cost per month?",
      tocLabel: "Plans and prices",
      body: () => (
        <>
          <p>
            Aryeo&apos;s pricing page shows two products, Lite and Pro, and a comparison table with three paid tiers
            plus Enterprise. Here&apos;s the whole ladder in one place:
          </p>
          <ComparisonTable
            caption="Aryeo plans and limits (checked December 16, 2026)"
            columns={["Plan", "Price", "Listings per year", "Team members", "Billing"]}
            rows={[
              ["Lite", "$0, free forever", "Not stated", "Not stated", "None"],
              ["Pro, tier 1", "$49 a month", "100", "1", "Monthly; no annual price listed"],
              ["Pro, tier 2", "$99 a month", "250", "3", "Monthly; no annual price listed"],
              ["Pro, tier 3", "$179 a month", "500", "5", "Monthly; no annual price listed"],
              ["Enterprise", "Custom", "Custom; up to 500,000 CRM records", "Custom", "Book a call"],
            ]}
            note={
              <>
                From <Ext href={ARYEO_PRICING}>aryeo.com/pricing</Ext>. Pro is listed as &quot;starting at $49/month&quot;;
                the page shows no annual discount and no free trial for Pro.
              </>
            }
          />
          <h3>What Aryeo Lite includes</h3>
          <p>
            Lite is a genuinely free delivery tool: professional media delivery, a content management dashboard,
            branded delivery pages, an agent login portal, and media delivery for Zillow Showcase listings. It
            doesn&apos;t include scheduling, invoicing or the marketing center.
          </p>
          <h3>What Aryeo Pro adds</h3>
          <ul>
            <li>Advanced scheduling, plus payroll and invoicing</li>
            <li>A reporting dashboard and the marketing center</li>
            <li>The Aryeo Go mobile app</li>
            <li>Zillow integrations: Showcase Select, Virtual Staging AI and Zillow 3D Home</li>
          </ul>
          <p>
            Aryeo&apos;s <Ext href={ARYEO_ORDERS}>orders page</Ext> adds detail on checkout: online order forms, payment
            upfront, by deposit or on an invoice sent with delivery, promo codes, and <BlogLink slug="sales-tax-photography-services">sales tax</BlogLink> set by hand or
            collected automatically by location. Aryeo can also auto-assign the best team member to each appointment.
          </p>
        </>
      ),
    },
    {
      id: "caps",
      title: "What do Aryeo's listing and team caps mean in practice?",
      tocLabel: "Listing and team caps",
      body: () => (
        <>
          <p>
            Each Pro tier has two limits, and whichever you hit first decides your price. That&apos;s the part of
            Aryeo pricing that surprises people.
          </p>
          <h3>Listings per year</h3>
          <p>
            100 listings a year is about 8 a month. A solo photographer doing two shoots a day in spring passes that
            fast. The pricing page doesn&apos;t say what happens when you exceed a tier&apos;s annual listings, so ask
            on your demo whether you&apos;re moved up automatically, billed for overage, or blocked.
          </p>
          <h3>Team members</h3>
          <p>
            Team limits push you up even when listing volume doesn&apos;t. Hire one second shooter and you need 2 seats,
            which means tier 2 at $99 a month, even at 100 listings a year. Add an editor and an assistant, and you are
            at tier 3. If you&apos;re planning to grow, read{" "}
            <BlogLink slug="how-much-to-pay-second-shooter">how much to pay a second shooter</BlogLink> and add the
            software jump to that math.
          </p>
          <ComparisonTable
            caption="Which Aryeo Pro tier you need, by volume and team"
            columns={["Your business", "Listings a year", "Team", "Aryeo tier", "Monthly price"]}
            rows={[
              ["Solo, part time", "80", "1", "Tier 1", "$49"],
              ["Solo, full time", "200", "1", "Tier 2 (over 100 listings)", "$99"],
              ["Solo plus one shooter", "100", "2", "Tier 2 (over 1 seat)", "$99"],
              ["Small team", "300", "4", "Tier 3 (over 250 listings and 3 seats)", "$179"],
              ["Growing team", "600", "6", "Enterprise (over 500 listings and 5 seats)", "Custom"],
            ]}
            note="Tier logic from Aryeo's published limits. Ask Aryeo how overage is handled before you rely on a tier."
          />
        </>
      ),
    },
    {
      id: "fees",
      title: "What other fees does Aryeo charge?",
      tocLabel: "Add-ons and fees",
      body: () => (
        <>
          <p>
            The pricing page&apos;s comparison table lists two paid extras, though the labels are hard to read on the
            page, so confirm them with Aryeo:
          </p>
          <ul>
            <li>
              <strong>SMS notifications:</strong> $19 a month.
            </li>
            <li>
              <strong>Branded mobile app:</strong> $179 a month, which costs as much as the top Pro tier on its own.
            </li>
          </ul>
          <h3>Payment processing</h3>
          <p>
            Aryeo lists integrated payments but doesn&apos;t state processing fees on the pricing or orders pages we
            checked. For reference, Stripe&apos;s <Ext href={STRIPE_PRICING}>standard US rate</Ext> is 2.9% plus 30
            cents per domestic card payment, and ACH Direct Debit is 0.8% capped at $5. Ask Aryeo what it charges on
            top of the processor, if anything, because on $60,000 a year of client payments a 1% difference is $600.
          </p>
          <h3>What the page doesn&apos;t say</h3>
          <ul>
            <li>Annual pricing or an annual discount</li>
            <li>A free trial for Pro</li>
            <li>What happens when you go over a tier&apos;s listings or seats</li>
            <li>Payment processing fees</li>
          </ul>
          <Callout tone="note" title="Bring these questions to the demo">
            <p>
              Aryeo&apos;s pricing page invites you to book a call for custom combinations. Ask about overage, annual
              pricing and payment fees on that call, and get the answers in writing.
            </p>
          </Callout>
          <h3>How much do payment fees add?</h3>
          <p>
            Processing fees often cost more than the software, so put them in the same budget. Say you deliver 200
            listings a year at an average of $250. That&apos;s $50,000 in client payments. At Stripe&apos;s standard 2.9%
            plus 30 cents, card processing is $1,450 plus $60 in fixed fees, about $1,510 a year, before any platform
            markup. That cost exists on every platform that takes cards, including ShootPortal, which charges 0% on top
            of Stripe. What changes between platforms is whether anything is added on top, and whether you can <BlogLink slug="pass-credit-card-fees-to-clients">pass the
            card fee to the client</BlogLink>. ShootPortal can optionally add the card fee to the client&apos;s invoice, capped at
            3% and never on ACH payments.
          </p>
        </>
      ),
    },
    {
      id: "lite-enough",
      title: "Is Aryeo Lite enough for a real estate photographer?",
      tocLabel: "Is Lite enough?",
      body: () => (
        <>
          <p>
            For delivery alone, Lite is hard to argue with: branded delivery pages, an agent login and Showcase
            delivery for $0. The question is what you run everywhere else. On Lite, the pricing page doesn&apos;t list
            scheduling, invoicing, payroll or the marketing center, so a typical Lite user also keeps:
          </p>
          <ul>
            <li>a <BlogLink slug="best-real-estate-photography-booking-software">booking or calendar tool</BlogLink> for agents to request shoots</li>
            <li>an <BlogLink slug="best-photography-invoicing-software">invoicing tool</BlogLink>, or a payment link from Stripe, Square or PayPal</li>
            <li>a <BlogLink slug="best-website-builder-for-real-estate-photographers">website builder</BlogLink> for the business site</li>
            <li>a spreadsheet or app to track what each shooter is owed</li>
          </ul>
          <p>
            Each piece is cheap on its own, but the hidden cost is the hand-off between them: copying the address from
            an email into a calendar, sending the invoice after delivery, chasing the payment, and remembering which
            agent paid. If you&apos;re doing a few listings a month, that&apos;s fine. Once you&apos;re doing several a
            week, the time adds up faster than the subscription you&apos;re avoiding. Our{" "}
            <BlogLink slug="get-paid-before-delivering-real-estate-photos">guide to getting paid before you deliver</BlogLink>{" "}
            covers the payment side of that workflow.
          </p>
        </>
      ),
    },
    {
      id: "per-listing",
      title: "What does Aryeo cost per listing?",
      tocLabel: "Cost per listing",
      body: () => (
        <>
          <p>
            A tier is cheapest per listing when you use all of it. Here is the simple division at full use and at half
            use, before payment processing fees:
          </p>
          <ComparisonTable
            caption="Aryeo Pro cost per listing (illustrative)"
            columns={["Tier", "Annual cost", "At full use", "Cost per listing", "At half use", "Cost per listing"]}
            rows={[
              ["Tier 1, $49", "$588", "100 listings", "$5.88", "50 listings", "$11.76"],
              ["Tier 2, $99", "$1,188", "250 listings", "$4.75", "125 listings", "$9.50"],
              ["Tier 3, $179", "$2,148", "500 listings", "$4.30", "250 listings", "$8.59"],
            ]}
            note="Annual cost is 12 times the monthly price. Arithmetic from Aryeo's published tiers."
          />
          <p>
            The catch is the team limit. A two-person business at 100 listings a year pays tier 2 prices for tier 1
            volume: $1,188 a year, or $11.88 a listing. Seats, not listings, often set the real cost.
          </p>
          <h3>How does that compare with paying per delivery?</h3>
          <p>
            HDPhotoHub, a common Aryeo alternative, has no subscription: its{" "}
            <Ext href="https://hdphotohub.com/learn-paygpricing">pricing page</Ext> lists $5 per Basic Delivery and $10
            per Full Delivery (with the marketing kit), with unlimited team members. Here&apos;s how the two models
            cross over:
          </p>
          <ComparisonTable
            caption="Aryeo Pro vs HDPhotoHub Full Delivery, platform cost per year (illustrative)"
            columns={["Listings a year", "Team", "Aryeo Pro", "HDPhotoHub at $10 each"]}
            rows={[
              ["50", "1", "$588 (tier 1)", "$500"],
              ["100", "1", "$588 (tier 1)", "$1,000"],
              ["100", "3", "$1,188 (tier 2)", "$1,000"],
              ["250", "1", "$1,188 (tier 2)", "$2,500"],
              ["500", "5", "$2,148 (tier 3)", "$5,000"],
            ]}
            note="Arithmetic from each vendor's published prices, checked December 16, 2026, before payment processing."
          />
          <p>
            Per-delivery pricing wins at low volume, especially with a team, because seats are free. Aryeo&apos;s tiers
            win once you use most of a tier. Our{" "}
            <BlogLink slug="hdphotohub-pricing">HDPhotoHub pricing breakdown</BlogLink> has the full per-delivery
            math.
          </p>
        </>
      ),
    },
    {
      id: "vs-flat",
      title: "When does a flat plan cost less than Aryeo?",
      tocLabel: "Aryeo vs a flat plan",
      body: (ctx) => {
        const price = monthlyPrice(ctx);
        const annual = price ? usd(price * 12) : "See current pricing";
        const per = (listings: number) => (price ? usd2((price * 12) / listings) : "Flat");
        return (
          <>
            <p>
              ShootPortal is one plan with every feature, no annual listing cap, and staff accounts that aren&apos;t
              limited. Here&apos;s a year of platform fees side by side:
            </p>
            <ComparisonTable
              caption="Annual platform cost: Aryeo Pro vs ShootPortal"
              columns={["Your business", "Aryeo tier", "Aryeo per year", "ShootPortal per year", "ShootPortal per listing"]}
              highlightColumn={3}
              rows={[
                ["100 listings, solo", "Tier 1", "$588", annual, per(100)],
                ["100 listings, 2 people", "Tier 2", "$1,188", annual, per(100)],
                ["250 listings, solo", "Tier 2", "$1,188", annual, per(250)],
                ["500 listings, 5 people", "Tier 3", "$2,148", annual, per(500)],
                ["600 listings, 6 people", "Enterprise", "Custom", annual, per(600)],
              ]}
              note={
                <>
                  Aryeo from <Ext href={ARYEO_PRICING}>its pricing page</Ext>, December 16, 2026. ShootPortal at monthly
                  billing{ctx.studioAnnual && ctx.studioAnnual !== ctx.studioMonthly ? <>; billed annually it&apos;s {ctx.studioAnnual} a month</> : null}.
                  Both before Stripe&apos;s processing fees.
                </>
              }
            />
            {price && price < 49 ? (
              <p>
                At {ctx.studioMonthly} a month, ShootPortal costs less than every Aryeo Pro tier. Aryeo Lite is still
                cheaper if delivery pages are all you need, because it costs nothing.
              </p>
            ) : null}
            <p>
              Price also has to account for what sits around each tool. Most Aryeo users pay separately for a website
              builder and sometimes a video review tool. ShootPortal includes a business website, town pages and video
              review. The full side-by-side is on our <SiteLink href="/compare/aryeo">ShootPortal vs Aryeo</SiteLink>{" "}
              page, and our <BlogLink slug="shootportal-vs-aryeo-vs-hdphotohub">Aryeo vs HDPhotoHub comparison</BlogLink>{" "}
              adds a third option.
            </p>
          </>
        );
      },
    },
    {
      id: "aryeo-wins",
      title: "Where is Aryeo worth the price?",
      tocLabel: "Where Aryeo wins",
      body: () => (
        <>
          <p>A fair pricing guide names what you&apos;d give up. Aryeo is the better pick when:</p>
          <ul>
            <li>
              <strong>Your agents use Zillow Showcase.</strong> Aryeo delivers media for Showcase listings, even on
              Lite. ShootPortal doesn&apos;t. Zillow announced it bought Aryeo in 2023 and folded it into{" "}
              <Ext href={ZILLOW_ARYEO}>ShowingTime+</Ext>, which is why the Zillow integrations run deep. Our{" "}
              <BlogLink slug="zillow-showcase-for-photographers">Zillow Showcase guide</BlogLink> explains what
              Showcase asks of photographers.
            </li>
            <li>
              <strong>You only need free delivery pages.</strong> Nothing beats $0 if you don&apos;t need booking,
              payments or marketing.
            </li>
            <li>
              <strong>You need promo codes or automatic sales tax at checkout.</strong> Aryeo lists both. ShootPortal
              has no promo codes and doesn&apos;t calculate sales tax.
            </li>
            <li>
              <strong>You want <BlogLink slug="matterport-vs-zillow-3d-home-vs-iguide">Zillow 3D Home</BlogLink> and Virtual Staging AI connected</strong> to the same order.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "what-you-get",
      title: "What does ShootPortal include at one flat price?",
      tocLabel: "ShootPortal at a flat price",
      body: (ctx) => (
        <>
          <p>
            Here&apos;s what the flat plan covers, so you can line it up against an Aryeo tier feature for feature:
          </p>
          <ul>
            <li>
              <strong>A business website and town pages</strong> in six designs, on your own domain, with a page for
              each town you serve.
            </li>
            <li>
              <strong>Book a Shoot with an instant estimate,</strong> travel fees calculated from real driving
              distance, and optional Instant Booking of open times that allow for drive time between shoots.
            </li>
            <li>
              <strong>Payments to your own Stripe account,</strong> with deposits, login-free pay links and ShootPortal
              taking 0% of what clients pay. Downloads can stay locked until the balance is paid.
            </li>
            <li>
              <strong>Delivery</strong> in a branded portal with full-size, MLS-size (2048px) and ZIP downloads, plus
              Matterport, Kuula and CloudPano tour embeds.
            </li>
            <li>
              <strong>Video review</strong> with time-stamped comments and client approval.
            </li>
            <li>
              <strong><BlogLink slug="how-to-sell-property-websites-to-agents">Property websites</BlogLink> and a Social Media Kit</strong> for each listing, included free or sold to the
              agent at your price.
            </li>
          </ul>
          <p>
            The instant estimate is the part I&apos;d keep if I could keep only one. On my own business&apos;s website,
            a free instant quote was what set me apart from other photographers in my area, because agents could see a
            price before they ever called. That&apos;s why ShootPortal shows one the moment an agent requests a shoot.
          </p>
          <p>
            What it doesn&apos;t do: Zillow Showcase delivery, MLS or Zillow syndication, promo codes, sales tax, or
            <BlogLink slug="photography-contract-template">contract templates</BlogLink> (it e-signs PDFs you upload). Payments run through Stripe only.
          </p>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: the client sees an instant preliminary estimate right after requesting a shoot.">
            <AppScreen view="portal-estimate" />
          </Figure>
          <InlineCta
            title="Deliver every listing for one flat price, with no listing cap"
            body="Book, deliver and get paid on unlimited listings, add your whole team, and sell property websites to agents from the same plan."
            trialDays={ctx.trialDays}
          />
        </>
      ),
    },
    {
      id: "choose",
      title: "How do you choose the right Aryeo plan?",
      tocLabel: "Choosing a plan",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Count last year's listings",
                body: (
                  <p>
                    Pull your delivered listings for the past 12 months and add your expected growth. Spring is busier,
                    so plan for the yearly total, not your average month.
                  </p>
                ),
              },
              {
                title: "Count everyone who needs a login",
                body: <p>Shooters, editors and an office manager all count as team members on Pro.</p>,
              },
              {
                title: "Pick the tier that covers both numbers",
                body: <p>Use the tier table above. The higher of the two limits sets your price.</p>,
              },
              {
                title: "Add the extras you'll actually use",
                body: <p>SMS notifications, the branded app and payment fees, confirmed on your demo.</p>,
              },
              {
                title: "Price the tools around it",
                body: (
                  <p>
                    Add your website builder, booking or video review tools, then compare the total with an all-in-one
                    plan. The <SiteLink href="/tools/photography-travel-fee-calculator">travel fee calculator</SiteLink>{" "}
                    helps if you also need to set travel pricing for the new setup.
                  </p>
                ),
              },
            ]}
          />
          <h3>If you&apos;re switching away from Aryeo</h3>
          <p>
            You don&apos;t have to move every listing at once. Keep Aryeo running for listings already delivered there,
            and send new orders to the new platform. With ShootPortal, that means pointing agents to your Book a Shoot
            page, connecting your own domain to the new website, and adding redirects (up to 30) from your old page
            addresses so existing links keep working. Import your agent list from a CSV, then let your Aryeo plan lapse
            once the last active listings close.
          </p>
          <p>
            If the numbers point away from Aryeo, our{" "}
            <BlogLink slug="best-aryeo-alternatives">guide to the best Aryeo alternatives</BlogLink> compares seven
            options on price and features.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is Aryeo free?",
      answerText:
        "Aryeo Lite is free forever and covers delivery pages, a content dashboard, an agent login portal and Zillow Showcase media delivery. Scheduling, invoicing and the marketing center need Aryeo Pro, from $49 a month.",
      answer: (
        <p>
          Aryeo Lite is free forever and covers delivery pages, a content dashboard, an agent login portal and Zillow
          Showcase media delivery. Scheduling, invoicing and the marketing center need Aryeo Pro, from $49 a month.
        </p>
      ),
    },
    {
      question: "How many listings does Aryeo Pro include?",
      answerText:
        "Aryeo Pro tiers include 100 listings a year at $49 a month, 250 at $99 and 500 at $179. Above 500, Aryeo offers a custom Enterprise plan. The pricing page doesn't say how overage is handled, so ask on a demo.",
      answer: (
        <p>
          Aryeo Pro tiers include 100 listings a year at $49 a month, 250 at $99 and 500 at $179. Above 500, Aryeo
          offers a custom Enterprise plan. The pricing page doesn&apos;t say how overage is handled, so ask on a demo.
        </p>
      ),
    },
    {
      question: "How many team members can I add on Aryeo?",
      answerText:
        "One on the $49 tier, three on the $99 tier and five on the $179 tier. Larger teams need Enterprise. Adding a second shooter moves you to the $99 tier even if your listing count fits the $49 tier.",
      answer: (
        <p>
          One on the $49 tier, three on the $99 tier and five on the $179 tier. Larger teams need Enterprise. Adding a
          second shooter moves you to the $99 tier even if your listing count fits the $49 tier.
        </p>
      ),
    },
    {
      question: "Does Aryeo offer annual pricing?",
      answerText:
        "Not on its public pricing page. As of December 16, 2026, Pro is listed only as a monthly price, starting at $49 a month. Ask Aryeo about annual terms when you book a call.",
      answer: (
        <p>
          Not on its public pricing page. As of December 16, 2026, Pro is listed only as a monthly price, starting at
          $49 a month. Ask Aryeo about annual terms when you book a call.
        </p>
      ),
    },
    {
      question: "Does Aryeo have a free trial?",
      answerText:
        "Aryeo's pricing page doesn't list a free trial for Pro. Lite is free forever, so you can try delivery on Lite, and Aryeo invites you to book a call for Pro and Enterprise.",
      answer: (
        <p>
          Aryeo&apos;s pricing page doesn&apos;t list a free trial for Pro. Lite is free forever, so you can try
          delivery on Lite, and Aryeo invites you to book a call for Pro and Enterprise.
        </p>
      ),
    },
    {
      question: "Is ShootPortal cheaper than Aryeo?",
      answerText:
        "Cheaper than every Aryeo Pro tier, with no listing cap and staff accounts that aren't limited. Aryeo Lite is free, so it's cheaper if you only need delivery pages. ShootPortal doesn't deliver to Zillow Showcase.",
      answer: (
        <p>
          Cheaper than every Aryeo Pro tier, with no listing cap and staff accounts that aren&apos;t limited. Aryeo
          Lite is free, so it&apos;s cheaper if you only need delivery pages. ShootPortal doesn&apos;t deliver to
          Zillow Showcase.
        </p>
      ),
    },
  ],
  related: ["best-aryeo-alternatives", "shootportal-vs-aryeo-vs-hdphotohub", "hdphotohub-pricing"],
  cta: {
    title: "Book, deliver and get paid on every listing for one flat price",
    body: "No listing caps or seat tiers. Agents book from your website, pay from a link with no login, and download from your branded portal.",
    secondaryHref: "/pricing",
    secondaryLabel: "See pricing",
  },
};

import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  No,
  PickGrid,
  SiteLink,
  Steps,
  ToolCard,
  Yes,
} from "@/components/blog/article-parts";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { AppScreen, TwoSidedScreens } from "@/components/blog/app-screen";
import { FunnelDiagram } from "@/components/blog/business-diagrams";

const HONEYBOOK_PRICING = "https://www.honeybook.com/pricing";
const DUBSADO_PRICING = "https://www.dubsado.com/pricing";
const PIXIESET_SUITE = "https://pixieset.com/pricing-suite/";
const SHOOTPROOF_PRICING = "https://www.shootproof.com/pricing/";
const PICTIME_PRICING = "https://www.pic-time.com/pricing";
const PICTIME_DOWNLOADS =
  "https://help.pic-time.com/en/articles/7904535-how-do-i-sell-high-resolution-downloads-through-my-gallery-and-shop";
const SPROUT_PRICING = "https://getsproutstudio.com/pricing/";

export const article: BlogArticle = {
  slug: "photography-sales-software",
  title: "Photography Sales Software: What It Does and 7 Tools Compared (2027)",
  seoTitle: "Photography Sales Software (2027): 7 Tools Compared",
  description:
    "Photography sales software covers quotes, booking, add-ons, print sales and payments; Pic-Time and ShootProof sell prints, others don't. Compare 7 tools.",
  excerpt:
    "Photography sales software is whatever turns an inquiry into paid revenue: quotes and proposals, online booking, add-ons, print and download sales, follow-up and payments. We compare 7 tools on each, with official prices, and say plainly which ones sell prints and which sell services.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  updatedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "photography sales software",
  secondaryKeywords: [
    "photo sales software",
    "software to sell photography services",
    "photography proposal software",
    "photography upsell software",
    "online print sales for photographers",
    "photography sales tools",
    "sell photos online software",
    "photography quote and booking software",
  ],
  readingMinutes: 13,
  cover: {
    variant: "funnel",
    tint: "amber",
    label: "7 Tools Compared",
    alt: "Illustration of a sales funnel narrowing from inquiries to paid jobs",
  },
  disclosure: true,
  quickAnswer: {
    heading: "Quick answer",
    points: [
      <>
        <strong>Sell prints and digital downloads after the shoot:</strong> Pic-Time, ShootProof or Pixieset. Their
        galleries include stores with lab fulfillment.
      </>,
      <>
        <strong>Sell sessions with proposals and contracts:</strong> HoneyBook or Dubsado, built for wedding and
        portrait bookings.
      </>,
      <>
        <strong>Sell real estate, drone and video services:</strong> ShootPortal (our product). An instant estimate on
        the request form, proposals clients approve online, and property websites and Social Media Kits you sell to
        agents at delivery. It has no print sales.
      </>,
      <>
        <strong>Need both:</strong> Sprout Studio or the Pixieset Suite combine a studio manager with a gallery store.
      </>,
    ],
  },
  intro: (ctx) => (
    <>
      <p>
        <strong>Photography sales software</strong> is any tool that turns an inquiry into paid revenue: quotes and
        proposals, online booking, add-ons and upsells, print and download sales, follow-up and payment collection.
        Which tool fits depends on what you sell: prints and albums after a portrait session, or a service priced
        before the shoot, like a listing package.
      </p>
      <p>
        Gallery tools such as Pic-Time and ShootProof sell after the shoot. <BlogLink slug="honeybook-alternatives">CRMs such as HoneyBook</BlogLink> and Dubsado sell
        before it. ShootPortal (our product) is built for real estate, drone and video work, where the sale happens on
        the request form and again at delivery, and it doesn&apos;t sell prints at all. On my own real estate
        and drone business on the Gulf Coast of Alabama, a free instant quote on the website is what set me apart,
        and it&apos;s a big part of why I built ShootPortal.
      </p>
      <p>
        Below we compare 7 tools with prices from each official page, checked December 16, 2026
        {ctx.trialDays > 0 ? <>, and ShootPortal has a {ctx.trialDays}-day free trial if you want to test it</> : null}.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-sales-software-does",
      title: "What does photography sales software actually do?",
      tocLabel: "What it does",
      body: () => (
        <>
          <p>
            &quot;Sales&quot; covers six jobs. Few tools do all six well, so decide which ones cost you the most money
            today.
          </p>
          <Figure caption="Conceptual diagram: the stages photography sales software should cover, from first inquiry to paid add-ons.">
            <FunnelDiagram
              stages={[
                { label: "Inquiry", detail: "A client finds you and asks for a price" },
                { label: "Quote or proposal", detail: "A clear price, ideally instant, that they can approve" },
                { label: "Booking", detail: "A date and time without back-and-forth" },
                { label: "Payment", detail: "Deposit, balance and a link that works on a phone" },
                { label: "Add-ons and repeat sales", detail: "Extras at delivery, prints, the next booking" },
              ]}
            />
          </Figure>
          <h3>1. Quotes and proposals</h3>
          <p>
            A proposal is where most service sales are won or lost. Look for line items, optional extras, an expiry
            date, and approval online from a phone. Our guide to{" "}
            <BlogLink slug="photography-estimate-software">photography estimate software</BlogLink> compares this job on
            its own.
          </p>
          <h3>2. Online booking</h3>
          <p>
            A booking form that shows a price and a time while the client is still interested beats a contact form that
            waits for your reply.
          </p>
          <h3>3. Packages, add-ons and upsells</h3>
          <p>
            Tiered packages make the decision easier, and add-ons such as twilight, aerials or rush delivery raise the
            average order. See how to structure them in our guide to{" "}
            <BlogLink slug="photography-packages">photography packages</BlogLink>.
          </p>
          <h3>4. Print and download sales</h3>
          <p>
            For portrait, wedding and event work, a large share of revenue can come after the session, from prints,
            albums and downloads sold through a gallery store with lab fulfillment.
          </p>
          <h3>5. CRM follow-up</h3>
          <p>
            Reminders for unanswered proposals and <BlogLink slug="late-payment-email-templates-photographers">unpaid invoices</BlogLink>, and a record of what each client bought before.
          </p>
          <h3>6. Payments</h3>
          <p>
            <BlogLink slug="collect-deposits-online-photographers">Deposits, balances</BlogLink>, card and bank payments, and who takes a cut. Check both the software&apos;s fees and the
            processor&apos;s.
          </p>
        </>
      ),
    },
    {
      id: "comparison-table",
      title: "Photography sales software: comparison table",
      tocLabel: "Comparison table",
      body: (ctx) => (
        <>
          <p>
            Entry prices are the lowest paid or free tier on each official page. &quot;Not listed&quot; means we
            couldn&apos;t confirm it on the vendor&apos;s pricing page.
          </p>
          <ComparisonTable
            caption="Photography sales software compared by sales feature"
            columns={["Tool", "Entry price", "Quotes / proposals", "Online booking", "Print and download store", "Service add-ons sold at delivery"]}
            rows={[
              ["ShootPortal", ctx.studioMonthly ? `${ctx.studioMonthly}/mo, every feature` : "One flat plan", <Yes key="a1">Instant estimate + proposals</Yes>, <Yes key="a2">Request form, optional instant booking</Yes>, <No key="a3">No print sales</No>, <Yes key="a4">Property websites, Social Media Kit</Yes>],
              ["HoneyBook", "Starter from about $29/mo", <Yes key="b1" />, <Yes key="b2">Scheduler from Essentials</Yes>, <Yes key="b3">Native galleries since July 2026</Yes>, "Not listed"],
              ["Dubsado", "Starter $335/yr", <Yes key="c1">Proposals on Premier</Yes>, <Yes key="c2">Scheduler on Premier</Yes>, <No key="c3" />, "Not listed"],
              ["Pixieset Suite", "$28/mo billed annually", <Yes key="d1">Quotes</Yes>, <Yes key="d2">Booking site</Yes>, <Yes key="d3">Store with fulfillment</Yes>, "Not listed"],
              ["ShootProof", "Free; Starter $9.99/mo", "Invoices and contracts", "Not listed", <Yes key="e3">0% commission</Yes>, "Not listed"],
              ["Pic-Time", "Free; Beginner $8/mo", "Not listed", "Not listed", <Yes key="f3">Prints and downloads</Yes>, "Not listed"],
              ["Sprout Studio", "Lite from $19 to $24/mo", <Yes key="g1" />, <Yes key="g2" />, <Yes key="g3">Commission-free</Yes>, "Not listed"],
            ]}
            note={
              <>
                Checked December 16, 2026 on each vendor&apos;s official page, linked in the reviews below. HoneyBook
                showed promotional and regular figures side by side, so check its page for your billing term. Sprout
                Studio shows two prices per plan without labeling monthly or annual billing. Pixieset Suite is $35 on
                monthly billing.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "tools-reviewed",
      title: "The 7 photography sales tools, reviewed",
      tocLabel: "The 7 tools",
      body: (ctx) => (
        <>
          <p>
            ShootPortal is first because it&apos;s our product, but it&apos;s only the right pick if you sell services
            to agents and businesses. If prints are your income, skip to Pic-Time, ShootProof and Pixieset.
          </p>

          <ToolCard
            rank={1}
            id="tool-shootportal"
            name="ShootPortal"
            url="/"
            isShootPortal
            tagline="Sales for real estate, drone and video services: instant estimates, proposals, and add-ons agents buy at delivery"
            pricing={
              ctx.studioMonthly ? (
                <>
                  {ctx.studioMonthly}/month, one plan with every feature. ShootPortal takes 0% of client payments;
                  Stripe&apos;s processing fees apply.{ctx.trialDays > 0 ? <> {ctx.trialDays}-day free trial, no card.</> : null}
                </>
              ) : (
                <>
                  One flat monthly plan with every feature. See <SiteLink href="/pricing">current pricing</SiteLink>.
                </>
              )
            }
            bestFor="Real estate photographers, drone pilots and videographers who sell per-shoot packages to repeat clients."
            pros={[
              "Request form shows a preliminary estimate from your prices, with travel fees by driving distance",
              "Proposals with versions, a valid-until date, a PDF and online approval; discounts per line or overall",
              "Sell property websites and a Social Media Kit at delivery (defaults $49 and $29), paid by card or added to the invoice",
              "Deposits, no-login payment links and reminders; 0% of payments taken",
            ]}
            cons={[
              "No print sales or online store",
              "No marketing email campaigns or SMS, and no contract templates (you e-sign your own PDF)",
            ]}
          >
            <p>
              The sale starts on your website: the agent picks services from your catalog on the request form, sees an
              estimate including travel, and can then book a time. After the shoot, the delivery offers the property website
              and Social Media Kit as paid extras, and the money goes to your Stripe account.
            </p>
          </ToolCard>

          <Figure caption="Real ShootPortal screens: an estimate on the project (left), and the instant estimate a client sees right after requesting a shoot (right).">
            <TwoSidedScreens business="proposals" client="phone-booking-estimate" clientLabel="What the client sees" />
          </Figure>

          <ToolCard
            rank={2}
            id="tool-honeybook"
            name="HoneyBook"
            url={HONEYBOOK_PRICING}
            tagline="Proposals, contracts and payments for creative businesses"
            pricing={
              <>
                Starter from about $29/month, Essentials and Premium above it; the page shows annual and promotional
                figures side by side. 30-day trial, no card. <Ext href={HONEYBOOK_PRICING}>Official pricing</Ext>
              </>
            }
            bestFor="Wedding, portrait and event photographers who sell with a proposal, contract and payment schedule."
            pros={[
              "Proposals, contracts and invoices on every plan",
              "Scheduler, automations and up to 10 live lead forms on Essentials",
              "Unlimited lead forms and team members on Premium",
            ]}
            cons={[
              "Payments run through HoneyBook, with card rates listed from 2.7% + 10¢",
              "Galleries are new (July 2026) and no print store",
            ]}
          />

          <ToolCard
            rank={3}
            id="tool-dubsado"
            name="Dubsado"
            url={DUBSADO_PRICING}
            tagline="Customizable forms, proposals and workflows"
            pricing={
              <>
                Starter $335/year, Premier $525/year. 21-day trial of Premier, no card.{" "}
                <Ext href={DUBSADO_PRICING}>Official pricing</Ext>
              </>
            }
            bestFor="Session photographers who want to design every proposal, form and automated step themselves."
            pros={[
              "Invoices and payment schedules on both plans",
              "Proposals, advanced scheduling and workflows on Premier",
              "3 extra users free",
            ]}
            cons={["Proposals and the scheduler need Premier", "No galleries or print store"]}
          />

          <ToolCard
            rank={4}
            id="tool-pixieset-suite"
            name="Pixieset Suite"
            url={PIXIESET_SUITE}
            tagline="Galleries, store, website and studio manager in one subscription"
            pricing={
              <>
                Starter $28/month billed annually or $35 monthly; Pro $38 or $50; Ultimate $55 or $65.{" "}
                <Ext href={PIXIESET_SUITE}>Official pricing</Ext>
              </>
            }
            bestFor="Portrait and family photographers who want booking, quotes and a print store from one vendor."
            pros={[
              "Studio Manager includes quotes, invoices, e-signature contracts and a booking site",
              "Store with automatic fulfillment, coupons and gift cards",
              "Free accounts pay 15% on store sales; Pixieset says upgraded accounts pay no commission",
            ]}
            cons={[
              "Booking reminders and retainers during booking start on Pro",
              "Built around sessions, not per-listing service work",
            ]}
          />

          <ToolCard
            rank={5}
            id="tool-shootproof"
            name="ShootProof"
            url={SHOOTPROOF_PRICING}
            tagline="Client galleries with commission-free print and download sales"
            pricing={
              <>
                Free (100 photos); Starter $9.99/month or $8.33 billed annually; Standard $19.99; Professional $31.99;
                Premium $60. <Ext href={SHOOTPROOF_PRICING}>Official pricing</Ext>
              </>
            }
            bestFor="Portrait, school and event photographers whose income depends on print and download orders."
            pros={[
              "Says it will never take a commission on sales",
              "Invoices and contracts on paid plans",
              "Watermarks and digital download sales on every plan",
            ]}
            cons={["Free plan holds only 100 photos and has no invoicing", "No booking or instant quotes listed"]}
          />

          <ToolCard
            rank={6}
            id="tool-pic-time"
            name="Pic-Time"
            url={PICTIME_PRICING}
            tagline="Storytelling galleries with a print and download store"
            pricing={
              <>
                Free; Beginner $8/month ($7 billed annually); Professional $25; Advanced $50.{" "}
                <Ext href={PICTIME_PRICING}>Official pricing</Ext>
              </>
            }
            bestFor="Wedding and portrait photographers who sell albums, prints and downloads after the session."
            pros={[
              "Sells high-resolution downloads per image, in packages or by volume",
              "No commission on self-collected payments on Professional and Advanced",
              "Logo and watermark branding from Beginner",
            ]}
            cons={[
              "Commission rates for lower plans aren't listed on the pricing page",
              "No proposals or booking; pair it with a CRM",
            ]}
          >
            <p>
              Download sales options are described in <Ext href={PICTIME_DOWNLOADS}>Pic-Time&apos;s help center</Ext>.
            </p>
          </ToolCard>

          <ToolCard
            rank={7}
            id="tool-sprout-studio"
            name="Sprout Studio"
            url={SPROUT_PRICING}
            tagline="Studio management with commission-free galleries"
            pricing={
              <>
                Lite $19 to $24/month, up to Unlimited $69 to $89; the page doesn&apos;t label monthly vs. annual billing.{" "}
                <Ext href={SPROUT_PRICING}>Official pricing</Ext>
              </>
            }
            bestFor="Portrait studios that want CRM, proposals and a gallery store in one product."
            pros={["Proposals, invoices, contracts and booking listed as features", "Commission-free galleries with lab and self fulfillment", "Unlimited price lists on Pro and Unlimited"]}
            cons={["Lite caps active shoots and galleries at 10", "Trial length differs between the page and its pop-up"]}
          />
        </>
      ),
    },
    {
      id: "selling-services-vs-prints",
      title: "How is selling real estate services different from selling prints?",
      tocLabel: "Services vs prints",
      body: (ctx) => (
        <>
          <p>
            Agents don&apos;t buy prints. They buy a listing package before the shoot and, if you offer them, marketing
            extras for that listing after it. That moves the two sales moments to the request form and the delivery,
            and it&apos;s why print-store tools add little for this kind of work.
          </p>
          <h3>Sale 1: the price before the shoot</h3>
          <p>
            An agent comparing two photographers usually books the one who answers with a price first. A request form
            that shows an instant estimate, including travel by driving distance, answers that question while the agent
            is still on your site.
          </p>
          <h3>Sale 2: the extras at delivery</h3>
          <p>
            Delivery is when the agent is happiest with you and thinking about marketing the listing. That&apos;s the
            moment to offer a single-property website and ready-made social posts. Our guide on{" "}
            <BlogLink slug="how-to-upsell-real-estate-agents">how to upsell real estate agents</BlogLink> covers what to
            offer and how to price it, and{" "}
            <BlogLink slug="how-to-sell-property-websites-to-agents">selling property websites to agents</BlogLink> goes
            deeper on that product.
          </p>
          <ProductCallout title="Sell a property website with every listing you deliver">
            <p>
              In ShootPortal, offer the property website and Social Media Kit as included or paid add-ons, with an
              optional bundle price. Once you show the Marketing Kit to clients, agents see the offer in their portal and
              pay by card or add it to the invoice. The kit includes 5
              posts, 3 Stories, a carousel of up to 10 slides and a print flyer with a QR code.
              {ctx.trialDays > 0 ? <> Try it on one listing during the {ctx.trialDays}-day trial.</> : null}
            </p>
          </ProductCallout>
          <Figure caption="Real ShootPortal screen: Marketing Kit settings, with the Property Website and Social Media Kit offered as included or paid add-ons and an optional bundle price.">
            <AppScreen view="marketing-kit-tab" />
          </Figure>
          <p>
            See the designs on the <SiteLink href="/property-websites">property websites</SiteLink> page.
          </p>
          <Callout tone="note" title="What ShootPortal doesn't sell">
            <p>
              No print sales, online store or lab fulfillment. If prints and albums are a real part of your income, use
              Pic-Time, ShootProof or Pixieset for galleries, alongside whatever runs your bookings.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "how-to-choose",
      title: "How do you choose photography sales software?",
      tocLabel: "How to choose",
      body: () => (
        <>
          <p>Start from where your money comes from, not from the longest feature list.</p>
          <PickGrid
            items={[
              {
                who: "Real estate, drone and video businesses",
                pick: "ShootPortal",
                why: "Instant estimates with travel, proposals approved online, and paid property websites and social kits at delivery.",
              },
              {
                who: "Wedding and portrait sessions",
                pick: "HoneyBook or Dubsado",
                why: "Proposals, contracts and payment schedules built for session bookings.",
              },
              {
                who: "Print, album and download sales",
                pick: "Pic-Time or ShootProof",
                why: "Gallery stores with lab fulfillment and download sales.",
              },
              {
                who: "Portrait studios wanting one vendor",
                pick: "Pixieset Suite or Sprout Studio",
                why: "A studio manager and a gallery store under one subscription.",
              },
            ]}
          />
          <h3>Mistakes that cost sales</h3>
          <ul>
            <li>
              <strong>Buying a print store when you sell services.</strong> Agents and businesses rarely order prints, so
              store features go unused while the quote still takes a day.
            </li>
            <li>
              <strong>Hiding the price.</strong> A contact form that says &quot;we&apos;ll be in touch&quot; loses the
              client who wanted a number tonight.
            </li>
            <li>
              <strong>Offering extras only by email later.</strong> Add-ons sell best inside the quote or the delivery,
              where the client can say yes with one tap.
            </li>
            <li>
              <strong>Ignoring payment fees.</strong> Compare the software&apos;s commission and the card processor&apos;s
              rate together, on a realistic month of sales.
            </li>
          </ul>
          <h3>A one-week trial plan</h3>
          <Steps
            items={[
              {
                title: "Rebuild your best-selling package",
                body: "Enter your most common package with its add-ons and travel rules. If that takes an afternoon, the tool fits poorly.",
              },
              {
                title: "Request a quote as a client would",
                body: "Use your phone. Count the taps between landing on the form and seeing a price.",
              },
              {
                title: "Send and approve a proposal",
                body: "Approve it from the email on your phone and check that the deposit request follows on its own.",
              },
              {
                title: "Deliver and try the upsell",
                body: "Deliver a test project and see what the client is offered: prints, downloads or marketing extras.",
              },
              {
                title: "Add up every fee",
                body: "Subscription, commission on sales and card processing. A low plan price with a sales commission can cost more.",
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "verdict",
      title: "Our verdict",
      body: (ctx) => (
        <>
          <p>
            If your revenue comes from prints, albums and downloads, choose a gallery store: Pic-Time or ShootProof, or
            the Pixieset Suite if you also want booking and quotes. If you sell sessions with contracts, HoneyBook and
            Dubsado are the established choices.
          </p>
          <p>
            If you sell real estate, drone or video services, the sale happens on the request form and at delivery, and
            ShootPortal is built for exactly those two moments. Compare it with other full-workflow tools in our guide to
            the <BlogLink slug="best-real-estate-photography-software">best real estate photography software</BlogLink>.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Quote your next shoot instantly and sell the listing extras at delivery"
            body={
              <>
                Add your services and travel fees, share your request form, and turn on paid property websites and
                Social Media Kits. Your next agent sees a price in seconds and an offer when the photos arrive.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is photography sales software?",
      answerText:
        "Software that turns inquiries into paid revenue for a photography business: quotes and proposals, online booking, packages and add-ons, print and download sales through a gallery store, follow-up reminders and payment collection. Gallery tools such as Pic-Time and ShootProof focus on selling prints after the shoot; CRMs such as HoneyBook focus on selling the session before it.",
      answer: (
        <p>
          Software that turns inquiries into paid revenue for a photography business: quotes and proposals, online
          booking, packages and add-ons, print and download sales through a gallery store, follow-up reminders and
          payment collection. Gallery tools such as Pic-Time and ShootProof focus on selling prints after the shoot;
          CRMs such as HoneyBook focus on selling the session before it.
        </p>
      ),
    },
    {
      question: "What is the best software for selling photography prints?",
      answerText:
        "Pic-Time, ShootProof and Pixieset are built for it, with gallery stores and lab fulfillment. ShootProof says it never takes a commission on sales, Pic-Time takes no commission on self-collected payments on its Professional and Advanced plans, and Pixieset charges 15% on its free plan and no commission on upgraded accounts.",
      answer: (
        <p>
          Pic-Time, ShootProof and Pixieset are built for it, with gallery stores and lab fulfillment. ShootProof says
          it never takes a commission on sales, Pic-Time takes no commission on self-collected payments on its
          Professional and Advanced plans, and Pixieset charges 15% on its free plan and no commission on upgraded
          accounts.
        </p>
      ),
    },
    {
      question: "Does ShootPortal sell prints?",
      answerText:
        "No. ShootPortal has no print sales, online store or lab fulfillment. It sells services: an instant estimate on the request form, proposals clients approve online, and property websites and Social Media Kits that agents can buy at delivery. If you sell prints, pair a booking tool with a gallery store such as Pic-Time or ShootProof.",
      answer: (
        <p>
          No. ShootPortal has no print sales, online store or lab fulfillment. It sells services: an instant estimate on
          the request form, proposals clients approve online, and property websites and Social Media Kits that agents
          can buy at delivery. If you sell prints, pair a booking tool with a gallery store such as Pic-Time or
          ShootProof.
        </p>
      ),
    },
    {
      question: "How do real estate photographers upsell agents?",
      answerText:
        "Offer add-ons in two places: on the request form, where agents can add services such as twilight or aerials next to the main package, and at delivery, when they're thinking about marketing the listing. Property websites and ready-made social posts sell well at delivery because they use the photos the agent just approved.",
      answer: (
        <p>
          Offer add-ons in two places: on the request form, where agents can add services such as twilight or aerials
          next to the main package, and at delivery, when they&apos;re thinking about marketing the listing. Property
          websites and ready-made social posts sell well at delivery because they use the photos the agent just
          approved.
        </p>
      ),
    },
    {
      question: "Do I need separate sales and gallery software?",
      answerText:
        "Only if you sell both sessions and prints. Portrait photographers often pair a CRM such as HoneyBook with a gallery store such as Pic-Time, or use an all-in-one like the Pixieset Suite or Sprout Studio. Real estate and drone businesses rarely sell prints, so one tool that quotes, books, delivers and collects payment usually covers it.",
      answer: (
        <p>
          Only if you sell both sessions and prints. Portrait photographers often pair a CRM such as HoneyBook with a
          gallery store such as Pic-Time, or use an all-in-one like the Pixieset Suite or Sprout Studio. Real estate and
          drone businesses rarely sell prints, so one tool that quotes, books, delivers and collects payment usually
          covers it.
        </p>
      ),
    },
  ],
  related: ["photography-estimate-software", "how-to-upsell-real-estate-agents", "photography-packages"],
  cta: {
    title: "Quote this shoot in seconds, then sell the listing extras",
    body: "An instant estimate with travel on your request form, proposals agents approve from their phone, and paid property websites and Social Media Kits at delivery. One plan, 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

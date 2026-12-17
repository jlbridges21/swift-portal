import { FreeResourceCallout } from "@/components/blog/free-resource-callout";
import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  InlineCta,
  KeyTakeaways,
  No,
  PickGrid,
  SiteLink,
  ToolCard,
  Yes,
} from "@/components/blog/article-parts";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { TwoSidedScreens } from "@/components/blog/app-screen";

export const article: BlogArticle = {
  slug: "best-photography-invoicing-software",
  title: "Invoicing App for Photographers: 10 Best Compared on Fees and Deposits (2027)",
  seoTitle: "Invoicing App for Photographers: 10 Compared (2027)",
  description:
    "Card fees on a $500 photo invoice run $13.60 to $17.94 across the invoicing apps we compared. See the sourced fee table, deposit options and who each fits.",
  excerpt:
    "Ten invoicing apps photographers use, compared on published card and ACH fees, deposits, pay links and whether payment is tied to the approved proposal and the delivery.",
  category: "pricing-payments",
  authorId: "jackson-bridges",
  publishedAt: "2026-10-15",
  updatedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "invoicing app for photographers",
  secondaryKeywords: [
    "best photography invoicing software",
    "invoicing software for photographers",
    "photography invoicing software",
    "photographer invoicing software",
    "best invoicing app for photographers",
    "photography payment software",
    "photography invoice fees",
  ],
  readingMinutes: 10,
  cover: {
    variant: "invoice",
    tint: "emerald",
    label: "2027 Comparison",
    alt: "Illustration of an invoice card with a paid status on an emerald background",
  },
  disclosure: true,
  quickAnswer: {
    heading: "The short answer",
    points: [
      <>
        <strong>Real estate photographers, drone pilots and videographers: ShootPortal</strong> (our product). The
        deposit is collected when the client approves your proposal, pay links need no login, and downloads unlock when
        the balance is paid. ShootPortal takes 0% of client payments.
      </>,
      <>
        <strong>Invoices plus real bookkeeping:</strong> QuickBooks Online or FreshBooks. <strong>Free:</strong> Wave
        Starter or Square&apos;s free plan. <strong>Weddings and portraits with payment plans:</strong> HoneyBook or
        Dubsado.
      </>,
      <>
        <strong>Fees are close; workflow isn&apos;t.</strong> On a $500 card payment, published rates land within a few
        dollars of each other. ACH caps and platform fees are where real money changes hands.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The best <strong>invoicing app for photographers</strong> depends on what you shoot. For real estate, drone and
        video work, ShootPortal (our product) ties the invoice to the approved proposal and unlocks downloads when the
        client pays, while QuickBooks, FreshBooks, Wave and Square suit photographers who mainly need invoices and
        bookkeeping. On fees, published card rates put a $500 invoice within a few dollars across all ten tools, so pick
        on workflow: deposits, pay links that need no login, and whether payment is connected to delivery.
      </p>
      <p>
        Below I compare the ten tools photographers use most to bill clients, using each vendor&apos;s published card and
        ACH rates and a worked $500 example. Every competitor price links to the official page so you can check it.
      </p>
    </>
  ),
  sections: [
    {
      id: "features-to-compare",
      title: "What an invoicing app for photographers needs to do",
      tocLabel: "What to look for",
      body: () => (
        <>
          <p>
            A photographer usually needs money at two points in a job: a <BlogLink slug="photography-deposit-and-cancellation-policy">deposit that protects the date</BlogLink>, and a balance
            that arrives before the full files go out. Look for these six things:
          </p>
          <ul>
            <li>
              <strong>Estimates that turn into invoices</strong>, so the approved total carries through with no
              retyping. A{" "}
              <SiteLink href="/resources/real-estate-photography-pricing-template">real estate photography pricing template</SiteLink>{" "}
              helps you set the packages first.
            </li>
            <li>
              <strong>Deposits and a balance due later</strong>, as a percentage or a fixed amount, on the plan you&apos;d
              actually buy.
            </li>
            <li>
              <strong>Card, Apple Pay, Google Pay and ACH.</strong> ACH is slower but usually much cheaper.
            </li>
            <li>
              <strong>A pay link that opens without a login.</strong> Real estate agents won&apos;t create an account to
              pay a $250 invoice.
            </li>
            <li>
              <strong>A clear view of who owes what</strong>, with automatic reminders.
            </li>
            <li>
              <strong>Every fee added up:</strong> subscription, processing, and any per-invoice or platform percentage.
            </li>
          </ul>
          <p>
            The tools fall into three groups. Accounting apps (QuickBooks, FreshBooks, Wave) invoice and keep your books
            but know nothing about the shoot. Payment apps (Square, Stripe, PayPal) move money cheaply but don&apos;t know
            what it&apos;s for. Client and workflow platforms (HoneyBook, Dubsado, Studio Ninja, ShootPortal) start from the
            client and the job; our <BlogLink slug="best-photography-crm-software">photography CRM comparison</BlogLink>{" "}
            covers that side in depth.
          </p>
          <FreeResourceCallout resource="photography-invoice" note="Not ready for an app yet? Start with a free invoice template that calculates totals, deposit, tax, and balance due." />
        </>
      ),
    },
    {
      id: "fee-comparison",
      title: "Card and ACH fees compared (with a $500 example)",
      tocLabel: "Fee comparison",
      body: (ctx) => (
        <>
          <p>
            These are the published US rates on each vendor&apos;s official page as of October 15, 2026. Rates change,
            volume discounts exist, and your account may be priced differently, so confirm on the linked pages.
          </p>
          <ComparisonTable
            caption="Published card and ACH processing rates for photography invoicing tools, October 2026"
            columns={["Tool", "Subscription", "Card rate (US)", "ACH / bank rate", "Source"]}
            rows={[
              [
                "ShootPortal",
                "Flat monthly plan; 0% platform fee",
                "Stripe's standard rate on your own Stripe account; optional pass-through to the client (up to 3%)",
                "Optional; Stripe's standard ACH rate",
                <SiteLink key="s0" href="/pricing">Pricing</SiteLink>,
              ],
              [
                "Stripe (direct)",
                "None",
                "2.9% + 30¢",
                "0.8%, $5 cap",
                <Ext key="s1" href="https://stripe.com/pricing">stripe.com</Ext>,
              ],
              [
                "Stripe Invoicing",
                "None",
                "Stripe fees + 0.4% (Starter) or 0.5% (Plus) per paid invoice",
                "Stripe ACH fees + same invoicing %",
                <Ext key="s2" href="https://stripe.com/invoicing/pricing">stripe.com</Ext>,
              ],
              [
                "QuickBooks Online",
                "From $38/mo (Simple Start)",
                "2.99% (invoiced card)",
                "1% (a $1 minimum is shown; confirm)",
                <Ext key="s3" href="https://quickbooks.intuit.com/payments/payment-rates/">intuit.com</Ext>,
              ],
              [
                "FreshBooks",
                "From $23/mo (Lite)",
                "2.9% + 30¢",
                "1%",
                <Ext key="s4" href="https://www.freshbooks.com/pricing">freshbooks.com</Ext>,
              ],
              [
                "Wave",
                "Starter $0; Pro $19/mo",
                "2.9% + 60¢ (Starter); Amex 3.4% + 60¢",
                "Not listed on pricing page",
                <Ext key="s5" href="https://www.waveapps.com/pricing">waveapps.com</Ext>,
              ],
              [
                "Square Invoices",
                "Free plan; Plus: see Square",
                "3.3% + 30¢ (Free); 2.9% + 30¢ (Plus/Premium)",
                "1%, $1 min ($10 cap on Plus/Premium)",
                <Ext key="s6" href="https://squareup.com/help/us/en/article/5068-square-s-payment-processing-fees-and-pricing">squareup.com</Ext>,
              ],
              [
                "PayPal Invoicing",
                "None",
                "2.99% + 49¢ (cards); 3.49% + 49¢ (PayPal/Venmo checkout)",
                "1%, $10 cap",
                <Ext key="s7" href="https://www.paypal.com/us/business/paypal-business-fees">paypal.com</Ext>,
              ],
              [
                "HoneyBook",
                "From $29/mo billed yearly",
                "Page lists both 2.9% + 25¢ and 2.7% + 10¢",
                "1.5%",
                <Ext key="s8" href="https://www.honeybook.com/pricing">honeybook.com</Ext>,
              ],
              [
                "Dubsado",
                "From $335/yr",
                "2.9% + 30¢ (Dubsado Payments)",
                "0.8%, $5 cap",
                <Ext key="s9" href="https://help.dubsado.com/en/articles/15920643-dubsado-payments-processing-fees">dubsado.com</Ext>,
              ],
              [
                "Studio Ninja",
                "From $16/mo",
                "Stripe's fees (or PayPal's)",
                "Depends on processor",
                <Ext key="s10" href="https://www.studioninja.co/pricing/">studioninja.co</Ext>,
              ],
            ]}
            note={
              <>
                Rates from official vendor pages, checked October 15, 2026; HoneyBook and Dubsado plan prices match our
                December 3, 2026 check. HoneyBook&apos;s own pricing page shows two
                different starting card rates; check your account. Wave&apos;s Pro plan waives the fixed fee on the
                first 10 card transactions each month. QuickBooks&apos; page layout makes it unclear whether its $1
                minimum applies to ACH.
              </>
            }
          />
          <h3>Worked example: what a $500 invoice costs in fees</h3>
          <p>
            Here&apos;s the arithmetic on a single $500 invoice using the published rates above. This is plain math on
            the listed rates, not a measured result. It leaves out subscriptions, international cards, instant payouts,
            and any discounts your account might qualify for.
          </p>
          <ComparisonTable
            caption="Arithmetic example: processing fees on a $500 invoice at published rates"
            columns={["Tool / rate used", "Paid by card", "Paid by ACH", "You receive (card)"]}
            rows={[
              ["Stripe direct: 2.9% + 30¢ / 0.8%", "$14.80", "$4.00", "$485.20"],
              ["Stripe Invoicing Starter: above + 0.4%", "$16.80", "$6.00", "$483.20"],
              ["QuickBooks Payments: 2.99% / 1%", "$14.95", "$5.00", "$485.05"],
              ["FreshBooks Payments: 2.9% + 30¢ / 1%", "$14.80", "$5.00", "$485.20"],
              ["Wave Starter: 2.9% + 60¢", "$15.10", "Not listed", "$484.90"],
              ["Square Free plan: 3.3% + 30¢ / 1%", "$16.80", "$5.00", "$483.20"],
              ["Square Plus: 2.9% + 30¢ / 1%", "$14.80", "$5.00", "$485.20"],
              ["PayPal, standard card: 2.99% + 49¢ / 1%", "$15.44", "$5.00", "$484.56"],
              ["PayPal or Venmo checkout: 3.49% + 49¢", "$17.94", "n/a", "$482.06"],
              ["HoneyBook at 2.9% + 25¢ / 1.5%", "$14.75", "$7.50", "$485.25"],
              ["HoneyBook at 2.7% + 10¢", "$13.60", "$7.50", "$486.40"],
              ["Dubsado Payments: 2.9% + 30¢ / 0.8%", "$14.80", "$4.00", "$485.20"],
            ]}
            note={
              <>
                Arithmetic only, using the US rates published on each official page on October 15, 2026. ShootPortal and
                Studio Ninja payments run through Stripe, so Stripe&apos;s standard rates on your own account apply.
                ShootPortal adds no percentage of its own, and with card-fee pass-through turned on, the client covers
                the card fee instead of you.
              </>
            }
          />
          <p>
            On a typical card payment the processors land within a couple of dollars of each other, so the subscription
            and the workflow matter more than the card rate. ACH is where the real differences are: on a $5,000 invoice,
            Dubsado&apos;s 0.8% capped at $5 costs $5, while HoneyBook&apos;s uncapped 1.5% costs $75, by the same
            arithmetic.
          </p>
          <Callout tone="warning" title="Platform fees on top of processing">
            <p>
              Some workflow tools add their own percentage. Bloom&apos;s Starter plan, for example, publishes a{" "}
              <Ext href="https://bloom.io/pricing">1.5% platform fee</Ext> on digital payments in addition to Stripe or
              Square processing; its Standard and Plus plans don&apos;t. ShootPortal takes 0% of client payments.
            </p>
          </Callout>
          <InlineCta
            trialDays={ctx.trialDays}
            title="Keep 100% of what your clients pay"
            body="ShootPortal takes no cut of client payments. Connect your own Stripe account, turn on ACH or card-fee pass-through if you want them, and send your first pay link today."
          />
        </>
      ),
    },
    {
      id: "tools",
      title: "The 10 best invoicing apps for photographers, reviewed",
      tocLabel: "The 10 tools",
      body: (ctx) => (
        <>
          <p>
            ShootPortal is our product, and it&apos;s first because it&apos;s the only tool here where the proposal, the
            invoice and the delivery are the same project. The other nine are described from their official pages,
            including where they do better.
          </p>

          <ToolCard
            rank={1}
            id="tool-shootportal"
            name="ShootPortal"
            url="/"
            isShootPortal
            tagline="Deposits on approval, pay links with no login, and downloads that unlock on payment"
            pricing={
              ctx.studioMonthly ? (
                <>
                  {ctx.studioMonthly}/month{ctx.studioAnnual ? <>, or {ctx.studioAnnual}/month billed annually</> : null}.
                  0% platform fee; Stripe&apos;s standard processing fees apply.{" "}
                  {ctx.trialDays > 0 ? <>{ctx.trialDays}-day free trial, no card.</> : null}
                </>
              ) : (
                <>
                  Flat monthly subscription, 0% platform fee; Stripe&apos;s standard processing fees apply. See{" "}
                  <SiteLink href="/pricing">current pricing</SiteLink>.
                </>
              )
            }
            bestFor="Real estate photographers, drone pilots, and videographers who want deposits, balances, and delivery handled on the same job, under their own brand."
            pros={[
              "Instant estimate on request, with the travel fee from the real driving distance",
              "Payment is created when the client approves your proposal, with a deposit as a percentage, a fixed amount, or pay in full",
              "Pay links open without a login; card, Apple Pay, Google Pay, or optional ACH",
              "0% platform fee and optional card-fee pass-through (up to 3%)",
              "Downloads can unlock automatically once the balance is paid",
            ]}
            cons={[
              "Not full accounting and no invoice sync to QuickBooks or Xero; keep your bookkeeping tool for the books",
              "Payments run through Stripe only (no Square or PayPal)",
              "No contract templates (e-signs your own PDFs)",
            ]}
          >
            <p>
              ShootPortal approaches invoicing from the job rather than the ledger: the client approves your proposal and
              pays the deposit in one step, then pays the balance from a link while the downloads stay locked.
            </p>
          </ToolCard>

          <Figure caption="Real ShootPortal screens: the project's payments tab with total billed, deposit, balance and what's outstanding (left), and the client's portal with the media ready and a Pay Now button (right).">
            <TwoSidedScreens business="payments" client="phone-portal-pay" />
          </Figure>

          <ToolCard
            rank={2}
            id="tool-quickbooks"
            name="QuickBooks Online"
            url="https://quickbooks.intuit.com/pricing/"
            tagline="Full accounting with invoicing and QuickBooks Payments built in"
            pricing={
              <>
                Free plan (1 user); Simple Start $38/mo, Essentials $85/mo, Plus $140/mo, Advanced $340/mo regular
                price, with promotional discounts for the first months (
                <Ext href="https://quickbooks.intuit.com/pricing/">official pricing</Ext>).
              </>
            }
            bestFor="Photographers who want invoicing and real bookkeeping in the same system, or who work with an accountant."
            pros={[
              "Invoices post straight into your books",
              "The tool most accountants already know",
            ]}
            cons={[
              "Knows nothing about shoots, galleries, or delivery",
              "Estimates, deposits, and partial payments weren't confirmed per plan on the pricing page; check before buying",
            ]}
          >
            <p>
              The safe choice if tax time is your biggest headache. Many photographers keep it as the books of record and
              send client-facing payment requests from a workflow tool.
            </p>
          </ToolCard>

          <ToolCard
            rank={3}
            id="tool-freshbooks"
            name="FreshBooks"
            url="https://www.freshbooks.com/pricing"
            tagline="Polished invoicing and accounting for solo service businesses"
            pricing={
              <>
                Lite $23/mo (5 billable clients), Plus $43/mo (50 clients), Premium $70/mo (unlimited), with intro
                promos (<Ext href="https://www.freshbooks.com/pricing">official pricing</Ext>).
              </>
            }
            bestFor="Solo photographers who want clean invoices, estimates, deposits, and time and expense tracking."
            pros={[
              "Estimates, recurring invoices, deposits, and a client portal on all plans",
              "Same published rates whether you use FreshBooks Payments or Stripe through FreshBooks",
            ]}
            cons={["Lite plan's 5-billable-client limit is tight for most photographers", "No shoot scheduling or media delivery"]}
          >
            <p>
              Friendlier than QuickBooks for a one-person business. Watch the client limits: a real estate photographer
              with a dozen regular agents is already past Lite.
            </p>
          </ToolCard>

          <ToolCard
            rank={4}
            id="tool-wave"
            name="Wave"
            url="https://www.waveapps.com/pricing"
            tagline="Free invoicing and basic accounting for budget-conscious beginners"
            pricing={
              <>
                Starter $0 with unlimited estimates and invoices; Pro $19/mo or $190/yr (
                <Ext href="https://www.waveapps.com/pricing">official pricing</Ext>).
              </>
            }
            bestFor="New photographers who need professional invoices without a monthly bill."
            pros={[
              "Free plan with unlimited estimates and invoices",
              "Pro waives the fixed card fee on the first 10 transactions each month",
              "Pro adds automated late-payment reminders",
            ]}
            cons={["60¢ fixed card fee is double the 30¢ most processors charge", "ACH fee not listed on the pricing page"]}
          >
          </ToolCard>

          <ToolCard
            rank={5}
            id="tool-square"
            name="Square Invoices"
            url="https://squareup.com/us/en/invoices/pricing"
            tagline="Free invoicing with deposits, estimates, and Square's in-person ecosystem"
            pricing={
              <>
                Free plan available; Plus pricing isn&apos;t shown on the page we checked, see{" "}
                <Ext href="https://squareup.com/us/en/invoices/pricing">Square&apos;s invoices pricing</Ext>. Fees are in
                the table above.
              </>
            }
            bestFor="Photographers who already use Square for in-person sales, prints, or events."
            pros={[
              "Free plan includes estimates and deposit requests with a separate balance due date",
              "Same account as Square's card readers",
            ]}
            cons={["The free plan's card rate is the highest standard rate in this table", "No cap on ACH on the free plan"]}
          >
            <p>
              Square&apos;s free plan is genuinely capable: deposits with a separate due date for the balance are exactly
              what photographers need.
            </p>
          </ToolCard>

          <ToolCard
            rank={6}
            id="tool-stripe"
            name="Stripe Invoicing"
            url="https://stripe.com/invoicing/pricing"
            tagline="Pay-per-invoice billing from the processor most photography tools run on"
            pricing={
              <>
                No monthly fee. Starter 0.4% per paid invoice; Plus 0.5% (adds quotes) (
                <Ext href="https://stripe.com/invoicing/pricing">invoicing pricing</Ext>), plus Stripe payment fees: 2.9% +
                30¢ for US cards, ACH 0.8% capped at $5 (<Ext href="https://stripe.com/pricing">Stripe pricing</Ext>).
              </>
            }
            bestFor="Tech-comfortable photographers who want low ACH costs and no subscription."
            pros={["Cheapest published ACH rate in this guide, with a $5 cap", "No subscription; you only pay when an invoice is paid"]}
            cons={["Built for businesses in general, not photographers", "The per-invoice percentage stacks on top of processing"]}
          >
          </ToolCard>

          <ToolCard
            rank={7}
            id="tool-paypal"
            name="PayPal Invoicing"
            url="https://www.paypal.com/us/business/paypal-business-fees"
            tagline="Invoices clients can pay with PayPal, Venmo, cards, or bank"
            pricing={
              <>
                No subscription. Cards 2.99% + 49¢; PayPal or Venmo checkout 3.49% + 49¢; Pay by Bank 1% capped at $10 (
                <Ext href="https://www.paypal.com/us/business/paypal-business-fees">PayPal fees</Ext>).
              </>
            }
            bestFor="Photographers whose clients specifically want to pay with PayPal or Venmo."
            pros={["Familiar to almost every client", "Venmo and Pay Later options", "No monthly cost"]}
            cons={["The PayPal/Venmo checkout rate is the highest card-style rate here", "No connection to your jobs or deliveries"]}
          >
          </ToolCard>

          <ToolCard
            rank={8}
            id="tool-honeybook"
            name="HoneyBook"
            url="https://www.honeybook.com/pricing"
            tagline="All-in-one creative CRM with proposals, contracts, and payment plans"
            pricing={
              <>
                Starter $29/mo, Essentials $49/mo, Premium $109/mo billed yearly (
                <Ext href="https://www.honeybook.com/pricing">official pricing</Ext>).
              </>
            }
            bestFor="Portrait, wedding, and event photographers who want proposals, contracts, and invoices in one flow."
            pros={[
              "One-time, recurring, and custom payment schedules with autopay and reminders",
              "Proposals, contracts, and invoices on every plan",
              "QuickBooks Online integration on Essentials and up",
            ]}
            cons={["1.5% ACH with no stated cap gets expensive on large invoices", "Photo galleries only arrived in July 2026; no video review or MLS-size delivery"]}
          >
            <p>
              The reference point for &quot;proposal, contract, and invoice in one click.&quot; Strong for weddings and
              portraits with multi-payment plans.
            </p>
          </ToolCard>

          <ToolCard
            rank={9}
            id="tool-dubsado"
            name="Dubsado"
            url="https://www.dubsado.com/pricing"
            tagline="Customizable CRM with payment schedules and low-cost capped ACH"
            pricing={
              <>
                Starter $335/yr, Premier $525/yr (<Ext href="https://www.dubsado.com/pricing">official pricing</Ext>).
              </>
            }
            bestFor="Photographers billing large invoices who want deposits plus installments and deep customization."
            pros={["Payment schedules with deposits and installments on both plans", "ACH capped at $5, the same as Stripe direct"]}
            cons={["Automated workflows are Premier-only", "No gallery or media delivery"]}
          >
          </ToolCard>

          <ToolCard
            rank={10}
            id="tool-studio-ninja"
            name="Studio Ninja"
            url="https://www.studioninja.co/pricing/"
            tagline="Budget photography CRM with quotes, invoices, and accounting integrations"
            pricing={
              <>
                Starter $16/mo ($160/yr, 5 active jobs), Pro $27/mo ($270/yr), Master $40/mo ($400/yr) in USD (
                <Ext href="https://www.studioninja.co/pricing/">official pricing</Ext>). Payments through Stripe or PayPal at
                their standard fees.
              </>
            }
            bestFor="Solo and small-team photographers who want CRM, invoicing, and a QuickBooks or Xero connection on a budget."
            pros={["Stripe, Xero, and QuickBooks integrations listed on all tiers", "Quotes, invoices, payment schedules, and a client portal"]}
            cons={["Starter caps you at 5 active jobs", "Galleries via Pic-Time or ShootProof, not native"]}
          >
          </ToolCard>

        </>
      ),
    },
    {
      id: "feature-table",
      title: "Feature comparison at a glance",
      tocLabel: "Feature table",
      body: () => (
        <>
          <p>
            &quot;Not confirmed&quot; means we couldn&apos;t verify the feature on the vendor&apos;s official pages, not
            that it&apos;s missing.
          </p>
          <ComparisonTable
            caption="Photography invoicing software feature comparison, October 2026"
            columns={["Tool", "Estimates", "Deposits / schedules", "Client portal", "Payments processed by", "Accounting", "Tied to delivery"]}
            highlightColumn={undefined}
            rows={[
              ["ShootPortal", <Yes key="a1">Proposals with versions</Yes>, <Yes key="a2">% or fixed, on approval</Yes>, <Yes key="a3">Branded, no login to pay</Yes>, "Your own Stripe account (Stripe Connect), 0% platform fee", "Receipts + client revenue records", <Yes key="a5">Optional: downloads unlock when paid in full</Yes>],
              ["QuickBooks Online", "Confirm per plan", "Confirm per plan", "Not confirmed", "QuickBooks Payments", <Yes key="b1">Full</Yes>, <No key="b2" />],
              ["FreshBooks", <Yes key="c1" />, <Yes key="c2" />, <Yes key="c3" />, "FreshBooks Payments or Stripe", <Yes key="c4" />, <No key="c5" />],
              ["Wave", <Yes key="d1" />, "Not confirmed", "Not confirmed", "Wave (approval required)", <Yes key="d2">Basic</Yes>, <No key="d3" />],
              ["Square Invoices", <Yes key="e1" />, <Yes key="e2" />, "Not confirmed", "Square", <No key="e3" />, <No key="e4" />],
              ["Stripe Invoicing", <Yes key="f1">Quotes on Plus</Yes>, "Not confirmed", "Not confirmed", "Stripe", <No key="f2" />, <No key="f3" />],
              ["PayPal Invoicing", "Not confirmed", "Not confirmed", "Not confirmed", "PayPal", <No key="g1" />, <No key="g2" />],
              ["HoneyBook", <Yes key="h1">Proposals</Yes>, <Yes key="h2" />, <Yes key="h3" />, "HoneyBook (built in)", <Yes key="h4">QBO sync (Essentials+)</Yes>, <No key="h5" />],
              ["Dubsado", <Yes key="i1">Proposals</Yes>, <Yes key="i2" />, <Yes key="i3" />, "Dubsado Payments, Stripe, PayPal, or Square", <Yes key="i4">Integration (Premier)</Yes>, <No key="i5" />],
              ["Studio Ninja", <Yes key="j1">Quotes</Yes>, <Yes key="j2" />, <Yes key="j3" />, "Stripe or PayPal", <Yes key="j4">Xero / QuickBooks</Yes>, <No key="j5" />],
            ]}
            note={
              <>
                Features from official vendor pages, checked October 15, 2026. &quot;Tied to delivery&quot; means the
                payment can control access to the finished files in the same tool, rather than living on a separate
                invoice.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "deposits-late-payments-processors",
      title: "Deposits, late payments and processors: the short version",
      tocLabel: "Deposits and late payments",
      body: () => (
        <>
          <p>
            Step by step: how to <BlogLink slug="collect-deposits-online-photographers">collect deposits online</BlogLink>.
          </p>
          <h3>Deposits</h3>
          <p>
            A deposit at approval protects the date you held, and collecting the balance before releasing final files
            protects the work. FreshBooks, Square, <BlogLink slug="honeybook-pricing">HoneyBook</BlogLink>, Dubsado, Studio Ninja and ShootPortal list deposits or payment
            schedules; for the others we couldn&apos;t confirm it per plan, so check before you buy. For policy wording, see{" "}
            <BlogLink slug="get-paid-before-delivering-real-estate-photos">getting paid before you deliver</BlogLink>.
          </p>
          <h3>Late payments</h3>
          <p>
            Most <BlogLink slug="realtor-wont-pay-photographer">collection problems</BlogLink> start when full files go out before the balance is paid. Automatic reminders (Wave
            Pro, HoneyBook autopay, ShootPortal at 24 hours, 3 days or 7 days) and downloads that wait for payment do more
            than a <BlogLink slug="late-payment-email-templates-photographers">sterner email</BlogLink>.
          </p>
          <h3>Stripe vs Square vs PayPal</h3>
          <p>
            Stripe publishes 2.9% + 30¢ for cards and 0.8% capped at $5 for ACH, and powers ShootPortal and Studio Ninja.
            Square suits photographers who also sell in person, and its paid plans match Stripe&apos;s card rate. PayPal
            costs the most at checkout but is the one some clients insist on.
          </p>
          <p>
            See our full <BlogLink slug="stripe-vs-square-vs-paypal-for-photographers">Stripe vs Square for photographers</BlogLink> comparison.
          </p>
        </>
      ),
    },
    {
      id: "shootportal-payments",
      title: "How ShootPortal handles deposits, balances and delivery",
      tocLabel: "ShootPortal payments",
      body: (ctx) => (
        <>
          <ol>
            <li>
              A request comes in through your website or branded form, and the client sees a preliminary estimate from your
              service catalog, with the travel fee priced from the driving distance (per mile after free miles, or
              distance tiers). For the quoting step on its own, compare{" "}
              <BlogLink slug="photography-estimate-software">photography estimate software</BlogLink>.
            </li>
            <li>
              You send an official proposal. The client clicks Approve Proposal, the payment is created automatically, and
              they pay the deposit right then.
            </li>
            <li>You shoot, edit and upload. The client reviews photos and comments on video in the same project.</li>
            <li>
              The client pays the balance from the Pay Now button or a pay link in their email, no login needed.
            </li>
            <li>Downloads unlock automatically, <SiteLink href="/resources/photography-receipt-template">a receipt</SiteLink> is emailed, and the project moves to Delivered on its own.</li>
          </ol>
          <Figure caption="Real ShootPortal screens: the proposal on your side (left) and what your client sees, with the deposit terms and an Approve Proposal button. Approval creates the payment automatically.">
            <TwoSidedScreens business="proposals" client="portal-proposal" />
          </Figure>
          <p>
            Money goes straight to your own Stripe account through Stripe Connect, and ShootPortal takes 0% of it. It
            isn&apos;t an accounting ledger, so keep QuickBooks or Xero for expenses and tax reports, and import past
            payments from a CSV if you switch mid-year. You can also sell a property website or Social Media Kit to the
            agent on the same invoice.
          </p>
          <p>
            For the books themselves, see our <BlogLink slug="photography-accounting-software">photography accounting software</BlogLink> comparison.
          </p>
          <ProductCallout title="Booking, billing and delivery on one project">
            <p>
              The same project that holds the invoice also holds the booking and the files. See how it compares as{" "}
              <BlogLink slug="best-real-estate-photography-booking-software">real estate photography booking software</BlogLink>{" "}
              and as <BlogLink slug="best-real-estate-photography-delivery-software">real estate photo delivery software</BlogLink>,
              or how the branded <SiteLink href="/photography-client-portal">client portal for photographers</SiteLink> looks
              to the person paying.
            </p>
          </ProductCallout>
          <p>
            For a closer look at proposals, deposits and card payments, see the{" "}
            <SiteLink href="/photography-invoicing-software">photography invoicing software</SiteLink> page.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Get your next deposit and balance paid without chasing either"
            body={
              <>
                Connect your Stripe account during setup, add your services, and run one real job: the client approves the
                proposal and pays the deposit, pays the balance from a link, and downloads the files the moment it
                clears. ShootPortal keeps none of it.
              </>
            }
            secondaryHref="/pricing"
            secondaryLabel="See pricing"
          />
        </>
      ),
    },
    {
      id: "recommendations",
      title: "Which invoicing app fits your photography business?",
      tocLabel: "Recommendations",
      body: () => (
        <>
          <PickGrid
            items={[
              {
                who: "Real estate, drone and video",
                pick: "ShootPortal",
                why: "Proposal approval creates the invoice, clients pay from a link without logging in, and downloads unlock on payment.",
              },
              {
                who: "Full bookkeeping and tax reports",
                pick: "QuickBooks Online or FreshBooks",
                why: "Invoices post to your books. Pair either with ShootPortal if you also want billing tied to delivery.",
              },
              {
                who: "No monthly bill",
                pick: "Wave Starter or Square Free",
                why: "Unlimited invoices for $0; you pay a little more per card payment.",
              },
              {
                who: "Weddings and portraits with payment plans",
                pick: "HoneyBook or Dubsado",
                why: "Proposals, contracts and installment schedules; Dubsado's ACH cap suits large invoices.",
              },
              {
                who: "Clients who insist on PayPal or Venmo",
                pick: "PayPal Invoicing",
                why: "The most familiar checkout, at the highest rate in this guide.",
              },
            ]}
          />
          <KeyTakeaways
            items={[
              "On a typical card payment, published rates land within a couple of dollars of each other. Platform fees and ACH caps matter more.",
              "Take a deposit at approval and tie the balance to delivery.",
              "The best invoice is one the client never has to look for: created on approval, paid from a link, with no login.",
            ]}
          />
        </>
      ),
    },
    {
      id: "conclusion",
      title: "The bottom line",
      body: () => (
        <>
          <p>
            General tools like QuickBooks, FreshBooks, Wave and Square send invoices well, but they don&apos;t know when
            the shoot happened or whether the files went out. For real estate photographers, drone pilots and
            videographers, ShootPortal is the pick: the deposit is collected when the proposal is approved, the client pays
            from a link, the downloads unlock on payment, and you keep every dollar minus Stripe&apos;s fee. See{" "}
            <SiteLink href="/how-it-works">how ShootPortal&apos;s workflow fits together</SiteLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best invoicing app for photographers?",
      answerText:
        "For real estate photographers, drone pilots, and videographers, ShootPortal: the invoice is created when the client approves the proposal, deposits are collected on approval, clients pay from a link without logging in, and downloads unlock on payment, with 0% taken from payments. For invoices plus bookkeeping, QuickBooks Online or FreshBooks; for a free option, Wave or Square; for weddings and portraits with payment plans, HoneyBook or Dubsado.",
      answer: (
        <p>
          For real estate photographers, drone pilots, and videographers, ShootPortal: the invoice is created when the
          client approves the proposal, deposits are collected on approval, clients pay from a link without logging in,
          and downloads unlock on payment, with 0% taken from payments. For invoices plus bookkeeping, QuickBooks Online
          or FreshBooks; for a free option, Wave or Square; for weddings and portraits with payment plans, HoneyBook or
          Dubsado.
        </p>
      ),
    },
    {
      question: "Do I need an invoicing app for my photography business?",
      answerText:
        "If you bill clients every week, yes: an app lets clients pay by card from a link, tracks who owes what and sends reminders, which a document template can't. If you invoice only occasionally, a free plan such as Wave Starter or Square's free plan, or a free invoice template, is enough to start.",
      answer: (
        <p>
          If you bill clients every week, yes: an app lets clients pay by card from a link, tracks who owes what and
          sends reminders, which a document template can&apos;t. If you invoice only occasionally, a free plan such as
          Wave Starter or Square&apos;s free plan, or a free invoice template, is enough to start.
        </p>
      ),
    },
    {
      question: "What are the cheapest payment processing fees for photographers?",
      answerText:
        "For US cards, most published rates are about 2.9% plus a fixed fee, so a $500 card payment works out to roughly $13.60 to $17.94 in fees across the tools compared here. ACH is cheaper: Stripe and Dubsado Payments publish 0.8% capped at $5.",
      answer: (
        <p>
          For US cards, most published rates are about 2.9% plus a fixed fee, so a $500 card payment works out to roughly
          $13.60 to $17.94 in fees across the tools compared here. ACH is cheaper: Stripe and Dubsado Payments publish 0.8%
          capped at $5.
        </p>
      ),
    },
    {
      question: "Does ShootPortal replace QuickBooks?",
      answerText:
        "No. ShootPortal replaces the client-billing side: estimates with travel fees, proposals, deposits, pay links, card, wallet and ACH payments, receipts, reminders, and downloads that unlock on payment. It is not full accounting and doesn't sync invoices to QuickBooks or Xero, so keep your bookkeeping tool for expenses and tax reports.",
      answer: (
        <p>
          No. ShootPortal replaces the client-billing side: estimates with travel fees, proposals, deposits, pay links,
          card, wallet and ACH payments, receipts, reminders, and downloads that unlock on payment. It isn&apos;t full
          accounting and doesn&apos;t sync invoices to QuickBooks or Xero, so keep your bookkeeping tool for expenses and
          tax reports.
        </p>
      ),
    },
    {
      question: "Can clients pay a photography invoice without creating an account?",
      answerText:
        "In ShootPortal, yes. Clients never need to create an account or a password. Payment links open checkout without a login, and the link in each project email opens the client's project already signed in. Clients pay by card, Apple Pay, Google Pay, or ACH bank transfer if you've enabled it, and a receipt is emailed automatically.",
      answer: (
        <p>
          In ShootPortal, yes. Clients never need to create an account or a password. Payment links open checkout without a
          login, and the link in each project email opens the client&apos;s project already signed in. Clients pay by
          card, Apple Pay, Google Pay, or ACH bank transfer if you&apos;ve enabled it, and a receipt is emailed
          automatically.
        </p>
      ),
    },
  ],
  related: ["get-paid-before-delivering-real-estate-photos", "best-photography-crm-software", "real-estate-photography-pricing-guide"],
  cta: {
    title: "Invoices that send themselves and files that unlock when paid.",
    body: "Instant estimates with travel fees by driving distance, deposits on approval, pay links that need no login, and downloads that unlock when the balance lands. ShootPortal takes 0% of every payment.",
    secondaryHref: "/pricing",
    secondaryLabel: "See pricing",
  },
};

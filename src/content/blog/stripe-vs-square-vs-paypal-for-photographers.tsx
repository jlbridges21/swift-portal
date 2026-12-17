import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  KeyTakeaways,
  No,
  PickGrid,
  SiteLink,
  InlineCta,
  Steps,
  Yes,
} from "@/components/blog/article-parts";

// Official pricing and help pages (checked December 16, 2026).
const STRIPE_PRICING = "https://stripe.com/pricing";
const STRIPE_METHODS = "https://stripe.com/pricing/local-payment-methods";
const STRIPE_INVOICING = "https://stripe.com/invoicing/pricing";
const STRIPE_PAYOUTS = "https://docs.stripe.com/payouts";
const STRIPE_DISPUTES = "https://docs.stripe.com/disputes/how-disputes-work";
const STRIPE_LINKS = "https://stripe.com/payments/payment-links";
const SQUARE_FEES = "https://squareup.com/help/us/en/article/5068-square-s-payment-processing-fees-and-pricing";
const SQUARE_PRICING = "https://squareup.com/us/en/pricing";
const SQUARE_INVOICES = "https://squareup.com/us/en/invoices/pricing";
const SQUARE_TRANSFERS = "https://squareup.com/help/us/en/article/5438-transfer-speed-and-schedule";
const SQUARE_REFUNDS = "https://squareup.com/help/us/en/article/5060-chargebacks-faqs";
const PAYPAL_FEES = "https://www.paypal.com/us/business/paypal-business-fees";
const IRS_1099K = "https://www.irs.gov/businesses/understanding-your-form-1099-k";

export const article: BlogArticle = {
  slug: "stripe-vs-square-vs-paypal-for-photographers",
  title: "Stripe vs Square for Photographers (Plus PayPal): Fees, Payouts and Deposits Compared",
  seoTitle: "Stripe vs Square for Photographers (2026): Fees + PayPal",
  description:
    "Stripe charges 2.9% + 30¢ per online card payment; Square Free charges 3.3% + 30¢ on invoices. Compare ACH, payouts, chargebacks and deposits.",
  excerpt:
    "Stripe vs Square for photographers, with PayPal alongside: card, ACH, invoice and payment-link fees from each official pricing page (checked December 16, 2026), payout speed, chargeback fees, deposits, a worked example on real invoice sizes, and which processor fits which kind of photography business.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "stripe vs square for photographers",
  secondaryKeywords: [
    "stripe vs square vs paypal",
    "best online payment processor for a photography studio",
    "best payment processor for photographers",
    "payment processing for photographers",
    "square vs paypal for photographers",
    "stripe fees for photographers",
    "how photographers accept credit card payments",
    "ach payments for photographers",
  ],
  readingMinutes: 13,
  cover: {
    variant: "versus",
    tint: "emerald",
    label: "Payments Compared",
    alt: "Illustration of two options compared side by side on an emerald background",
  },
  disclosure: true,
  quickAnswer: {
    heading: "Stripe vs Square vs PayPal: the short version",
    points: [
      <>
        <strong>Online card payments cost about the same:</strong> 2.9% + 30¢ on Stripe and on Square&apos;s paid plans.
        Square Free charges 3.3% + 30¢ for online and invoice payments.
      </>,
      <>
        <strong>Stripe is cheapest for bank payments on big invoices:</strong> ACH Direct Debit is 0.8% capped at $5.
        Square ACH on invoices is 1% ($1 minimum), capped at $10 on paid plans.
      </>,
      <>
        <strong>Square pays out fastest by default</strong> (next business day) and lists no chargeback fee. Stripe
        settles US card payments in 2 business days.
      </>,
      <>
        <strong>PayPal</strong> fits clients who insist on paying with PayPal. Its fee page blocked our check, so read its
        current rates before you rely on it.
      </>,
    ],
  },
  intro: (ctx) => (
    <>
      <p>
        <strong>Stripe vs Square for photographers</strong> mostly comes down to how you get paid: Stripe is built for
        online invoices, payment links and software that takes payments for you, while Square is strongest when you also
        take cards in person and want next-day payouts. For online card payments their standard rates are the same, 2.9% +
        30¢, unless you&apos;re on Square&apos;s free plan, which charges 3.3% + 30¢ for invoices.
      </p>
      <p>
        PayPal is the third option, mainly because some clients ask to pay with it. Below we compare all three on card,
        bank (ACH), invoice and payment-link fees, payout speed, chargebacks and deposits, using each company&apos;s
        official pricing and help pages checked on December 16, 2026, and work through what real photography invoices
        cost.
      </p>
      <p>
        ShootPortal, our product, takes payments through Stripe into your own Stripe account and charges 0% on top, so
        we have a stake in this question. We&apos;ve tried to be fair: Square and PayPal win on several points below.
        {ctx.trialDays > 0 ? <> ShootPortal has a {ctx.trialDays}-day free trial.</> : null}
      </p>
    </>
  ),
  sections: [
    {
      id: "fees",
      title: "How do Stripe, Square and PayPal fees compare?",
      tocLabel: "Fee comparison",
      body: () => (
        <>
          <p>
            Standard US rates from each official page. All three offer custom pricing at higher volumes, and rates
            change, so check the linked page before you switch.
          </p>
          <ComparisonTable
            caption="Standard US processing fees (official pages, checked December 16, 2026)"
            columns={["Payment type", "Stripe", "Square Free", "Square Plus / Premium", "PayPal"]}
            rows={[
              [
                "Monthly fee",
                "None",
                "$0 per location",
                "$49 / $149 per location",
                "See PayPal",
              ],
              [
                "Online card, invoice or payment link",
                "2.9% + 30¢",
                "3.3% + 30¢",
                "2.9% + 30¢",
                "See PayPal's fee page",
              ],
              [
                "Card typed in by you (manual entry)",
                "2.9% + 30¢, plus 0.5%",
                "3.5% + 15¢",
                "3.5% + 15¢",
                "See PayPal's fee page",
              ],
              [
                "In person (tap, dip or swipe)",
                "Separate in-person pricing (reader from $59)",
                "2.6% + 15¢",
                "2.5% + 15¢ / 2.4% + 15¢",
                "See PayPal's fee page",
              ],
              [
                "ACH bank payment",
                "0.8%, $5 cap (1.2% for 2-day settlement)",
                "Invoice: 1%, $1 min. Payment link: 1%, $1 min, $5 cap",
                "Invoice: 1%, $1 min, $10 cap. Payment link: 1%, $1 min, $5 cap",
                "See PayPal's fee page",
              ],
              [
                "International card",
                "+1.5% (+1% if currency is converted)",
                "+1.5%",
                "+1.5%",
                "See PayPal's fee page",
              ],
              [
                "Invoicing add-on",
                "Stripe Invoicing: 0.4% (Starter) or 0.5% (Plus) per paid invoice",
                "Included",
                "Included",
                "See PayPal's fee page",
              ],
            ]}
            note={
              <>
                Sources: <Ext href={STRIPE_METHODS}>Stripe payment method pricing</Ext>,{" "}
                <Ext href={STRIPE_INVOICING}>Stripe Invoicing pricing</Ext>, <Ext href={STRIPE_PRICING}>Stripe pricing</Ext>
                , <Ext href={SQUARE_FEES}>Square&apos;s fee article</Ext> and{" "}
                <Ext href={SQUARE_PRICING}>Square pricing</Ext>. PayPal&apos;s{" "}
                <Ext href={PAYPAL_FEES}>business fees page</Ext> refused our automated check on December 16, 2026, so we
                haven&apos;t printed its rates rather than repeat older numbers. Square also lists $0 ACH fees for
                payments deposited into Square Checking.
              </>
            }
          />
          <p>
            Two details change the math more than the headline rate. First, the invoicing add-on: Stripe&apos;s card
            rate applies when a client pays through a payment link or through software built on Stripe, but invoices
            sent from Stripe&apos;s own Invoicing product add 0.4% or 0.5%. Second, Square&apos;s plan: the 3.3% online
            rate on Square Free drops to 2.9% only on Plus or Premium, which cost $49 or $149 a month per location, per{" "}
            <Ext href={SQUARE_PRICING}>Square&apos;s pricing page</Ext>. Most solo photographers who invoice online
            won&apos;t send enough volume for Plus to pay for itself on <SiteLink href="/tools/credit-card-fee-calculator">card fees alone</SiteLink>.
          </p>
        </>
      ),
    },
    {
      id: "worked-example",
      title: "What does a photography invoice cost in fees on each?",
      tocLabel: "Worked example",
      body: () => (
        <>
          <p>
            Here is the arithmetic on two common invoice sizes: a <BlogLink slug="real-estate-photography-pricing-guide">$500 listing shoot</BlogLink> and a $2,000 commercial or
            multi-property job. This is plain math on the published rates above, not a measured result, and it leaves
            out international cards and instant payouts.
          </p>
          <ComparisonTable
            caption="Processing fees on a $500 and a $2,000 invoice (arithmetic on published US rates)"
            columns={["How the client pays", "Fee on $500", "Fee on $2,000"]}
            rows={[
              ["Stripe card via payment link or software (2.9% + 30¢)", "$14.80", "$58.30"],
              ["Stripe card via Stripe Invoicing Starter (+0.4%)", "$16.80", "$66.30"],
              ["Stripe ACH Direct Debit (0.8%, $5 cap)", "$4.00", "$5.00"],
              ["Square Free card on an invoice (3.3% + 30¢)", "$16.80", "$66.30"],
              ["Square Plus card on an invoice (2.9% + 30¢)", "$14.80", "$58.30"],
              ["Square Free ACH on an invoice (1%)", "$5.00", "$20.00"],
              ["Square Plus ACH on an invoice (1%, $10 cap)", "$5.00", "$10.00"],
              ["Square ACH via payment link (1%, $5 cap)", "$5.00", "$5.00"],
            ]}
            note="Arithmetic only. Square Plus also costs $49 a month per location. PayPal is left out because we couldn't verify its current rates; use the same math with the rates on PayPal's fee page."
          />
          <p>
            The pattern: on cards, the three are within a couple of dollars of each other on a typical shoot. The real
            savings are in bank payments on larger invoices, where a $5 cap beats a percentage. If a brokerage or
            commercial client pays $2,000 by ACH instead of card, you keep about $53 more on Stripe. Asking repeat
            clients to pay by bank is worth more than switching processors.
          </p>
          <p>
            Processing fees are a business expense. Record the full invoice as income and the fee separately; see{" "}
            <BlogLink slug="photography-business-tax-deductions">photography business tax deductions</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "payouts",
      title: "Which processor pays out fastest?",
      tocLabel: "Payout speed",
      body: () => (
        <>
          <ComparisonTable
            caption="When the money reaches your bank (US, standard schedules)"
            columns={["", "Stripe", "Square"]}
            rows={[
              ["Standard card payouts", "2 business days", "Next business day for payments taken before 5 PM PT"],
              ["Bank (ACH) payments", "4 business days to settle (2 with faster settlement, if eligible)", "Follows the transfer schedule"],
              ["First payout", "Typically 7 to 14 days after your first live payment", "Not covered in Square's transfer article"],
              ["Instant option", "Instant Payouts to an eligible debit card or bank, for a fee; new accounts aren't immediately eligible", "Instant or same-day transfer for 1.95% per transfer"],
            ]}
            note={
              <>
                From <Ext href={STRIPE_PAYOUTS}>Stripe&apos;s payouts documentation</Ext> and{" "}
                <Ext href={SQUARE_TRANSFERS}>Square&apos;s transfer article</Ext>, checked December 16, 2026. PayPal&apos;s
                transfer terms are on its own site.
              </>
            }
          />
          <p>
            Square wins on default speed. For most photographers, though, a day&apos;s difference matters less than
            when the client pays. <BlogLink slug="get-paid-before-delivering-real-estate-photos">Taking a deposit at booking and the balance before the full-resolution download</BlogLink> puts
            far more money in your account sooner than any payout setting.
          </p>
        </>
      ),
    },
    {
      id: "chargebacks",
      title: "What do chargebacks and refunds cost?",
      tocLabel: "Chargebacks and refunds",
      body: () => (
        <>
          <p>
            A chargeback (or dispute) is when the client asks their card company to reverse a payment. You lose the
            payment while it&apos;s open, and you may pay a fee on top.
          </p>
          <ul>
            <li>
              <strong>Square</strong> lists chargebacks and dispute management among the things it charges no fee for (
              <Ext href={SQUARE_FEES}>Square fees</Ext>). When you refund a payment, Square doesn&apos;t return the
              original processing fee (<Ext href={SQUARE_REFUNDS}>Square refunds and chargebacks</Ext>).
            </li>
            <li>
              <strong>Stripe</strong> deducts a dispute fee when a dispute opens, which is generally nonrefundable, and
              points you to its pricing for the amount (<Ext href={STRIPE_DISPUTES}>how disputes work</Ext>). Its
              pricing page lists $15 for a disputed ACH Direct Debit payment and $4 for a failed one. Stripe charges
              nothing to issue a card refund, but doesn&apos;t return the original fee.
            </li>
            <li>
              <strong>PayPal</strong> publishes its chargeback and dispute fees on its{" "}
              <Ext href={PAYPAL_FEES}>fee page</Ext>; check them before you rely on PayPal for larger jobs.
            </li>
          </ul>
          <p>
            Photography chargebacks usually come from a mismatch between what the client expected and what they got,
            or a client who forgot what the charge was for. Clear terms, a <BlogLink slug="photography-contract-template">signed agreement</BlogLink>, a receipt that names the
            shoot, and a deposit and cancellation policy the client agreed to are your best evidence. See our{" "}
            <BlogLink slug="photography-deposit-and-cancellation-policy">
              photography deposit and cancellation policy
            </BlogLink>{" "}
            guide.
          </p>
        </>
      ),
    },
    {
      id: "deposits-invoices-links",
      title: "How does each handle deposits, invoices and payment links?",
      tocLabel: "Deposits and invoices",
      body: () => (
        <>
          <ComparisonTable
            caption="Billing features photographers use (from official product pages)"
            columns={["Feature", "Stripe", "Square", "PayPal"]}
            rows={[
              ["Payment links with no account needed", <Yes key="a1" />, <Yes key="a2" />, "See PayPal"],
              ["Hosted invoices", <Yes key="b1">Stripe Invoicing, 0.4% to 0.5% extra</Yes>, <Yes key="b2">Included</Yes>, <Yes key="b3">PayPal Invoicing</Yes>],
              ["Deposit with a separate balance due date", "Build it as two invoices or links", <Yes key="c2">Built into invoices</Yes>, "See PayPal"],
              ["Milestone payment schedules", "Via your software", <Yes key="d2">Paid plans</Yes>, "See PayPal"],
              ["Automatic reminders", <Yes key="e1">Invoicing</Yes>, <Yes key="e2" />, "See PayPal"],
              ["In-person card reader", <Yes key="f1" />, <Yes key="f2">Core strength</Yes>, "See PayPal"],
              ["Used inside photography software", <Yes key="g1">Many tools, including ShootPortal</Yes>, "Some tools", "Some tools"],
            ]}
            note={
              <>
                From <Ext href={STRIPE_LINKS}>Stripe Payment Links</Ext>, <Ext href={STRIPE_INVOICING}>Stripe Invoicing</Ext>{" "}
                and <Ext href={SQUARE_INVOICES}>Square Invoices pricing</Ext>, checked December 16, 2026.
                &quot;See PayPal&quot; means we couldn&apos;t verify the detail on PayPal&apos;s site.
              </>
            }
          />
          <p>
            Square Invoices is the most complete stand-alone option: its pricing page lists deposits with a separate
            due date for the balance, automatic reminders and, on paid plans, milestone payment schedules. Stripe on its
            own is more of a toolkit: payment links and invoices are easy, but a deposit-then-balance flow means two
            invoices, or software that runs Stripe for you.
          </p>
          <p>
            Before you pick a tool, decide the policy: how much the{" "}
            <SiteLink href="/glossary#deposit">deposit</SiteLink> is, when the balance is due, and whether files wait
            for payment. Our guide to <BlogLink slug="collect-deposits-online-photographers">collect deposits online</BlogLink>{" "}
            compares the four ways to take one.
          </p>
        </>
      ),
    },
    {
      id: "each-reviewed",
      title: "Stripe, Square and PayPal: which fits which photographer?",
      tocLabel: "Each one reviewed",
      body: () => (
        <>
          <h3>Stripe: best for online invoices and software</h3>
          <p>
            Stripe has no monthly fee, the lowest published ACH cost for large invoices (0.8% capped at $5), and it
            powers the payments inside much of the <BlogLink slug="best-real-estate-photography-software">photography software</BlogLink> you might use. Its weak spots for a solo
            photographer: payouts take 2 business days by default, the first payout can take 7 to 14 days, Stripe
            Invoicing adds 0.4% or 0.5%, and its dashboard is general-purpose rather than built around shoots, so many
            photographers use Stripe through their studio software rather than directly.
          </p>
          <h3>Square: best if you also take cards in person</h3>
          <p>
            Square&apos;s strengths are next-business-day payouts, no chargeback fee, and an invoices product with
            deposits and reminders, plus contract tools listed on the same pricing page. If you sell prints at events or take a card on site, its reader
            and in-person rates are the reason to choose it. The cost: on the free plan, online and invoice card
            payments are 3.3% + 30¢, the highest standard online rate here, and ACH on invoices has no fee cap until you
            pay for Plus or Premium.
          </p>
          <h3>PayPal: best when the client asks for it</h3>
          <p>
            Some clients, often individuals rather than brokerages, simply prefer to pay with their PayPal account.
            PayPal offers invoicing and checkout, and its <Ext href={PAYPAL_FEES}>business fees page</Ext> lists the
            current rates, which we couldn&apos;t check automatically this time. Read the rate for the exact way your
            client will pay, since PayPal prices its own checkout and card payments differently. Many photographers keep
            PayPal as a backup option rather than their main processor.
          </p>
          <PickGrid
            items={[
              {
                who: "Sends online invoices and payment links",
                pick: "Stripe",
                why: "Same 2.9% + 30¢ as Square's paid plans with no monthly fee, and the cheapest ACH on big invoices.",
              },
              {
                who: "Also sells or takes cards in person",
                pick: "Square",
                why: "In-person rates from 2.4% to 2.6% + 15¢, next-day payouts and no chargeback fee.",
              },
              {
                who: "Has clients who insist on PayPal",
                pick: "PayPal",
                why: "Offer it as an option alongside your main processor; check its current fees first.",
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "inside-software",
      title: "What about taking payments inside photography software?",
      tocLabel: "Payments in your software",
      body: (ctx) => (
        <>
          <p>
            Most photographers don&apos;t send payments from the processor&apos;s own dashboard. They send them from the
            software that holds the quote, the shoot and the gallery, and that software connects to one or more
            processors. Some tools add their own processing fee or platform percentage on top; others pass the
            processor&apos;s rates straight through. Ask any tool you evaluate two questions: whose account does the
            money land in, and does the software take a cut?
          </p>
          <p>
            In ShootPortal, clients pay by card, wallet or ACH (when your Stripe account has it) through Stripe, straight to your own Stripe
            account. ShootPortal takes 0% of what clients pay; Stripe&apos;s standard fees apply. On top of the
            processor, it handles the photography-specific parts:
          </p>
          <ul>
            <li>Deposits as a percent or a fixed amount, requested automatically when the client approves the quote</li>
            <li>Payment links that need no client login, PDF receipts and an automatic reminder after 24 hours, 3 days or 7 days when a project is awaiting final payment</li>
            <li>Full-size downloads that can unlock only after the balance is paid</li>
            <li>An option to pass the card fee to the client, capped at 3%, the card networks&apos; US surcharge cap (bank payments never carry it)</li>
            <li>Importing past payments from a Stripe export or a spreadsheet CSV from Square or PayPal, so your revenue history stays complete if you switch</li>
          </ul>
          <p>
            What it doesn&apos;t do: ShootPortal runs payments through Stripe only, so if you want Square or PayPal
            inside your client portal, it isn&apos;t the right fit. Before passing card fees on, check the surcharge
            rules that apply in your state. The{" "}
            <SiteLink href="/photography-invoicing-software">photography invoicing software</SiteLink> page shows the
            full payment flow, and our comparison of the best{" "}
            <BlogLink slug="best-photography-invoicing-software">invoicing app for photographers</BlogLink> covers
            <BlogLink slug="honeybook-pricing">HoneyBook</BlogLink>, Dubsado, QuickBooks, Wave and others with their own processing rates.
          </p>
          <InlineCta
            trialDays={ctx.trialDays}
            title="Take the deposit when the client approves the quote"
            body={
              <>
                Payments go to your own Stripe account, downloads unlock when the balance is paid, and ShootPortal takes 0%
                of what clients pay.{ctx.studioMonthly ? <> One plan at {ctx.studioMonthly}/month.</> : null}
              </>
            }
          />
        </>
      ),
    },
    {
      id: "choose",
      title: "How to choose a payment processor for a photography business",
      tocLabel: "How to choose",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Look at last year's payments",
                body: "Average invoice size, how many were paid by card versus bank, and how many were in person. Run them through the fee table above.",
              },
              {
                title: "Push large invoices to ACH",
                body: "On a $2,000 job, Stripe's capped ACH fee is $5 against $58.30 by card. Offer bank payment first to repeat business clients.",
              },
              {
                title: "Decide where you'll send payments from",
                body: "If your CRM or studio software only supports one processor, that decides it. Moving later means new payment links and client habits.",
              },
              {
                title: "Write the payment terms before the first invoice",
                body: "Deposit amount, balance due date, late fees if any, and when files are released. Clear terms prevent most disputes.",
              },
              {
                title: "Point payouts at a business bank account",
                body: (
                  <>
                    Keep processor payouts out of your personal account; it&apos;s the first step in{" "}
                    <BlogLink slug="llc-for-photographers">setting up an LLC for photographers</BlogLink> and makes
                    bookkeeping simpler either way.
                  </>
                ),
              },
            ]}
          />
          <Callout tone="note" title="Taxes on what processors pay you">
            <p>
              Card processors and payment apps report payments to the IRS on Form 1099-K. Per the{" "}
              <Ext href={IRS_1099K}>IRS</Ext>, payment apps must send one above $20,000 in more than 200 transactions,
              and card processors send one regardless of amount. You report all income either way. This is general
              information, not tax advice.
            </p>
          </Callout>
          <p>
            When a client still doesn&apos;t pay, the processor won&apos;t chase them for you. Our{" "}
            <BlogLink slug="late-payment-email-templates-photographers">late payment email templates for photographers</BlogLink>{" "}
            give you the wording for each stage.
          </p>
          <KeyTakeaways
            items={[
              "Online cards cost 2.9% + 30¢ on Stripe and Square's paid plans; Square Free charges 3.3% + 30¢ on invoices.",
              "ACH is where the savings are: Stripe caps it at $5, Square at $10 on paid-plan invoices and $5 on payment links.",
              "Square pays out next business day and lists no chargeback fee; Stripe takes 2 business days.",
              "PayPal is a useful option for clients who ask for it; check its current fees on its own page.",
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is Stripe or Square cheaper for photographers?",
      answerText:
        "For online card payments, they're the same at 2.9% + 30¢ unless you use Square Free, which charges 3.3% + 30¢ for online and invoice payments. For bank payments on large invoices, Stripe is cheaper: 0.8% capped at $5, versus 1% on Square invoices with a $10 cap on paid plans.",
      answer: (
        <p>
          For online card payments, they&apos;re the same at 2.9% + 30¢ unless you use Square Free, which charges 3.3% +
          30¢ for online and invoice payments. For bank payments on large invoices, Stripe is cheaper: 0.8% capped at $5,
          versus 1% on Square invoices with a $10 cap on paid plans (<Ext href={SQUARE_FEES}>Square fees</Ext>).
        </p>
      ),
    },
    {
      question: "What is the best online payment processor for a photography studio?",
      answerText:
        "For a studio that invoices online, Stripe usually fits best: no monthly fee, 2.9% + 30¢ cards, capped ACH, and it works inside most photography software. A studio that also takes many in-person payments may prefer Square for its card reader and next-day payouts.",
      answer: (
        <p>
          For a studio that invoices online, Stripe usually fits best: no monthly fee, 2.9% + 30¢ cards, capped ACH, and
          it works inside most photography software. A studio that also takes many in-person payments may prefer Square
          for its card reader and next-day payouts.
        </p>
      ),
    },
    {
      question: "Can I pass card processing fees to my photography clients?",
      answerText:
        "Often yes, within limits. Card networks cap US surcharges at 3%, and some states restrict surcharging, so check the rules where you work and disclose the fee before the client pays. Offering a fee-free bank payment option is the simpler alternative.",
      answer: (
        <p>
          Often yes, within limits. Card networks cap US surcharges at 3%, and some states restrict surcharging, so check
          the rules where you work and disclose the fee before the client pays. Offering a fee-free bank payment option
          is the simpler alternative.
        </p>
      ),
    },
    {
      question: "Does Square charge a chargeback fee?",
      answerText:
        "No. Square's fee article lists chargebacks and dispute management among the things it doesn't charge for. You still lose the disputed payment if the chargeback goes against you, and refunds don't return the original processing fee.",
      answer: (
        <p>
          No. Square&apos;s <Ext href={SQUARE_FEES}>fee article</Ext> lists chargebacks and dispute management among the
          things it doesn&apos;t charge for. You still lose the disputed payment if the chargeback goes against you, and
          refunds don&apos;t return the original processing fee.
        </p>
      ),
    },
    {
      question: "How long does Stripe take to pay out?",
      answerText:
        "In the US, Stripe settles card payments in 2 business days on its standard schedule. Your first payout typically takes 7 to 14 days after your first live payment, and ACH Direct Debit payments take 4 business days to settle unless you qualify for faster settlement.",
      answer: (
        <p>
          In the US, Stripe settles card payments in 2 business days on its standard schedule. Your first payout
          typically takes 7 to 14 days after your first live payment, and ACH Direct Debit payments take 4 business days
          to settle unless you qualify for faster settlement (<Ext href={STRIPE_PAYOUTS}>Stripe payouts</Ext>).
        </p>
      ),
    },
  ],
  related: ["best-photography-invoicing-software", "collect-deposits-online-photographers", "photography-business-tax-deductions"],
  cta: {
    title: "Get paid through your own Stripe account, with 0% taken by us.",
    body: "Take the deposit when the client approves the quote, send payment links that need no login, and unlock downloads when the balance is paid. Card, wallet and optional ACH.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

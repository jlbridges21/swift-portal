import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, Figure, SiteLink } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

const STRIPE_PRICING = "https://stripe.com/pricing";
const STRIPE_INVOICING = "https://stripe.com/invoicing/pricing";
const SQUARE_FEES = "https://squareup.com/help/us/en/article/5068-square-s-payment-processing-fees-and-pricing";
const PAYPAL_FEES = "https://www.paypal.com/us/business/paypal-business-fees";

export const article: BlogArticle = {
  slug: "collect-deposits-online-photographers",
  title: "How Do Photographers Collect Deposits Online?",
  seoTitle: "Collect Deposits Online: How Photographers Take Deposits",
  description:
    "Send a payment link or deposit invoice, or charge it when the client approves your quote. Stripe charges 2.9% + 30¢ per US card. Compare the 4 ways inside.",
  excerpt:
    "Photographers collect deposits online with a payment link, a deposit invoice, a charge when the client approves the quote, or a payment taken at booking. Here is how each works, what the processors charge, how to word your deposit terms, and how ShootPortal takes the deposit on approval.",
  category: "answers",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  updatedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "collect deposits online",
  secondaryKeywords: [
    "how to collect deposits online",
    "photography deposit online payment",
    "deposit payment link for photographers",
    "take a deposit when client approves quote",
    "photographer booking deposit",
    "online deposit invoice",
    "non-refundable deposit photography",
  ],
  readingMinutes: 4,
  cover: {
    variant: "invoice",
    tint: "emerald",
    label: "Quick Answer",
    alt: "Illustration of an invoice with a payment due on an emerald background",
  },
  quickAnswer: {
    heading: "How do photographers collect deposits online?",
    points: [
      <>
        <strong>Payment link:</strong> fastest for one-off jobs; send it by text or email.
      </>,
      <>
        <strong>Deposit invoice:</strong> a formal record with the balance shown.
      </>,
      <>
        <strong>On quote approval:</strong> the client approves and pays the deposit in one step.
      </>,
      <>
        <strong>At booking:</strong> the slot is held only once the deposit is paid.
      </>,
      <>
        <strong>Fees:</strong> Stripe lists 2.9% + 30¢ per US card charge; bank payments cost less.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Photographers <strong>collect deposits online</strong> by sending a payment link or a deposit invoice, or by
        charging the deposit automatically when the client approves the quote or books a time. The client pays by card
        or bank transfer through a processor such as <BlogLink slug="stripe-vs-square-vs-paypal-for-photographers">Stripe, Square or PayPal</BlogLink>, and the money lands in your account.
      </p>
      <p>
        Which method fits depends on when you want the money: before you hold the date, or once the job is agreed.
        Here are the four options, what they cost, and how to word your terms.
      </p>
    </>
  ),
  sections: [
    {
      id: "options",
      title: "What are the ways to take a deposit online?",
      tocLabel: "The 4 ways",
      body: () => (
        <>
          <ComparisonTable
            caption="Four ways photographers collect deposits online"
            columns={["Method", "How it works", "Best for"]}
            rows={[
              ["Payment link", "A link for a set amount; the client pays without an account", "One-off jobs, quick holds"],
              ["Deposit invoice", "An invoice for part of the total, with the balance due later", "Agencies and brokerages that need paperwork"],
              ["On quote approval", "Approving the quote opens checkout for the deposit", "Custom quotes and larger shoots"],
              ["At booking", "The booking page charges before confirming the time", "High-demand dates, twilight and weekends"],
            ]}
          />
          <p>
            Set the amount as a percent of the total or a flat figure. Learn the difference between a{" "}
            <SiteLink href="/glossary#deposit">deposit</SiteLink> and a <SiteLink href="/glossary#retainer">retainer</SiteLink>{" "}
            before you write your terms: the words set different expectations about refunds.
          </p>
        </>
      ),
    },
    {
      id: "fees",
      title: "What does it cost to take deposits online?",
      tocLabel: "Processor fees",
      body: () => (
        <>
          <p>
            For US cards, Stripe lists <Ext href={STRIPE_PRICING}>2.9% + 30¢ per successful charge</Ext> and 0.8% for ACH
            Direct Debit, capped at $5. If you send invoices through Stripe Invoicing, it adds{" "}
            <Ext href={STRIPE_INVOICING}>0.4% (Starter) or 0.5% (Plus) per paid invoice</Ext>. Square lists{" "}
            <Ext href={SQUARE_FEES}>3.3% + 30¢ for online and invoice payments on Square Free</Ext> and 2.9% + 30¢ on Plus
            and Premium, with ACH at 1% ($1 minimum). PayPal publishes its rates on its{" "}
            <Ext href={PAYPAL_FEES}>business fees page</Ext>; check it for current card and checkout rates.
          </p>
          <p>
            On a $150 deposit, a 2.9% + 30¢ card fee is about $4.65, while capped bank payments cost less on large
            deposits. Some tools let you <BlogLink slug="pass-credit-card-fees-to-clients">pass the card fee to the client</BlogLink>; check your card network and state rules
            first.
          </p>
        </>
      ),
    },
    {
      id: "terms",
      title: "How should I word my deposit terms?",
      tocLabel: "Deposit terms",
      body: () => (
        <>
          <p>
            Put the terms on the quote or <BlogLink slug="photography-contract-template">agreement</BlogLink> the client accepts, not just on your website. State the amount,
            whether it&apos;s applied to the final bill, when the balance is due, and what happens if the client cancels or
            reschedules, with a notice period. See the sample <BlogLink slug="photography-deposit-and-cancellation-policy">photography deposit policy</BlogLink>.
          </p>
          <Callout tone="warning" title="Not legal advice">
            Whether a &quot;non-refundable&quot; deposit holds up depends on your state&apos;s law and how the terms were
            agreed. Have a lawyer review your wording.
          </Callout>
        </>
      ),
    },
    {
      id: "shootportal",
      title: "How does ShootPortal take the deposit?",
      tocLabel: "In ShootPortal",
      body: (ctx) => (
        <>
          <p>
            In ShootPortal the deposit is taken when the client approves your proposal. You set a deposit as a percent
            or fixed amount, or ask for the full total or invoice later, and <BlogLink slug="payment-link-when-quote-approved">approving the proposal opens checkout</BlogLink> for
            the deposit right away. ShootPortal doesn&apos;t charge at the moment of booking a time: booking and payment
            are separate steps.
          </p>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: a proposal in the client portal with line items, deposit terms and an Approve Proposal button.">
            <AppScreen view="portal-proposal" />
          </Figure>
          <ProductCallout
            title="Get the deposit paid the moment the client approves the quote"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              Clients pay by card, wallet or optional ACH through Stripe, straight to your account, and ShootPortal takes
              0% of what they pay. Payment links need no login, a reminder about the final balance can go out after 24 hours, 3 days or 7
              days, and you can pass the card fee to the client, up to 3% (card payments only).
            </p>
          </ProductCallout>
          <p>
            See <SiteLink href="/photography-invoicing-software">photography invoicing software</SiteLink> for balances
            and receipts, or compare tools in our guide to the{" "}
            <BlogLink slug="best-photography-invoicing-software">invoicing app for photographers</BlogLink>. Contracts
            to go with the deposit are covered in{" "}
            <BlogLink slug="client-portal-with-contracts-and-invoices">which client portal has contracts and invoices</BlogLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How much deposit should a photographer take?",
      answerText:
        "Pick an amount that covers your cost if the client cancels late, set as a percent of the total or a flat figure, and apply it the same way to every job of that type. Larger or date-specific shoots justify a larger deposit.",
      answer: (
        <p>
          Pick an amount that covers your cost if the client cancels late, set as a percent of the total or a flat
          figure, and apply it the same way to every job of that type. Larger or date-specific shoots justify a larger
          deposit.
        </p>
      ),
    },
    {
      question: "Can I take a deposit without a website?",
      answerText:
        "Yes. A payment link or deposit invoice works by email or text. The client clicks, pays by card or bank and gets a receipt.",
      answer: (
        <p>
          Yes. A payment link or deposit invoice works by email or text. The client clicks, pays by card or bank and gets
          a receipt.
        </p>
      ),
    },
    {
      question: "Can the client pay the full amount instead of the deposit?",
      answerText:
        "In ShootPortal, yes, if you allow it: when a deposit is due, the client can choose to pay the full quote instead. The deposit and balance both show on the project's payments.",
      answer: (
        <p>
          In ShootPortal, yes, if you allow it: when a deposit is due, the client can choose to pay the full quote
          instead. The deposit and balance both show on the project&apos;s payments.
        </p>
      ),
    },
    {
      question: "Do real estate agents expect to pay a deposit?",
      answerText:
        "It varies by market and client. If your agents usually pay on delivery, keep deposits for new clients, large homes, video and twilight. Say which jobs need one on your price list.",
      answer: (
        <p>
          It varies by market and client. If your agents <BlogLink slug="get-paid-before-delivering-real-estate-photos">usually pay on delivery</BlogLink>, keep deposits for new clients, large
          homes, video and twilight. Say which jobs need one on your price list.
        </p>
      ),
    },
  ],
  related: [
    "best-photography-invoicing-software",
    "get-paid-before-delivering-real-estate-photos",
    "set-up-booking-system-real-estate-photography",
  ],
  cta: {
    title: "Collect the deposit when the client approves the quote",
    body: "Send a proposal with your deposit terms, and approval opens checkout at once. Payments go straight to your Stripe account, with 0% taken by ShootPortal.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

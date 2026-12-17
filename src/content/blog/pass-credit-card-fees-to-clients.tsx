import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, SiteLink } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

const VISA_RULES = "https://usa.visa.com/content/dam/VCOM/global/support-legal/documents/merchant-surcharging-considerations-and-requirements.pdf";
const VISA_QA = "https://usa.visa.com/dam/VCOM/global/support-legal/documents/merchant-surcharging-qa-for-web.pdf";
const CT = "https://portal.ct.gov/dcp/knowledge-base/articles/surcharge-faqs/what-is-the-connecticut-surcharge-law";
const MA = "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXX/Chapter140D/Section28A";
const ME = "https://legislature.maine.gov/statutes/9-A/title9-Asec8-509.html";
const CO = "https://leg.colorado.gov/bills/sb21-091";
const NY = "https://dos.ny.gov/system/files/documents/2024/04/2024-04-10-dos-dcp-credit-card-surcharge-one-page-reference-guide.pdf";
const STRIPE = "https://stripe.com/pricing";

export const article: BlogArticle = {
  slug: "pass-credit-card-fees-to-clients",
  title: "Can photographers pass credit card fees to clients?",
  seoTitle: "Can Photographers Pass Credit Card Fees to Clients?",
  description:
    "Yes, in most states: Visa caps credit card surcharges at 3% and bans them on debit cards, and some states forbid them. See the rules and a safe way to do it.",
  excerpt:
    "Most US photographers can add a card fee to credit card payments, within the card networks' rules: credit cards only, no more than your cost or 3%, disclosed up front. A few states ban or cap surcharges. Here are the rules, the states, and how to set it up.",
  category: "answers",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-12",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "pass credit card fees to clients",
  secondaryKeywords: [
    "credit card surcharge photographer",
    "can i charge a credit card fee",
    "pass stripe fees to customers",
    "credit card surcharge rules",
    "credit card surcharge laws by state",
    "convenience fee for card payments",
  ],
  readingMinutes: 4,
  cover: {
    variant: "invoice",
    tint: "amber",
    label: "Quick Answer",
    alt: "Illustration of an invoice with a card fee line on an amber background",
  },
  quickAnswer: {
    heading: "Can you pass credit card fees to clients?",
    points: [
      <>
        <strong>Usually yes, on credit cards only.</strong> Visa says debit and prepaid cards cannot be surcharged.
      </>,
      <>
        <strong>Cap it at your real cost, and never above 3%</strong> under Visa&apos;s US rules.
      </>,
      <>
        <strong>Disclose it before payment</strong> and show it as its own line on the receipt.
      </>,
      <>
        <strong>Check your state:</strong> Connecticut, Massachusetts and Maine prohibit surcharges; Colorado caps them at 2%.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Yes, in most US states photographers can <strong>pass credit card fees to clients</strong> as a surcharge, as long as
        it applies to credit cards only, stays at or below your actual processing cost and 3%, and is disclosed before the
        client pays. A few states prohibit or cap surcharges, so check yours first.
      </p>
      <p>
        On a $450 listing shoot, a 3% fee is $13.50. That is real money across a year, but a fee done wrong can break card
        network rules or state law. This is not legal advice; rules change, so check the official sources linked below.
      </p>
    </>
  ),
  sections: [
    {
      id: "network-rules",
      title: "What do the card networks require?",
      tocLabel: "Card network rules",
      body: () => (
        <>
          <p>
            Visa&apos;s <Ext href={VISA_RULES}>merchant surcharging requirements</Ext> set the baseline most processors follow:
          </p>
          <ul>
            <li>
              <strong>Credit only.</strong> Debit and prepaid cards cannot be surcharged, even when the client chooses
              &quot;credit&quot; at checkout.
            </li>
            <li>
              <strong>No more than your cost,</strong> and never more than 3% of the amount.
            </li>
            <li>
              <strong>30 days&apos; notice</strong> to your acquirer (your processor) before you start.
            </li>
            <li>
              <strong>Disclosure</strong> at the point of entry and point of sale, with the surcharge itemized on the receipt.
            </li>
          </ul>
          <p>
            Mastercard and other networks have their own rules, so ask your processor what applies to your account.
          </p>
        </>
      ),
    },
    {
      id: "states",
      title: "Which states ban or limit credit card surcharges?",
      tocLabel: "State rules",
      body: () => (
        <>
          <ComparisonTable
            caption="State surcharge rules verified on official state sources"
            columns={["State", "Rule", "Source"]}
            rows={[
              ["Connecticut", "No fee that raises the total because of how the customer pays", <Ext key="ct" href={CT}>CT Dept. of Consumer Protection</Ext>],
              ["Massachusetts", "No surcharge for paying by credit card instead of cash or check", <Ext key="ma" href={MA}>M.G.L. c.140D §28A</Ext>],
              ["Maine", "No surcharge on credit or debit cards; discounts for cash are allowed", <Ext key="me" href={ME}>9-A M.R.S. §8-509</Ext>],
              ["Colorado", "Allowed, but capped at 2% and not on debit cards", <Ext key="co" href={CO}>SB21-091</Ext>],
              ["New York", "Allowed up to your cost, but the total card price must be shown before checkout", <Ext key="ny" href={NY}>NY Dept. of State</Ext>],
            ]}
            note={
              <>
                Visa&apos;s <Ext href={VISA_QA}>surcharge Q&amp;A</Ext> also lists Oklahoma and Puerto Rico as prohibiting
                surcharges and Minnesota and New Jersey as having requirements. We didn&apos;t confirm those on state sources,
                so check them yourself.
              </>
            }
          />
          <p>
            Where surcharges are banned, a cash or bank discount is often allowed instead: Maine&apos;s statute says plainly
            that a discount from the regular price is not a surcharge. The simplest route of all is to build processing into
            your prices, which our <BlogLink slug="photography-deposit-and-cancellation-policy">deposit and payment policy guide</BlogLink>{" "}
            covers.
          </p>
        </>
      ),
    },
    {
      id: "worth-it",
      title: "Should you surcharge or push clients to bank transfer?",
      tocLabel: "Surcharge or ACH",
      body: () => (
        <>
          <p>
            Bank transfer is often the better lever. Stripe&apos;s <Ext href={STRIPE}>US pricing</Ext> is 2.9% + 30¢ per card
            payment against 0.8% for ACH Direct Debit, capped at $5. On a $1,500 drone video, that is $43.80 by card and $5 by
            bank. Offering ACH and saying so on the invoice saves you money without asking anything extra of the client. Run your
            own numbers in the <SiteLink href="/tools/credit-card-fee-calculator">credit card fee calculator</SiteLink>, and see{" "}
            <BlogLink slug="stripe-vs-square-vs-paypal-for-photographers">Stripe vs Square vs PayPal for photographers</BlogLink>{" "}
            for how the processors compare.
          </p>
        </>
      ),
    },
    {
      id: "shootportal",
      title: "How does ShootPortal handle card fees?",
      tocLabel: "In ShootPortal",
      body: (ctx) => (
        <>
          <p>
            In Settings, Payments, the switch <strong>Clients cover the card processing fee</strong> is off by default. Turned
            on, card checkout adds a &quot;Card processing fee&quot; line that covers Stripe&apos;s 2.9% + 30¢ so you keep the
            invoice amount, capped at 3%. Clients see the fee before they pay, with a note that paying by bank transfer avoids
            it. Bank (ACH) payments never carry it.
          </p>
          <Callout tone="warning" title="Know the limits before you switch it on">
            <p>
              The fee is added to card checkout, and ShootPortal can&apos;t tell a debit card from a credit card before the client
              pays, so it would also land on debit cards. The cap is fixed at 3%, so leave it off in Colorado, and in Connecticut,
              Massachusetts and Maine. You still give your processor any required notice yourself.
            </p>
          </Callout>
          <ProductCallout
            title="Let clients pay by card or bank, and keep the full invoice amount"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              Payments go straight to your own Stripe account and ShootPortal takes 0%. Offer card, Apple Pay, Google Pay or ACH,
              and turn on the card fee where your state allows it.
            </p>
          </ProductCallout>
          <p>
            More on <SiteLink href="/photography-invoicing-software">photography invoicing and payments</SiteLink>, and on{" "}
            <BlogLink slug="collect-deposits-online-photographers">collecting deposits online</BlogLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is a convenience fee the same as a surcharge?",
      answerText:
        "Not for most photographers. If the fee is added because the client pays by card, card networks and state laws generally treat it as a surcharge, whatever you call it. New York's guidance says renaming it a service or technology fee doesn't change the rules.",
      answer: (
        <p>
          Not for most photographers. If the fee is added because the client pays by card, card networks and state laws
          generally treat it as a surcharge, whatever you call it. New York&apos;s guidance says renaming it a service or
          technology fee doesn&apos;t change the rules.
        </p>
      ),
    },
    {
      question: "Can I add a card fee to debit card payments?",
      answerText:
        "No. Visa's US rules say debit and prepaid cards cannot be surcharged, and Colorado and Maine law also bar fees on debit cards.",
      answer: <p>No. Visa&apos;s US rules say debit and prepaid cards cannot be surcharged, and Colorado and Maine law also bar fees on debit cards.</p>,
    },
    {
      question: "Can I offer a discount for bank transfer instead?",
      answerText:
        "Usually yes. A discount from your regular price for paying by bank or cash is generally treated differently from a surcharge, and Maine's statute says so directly. Show both prices clearly.",
      answer: (
        <p>
          Usually yes. A discount from your regular price for paying by bank or cash is generally treated differently from a
          surcharge, and Maine&apos;s statute says so directly. Show both prices clearly.
        </p>
      ),
    },
    {
      question: "Do clients mind a card fee?",
      answerText:
        "Some do. Agents who pay dozens of vendors may simply choose bank transfer, which is cheaper for you anyway. If a repeat client objects, building the fee into your prices is the quieter option.",
      answer: (
        <p>
          Some do. Agents who pay dozens of vendors may simply choose bank transfer, which is cheaper for you anyway. If a repeat
          client objects, building the fee into your prices is the quieter option.
        </p>
      ),
    },
  ],
  related: ["stripe-vs-square-vs-paypal-for-photographers", "collect-deposits-online-photographers", "photography-deposit-and-cancellation-policy"],
  cta: {
    title: "Get paid by card or bank, straight to your Stripe account",
    body: "Deposits, balances and receipts on every project, an optional card fee where it's allowed, and 0% taken by ShootPortal.",
    secondaryHref: "/pricing",
    secondaryLabel: "See pricing",
  },
};

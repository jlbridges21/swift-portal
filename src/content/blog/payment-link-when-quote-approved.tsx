import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, ComparisonTable, Ext, Figure, SiteLink, Steps } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

const HB_PRICING = "https://www.honeybook.com/pricing";
const DB_PROPOSAL = "https://help.dubsado.com/en/articles/14426389-build-a-proposal";
const STRIPE = "https://stripe.com/pricing";

export const article: BlogArticle = {
  slug: "payment-link-when-quote-approved",
  title: "Send payment link when quote is approved: which software does it?",
  seoTitle: "Send Payment Link When Quote Is Approved: Software",
  description:
    "ShootPortal, HoneyBook and Dubsado all bill the client the moment a proposal is approved, deposit included. See how each works and the setup in five steps.",
  excerpt:
    "The fastest way to get a deposit is to ask for it at the moment the client says yes. ShootPortal, HoneyBook and Dubsado all turn an approved proposal into an invoice the client can pay right away. Here is how each one does it, and the setup in ShootPortal step by step.",
  category: "answers",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-17",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "send payment link when quote is approved",
  secondaryKeywords: [
    "automatic invoice when proposal approved",
    "payment link after quote approval",
    "collect deposit when client approves quote",
    "quote to invoice automation photographers",
    "proposal approval payment software",
    "auto send invoice after estimate accepted",
  ],
  readingMinutes: 4,
  cover: {
    variant: "automation",
    tint: "emerald",
    label: "Quick Answer",
    alt: "Illustration of an approved quote flowing into a payment link on an emerald background",
  },
  quickAnswer: {
    heading: "Which software sends the payment link on approval?",
    points: [
      <>
        <strong>ShootPortal:</strong> approving a proposal creates the deposit or full invoice once and opens checkout right in
        the client portal.
      </>,
      <>
        <strong>HoneyBook:</strong> proposals let the client book, sign and pay from a single file.
      </>,
      <>
        <strong>Dubsado:</strong> a proposal builds the invoice from the client&apos;s package choice right after they submit.
      </>,
      <>
        <strong>Plain invoicing apps</strong> usually make you convert the estimate and send the invoice yourself.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Software that can <strong>send payment link when quote is approved</strong> includes ShootPortal, HoneyBook and
        Dubsado: in each, the client&apos;s approval creates the invoice, deposit included, and the client can pay on the spot.
        Basic invoicing apps usually leave that step to you.
      </p>
      <p>
        The timing matters. The moment a client approves is the moment they are most ready to pay, and every hour between
        &quot;yes&quot; and the invoice is an hour they can change their mind or forget. Here is how the three tools compare,
        then the setup in ShootPortal.
      </p>
    </>
  ),
  sections: [
    {
      id: "compare",
      title: "How do the main tools handle approval and payment?",
      tocLabel: "Tools compared",
      body: () => (
        <>
          <ComparisonTable
            caption="What happens when the client approves the quote"
            columns={["Tool", "On approval", "Contract in the same step"]}
            highlightColumn={0}
            rows={[
              ["ShootPortal", "Deposit or full invoice created once; checkout opens in the portal; Pay link emailed", "No; e-sign a PDF separately"],
              ["HoneyBook", "Client books, signs and pays from one proposal file", "Yes"],
              ["Dubsado", "Invoice built from the chosen package and shown after submit", "Yes, if you attach one"],
              ["Generic invoicing apps", "You convert the estimate and send the invoice", "Varies"],
            ]}
            note={
              <>
                Sources: <Ext href={HB_PRICING}>HoneyBook pricing page</Ext> and <Ext href={DB_PROPOSAL}>Dubsado&apos;s
                proposal help article</Ext>, checked 2026-12-16.
              </>
            }
          />
          <p>
            If you need a signed contract and the payment in one step, HoneyBook and Dubsado do that better. If your work is
            listings, drone or video jobs, ShootPortal adds what they don&apos;t: the quote starts from a booking request with
            a travel fee from the real drive, and paying can unlock the delivered photos. Our{" "}
            <BlogLink slug="honeybook-vs-dubsado">HoneyBook vs Dubsado comparison</BlogLink> covers the session-studio side.
          </p>
        </>
      ),
    },
    {
      id: "setup",
      title: "How do I set it up in ShootPortal?",
      tocLabel: "Setup in ShootPortal",
      body: (ctx) => (
        <>
          <Steps
            items={[
              {
                title: "Turn on pay on approval",
                body: (
                  <p>
                    In the workflow settings, keep <strong>Create the invoice automatically when the client approves the
                    proposal</strong> switched on. It is on by default.
                  </p>
                ),
              },
              {
                title: "Choose the deposit",
                body: (
                  <p>
                    Under <strong>Deposit collected on approval</strong>, pick the full amount, a percent (1 to 99) or a fixed
                    dollar amount. Each proposal can also say &quot;invoice later&quot;. Leave <strong>Let the client pay the
                    full total instead of the deposit</strong> on if you want that option.
                  </p>
                ),
              },
              {
                title: "Send the proposal",
                body: (
                  <p>
                    Add line items and discounts, check the exact email, and send. The client gets the proposal and a PDF, and
                    approves or requests changes from the portal without an account.
                  </p>
                ),
              },
              {
                title: "The client approves and pays",
                body: (
                  <p>
                    One click on Approve creates the invoice, at most once, and opens checkout right there. They pay by card,
                    Apple Pay, Google Pay or ACH where your Stripe account supports it. The client is also emailed a Pay link.
                  </p>
                ),
              },
              {
                title: "Let the rest run",
                body: (
                  <p>
                    A receipt goes out after payment. If the final payment waits, one reminder goes out after 24 hours, 3 days or
                    7 days, your choice. Full payment can move the project to Delivered and unlock downloads.
                  </p>
                ),
              },
            ]}
          />
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: a proposal with line items and deposit terms, and the Approve Proposal button the client clicks.">
            <AppScreen view="portal-proposal" />
          </Figure>
          <ProductCallout
            title="Collect the deposit the moment the agent approves"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              Approval creates the deposit invoice and opens checkout in your branded portal. Money goes straight to your own
              Stripe account, and ShootPortal takes 0% of it.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "limits",
      title: "What should I know before relying on it?",
      tocLabel: "Limits",
      body: () => (
        <>
          <ul>
            <li>
              <strong>No signature on the proposal itself.</strong> Approval is a click. If you need a signed agreement, upload
              your contract as a PDF and send it for e-signature from the project&apos;s Files.
            </li>
            <li>
              <strong>The &quot;valid until&quot; date is shown, not enforced.</strong> A client can still approve an expired
              proposal, so send a new version if your prices changed.
            </li>
            <li>
              <strong>One deposit, then the balance.</strong> There are no payment plans or installments.
            </li>
            <li>
              <strong>Stripe processing fees apply:</strong> 2.9% + 30¢ per card and 0.8% for ACH, capped at $5, on{" "}
              <Ext href={STRIPE}>Stripe&apos;s US pricing</Ext>.
            </li>
          </ul>
          <p>
            For proposal wording, start from the <SiteLink href="/resources/photography-proposal-template">photography proposal
            template</SiteLink>. See <SiteLink href="/photography-invoicing-software">photography invoicing software</SiteLink>{" "}
            for the full payment features, and <BlogLink slug="collect-deposits-online-photographers">how photographers collect
            deposits online</BlogLink> for deposit amounts that work.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Should I take a deposit or the full amount on approval?",
      answerText:
        "For a single listing shoot for a repeat agent, full payment before download is often enough. For larger drone or video jobs, a deposit on approval protects your time. Set a default and override it per proposal.",
      answer: (
        <p>
          For a single listing shoot for a repeat agent, full payment before download is often enough. For larger drone
          or video jobs, a deposit on approval protects your time. Set a default and override it per proposal. Our{" "}
          <BlogLink slug="photography-deposit-and-cancellation-policy">deposit policy guide</BlogLink> has sample terms.
        </p>
      ),
    },
    {
      question: "Does the client need an account to approve and pay?",
      answerText:
        "Not in ShootPortal. The link in the email opens their project already signed in, and payment links need no login.",
      answer: <p>Not in ShootPortal. The link in the email opens their project already signed in, and payment links need no login.</p>,
    },
    {
      question: "What if the client approves but never pays?",
      answerText:
        "ShootPortal sends one reminder once the project has waited in Approved, Awaiting Payment for the time you choose. After that, follow up yourself, and keep downloads locked until the project is Delivered.",
      answer: (
        <p>
          ShootPortal sends one reminder once the project has waited in Approved, Awaiting Payment for the time you choose.
          After that, follow up yourself, and keep downloads locked until the project is Delivered. See{" "}
          <BlogLink slug="get-paid-before-delivering-real-estate-photos">getting paid before you deliver</BlogLink>.
        </p>
      ),
    },
    {
      question: "Can I turn automatic invoicing off for one job?",
      answerText:
        "Yes. Set that proposal's payment terms to invoice later, and nothing is billed on approval. You send the invoice when you are ready.",
      answer: <p>Yes. Set that proposal&apos;s payment terms to invoice later, and nothing is billed on approval. You send the invoice when you are ready.</p>,
    },
  ],
  related: ["collect-deposits-online-photographers", "photography-estimate-software", "get-paid-before-delivering-real-estate-photos"],
  cta: {
    title: "Turn every approved proposal into a paid deposit",
    body: "Approval creates the invoice and opens checkout in your branded portal, with card, wallet or ACH payments straight to your Stripe account.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

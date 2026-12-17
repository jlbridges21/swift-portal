import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Ext, Figure, SiteLink, Steps } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

const HONEYBOOK_CONTRACTS = "https://www.honeybook.com/online-contract";
const HONEYBOOK_PRICING = "https://www.honeybook.com/pricing";
const DUBSADO = "https://www.dubsado.com";
const PIXIESET_SM = "https://pixieset.com/pricing-studio-manager/";
const PIXIESET_PRICING = "https://pixieset.com/pricing/";

export const article: BlogArticle = {
  slug: "client-portal-with-contracts-and-invoices",
  title: "Which Client Portal Lets Photographers Share Galleries Alongside Contracts and Invoices?",
  seoTitle: "Client Portal With Contracts and Invoices for Photographers",
  description:
    "HoneyBook, Dubsado and Pixieset pair contracts with invoices; listing-media tools pair invoices with galleries. See which fits and how to cover the gap.",
  excerpt:
    "A few tools put contracts, invoices and galleries in front of the client in one place, but most are stronger on one side. Here is how the options split, what to check, and how ShootPortal handles contracts you bring as a PDF.",
  category: "answers",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "client portal with contracts and invoices",
  secondaryKeywords: [
    "photography client portal with contracts",
    "client portal with galleries and invoices",
    "photographer portal contracts invoices galleries",
    "client portal with e-signature for photographers",
    "all in one client portal for photographers",
  ],
  readingMinutes: 4,
  cover: {
    variant: "portal",
    tint: "rose",
    label: "Quick Answer",
    alt: "Illustration of a client portal window on a rose background",
  },
  quickAnswer: {
    heading: "Which client portal has galleries, contracts and invoices?",
    points: [
      <>
        <strong>Contract-first tools</strong> such as HoneyBook, <BlogLink slug="dubsado-alternatives">Dubsado</BlogLink> and Pixieset Studio Manager include contract
        templates with e-signatures and invoices.
      </>,
      <>
        <strong>Delivery-first tools</strong> built for listing media put invoices and galleries together and treat
        contracts more simply.
      </>,
      <>
        <strong>ShootPortal</strong> holds estimates, invoices, payments, galleries and video review, and e-signs contract
        PDFs you upload. It has no contract templates.
      </>,
      <>
        <strong>Pick by your weak spot:</strong> long custom contracts, or fast paid delivery.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Few tools give you a single <strong>client portal with contracts and invoices</strong> and full galleries
        equally well. Contract-first tools such as <BlogLink slug="honeybook-vs-dubsado">HoneyBook and Dubsado</BlogLink> lead with contract templates, e-signatures and
        invoices, while delivery-first tools for real estate media lead with galleries and invoices and handle contracts
        more simply.
      </p>
      <p>
        So the right pick depends on which part you&apos;d miss more. Below is how the options split, what to check, and
        how ShootPortal fits.
      </p>
    </>
  ),
  sections: [
    {
      id: "options",
      title: "Which tools put contracts, invoices and galleries in one portal?",
      tocLabel: "The options",
      body: () => (
        <>
          <p>
            <strong><BlogLink slug="honeybook-pricing">HoneyBook</BlogLink></strong> says you can{" "}
            <Ext href={HONEYBOOK_CONTRACTS}>create, customize and e-sign contracts</Ext>, with templates included, and
            its <Ext href={HONEYBOOK_PRICING}>pricing page</Ext> lists invoices, payments and a client portal on every
            plan. <strong>Dubsado</strong> lists <Ext href={DUBSADO}>contracts with e-sign and a branded client portal</Ext>{" "}
            for each project. Both are built for service businesses in general, so neither is designed around MLS-size
            listing delivery.
          </p>
          <p>
            <strong><BlogLink slug="pixieset-pricing">Pixieset</BlogLink></strong> lists{" "}
            <Ext href={PIXIESET_SM}>contracts with e-signatures, document templates and invoices</Ext> in Studio
            Manager, and sells its Client Gallery as a{" "}
            <Ext href={PIXIESET_PRICING}>separate product, or bundled in Pixieset Suite</Ext>. That suits portrait and
            wedding work, where galleries and contracts matter equally.
          </p>
          <p>
            Real estate media platforms lean the other way: booking, invoices and listing delivery first. For the full
            field, see our guide to the{" "}
            <BlogLink slug="best-photography-client-portals">best photography client portals</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "what-to-check",
      title: "What should I check before choosing?",
      tocLabel: "What to check",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Where the contract is signed",
                body: "Inside the portal, or from an emailed link? Either works, as long as the signed copy is stored on the client's project.",
              },
              {
                title: "Whether you need templates",
                body: "If every job needs a custom agreement, templates and variables save time. If you use one standard agreement, a signed PDF is enough.",
              },
              {
                title: "How the invoice ties to delivery",
                body: "Can downloads unlock when the invoice is paid? That one setting removes most payment chasing.",
              },
              {
                title: "Whether clients need an account",
                body: "Agents ignore portals that ask for a password. Look for a link that opens the project signed in.",
              },
            ]}
          />
          <p>
            A <SiteLink href="/glossary#client-portal">client portal</SiteLink> only helps if clients actually open it,
            so test the client side of each trial on your phone.
          </p>
        </>
      ),
    },
    {
      id: "shootportal",
      title: "How does ShootPortal handle contracts and invoices?",
      tocLabel: "In ShootPortal",
      body: (ctx) => (
        <>
          <p>
            ShootPortal&apos;s portal holds the whole job: estimates the client approves online, invoices and payments,
            the photo gallery with MLS-size downloads, and video review with time-stamped comments. For contracts, you
            upload your own agreement as a PDF to the project&apos;s Files, place signature, initials, date, name, text
            and checkbox fields, and email the client a login-free link to sign. The signed PDF is saved back to Files
            with a signature certificate. There are no contract templates or contract builder, so you bring the PDF. Start from our <BlogLink slug="photography-contract-template">photography contract template</BlogLink>.
          </p>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: the client sees a proposal with line items, deposit terms and an Approve Proposal button.">
            <AppScreen view="portal-proposal" />
          </Figure>
          <ProductCallout
            title="Get the agreement signed, the invoice paid and the gallery delivered from one project"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              Approval can send a <BlogLink slug="collect-deposits-online-photographers">deposit link</BlogLink> automatically, downloads can unlock when the balance is paid, and clients
              never create an account. ShootPortal takes 0% of client payments.
            </p>
          </ProductCallout>
          <p>
            See the <SiteLink href="/photography-client-portal">photography client portal</SiteLink> page, and our
            guide to <BlogLink slug="photography-estimate-software">photography estimate software</BlogLink> for the
            quote side.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Does ShootPortal have contract templates?",
      answerText:
        "No. You can e-sign PDFs: upload your own contract to a project's Files, place the fields, and the client signs from a login-free link. There are no contract templates, so you bring the PDF.",
      answer: (
        <p>
          No. You can e-sign PDFs: upload your own contract to a project&apos;s Files, place the fields, and the client
          signs from a login-free link. There are no contract templates, so you bring the PDF.
        </p>
      ),
    },
    {
      question: "Do real estate photographers need a contract for every shoot?",
      answerText:
        "A practical setup is one standing agreement per agent or brokerage that covers usage rights, cancellations and payment terms, then send estimates per job. Have a lawyer review your agreement; this isn't legal advice.",
      answer: (
        <p>
          A practical setup is one standing agreement per agent or brokerage that covers usage rights, cancellations and payment
          terms, then send estimates per job. Have a lawyer review your agreement; this isn&apos;t legal advice.
        </p>
      ),
    },
    {
      question: "Can I use HoneyBook for contracts and another tool for galleries?",
      answerText:
        "Yes. The cost is two subscriptions and two links for the client, and the invoice in one tool can't unlock downloads in the other.",
      answer: (
        <p>
          Yes. The cost is two subscriptions and two links for the client, and the invoice in
          one tool can&apos;t unlock downloads in the other.
        </p>
      ),
    },
    {
      question: "Does the client need an account to sign or pay?",
      answerText:
        "Not in ShootPortal. The signing link, payment links and project emails all work without a login. Check each other tool's client side during its trial.",
      answer: (
        <p>
          Not in ShootPortal. The signing link, payment links and project emails all work without a login. Check each
          other tool&apos;s client side during its trial.
        </p>
      ),
    },
  ],
  related: ["best-photography-client-portals", "photography-estimate-software", "collect-deposits-online-photographers"],
  cta: {
    title: "Send the estimate, the contract and the gallery from one project",
    body: "Clients approve and pay online, sign your PDF agreement from a login-free link, and download MLS-size photos when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

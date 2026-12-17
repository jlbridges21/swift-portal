import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, No, PickGrid, SiteLink, Steps, Yes } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

const DOCUSIGN = "https://ecom.docusign.com/plans-and-pricing/esignature";
const DROPBOX_SIGN = "https://sign.dropbox.com/products/dropbox-sign/pricing";
const DROPBOX_SIGN_FREE = "https://help.dropbox.com/plans/dropbox-sign-free-plan";
const ACROBAT = "https://www.adobe.com/acrobat/pricing.html";
const SIGNWELL = "https://www.signwell.com/pricing/";
const PANDADOC = "https://www.pandadoc.com/pricing/";
const HONEYBOOK = "https://www.honeybook.com/pricing";
const DUBSADO = "https://www.dubsado.com/pricing";
const ESIGN_ACT = "https://www.law.cornell.edu/uscode/text/15/7001";

export const article: BlogArticle = {
  slug: "docusign-alternatives-for-photographers",
  title: "DocuSign alternative for photographers: 7 ways to e-sign contracts without a per-seat plan",
  seoTitle: "DocuSign Alternative for Photographers: 7 Compared (2027)",
  description:
    "DocuSign Personal costs $11 a month on an annual term and sends 5 envelopes a month. Compare 7 cheaper ways for photographers to e-sign client contracts.",
  excerpt:
    "Most photographers send a handful of contracts a month, so a per-seat, per-envelope e-signature plan is more than they need. We compare DocuSign with six alternatives, from free plans to signing inside the tool you already run jobs in, with prices from each vendor's page and a plain list of what each one does better.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-09",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "docusign alternative for photographers",
  secondaryKeywords: [
    "docusign alternatives for photographers",
    "free way to e-sign a pdf contract",
    "e-signature for photographers",
    "cheaper than docusign",
    "photography contract e-signature",
    "dropbox sign vs docusign",
    "sign photography contracts online",
    "e-sign contracts without docusign",
  ],
  readingMinutes: 13,
  cover: {
    variant: "versus",
    tint: "teal",
    label: "7 Tools Compared",
    alt: "Illustration of two products compared side by side on a teal background",
  },
  disclosure: true,
  quickAnswer: {
    heading: "Quick answer",
    points: [
      <>
        <strong>If you already run jobs in ShootPortal (our product):</strong> e-sign your own PDF contract from the
        project&apos;s Files with a login-free client link. No templates, one client signer per document.
      </>,
      <>
        <strong>Cheapest standalone tools:</strong> Dropbox Sign and SignWell both have free plans capped at 3 requests a
        month; SignWell Light is $10 a month billed yearly with unlimited documents.
      </>,
      <>
        <strong>Need contract templates and questionnaires:</strong> HoneyBook or Dubsado, which build the contract for
        you. That suits weddings and portraits more than listing work.
      </>,
      <>
        <strong>Stay on DocuSign if</strong> you need signing order, several signers, SMS delivery or ID checks, and the
        envelope caps fit your volume.
      </>,
    ],
  },
  intro: (ctx) => (
    <>
      <p>
        The best <strong>DocuSign alternative for photographers</strong> is the one that signs a contract inside the tool
        you already use to book and bill the job, or a free plan if you send fewer than three contracts a month. DocuSign
        Personal is $11 a month on an annual commitment and includes 5 envelopes a month, which is more cost and more
        limits than most photography contracts need.
      </p>
      <p>
        A real estate photographer might sign one agreement per new agent and then shoot for that agent for a year. A
        wedding photographer signs one per couple. Either way the volume is low, the document is your own PDF, and the
        signer is one client. Below we compare DocuSign with six alternatives, with prices taken from each official page
        on December 16, 2026, and we say plainly where each one beats ShootPortal (our product)
        {ctx.trialDays > 0 ? <>, which you can test with a {ctx.trialDays}-day free trial</> : null}.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-photographers-need",
      title: "What does a photographer actually need from e-signature software?",
      tocLabel: "What you need",
      body: () => (
        <>
          <p>
            Enterprise e-signature tools are priced for sales teams sending hundreds of agreements with routing rules.
            A photography business needs a much shorter list:
          </p>
          <ul>
            <li>
              <strong>Your own contract, as a PDF.</strong> Most photographers have a contract from an attorney, a paid
              template or a professional association. Our{" "}
              <BlogLink slug="photography-contract-template">photography contract template guide</BlogLink> covers the
              clauses that matter.
            </li>
            <li>
              <strong>A signing link with no account.</strong> Agents and couples will not create a login to sign a
              two-page agreement.
            </li>
            <li>
              <strong>A record of who signed and when.</strong> A completion certificate with names, emails, times and IP
              addresses is what you reach for if a client later disputes the agreement.
            </li>
            <li>
              <strong>The signed copy filed with the job.</strong> If the contract lives in one app and the invoice,
              shoot and gallery in another, you will be searching two inboxes the day a client disputes a cancellation
              fee.
            </li>
            <li>
              <strong>Pricing that fits low volume.</strong> Envelope caps and per-user seats are the two costs that bite.
            </li>
          </ul>
          <p>
            Templates, signing order, multiple signers, bulk send and identity verification are real features, but few
            photographers use them. Decide whether you do before you pay for them.
          </p>
          <Callout tone="note" title="Are e-signed contracts valid?">
            <p>
              In the U.S., the federal ESIGN Act says a contract may not be denied legal effect{" "}
              <Ext href={ESIGN_ACT}>solely because an electronic signature</Ext> was used in its formation (15 U.S.C.
              7001). Consumer contracts carry extra disclosure rules, and some document types are excluded. This is not
              legal advice: have an attorney review your contract and how you collect consent.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "what-docusign-costs",
      title: "What does DocuSign cost for a photographer?",
      tocLabel: "DocuSign's pricing",
      body: () => (
        <>
          <p>
            DocuSign&apos;s <Ext href={DOCUSIGN}>eSignature pricing page</Ext> lists three self-serve plans, each shown
            as a monthly price on an annual commitment:
          </p>
          <ComparisonTable
            caption="DocuSign eSignature plans, as listed December 16, 2026"
            columns={["Plan", "Price", "Users", "Envelopes", "Templates"]}
            rows={[
              ["Personal", "$11/month ($132/year commitment)", "1", "5 per month", "Reusable templates"],
              ["Standard", "$30/user/month ($360/year)", "Up to 50", "100 per user per year", "Shared templates"],
              ["Business Pro", "$45/user/month ($540/year)", "Up to 50", "100 per user per year", "Shared templates, plus payments and more"],
            ]}
            note={
              <>
                DocuSign says monthly Standard and Business Pro plans include up to 10 envelopes per user per month, and
                an envelope counts once sent, signed or not. Annual plans bought on DocuSign.com have a 30-day refund
                window. Signers do not need a DocuSign account.
              </>
            }
          />
          <p>
            For one photographer sending a few contracts a month, Personal works. The trouble starts when you add a
            second shooter or an office manager who also sends contracts: each needs a seat at the Standard price, and
            the yearly envelope pool is shared by user. DocuSign is still the most complete product here, with signing
            order, SMS delivery and ID verification as paid extras. Most photographers just don&apos;t need them.
          </p>
        </>
      ),
    },
    {
      id: "comparison-table",
      title: "DocuSign alternatives for photographers: comparison table",
      tocLabel: "Comparison table",
      body: (ctx) => (
        <>
          <p>
            Prices are the lowest paid tier on each vendor&apos;s official page on December 16, 2026. Vendors change
            prices and run promotions, so check the linked page before you buy.
          </p>
          <ComparisonTable
            caption="E-signature options for photographers compared"
            columns={["Tool", "Lowest paid price", "Free option", "Contract templates", "Several signers", "Tied to your jobs"]}
            highlightColumn={0}
            rows={[
              [
                "ShootPortal",
                ctx.studioMonthly ? `${ctx.studioMonthly}/mo, every feature` : "One plan, every feature",
                ctx.trialDays > 0 ? `${ctx.trialDays}-day trial, no card` : "Trial, no card",
                <No key="t1">Bring your own PDF</No>,
                <No key="s1">One client plus you</No>,
                <Yes key="j1">Signed copy saved to the project</Yes>,
              ],
              ["DocuSign", "Personal $11/mo, annual term", "No free plan listed", <Yes key="t2" />, <Yes key="s2" />, <No key="j2">Separate app</No>],
              ["Dropbox Sign", "Essentials $15/mo", "3 requests a month", <Yes key="t3" />, <Yes key="s3" />, <No key="j3">Separate app</No>],
              ["Adobe Acrobat Standard", "$14.99/mo, annual billed monthly", "No", <Yes key="t4" />, <Yes key="s4" />, <No key="j4">Separate app</No>],
              ["SignWell", "Light $10/mo billed yearly", "3 documents a month", <Yes key="t5">1 on Free, 5 on Light</Yes>, <Yes key="s5" />, <No key="j5">Separate app</No>],
              ["PandaDoc", "Starter $19/seat/mo billed yearly", "Free plan, limited documents", <Yes key="t6" />, <Yes key="s6" />, <No key="j6">Separate app</No>],
              ["HoneyBook", "Starter about $29 to $36/mo", "30-day trial", <Yes key="t7">Contract templates</Yes>, <Yes key="s7" />, <Yes key="j7">Inside its CRM</Yes>],
              ["Dubsado", "Starter $335/yr", "21-day trial", <Yes key="t8">Contract templates</Yes>, <Yes key="s8" />, <Yes key="j8">Inside its CRM</Yes>],
            ]}
            note={
              <>
                &quot;Several signers&quot; means more than one client can sign the same document. &quot;Tied to your
                jobs&quot; means the signed contract is stored with the client&apos;s booking, invoice and delivery in
                the same app. HoneyBook&apos;s page showed different Starter figures depending on billing and a running
                discount, so we show the range.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "alternatives-reviewed",
      title: "The 7 DocuSign alternatives, reviewed",
      tocLabel: "The alternatives",
      body: (ctx) => (
        <>
          <p>
            ShootPortal is listed first because it&apos;s our product and the right fit for photographers who already
            want one app for the job. The rest are ordered from the cheapest standalone tools to full CRMs.
          </p>

          <h3>1. ShootPortal: sign your own PDF inside the project</h3>
          <p>
            ShootPortal is business software for real estate photographers, drone pilots and videographers. Its
            e-signatures work on any PDF you upload to a project&apos;s Files: you place signature, initials, date, name,
            text and checkbox fields, sign your own fields first, and the client signs from a login-free link. The signed
            PDF and a signature certificate are saved back to that project, next to the shoot, the invoice and the
            delivered photos.
          </p>
          <p>
            <strong>Price:</strong>{" "}
            {ctx.studioMonthly ? <>{ctx.studioMonthly} a month, one plan with every feature</> : <>one plan with every feature</>}
            , and staff accounts are free.{ctx.trialDays > 0 ? <> {ctx.trialDays}-day free trial with no card.</> : null}
          </p>
          <p>
            <strong>Others do better:</strong> there are no contract templates or contract builder, so you bring the PDF.
            Each document has one client signer and no signing order, and there are no automatic signing reminders; you
            resend the link by hand. If you only need e-signatures and nothing else, a free standalone plan is cheaper.
          </p>

          <h3>2. Dropbox Sign: the closest like-for-like swap</h3>
          <p>
            <Ext href={DROPBOX_SIGN}>Dropbox Sign&apos;s pricing page</Ext> lists Essentials for one user at $15 a month
            and Standard at $25 per user per month ($17.50 billed yearly) for teams of two or more, with unlimited
            signature requests and a 30-day free trial. Dropbox&apos;s help center says the{" "}
            <Ext href={DROPBOX_SIGN_FREE}>free plan allows 3 signature requests a month</Ext>, renewing every 30 days, and
            self-signing doesn&apos;t count toward that.
          </p>
          <p>
            <strong>Better than ShootPortal at:</strong> templates, several signers and a mature signing experience. Best
            for photographers who send two or three contracts a month and want a free, separate tool.
          </p>

          <h3>3. Adobe Acrobat: if you already pay for it</h3>
          <p>
            <Ext href={ACROBAT}>Adobe&apos;s Acrobat pricing page</Ext> lists Acrobat Standard at $14.99 a month and
            Acrobat Pro at $19.99 a month on an annual plan billed monthly ($24.99 and $29.99 month to month). Both
            include requesting e-signatures and tracking responses. Plenty of photographers already have Acrobat through
            work or an Adobe bundle, and if you do, you may not need another tool at all.
          </p>
          <p>
            <strong>Better than ShootPortal at:</strong> editing the PDF itself, and signing any document, not just ones
            tied to a job.
          </p>

          <h3>4. SignWell: cheapest paid plan with unlimited documents</h3>
          <p>
            <Ext href={SIGNWELL}>SignWell&apos;s pricing page</Ext> lists a free plan with 1 sender, 1 template and 3
            documents a month, and Light at $12 a month ($10 billed yearly) with unlimited documents and 5 templates per
            sender. That makes it the lowest-cost unlimited option in this list for a solo photographer.
          </p>
          <p>
            <strong>Better than ShootPortal at:</strong> templates and price, if e-signing is the only job you need done.
          </p>

          <h3>5. PandaDoc: proposals and contracts in one document</h3>
          <p>
            <Ext href={PANDADOC}>PandaDoc&apos;s pricing page</Ext> lists a free plan with a small monthly document
            limit, Starter at $19 per seat a month billed yearly ($35 monthly) and Business at $49 ($65 monthly). It is
            built for sales documents with pricing tables, so it can combine a quote and a contract.
          </p>
          <p>
            <strong>Better than ShootPortal at:</strong> designed proposal documents and templates. It is more than most
            photographers need, and the price climbs with seats.
          </p>

          <h3>6. HoneyBook: templates and a CRM built for session work</h3>
          <p>
            <Ext href={HONEYBOOK}>HoneyBook&apos;s pricing page</Ext> showed the Starter plan at about $29 to $36 a month
            depending on billing and its current discount, with a 30-day free trial and no card. Proposals, contracts and
            professional templates are included from Starter up. See our{" "}
            <BlogLink slug="honeybook-alternatives">HoneyBook alternatives</BlogLink> roundup for the wider picture.
          </p>
          <p>
            <strong>Better than ShootPortal at:</strong> contract templates, questionnaires and the proposal-plus-contract
            flow that wedding and portrait photographers use.
          </p>

          <h3>7. Dubsado: deep workflows and forms</h3>
          <p>
            <Ext href={DUBSADO}>Dubsado&apos;s pricing page</Ext> lists Starter at $335 a year and Premier at $525 a year,
            with a 21-day free trial of Premier and no card. Contracts are part of its forms system, alongside
            questionnaires and workflows. Our <BlogLink slug="honeybook-vs-dubsado">HoneyBook vs Dubsado</BlogLink>{" "}
            comparison goes deeper on the two.
          </p>
          <p>
            <strong>Better than ShootPortal at:</strong> contract templates, custom forms and multi-step workflows for
            session businesses.
          </p>
        </>
      ),
    },
    {
      id: "esign-in-shootportal",
      title: "How do you e-sign a contract in ShootPortal?",
      tocLabel: "E-sign in ShootPortal",
      body: (ctx) => (
        <>
          <p>
            Here is the full flow, from the business side and the client side. Nothing below needs the client to create
            an account.
          </p>
          <Steps
            items={[
              {
                title: "Upload your contract PDF to the project",
                body: (
                  <>
                    Open the client&apos;s project and add your agreement to its Files. Only PDFs can be signed, so export
                    a Word contract to PDF first.
                  </>
                ),
              },
              {
                title: "Place the fields",
                body: (
                  <>
                    Start a signing request on the PDF and drop in signature, initials, date signed (filled in
                    automatically), full name, text box and checkbox fields, up to 100 per document. Mark each field as
                    yours or the client&apos;s.
                  </>
                ),
              },
              {
                title: "Sign your side first",
                body: (
                  <>
                    Fill your own fields before you send. A document with only your fields can be finished by you alone,
                    which is handy for countersigned copies.
                  </>
                ),
              },
              {
                title: "Send the login-free link",
                body: (
                  <>
                    The client gets an email with a signing link that works without an account and stays valid until the
                    document is signed or you void it. It also shows up in their portal under Documents to sign. They type
                    or draw a signature and tick a box consenting to sign electronically.
                  </>
                ),
              },
              {
                title: "Get the signed copy and certificate",
                body: (
                  <>
                    When the client signs, the fields are flattened into the PDF and a signature certificate page is added:
                    the document, sender, request ID and the original file&apos;s SHA-256 fingerprint, then each
                    signer&apos;s name, email, signing time, IP address and signature. The signed copy is saved to the
                    project&apos;s Files, and the client is emailed a copy.
                  </>
                ),
              },
            ]}
          />
          <p>
            A sent request can&apos;t be edited: void it and start again. If a client sits on it, use resend; the
            reminder email goes out when you click, not on a schedule. The same project then carries the{" "}
            <BlogLink slug="collect-deposits-online-photographers">deposit request</BlogLink>, the shoot time, the
            gallery and the final payment, which is the point of signing there instead of in a separate app. See the{" "}
            <SiteLink href="/photography-client-portal">client portal</SiteLink> page for what the client sees.
          </p>
          <ProductCallout
            title="Send your contract with the booking, and file the signed copy with the job"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              Upload your own PDF agreement to the project, place the fields, and the client signs from a link with no
              login. The signed PDF and its signature certificate land in the project&apos;s Files, next to the
              estimate, invoice and delivered media. There are no contract templates, so you bring the PDF.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "which-to-choose",
      title: "Which DocuSign alternative should you choose?",
      tocLabel: "Which to choose",
      body: () => (
        <>
          <p>Match the tool to how you work, not to the longest feature list:</p>
          <PickGrid
            items={[
              {
                who: "Real estate, drone or video business",
                pick: "ShootPortal",
                why: "One agreement per agent or client, signed in the same project as the booking, invoice and delivery.",
              },
              {
                who: "Fewer than 3 contracts a month",
                pick: "Dropbox Sign or SignWell free",
                why: "Both free plans cover 3 a month. You will file the signed copy yourself.",
              },
              {
                who: "Weddings and portraits",
                pick: "HoneyBook or Dubsado",
                why: "Contract templates, questionnaires and a proposal flow built for session work.",
              },
              {
                who: "Several signers or signing order",
                pick: "DocuSign or Dropbox Sign",
                why: "Routing, multiple signers and add-ons such as ID checks are what you pay for.",
              },
            ]}
          />
          <p>
            Whatever you pick, the contract text matters more than the software. If you hire second shooters, they need
            their own agreement too; see our <BlogLink slug="photographer-contractor-agreement">photographer contractor agreement</BlogLink>{" "}
            guide. And a clear <BlogLink slug="photography-deposit-and-cancellation-policy">deposit and cancellation policy</BlogLink>{" "}
            is the clause clients most often argue about. For the quote that comes before the contract, start from our
            free <SiteLink href="/resources/photography-proposal-template">photography proposal template</SiteLink>.
          </p>
        </>
      ),
    },
    {
      id: "switching-from-docusign",
      title: "How do you switch from DocuSign without losing old contracts?",
      tocLabel: "Switching from DocuSign",
      body: () => (
        <>
          <p>
            Moving tools is mostly about records and timing. Signed contracts are evidence, so keep a copy you control
            before you cancel anything.
          </p>
          <Steps
            items={[
              {
                title: "Check your renewal terms first",
                body: (
                  <>
                    DocuSign&apos;s pricing FAQ says an &quot;Annual, billed monthly&quot; plan is a 12-month commitment:
                    new customers can cancel in the first 30 days without paying the rest, but after that you owe the
                    remaining balance of the term. Note your renewal date and switch before it.
                  </>
                ),
              },
              {
                title: "Download every completed agreement",
                body: (
                  <>
                    Save each signed PDF with its certificate of completion, named by client and date. A folder per
                    year is enough. If you move to ShootPortal, upload each one to the matching client&apos;s project
                    Files so it sits with that client&apos;s history.
                  </>
                ),
              },
              {
                title: "Finish or void anything still out for signature",
                body: (
                  <>
                    An unsigned envelope in a cancelled account is a loose end. Chase it to completion or void it and
                    resend from the new tool.
                  </>
                ),
              },
              {
                title: "Export your template text",
                body: (
                  <>
                    Templates rarely move between tools. Export your contract as a clean PDF (or Word file) so you can
                    rebuild the fields in the new app in a few minutes.
                  </>
                ),
              },
              {
                title: "Send one test to yourself",
                body: (
                  <>
                    Sign a test copy from a second email address on your phone. Check the signing link, the consent step
                    and where the signed copy lands before a client sees it.
                  </>
                ),
              },
            ]}
          />
          <p>
            One more check: if your contract says signatures are collected through a named service, update that line.
            Small wording like that is easy to miss and is exactly what an attorney reviewing the contract will catch.
          </p>
        </>
      ),
    },
    {
      id: "do-real-estate-photographers-need-contracts",
      title: "Do real estate photographers need a signed contract for every shoot?",
      tocLabel: "Contracts for listing work",
      body: () => (
        <>
          <p>
            Usually not for every shoot. Listing work repeats: the same agent books again and again, and the terms rarely
            change. Many real estate photographers have each agent sign one service agreement covering pricing basics,
            cancellation, licensing and payment terms, then treat each approved estimate as the order under it. Weddings
            and events are different: each date is a large, one-time commitment, so each gets its own contract.
          </p>
          <p>
            That pattern is why per-envelope pricing is a poor fit for listing work and a fair fit for weddings. It is also
            why license terms deserve care: agents reuse listing photos, and the agreement should say how. Our guide to{" "}
            <BlogLink slug="real-estate-photo-copyright">real estate photo copyright</BlogLink> explains the usual
            licensing language. If you want a contract without starting from a blank page, an attorney-reviewed template
            is the safest path; e-signature tools sign the document, they don&apos;t make the terms right.
          </p>
          <Callout tone="warning" title="Rules and prices change">
            <p>
              We checked every price on the vendor&apos;s official page on December 16, 2026. E-signature law varies for
              some document types and by state. This article is not legal advice.
            </p>
          </Callout>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is there a free DocuSign alternative for photographers?",
      answerText:
        "Yes. Dropbox Sign's free plan allows 3 signature requests a month, and SignWell's free plan allows 3 documents a month with 1 template. Both work for photographers who sign only a few contracts a month. You file the signed copies yourself.",
      answer: (
        <p>
          Yes. Dropbox Sign&apos;s free plan allows 3 signature requests a month, and SignWell&apos;s free plan allows 3
          documents a month with 1 template. Both work for photographers who sign only a few contracts a month. You file
          the signed copies yourself.
        </p>
      ),
    },
    {
      question: "Does my client need an account to sign?",
      answerText:
        "Not with any tool in this list. DocuSign says recipients don't need an account, and in ShootPortal the client signs from a login-free link in their email. The link stays valid until the document is signed or you void it.",
      answer: (
        <p>
          Not with any tool in this list. DocuSign says recipients don&apos;t need an account, and in ShootPortal the
          client signs from a login-free link in their email. The link stays valid until the document is signed or you
          void it.
        </p>
      ),
    },
    {
      question: "Does ShootPortal have contract templates?",
      answerText:
        "No. ShootPortal e-signs PDFs you upload to a project's Files: you place the fields and one client signs. There is no contract builder or template library, so bring your own attorney-reviewed contract as a PDF.",
      answer: (
        <p>
          No. ShootPortal e-signs PDFs you upload to a project&apos;s Files: you place the fields and one client signs.
          There is no contract builder or template library, so bring your own attorney-reviewed contract as a PDF.
        </p>
      ),
    },
    {
      question: "Can two clients sign the same contract in ShootPortal?",
      answerText:
        "No. Each signing request has you and one client as signers, with no signing order. For a couple or co-listing agents who both must sign, send separate documents or use DocuSign or Dropbox Sign, which support several signers.",
      answer: (
        <p>
          No. Each signing request has you and one client as signers, with no signing order. For a couple or co-listing
          agents who both must sign, send separate documents or use DocuSign or Dropbox Sign, which support several
          signers.
        </p>
      ),
    },
    {
      question: "What proof do I get that the client signed?",
      answerText:
        "In ShootPortal, a signature certificate page is added to the signed PDF with the original file's SHA-256 fingerprint, the request ID, and each signer's name, email, signing time, IP address and signature. DocuSign and the other tools provide similar completion records.",
      answer: (
        <p>
          In ShootPortal, a signature certificate page is added to the signed PDF with the original file&apos;s SHA-256
          fingerprint, the request ID, and each signer&apos;s name, email, signing time, IP address and signature.
          DocuSign and the other tools provide similar completion records.
        </p>
      ),
    },
  ],
  related: ["photography-contract-template", "client-portal-with-contracts-and-invoices", "honeybook-alternatives"],
  cta: {
    title: "Get contracts signed in the same place you book and deliver",
    body: "Upload your PDF agreement, send a login-free signing link, and keep the signed copy with the shoot, invoice and gallery.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

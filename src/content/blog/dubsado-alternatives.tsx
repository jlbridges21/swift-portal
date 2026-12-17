import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  InlineCta,
  PickGrid,
  SiteLink,
  Steps,
  ToolCard,
} from "@/components/blog/article-parts";
import { BestFitPanel, ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

const DUBSADO = "https://www.dubsado.com/pricing";
const DUBSADO_HOME = "https://www.dubsado.com";
const HONEYBOOK = "https://www.honeybook.com/pricing";
const STUDIO_NINJA = "https://www.studioninja.co/pricing/";
const HATS = "https://www.17hats.com/pricing";
const BONSAI = "https://www.hellobonsai.com/pricing";
const IRIS = "https://www.iris-works.com/pricing";

export const article: BlogArticle = {
  slug: "dubsado-alternatives",
  title: "6 Dubsado Alternatives for Photographers in 2027",
  seoTitle: "Dubsado Alternatives (2027): 6 Tools Compared",
  description:
    "Dubsado Starter is $335 a year, but workflows need Premier at $525. Compare 6 Dubsado alternatives on price, setup time, contracts and photo delivery.",
  excerpt:
    "Who should keep Dubsado, who should move, and six Dubsado alternatives compared on price, setup time, contracts, scheduling and whether they deliver the photos too.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "dubsado alternatives",
  secondaryKeywords: [
    "dubsado alternative",
    "dubsado alternative for photographers",
    "dubsado competitors",
    "dubsado pricing",
    "easier than dubsado",
    "dubsado vs honeybook",
    "dubsado vs 17hats",
    "client management software for photographers",
  ],
  readingMinutes: 12,
  cover: { variant: "swap", tint: "rose", label: "Switching Guide", alt: "Illustration of two software panels swapping places on a rose background" },
  disclosure: true,
  quickAnswer: {
    heading: "The short answer",
    points: [
      <>
        <strong>Keep Dubsado</strong> if you like building your own forms and workflows, run several brands, or rely
        on its Zapier integration.
      </>,
      <>
        <strong>Want it ready faster?</strong> HoneyBook (30-day trial) or Studio Ninja (from $16 a month) come closer
        to working on day one.
      </>,
      <>
        <strong>Need bookkeeping or time tracking?</strong> 17hats and Bonsai put money tracking next to the CRM.
      </>,
      <>
        <strong>Shoot listings, aerials or video?</strong> ShootPortal (our product) adds delivery, video review and
        payment to the project, but has no questionnaires or contract templates.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The best <strong>dubsado alternatives</strong> are HoneyBook and Studio Ninja if you want a client tool that
        works sooner, 17hats or Bonsai if you also want money tracking, Iris Works if you want galleries in a session
        CRM, and ShootPortal if your jobs end in a photo or video delivery. Dubsado is still the most flexible of the
        group, which is exactly why some photographers leave it.
      </p>
      <p>
        I&apos;m Jackson, a real estate and drone photographer on the Gulf Coast of Alabama and the founder of
        ShootPortal, so this comparison is disclosed. Each competitor fact comes from its own site, checked December 16,
        2026 and linked.
      </p>
    </>
  ),
  sections: [
    {
      id: "why-switch",
      title: "Why do photographers look for Dubsado alternatives?",
      tocLabel: "Why people switch",
      body: () => (
        <>
          <h3>1. You build everything yourself</h3>
          <p>
            Dubsado&apos;s strength is that you design your own forms, emails and <BlogLink slug="photography-workflow-automation">automated workflow</BlogLink>. That&apos;s also
            the cost: before your first client sees anything, you&apos;re writing templates and mapping steps.
          </p>
          <h3>2. Automation is on the top plan</h3>
          <p>
            Starter is $335 a year with 1 active lead form. Automated workflows, advanced scheduling, public proposals,
            Zapier and the <BlogLink slug="quickbooks-for-photographers">bookkeeping integration</BlogLink> are on Premier at $525 a year (
            <Ext href={DUBSADO}>Dubsado pricing</Ext>). Most people who chose Dubsado for automation end up on
            Premier.
          </p>
          <h3>3. Teams cost extra past three</h3>
          <p>
            Three additional users are free. Then it&apos;s $25 a month for 4 to 10 users, $45 for 11 to 20 and $60 for
            21 to 30.
          </p>
          <h3>4. No delivery</h3>
          <p>
            Dubsado&apos;s home page lists contracts, questionnaires, a client portal, scheduling, workflows and
            invoices with payment plans, but no photo galleries or file delivery (
            <Ext href={DUBSADO_HOME}>Dubsado</Ext>). Photographers add a gallery tool, and the client gets a second
            link.
          </p>
        </>
      ),
    },
    {
      id: "stay",
      title: "Who should stay with Dubsado?",
      tocLabel: "Who should stay",
      body: () => (
        <>
          <p>Dubsado still wins for some businesses, and none of the alternatives matches all of this:</p>
          <ul>
            <li>
              <strong>Deep customization.</strong> Conditional forms and step-by-step workflows you design.
              ShootPortal&apos;s automations are on/off settings, not a workflow builder.
            </li>
            <li>
              <strong>Questionnaires and <BlogLink slug="photography-contract-template">contracts with e-signatures</BlogLink></strong> in the same flow.
            </li>
            <li>
              <strong>Several brands</strong> at $10 a month each. ShootPortal is one business per account.
            </li>
            <li>
              <strong>Zapier</strong> on Premier, if other tools depend on it. ShootPortal has no Zapier integration.
            </li>
            <li>
              <strong>A long trial:</strong> 21 days with full Premier access.
            </li>
          </ul>
          <Callout tone="note" title="The simple rule">
            <p>
              If you enjoy designing the process, Dubsado is worth its setup time. If you want a process that works this
              week, pick a tool with more built in.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "dubsado-cost",
      title: "How much does Dubsado cost once you add automation and a team?",
      tocLabel: "Dubsado's real cost",
      body: () => (
        <>
          <p>
            The headline price is Starter, but the plan most photographers need is Premier. Here&apos;s a year of
            Dubsado at three team sizes, using only the numbers on its pricing page:
          </p>
          <ComparisonTable
            caption="Illustrative annual Dubsado cost on Premier"
            columns={["Team", "Premier", "Extra users", "Year total"]}
            rows={[
              ["Just you", "$525", "$0", "$525"],
              ["You plus 3", "$525", "$0 (3 free)", "$525"],
              ["You plus 6", "$525", "$300 ($25/mo for 4 to 10 users)", "$825"],
              ["You plus 6, second brand", "$525", "$300", "$945 (+$120 brand)"],
            ]}
            note={
              <>
                Simple arithmetic from <Ext href={DUBSADO}>Dubsado&apos;s pricing page</Ext>, December 16, 2026, before
                payment processing and before a separate gallery tool.
              </>
            }
          />
          <p>
            That&apos;s good value for what Dubsado does. The question is whether you also pay for a gallery tool and a
            scheduling app, and how many hours the setup takes. Those are the costs the alternatives below try to remove.
          </p>
          <h3>Dubsado vs 17hats</h3>
          <p>
            Both cover contracts, questionnaires and invoices. Dubsado costs less per year and is more customizable;
            17hats adds <BlogLink slug="photography-accounting-software">bookkeeping</BlogLink>, a bank connection add-on and a <BlogLink slug="free-crm-for-photographers">free CRM plan</BlogLink>, at $60 a month or $600 a year (
            <Ext href={HATS}>17hats pricing</Ext>). If you want your books and clients in one place, 17hats is the one to
            try.
          </p>
        </>
      ),
    },
    {
      id: "at-a-glance",
      title: "Dubsado alternatives at a glance",
      tocLabel: "Comparison table",
      body: () => (
        <>
          <ComparisonTable
            caption="Dubsado alternatives compared"
            columns={["Tool", "Starting price", "Trial", "Contracts", "Questionnaires", "Delivers files", "Best for"]}
            rows={[
              ["Dubsado (baseline)", "$335/yr", "21 days of Premier", "Yes, e-sign", "Yes", "Not stated", "Custom workflows"],
              ["ShootPortal", "One flat plan", "Free trial, no card", "E-signs your PDFs; no templates", "No", "Yes, with paid unlock", "Real estate, drone and video"],
              ["HoneyBook", "$36/mo monthly; less annually", "30 days, no card", "Templates on every plan", "Not stated on pricing page", "Via Pic-Time", "Sessions, ready faster"],
              ["Studio Ninja", "$16/mo or $160/yr", "7 days, no card", "Yes", "Yes", "Via integrations", "Lower-cost session CRM"],
              ["17hats", "$60/mo or $600/yr", "7 days", "Yes, e-sign", "Yes", "Not stated", "CRM plus bookkeeping"],
              ["Bonsai", "$19/user/mo annual (Essentials)", "7 days", "Proposals and contracts", "Forms and questionnaires", "Not stated", "Freelancers billing time"],
              ["Iris Works", "$14.95/mo or $149/yr", "14 days, no card", "E-contracts and templates", "Yes", "Built-in galleries, 3GB", "Portrait and family sessions"],
            ]}
            note={<>Checked on each vendor&apos;s official site on December 16, 2026. Links are in each profile below.</>}
          />
        </>
      ),
    },
    {
      id: "alternatives",
      title: "The 6 best Dubsado alternatives",
      tocLabel: "The 6 alternatives",
      body: (ctx) => (
        <>
          <p>
            ShootPortal comes first because it&apos;s ours. It&apos;s the right move for a narrower group than Dubsado
            serves, and the profiles below say who each tool is for.
          </p>

          <ToolCard
            rank={1}
            id="alt-shootportal"
            name="ShootPortal"
            url="/"
            isShootPortal
            tagline="A ready-made workflow from request to paid delivery, for shoot-based businesses"
            pricing={
              ctx.studioMonthly ? (
                <>
                  {ctx.studioMonthly}/month{ctx.studioAnnual ? <> or {ctx.studioAnnual}/month billed annually</> : null}
                  , one plan with every feature and staff accounts that are not limited.{" "}
                  {ctx.trialDays > 0 ? <>{ctx.trialDays}-day free trial, no card.</> : null}
                </>
              ) : (
                <>
                  One flat plan. See <SiteLink href="/pricing">current pricing</SiteLink>.
                </>
              )
            }
            bestFor="Real estate photographers, drone pilots and videographers who want automation without building it."
            pros={[
              "Client emails, deposits, payment links on approval, receipts and reminders built in; switch each on or off",
              "Branded client portal with photo, video and tour delivery, and downloads that can wait for payment",
              "Estimates clients approve online, and e-signing for PDFs you upload",
              "Staff accounts are not limited, with 31 permissions you switch on per person",
            ]}
            cons={["No questionnaires or contract templates", "No custom workflow builder or Zapier", "One business per account"]}
          >
            <p>
              Setup builds your website, service menu and Book a Shoot form, so there&apos;s no workflow to design. A
              job moves through eight stages from New Request to Delivered, and the emails go out at each step. When your own
              action triggers a client email, you see a preview and choose whether to send it.
            </p>
            <Figure caption="ShootPortal's automated client emails: each one is an editable template you turn on or off.">
              <AppScreen view="automated-emails" />
            </Figure>
          </ToolCard>

          <ToolCard
            rank={2}
            id="alt-honeybook"
            name="HoneyBook"
            url={HONEYBOOK}
            tagline="Polished client management for creative and service businesses"
            pricing={
              <>
                Starter $36, Essentials $59, Premium $129 a month on monthly billing; lower annually. Card processing
                fees from 2.7% plus 10 cents per its FAQ. <Ext href={HONEYBOOK}>Official pricing</Ext>
              </>
            }
            bestFor="Session photographers who want contracts and proposals without building a workflow."
            pros={["Contract templates on every plan", "30-day trial with no card", "QuickBooks Online and automations from Essentials"]}
            cons={["Scheduler limited on Starter", "Galleries through Pic-Time", "Its own processing fees on payments"]}
          >
            <p>
              Moving the other way? Read our <BlogLink slug="honeybook-alternatives">HoneyBook alternatives</BlogLink>{" "}
              guide.
            </p>
          </ToolCard>

          <ToolCard
            rank={3}
            id="alt-studio-ninja"
            name="Studio Ninja"
            url={STUDIO_NINJA}
            tagline="Photographer-focused CRM with pre-built workflows"
            pricing={
              <>
                $16, $27 or $40 a month in USD, or $160, $270 and $400 a year. <Ext href={STUDIO_NINJA}>Official pricing</Ext>
              </>
            }
            bestFor="Dubsado users who want pre-built workflows instead of designing them."
            pros={["Pre-built or custom workflows for emails, contracts and questionnaires", "Online booking forms on every plan", "Free migration and a 7-day trial with no card"]}
            cons={["Starter caps you at 5 active jobs and 1 user", "Galleries through integrations such as ShootProof"]}
          />

          <ToolCard
            rank={4}
            id="alt-17hats"
            name="17hats"
            url={HATS}
            tagline="CRM, documents and bookkeeping in one"
            pricing={
              <>
                $60/month, $600/year or $800 for two years, with a first-year discount running when we checked. Free CRM
                plan with 4 invoices a quarter. <Ext href={HATS}>Official pricing</Ext>
              </>
            }
            bestFor="Solo photographers who want their books in the same place as clients."
            pros={["Contracts, questionnaires (with if/then logic on Premier) and invoices", "Bookkeeping and a sales tax report", "3 users and 2 brands included"]}
            cons={["Document limits on lower tiers", "Advanced scheduling is an add-on or top tier", "No galleries stated"]}
          />

          <ToolCard
            rank={5}
            id="alt-bonsai"
            name="Bonsai"
            url={BONSAI}
            tagline="Client, project and billing software for freelancers and agencies"
            pricing={
              <>
                Per user: Basic $9, Essentials $19, Premium $29, Elite $49 a month billed annually ($15, $25, $39 and
                $59 monthly). <Ext href={BONSAI}>Official pricing</Ext>
              </>
            }
            bestFor="Photographers and videographers who also bill hourly or run retainers."
            pros={["Proposals, contracts, forms, questionnaires and a client portal on Essentials", "Time tracking on every plan; invoices and payments from Essentials", "QuickBooks, Xero and Zapier on Premium"]}
            cons={["Not built for photography; no galleries", "Per-user pricing", "7-day trial, then a card is required"]}
          />

          <ToolCard
            rank={6}
            id="alt-iris"
            name="Iris Works"
            url={IRIS}
            tagline="Session CRM with booking, contracts and now galleries"
            pricing={
              <>
                Starter $14.95/month or $149/year, up to Pro Plus $49.95/month or $499/year. Galleries with 3GB included;
                more storage from $8.95/month. <Ext href={IRIS}>Official pricing</Ext>
              </>
            }
            bestFor="Family, newborn and portrait photographers."
            pros={["Booking website, e-contracts with free templates and questionnaires", "Workflows from the Basic plan", "14-day trial with no card and free migration"]}
            cons={["One brand per account", "Gallery storage beyond 3GB costs extra"]}
          />

          <InlineCta
            trialDays={ctx.trialDays}
            title="Skip the workflow build and deliver your next shoot this week"
            body="Setup builds your website and booking form. Client emails, reminders, the payment link and the paid download happen on their own."
          />
        </>
      ),
    },
    {
      id: "workflow-map",
      title: "How do Dubsado workflow steps map to built-in automation?",
      tocLabel: "Mapping your workflow",
      body: () => (
        <>
          <p>
            Before you move, write down your Dubsado workflow and check each step against the new tool. Here&apos;s how
            a typical photographer&apos;s steps map to ShootPortal, including the ones that don&apos;t carry over:
          </p>
          <ComparisonTable
            caption="A typical Dubsado workflow, mapped to ShootPortal"
            columns={["Dubsado step", "In ShootPortal", "Carries over?"]}
            rows={[
              ["Lead form on your website", "Book a Shoot form with an instant estimate", "Yes"],
              ["Questionnaire", "None; send a document or use another tool", "No"],
              ["Proposal", "Estimate with versions and a valid-until date, approved online", "Yes"],
              ["Contract with e-signature", "Upload your PDF; client signs from a login-free link", "Partly (no templates)"],
              ["Deposit invoice", <><BlogLink key="dep" slug="collect-deposits-online-photographers">Deposit as a percent or fixed amount</BlogLink>, sent on approval</>, "Yes"],
              ["Session reminder", "Shoot reminders 2, 12, 24 or 48 hours before", "Yes"],
              ["Gallery email", "Delivery on the project; download unlocks after payment if you choose", "Yes, and the files live there"],
              ["Custom branching steps", "None; automations are on/off settings", "No"],
            ]}
          />
          <p>
            If the &quot;No&quot; rows are the heart of your process, stay with Dubsado or pick a session CRM. If
            they&apos;re steps you kept out of habit, a tool with the workflow built in saves the setup.
          </p>
        </>
      ),
    },
    {
      id: "portal",
      title: "Do you need a client portal with contracts and delivery?",
      tocLabel: "Portal, contracts and delivery",
      body: () => (
        <>
          <p>
            Dubsado&apos;s client portal holds forms, contracts and invoices. For a photographer, the thing clients come
            back for is the files. If the portal can&apos;t hold them, the client has two places to check. Our guide to a{" "}
            <BlogLink slug="client-portal-with-contracts-and-invoices">client portal with contracts and invoices</BlogLink>{" "}
            walks through which tools put all three in one place.
          </p>
          <p>
            ShootPortal&apos;s <SiteLink href="/photography-client-portal">client portal for photographers</SiteLink>{" "}
            holds the estimate, any PDF you sent for signature, messages, payments and the media itself. Clients open it
            from the email link with no password.
          </p>
          <ProductCallout title="Send the estimate, the agreement and the gallery from one project">
            <p>
              The client approves the estimate, signs your uploaded PDF, pays and downloads, all from the same link.
            </p>
          </ProductCallout>
          <p>
            For a side-by-side, see <SiteLink href="/compare/dubsado">ShootPortal vs Dubsado</SiteLink>. For a wider list,
            our guide to the <BlogLink slug="best-photography-crm-software">best CRM for real estate photographers</BlogLink>{" "}
            compares ten tools for listing work. We also compare ShootPortal with{" "}
            <SiteLink href="/compare/17hats">17hats</SiteLink> and <SiteLink href="/compare/iris-works">Iris Works</SiteLink>.
          </p>
        </>
      ),
    },
    {
      id: "which-fits",
      title: "Which Dubsado alternative fits your business?",
      tocLabel: "Which one fits",
      body: () => (
        <>
          <PickGrid
            items={[
              { who: "You love building workflows", pick: "Stay on Dubsado", why: "Nothing else here is as customizable." },
              { who: "You want contracts ready today", pick: "HoneyBook", why: "Contract templates on every plan and a 30-day trial." },
              { who: "You want pre-built workflows cheaply", pick: "Studio Ninja", why: "From $16 a month, with free migration." },
              { who: "You want books in the CRM", pick: "17hats", why: "Bookkeeping and invoices next to clients." },
              { who: "You also bill by the hour", pick: "Bonsai", why: "Time tracking and retainer invoices." },
              { who: "Your jobs end in a delivery", pick: "ShootPortal", why: "Delivery, video review and payment on the project, with automation built in." },
            ]}
          />
          <BestFitPanel
            heading="ShootPortal is the better Dubsado alternative if:"
            fits={[
              { who: "Setup time is the problem", why: "The website, services and booking form are built during setup." },
              { who: "You deliver photos or video", why: "Clients download from the same portal where they pay." },
              { who: "You shoot listings or aerials", why: "Travel fees by driving distance and MLS-size downloads." },
              { who: "You're adding staff", why: "Staff accounts are not limited on the one plan." },
            ]}
            notFor={["Businesses that depend on questionnaires or conditional forms.", "Anyone running several brands or Zapier automations."]}
          />
        </>
      ),
    },
    {
      id: "switch",
      title: "How do you move off Dubsado?",
      tocLabel: "How to switch",
      body: (ctx) => (
        <>
          <Steps
            items={[
              { title: "List the workflow steps you actually use", body: "Most photographers use five or six: inquiry reply, proposal, contract, deposit, reminder, gallery email. Map each to the new tool's settings." },
              { title: "Export clients and invoices", body: "Download contacts and payment history as CSV. ShootPortal imports clients from a CSV and past payments into revenue history." },
              { title: "Save contracts as PDFs", body: "In ShootPortal you upload one to the project and send it for e-signature. Questionnaires need another tool or a document." },
              { title: "Replace the lead form", body: "Swap the Dubsado form on your website for the new booking or inquiry form the same day." },
              { title: "Let open projects finish", body: "Close active jobs and unpaid invoices in Dubsado before you cancel." },
            ]}
          />
          <p>
            The free <SiteLink href="/resources/photography-workflow-checklist">photography workflow checklist</SiteLink>{" "}
            is a useful way to write those steps down before you move. Replacing your gallery tool at the same time? See{" "}
            <BlogLink slug="pixieset-alternatives">Pixieset alternatives</BlogLink>.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Take your next request from inquiry to paid delivery"
            body={<>Publish the Book a Shoot form, take one real job, and let the emails, payment link and download run on their own.</>}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best Dubsado alternative for photographers?",
      answerText:
        "For session photographers who want something ready faster, HoneyBook or Studio Ninja. For bookkeeping in the CRM, 17hats. For real estate, drone and video businesses, ShootPortal, which adds delivery, video review and payment to the project but has no questionnaires or contract templates.",
      answer: (
        <p>
          For session photographers who want something ready faster, HoneyBook or Studio Ninja. For bookkeeping in the
          CRM, 17hats. For real estate, drone and video businesses, ShootPortal, which adds delivery, video review and
          payment to the project but has no questionnaires or contract templates.
        </p>
      ),
    },
    {
      question: "How much does Dubsado cost?",
      answerText:
        "Dubsado Starter is $335 a year and Premier is $525 a year. Workflows, advanced scheduling, Zapier and the bookkeeping integration are on Premier. Extra brands are $10 a month each, and users past the 3 free ones start at $25 a month.",
      answer: (
        <p>
          Dubsado Starter is $335 a year and Premier is $525 a year. Workflows, advanced scheduling, Zapier and the
          bookkeeping integration are on Premier. Extra brands are $10 a month each, and users past the 3 free ones start
          at $25 a month (<Ext href={DUBSADO}>Dubsado pricing</Ext>).
        </p>
      ),
    },
    {
      question: "Is there an easier alternative to Dubsado?",
      answerText:
        "Tools with more built in take less setup. HoneyBook includes contract templates, Studio Ninja offers pre-built workflows, and ShootPortal builds your website, services and booking form during setup with client emails and reminders as on/off settings.",
      answer: (
        <p>
          Tools with more built in take less setup. HoneyBook includes contract templates, Studio Ninja offers pre-built
          workflows, and ShootPortal builds your website, services and booking form during setup with client emails and
          reminders as on/off settings.
        </p>
      ),
    },
    {
      question: "Can Dubsado deliver photos?",
      answerText:
        "Dubsado's own pages don't mention photo galleries or file delivery, so most photographers pair it with a gallery tool. Iris Works now includes galleries, and ShootPortal delivers photos, video and tours on the project with full-size, MLS-size and ZIP downloads.",
      answer: (
        <p>
          Dubsado&apos;s own pages don&apos;t mention photo galleries or file delivery, so most photographers pair it with
          a gallery tool. Iris Works now includes galleries, and ShootPortal delivers photos, video and tours on the
          project with full-size, MLS-size and ZIP downloads.
        </p>
      ),
    },
    {
      question: "Does ShootPortal have contracts and questionnaires like Dubsado?",
      answerText:
        "Partly. ShootPortal has online estimate approval, a Book a Shoot request form and e-signing for PDFs you upload, with a signature certificate saved to Files. It has no contract templates and no questionnaires.",
      answer: (
        <p>
          Partly. ShootPortal has online estimate approval, a Book a Shoot request form and e-signing for PDFs you upload,
          with a signature certificate saved to Files. It has no contract templates and no questionnaires.
        </p>
      ),
    },
    {
      question: "Is Dubsado good for real estate photographers?",
      answerText:
        "It can run the client side, but it's built for session work. Real estate jobs repeat weekly with the same agents, need travel fees and MLS-size photos, and end in a download. Dubsado doesn't mention galleries or file delivery, so you'd add a delivery tool. ShootPortal is built around that listing workflow.",
      answer: (
        <p>
          It can run the client side, but it&apos;s built for session work. Real estate jobs repeat weekly with the same
          agents, need travel fees and MLS-size photos, and end in a download. Dubsado doesn&apos;t mention galleries or
          file delivery, so you&apos;d add a delivery tool. ShootPortal is built around that listing workflow.
        </p>
      ),
    },
  ],
  related: ["honeybook-alternatives", "client-portal-with-contracts-and-invoices", "best-photography-crm-software"],
  cta: {
    title: "Automation that works on day one",
    body: "Your website, booking form, client emails, payment links and paid downloads, set up for shoot-based work without designing a workflow.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

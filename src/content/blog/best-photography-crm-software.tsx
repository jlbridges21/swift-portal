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
  Steps,
  ToolCard,
  Yes,
} from "@/components/blog/article-parts";
import { CrmRecordDiagram, ToolCategoryMap } from "@/components/blog/diagrams";
import { BestFitPanel, ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { ProductPreview } from "@/components/blog/product-preview";
import { AllInOnePlatform, AppScreen, TwoSidedScreens } from "@/components/blog/app-screen";

export const article: BlogArticle = {
  slug: "best-photography-crm-software",
  title: "Best Photography CRM Software for 2027: 10 Tools Compared",
  seoTitle: "Best Photography CRM Software for 2027: 10 Tools Compared",
  description:
    "The best photography CRM software for 2027, compared: ShootPortal, HoneyBook, Dubsado and 7 more on client records, booking, delivery, payments and price.",
  excerpt:
    "A photography CRM should remember every client, job and payment, and it should fill itself in from your website and booking form. We compare 10 options and show why real estate, drone and video businesses get more from a CRM connected to booking, delivery and payment.",
  category: "client-management",
  authorId: "jackson-bridges",
  publishedAt: "2026-10-15",
  updatedAt: "2026-12-16",
  factsVerifiedAt: "2026-10-15",
  primaryKeyword: "best photography CRM software",
  secondaryKeywords: [
    "photography CRM",
    "best CRM for photographers",
    "photographer client management software",
    "real estate photography CRM",
    "CRM for drone photographers",
    "CRM for videographers",
    "photography CRM with client portal",
    "online booking for photographers",
    "HoneyBook alternative for real estate photographers",
    "Dubsado alternative",
  ],
  readingMinutes: 16,
  cover: {
    variant: "crm",
    label: "10 Tools Compared",
    alt: "Illustration of a client record card linked to projects, notes, and payments",
  },
  disclosure: true,
  quickAnswer: {
    heading: "Quick answer",
    points: [
      <>
        <strong>Best photography CRM software for real estate, drone and video businesses:</strong> ShootPortal (our
        product). Client records fill themselves in from your own website, town pages and Book a Shoot form, then
        follow the job through scheduling, delivery and payment.
      </>,
      <>
        <strong>Why connected matters:</strong> when an agent books again, their past addresses, lifetime revenue and
        open balance are already on the record, and the new job runs through the same system end to end.
      </>,
      <>
        <strong>No client logins to manage:</strong> clients never create an account or a password. The link in each
        project email opens their project, already signed in.
      </>,
      <>
        <strong>Best for contracts-first session work:</strong> HoneyBook and Dubsado include contract templates
        with e-signatures. ShootPortal e-signs PDFs you upload, but has no contract templates.
      </>,
      <>
        <strong>Also compared:</strong> Studio Ninja, Sprout Studio, Pixieset Studio Manager, VSCO Workspace, 17hats,
        Iris Works and Bloom, with prices from each official page.
      </>,
    ],
  },
  intro: (ctx) => (
    <>
      <p>
        The <strong>best photography CRM software</strong> does two jobs: it remembers every client, job and payment
        so you don&apos;t have to, and it moves each job to the next step without you chasing it. Most photographers
        I talk to keep their client list in an inbox, a phone, a spreadsheet they stopped updating, and memory. I ran
        my own Gulf Coast real estate and drone work that way for a while. It holds up right until a repeat agent asks
        you to reshoot a house and you can&apos;t find what you charged them last time.
      </p>
      <p>
        The catch with most photography CRMs is that they stop at the paperwork. The record knows about the inquiry
        and the invoice, and everything in between (how the client found you, the shoot, the edit, the video
        feedback, the files) happens in other apps. You end up typing the same client into four tools.
      </p>
      <p>
        ShootPortal, our product, takes the opposite approach. It&apos;s a CRM for real estate photographers, drone
        pilots and videographers where the record starts on your own business website and town pages and stays
        connected through booking, proposals, scheduling, video review, payment, delivery and listing marketing.
        Below we compare it with nine other CRMs, with prices from each vendor&apos;s official page
        {ctx.trialDays > 0 ? <>, and you can test it yourself with a {ctx.trialDays}-day free trial</> : null}.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-is-a-photography-crm",
      title: "What is photography CRM software?",
      tocLabel: "What a photography CRM is",
      body: () => (
        <>
          <p>
            CRM stands for customer relationship management. For a photographer, it means one place that answers four
            questions without digging: who is this client, what have we done together, what&apos;s happening right now,
            and who owes whom money.
          </p>
          <p>
            Most photography CRMs extend that core with the paperwork of a booking: inquiry forms, proposals,
            contracts, questionnaires, invoices, payment schedules and automated emails. A few go further and handle
            the work itself: scheduling around real travel, galleries, video review and file delivery.
          </p>
          <p>What a CRM usually <em>doesn&apos;t</em> do is worth knowing up front:</p>
          <ul>
            <li>
              <strong>Bring you the client.</strong> Most CRMs give you a lead form to paste into a website you built
              somewhere else. The website, the local pages that help you get found, and the booking page are separate
              subscriptions.
            </li>
            <li>
              <strong>Delivery, often.</strong> HoneyBook, Dubsado, Studio Ninja, 17hats and Iris Works don&apos;t
              deliver galleries natively; they integrate with gallery tools or leave it to you.
            </li>
            <li>
              <strong>Editing.</strong> Most CRMs won&apos;t touch your images. ShootPortal is an exception: its
              browser photo editor opens about 40 RAW formats by editing the full-size image the camera stores in the
              file (the RAW original is kept), merges 2 to 9 brackets into HDR, and saves back to the client&apos;s
              project.
            </li>
            <li>
              <strong>Accounting.</strong> CRMs send invoices and record payments, but bookkeeping still belongs in
              QuickBooks, Xero or your accountant&apos;s tool.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "where-crm-records-come-from",
      title: "Where should CRM records come from? Your website and booking form",
      tocLabel: "Where records come from",
      body: () => (
        <>
          <p>
            Most CRM roundups skip the first step: how a client gets into the CRM at all. If the answer is &quot;I copy
            them in from a text,&quot; the CRM will always be out of date. The better setup is a CRM that fills itself
            in from the places clients find you.
          </p>
          <h3>The path a new client takes</h3>
          <Steps
            items={[
              {
                title: "They find you on Google",
                body: (
                  <>
                    Usually by searching something like &quot;real estate photographer in [town]&quot;. A business
                    website plus a page for each town you serve gives Google a relevant page to show for each of those
                    searches. Our guide to{" "}
                    <BlogLink slug="local-seo-for-real-estate-photographers">local SEO for real estate photographers</BlogLink>{" "}
                    explains why town pages matter.
                  </>
                ),
              },
              {
                title: "They request a shoot",
                body: "A Book a Shoot form with address lookup and your services, so the request arrives complete instead of as a text that says \"can you shoot my listing Thursday?\"",
              },
              {
                title: "The CRM record creates itself",
                body: "The request creates the client (or matches an existing one by email) and a new project, with the property address, services and notes attached.",
              },
              {
                title: "They see a price and, if you allow it, a time",
                body: "An instant estimate from your prices, including travel by driving distance, then an open time that already accounts for your calendar and drive time, or a request without scheduling so you pick the time.",
              },
            ]}
          />
          <ProductCallout title="In ShootPortal, the website and the CRM are the same system">
            <p>
              Setup builds your business website in one of six designs (Modern, Luxury, Cinematic, Studio,
              Architectural or Minimal) with Home, Portfolio, Services, About, FAQ, Service Areas, Contact and Book a
              Shoot pages. Pick the towns you serve by ZIP code and radius (10 to 100 miles) or by name, and ShootPortal
              publishes a page for each one, up to 1,000, each with Book a Shoot. Every request from any of those pages
              lands in the CRM as a client and a project, with the referral source they chose. Contact form messages
              land in a separate Leads view, so your client list stays for people you actually work with.
            </p>
          </ProductCallout>
          <Figure caption="Real ShootPortal screens: picking service areas by ZIP code and radius (left), and one of the town pages it publishes, with Book a Shoot on the page (right).">
            <TwoSidedScreens business="service-areas-search" client="phone-site-city" clientLabel="What a client finds on Google" />
          </Figure>
          <p>
            Instant Booking is optional. Plenty of photographers want to control their own schedule, so you can leave
            it off and send times yourself, make it optional, or require it. Either way, the client record and project
            exist the moment the request comes in. See how the website side works on our{" "}
            <SiteLink href="/real-estate-photography-website">real estate photography website</SiteLink> page.
          </p>
        </>
      ),
    },
    {
      id: "features-that-matter",
      title: "What features should a photography CRM have?",
      tocLabel: "Important features",
      body: () => (
        <>
          <p>Every vendor lists dozens of features. These are the ones that change how much time you spend on admin.</p>
          <h3>Client records that hold history</h3>
          <p>
            A contact card with a name and email isn&apos;t a CRM. Look for records that show every project with this
            client, your notes, the messages, and the money: lifetime revenue, outstanding balance, last payment. For
            real estate and drone work, history by property address matters too, because listings come back as
            relists, price drops and new agents.
          </p>
          <Figure caption="Conceptual diagram: the layers a useful client record should connect for a media business.">
            <CrmRecordDiagram />
          </Figure>
          <h3>Project tracking with clear stages</h3>
          <p>
            A pipeline view (new request, quoted, scheduled, shot, in review, awaiting payment, delivered) shows at a
            glance which jobs are stuck. Check whether stages change on their own when the client approves or pays,
            and whether you can rename or add stages. Some tools let you; others, including ShootPortal, use a fixed
            set so every job is comparable.
          </p>
          <h3>Scheduling that knows where you&apos;re driving</h3>
          <p>
            Location work is different from studio sessions. A CRM calendar that only checks whether 2pm is free will
            happily book you on opposite sides of the county back to back. Look for scheduling that accounts for
            drive time between shoots, buffers, service lengths and your Google or Outlook busy times. Our{" "}
            <BlogLink slug="best-real-estate-photography-booking-software">booking software guide</BlogLink> compares
            the options.
          </p>
          <h3>Quotes with travel built in</h3>
          <p>
            If you charge for travel, the CRM should calculate it from the driving distance to the property, not a
            ZIP code guess. Per mile after a number of free miles, or distance tiers, with a maximum fee (trips over it are quoted by hand), and a
            quote-only rule for addresses outside your area.
          </p>
          <FreeResourceCallout tool="quote-builder" note="Not ready for a CRM yet? Build a client quote with your services, add-ons, deposit, and terms, and download it as a PDF." />
          <h3>Communication in context</h3>
          <p>
            Messages tied to the project beat a separate inbox thread you have to search for. Automatic emails and
            reminders keep follow-ups from depending on your memory.
          </p>
          <h3>Payments, deposits and contracts</h3>
          <p>
            Online card payments, deposits and payment links are table stakes. Signed contracts are essential
            for weddings and events and less central for listing or commercial work, where an approved estimate often
            serves as the agreement.
          </p>
          <h3>Galleries and delivery</h3>
          <p>
            If the CRM doesn&apos;t deliver, you&apos;ll pay for a gallery tool on top. Price the pair, not just the
            CRM. If payments are the part that hurts most, see our{" "}
            <BlogLink slug="best-photography-invoicing-software">photography invoicing software guide</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "general-vs-photography-crm",
      title: "Is HubSpot a good CRM for photographers?",
      tocLabel: "General vs. photography CRMs",
      body: () => (
        <>
          <p>
            A general-purpose CRM is tempting because some of them are free.{" "}
            <Ext href="https://www.hubspot.com/products/crm">HubSpot&apos;s free CRM</Ext> covers up to 2 users and
            1,000 contacts and includes a form builder, meeting scheduler, quotes and email tracking (as listed when we
            checked in October 2026).
          </p>
          <p>
            The problem is the shape of the data. General CRMs think in deals and sales pipelines. Photographers think
            in shoots, addresses, deliverables and revisions. HubSpot has no galleries, no shoot scheduling around drive
            time and no concept of a deliverable, so you&apos;d be assembling booking, delivery and payment from other
            tools.
          </p>
          <Figure caption="Conceptual diagram: what each type of CRM covers, and what it typically leaves to another tool.">
            <ToolCategoryMap
              columns={[
                {
                  title: "General CRMs",
                  examples: "e.g. HubSpot",
                  covers: ["Contacts & companies", "Sales pipeline", "Email tracking", "Forms & meetings"],
                  gaps: ["Shoot scheduling", "Galleries & delivery", "Property history"],
                },
                {
                  title: "Session-based photography CRMs",
                  examples: "e.g. HoneyBook, Dubsado, Studio Ninja",
                  covers: ["Inquiries & proposals", "Contracts & questionnaires", "Invoices & payment plans", "Automations"],
                  gaps: ["Media delivery (most)", "Video review", "Your website & town pages"],
                },
                {
                  title: "All-in-one media business platforms",
                  examples: "e.g. ShootPortal",
                  covers: ["Website, town pages & Book a Shoot", "Client records & property history", "Drive-time scheduling & video review", "Payment, delivery & listing marketing"],
                  gaps: ["Contract templates (e-signs your own PDFs)", "Bookkeeping (keep QuickBooks or Xero)"],
                  accent: true,
                },
              ]}
            />
          </Figure>
          <p>
            Rule of thumb: if you already run HubSpot for a larger production company, keep it for sales and add a
            photography tool for the job itself. If you&apos;re choosing your first CRM, start with one built for the
            work you shoot, and ideally one that runs the job, not just the sale.
          </p>
        </>
      ),
    },
    {
      id: "session-vs-project-work",
      title: "Session-based vs. delivery-based work: which CRM fits you?",
      tocLabel: "Which CRM shape fits",
      body: () => (
        <>
          <p>This is the most useful distinction we can offer, and most CRM roundups skip it.</p>
          <h3>Session-based work: weddings, portraits, families, events</h3>
          <p>
            The relationship starts months before the shoot. The critical documents are the proposal, the contract,
            the retainer and the questionnaire. Delivery is usually a gallery, often with print sales. HoneyBook,
            Dubsado, Studio Ninja, Iris Works, 17hats and VSCO Workspace are built around this lifecycle.
          </p>
          <h3>Delivery-based work: real estate, commercial, drone, video</h3>
          <p>
            The relationship is repeat and transactional. An agent or marketing manager sends job after job. Each one
            needs a quote (often with travel), a time that fits your route, a round of feedback, payment, and fast
            access to files in the right sizes. Contracts matter less; the approved estimate and the delivery matter
            more. A CRM that doesn&apos;t deliver media leaves the most painful part of the job outside the system.
          </p>
          <p>
            Delivery-based clients also judge you on what happens after the files land. Agents want a property website
            and social posts the same day. Marketing teams want to leave notes on a video without emailing timestamps.
            A CRM that ends at the invoice can&apos;t help with either.
          </p>
          <Figure caption="Real ShootPortal screens: the proposal you send from the project (left) and the same proposal in your client's portal, where they approve it in one click (right).">
            <TwoSidedScreens business="proposals" client="portal-proposal" />
          </Figure>
          <p>
            For a real estate playbook, see{" "}
            <BlogLink slug="real-estate-photography-client-management">real estate photography client management</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "comparison-table",
      title: "Photography CRM comparison table",
      tocLabel: "Comparison table",
      body: (ctx) => (
        <>
          <p>
            Entry prices are the lowest paid or free tier listed on each official page. &quot;Not stated&quot; means
            we couldn&apos;t confirm it on the vendor&apos;s site.
          </p>
          <ComparisonTable
            caption="Photography CRM software comparison"
            columns={[
              "CRM",
              "Entry price",
              "Free trial / plan",
              "Website & town pages",
              "Contracts & e-sign",
              "History by property address",
              "Native delivery",
            ]}
            rows={[
              ["ShootPortal", ctx.studioMonthly ? `${ctx.studioMonthly}/mo, every feature` : "One flat plan, every feature", "Free trial, no card", <Yes key="w1">Six designs, up to 1,000 town pages</Yes>, <Yes key="c1">E-sign your own PDFs; no templates</Yes>, <Yes key="a3">Projects + revenue per address</Yes>, <Yes key="b">Photos, video review, tours, 3D</Yes>],
              ["HoneyBook", "Starter $29/mo billed annually", "30 days, no card", "Not stated; lead forms by plan", <Yes key="c" />, "Not stated", <No key="d">Pic-Time integration</No>],
              ["Dubsado", "Starter $335/yr", "21 days of Premier, no card", "Not stated; lead forms by plan", <Yes key="e" />, "Not stated", <No key="f">Not stated</No>],
              ["Studio Ninja", "$16/mo", "7-day trial", "Not stated", <Yes key="g" />, "Not stated", <No key="h">Via Pic-Time / ShootProof</No>],
              ["Sprout Studio", "Lite from $19 to $24/mo", "Trial (length varies on site)", "Not stated", <Yes key="i" />, "Not stated", <Yes key="j">Galleries + store</Yes>],
              ["Pixieset Studio Manager", "Free; Plus $12 to $15/mo", "Free plan", "Separate Website product", <Yes key="k">3 on Free</Yes>, "Not stated", <Yes key="l">Separate Client Gallery plan</Yes>],
              ["VSCO Workspace", "VSCO One $499.99/yr", "30-day refund window", "Not stated", <Yes key="m" />, "Not stated", "Not stated"],
              ["17hats", "$60/mo; free CRM plan", "7-day trial", "Not stated", <Yes key="n" />, "Not stated", <No key="o" />],
              ["Iris Works", "$14.95/mo", "14-day trial", "Booking website", <Yes key="p" />, "Not stated", <No key="q">Via Pic-Time / ShootProof</No>],
              ["Bloom", "Starter $7 to $14/mo", "7-day trial", "Websites included", <Yes key="r" />, "Not stated", <Yes key="s" />],
            ]}
            note={
              <>
                HoneyBook and Dubsado prices and trials were re-checked on their official pages on December 3, 2026;
                the other vendors were checked October 15, 2026. Links are in each review below. Sprout Studio and
                Bloom show two prices per plan without clearly labeling monthly vs. annual billing, so we show the
                range. &quot;History by property address&quot; means a client record that groups past jobs and revenue
                by the address shot; we only mark it where the vendor documents it.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "crms-reviewed",
      title: "The 10 best photography CRMs, reviewed",
      tocLabel: "The 10 CRMs",
      body: (ctx) => (
        <>
          <p>
            ShootPortal is first because it&apos;s our product and our pick for real estate photographers, drone
            pilots and videographers. The other nine are listed with prices and features from their official pages.
          </p>

          <ToolCard
            rank={1}
            id="tool-shootportal"
            name="ShootPortal"
            url="/"
            isShootPortal
            tagline="The CRM for real estate, drone and video businesses, fed by your own website and connected to booking, delivery and payment"
            pricing={
              ctx.studioMonthly ? (
                <>
                  {ctx.studioMonthly}/month{ctx.studioAnnual && ctx.studioAnnual !== ctx.studioMonthly ? <> or {ctx.studioAnnual}/month billed annually</> : null},
                  one plan with every feature. ShootPortal takes 0% of client payments; Stripe&apos;s standard
                  processing fees apply.{ctx.trialDays > 0 ? <> {ctx.trialDays}-day free trial, no card.</> : null}
                </>
              ) : (
                <>
                  One flat monthly plan with every feature. See <SiteLink href="/pricing">current pricing</SiteLink>.
                </>
              )
            }
            bestFor="Real estate photographers, drone pilots and videographers with repeat clients who want one system from the first Google search to the final download."
            pros={[
              "Client records with property history, lifetime revenue, outstanding balance, last payment, last portal login, notes and referral source",
              "Your business website (six designs) and up to 1,000 town pages feed Book a Shoot requests straight into the CRM",
              "Instant estimates with travel fees by driving distance; optional Instant Booking that accounts for drive time between shoots",
              "Calendar synced with Google Calendar and Outlook, with drive time between shoots shown",
              "Clients never create an account: email links open their project already signed in",
              "Video review with frame-pinned comments, Stripe payments to your own account (0% taken), and a Marketing Kit you can sell to agents",
            ]}
            cons={[
              "No contract templates (you e-sign your own PDF) and no client questionnaires",
              "Eight fixed pipeline stages (no custom stages) and no marketing email campaigns or SMS",
            ]}
          >
            <p>
              ShootPortal approaches the CRM from the job outward. Each client record shows the projects and revenue
              tied to every property address you&apos;ve shot for them, alongside lifetime revenue, what they still
              owe, their last payment and when they last opened the portal. Notes and messages land on a timeline, so
              the context for a repeat booking is in one place.
            </p>
            <p>
              Here&apos;s an ordinary Tuesday. An agent finds your page for their town, or just goes back to your
              website, and requests a shoot for a house you photographed two years ago. The request matches their
              existing record by email, and the earlier project at that address is right there with what you charged.
              They see an instant estimate with your travel fee and, if you allow it, pick an open time that already
              accounts for your other shoots and the drive between them. You send the official proposal, they approve
              it from the email link (a deposit can be collected on approval), and the project moves along the
              pipeline on its own.
            </p>
            <p>
              When the finals are up, the client reviews, pays and downloads from the same link, on their phone, with no
              password. Payment status, messages and files all roll up to the same record. Then you hand the agent a
              property website and Just Listed posts built from the same photos, included or sold as an add-on.
            </p>
          </ToolCard>

          <Figure caption="Real ShootPortal screen: the client list, with project counts, portal status and balances per client (sample client data).">
            <ProductPreview view="clients" />
          </Figure>

          <InlineCta
            trialDays={ctx.trialDays}
            title="Stop typing clients into four different apps"
            body="Publish your website and town pages, send yourself a Book a Shoot request, and watch the client record and project create themselves. Then run it through proposal, shoot, payment and delivery."
          />

          <ToolCard
            rank={2}
            id="tool-honeybook"
            name="HoneyBook"
            url="https://www.honeybook.com/pricing"
            tagline="Client management for creative and service businesses"
            pricing={
              <>
                Starter $29, Essentials $49, Premium $109 per month, billed annually (see their site for monthly
                billing). 30-day free trial, no card. <Ext href="https://www.honeybook.com/pricing">Official pricing</Ext>
              </>
            }
            bestFor="Wedding, portrait and event photographers who need proposals, contracts and payments in one flow."
            pros={[
              "Proposals and contracts on every plan",
              "Scheduler, automations and QuickBooks Online from Essentials",
              "Up to 2 team members on Essentials; unlimited on Premium",
            ]}
            cons={[
              "No native galleries; Pic-Time integration instead",
              "Payments run through HoneyBook with its own processing fees",
              "No website or town pages stated; travel fees not stated",
            ]}
          />

          <ToolCard
            rank={3}
            id="tool-dubsado"
            name="Dubsado"
            url="https://www.dubsado.com/pricing"
            tagline="Customizable forms, contracts and automated workflows"
            pricing={
              <>
                Starter $335/year, Premier $525/year. 21-day trial of Premier, no card.{" "}
                <Ext href="https://www.dubsado.com/pricing">Official pricing</Ext>
              </>
            }
            bestFor="Photographers who want to design every form and automated step themselves."
            pros={["Contracts with e-signatures, questionnaires and forms", "Client portal and payment plans", "3 extra users free; extra brands $10/mo"]}
            cons={["Automated workflows, the scheduler and Zapier are on Premier", "Photo galleries and file delivery aren't mentioned on its pages", "A steeper setup curve than most"]}
          />

          <ToolCard
            rank={4}
            id="tool-studio-ninja"
            name="Studio Ninja"
            url="https://www.studioninja.co/pricing/"
            tagline="Affordable photography CRM with workflows on every tier"
            pricing={
              <>
                Starter $16/mo or $160/yr (5 active jobs), Pro $27/mo or $270/yr, Master $40/mo or $400/yr. 7-day trial,
                no card. <Ext href="https://www.studioninja.co/pricing/">Official pricing</Ext>
              </>
            }
            bestFor="Solo and small-team portrait photographers who want automation at a low entry price."
            pros={["Workflow automation on all tiers", "Stripe, Xero, QuickBooks, Google Calendar, Pic-Time and ShootProof integrations", "Online booking forms from Pro"]}
            cons={["Starter limited to 5 active jobs", "Galleries come from integrations, not natively"]}
          />

          <ToolCard
            rank={5}
            id="tool-sprout-studio"
            name="Sprout Studio"
            url="https://getsproutstudio.com/pricing/"
            tagline="CRM, galleries and proofing in one photography platform"
            pricing={
              <>
                Lite $19 to $24/mo, Basic $36 to $46, Pro $51 to $66, Unlimited $69 to $89 (lower figures appear to
                reflect yearly billing). <Ext href="https://getsproutstudio.com/pricing/">Official pricing</Ext>
              </>
            }
            bestFor="Portrait and wedding photographers who want the CRM and client galleries from one vendor."
            pros={["Client galleries with a store, plus design proofs", "Contracts, invoices, online scheduling and workflows", "Commission-free"]}
            cons={["Lite caps active shoots and galleries at 10", "Trial length is shown as both 30 and 14 days on the site"]}
          />

          <ToolCard
            rank={6}
            id="tool-pixieset"
            name="Pixieset Studio Manager"
            url="https://pixieset.com/pricing-studio-manager/"
            tagline="Lightweight CRM from a gallery company, with a free plan"
            pricing={
              <>
                Free; Plus $12/mo annual ($15 monthly); Pro $18/mo annual ($24 monthly). Suite bundles start at $28/mo
                annual. <Ext href="https://pixieset.com/pricing-studio-manager/">Official pricing</Ext>
              </>
            }
            bestFor="Gallery-first photographers who want light booking and invoicing at a low monthly cost."
            pros={["Free tier with unlimited invoices, basic booking and online payments", "Pairs with Pixieset Client Gallery and Website in the Suite"]}
            cons={["Free tier limited to 3 contracts and 1 session type", "Galleries are a separate plan unless you buy the Suite"]}
          />

          <ToolCard
            rank={7}
            id="tool-vsco-workspace"
            name="VSCO Workspace (formerly Táve)"
            url="https://www.vsco.co/workspace/pricing-plans"
            tagline="Long-standing studio management system, now part of VSCO One"
            pricing={
              <>
                Full Workspace is included with VSCO One at $499.99/year, billed annually.{" "}
                <Ext href="https://www.vsco.co/workspace/pricing-plans">Official pricing</Ext>
              </>
            }
            bestFor="Established studios that already use VSCO's editing tools."
            pros={["Contracts, quotes, invoices, questionnaires and custom workflows", "Client portal and calendar sync", "Includes 6 users and 4 brands"]}
            cons={[
              <>
                No standalone Workspace subscription listed;{" "}
                <Ext href="https://petapixel.com/2026/06/23/why-vsco-believes-its-new-500-subscription-is-worth-it-for-pros/">PetaPixel</Ext>{" "}
                reports it is being phased out
              </>,
              "Annual-only billing with a 30-day refund window rather than a free trial",
            ]}
          />

          <ToolCard
            rank={8}
            id="tool-17hats"
            name="17hats"
            url="https://17hats.com/pricing"
            tagline="All-in-one small business CRM with a free tier"
            pricing={
              <>
                One plan at $60/mo or $600/yr (first-year sale pricing shown); a free CRM plan with 4 invoices per
                quarter. 7-day trial. <Ext href="https://17hats.com/pricing">Official pricing</Ext>
              </>
            }
            bestFor="Photographers who want quotes, contracts and bookkeeping hooks in one place."
            pros={["Quotes, contracts, questionnaires and lead forms", "Client portal, QuickBooks Online and Zapier", "Stripe and Square payments"]}
            cons={["Online scheduling is a paid add-on", "No galleries"]}
          />

          <ToolCard
            rank={9}
            id="tool-iris-works"
            name="Iris Works"
            url="https://www.iris-works.com/pricing"
            tagline="Booking-centric photography CRM"
            pricing={
              <>
                Starter $14.95/mo, Basic $29.95, Pro $39.95, Pro Plus $49.95. 14-day trial, no card.{" "}
                <Ext href="https://www.iris-works.com/pricing">Official pricing</Ext>
              </>
            }
            bestFor="Portrait photographers who book a lot of sessions online."
            pros={["Online booking website and e-contracts", "Workflows from Basic", "Email marketing on higher tiers"]}
            cons={["Gallery delivery not included (Pic-Time / ShootProof integrations)", "Pro makes you choose booking or email marketing"]}
          />

          <ToolCard
            rank={10}
            id="tool-bloom"
            name="Bloom"
            url="https://bloom.io/pricing"
            tagline="Budget all-in-one with galleries, websites and contracts"
            pricing={
              <>
                Starter $7 to $14/mo, Standard $17 to $34, Plus $33 to $66 (yearly vs. monthly). Starter carries a 1.5%
                payment fee. 7-day trial. <Ext href="https://bloom.io/pricing">Official pricing</Ext>
              </>
            }
            bestFor="New portrait photographers who want galleries, a website and invoicing for a low monthly price."
            pros={["Galleries, contracts, invoices, scheduling and websites in one tool", "Unlimited automations on Standard and Plus"]}
            cons={["Starter limited to 3 active projects and 1 automation", "Team access requires Plus"]}
          />

          <Figure caption="Real ShootPortal screen: video review on the same project as the invoice and delivery. Client comments are pinned to the timestamp, with replies, Resolve buttons and numbered versions.">
            <AppScreen view="video-review" />
          </Figure>
        </>
      ),
    },
    {
      id: "why-shootportal",
      title: "Why ShootPortal is the best CRM for real estate, drone and video businesses",
      tocLabel: "Why ShootPortal",
      body: (ctx) => (
        <>
          <p>
            A CRM for repeat, delivery-based clients has a different job than one for weddings. The question isn&apos;t
            &quot;did they sign and return the questionnaire?&quot; but &quot;what did we shoot for this agent last
            time, what did they pay, is anything owed, and where are this week&apos;s files?&quot; When the record,
            projects, messages, files and payments live in one system, that answer is one page instead of four tabs.
          </p>
          <h3>Get found, get booked, run the job, get paid, sell more</h3>
          <ul>
            <li>
              <strong>Get found:</strong> your business website, a page for each town you serve, and technical SEO
              (sitemap, structured data for local businesses, search engines notified when pages change). The SEO &amp;
              Visibility dashboard shows every published page and, once connected, your Google Search Console clicks
              and top searches. See <SiteLink href="/local-seo-for-photographers">local SEO for photographers</SiteLink>.
            </li>
            <li>
              <strong>Get booked:</strong> Book a Shoot with an instant estimate and driving-distance travel fees, and
              optional Instant Booking. Every request becomes a client and a project.
            </li>
            <li>
              <strong>Run the job:</strong> an 8-stage pipeline, a calendar with drive time synced to Google and
              Outlook, staff assignment, the photo editor and video review.
            </li>
            <li>
              <strong>Get paid:</strong> deposits and balances by card, wallet or optional ACH, straight to your own
              Stripe. ShootPortal takes 0%.
            </li>
            <li>
              <strong>Sell more:</strong> a property website (six designs) and Social Media Kit for each listing,
              included or sold to the agent at your price (defaults $49 and $29), paid to you.
            </li>
          </ul>
          <BestFitPanel
            heading="Who ShootPortal fits as a CRM"
            fits={[
              {
                who: "Real estate photographers with repeat agents",
                why: "Property history shows every job and the revenue at each address, so a relist starts with context, not a search through old emails.",
              },
              {
                who: "Drone and aerial operators",
                why: "Quotes with driving-distance travel fees, a calendar that shows the drive between jobs, and photos, video and 3D embeds on the same client record.",
              },
              {
                who: "Commercial and video studios",
                why: "Time-stamped video comments, numbered versions and the payment request sit on the same project as the client conversation.",
              },
              {
                who: "Small teams",
                why: "Staff accounts are not limited, with more than two dozen permissions, and booked shoots can go to the best-fit photographer by drive, workload and services.",
              },
            ]}
          />
          <Figure caption="Real ShootPortal screen: Marketing Kit settings, where you offer agents a property website and Social Media Kit as included extras or paid add-ons, at prices you set.">
            <AppScreen view="marketing-kit-tab" />
          </Figure>
          <Callout tone="note" title="What ShootPortal's CRM doesn't do">
            <p>
              No contract templates or contract builder, no client questionnaires, no custom pipeline stages, and no
              marketing email campaigns or SMS. You can e-sign your own contract: upload the PDF to the project, place
              the fields, and the client signs from a login-free link. Everything else, from the first request to the
              last download, runs in one place.
            </p>
          </Callout>
          <AllInOnePlatform intro="The CRM is one part. The same subscription covers the website and town pages that bring the client in, and every step until the listing is marketed." />
          <h3>Price vs. stacking tools</h3>
          <p>
            Compare the whole stack, not the CRM line item. A creative CRM plus a website builder, a gallery tool, a
            video review seat and a scheduling app adds up quickly.{" "}
            {ctx.studioMonthly ? (
              <>ShootPortal is {ctx.studioMonthly}/month for all of it, with no per-listing fees.</>
            ) : (
              <>ShootPortal is one flat plan for all of it, with no per-listing fees.</>
            )}{" "}
            See the <SiteLink href="/real-estate-photography-crm">real estate photography CRM</SiteLink> page for a
            closer look at client records.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Bring your best repeat client over and watch the record fill in"
            body={
              <>
                Import your client list by CSV, publish your website and a few town pages, then run your next listing
                through a proposal, a booked shoot, payment and delivery. The client history, revenue and balance build
                on their own. Guided setup covers your logo and colors, starter services and connecting your own Stripe.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "how-to-choose",
      title: "How to choose the right photography CRM",
      tocLabel: "How to choose",
      body: () => (
        <>
          <p>Answer these five questions before you compare feature lists:</p>
          <ol>
            <li>
              <strong>How do clients reach you today?</strong> If most requests start on Google, choose a CRM that
              includes your website and local pages, so every request lands as a record.
            </li>
            <li>
              <strong>Is your work session-based or delivery-based?</strong> Contracts-first or delivery-first.
            </li>
            <li>
              <strong>Do you drive to most shoots?</strong> Then drive time between shoots and travel fees by distance
              matter more than a pretty booking page.
            </li>
            <li>
              <strong>How much friction will clients tolerate?</strong> Agents won&apos;t create another password.
              Check how clients get in.
            </li>
            <li>
              <strong>What does the whole stack cost?</strong> CRM, website, gallery, video review and listing
              marketing, together.
            </li>
          </ol>
          <PickGrid
            items={[
              {
                who: "Real estate photographers",
                pick: "ShootPortal",
                why: "Agents book from your website or town page, the record fills itself in, and property history, delivery and listing marketing sit on the same projects.",
              },
              {
                who: "Drone and aerial operators",
                pick: "ShootPortal",
                why: "Travel fees by driving distance, drive time between shoots, and photo, video and 3D delivery on one record.",
              },
              {
                who: "Videographers",
                pick: "ShootPortal",
                why: "Frame-pinned client comments and numbered versions on the same project as the invoice, with no separate review seat.",
              },
              {
                who: "Contracts on every job",
                pick: "ShootPortal with your own PDF contract",
                why: "Upload your contract PDF to the project and send it for e-signature from a login-free link. If you want a contract builder with templates, HoneyBook or Dubsado does that better.",
              },
            ]}
          />
          <KeyTakeaways
            items={[
              "A CRM that fills itself in from your website and booking form stays accurate; one you type into doesn't.",
              "Check which tier unlocks automations and scheduling; it's often not the entry plan.",
              "Price the whole stack: CRM, website, gallery, video review and listing marketing.",
              <>
                If clients mostly interact with you through deliveries, read our{" "}
                <BlogLink slug="best-photography-client-portals">client portal comparison</BlogLink>.
              </>,
              <>
                Shooting listings? Our <BlogLink slug="best-real-estate-photography-software">real estate photography software guide</BlogLink>{" "}
                covers platforms built for agents.
              </>,
            ]}
          />
        </>
      ),
    },
    {
      id: "switching-crms",
      title: "How do you switch photography CRMs without losing clients?",
      tocLabel: "Switching CRMs",
      body: () => (
        <>
          <p>
            The safest switch runs both tools briefly instead of cutting over in one day. Do it between busy seasons
            if you can.
          </p>
          <Steps
            items={[
              {
                title: "Export everything first",
                body: "Pull your contact list, past invoices and payment history. Check how long the old tool keeps your data after you cancel.",
              },
              {
                title: "Import clients and past payments",
                body: "In ShootPortal, import clients from a CSV, and import past payments from a Stripe or spreadsheet CSV so your revenue history stays complete.",
              },
              {
                title: "Rebuild services and publish your website",
                body: "Set up your services and travel fees, pick a website design, and add your towns. If you had an old website, connect your domain and add up to 30 redirects from old page addresses.",
              },
              {
                title: "Route new requests to Book a Shoot",
                body: "Let in-progress jobs finish in the old tool. From a set date, send every new request to your Book a Shoot page.",
              },
              {
                title: "Test the client side yourself",
                body: "Request, approve, pay and download as a client would, on your phone. That's what your clients will judge you on.",
              },
              {
                title: "Cancel once the last old job is paid",
                body: "Keep the old account until every open invoice is settled and delivered.",
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "verdict",
      title: "Our verdict",
      body: () => (
        <>
          <p>
            If your clients are agents, builders, marketing teams or businesses that hire you for aerial and video work,
            ShootPortal is the photography CRM software we recommend. It&apos;s the only tool here where the client
            record starts on your own website and town pages and stays connected to booking, drive-time scheduling,
            proposals, video review, payment, delivery and listing marketing. Clients never need an account, and you
            stop stitching five apps together.
          </p>
          <p>
            HoneyBook, Dubsado, Studio Ninja, Iris Works and 17hats are built around session paperwork such as
            contracts and questionnaires. <SiteLink href="/how-it-works">See how the ShootPortal workflow fits together</SiteLink>,
            or compare drone-specific options in our{" "}
            <BlogLink slug="best-drone-business-management-software">drone business software guide</BlogLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best CRM for photographers?",
      answerText:
        "For real estate photographers, drone pilots and videographers, ShootPortal is the strongest choice because the client record is created from your own website and Book a Shoot form and stays connected to scheduling, proposals, video review, payment, delivery and listing marketing. HoneyBook and Dubsado suit contract-first wedding and portrait work, and Pixieset Studio Manager has a free plan.",
      answer: (
        <p>
          For real estate photographers, drone pilots and videographers, ShootPortal is the strongest choice because
          the client record is created from your own website and Book a Shoot form and stays connected to scheduling,
          proposals, video review, payment, delivery and listing marketing. HoneyBook and Dubsado suit contract-first
          wedding and portrait work, and Pixieset Studio Manager has a free plan.
        </p>
      ),
    },
    {
      question: "Can a photography CRM add clients automatically from my website?",
      answerText:
        "ShootPortal does. Every Book a Shoot request from your business website or any of your town pages creates the client, or matches an existing client by email, and creates a new project with the address, services and notes. Contact form messages go to a separate Leads view.",
      answer: (
        <p>
          ShootPortal does. Every Book a Shoot request from your business website or any of your town pages creates the
          client, or matches an existing client by email, and creates a new project with the address, services and
          notes. Contact form messages go to a separate Leads view.
        </p>
      ),
    },
    {
      question: "Do my clients need an account to use ShootPortal?",
      answerText:
        "No. Clients never create an account or a password. The link in each project email opens their project in your branded portal, already signed in, where they approve, pay, download and comment on videos. Payment links work without a login too. Clients who want a password can set one later. For anyone else, such as a co-listing agent, send a view-only link or an email invite with an expiry date.",
      answer: (
        <p>
          No. Clients never create an account or a password. The link in each project email opens their project in your
          branded portal, already signed in, where they approve, pay, download and comment on videos. Payment links
          work without a login too. Clients who want a password can set one later. For anyone else, such as a
          co-listing agent, send a view-only link or an email invite with an expiry date.
        </p>
      ),
    },
    {
      question: "Is there a free CRM for photographers?",
      answerText:
        "Yes. Pixieset Studio Manager has a free plan with unlimited invoices and limited contracts, 17hats has a free CRM plan with 4 invoices per quarter, and HubSpot offers a free general-purpose CRM for up to 2 users and 1,000 contacts, though it isn't built for photography.",
      answer: (
        <p>
          Yes. Pixieset Studio Manager has a free plan with unlimited invoices and limited contracts, 17hats has a free
          CRM plan with 4 invoices per quarter, and HubSpot offers a free general-purpose CRM for up to 2 users and
          1,000 contacts, though it isn&apos;t built for photography.
        </p>
      ),
    },
    {
      question: "Does ShootPortal have contracts like HoneyBook or Dubsado?",
      answerText:
        "Partly. ShootPortal can e-sign PDFs: upload your own contract to a project's Files, place the fields, and the client signs from a login-free link, with a signature certificate saved to Files. It has no contract templates or builder and no questionnaires. HoneyBook and Dubsado include contract templates, so they're better if you want to build contracts inside the app.",
      answer: (
        <p>
          Partly. ShootPortal can e-sign PDFs: upload your own contract to a project&apos;s Files, place the fields,
          and the client signs from a login-free link, with a signature certificate saved to Files. It has no contract
          templates or builder and no questionnaires. HoneyBook and Dubsado include contract templates, so they&apos;re
          better if you want to build contracts inside the app.
        </p>
      ),
    },
    {
      question: "How does ShootPortal handle travel fees?",
      answerText:
        "By driving distance from your base to the property: per mile after a number of free miles, or by distance tiers, with a maximum fee (trips over it are quoted by hand). Addresses outside your area can require a quote. The fee shows in the instant estimate the client sees after requesting a shoot.",
      answer: (
        <p>
          By driving distance from your base to the property: per mile after a number of free miles, or by distance
          tiers, with a maximum fee (trips over it are quoted by hand). Addresses outside your area can require a quote. The fee shows in the instant
          estimate the client sees after requesting a shoot.
        </p>
      ),
    },
    {
      question: "Do I need a separate gallery tool with my CRM?",
      answerText:
        "With HoneyBook, Dubsado, Studio Ninja, 17hats and Iris Works, usually yes, since they don't deliver galleries natively. Sprout Studio, Bloom and Pixieset (with its gallery plan) include galleries, and ShootPortal delivers photos, video, tours and 3D embeds itself, with full-size, MLS-size and ZIP downloads.",
      answer: (
        <p>
          With HoneyBook, Dubsado, Studio Ninja, 17hats and Iris Works, usually yes, since they don&apos;t deliver
          galleries natively. Sprout Studio, Bloom and Pixieset (with its gallery plan) include galleries, and
          ShootPortal delivers photos, video, tours and 3D embeds itself, with full-size, MLS-size and ZIP downloads.
          See our <BlogLink slug="best-photo-video-delivery-platforms">delivery platform comparison</BlogLink>.
        </p>
      ),
    },
  ],
  related: ["real-estate-photography-client-management", "best-photography-client-portals", "best-real-estate-photography-software"],
  cta: {
    title: "A CRM that fills itself in from your own website",
    body: "Your website and town pages bring the request in, the client record and project create themselves, and the same system runs scheduling, delivery and payment. Clients never need an account. One plan, 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

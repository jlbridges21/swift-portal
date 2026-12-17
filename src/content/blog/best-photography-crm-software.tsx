import { FreeResourceCallout } from "@/components/blog/free-resource-callout";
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
import { CrmRecordDiagram } from "@/components/blog/diagrams";
import { BestFitPanel, ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { ProductPreview } from "@/components/blog/product-preview";
import { AppScreen, TwoSidedScreens } from "@/components/blog/app-screen";

export const article: BlogArticle = {
  slug: "best-photography-crm-software",
  title: "Best CRM for Real Estate Photographers and Drone Businesses (2027)",
  seoTitle: "Best CRM for Real Estate Photographers (2027): 10 Compared",
  description:
    "ShootPortal is our pick for real estate, drone and video work; HoneyBook and Dubsado win on contract templates. Compare 10 CRMs by price, delivery and fit.",
  excerpt:
    "The best CRM for real estate photographers remembers every agent, property and payment, and fills itself in when an agent books. We compare 10 CRMs for real estate, drone and video businesses, and say plainly where HoneyBook and Dubsado are the better choice.",
  category: "client-management",
  authorId: "jackson-bridges",
  publishedAt: "2026-10-15",
  updatedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "best CRM for real estate photographers",
  secondaryKeywords: [
    "real estate photography CRM",
    "CRM for drone businesses",
    "drone business CRM",
    "CRM for drone photographers",
    "CRM for video businesses",
    "CRM for videographers",
    "HoneyBook alternative for real estate photographers",
    "Dubsado alternative for real estate photographers",
  ],
  readingMinutes: 12,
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
        <strong>Best CRM for real estate photographers, drone and video businesses:</strong> ShootPortal (our product).
        Each agent&apos;s record holds every property you&apos;ve shot and what they owe, and fills itself in when they
        book.
      </>,
      <>
        <strong>Why it fits location work:</strong> quotes add travel fees by driving distance, scheduling accounts for
        drive time between shoots, and delivery, video review and payment run on the same project.
      </>,
      <>
        <strong>Better for wedding and portrait sessions:</strong> HoneyBook and Dubsado, which include contract
        templates. ShootPortal e-signs PDFs you upload but has no templates or questionnaires.
      </>,
      <>
        <strong>Also compared:</strong> Studio Ninja, Sprout Studio, Pixieset, VSCO Workspace, 17hats, Iris Works and
        Bloom.
      </>,
    ],
  },
  intro: (ctx) => (
    <>
      <p>
        The <strong>best CRM for real estate photographers</strong> is one that remembers every agent, property
        address, job and payment, and fills itself in when an agent books instead of waiting for you to type. For real
        estate photographers, drone operators and video businesses with repeat clients, we recommend ShootPortal (our
        product), because the client record connects to booking, drive-time scheduling, delivery and payment.
      </p>
      <p>
        Wedding and portrait CRMs, where the contract and questionnaire come first, are a different job, and <BlogLink slug="honeybook-pricing">HoneyBook</BlogLink>
        and Dubsado do it better. I run real estate and drone work on the Gulf Coast of Alabama, and a spreadsheet CRM
        always fails the same way: a repeat agent asks for a reshoot and you can&apos;t find what you charged.
      </p>
      <p>
        Below we compare 10 CRMs with prices from each vendor&apos;s official page
        {ctx.trialDays > 0 ? <>, and you can test ShootPortal yourself with a {ctx.trialDays}-day free trial</> : null}.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-real-estate-drone-video-crm-needs",
      title: "What a real estate, drone or video business needs from a CRM",
      tocLabel: "What you need from a CRM",
      body: () => (
        <>
          <p>
            Most photography CRMs are built for session work, where the proposal, contract and questionnaire come
            first. Real estate, drone and video work is repeat: an agent sends job after job, and each needs a quote
            with travel, a time that fits your route, feedback, payment and fast delivery. <BlogLink slug="photography-crm-features">These features matter most</BlogLink>.
          </p>
          <h3>Client records with property history</h3>
          <p>
            Look for a record that shows every project, note, message and payment for the client, plus history by
            property address, because houses come back as relists, price drops and new agents.
          </p>
          <Figure caption="Conceptual diagram: the layers a useful client record should connect for a media business.">
            <CrmRecordDiagram />
          </Figure>
          <h3>Scheduling and quotes that know you drive</h3>
          <p>
            A calendar that only checks whether 2pm is free will book you on opposite sides of the county back to back.
            Look for <BlogLink slug="scheduling-app-drive-time-real-estate-photographers">scheduling that accounts for drive time between shoots</BlogLink> and quotes that calculate travel from the
            driving distance. Our guide to{" "}
            <BlogLink slug="best-real-estate-photography-booking-software">real estate photography booking software</BlogLink>{" "}
            compares the options.
          </p>
          <FreeResourceCallout
            tool="drone-pricing"
            note="Pricing aerial work before you pick a CRM? See what to charge for a drone photo or video job in three steps and download a branded quote."
          />
          <h3>Delivery and video review on the same record</h3>
          <p>
            If the CRM doesn&apos;t deliver, you pay for a gallery tool on top, and video clients end up emailing
            timestamps. See our comparison of{" "}
            <BlogLink slug="best-real-estate-photography-delivery-software">real estate photo delivery software</BlogLink>{" "}
            for that side of the stack.
          </p>
          <h3>Clients who don&apos;t need another password</h3>
          <p>
            Agents won&apos;t create an account to download photos. In ShootPortal, the link in each project email opens
            the client&apos;s project already signed in. Our roundup of{" "}
            <BlogLink slug="best-photography-client-portals">photography client portals</BlogLink> goes deeper.
          </p>
          <h3>Payments, and contracts if you need them</h3>
          <p>
            Deposits and payment links are table stakes; see our{" "}
            <BlogLink slug="best-photography-invoicing-software">invoicing app for photographers</BlogLink> guide.
            <BlogLink slug="photography-contract-template">Signed contracts</BlogLink> matter most for weddings and events; for listing work an approved estimate often serves
            as the agreement.
          </p>
          <h3>What about HubSpot?</h3>
          <p>
            <Ext href="https://www.hubspot.com/products/crm">HubSpot&apos;s free CRM</Ext> covers up to 2 users and
            1,000 contacts (as listed when we checked in October 2026), but it thinks in sales deals, not shoots and
            addresses. It has no galleries and no scheduling around drive time.
          </p>
        </>
      ),
    },
    {
      id: "where-crm-records-come-from",
      title: "Where CRM records should come from: your website and booking form",
      tocLabel: "Where records come from",
      body: () => (
        <>
          <p>
            If clients get into your CRM because you copy them in from a text, it will always be out of date. A better
            setup fills itself in: the agent requests a shoot from <BlogLink slug="best-website-builder-for-real-estate-photographers">your website</BlogLink>, and the request creates the client
            (or matches one by email) and a new project, with an instant estimate including travel.
          </p>
          <ProductCallout title="In ShootPortal, the website and the CRM are the same system">
            <p>
              ShootPortal builds your website and a page for each town you serve, up to 1,000. Every Book a Shoot request
              from those pages lands in the CRM as a client and a project, and the Contact page uses the same request
              form, so nothing arrives as a loose email.
            </p>
          </ProductCallout>
          <Figure caption="Real ShootPortal screens: picking service areas by ZIP code and radius (left), and one of the town pages it publishes, with Book a Shoot on the page (right).">
            <TwoSidedScreens business="service-areas-search" client="phone-site-city" clientLabel="What a client finds on Google" />
          </Figure>
        </>
      ),
    },
    {
      id: "comparison-table",
      title: "Best CRM for real estate photographers: comparison table",
      tocLabel: "Comparison table",
      body: (ctx) => (
        <>
          <p>
            Entry prices are the lowest paid or free tier listed on each official page. &quot;Not stated&quot; means
            we couldn&apos;t confirm it on the vendor&apos;s site.
          </p>
          <ComparisonTable
            caption="CRM comparison for real estate, drone and video businesses"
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
              ["HoneyBook", "Starter $29/mo billed annually", "30 days, no card", "Not stated; lead forms by plan", <Yes key="c" />, "Not stated", <Yes key="d">Native galleries since July 2026</Yes>],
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
      title: "The 10 CRMs, reviewed",
      tocLabel: "The 10 CRMs",
      body: (ctx) => (
        <>
          <p>
            ShootPortal is first because it&apos;s our product and our pick for this audience. <BlogLink slug="honeybook-vs-dubsado">HoneyBook and Dubsado</BlogLink>
            get full reviews; the other seven are summarized from their official pages.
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
              "Client records with property history, lifetime revenue, balance, last payment and notes",
              "Your website and up to 1,000 town pages feed requests straight into the CRM",
              "Travel fees by driving distance; optional Instant Booking that accounts for drive time",
              "Clients never create an account, and pay through your own Stripe (0% taken)",
              "Video review with time-stamped comments on the same project",
            ]}
            cons={[
              "No contract templates (you e-sign your own PDF) and no client questionnaires",
              "Eight fixed pipeline stages (no custom stages) and no marketing email campaigns or SMS",
            ]}
          >
            <p>
              An agent requests a shoot for a house you photographed two years ago. The request matches their record by
              email, and the earlier project at that address shows what you charged. They approve your proposal from
              the email link, pay and download from the same link, and everything rolls up to the same record.
            </p>
          </ToolCard>

          <Figure caption="Real ShootPortal screen: the client list, with project counts, portal status and balances per client (sample client data).">
            <ProductPreview view="clients" />
          </Figure>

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
            bestFor="Wedding, portrait and event photographers who want proposals, contract templates and payments in one flow."
            pros={[
              "Proposals and contracts on every plan",
              "Scheduler, automations and QuickBooks Online from Essentials",
              "Up to 2 team members on Essentials; unlimited on Premium",
            ]}
            cons={[
              "Photo galleries are new (July 2026); no video review",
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
            bestFor="Session photographers who want to design every contract, questionnaire and automated step themselves."
            pros={["Contracts with e-signatures, questionnaires and forms", "Client portal and payment plans", "3 extra users free; extra brands $10/mo"]}
            cons={["Automated workflows, the scheduler and Zapier are on Premier", "Photo galleries and file delivery aren't mentioned on its pages", "A steeper setup curve than most"]}
          />

          <h3>The other seven, in short</h3>
          <p>All seven are built mainly for portrait, wedding and session work.</p>
          <ul>
            <li id="tool-studio-ninja">
              <strong>4. Studio Ninja</strong> (<Ext href="https://www.studioninja.co/pricing/">official pricing</Ext>):
              from $16/mo (Starter, 5 active jobs) to $40/mo; 7-day trial. Workflow automation on every tier;
              galleries through Pic-Time or ShootProof.
            </li>
            <li id="tool-sprout-studio">
              <strong>5. Sprout Studio</strong> (<Ext href="https://getsproutstudio.com/pricing/">official pricing</Ext>):
              Lite $19 to $24/mo up to Unlimited $69 to $89. Commission-free galleries with a store, contracts and
              workflows; Lite caps active shoots and galleries at 10.
            </li>
            <li id="tool-pixieset">
              <strong>6. <BlogLink slug="pixieset-pricing">Pixieset Studio Manager</BlogLink></strong> (
              <Ext href="https://pixieset.com/pricing-studio-manager/">official pricing</Ext>): a free plan (3
              contracts, 1 session type), Plus $12/mo annual, Pro $18/mo annual. Galleries are a separate plan unless
              you buy the Suite.
            </li>
            <li id="tool-vsco-workspace">
              <strong>7. VSCO Workspace (formerly Táve)</strong> (
              <Ext href="https://www.vsco.co/workspace/pricing-plans">official pricing</Ext>): included with VSCO One at
              $499.99/year. Contracts, questionnaires and custom workflows; no standalone plan is listed, and{" "}
              <Ext href="https://petapixel.com/2026/06/23/why-vsco-believes-its-new-500-subscription-is-worth-it-for-pros/">PetaPixel</Ext>{" "}
              reports it is being phased out.
            </li>
            <li id="tool-17hats">
              <strong>8. 17hats</strong> (<Ext href="https://17hats.com/pricing">official pricing</Ext>): $60/mo or a
              <BlogLink slug="free-crm-for-photographers">free CRM plan</BlogLink> with 4 invoices per quarter. Quotes, contracts and questionnaires; scheduling is a paid
              add-on and there are no galleries.
            </li>
            <li id="tool-iris-works">
              <strong>9. Iris Works</strong> (<Ext href="https://www.iris-works.com/pricing">official pricing</Ext>):
              $14.95 to $49.95/mo; 14-day trial. A booking website and e-contracts; galleries through Pic-Time or
              ShootProof.
            </li>
            <li id="tool-bloom">
              <strong>10. Bloom</strong> (<Ext href="https://bloom.io/pricing">official pricing</Ext>): from $7 to
              $14/mo (Starter, with a 1.5% payment fee). Galleries, contracts, scheduling and websites; Starter allows
              3 active projects.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "why-shootportal",
      title: "Why ShootPortal fits real estate, drone and video businesses",
      tocLabel: "Why ShootPortal",
      body: (ctx) => (
        <>
          <BestFitPanel
            heading="Who ShootPortal fits as a CRM"
            fits={[
              {
                who: "Real estate photographers with repeat agents",
                why: "Property history shows every job and the revenue at each address, so a relist starts with context, not a search through old emails.",
              },
              {
                who: "Drone and aerial operators",
                why: "Quotes with driving-distance travel fees, a calendar that shows the drive between jobs, and photos, video, tours and 3D embeds on the same client record.",
              },
              {
                who: "Commercial and video businesses",
                why: "Time-stamped video comments, numbered versions and the payment request sit on the same project, and your messages with the client can be tagged to it.",
              },
            ]}
          />
          <Figure caption="Real ShootPortal screen: video review on the same project as the invoice and delivery. Client comments are pinned to the timestamp, with replies, Resolve buttons and numbered versions.">
            <AppScreen view="video-review" />
          </Figure>
          <p>
            See our <SiteLink href="/video-review-approval-software">video review and approval software</SiteLink>{" "}
            page for how review works.
          </p>
          <h3>Is ShootPortal an AI CRM?</h3>
          <p>
            No. Its automations follow rules, not AI: client emails, payment links on approval, deposits, receipts,
            reminders and moving a paid job to Delivered happen on their own. Our guide to{" "}
            <BlogLink slug="real-estate-photography-automation">real estate photography automation</BlogLink> shows
            how to set them up.
          </p>
          <p>
            See what AI actually does in an <BlogLink slug="ai-crm-for-photographers">AI CRM for photographers</BlogLink>.
          </p>
          <Callout tone="note" title="What ShootPortal's CRM doesn't do">
            <p>
              No contract templates or contract builder, no client questionnaires, no custom pipeline stages, and no
              marketing email campaigns or SMS. <BlogLink slug="docusign-alternatives-for-photographers">You can e-sign your own contract</BlogLink>: upload the PDF to the project, place
              the fields, and the client signs from a login-free link. Everything else, from the first request to the
              last download, runs in one place.
            </p>
          </Callout>
          <h3>Price vs. stacking tools</h3>
          <p>
            Compare the whole stack: a creative CRM plus a website builder, gallery tool and video review seat adds
            up.{" "}
            {ctx.studioMonthly ? (
              <>ShootPortal is {ctx.studioMonthly}/month for all of it, with no per-listing fees.</>
            ) : (
              <>ShootPortal is one flat plan for all of it, with no per-listing fees.</>
            )}{" "}
            For a closer look at client records, see the{" "}
            <SiteLink href="/real-estate-photography-crm">CRM for real estate photographers</SiteLink> page.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Bring your best repeat client over and watch the record fill in"
            body={
              <>
                Import your client list by CSV, then run your next listing through a proposal, payment and delivery.
                The history and balance build on their own.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "how-to-choose",
      title: "How to choose a CRM for your kind of work",
      tocLabel: "How to choose",
      body: () => (
        <>
          <p>
            The deciding question is whether your work is session-based (contracts and questionnaires first) or
            delivery-based (quotes, drive time and delivery first).
          </p>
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
                why: "Travel fees by driving distance, drive time between shoots, and photo, video, tour and 3D delivery on one record.",
              },
              {
                who: "Videographers",
                pick: "ShootPortal",
                why: "Time-stamped client comments and numbered versions on the same project as the invoice, with no separate review seat.",
              },
              {
                who: "Wedding and portrait sessions",
                pick: "HoneyBook or Dubsado",
                why: "Contract templates, proposals and payment plans built for session work, and Dubsado also lists questionnaires. ShootPortal e-signs your own PDF contract but has no templates.",
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "switching-crms",
      title: "How do you switch CRMs without losing clients?",
      tocLabel: "Switching CRMs",
      body: () => (
        <>
          <p>Run both tools briefly instead of cutting over in one day, ideally between busy seasons.</p>
          <Steps
            items={[
              {
                title: "Export everything first",
                body: "Pull your contact list, past invoices and payment history.",
              },
              {
                title: "Import clients and past payments",
                body: "In ShootPortal, import clients from a CSV and past payments from a Stripe or spreadsheet CSV.",
              },
              {
                title: "Rebuild services and publish your website",
                body: "Set up services and travel fees, pick a design and add your towns. Connect your domain and add up to 30 redirects from an old site.",
              },
              {
                title: "Route new requests to Book a Shoot",
                body: "Let in-progress jobs finish in the old tool, and send every new request to Book a Shoot.",
              },
              {
                title: "Test the client side yourself",
                body: "Request, approve, pay and download as a client would, on your phone.",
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
            If your clients are agents, marketing teams or businesses that hire you for aerial and video work,
            ShootPortal is the CRM we recommend: the only tool here where the record starts on your own website and
            stays connected through booking, delivery and payment. For weddings and portraits, HoneyBook or Dubsado
            will serve you better.
          </p>
          <p>
            <SiteLink href="/how-it-works">See how the ShootPortal workflow fits together</SiteLink>, compare
            drone-specific options in our{" "}
            <BlogLink slug="best-drone-business-management-software">drone business software guide</BlogLink>, or, if
            you&apos;re weighing listing-delivery platforms rather than CRMs, read{" "}
            <BlogLink slug="shootportal-vs-aryeo-vs-hdphotohub">Aryeo vs HDPhotoHub</BlogLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best CRM for real estate photographers?",
      answerText:
        "ShootPortal is our pick for real estate photographers, because each agent's record holds every property you've shot, the revenue at each address and any balance owed, and it fills itself in from your website and Book a Shoot form. HoneyBook and Dubsado are better if you need contract templates for wedding or portrait sessions.",
      answer: (
        <p>
          ShootPortal is our pick for real estate photographers, because each agent&apos;s record holds every property
          you&apos;ve shot, the revenue at each address and any balance owed, and it fills itself in from your website
          and Book a Shoot form. HoneyBook and Dubsado are better if you need contract templates for wedding or portrait
          sessions.
        </p>
      ),
    },
    {
      question: "What is the best CRM for a drone business?",
      answerText:
        "For drone and aerial businesses that drive to jobs, ShootPortal is the strongest fit: quotes add travel fees by driving distance (per mile after free miles, or by distance tiers, with a maximum), scheduling accounts for drive time between shoots, and photos, video, tours and 3D embeds are delivered on the same client record.",
      answer: (
        <p>
          For drone and aerial businesses that drive to jobs, ShootPortal is the strongest fit: quotes add travel fees by
          driving distance (per mile after free miles, or by distance tiers, with a maximum), scheduling accounts for
          drive time between shoots, and photos, video, tours and 3D embeds are delivered on the same client record.
        </p>
      ),
    },
    {
      question: "Are HoneyBook and Dubsado good for real estate photographers?",
      answerText:
        "They work, but they're built for session work. Both include contract templates with e-signatures, and Dubsado also lists questionnaires, which suits weddings and portraits. Neither documents native gallery delivery or client history by property address on its official pages, and both matter more for listing work.",
      answer: (
        <p>
          They work, but they&apos;re built for session work. Both include contract templates with e-signatures, and
          Dubsado also lists questionnaires, which suits weddings and portraits. Neither documents native gallery
          delivery or client history by property address on its official pages, and both matter more for listing work.
        </p>
      ),
    },
    {
      question: "Can a CRM add clients automatically from my website?",
      answerText:
        "ShootPortal does. Every Book a Shoot request from your business website or any of your town pages creates the client, or matches an existing client by email, and creates a new project with the address, services and notes. The website's Contact page uses the same request form.",
      answer: (
        <p>
          ShootPortal does. Every Book a Shoot request from your business website or any of your town pages creates the
          client, or matches an existing client by email, and creates a new project with the address, services and
          notes. The website&apos;s Contact page uses the same request form.
        </p>
      ),
    },
    {
      question: "Does ShootPortal have contracts like HoneyBook or Dubsado?",
      answerText:
        "Partly. ShootPortal can e-sign PDFs: upload your own contract to a project's Files, place the fields, and the client signs from a login-free link, with a signature certificate saved to Files. It has no contract templates or questionnaires, so HoneyBook and Dubsado are better if you want to build contracts inside the app.",
      answer: (
        <p>
          Partly. ShootPortal can e-sign PDFs: upload your own contract to a project&apos;s Files, place the fields,
          and the client signs from a login-free link, with a signature certificate saved to Files. It has no contract
          templates or questionnaires, so HoneyBook and Dubsado are better if you want to build contracts inside the
          app.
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

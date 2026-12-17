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
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { PortalAnatomyDiagram } from "@/components/blog/diagrams";
import { BeforeAfter } from "@/components/blog/business-diagrams";
import { ProductPreview } from "@/components/blog/product-preview";
import { ProductCallout, TrialCard, TrialPlan } from "@/components/blog/conversion-parts";
import { AllInOnePlatform, ScreenTrio, TwoSidedScreens } from "@/components/blog/app-screen";

export const article: BlogArticle = {
  slug: "how-to-create-photography-client-portal",
  title: "How to Create a Client Portal for Your Photography Business",
  seoTitle: "Client Portal for Photography Business: 8-Step Setup Guide",
  description:
    "How to create a client portal for your photography business: what to include, branding, no-login access for clients, DIY vs. software, and what clients see.",
  excerpt:
    "What clients expect from a portal, how to plan and brand one, why DIY setups break down, and an 8-step ShootPortal setup that connects your website and booking form to a portal clients open without a password.",
  category: "client-management",
  authorId: "jackson-bridges",
  publishedAt: "2026-10-15",
  updatedAt: "2026-12-16",
  primaryKeyword: "client portal for photography business",
  secondaryKeywords: [
    "how to create a client portal",
    "photography client portal",
    "branded client portal",
    "client portal without login",
    "client portal custom domain",
    "DIY client portal",
    "real estate photography client portal",
    "client portal with online payments",
    "real estate photography website",
    "online booking for photographers",
  ],
  readingMinutes: 13,
  cover: {
    variant: "portal",
    tint: "teal",
    label: "How-To Guide",
    alt: "Illustration of a branded client portal window with project, media, and payment panels",
  },
  quickAnswer: {
    heading: "The short answer",
    points: [
      <>
        <strong>A client portal for your photography business is one branded place</strong> where each client
        approves the proposal, confirms the shoot time, reviews photos and video, pays and downloads.
      </>,
      <>
        <strong>To create one:</strong> plan the six building blocks, brand it with your logo, colors and domain,
        connect payments, then connect it to your website so every booking request opens a project.
      </>,
      <>
        <strong>Don&apos;t make clients create a password.</strong> The best portals open from a link in each email,
        already signed in, on any phone, with nothing to install.
      </>,
      <>
        <strong>The fastest way:</strong> ShootPortal (our product) builds your website, Book a Shoot form and portal
        together, and keeps each client&apos;s page current as the job moves.
      </>,
      <>
        <strong>A DIY portal</strong> from shared folders, a page builder and payment links is cheap, but it has to be
        updated by hand for every client.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        A <strong>client portal for photography business</strong> owners pulls the quote, the shoot date, the files, the
        feedback and the payment into one branded page per client. Without one, the honest answer to &quot;where does
        this project live?&quot; is &quot;in a few places&quot;: a PDF quote in an email, the shoot date in a text, the
        photos in a Dropbox folder, and a payment link sent separately.
      </p>
      <p>
        I deliver real estate and drone work on the Gulf Coast, and most of my clients open everything on a phone in a
        parked car. If something takes a password or a hunt through email, they text me instead. This guide walks
        through how to build a portal that passes that test: what to include, how to brand it, how far a DIY setup can
        take you, and how to set one up in ShootPortal, the platform we build for real estate photographers, drone
        pilots and videographers.
      </p>
      <p>
        We&apos;ll show the real screens your client sees at each step. If you&apos;re still comparing products, our
        roundup of the <BlogLink slug="best-photography-client-portals">best photography client portals</BlogLink>{" "}
        covers the options side by side.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-clients-expect",
      title: "What do clients expect from a photography client portal?",
      tocLabel: "What clients expect",
      body: () => (
        <>
          <p>
            Before you build, compare existing <BlogLink slug="best-photography-client-portals">photography client portals</BlogLink>, including what clients use on their phone.
          </p>
          <p>
            A portal isn&apos;t valuable because it exists. It&apos;s valuable when it answers a client&apos;s questions
            before they ask. Those questions are consistent across niches:
          </p>
          <ul>
            <li>
              <strong>&quot;What am I paying for?&quot;</strong> The estimate or proposal, in a form they can approve.
            </li>
            <li>
              <strong>&quot;When is it happening?&quot;</strong> The confirmed shoot date and anything they need to
              prepare.
            </li>
            <li>
              <strong>&quot;Where is it at?&quot;</strong> A plain-language status: scheduled, shot, editing, ready.
            </li>
            <li>
              <strong>&quot;Where are my files?&quot;</strong> Every deliverable in one place, in the sizes they need.
            </li>
            <li>
              <strong>&quot;How do I ask for a change?&quot;</strong> A clear way to leave feedback on specific items.
            </li>
            <li>
              <strong>&quot;What do I owe?&quot;</strong> The balance, and a way to pay it by card.
            </li>
          </ul>
          <p>
            Clients rarely ask for features. They ask for clarity. A portal that answers these six questions for every
            project is more professional than one with a dozen tabs nobody opens.
          </p>
          <p>
            They also expect it to be effortless. Your client is an agent between showings or a marketing manager
            between meetings. If they have to install an app, create a password or find the right link, the portal has
            failed.
          </p>
        </>
      ),
    },
    {
      id: "plan-the-portal",
      title: "Step 1: Plan what your portal needs to show",
      tocLabel: "Plan the contents",
      body: () => (
        <>
          <p>
            Before you pick a tool, map your client journey from the first Google search to the final download, and
            decide which moments the portal should handle. Most photography businesses end up with some version of these
            six building blocks:
          </p>
          <Figure caption="Conceptual diagram: the six building blocks of a photography client portal.">
            <PortalAnatomyDiagram />
          </Figure>
          <ul>
            <li>
              <strong>Real estate and commercial work</strong> leans on media delivery, payment and fast status, because
              clients work to listing or launch deadlines. Our{" "}
              <BlogLink slug="how-to-deliver-real-estate-photos">guide to delivering real estate photos</BlogLink>{" "}
              covers that side.
            </li>
            <li>
              <strong>Video-heavy work</strong> needs a review step with feedback attached to the right moment in the
              cut, inside the portal rather than in a separate review link.
            </li>
            <li>
              <strong>Custom-quoted work</strong> (aerial surveys, commercial shoots) needs estimates the client can
              approve or push back on before anything is scheduled.
            </li>
          </ul>
          <p>Write your list down. It becomes the checklist you hold every tool against, including a DIY setup.</p>
          <FreeResourceCallout resource="photography-client-questionnaire" />
        </>
      ),
    },
    {
      id: "client-access",
      title: "Step 2: Decide how clients get in (hint: no passwords)",
      tocLabel: "Client access",
      body: () => (
        <>
          <p>
            Access shapes the experience more than any feature. A portal that asks a busy agent to create an account
            will be ignored, and you&apos;ll be back to emailing attachments. Aim for three things:
          </p>
          <ul>
            <li>
              <strong>Signed-in links.</strong> Every email opens the right project in one tap, with no login screen.
            </li>
            <li>
              <strong>History kept together.</strong> A repeat client&apos;s projects should still sit on one record, even
              without a password.
            </li>
            <li>
              <strong>A safe way to share.</strong> Assistants, co-listing agents and marketing contractors need access
              without getting into your client&apos;s project controls.
            </li>
          </ul>
          <ProductCallout title="How client access works in ShootPortal">
            <p>
              Clients never create an account or a password. The link in each project email opens their project in your
              branded portal, already signed in, where they approve, pay, download and comment on videos. Each link opens
              only that client&apos;s project and works for 45 days. Payment links and the request form need no login,
              and clients who want a password can set one later. For anyone else, send a view-only link or an email
              invite, one-time or reusable, with an expiry date.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "branding",
      title: "Step 3: Brand it with your logo, colors and domain",
      tocLabel: "Branding and domain",
      body: () => (
        <>
          <p>
            Branding makes a portal feel like part of your business instead of a third-party site you sent the client to.
            Three layers matter, in order of impact:
          </p>
          <h3>Logo and brand color</h3>
          <p>
            Use the same logo and primary color as your website and invoices. Consistency reads as professional. If your
            logo is a wide wordmark, check it in a narrow header on a phone.
          </p>
          <h3>A subdomain or custom domain</h3>
          <p>
            Most portal tools give you a subdomain on their domain (like <em>yourstudio.portalvendor.com</em>). Many also
            let you connect a custom domain such as <em>portal.yourstudio.com</em>. That usually means adding a DNS
            record at your registrar (often a{" "}
            <Ext href="https://support.google.com/a/answer/112037">CNAME record</Ext>, which points a subdomain at
            another host) and waiting for the tool to verify it: a one-time job that makes every link look
            like yours.
          </p>
          <h3>Email from your own address</h3>
          <p>
            Portal notifications (&quot;your photos are ready&quot;, &quot;your estimate is waiting&quot;) should come
            from your domain. Clients open emails from a name they recognize.
          </p>
          <Callout tone="note" title="Branded vs. white-label">
            <p>
              &quot;White-label&quot; usually means removing every trace of the vendor. &quot;Branded&quot; means your
              logo, colors and domain are front and center, though the vendor may appear in a small footer credit. In
              ShootPortal, your logo, colors, domains and email address carry through the portal, invoices, emails and
              websites, and the &quot;Powered by ShootPortal&quot; credit on websites is optional.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "build-sections",
      title: "Step 4: Set up services, payments, media and status",
      tocLabel: "Build the sections",
      body: () => (
        <>
          <h3>Services and estimates</h3>
          <p>
            <BlogLink slug="photography-packages">Define your packages</BlogLink> once, with clear names, what&apos;s included and a starting price. When a client
            requests work, the estimate should come from that catalog so the portal and your pricing never disagree. If
            you drive to shoots, build the travel fee in: by driving distance, per mile after a number of free miles or
            by distance tiers, with a maximum fee (trips over it are quoted by hand).
          </p>
          <h3>Payments</h3>
          <p>
            Connect a payment processor so clients can pay from the portal. Decide your <BlogLink slug="photography-deposit-and-cancellation-policy">deposit policy</BlogLink>, when the balance
            is due, and whether downloads wait for payment. Writing these rules into the portal means you never
            negotiate them by email.
          </p>
          <ProductCallout title="Payment rules that enforce themselves">
            <p>
              In ShootPortal, a deposit (a percent or a fixed amount) is requested when the client approves the
              proposal. Clients pay by card, wallet or optional ACH straight to your own Stripe account, and ShootPortal
              takes 0%. Downloads can stay <BlogLink slug="get-paid-before-delivering-real-estate-photos">locked until the project is delivered</BlogLink>. When a payment clears the balance,
              the project can move to Delivered on its own, which unlocks downloads, and the receipt goes out
              automatically.
            </p>
          </ProductCallout>
          <h3>Media</h3>
          <p>
            Organize deliverables the way the client will use them: photos in folders, video, tours and 3D models
            embedded alongside, and documents. Offer the sizes they need; for real estate that&apos;s full-size and
            <BlogLink slug="mls-photo-size-requirements">MLS-size</BlogLink> (2048px), plus a ZIP.
          </p>
          <h3>Communication and status</h3>
          <p>
            Pick one channel per project. If the portal has messaging, reply there even when clients text. Use a small
            number of stages with names clients understand: &quot;Shoot complete&quot; and &quot;Ready for review&quot;
            mean something; &quot;Post-processing queue 2&quot; doesn&apos;t.
          </p>
        </>
      ),
    },
    {
      id: "connect-website",
      title: "Step 5: Connect the portal to your website and booking form",
      tocLabel: "Connect your website",
      body: () => (
        <>
          <p>
            This is the step most portal guides skip. If your website lives in one tool and your portal in another, every
            new client starts with a contact form email that you retype into the portal. Connect them and the first
            request opens the project automatically.
          </p>
          <ul>
            <li>
              <strong>A Book a Shoot page</strong> with address lookup and your services, so requests arrive complete.
            </li>
            <li>
              <strong>An instant estimate</strong> after the request, so clients see a price before you reply.
            </li>
            <li>
              <strong>Optional <BlogLink slug="set-up-booking-system-real-estate-photography">self-booking</BlogLink>.</strong> Let clients pick an open time, offer a few times, or set the time
              yourself. Many photographers prefer to keep control of the schedule, and that&apos;s fine.
            </li>
            <li>
              <strong>A page for each town you serve,</strong> so clients searching &quot;real estate photographer in
              [town]&quot; land on a relevant page with a Book a Shoot button.
            </li>
          </ul>
          <Figure caption="Real ShootPortal screens: a service area page your clients find on Google (left), and Instant Booking on a phone, with open times that already account for drive time (right).">
            <TwoSidedScreens business="site-city" client="phone-booking-times" businessLabel="Your town page" clientLabel="Picking a time" />
          </Figure>
          <p>
            In ShootPortal, the website, town pages, booking form and portal are one system. Read more about the{" "}
            <SiteLink href="/real-estate-photography-website">real estate photography website</SiteLink> and{" "}
            <SiteLink href="/photography-booking-software">booking</SiteLink> sides, or how town pages help with{" "}
            <BlogLink slug="local-seo-for-real-estate-photographers">local SEO for real estate photographers</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "diy-vs-dedicated",
      title: "Can you build a client portal yourself?",
      tocLabel: "DIY vs. dedicated",
      body: () => (
        <>
          <p>You can build something portal-like without dedicated software. A common DIY setup combines:</p>
          <ul>
            <li>A shared Google Drive or Dropbox folder per client for files</li>
            <li>A Notion or Google Sites page per client with status, links and notes</li>
            <li>Payment links from <BlogLink slug="stripe-vs-square-vs-paypal-for-photographers">Stripe, Square or PayPal</BlogLink></li>
            <li>A form tool for intake</li>
          </ul>
          <p>
            This can work for a handful of high-touch clients. You control the layout, the tools are familiar, and the
            cost is low if you already pay for them.
          </p>
          <p>
            The catch is maintenance. Every page is a manual copy: change the status, paste the new folder link, add the
            payment link, mark it paid. Nothing updates when the client pays or approves, and if you forget, the portal
            tells the client something wrong, which is worse than no portal at all. For the file-sharing piece alone,
            see <BlogLink slug="google-drive-vs-dropbox-photo-delivery">Google Drive vs Dropbox for photographers</BlogLink>.
          </p>
          <Figure caption="Conceptual comparison: a hand-built DIY portal versus a portal generated by dedicated software.">
            <BeforeAfter
              beforeTitle="DIY portal"
              afterTitle="Dedicated portal software"
              before={[
                "One page per client, built and updated by hand",
                "Status changes only when you remember to edit it",
                "Files, page and payments live in separate tools",
                "Clients juggle several links and logins",
                "Branding limited to what each tool allows",
                "Client history split across apps",
              ]}
              after={[
                "A project page created from each booking request",
                "Status follows the project as work moves forward",
                "Estimate, media, messages and payment on one project",
                "One signed-in link in every email",
                "Your logo, colors and domain throughout",
                "One client record with every project",
              ]}
            />
          </Figure>
          <ComparisonTable
            caption="DIY client portal versus dedicated portal software"
            columns={["", "DIY (folders + page builder + payment links)", "Dedicated portal software"]}
            highlightColumn={2}
            rows={[
              ["Upfront cost", "Low; often tools you already pay for", "Monthly subscription"],
              ["Setup per client", "Build or duplicate a page each time", "Created when the client requests work"],
              ["Keeping it current", "Manual edits", "Updates as the project moves"],
              ["Approvals and feedback", "Email or comments in separate tools", "Built in, attached to the project"],
              ["Best for", "A few high-touch clients", "Steady volume or many repeat clients"],
            ]}
          />
        </>
      ),
    },
    {
      id: "set-up-in-shootportal",
      title: "How to set up a photography client portal in ShootPortal (8 steps)",
      tocLabel: "Setup walkthrough",
      body: (ctx) => (
        <>
          <p>
            A DIY page shows whatever you last typed into it. A dedicated portal is the client&apos;s view of the project
            you already work from: when you send the estimate, book the shoot, upload the finals or record a payment, the
            client&apos;s page reflects it. Here&apos;s the path in ShootPortal. The order works for most tools.
          </p>
          <Steps
            items={[
              {
                title: "Create your account",
                body: (
                  <>
                    Sign up with Google or your email. Your portal address comes from your business name, such as{" "}
                    <em>yourstudio.shootportal.app</em>. No credit card is needed to start the trial.
                  </>
                ),
              },
              {
                title: "Follow the guided setup",
                body: "It walks through your business details, branding, services, payments and website. Any step can be skipped and finished later.",
              },
              {
                title: "Brand it",
                body: "Upload your logo and set your colors. They carry through the portal, every automatic email, invoices and your websites.",
              },
              {
                title: "Add services and travel fees",
                body: "Start from service templates and edit them into your packages. Set travel fees by driving distance, and decide whether far-off addresses need a quote.",
              },
              {
                title: "Connect your Stripe account",
                body: "Client payments go straight to your own Stripe account. Choose a deposit on approval and whether downloads stay locked until the project is delivered.",
              },
              {
                title: "Publish your website and town pages",
                body: (
                  <>
                    Setup builds your business website in one of six designs (Modern, Luxury, Cinematic, Studio,
                    Architectural or Minimal), live right away with Home, Portfolio, Services, Contact and Book a Shoot,
                    plus About, FAQ and Service Areas pages you can switch on. Pick your towns by ZIP code and radius or by name, and a page is published for
                    each. A request from any page creates the client and a project and shows an instant estimate, with no
                    account needed.
                  </>
                ),
              },
              {
                title: "Choose how booking works",
                body: "Set Instant Booking to off, optional or required, or offer up to 3 checked times per job. Connect Google Calendar or Outlook so busy times block booking and shoots land on your calendar.",
              },
              {
                title: "Move to your own domain and test as a client",
                body: "Connect your domain, then submit a test request on your phone and approve, pay and download before your first real client does.",
              },
            ]}
          />
          <Figure caption="Real ShootPortal screen: the client portal, with a finished listing, Download All, the gallery and project status (sample client data).">
            <ProductPreview view="client-portal" />
          </Figure>
          <h3>What the portal does for you once it&apos;s set up</h3>
          <ul>
            <li>
              <strong>On its own:</strong> a client record and project from each request, an instant estimate from your
              catalog, branded emails at each step, reminders after 24 hours, 3 days or 7 days, deposit requests on
              approval, receipts, and moving a paid job to Delivered. Automatic emails set off by your own actions show a
              preview first, so you can send or skip them.
            </li>
            <li>
              <strong>In one place:</strong> the proposal, shoot time, messages, media, video review and payment status
              for each project, and every project on one client record with lifetime revenue and balance.
            </li>
            <li>
              <strong>In your hands:</strong> you send the official proposal, decide how booking works, and touch up any
              photo in the built-in editor before it goes out.
            </li>
          </ul>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Set up your portal and run one real client through it"
            body={
              <>
                Add your logo and a service or two, connect Stripe, publish your website, and send your next client their
                own branded project page. Skip anything you&apos;re not ready for and come back to it.
                {ctx.studioMonthly ? (
                  <>
                    {" "}
                    After the trial, it&apos;s {ctx.studioMonthly}/month
                    {ctx.studioAnnual && ctx.studioAnnual !== ctx.studioMonthly ? <> or {ctx.studioAnnual}/month billed annually</> : null},
                    with every feature.
                  </>
                ) : null}
              </>
            }
            secondaryHref="/pricing"
            secondaryLabel="See pricing"
          />
        </>
      ),
    },
    {
      id: "what-your-client-sees",
      title: "What your client sees in a ShootPortal client portal",
      tocLabel: "What your client sees",
      body: (ctx) => (
        <>
          <p>
            Here&apos;s the part that matters most. Every step opens from a link in a branded email, on a phone or a
            laptop, already signed in. Each screen asks the client for one thing, with one obvious button.
          </p>
          <Figure
            wide
            caption="Real ShootPortal client screens: the official proposal with line items, deposit terms and Approve Proposal (left), a proposed shoot time with Approve Time or Request a Different Time (center), and finished media with Pay Now (right)."
          >
            <ScreenTrio views={["portal-proposal", "portal-shoot-time", "portal-pay"]} />
          </Figure>
          <ol>
            <li>
              <strong>Approve the proposal.</strong> Line items, total and deposit terms on one page. One click approves
              it and requests the deposit, or the client asks for changes and you send a new version.
            </li>
            <li>
              <strong>Confirm the shoot time.</strong> Pick an open time with Instant Booking, choose from the times you
              offered, or approve the one you proposed. The shoot lands on your Google or Outlook calendar.
            </li>
            <li>
              <strong>Follow progress without asking.</strong> The portal shows the same pipeline you work from, in plain
              language.
            </li>
            <li>
              <strong>Review and comment.</strong> Photos come in folders, with favorites. Video plays in the portal, with
              time-stamped comments (optionally pinned to a spot on the frame) and numbered versions as you revise.
            </li>
            <li>
              <strong>Pay and download.</strong> Card, Apple Pay, Google Pay or optional ACH. Then full-size or MLS-size
              files, one at a time or with Download All.
            </li>
          </ol>
          <Figure caption="Real ShootPortal screens: the project's Media tab where you organize the finals (left), and the finished project on your client's phone with Download All (right).">
            <TwoSidedScreens business="project-media" client="phone-portal-finished" />
          </Figure>
          <p>
            For real estate clients there&apos;s one more step. With the Marketing Kit on, the agent sees an offer for a
            <BlogLink slug="how-to-sell-property-websites-to-agents">property website</BlogLink> and a Social Media Kit built from their photos, included free or sold at your price. Clients
            can also install the portal to their Home Screen under your business name, and they get updates by email and
            in the portal. Push notifications go to you and your admins: on iPhone and iPad, Home Screen web apps have{" "}
            <Ext href="https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/">
              supported web push notifications since iOS 16.4
            </Ext>
            . See{" "}
            <SiteLink href="/property-websites">property websites</SiteLink> for examples.
          </p>
          <InlineCta
            trialDays={ctx.trialDays}
            title="See your portal through your client's eyes"
            body="Set up your branding, submit a test request on your own website, and approve, pay and download on your phone. No client account, no password."
          />
        </>
      ),
    },
    {
      id: "multiple-clients",
      title: "How do you manage many clients in one portal?",
      tocLabel: "Many clients",
      body: () => (
        <>
          <p>A portal that works for one client has to keep working for fifty. A few principles keep it manageable:</p>
          <ul>
            <li>
              <strong>One record per client, many projects.</strong> A repeat client&apos;s projects should sit together,
              not scatter across one-off links. In ShootPortal, a repeat request is matched to the existing client by
              email.
            </li>
            <li>
              <strong>Share access without sharing control.</strong> View-only links or email invites with an expiry keep
              assistants and partners out of the approve and pay buttons.
            </li>
            <li>
              <strong>Use the portal&apos;s data on your side.</strong> The same record should tell you lifetime revenue,
              outstanding balance and when the client last opened the portal.
            </li>
            <li>
              <strong>Give <BlogLink slug="manage-multiple-photographers-one-account">staff access by role</BlogLink>.</strong> ShootPortal staff accounts are not limited, with more than two dozen
              permissions and presets, so editors and second shooters see their projects, not your books.
            </li>
          </ul>
          <p>
            When client count really climbs, the portal becomes one part of a broader system. We cover that in{" "}
            <BlogLink slug="real-estate-photography-client-management">real estate photography client management</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "client-journey",
      title: "Example: one client's journey through the portal",
      tocLabel: "Example journey",
      body: () => (
        <>
          <p>
            Here&apos;s how a single job might flow for a commercial client who needs aerial photos and a short video of a
            new building.
          </p>
          <ComparisonTable
            caption="Example client journey through a photography client portal"
            columns={["Moment", "What the client sees", "What the client does"]}
            rows={[
              ["Found you", "Your page for their town on Google", "Clicks Book a Shoot"],
              ["Request", "Book a Shoot form, then an instant estimate", "Submits the request; no account needed"],
              ["Scheduling", "Open times, or the times you offered", "Picks a time, or approves the one you sent"],
              ["Proposal", "Line items, total, deposit terms and expiry date", "Clicks Approve Proposal, or requests changes"],
              ["Deposit", "Amount due on approval", "Pays by card or wallet"],
              ["Shoot and editing", "Plain-language status", "Nothing; no need to ask for updates"],
              ["Review", "Photos in folders and the video draft (V1, V2)", "Approves items and leaves time-stamped video comments"],
              ["Final payment", "Remaining balance", "Pays online; downloads unlock if you use that option"],
              ["Delivery", "All final media", "Downloads files or a ZIP; you can invite their team with a view-only link"],
            ]}
            note="Illustrative journey based on ShootPortal. The exact steps depend on how you configure it."
          />
        </>
      ),
    },
    {
      id: "launch",
      title: "How do you launch a portal to existing clients?",
      tocLabel: "Launching",
      body: () => (
        <>
          <p>
            Don&apos;t migrate everyone at once. Start new jobs in the portal and move repeat clients over the next time
            they book. A short note helps: their projects, files and invoices now live in one place, and they&apos;ll get
            an email with a link whenever something needs them. Make it clear there&apos;s nothing to sign up for.
          </p>
          <p>
            Then watch for friction. If a client emails instead of using the portal, reply with the link to the right
            spot. Most clients adapt within one or two projects.
          </p>
          <h3>A one-week pilot</h3>
          <p>Evaluate a tool on a real job rather than a feature list:</p>
          <TrialPlan />
          <AllInOnePlatform intro="The portal is the client's view of one connected system: your website and town pages bring the request in, and the same subscription runs proposals, scheduling, editing, video review, payment, delivery and listing marketing." />
          <p>
            See the full flow on <SiteLink href="/photography-client-portal">ShootPortal&apos;s client portal</SiteLink>{" "}
            page, or browse the wider options in our{" "}
            <BlogLink slug="best-real-estate-photography-software">real estate photography software guide</BlogLink>.
          </p>
          <KeyTakeaways
            items={[
              <>A good portal answers six client questions: cost, date, status, files, changes and balance.</>,
              <>Skip passwords: signed-in email links get clients in on the first tap.</>,
              <>Logo, color and a custom domain do most of the branding work.</>,
              <>Connect the portal to your website and booking form so every request opens a project.</>,
              <>DIY portals are cheap but must be updated by hand for every client.</>,
              <>Test the whole journey as a client, on your phone, before inviting real ones.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What should a photography client portal include?",
      answerText:
        "At minimum: project status, the estimate or proposal, the shoot date, media delivery, a way to give feedback, messaging and online payment. Prioritize the parts your clients ask about most, and make sure they can get in without a password.",
      answer: (
        <p>
          At minimum: project status, the estimate or proposal, the shoot date, media delivery, a way to give feedback,
          messaging and online payment. Prioritize the parts your clients ask about most, and make sure they can get in
          without a password.
        </p>
      ),
    },
    {
      question: "Do clients need an account to use a ShootPortal client portal?",
      answerText:
        "No. Clients never create an account or a password. The link in each project email opens their project in your branded portal, already signed in, where they approve, pay, download and comment on videos. Payment links work without a login too. Clients who want a password can set one later. For anyone else, such as a co-listing agent, send a view-only link or an email invite with an expiry date.",
      answer: (
        <p>
          No. Clients never create an account or a password. The link in each project email opens their project in your
          branded portal, already signed in, where they approve, pay, download and comment on videos. Payment links work
          without a login too. Clients who want a password can set one later. For anyone else, such as a co-listing
          agent, send a view-only link or an email invite with an expiry date.
        </p>
      ),
    },
    {
      question: "Can I build a client portal for free?",
      answerText:
        "You can approximate one with shared folders, a free page builder and payment links. It costs little, but it has to be updated by hand for every client and the pieces don't share data. Dedicated software keeps the portal current automatically for a monthly fee.",
      answer: (
        <p>
          You can approximate one with shared folders, a free page builder and payment links. It costs little, but it has
          to be updated by hand for every client and the pieces don&apos;t share data. Dedicated software keeps the
          portal current automatically for a monthly fee.
        </p>
      ),
    },
    {
      question: "How do I put my client portal on my own domain?",
      answerText:
        "Most portal tools that support custom domains ask you to add a DNS record at your domain registrar for a subdomain like portal.yourstudio.com. The tool then verifies the record and serves your portal there. ShootPortal supports your own domains and sending email from your own address.",
      answer: (
        <p>
          Most portal tools that support custom domains ask you to add a DNS record at your domain registrar for a
          subdomain like <em>portal.yourstudio.com</em>. The tool then verifies the record and serves your portal there.
          ShootPortal supports your own domains and sending email from your own address.
        </p>
      ),
    },
    {
      question: "Can my client portal connect to my photography business website?",
      answerText:
        "Yes. ShootPortal builds your business website during setup in one of six designs, with Book a Shoot and a page for each town you serve. A request from any page creates the client and project automatically and shows an instant estimate, including travel fees by driving distance.",
      answer: (
        <p>
          Yes. ShootPortal builds your business website during setup in one of six designs, with Book a Shoot and a page
          for each town you serve. A request from any page creates the client and project automatically and shows an
          instant estimate, including travel fees by driving distance.
        </p>
      ),
    },
    {
      question: "Can clients book their own shoot time through the portal?",
      answerText:
        "If you want them to. ShootPortal's Instant Booking can be off, optional or required. When it's on, clients pick an open time that already accounts for your working hours, buffers, existing shoots, calendar busy times and drive time between shoots. Or offer up to 3 times, or propose one time they approve.",
      answer: (
        <p>
          If you want them to. ShootPortal&apos;s Instant Booking can be off, optional or required. When it&apos;s on,
          clients pick an open time that already accounts for your working hours, buffers, existing shoots, calendar busy
          times and drive time between shoots. Or offer up to 3 times, or propose one time they approve.
        </p>
      ),
    },
    {
      question: "Do clients need to download an app to use the portal?",
      answerText:
        "Not with ShootPortal. The portal runs in any phone or desktop browser. Clients who want to can install it to their Home Screen under your business name and icon, but nothing has to be installed. Clients get updates by email and in the portal; push notifications go to you and your admins.",
      answer: (
        <p>
          Not with ShootPortal. The portal runs in any phone or desktop browser. Clients who want to can install it to
          their Home Screen under your business name and icon, but nothing has to be installed. Clients get updates by
          email and in the portal; push notifications go to you and your admins.
        </p>
      ),
    },
  ],
  related: ["best-photography-client-portals", "real-estate-photography-client-management", "how-to-deliver-real-estate-photos"],
  cta: {
    title: "Build a branded client portal your clients will actually use",
    body: "Your website brings the request in, and every client gets one page to approve, confirm the time, comment on the video, pay and download. No account, no password, nothing to install.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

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
  ToolCard,
  Yes,
} from "@/components/blog/article-parts";
import { PortalAnatomyDiagram, VideoReviewDiagram } from "@/components/blog/diagrams";
import { BestFitPanel, ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { ProductPreview } from "@/components/blog/product-preview";
import { AllInOnePlatform, AppScreen, TwoSidedScreens } from "@/components/blog/app-screen";

export const article: BlogArticle = {
  slug: "best-photography-client-portals",
  title: "Best Photography Client Portals for 2027: What Clients Can Do in Each",
  seoTitle: "Best Photography Client Portals for 2027 (10 Compared)",
  description:
    "ShootPortal is the best photography client portal for real estate and video: clients approve, pay and download with no login. See 10 portals in one table.",
  excerpt:
    "Your client portal is the part of your business clients actually touch. We compare what clients can do inside ten portals, how they get in (account, link or nothing), and show real ShootPortal screens from request to download.",
  category: "client-management",
  authorId: "jackson-bridges",
  publishedAt: "2026-10-15",
  updatedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "best photography client portal",
  secondaryKeywords: [
    "client portal for photographers",
    "videographer client portal",
    "branded client portal",
    "client portal without login",
    "real estate photography client portal",
    "video review client portal",
    "photo delivery portal",
    "online booking for photographers",
    "client portal software",
    "photography client portal app",
  ],
  readingMinutes: 14,
  cover: {
    variant: "portal",
    label: "Client Experience",
    alt: "Illustration of a branded client portal window with project status, media, and payment panels",
  },
  disclosure: true,
  quickAnswer: {
    heading: "Quick answer",
    points: [
      <>
        <strong>Best photography client portal for real estate, drone and video work:</strong> ShootPortal (our
        product). Clients approve the proposal, confirm the shoot time, review photos and video, pay and download in
        one branded portal.
      </>,
      <>
        <strong>No account, no password:</strong> the link in each project email opens the client&apos;s project
        already signed in. Payment links need no login, and co-listing agents or assistants get a view-only link or an
        email invite.
      </>,
      <>
        <strong>It starts before the job:</strong> clients request a shoot from your website or a town page, see an
        instant estimate, and can pick an open time if you allow it.
      </>,
      <>
        <strong>For contract-first session work,</strong> HoneyBook and Dubsado portals center on contracts, forms and
        invoices rather than media delivery.
      </>,
      <>
        <strong>Judge every portal from your client&apos;s phone:</strong> count what they can do without emailing
        you. We compare ten portals on exactly that.
      </>,
    ],
  },
  intro: (ctx) => (
    <>
      <p>
        The <strong>best photography client portal</strong> for real estate, drone and video work is ShootPortal (our
        product), because clients request, approve, review video, pay and download in one branded portal without
        creating an account. For contract-first session work, <BlogLink slug="honeybook-pricing">HoneyBook</BlogLink> and Dubsado portals are built around contracts,
        forms and invoices instead.
      </p>
      <p>
        Clients never see your editing workstation, your calendar or the spreadsheet where you track who owes what.
        They see emails, links and whatever page those links open. For a lot of photographers, that page is a cloud
        folder, a payment link from a different company and a reply-all thread with feedback buried in it.
      </p>
      <p>
        When I deliver listings on the Gulf Coast, the agent is usually reading my email between showings, on a phone,
        with no patience for a login screen. That&apos;s the test every portal in this guide has to pass.
      </p>
      <p>
        ShootPortal, our product, was built around that test for real estate photographers, drone pilots and
        videographers. The portal is the client&apos;s side of the whole job: request, proposal, shoot time, photos,
        video review, payment, downloads and the listing&apos;s marketing kit, under your logo and domain. Below we
        compare what clients can do inside ten portals, with pricing from each vendor&apos;s official page
        {ctx.trialDays > 0 ? <>, and you can try ShootPortal&apos;s portal yourself free for {ctx.trialDays} days</> : null}.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-is-a-client-portal",
      title: "What is a photography client portal?",
      tocLabel: "What a client portal is",
      body: () => (
        <>
          <p>
            Need contracts in the same place? See which <BlogLink slug="client-portal-with-contracts-and-invoices">client portal has contracts and invoices</BlogLink>.
          </p>
          <p>
            A client portal is a private, client-facing view of the work you&apos;re doing for them. A gallery link
            shows finished images. A portal spans the whole job: the estimate or proposal, the shoot date, the files,
            the feedback, the conversation and the money.
          </p>
          <Figure caption="Conceptual diagram: the building blocks a photography client portal can show a client.">
            <PortalAnatomyDiagram />
          </Figure>
          <p>
            Which blocks matter depends on what you sell. For a wedding photographer, the contract, questionnaire and
            payment schedule. For a real estate or commercial photographer, status, media and payment. For a
            videographer, the review tools matter more than anything else. If you&apos;re ready to build one rather than
            compare, see{" "}
            <BlogLink slug="how-to-create-photography-client-portal">how to create a client portal for your photography business</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "why-it-matters",
      title: "Why do client portals matter for photographers?",
      tocLabel: "Benefits",
      body: () => (
        <>
          <h3>What you get</h3>
          <ul>
            <li>
              <strong>Fewer status emails.</strong> When the client can see the project is in editing or awaiting
              payment, they stop asking.
            </li>
            <li>
              <strong>Feedback in one place.</strong> Approvals and revision requests attached to the actual file
              replace scattered texts.
            </li>
            <li>
              <strong>Faster payment.</strong> A pay button next to the deliverables removes the gap between &quot;I
              love them&quot; and &quot;paid.&quot;
            </li>
            <li>
              <strong>A record you can point to.</strong> When a client asks what was approved or when files were
              delivered, the answer is already there.
            </li>
          </ul>
          <h3>What your client gets</h3>
          <ul>
            <li>
              <strong>One link for everything.</strong> No hunting through email for the invoice, the download and last
              week&apos;s message.
            </li>
            <li>
              <strong>Clarity on what happens next.</strong> Plain-language status reduces back-and-forth, especially
              with first-time clients.
            </li>
            <li>
              <strong>Control.</strong> They approve, request changes or pay on their own schedule, from their phone.
            </li>
          </ul>
          <p>
            A polished, branded experience also helps your pricing. A client who gets one clean link for the whole job
            is less likely to compare you line by line with the cheapest option.
          </p>
        </>
      ),
    },
    {
      id: "login-or-link",
      title: "Do clients need an account to use a client portal?",
      tocLabel: "How clients get in",
      body: () => (
        <>
          <p>
            Access is the detail most comparisons skip, and it shapes the experience more than any feature. There are
            three common models:
          </p>
          <ul>
            <li>
              <strong>Client account with a password.</strong>{" "}
              <Ext href="https://help.dubsado.com/en/articles/15920587-what-are-client-portals">Dubsado&apos;s</Ext>{" "}
              portal is a login portal (off by default), with one portal per client across projects. Aryeo&apos;s agent
              portal is also a login. Accounts keep history together, but every forgotten password is a support email.
            </li>
            <li>
              <strong>No login by default.</strong>{" "}
              <Ext href="https://help.honeybook.com/en/articles/6428603-what-clients-can-see-and-do-in-the-client-portal">HoneyBook</Ext>{" "}
              says clients don&apos;t need to log in by default, and{" "}
              <Ext href="https://www.withmoxie.com/product-pages/client-portal">Moxie</Ext> invites clients with no
              shared passwords. Low friction for one-off clients.
            </li>
            <li>
              <strong>Signed-in links, with history kept.</strong> ShootPortal combines both. Clients never create an
              account or a password. The link in each project email opens their project in your branded portal,
              already signed in, and each link opens only that client&apos;s project for 45 days. Their projects still
              sit together on one client record, and clients who want a password can set one later and sign in directly.
            </li>
          </ul>
          <Callout tone="note" title="Everyone around the client, too">
            <p>
              Agents have assistants and co-listing agents; businesses have marketing contractors. In ShootPortal, send
              a view-only link or an email invite, one-time or reusable, with an expiry date. Email invitees can comment
              on videos; view-only visitors can watch and download. Payment links work without any login, so you can send
              one straight to a brokerage office.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "client-portal-app",
      title: "Client portal app: what clients use on their phone",
      tocLabel: "Client portal app",
      body: () => (
        <>
          <p>
            A <strong>photography client portal app</strong> is the version of your portal that lives on the
            client&apos;s phone. In ShootPortal it isn&apos;t a separate App Store download. The client taps the link in a
            project email, the project opens in the browser already signed in, and the portal can then be installed to
            the phone&apos;s Home Screen under your business name and icon.
          </p>
          <h3>What the client does from the phone</h3>
          <ul>
            <li>
              <strong>Gets in with no account.</strong> Clients never need to create an account or a password. Each email link
              opens only that client&apos;s project and works for 45 days. Clients who want a password can set one later.
            </li>
            <li>
              <strong>Approves and comments.</strong> They approve the proposal, approve deliverables and leave
              time-stamped comments on video.
            </li>
            <li>
              <strong>Pays.</strong> Card, wallet or optional ACH through Stripe, straight to your account. Payment links
              work without a login.
            </li>
            <li>
              <strong>Downloads.</strong> Full-size, MLS-size (2048px) or a ZIP, unlocked after payment if you turn
              that on.
            </li>
            <li>
              <strong>Messages you.</strong> Their thread with you stays in the portal, not in a text chain.
            </li>
          </ul>
          <Callout tone="note" title="Why an installable portal instead of an app store app">
            <p>
              Your client never searches an app store for your business or downloads someone else&apos;s branded app.
              The icon on their Home Screen is your logo and your name. Updates reach clients by email and inside the
              portal; push notifications are reserved for you and your admins.
            </p>
          </Callout>
          <p>
            When you compare portals, open each one from a client email on your own phone and check three things: how
            many taps it takes to get in, whether payment works without a password, and whether the portal can sit on
            the Home Screen under your name. More on the client side on our{" "}
            <SiteLink href="/photography-client-portal">client portal for photographers</SiteLink> page.
          </p>
        </>
      ),
    },
    {
      id: "portal-starts-at-request",
      title: "Should the portal start at the booking request?",
      tocLabel: "From request to portal",
      body: () => (
        <>
          <p>
            Most portals open once you&apos;ve already sent something: an invoice, a contract, a gallery. The client&apos;s
            first impression happened somewhere else, on a website you built in another tool and a contact form that
            emailed you.
          </p>
          <p>
            A stronger setup connects the front door to the portal. The client <BlogLink slug="local-seo-for-real-estate-photographers">finds you on Google</BlogLink>, requests a shoot on
            your website, sees a price straight away, and every email after that opens the same project. Nothing gets
            retyped, and the client never meets a second brand.
          </p>
          <Figure caption="Real ShootPortal screens: your business website with Book a Shoot (left), and what the client sees on their phone right after requesting: the instant estimate, then Book a time now or Request without scheduling (right).">
            <TwoSidedScreens business="business-website" client="phone-booking-estimate" businessLabel="Your website" clientLabel="Right after the request" />
          </Figure>
          <ProductCallout title="Website, town pages and portal in one system">
            <p>
              ShootPortal builds your business website in one of six designs and publishes a page for each town you
              serve, each with Book a Shoot. A request creates the client and the project, shows an instant estimate
              from your prices (including travel fees by driving distance), and, if you turn on Instant Booking, lets
              the client pick an open time that already accounts for your calendar and drive time between shoots.
              Instant Booking is optional; you can offer times instead.
            </p>
          </ProductCallout>
          <p>
            More on the website side at <SiteLink href="/real-estate-photography-website">real estate photography website</SiteLink>,
            and on booking at <SiteLink href="/photography-booking-software">photography booking software</SiteLink>. For
            a side-by-side of booking tools, see our guide to{" "}
            <BlogLink slug="best-real-estate-photography-booking-software">real estate photography booking software</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "branding",
      title: "Branded vs. white-label client portals: what's the difference?",
      tocLabel: "Branding",
      body: () => (
        <>
          <p>Branding has levels, and vendors use the terms loosely. It helps to separate them:</p>
          <ul>
            <li>
              <strong>Branded:</strong> your logo and colors appear, but the vendor&apos;s name may still show in a
              footer, a domain or a &quot;powered by&quot; badge.
            </li>
            <li>
              <strong>Custom domain:</strong> the portal lives at an address like portal.yourstudio.com rather than the
              vendor&apos;s domain.
            </li>
            <li>
              <strong>White-label:</strong> the vendor&apos;s branding is removed entirely.
            </li>
          </ul>
          <p>
            Among the tools below, SuiteDash lists white label on all plans, Moxie includes white-label and a custom
            domain on Pro, and Assembly offers a custom domain and badge removal from its Professional tier. HoneyBook
            removes &quot;Powered by HoneyBook&quot; from Essentials up.
          </p>
          <p>
            ShootPortal has one plan, so there&apos;s no upgrade to unlock branding. Your logo and colors run through the
            portal, invoices and emails, on your own domains, with email sent under your business name (or from your own domain once you verify
            it). Your business website
            and property websites carry the same branding, and the optional &quot;Powered by ShootPortal&quot; credit is
            a switch you can turn off. The portal also installs to a phone&apos;s Home Screen under your business name
            and icon.
          </p>
          <Figure caption="Real ShootPortal screen: Branding and Colors settings. Upload your logo and pick your colors once, and the portal, emails and websites all match.">
            <AppScreen view="branding" />
          </Figure>
        </>
      ),
    },
    {
      id: "review-and-delivery",
      title: "What should clients be able to do with deliverables?",
      tocLabel: "Deliverables & feedback",
      body: () => (
        <>
          <p>
            For photographers and videographers, the deliverable is the product. A portal that handles contracts well
            but sends clients elsewhere to see the work only covers half the relationship.
          </p>
          <h3>Deliverable access</h3>
          <p>
            Check what the portal can show (photos, video, 360 tours, 3D models, documents), whether clients can
            download single files and ZIPs, and whether you can offer more than one size. Real estate clients usually
            want both full-size and <BlogLink slug="mls-photo-size-requirements">MLS-size photos</BlogLink>. Our{" "}
            <BlogLink slug="best-photo-video-delivery-platforms">photo and video delivery comparison</BlogLink> covers
            the delivery side in depth.
          </p>
          <h3>Feedback attached to the work</h3>
          <p>
            Per-item approval keeps revisions precise. For video, time-stamped comments are the difference between
            &quot;the part near the middle&quot; and &quot;0:23.&quot;
          </p>
          <Figure caption="Conceptual diagram: time-stamped comments on a video version, the kind of feedback a portal should capture.">
            <VideoReviewDiagram />
          </Figure>
          <p>
            Most portals leave this to a separate tool like Frame.io or Dropbox Replay: a second link, a second login,
            a second bill, and feedback that lives nowhere near the invoice. If video is most of your work, compare the{" "}
            <BlogLink slug="best-video-review-approval-software">best video review software</BlogLink> first.
          </p>
          <Figure caption="Real ShootPortal screens: your video review panel with time-stamped comments and Resolve buttons (left), and the same review on your client's phone, where they mark the exact moment (right).">
            <TwoSidedScreens business="video-review" client="phone-video-review" />
          </Figure>
          <h3>Payments next to the work</h3>
          <p>
            When the pay button sits beside the deliverables, payment becomes part of receiving the work. Some tools
            also keep downloads locked until the final payment, so clients can preview but not download. Decide whether
            that fits your relationships before you turn it on. For the policy side, see{" "}
            <BlogLink slug="get-paid-before-delivering-real-estate-photos">getting paid before delivering photos</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "comparison-table",
      title: "Client portal comparison table",
      tocLabel: "Comparison table",
      body: (ctx) => (
        <>
          <p>
            This table focuses on what clients can do. &quot;Not verified&quot; means we couldn&apos;t confirm it on the
            vendor&apos;s official pages.
          </p>
          <ComparisonTable
            caption="Client portals for photographers and videographers"
            columns={[
              "Tool",
              "Entry price with portal",
              "How clients get in",
              "Pay in portal",
              "Media delivery in portal",
              "Approve media / video comments",
              "Your branding",
            ]}
            rows={[
              ["ShootPortal", ctx.studioMonthly ? `${ctx.studioMonthly}/mo, every feature` : "One flat plan, every feature", "No account: signed-in email links; pay links need no login", <Yes key="a" />, <Yes key="b">Photos, video, tours, 3D</Yes>, <Yes key="b2">Per item + time-stamped video</Yes>, <Yes key="wl">Logo, colors, own domains; credit optional</Yes>],
              ["HoneyBook", "Starter $29/mo billed annually", "Not required by default", <Yes key="d" />, <No key="e">Files; Pic-Time for galleries</No>, <No key="e2" />, <No key="f">Badge removed on Essentials+</No>],
              ["Dubsado", "Starter $335/yr", "Login (off by default)", <Yes key="g" />, <No key="h">Not stated</No>, <No key="h2" />, "Not verified"],
              ["Studio Ninja", "$16/mo", "Not verified", <Yes key="i" />, <No key="j" />, <No key="j2">In a separate gallery tool</No>, "Not verified"],
              ["Sprout Studio", "See official pricing", "Not verified", "Not verified", <Yes key="k">Galleries</Yes>, "Not verified", "Not verified"],
              ["Pixieset Studio Manager", "Free", "No persistent portal found", <Yes key="l" />, <No key="m">Separate gallery product</No>, "Not verified", <Yes key="n">Pro removes branding</Yes>],
              ["Moxie", "Pro $20/mo annual", "No Moxie account needed", <Yes key="o" />, <No key="p">File attachments</No>, <No key="p2" />, <Yes key="q">Pro</Yes>],
              ["SuiteDash", "$19/mo", "Login", <Yes key="r" />, <No key="s">File sharing</No>, <No key="s2" />, <Yes key="t">All plans</Yes>],
              ["Assembly", "Free; Starter $29/mo annual", "Sign-in", "Not verified", "Not verified", "Not verified", <Yes key="u">Professional+</Yes>],
              ["Aryeo", "Lite free; Pro from $49/mo", "Agent login", <Yes key="v" />, <Yes key="w">Branded delivery pages</Yes>, "Not stated", "Not verified"],
            ]}
            note={
              <>
                HoneyBook, Dubsado and Aryeo prices were re-checked on their official pages on December 3, 2026; other
                prices and portal capabilities come from official pricing and help pages checked October 15, 2026.
                &quot;File sharing&quot; means general attachments rather than galleries or video review.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "portals-reviewed",
      title: "The 10 best photography client portals, reviewed",
      tocLabel: "Portals reviewed",
      body: (ctx) => (
        <>
          <p>
            We&apos;ve grouped these by design intent. ShootPortal is ours, listed first, and our recommendation for real
            estate photographers, drone pilots and videographers.
          </p>

          <h3>Built around media review and delivery</h3>
          <ToolCard
            id="tool-shootportal"
            name="ShootPortal"
            url="/"
            isShootPortal
            tagline="One branded portal where clients request, approve, review, pay, download and get their listing marketing, with no account"
            pricing={
              ctx.studioMonthly ? (
                <>
                  {ctx.studioMonthly}/month{ctx.studioAnnual && ctx.studioAnnual !== ctx.studioMonthly ? <> or {ctx.studioAnnual}/month billed annually</> : null},
                  one plan with every feature. ShootPortal takes 0% of client payments; Stripe&apos;s standard fees
                  apply.{ctx.trialDays > 0 ? <> {ctx.trialDays}-day free trial, no card.</> : null}
                </>
              ) : (
                <>
                  One flat monthly plan with every feature. See <SiteLink href="/pricing">current pricing</SiteLink>.
                </>
              )
            }
            bestFor="Real estate photographers, drone pilots and videographers who want clients to approve, pay and download in one place, with no password to forget."
            pros={[
              "Clients never create an account: each email link opens their project already signed in",
              "Request from your website or town page, see an instant estimate, and pick an open time if you allow it",
              "Approve the proposal online (deposit on approval) and approve or suggest another shoot time",
              "Photos, video, Matterport and other tours, and 3D model embeds in one place, with favorites",
              "Time-stamped video comments with numbered versions, so no separate review tool",
              "Pay by card, wallet or optional ACH to your own Stripe (0% taken); full-size, MLS-size and ZIP downloads, optionally unlocked after payment",
              "Installs to the client's Home Screen under your business name and icon",
            ]}
            cons={[
              "No contract templates or client questionnaires (clients can e-sign a PDF you send)",
              "Client updates go out as branded emails and in-portal notifications, not text messages or push",
            ]}
          >
            <p>
              ShootPortal&apos;s portal is organized around a project. The client sees where the job stands in
              plain-language stages, approves or requests changes to the proposal (and can download it as a PDF),
              confirms the shoot time, then reviews the deliverables. You can keep downloads locked until the final
              payment while still letting the client preview everything.
            </p>
            <p>
              Because the portal sits on the same project you work from, nothing is copied between tools. When the client
              approves, the project moves forward and a deposit can be requested. When they comment at 0:42 of the
              second cut, that note lives on version two. When they pay, downloads can unlock and the receipt goes out on
              its own.
            </p>
            <p>
              For real estate clients, the portal keeps going after delivery. Turn on the Marketing Kit and the agent
              sees an offer for a property website and Social Media Kit built from their photos, included free or sold
              at your price and paid to your Stripe.
            </p>
          </ToolCard>

          <InlineCta
            trialDays={ctx.trialDays}
            title="Give clients one link instead of five"
            body="Request, proposal, shoot time, photos, video review, payment and downloads in one portal with your logo. No client accounts. Send yourself a test job and open it on your phone."
          />

          <h3>Creative CRMs with client portals</h3>
          <ToolCard
            id="tool-honeybook"
            name="HoneyBook"
            url="https://www.honeybook.com/pricing"
            tagline="Portal for paying, signing and filling out forms, no login required by default"
            pricing={
              <>
                Starter $29, Essentials $49, Premium $109 per month, billed annually. 30-day free trial, no card.{" "}
                <Ext href="https://www.honeybook.com/pricing">Official pricing</Ext>
              </>
            }
            bestFor="Session-based photographers whose portal needs are contracts, forms and invoices."
            pros={["Clients pay invoices and sign contracts", "Clients can view and attach files and message in the activity thread", "Portal on all plans"]}
            cons={["Photo galleries only arrived in July 2026, and no video review", "HoneyBook's help center says clients can't schedule meetings from the portal"]}
          />

          <ToolCard
            id="tool-dubsado"
            name="Dubsado"
            url="https://www.dubsado.com/pricing"
            tagline="One login portal per client across all their projects"
            pricing={
              <>
                Starter $335/year, Premier $525/year. 21-day trial of Premier, no card.{" "}
                <Ext href="https://www.dubsado.com/pricing">Official pricing</Ext>
              </>
            }
            bestFor="Photographers with repeat clients who want every form, invoice and appointment visible in one portal."
            pros={["Clients see invoices, payment history, forms, appointments and project details", "Contracts with e-signatures and questionnaires"]}
            cons={["Portal is off by default and requires a login", "Photo galleries and file delivery aren't mentioned on its pages"]}
          />

          <ToolCard
            id="tool-studio-ninja"
            name="Studio Ninja"
            url="https://www.studioninja.co/pricing/"
            tagline="Branded portal for quotes, contracts and invoices"
            pricing={
              <>
                Starter $16/mo, Pro $27/mo, Master $40/mo. 7-day trial.{" "}
                <Ext href="https://www.studioninja.co/pricing/">Official pricing</Ext>
              </>
            }
            bestFor="Budget-conscious photographers who want clients to accept quotes, sign and pay online."
            pros={["Clients accept quotes, sign contracts and pay invoices", "Pic-Time and ShootProof integrations for galleries"]}
            cons={["Media delivery happens in a separate gallery tool", "Login model not confirmed on official pages"]}
          />

          <ToolCard
            id="tool-sprout-studio"
            name="Sprout Studio"
            url="https://getsproutstudio.com/pricing/"
            tagline="CRM with built-in client galleries"
            pricing={
              <>
                Plans from Lite to Unlimited; see <Ext href="https://getsproutstudio.com/pricing/">official pricing</Ext>.
              </>
            }
            bestFor="Portrait photographers who want galleries and CRM from the same vendor."
            pros={["Client galleries with a store and design proofs", "Contracts, invoices and online scheduling"]}
            cons={["We couldn't verify the specific client portal features on official pages"]}
          />

          <ToolCard
            id="tool-pixieset"
            name="Pixieset Studio Manager"
            url="https://pixieset.com/pricing-studio-manager/"
            tagline="Booking site and payments rather than a persistent portal"
            pricing={
              <>
                Free; Plus $12/mo annual; Pro $18/mo annual.{" "}
                <Ext href="https://pixieset.com/pricing-studio-manager/">Official pricing</Ext>
              </>
            }
            bestFor="Photographers who mostly need clients to book, sign and pay, with galleries on Pixieset's gallery product."
            pros={["Clients book, sign contracts, accept quotes and pay", "Generous free plan"]}
            cons={["We didn't find a dedicated persistent client portal", "Galleries are a separate product"]}
          />

          <h3>General client-portal software</h3>
          <ToolCard
            id="tool-moxie"
            name="Moxie"
            url="https://www.withmoxie.com/pricing"
            tagline="Freelancer business platform with a white-label portal on Pro"
            pricing={
              <>
                Pro $20/mo annual ($25 monthly), Teams $32/mo annual ($40 monthly). Starter has no portal.{" "}
                <Ext href="https://www.withmoxie.com/pricing">Official pricing</Ext>
              </>
            }
            bestFor="Videographers working with agencies on retainers, proposals and requests."
            pros={["Clients view and pay invoices, sign proposals and contracts, book meetings and submit requests", "No Moxie account needed", "White-label and custom domain on Pro"]}
            cons={["Not built for galleries or video review", "File attachments in tasks are limited to 50 MB"]}
          />

          <ToolCard
            id="tool-suitedash"
            name="SuiteDash"
            url="https://suitedash.com/pricing/"
            tagline="White-label portal suite for any service business"
            pricing={
              <>
                START $19/mo, THRIVE $49/mo, PINNACLE $99/mo (lower with annual billing). 14-day trial.{" "}
                <Ext href="https://suitedash.com/pricing/">Official pricing</Ext>
              </>
            }
            bestFor="Studios that want full white-labeling and will configure a general-purpose tool."
            pros={["White label on all plans and unlimited portals", "Projects, file uploads, forms, messages, invoices and tasks"]}
            cons={["General-purpose; no photo galleries or video review", "More setup to make it feel photography-specific"]}
          />

          <ToolCard
            id="tool-assembly"
            name="Assembly (formerly Copilot)"
            url="https://assembly.com/pricing"
            tagline="Client portal platform for service businesses"
            pricing={
              <>
                Free plan; Starter $29/mo annual ($49 monthly).{" "}
                <Ext href="https://assembly.com/pricing">Official pricing</Ext>
              </>
            }
            bestFor="Production companies that want a polished general portal and will connect their own delivery tools."
            pros={["Client sign-in experience on all plans", "Custom domain and badge removal from Professional"]}
            cons={["Specific client actions aren't detailed on the pricing page", "No photography-specific features"]}
          />

          <h3>Real estate media</h3>
          <ToolCard
            id="tool-aryeo"
            name="Aryeo"
            url="https://www.aryeo.com/pricing"
            tagline="Real estate media platform with an agent login portal"
            pricing={
              <>
                Lite free (delivery pages and agent login); Pro $49, $99 or $179 a month, with 100, 250 or 500 listings a
                year by tier. <Ext href="https://www.aryeo.com/pricing">Official pricing</Ext>
              </>
            }
            bestFor="Real estate photographers whose agents place repeat orders and need Zillow Showcase delivery."
            pros={["Branded delivery pages, content dashboard and agent login", "Online order forms with a product catalog", "Delivery for Zillow Showcase listings"]}
            cons={["Pro tiers cap annual listings and team members", "Business website and video review with comments not stated"]}
          >
            <p>
              For listing-focused options, see our <BlogLink slug="best-aryeo-alternatives">Aryeo alternatives guide</BlogLink>{" "}
              and our comparison of <BlogLink slug="shootportal-vs-aryeo-vs-hdphotohub">Aryeo vs HDPhotoHub</BlogLink>.
            </p>
          </ToolCard>
        </>
      ),
    },
    {
      id: "one-job-in-shootportal",
      title: "One job, one link: what a client does in a ShootPortal client portal",
      tocLabel: "A job in ShootPortal",
      body: () => (
        <>
          <p>
            Feature lists blur together, so here&apos;s the client&apos;s side of a single listing or commercial job,
            start to finish. Everything happens at your own address, under your logo and colors, with no password.
          </p>
          <ol>
            <li>
              <strong>Find and request.</strong> The client lands on your website or a town page, fills in Book a Shoot
              with address lookup and your services, and sees a preliminary estimate right away.
            </li>
            <li>
              <strong>Pick or confirm the time.</strong> With Instant Booking on, they choose an open time that already
              accounts for your shoots, calendar busy times and drive time. Otherwise you offer up to three checked
              times, or propose one they approve or answer with another.
            </li>
            <li>
              <strong>Approve the proposal.</strong> One click approves it (a deposit can be collected on approval), or
              they request changes.
            </li>
            <li>
              <strong>Review the work.</strong> Photos in folders alongside video, tours and 3D embeds. They approve
              deliverables and leave time-stamped comments on video.
            </li>
            <li>
              <strong>Pay and download.</strong> Card, Apple Pay, Google Pay or optional ACH straight to your Stripe, then
              full-size, MLS-size or ZIP downloads, unlocked after payment if you&apos;ve turned that on.
            </li>
            <li>
              <strong>Market the listing.</strong> Real estate agents can receive or buy a property website and Social
              Media Kit built from the photos.
            </li>
          </ol>
          <Figure caption="Real ShootPortal screen: the client portal, showing a finished listing with Download All, the gallery and project status (sample client data).">
            <ProductPreview view="client-portal" />
          </Figure>
          <Figure caption="Real ShootPortal screens: the project's payments tab with deposit, balance and what's outstanding (left), and your client's phone, where the media is ready and Pay Now is one tap (right).">
            <TwoSidedScreens business="payments" client="phone-portal-pay" />
          </Figure>
          <p>
            For you, each of those client actions moves the job forward on its own: an approved proposal requests the
            deposit, a payment can unlock downloads and send the receipt, and a paid job moves to Delivered.
          </p>
          <BestFitPanel
            heading="Who this kind of portal suits"
            fits={[
              {
                who: "Real estate photographers",
                why: "Agents approve, pay, grab full-size or MLS sizes and buy a property website from the same page, and assistants get a view-only link.",
              },
              {
                who: "Videographers",
                why: "Time-stamped comments with an optional point on the frame, threaded replies and numbered versions replace a separate review tool.",
              },
              {
                who: "Drone and 3D capture operators",
                why: "Deliver stills and video next to embeds from Matterport, Polycam, Sketchfab, DroneDeploy, Pix4D and others.",
              },
              {
                who: "Studios that want to look established",
                why: "Your logo, colors, domains, business website and emails under your business name on every touchpoint.",
              },
            ]}
          />
          <AllInOnePlatform intro="The portal is the part your clients see. Behind it, one subscription runs your website, town pages, booking, proposals, editing, video review, payments, delivery and listing marketing." />
          <p>
            See both sides on our <SiteLink href="/photography-client-portal">photography client portal</SiteLink> page.
          </p>
        </>
      ),
    },
    {
      id: "choosing-a-portal",
      title: "How do you choose a client portal? Test it as your client would",
      tocLabel: "How to choose",
      body: (ctx) => (
        <>
          <p>
            Every portal looks good from the photographer&apos;s side in a demo. Before you commit, use your personal
            email as a test client and walk through a job on your phone:
          </p>
          <ol>
            <li>Request a shoot the way a new client would. Did you see a price?</li>
            <li>Open the first email. Is it clear who it&apos;s from and what to do?</li>
            <li>Get into the portal. Count the steps, including any password setup.</li>
            <li>Approve one thing and request a change on another. If you deliver video, comment at a specific moment.</li>
            <li>Pay, then download. Note where the money lands and which sizes you get.</li>
            <li>Forward the delivery to an &quot;assistant&quot; and check what they can see.</li>
          </ol>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Run this six-step test on ShootPortal from your own phone"
            body={
              <>
                Create your studio, add your logo and colors in the guided setup, connect your own Stripe account, and
                submit a request on your own website. Then open the email on your phone the way a client would:
                approve, comment, pay and download, with no password.
              </>
            }
            secondaryHref="/#product-demo"
            secondaryLabel="Watch the demo first"
          />
          <PickGrid
            items={[
              {
                who: "Real estate, drone or video clients",
                pick: "ShootPortal",
                why: "Request, proposal, time-stamped video comments, Stripe payments, full-size and MLS downloads, and listing marketing in one branded portal.",
              },
              {
                who: "Clients who won't make a password",
                pick: "ShootPortal",
                why: "Signed-in email links, login-free payment links, and view-only links for assistants.",
              },
              {
                who: "You want the portal to look like your business",
                pick: "ShootPortal",
                why: "Your logo, colors, email sender and domains on the portal, website and property sites, plus a Home Screen app under your name.",
              },
            ]}
          />
          <KeyTakeaways
            items={[
              "Judge a portal by what clients can do without emailing you.",
              "The lowest-friction portal is one with no password that still keeps the client's history together.",
              "Connect the portal to your website and booking form so the first impression and the delivery match.",
              <>
                If your clients mainly need files, see our guide to{" "}
                <BlogLink slug="best-real-estate-photography-delivery-software">real estate photo delivery software</BlogLink>.
              </>,
              <>
                The portal is only as good as the records behind it. See our guide to the{" "}
                <BlogLink slug="best-photography-crm-software">best CRM for real estate photographers</BlogLink>, or the{" "}
                <SiteLink href="/real-estate-photography-crm">CRM for real estate photographers</SiteLink> built into
                ShootPortal.
              </>,
            ]}
          />
        </>
      ),
    },
    {
      id: "closing-thoughts",
      title: "Our pick",
      body: () => (
        <>
          <p>
            Clients remember how working with you felt as much as how the photos looked. A portal that makes requesting,
            approving, paying and downloading easy turns a good shoot into a booking that repeats.
          </p>
          <p>
            For real estate photographers, drone pilots and videographers, ShootPortal is the photography client portal
            we recommend: one link for the client from request to download, no account to create, and one system for you
            from website to payment. <SiteLink href="/#product-demo">Watch the product demo</SiteLink> or{" "}
            <SiteLink href="/how-it-works">see how the workflow fits together</SiteLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is a photography client portal?",
      answerText:
        "It's a private, branded page where a client can see the status of their project, approve proposals or deliverables, give feedback, pay and download their files, instead of piecing those together from emails and separate links.",
      answer: (
        <p>
          It&apos;s a private, branded page where a client can see the status of their project, approve proposals or
          deliverables, give feedback, pay and download their files, instead of piecing those together from emails and
          separate links.
        </p>
      ),
    },
    {
      question: "Do clients need an account to use ShootPortal's client portal?",
      answerText:
        "No. Clients never need to create an account or a password. The link in each project email opens their project in your branded portal, already signed in, where they approve, pay, download and comment on videos. Payment links work without a login too. Clients who want a password can set one later. For anyone else, such as a co-listing agent, send a view-only link or an email invite with an expiry date.",
      answer: (
        <p>
          No. Clients never need to create an account or a password. The link in each project email opens their project in your
          branded portal, already signed in, where they approve, pay, download and comment on videos. Payment links work
          without a login too. Clients who want a password can set one later. For anyone else, such as a co-listing
          agent, send a view-only link or an email invite with an expiry date.
        </p>
      ),
    },
    {
      question: "Is there a photography client portal app clients can use on their phone?",
      answerText:
        "Yes. ShootPortal's client portal opens on any phone from the link in a project email, with no account, and installs to the phone's Home Screen under your business name and icon. Clients get updates by email and in the portal. There is no separate App Store download.",
      answer: (
        <p>
          Yes. ShootPortal&apos;s client portal opens on any phone from the link in a project email, with no account, and
          installs to the phone&apos;s Home Screen under your business name and icon. Clients get updates by email and in
          the portal. There is no separate App Store download.
        </p>
      ),
    },
    {
      question: "Which client portals don't require a login?",
      answerText:
        "HoneyBook says clients don't need to log in by default, and Moxie says clients don't need a Moxie account. Dubsado's portal and Aryeo's agent portal use a login. ShootPortal opens each project from a signed-in email link, so clients never create an account.",
      answer: (
        <p>
          HoneyBook says clients don&apos;t need to log in by default, and Moxie says clients don&apos;t need a Moxie
          account. Dubsado&apos;s portal and Aryeo&apos;s agent portal use a login. ShootPortal opens each project from a
          signed-in email link, so clients never create an account.
        </p>
      ),
    },
    {
      question: "Can clients book a shoot from the client portal?",
      answerText:
        "In ShootPortal, clients request a shoot from the Book a Shoot page on your website or any town page, see an instant estimate, and, if you turn on Instant Booking, pick an open time that accounts for your calendar and drive time between shoots. Instant Booking can be off, optional or required, and you can offer up to 3 times instead.",
      answer: (
        <p>
          In ShootPortal, clients request a shoot from the Book a Shoot page on your website or any town page, see an
          instant estimate, and, if you turn on Instant Booking, pick an open time that accounts for your calendar and
          drive time between shoots. Instant Booking can be off, optional or required, and you can offer up to 3 times
          instead.
        </p>
      ),
    },
    {
      question: "Can clients leave feedback on videos in a client portal?",
      answerText:
        "In some. ShootPortal supports time-stamped video comments with an optional point on the frame, with replies, resolving, numbered versions and approval, on the same project as the payment. Creative CRMs like HoneyBook and Dubsado don't include video review, so videographers using them typically add a separate review tool.",
      answer: (
        <p>
          In some. ShootPortal supports time-stamped video comments with an optional point on the frame, with replies, resolving,
          numbered versions and approval, on the same project as the payment. Creative CRMs like HoneyBook and <BlogLink slug="dubsado-alternatives">Dubsado</BlogLink>
          don&apos;t include video review, so videographers using them typically add a separate review tool.
        </p>
      ),
    },
    {
      question: "Can a client portal help real estate agents market the listing?",
      answerText:
        "ShootPortal's can. With the Marketing Kit on, the agent sees an offer for a property website in one of six designs and a Social Media Kit (5 posts, 3 Stories, a carousel and a print flyer with a QR code) built from their photos. Include them free or sell them, with defaults of $49 and $29, paid to your own Stripe.",
      answer: (
        <p>
          ShootPortal&apos;s can. With the Marketing Kit on, the agent sees an offer for a property website in one of six
          designs and a Social Media Kit (5 posts, 3 Stories, a carousel and a print flyer with a QR code) built from
          their photos. Include them free or sell them, with defaults of $49 and $29, paid to your own Stripe.
        </p>
      ),
    },
    {
      question: "Can I use a client portal and a gallery platform together?",
      answerText:
        "Yes. HoneyBook integrates with Pic-Time, and Studio Ninja integrates with Pic-Time and ShootProof. The trade-off is that clients deal with two links and two brands. A portal that delivers media itself keeps everything in one place.",
      answer: (
        <p>
          Yes. HoneyBook integrates with Pic-Time, and Studio Ninja integrates with Pic-Time and ShootProof. The
          trade-off is that clients deal with two links and two brands. A portal that delivers media itself keeps
          everything in one place.
        </p>
      ),
    },
  ],
  related: ["how-to-create-photography-client-portal", "best-photography-crm-software", "best-photo-video-delivery-platforms"],
  cta: {
    title: "Give your clients one link for the whole job, and no password.",
    body: "They request from your website, approve the proposal, confirm the time, comment on the video, pay and download in a portal with your logo. You get paid faster and answer fewer emails.",
    secondaryHref: "/#product-demo",
    secondaryLabel: "Watch the demo",
  },
};

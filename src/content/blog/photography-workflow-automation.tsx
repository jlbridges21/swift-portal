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
} from "@/components/blog/article-parts";
import { ToolSprawlDiagram, WorkflowDiagram } from "@/components/blog/diagrams";
import { ProductPreview } from "@/components/blog/product-preview";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { AllInOnePlatform, AppScreen, TwoSidedScreens } from "@/components/blog/app-screen";

export const article: BlogArticle = {
  slug: "photography-workflow-automation",
  title: "Photography Workflow Automation: A Stage-by-Stage Template From Inquiry to Delivery",
  seoTitle: "Photography Workflow Automation: A Free Stage Template",
  description:
    "Photography workflow automation made practical: map each stage from inquiry to delivery, see what to automate, and copy a free template for any niche.",
  excerpt:
    "Map every stage of a shoot, from first inquiry to follow-up, decide what triggers each step, and turn it into a reusable workflow template you can run on any job.",
  category: "business-automation",
  authorId: "jackson-bridges",
  publishedAt: "2026-10-15",
  updatedAt: "2026-12-16",
  primaryKeyword: "photography workflow automation",
  secondaryKeywords: [
    "automated photography workflow",
    "photography business workflow",
    "photography client workflow template",
    "drone photography workflow",
    "video review and approval workflow",
    "online booking for photographers",
    "Dropbox Replay alternative",
    "photography website with booking",
    "all-in-one photography business software",
  ],
  readingMinutes: 15,
  cover: {
    variant: "automation",
    tint: "amber",
    label: "Workflow Template",
    alt: "Illustration of connected workflow steps and arrows on a warm amber background",
  },
  disclosure: true,
  quickAnswer: {
    heading: "The short answer",
    points: [
      <>
        <strong>Photography workflow automation means writing your process as stages,</strong> each with a trigger
        (what starts it), an action (what happens) and an owner (you, the client or the system), then letting software
        run the predictable ones.
      </>,
      <>
        <strong>Run it on one platform:</strong> ShootPortal takes a job from your website through estimate,
        scheduling, editing, video review, payment, delivery and listing marketing on one branded project, with the
        hand-offs automated.
      </>,
      <>
        <strong>The biggest wins are in the hand-offs:</strong> inquiry to estimate, approval to deposit, upload to
        review, and payment to download.
      </>,
      <>
        <strong>Niche changes the details, not the shape.</strong> Drone jobs add airspace and weather checks;
        commercial adds usage terms; video adds revision rounds.
      </>,
      <>
        <strong>Follow-up is the most neglected stage.</strong> A personal check-in and a review request after
        delivery bring the next booking; make them a deliberate step.
      </>,
      <>
        <strong>Use the template table below</strong> to write your own workflow before you shop for software.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Photography workflow automation</strong> starts with a workflow you already have. It&apos;s just usually
        stored in your head, a few saved email drafts and a calendar full of notes. That works until you&apos;re booked
        solid, and then it leaks: an estimate nobody followed up, a video revision that slipped a week, a delivered
        gallery that was never paid for. I learned that the hard way running listing and drone jobs on the Gulf Coast.
      </p>
      <p>
        Automating it means writing the workflow down as a sequence of stages, then letting software handle the stages
        that follow a predictable rule. It doesn&apos;t matter whether you shoot
        listings, construction progress, product launches, or brand videos. The shape is the same: someone asks, you
        quote, you schedule, you prepare, you shoot, you edit and revise, you get paid, you deliver, and you follow up.
      </p>
      <p>
        The simplest way to automate it is to stop splitting it across apps. ShootPortal runs every one of those stages
        on a single project under your brand: a website and town pages that bring the job in, a request form with an
        instant estimate, booking that checks your real drive time, a one-click proposal approval, a built-in photo editor, frame-accurate video review that replaces Dropbox Replay
        or Frame.io, online payment, and downloads that can unlock once the balance is paid. Your client gets one link and never
        installs anything.
      </p>
      <p>
        This guide walks through each stage for any niche, shows what to automate in each, and ends with a reusable
        workflow template you can copy. If you run a listing-heavy business specifically, our companion piece
        on <BlogLink slug="real-estate-photography-automation">real estate photography automation</BlogLink> focuses on
        agent orders and listing turnaround.
      </p>
    </>
  ),
  sections: [
    {
      id: "map-your-workflow",
      title: "Start by mapping the workflow you already run",
      tocLabel: "Map your workflow",
      body: () => (
        <>
          <p>
            If you shoot listings, see <BlogLink slug="real-estate-photography-automation">real estate photography automation</BlogLink> for a listing-specific version.
          </p>
          <p>
            Before you change any tools, write down what actually happens on a typical job. Take your last three
            projects and list every message you sent, every app you opened, and every time you had to wait for the
            client. You&apos;re looking for three things at each step:
          </p>
          <ul>
            <li>
              <strong>Trigger:</strong> what event starts this step? A form submission, an approval, a date, an upload,
              a payment.
            </li>
            <li>
              <strong>Action:</strong> what has to happen? Send a message, create a calendar event, request money,
              unlock files.
            </li>
            <li>
              <strong>Owner:</strong> who does it? You, a team member, the client, or the system.
            </li>
          </ul>
          <p>
            Most people discover their workflow is spread across five to eight separate tools, and that the
            &quot;system&quot; connecting them is their memory.
          </p>
          <Figure caption="Conceptual diagram: a single project scattered across email, texts, calendar, spreadsheets, cloud folders, and payment apps.">
            <ToolSprawlDiagram />
          </Figure>
          <p>
            Any step where the trigger is clear and the action is always the same is a candidate for automation. Any
            step where the owner is &quot;me, from memory&quot; is a risk, whether or not you automate it.
          </p>
        </>
      ),
    },
    {
      id: "lead-intake",
      title: "Stages 1 and 2: Getting found, lead intake and inquiries",
      tocLabel: "Getting found and intake",
      body: () => (
        <>
          <h3>Stage 0 that most workflows skip: getting found</h3>
          <p>
            A workflow with no leads coming in has nothing to automate. The marketing chores that repeat (keeping the
            website current, adding new work, having a page for each town you serve) can run largely on their own:
          </p>
          <ul>
            <li>
              A business website built from your services and branding, with Book a Shoot on every page. In ShootPortal
              it comes in six designs and is live right after setup, on your own domain if you like.
            </li>
            <li>
              A page for each town you serve, picked by ZIP code and radius or by name (up to 1,000), each mentioning
              only services you sell, with local work, your testimonials, an FAQ and Book a Shoot.
            </li>
            <li>
              Delivered projects suggested for your portfolio, so new work reaches the website and the matching town page
              once you pick the photos and publish (addresses and client names never shown).
            </li>
            <li>
              A sitemap, structured data and IndexNow search engines notified within about 10 minutes of a change, plus Google Search Console data
              in an SEO &amp; Visibility dashboard once you connect it.
            </li>
          </ul>
          <p>
            That doesn&apos;t promise rankings; it gives search engines clear, local pages and makes each one a way to
            book. Our <SiteLink href="/real-estate-photography-website">business website</SiteLink> page shows the
            designs.
          </p>
          <Figure caption="Real ShootPortal screen: the Business Website editor, with six designs and a live preview.">
            <AppScreen view="website-editor" />
          </Figure>
          <h3>One front door for every inquiry</h3>
          <p>
            Leads arrive from everywhere: your website, Instagram DMs, <BlogLink slug="photographer-referral-program-ideas">referrals</BlogLink>, a phone call from a site manager.
            The first automation is the least glamorous and the most valuable: <strong>one front door</strong>. Every
            inquiry, however it arrives, should end up as a record in one place, ideally through a request form you can
            link to from anywhere.
          </p>
          <h3>Ask the questions your niche needs</h3>
          <p>
            A good request form saves a round of email by collecting what you&apos;d otherwise ask in your first reply:
          </p>
          <ul>
            <li>
              <strong>Drone and aerial:</strong> site address or coordinates, what needs to be captured (roof,
              progress, overview), any known access restrictions, and the deadline.
            </li>
            <li>
              <strong>Commercial and brand:</strong> intended usage (web, print, paid ads), number of deliverables,
              on-site contact, and brand guidelines.
            </li>
            <li>
              <strong>Video:</strong> target length, format (horizontal, vertical, both), music preferences, and how
              many revision rounds they expect.
            </li>
            <li>
              <strong>Real estate:</strong> address, size, occupied or vacant, access method, and package.
            </li>
          </ul>
          <h3>Automate the acknowledgment</h3>
          <p>
            The moment a request lands, the client should get a confirmation that it arrived and what happens next.
            That one automated email removes the anxiety that makes clients send the same inquiry to three other
            photographers while they wait for you.
          </p>
          <ProductCallout title="Your website and request form are the front door">
            <p>
              ShootPortal includes a business website builder with your portfolio, services, and a Book a Shoot button,
              on your own domain. The branded request form collects contact details, company, services from your
              catalog, a preferred date, and notes, with no account needed. Each submission creates the client and the
              project automatically, and the client sees a preliminary estimate the moment they submit.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "estimates",
      title: "Stage 3: Estimates and proposals",
      tocLabel: "Estimates and proposals",
      body: (ctx) => (
        <>
          <p>
            Pricing is where many photographers hesitate to automate, because custom work deserves a custom quote.
            The trick is to automate the <em>skeleton</em> of the estimate and keep the judgment for yourself.
          </p>
          <ul>
            <li>
              <strong>Packages with line items.</strong> Define services once, with descriptions and starting prices,
              so every estimate starts from the same building blocks.
            </li>
            <li>
              <strong>Rule-based fees.</strong> Travel by driving distance (free miles plus a per-mile rate, or distance
              tiers, with a cap), rush fees and standard add-ons can be calculated instead of looked up. Avoid ZIP-code
              zones: roads don&apos;t follow ZIP lines.
            </li>
            <li>
              <strong>Preliminary vs. official estimates.</strong> A system can produce an instant ballpark from the
              request; you review and send the binding version.
            </li>
            <li>
              <strong>Expiry dates and versions.</strong> Quotes that expire encourage decisions, and versions keep a
              record when scope changes.
            </li>
          </ul>
          <p>
            Pair every estimate with an automatic reminder if it hasn&apos;t been approved after a few days. A
            surprising amount of lost work is simply <BlogLink slug="photography-estimate-software">quotes nobody followed up on</BlogLink>. For drone-specific quoting and
            pricing, see our <BlogLink slug="drone-photography-pricing-guide">drone photography pricing guide</BlogLink>.
          </p>
          <Figure caption="Real ShootPortal screens: the official proposal on your side, and the client's portal with line items, deposit terms, and an Approve Proposal button. Approval creates the deposit request automatically.">
            <TwoSidedScreens business="proposals" client="portal-proposal" />
          </Figure>
          <InlineCta
            trialDays={ctx.trialDays}
            title="Turn approvals into deposits without a single follow-up email"
            body="In ShootPortal, the client approves your proposal online, the deposit request is created on the spot, and a reminder can go out if they stall. Try it on your next quote."
          />
          <FreeResourceCallout tool="quote-builder" note="Build a clean quote with optional add-ons and a deposit, and download it as a PDF." />
        </>
      ),
    },
    {
      id: "scheduling-preparation",
      title: "Stages 4 and 5: Scheduling and project preparation",
      tocLabel: "Scheduling and preparation",
      body: () => (
        <>
          <h3>Scheduling</h3>
          <p>
            Scheduling should flow from the request, not start a separate email chain. There are two models, and you
            should be free to use both. Self-booking suits simple, repeatable shoots. Offering times yourself suits work
            that depends on <BlogLink slug="real-estate-photography-bad-weather">weather, light, site access</BlogLink> or travel, and many photographers prefer it simply because they
            like controlling their day.
          </p>
          <p>
            Self-booking only works if the open times are real. In ShootPortal, Instant Booking (off, optional or
            required) computes them from your working hours, the length of the services booked, buffers before and after
            each shoot, existing shoots, Google or Outlook busy times, and the real drive time from your previous shoot
            and to your next one. A picked time is held for 10 minutes so nobody else can grab it. Prefer control? Offer
            up to 3 checked times, or propose one and let the client approve it or suggest another. For a deeper look,
            read our{" "}
            <BlogLink slug="best-real-estate-photography-booking-software">booking software guide</BlogLink> or the{" "}
            <SiteLink href="/photography-booking-software">photography booking software</SiteLink> page.
          </p>
          <p>
            Whichever model you use, the confirmed time should land on the calendar you actually look at, and your
            existing commitments should block the times clients can pick.
          </p>
          <Figure caption="Real ShootPortal client screen: the instant estimate, then only open times that already allow for drive time (demo business).">
            <AppScreen view="booking-times" />
          </Figure>
          <h3>Project preparation</h3>
          <p>
            Preparation is where the job details turn into a plan: a shot list, a creative brief, access notes,
            equipment, and for drone work, airspace and weather checks. Some of this is a checklist you can template:
          </p>
          <ul>
            <li>A standard shot list per package or deliverable type, attached to the project.</li>
            <li>Access notes and on-site contact stored on the project, not in a text thread.</li>
            <li>
              For drone jobs, an airspace check and authorization where required. The FAA&apos;s{" "}
              <Ext href="https://www.faa.gov/uas/getting_started/laanc">LAANC program</Ext> provides near-real-time
              authorization for controlled airspace through approved providers, but you still need to check NOTAMs and
              weather yourself, for example on the National Weather Service&apos;s{" "}
              <Ext href="https://aviationweather.gov/">Aviation Weather Center</Ext>.
            </li>
            <li>A day-before confirmation to the client, with arrival time and anything they need to prepare.</li>
          </ul>
          <Callout tone="note" title="Don't automate the safety call">
            <p>
              Weather and airspace decisions for drone work stay with the pilot. Automation can remind you to check;
              it shouldn&apos;t decide whether you fly.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "session-editing-revisions",
      title: "Stages 6 and 7: The session, editing, and revisions",
      tocLabel: "Session, editing, revisions",
      body: () => (
        <>
          <p>
            The shoot itself is yours. What you can automate is everything that tells the client where the job stands
            afterwards. When the shoot is done, the project should move to the next stage so the client knows editing
            has started, without you writing &quot;we&apos;re all wrapped, files coming soon&quot; each time.
          </p>
          <h3>Keep editing inside the workflow</h3>
          <p>
            Editing usually means exporting from one app, fixing in another, and re-uploading to a third. Every round
            trip is a chance to deliver the wrong version. Doing routine corrections where the job already lives cuts
            that out.
          </p>
          <Figure caption="Real ShootPortal screen: the built-in photo editor with one-click Auto, exposure, highlights, shadows, white balance, curves, and B&amp;W looks. Save to Project updates the gallery, downloads, and shares instantly, and the original is never overwritten.">
            <AppScreen view="photo-editor" />
          </Figure>
          <p>
            ShootPortal&apos;s editor works on JPEGs and opens 38 RAW formats (including CR3, NEF, ARW and DJI DNG)
            by editing the full-size image the camera stores inside the file, keeping the RAW original. It merges 2 to 9
            bracketed exposures into HDR with auto-align and deghosting, shows before and after, and copies adjustments
            across a batch of up to 200 photos. Clients only ever see the saved result.
          </p>
          <h3>Make revisions structured</h3>
          <p>
            Revisions are where projects stall, especially video. Feedback that arrives as a long email (&quot;at about
            the one-minute mark, maybe a different shot?&quot;) turns into back-and-forth. Structured review fixes that:
          </p>
          <ul>
            <li>Clients approve or reject each deliverable, with written feedback attached to the specific item.</li>
            <li>
              Video comments are pinned to a timestamp, and new versions are numbered so nobody reviews the wrong cut.
            </li>
            <li>Your revision allowance is stated in the estimate, so extra rounds are a scope conversation, not a surprise.</li>
          </ul>
          <Figure caption="Real ShootPortal screens: video review on your side, with time-stamped comments, replies, and Resolve buttons on version 2, and the same film on the client's phone. No Dropbox Replay or Frame.io seat needed.">
            <TwoSidedScreens business="video-review" client="phone-video-review" />
          </Figure>
          <p>
            In ShootPortal, video review lives on the same project as the proposal, the invoice, and the delivery.
            Clients pin comments to a timestamp and, if they like, to a point on the frame. You reply in threads, mark
            notes resolved (or reopen them), and upload V2 when it&apos;s ready. Clients approve or request changes on
            each deliverable, and comment notifications are batched so nobody&apos;s inbox floods. It&apos;s included in
            the subscription, with no per-user add-on. For a wider look at the category, see our{" "}
            <BlogLink slug="best-video-review-approval-software">video review and approval software comparison</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "payment-communication",
      title: "Stages 8 and 9: Payment collection and client communication",
      tocLabel: "Payments and communication",
      body: () => (
        <>
          <h3>Payment collection</h3>
          <p>
            Payment has two natural triggers: estimate approval (for a deposit) and final media being ready (for the
            balance). Tie your payment requests to those events and they&apos;ll go out without you remembering. Add an
            automatic receipt and a polite reminder for unpaid balances, and most chasing disappears. Whether to hold
            downloads until payment is a policy choice; we cover the options and the wording in{" "}
            <BlogLink slug="get-paid-before-delivering-real-estate-photos">how to get paid before delivering</BlogLink>.
          </p>
          <h3>Client communication</h3>
          <p>
            Automated communication should be about status, not chatter. A sensible set of automatic messages covers:
            request received, estimate ready, shoot booked or confirmed, media ready for review, payment
            requested, payment received, and delivered. Everything else should be a real conversation, ideally kept on
            the project so you and the client can scroll back through decisions.
          </p>
          <Figure caption="Real ShootPortal screen: the message thread between a business and its client in ShootPortal (sample client data).">
            <ProductPreview view="messages" />
          </Figure>
        </>
      ),
    },
    {
      id: "delivery-follow-up",
      title: "Stages 10 and 11: Media delivery and follow-up",
      tocLabel: "Delivery and follow-up",
      body: () => (
        <>
          <h3>Media delivery</h3>
          <p>
            <BlogLink slug="how-to-deliver-real-estate-photos">Delivery should happen</BlogLink> in the same place the client reviewed and paid, so they don&apos;t have to hunt for a
            separate link. Think through the formats each niche needs: MLS-sized and full-resolution photos for real
            estate, large video masters for commercial clients, embedded 3D models or maps for survey and inspection
            work. Clients should be able to download single files or everything at once without creating an account, and
            share with colleagues through a view-only link.
          </p>
          <h3>Listing marketing (for real estate work)</h3>
          <p>
            For listings, delivery is not the end of the agent&apos;s job: they still need to market the property. In
            ShootPortal, a property website (six designs) and a Social Media Kit (5 posts, 3 Stories, a carousel of up to
            10 slides and a print flyer with a QR code) are built from the photos you just delivered. Include them free or
            sell them to the agent as add-ons (defaults $49 and $29, your price), paid to your own Stripe. See{" "}
            <SiteLink href="/property-websites">property websites</SiteLink>.
          </p>
          <h3>Follow-up</h3>
          <p>
            Follow-up is the stage most workflows forget, and it&apos;s where repeat business comes from. After
            delivery, a short check-in a few days later (&quot;Did everything work for the launch?&quot;) catches
            problems early and opens the door to the next job. <BlogLink slug="how-to-get-reviews-from-real-estate-agents">Ask happy clients for a review</BlogLink> on whatever platform
            matters in your market, and for seasonal clients like builders or resorts, set a reminder to reach out before
            their next busy period.
          </p>
          <p>
            Follow-up lands better when it&apos;s personal, so treat it as a deliberate stage: a recurring calendar
            reminder and a saved email draft are enough. In ShootPortal, <BlogLink slug="real-estate-photography-client-management">the client&apos;s record</BlogLink> shows every past
            project, their lifetime revenue, and their last payment, so you know who to call first.
          </p>
        </>
      ),
    },
    {
      id: "workflow-template",
      title: "A reusable photography workflow template",
      tocLabel: "Workflow template",
      body: () => (
        <>
          <p>
            Here&apos;s the whole workflow as a single table. Copy it into a document, adjust the triggers to your
            business, and fill in the &quot;Tool&quot; column with what you use today. Any row where the tool column
            contains three different apps is a good place to start consolidating.
          </p>
          <ComparisonTable
            caption="Reusable photography workflow template: stage, trigger, action, tool, and owner"
            columns={["Stage", "Trigger", "Action", "Tool", "Who"]}
            rows={[
              ["0. Getting found", "New work delivered; new town added", "Publish to portfolio and town pages; notify search engines", "Website + SEO tools", "System + you"],
              ["1. Lead intake", "Form submitted, or inquiry arrives elsewhere", "Create client and project record; send acknowledgment", "Request form / CRM", "System"],
              ["2. Inquiry reply", "New request", "Answer questions; confirm scope", "Email or project messages", "You"],
              ["3. Estimate", "Scope confirmed", "Build from packages; apply travel fee; set expiry", "Estimate tool", "System + you"],
              ["3a. Estimate reminder", "No approval after a few days", "Send polite reminder", "Email template", "System"],
              ["4. Deposit", "Estimate approved", "Request deposit (percent or fixed)", "Payments", "System"],
              ["5. Scheduling", "Request submitted or estimate approved", "Client books an open time checked for drive time, or you offer times; push to calendar", "Booking + calendar", "Client or you"],
              ["6. Preparation", "Shoot confirmed", "Attach shot list or brief; check access, weather, airspace", "Project checklist", "You"],
              ["7. Session", "Shoot day", "Shoot; mark complete", "Project status", "You"],
              ["8. Review", "Media uploaded", "Notify client; collect per-item feedback and video comments", "Client portal / review tool", "Client"],
              ["9. Revisions", "Changes requested", "Edit; upload new version", "Review tool", "You"],
              ["10. Payment", "Media approved or ready", "Request balance; send receipt when paid", "Payments", "System"],
              ["11. Delivery", "Balance paid", "Unlock downloads; mark delivered", "Delivery / portal", "System"],
              ["11a. Listing marketing", "Listing media delivered", "Offer property website and social posts; include or sell", "Marketing kit", "System + you"],
              ["12. Follow-up", "A few days after delivery", "Check in; ask for a review; note next booking window", "Calendar reminder + email", "You"],
            ]}
            note="Template, not a prescription. Swap triggers to match your payment policy (for example, pay in full upfront) and your niche."
          />
          <Figure caption="Conceptual diagram: the core request-to-delivery loop the template above expands on.">
            <WorkflowDiagram highlight={["estimate", "pay", "deliver"]} />
          </Figure>
          <p>
            The highlighted steps in the diagram are the three hand-offs where automation usually pays back fastest:
            turning a request into a price, turning approval or finished media into payment, and turning payment into
            delivered files.
          </p>
          <FreeResourceCallout resource="photography-project-workflow-checklist" />
        </>
      ),
    },
    {
      id: "choosing-software",
      title: "Choosing photography workflow automation software, and putting it together",
      tocLabel: "Choosing software",
      body: (ctx) => (
        <>
          <p>
            Once your template is written, compare tools against it row by row. You have two broad options. You can keep
            specialist tools for each stage and connect them with an automation service, or you can move most rows into
            one integrated platform. Specialist stacks are flexible, but every connection is a place to fail, and every
            stage is another subscription. An integrated platform is simpler to run and cheaper to own, and it gives
            your client one place to approve, pay, comment, and download.
          </p>
          <p>
            Which category fits depends on your niche. Drone operators should read our{" "}
            <BlogLink slug="best-drone-business-management-software">drone business management software guide</BlogLink>,
            which separates flight-ops tools from client and delivery tools. Listing-focused businesses should start with
            the <BlogLink slug="best-real-estate-photography-software">real estate photography software comparison</BlogLink>.
            If you&apos;re weighing general CRMs too, our guide to the{" "}
            <BlogLink slug="best-photography-crm-software">best CRM for real estate photographers</BlogLink> lays them out.
          </p>
          <h3>Running the template in ShootPortal, stage by stage</h3>
          <p>
            ShootPortal is our product, so weigh this accordingly. It exists because the camera work is only half of a
            media business; the other half is the inquiry, the estimate, the schedule, the revision notes, the payment,
            and the hand-off, and that half usually lives in five apps. ShootPortal keeps it on one project record and
            one branded client portal, whether the job is a listing, a roof inspection, a construction progress flight,
            or a brand video.
          </p>
          <p>
            &quot;Covers a stage&quot; can mean very different things, so here is the template again with each row
            split three ways: what the software does <em>by itself</em>, what it simply keeps <em>in one place</em>,
            and what is still <em>your job</em>.
          </p>
          <ComparisonTable
            caption="The workflow template in ShootPortal: automated, centralized, or still manual at each stage"
            columns={["Stage", "Automated", "Centralized on the project", "Still manual"]}
            rows={[
              ["0. Getting found", "Website live after setup; a page per town; sitemap and search engine notifications", "SEO & Visibility dashboard with pages, index status and Search Console data", "Picking towns; choosing portfolio photos"],
              ["1. Lead intake", "Client and project created from Book a Shoot; acknowledgment email", "Contact details, address, chosen services, preferred date, notes", "Moving DMs and phone inquiries to the form link"],
              ["2. Inquiry reply", "Nothing", "Two-way messages with the client, tagged to the project", "Answering questions; confirming scope"],
              ["3. Estimate", "Preliminary estimate from your service catalog, with a driving-distance travel fee", "Official estimate with versions, a valid-until date, and PDF", "Reviewing and sending the official estimate"],
              ["3a. Estimate reminder", "One follow-up reminder for an unapproved proposal", "Nothing extra", "Deciding when to call instead"],
              ["4. Deposit", "Deposit request on approval (percentage or fixed), if configured", "Payment status on the project", "Choosing your deposit policy"],
              ["5. Scheduling", "Instant Booking (if on) checks hours, service lengths, buffers, existing shoots, Google or Outlook busy times and drive time, with 10-minute holds; shoots written to your calendar; shoot reminders", "Calendar with drive time between shoots and your Google events", "Choosing off, optional or required; offering times; overriding a conflict (with a logged reason)"],
              ["6. Preparation", "Nothing", "Address and request notes on the project", "Shot list, gear, weather, airspace, LAANC"],
              ["7. Session", "Nothing", "Nothing", "Shooting; updating the project when you're done"],
              ["8. Review", "A review reminder email; batched notifications for video comments", "Per-item approve or reject with feedback; time-stamped video comments; numbered versions", "Uploading media; your own final check"],
              ["8a. Editing", "Nothing", "Built-in photo editor (RAW files via their embedded full-size JPEG) and HDR merge; Save to Project updates the gallery; originals kept", "Your creative edits"],
              ["9. Revisions", "Live comment updates; batched notifications", "Revision requests and comment threads, resolved or reopened; V1, V2 versions", "Editing and uploading the new version"],
              ["10. Payment", "Email receipts; a payment reminder email; project moves when paid, if enabled", "Card, Apple Pay, Google Pay, or ACH (if your Stripe account has it) payments straight to your own Stripe account; balances on the client record", "Requesting the balance from the project; marking offline payments paid"],
              ["11. Delivery", "Move to Delivered when the balance is paid, which unlocks downloads, if enabled", "Full-size, MLS-size (2048px) and ZIP downloads, video, Matterport, Kuula and CloudPano tours, 3D embeds, share links", "Choosing which media the client sees"],
              ["11a. Listing marketing", "Property website and Social Media Kit built from the delivered photos", "Agent branding saved; offer included or paid", "Turning selling on; choosing prices"],
              ["12. Follow-up", "Nothing", "Client history and revenue on the record", "Check-ins, review requests and re-booking"],
            ]}
            note="Based on ShootPortal's features as of December 16, 2026. “If enabled” and “if configured” items are settings you choose. Some pipeline stage changes also happen automatically as clients approve, pay, or respond."
          />
          <p>
            Read the table column by column and the pattern is clear. The automated column handles the predictable
            hand-offs: acknowledging, pricing the skeleton, nudging, receipting, and unlocking. The centralized column is
            the bigger day-to-day win: the estimate, the shoot time, the messages, the files, and the payment status
            all sit on the same project, so &quot;where are we on this job?&quot; is answered by opening one page, by you
            or by the client in their portal. The manual column is the creative and judgment work no tool should take
            from you, and the personal follow-up that wins the next job.
          </p>
          <AllInOnePlatform intro="Every row of the template above, on one subscription: website, booking, proposals, scheduling, photo editing, video review, payments, delivery, listing marketing, and the automation that ties them together." />
          <p>
            If you shoot real estate, our{" "}
            <SiteLink href="/real-estate-photography-workflow-software">real estate photography workflow software</SiteLink> page
            maps these columns onto a listing, trigger by trigger.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Run your next job through every stage on one project"
            body={
              <>
                Load your services during the guided setup, connect your own Stripe account, and send the request link to
                your next client. You&apos;ll see request, estimate, scheduling, editing, video review, payment, and
                delivery happen on a single project, and find out quickly how many apps you can cancel.
              </>
            }
            secondaryHref="/#product-demo"
            secondaryLabel="Take the product tour"
          />
          <p>
            Whatever you choose, build it in the order of the template, test each stage on a real job, and see the full
            flow on our <SiteLink href="/how-it-works">How it works page</SiteLink> if you want a reference model.
          </p>
          <KeyTakeaways
            items={[
              "Map each stage as trigger, action, and owner before you change tools.",
              "Automate the hand-offs: request to estimate, approval to deposit, upload to review, payment to delivery.",
              "Niche affects the questions and checks, not the overall shape of the workflow.",
              "Keep safety decisions, creative judgment, and difficult conversations human.",
              "Make follow-up a real stage, even if it's a manual reminder.",
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is photography workflow automation?",
      answerText:
        "It's writing your process as stages, each with a trigger, an action, and an owner, then letting software handle the predictable stages such as acknowledgments, estimate reminders, payment requests, receipts, and download access.",
      answer: (
        <p>
          It&apos;s writing your process as stages, each with a trigger, an action, and an owner, then letting software
          handle the predictable ones: acknowledgments, estimate reminders, payment requests, receipts, and download
          access.
        </p>
      ),
    },
    {
      question: "Which stage of the photography workflow should I automate first?",
      answerText:
        "Start with intake: route every inquiry through one request form with an automatic acknowledgment. Then automate payment requests and receipts, because those two changes usually remove the most manual follow-up.",
      answer: (
        <p>
          Start with intake: route every inquiry through one request form with an automatic acknowledgment. Then
          automate payment requests and receipts, because those usually remove the most manual follow-up.
        </p>
      ),
    },
    {
      question: "Is workflow automation different for drone photography?",
      answerText:
        "The overall stages are the same, but drone jobs add preparation steps such as airspace checks, LAANC authorization where required, NOTAMs, and weather. Automation can remind you to do those checks, but the go or no-go decision stays with the pilot.",
      answer: (
        <p>
          The stages are the same, but drone jobs add preparation steps: airspace checks, LAANC authorization where
          required, NOTAMs, and weather. Automation can remind you to check; the go or no-go decision stays with the
          pilot.
        </p>
      ),
    },
    {
      question: "Should I let clients book their own shoot times?",
      answerText:
        "Only if the open times are real, and only if you want to. In ShootPortal, Instant Booking can be off, optional or required. When it's on, clients only see times that fit your working hours, service lengths, buffers, existing shoots, Google or Outlook busy times and the real drive time between shoots, and a picked time is held for 10 minutes. When it's off, you offer up to 3 checked times or propose one time the client approves or counters.",
      answer: (
        <p>
          Only if the open times are real, and only if you want to. In ShootPortal, Instant Booking can be off, optional
          or required. When it&apos;s on, clients only see times that fit your working hours, service lengths, buffers,
          existing shoots, Google or Outlook busy times and the real drive time between shoots, and a picked time is held
          for 10 minutes. When it&apos;s off, you offer up to 3 checked times or propose one time the client approves or
          counters.
        </p>
      ),
    },
    {
      question: "How should I handle review requests after delivery?",
      answerText:
        "Treat follow-up as a deliberate, personal stage: a check-in a few days after delivery and a saved review-request email, triggered by a recurring calendar reminder. In ShootPortal, each client record shows past projects, lifetime revenue, and last payment, so you can see who to follow up with first.",
      answer: (
        <p>
          Treat follow-up as a deliberate, personal stage: a check-in a few days after delivery and a saved
          review-request email, triggered by a recurring calendar reminder. In ShootPortal, each client record shows past
          projects, lifetime revenue, and last payment, so you can see who to follow up with first.
        </p>
      ),
    },
    {
      question: "Do I need one platform or several tools?",
      answerText:
        "For most photographers, drone pilots, and videographers, one platform is simpler and cheaper. Specialist tools connected with an automation service are flexible but fragile. ShootPortal covers website, booking, estimates, scheduling, editing, video review, payments, delivery, and listing marketing on one subscription. Compare it against your written workflow template, row by row.",
      answer: (
        <p>
          For most photographers, drone pilots, and videographers, one platform is simpler and cheaper. Specialist
          tools connected with an automation service are flexible but fragile. ShootPortal covers website, booking,
          estimates, scheduling, editing, video review, payments, delivery, and listing marketing on one subscription.
          Compare it against your written workflow template, row by row.
        </p>
      ),
    },
    {
      question: "What's a good Dropbox Replay or Frame.io alternative for client video feedback?",
      answerText:
        "If your goal is client feedback rather than editor plugins, ShootPortal's video review handles it on the same project as the invoice and delivery: comments pinned to a timestamp and, optionally, a point on the frame, threaded replies, resolve and reopen, numbered versions, and approve or request changes on each deliverable. It's included in the plan with no per-user add-on.",
      answer: (
        <p>
          If your goal is client feedback rather than editor plugins, ShootPortal&apos;s video review handles it on the
          same project as the invoice and delivery: comments pinned to a timestamp and, optionally, a point on the frame,
          threaded replies, resolve and reopen, numbered versions, and approve or request changes on each deliverable.
          It&apos;s included in the plan
          with no per-user add-on.
        </p>
      ),
    },
  ],
  related: ["best-drone-business-management-software", "real-estate-photography-automation", "best-video-review-approval-software"],
  cta: {
    title: "Turn your workflow template into one system that runs itself",
    body: "Website, request, estimate, scheduling, photo editing, video review, payment, delivery, and listing marketing on one branded project, with acknowledgments, reminders, receipts, and download unlocks handled for you. Your clients only need a link.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

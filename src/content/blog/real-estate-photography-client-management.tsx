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
import { CrmRecordDiagram } from "@/components/blog/diagrams";
import { DocumentCard, ProjectBoardDiagram } from "@/components/blog/business-diagrams";
import { ProductPreview } from "@/components/blog/product-preview";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { AllInOnePlatform, AppScreen, ScreenTrio, TwoSidedScreens } from "@/components/blog/app-screen";

export const article: BlogArticle = {
  slug: "real-estate-photography-client-management",
  title: "Real Estate Photography Client Management: How to Keep Every Agent Organized",
  seoTitle: "Real Estate Photography Client Management: A Simple System",
  description:
    "Real estate photography client management made simple: agent profiles, property history, a pipeline with exit rules, drive-time scheduling and a daily review.",
  excerpt:
    "A practical system for juggling dozens of agents and listings: how new agents get into your records automatically, what to record about each one, how to track every property, a pipeline with clear exit rules, a daily review, and the listing marketing that brings agents back.",
  category: "client-management",
  authorId: "jackson-bridges",
  publishedAt: "2026-10-15",
  updatedAt: "2026-12-16",
  primaryKeyword: "real estate photography client management",
  secondaryKeywords: [
    "manage real estate photography clients",
    "real estate photography CRM",
    "managing realtor clients",
    "real estate photography workflow",
    "photography project tracking",
    "online booking for photographers",
    "real estate photography website",
    "travel fee calculator by mileage",
    "property website for listings",
  ],
  readingMinutes: 14,
  cover: {
    variant: "timeline",
    tint: "indigo",
    label: "Operations Guide",
    alt: "Illustration of a timeline of listing projects moving through stages",
  },
  quickAnswer: {
    heading: "The short answer",
    points: [
      <>
        <strong>Real estate photography client management means one record per agent and one project per
        listing,</strong> with every message, file and payment attached. ShootPortal (our product) runs this for you.
      </>,
      <>
        <strong>Let requests create the records.</strong> When agents book from your website or a town page, the
        client and project should appear on their own, not get copied from a text.
      </>,
      <>
        <strong>Write each agent&apos;s preferences down once</strong> (access, branding, sizes, billing) and track
        properties as well as people, because addresses come back.
      </>,
      <>
        <strong>Use fixed pipeline stages</strong> with a clear rule for leaving each one, and schedule with real drive
        time between shoots.
      </>,
      <>
        <strong>Run a ten-minute daily review</strong> of anything stuck, unscheduled, unpaid or past due.
      </>,
      <>
        <strong>Give agents a reason to stay:</strong> a property website and social posts with every listing, included
        or sold as an add-on.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Real estate photography client management</strong> is easy at five listings a week. You know which
        agent wants twilight, which one always forgets the lockbox code, and which listing is waiting on a revision.
        At fifteen or twenty listings a week, with agents booking at the same time and shoots spread across several
        towns, memory stops being a system. Things slip: a revision nobody answered, an invoice nobody sent, a reshoot
        booked at the wrong address.
      </p>
      <p>
        I shoot real estate and drone work on the Gulf Coast, and the jobs that went sideways for me were almost
        never about the photos. They were about information living in the wrong place. This guide is the system I
        wish I had started with: how new agents get into your records, what to record about each one, how to track
        properties, how to structure your pipeline, and the daily habits that stop jobs from falling through the
        cracks.
      </p>
      <p>
        We&apos;ll also show how ShootPortal, the platform we build for real estate photographers, drone pilots and
        videographers, runs this system: your website and town pages bring the request in, each agent gets one record,
        each listing gets one project, and agents never need an account to approve, pay or download.
      </p>
    </>
  ),
  sections: [
    {
      id: "why-things-slip",
      title: "Why is real estate photography so hard to keep organized?",
      tocLabel: "Why things slip",
      body: () => (
        <>
          <p>
            Wedding and portrait photographers manage relatively few clients with long timelines. Real estate is the
            opposite: many repeat clients, each sending many short jobs, all with tight deadlines. That shape creates
            specific failure points:
          </p>
          <ul>
            <li>
              <strong>Preferences multiply.</strong> Every agent has their own way of doing things, and agents on the
              same team may each want something different.
            </li>
            <li>
              <strong>Jobs overlap.</strong> On any given day you have listings being requested, shot, edited, reviewed,
              invoiced and revised at the same time.
            </li>
            <li>
              <strong>Information arrives everywhere.</strong> Texts, emails, calls and comments on a shared folder,
              often from the agent&apos;s assistant rather than the agent.
            </li>
            <li>
              <strong>Shoots are spread out.</strong> A morning in one town and an afternoon thirty miles away. A
              schedule that ignores the drive is a schedule you can&apos;t keep.
            </li>
            <li>
              <strong>Deadlines are external.</strong> The agent promised the seller a go-live date. Your delay is their
              problem with their client.
            </li>
          </ul>
          <p>
            The fix isn&apos;t working harder. It&apos;s deciding where each type of information lives, and making sure
            every job passes through the same steps.
          </p>
        </>
      ),
    },
    {
      id: "where-agents-come-from",
      title: "How should new agents get into your system?",
      tocLabel: "Where agents come from",
      body: () => (
        <>
          <p>
            Client management starts before the first shoot. If new agents reach you by text and you type them into a
            spreadsheet later, your records will always lag behind. The better pattern: every request comes through one
            front door, and that front door creates the record.
          </p>
          <h3>Make your website the front door</h3>
          <p>
            Agents look for photographers the same way homeowners look for agents: they search Google for the town.
            A <BlogLink slug="best-website-builder-for-real-estate-photographers">business website</BlogLink> with a portfolio, services, FAQ and a Book a Shoot page, plus a page for each town you
            serve, gives those searches somewhere to land. Our guide on{" "}
            <BlogLink slug="how-to-get-real-estate-photography-clients">how to get real estate photography clients</BlogLink>{" "}
            covers outreach; this is the part that keeps working after you stop calling.
          </p>
          <h3>Let the request build the record</h3>
          <p>
            A good request form collects what you&apos;d otherwise ask for over three texts: name, brokerage, the
            property address, services, preferred date, access notes, and how they heard about you. When that form is
            part of your client management system, submitting it creates the client and the listing project at the
            same time. A repeat agent is matched to their existing record by email, so their history stays in one place.
          </p>
          <Figure caption="Real ShootPortal screens: the Business Website editor with six designs (left), and the Book a Shoot form an agent fills in on their phone (right). The request creates the client and the project.">
            <TwoSidedScreens business="website-editor" client="phone-request-form" clientLabel="What the agent sees" />
          </Figure>
          <ProductCallout title="Your website, town pages and CRM are one system">
            <p>
              ShootPortal builds your business website during setup in one of six designs, live at your ShootPortal
              address right away, with your own domain when you&apos;re ready. Pick the towns you serve by ZIP code and
              radius or by name, and it publishes a page for each one (up to 1,000) with your local portfolio work,
              your testimonials, an FAQ and Book a Shoot. Every request lands as a client and a project, with an instant estimate
              that includes travel by driving distance.
            </p>
          </ProductCallout>
          <p>
            You can also let agents pick their own shoot time, but you don&apos;t have to. Many photographers prefer to
            set the schedule themselves, especially for <BlogLink slug="twilight-real-estate-photography">twilight</BlogLink> and aerial work. See the{" "}
            <SiteLink href="/local-seo-for-photographers">local SEO for photographers</SiteLink> page for how the town
            pages work.
          </p>
        </>
      ),
    },
    {
      id: "agent-profiles",
      title: "What should you record about each agent?",
      tocLabel: "Agent profiles",
      body: () => (
        <>
          <p>
            The most useful habit is writing down each agent&apos;s preferences the first time you learn them, in a
            place you&apos;ll look before every job. Here&apos;s a template worth copying into whatever system you use:
          </p>
          <Figure caption="Example agent preference sheet. Adapt the fields to the services you offer.">
            <DocumentCard eyebrow="Template" title="Agent preference sheet">
              <ul>
                <li>
                  <strong>Contact:</strong> agent, assistant or transaction coordinator, and who should receive deliveries
                </li>
                <li>
                  <strong>Access:</strong> lockbox or showing-service habits, whether the seller is usually home, pet notes
                </li>
                <li>
                  <strong>Usual package:</strong> standard services and add-ons (aerials, twilight, video, floor plan)
                </li>
                <li>
                  <strong>Style notes:</strong> <BlogLink slug="sky-replacement-real-estate">sky replacement</BlogLink>, fire in the fireplace, TVs on or off, preferred hero angle
                </li>
                <li>
                  <strong>MLS and sizes:</strong> which MLS they list in, and whether they also need print files
                </li>
                <li>
                  <strong>Branding:</strong> headshot, brokerage logo and colors for property websites and social posts
                </li>
                <li>
                  <strong>Billing:</strong> pays personally, or invoices go to the brokerage or team lead; payment timing;
                  whether they need your <Ext href="https://www.irs.gov/forms-pubs/about-form-w-9">Form W-9</Ext> on file
                  before paying
                </li>
                <li>
                  <strong>Turnaround:</strong> standard, or often needs rush delivery
                </li>
                <li>
                  <strong>Referral source:</strong> who sent them, so you can thank the agent who did
                </li>
              </ul>
            </DocumentCard>
          </Figure>
          <p>
            Billing deserves special attention. Some agents pay you directly. Others expect the invoice to go to their
            brokerage or a team lead. Record the arrangement and confirm it before the first job, not after. In
            ShootPortal, payment links open without a login, so you can send one straight to the brokerage office, and
            you can mark a check as paid when it arrives.
          </p>
          <p>
            Wherever this lives, it should sit on the client record alongside their history, not in a separate document
            you have to remember to open. A useful record looks something like this:
          </p>
          <Figure caption="Conceptual diagram: the layers of a client record for a real estate media business.">
            <CrmRecordDiagram />
          </Figure>
          <FreeResourceCallout resource="photography-client-questionnaire" />
        </>
      ),
    },
    {
      id: "property-history",
      title: "Why track properties, not just people?",
      tocLabel: "Property history",
      body: () => (
        <>
          <p>
            Generic CRMs organize around contacts. Real estate photography also needs to organize around addresses,
            because properties come back. A listing expires and relists with a new agent. A builder sends you the same
            floor plan in a new subdivision. A seller wants new photos after the landscaping is done.
          </p>
          <p>When you can pull up a property&apos;s history, you can:</p>
          <ul>
            <li>See what was shot last time and what you charged.</li>
            <li>Recover access notes, gate codes and quirks of the property.</li>
            <li>Quote a reshoot accurately, and suggest aerials or video if they weren&apos;t included.</li>
            <li>Answer &quot;can you resend the photos from last spring?&quot; in seconds.</li>
          </ul>
          <p>
            Name every project with the full address and keep it attached to the client who ordered it. In ShootPortal,
            the client record shows property history (each address with its projects and revenue), along with
            timestamped notes, the message timeline, lifetime revenue, outstanding balance, last payment and last
            portal login. Our guide to the <BlogLink slug="best-photography-crm-software">best CRM for real estate photographers</BlogLink>{" "}
            covers how other tools handle client records.
          </p>
        </>
      ),
    },
    {
      id: "pipeline",
      title: "What pipeline stages should a real estate photographer use?",
      tocLabel: "Pipeline stages",
      body: () => (
        <>
          <p>
            A pipeline is a fixed set of stages every job passes through. Its value comes from consistency: if every
            listing moves through the same columns, you can glance at the board and know where your week stands.
            Here&apos;s an example board using ShootPortal&apos;s eight stages:
          </p>
          <Figure caption="Conceptual diagram: an eight-stage project board with fictional listings (stage names match ShootPortal's pipeline).">
            <ProjectBoardDiagram />
          </Figure>
          <p>
            Whatever stages you use, define the exit rule for each one: what has to be true before the job moves
            forward. Without exit rules, stages turn into vague labels.
          </p>
          <ComparisonTable
            caption="Pipeline stages and the rule for moving to the next stage"
            columns={["Stage", "What it means", "Moves on when"]}
            rows={[
              ["New request", "An agent asked for work", "You've sent an estimate"],
              ["Quote sent", "Waiting on the agent's decision", "The agent approves (and pays any deposit)"],
              ["Proposal approved", "Scope and price agreed", "A shoot time is confirmed"],
              ["Scheduled", "On the calendar", "The shoot is done and files are backed up"],
              ["Shoot complete", "Editing in progress", "Media is uploaded for the agent"],
              ["Review", "Agent is checking the work", "Items are approved and revisions resolved"],
              ["Awaiting payment", "Work accepted, balance due", "Final payment received"],
              ["Delivered", "Paid and downloadable", "Nothing: the job is closed"],
            ]}
            note="Example exit rules. Adjust them to your own policies, such as whether you deliver before payment."
          />
          <Figure caption="Real ShootPortal screen: a scheduled listing project with its services, status and client details in one place, so anyone on your team can see where the job stands.">
            <AppScreen view="project-scheduled" />
          </Figure>
          <p>
            Many of these transitions can happen on their own. In ShootPortal, an approved proposal can send the deposit
            request, a payment that clears the balance can send the receipt and move the job to Delivered (which unlocks
            downloads), and one reminder goes out after 24 hours, 3 days or 7 days when a proposal, scheduling, review or
            final payment is waiting. Emails your own changes trigger are shown to you to confirm before they send. Agents see friendlier stage names in their portal. Our guide
            to <BlogLink slug="real-estate-photography-automation">real estate photography automation</BlogLink> covers
            which steps are worth automating.
          </p>
        </>
      ),
    },
    {
      id: "scheduling-and-comms",
      title: "How do you schedule shoots and keep messages attached to the job?",
      tocLabel: "Scheduling and messages",
      body: () => (
        <>
          <h3>One calendar, with the drive included</h3>
          <p>
            Shoots, personal commitments and staff availability need to be visible in one view, or double-bookings are
            inevitable. If an assistant or second shooter keeps their own Google Calendar, they can{" "}
            <Ext href="https://support.google.com/calendar/answer/37082">share it as free/busy only</Ext>, so you see
            when they&apos;re busy without the event details. Just as important for real estate: the time between shoots <BlogLink slug="scheduling-app-drive-time-real-estate-photographers">has to include the drive</BlogLink>. A 10am in
            one town and an 11am thirty miles away both look &quot;free&quot; on a normal calendar.
          </p>
          <p>
            ShootPortal&apos;s calendar shows drive time between shoots and syncs with Google Calendar and Outlook or
            Microsoft 365: shoots are written to your calendar and busy times there block booking. If you turn on
            <BlogLink slug="set-up-booking-system-real-estate-photography">Instant Booking</BlogLink>, agents can only pick times that already fit your working hours, service lengths, buffers,
            existing shoots, calendar busy times and the real drive between shoots. Each time is held for 10 minutes
            while they finish, so two agents can&apos;t take the same slot.
          </p>
          <Figure caption="Real ShootPortal screen: after the request, the agent sees the instant estimate and open times that already account for drive time. Instant Booking is optional.">
            <AppScreen view="booking-times" />
          </Figure>
          <p>
            Instant Booking is a choice, not a requirement. Set it to off, optional or required. If you&apos;d rather
            keep control of your schedule, offer up to 3 checked times for the agent to pick from, or propose one time
            they accept or answer with another. For light-sensitive jobs like twilights, that control matters. Our{" "}
            <BlogLink slug="best-real-estate-photography-booking-software">real estate photography booking software comparison</BlogLink>{" "}
            covers both approaches.
          </p>
          <Callout tone="tip" title="Charge for the drive, by the mile">
            <p>
              Travel fees by ZIP code are guesses. ShootPortal calculates the fee from the driving distance to the
              property: per mile after a number of free miles, or by distance tiers, with a maximum fee (trips over it are quoted by hand). Addresses
              outside your area can require a quote, so a far-off request doesn&apos;t book itself at your local price.
            </p>
          </Callout>
          <h3>Keep job conversations tied to the job</h3>
          <p>
            The rule that saves the most time: <strong>job-specific conversations belong on the job</strong>. When an
            agent texts &quot;can you remove the car from the driveway shot?&quot;, reply in your message thread with
            the agent, tagged to that project, so the request and your reply sit with the job. A month later, when someone asks
            what was agreed, you&apos;ll have the answer.
          </p>
          <h3>Automatic emails for the repeat messages</h3>
          <p>
            You send the same handful of messages every week: estimate ready, shoot confirmed, photos ready, payment
            reminder. ShootPortal sends branded emails for each of these under your business name (or from your own domain once
            you verify it), and every email carries a link that opens the agent&apos;s project already signed in.
          </p>
        </>
      ),
    },
    {
      id: "deliverables-revisions",
      title: "How do you track deliverables and revisions per listing?",
      tocLabel: "Deliverables and revisions",
      body: () => (
        <>
          <p>
            A listing often has more deliverables than people realize: MLS photos, print files, aerials, a video and its
            social cut, a tour, a floor plan. Missing one is easy when they&apos;re produced by different people or on
            different days.
          </p>
          <ul>
            <li>
              <strong>List deliverables when the job is approved,</strong> straight from the estimate, so the order is
              the checklist.
            </li>
            <li>
              <strong>Mark each one delivered</strong> rather than the job as a whole.
            </li>
            <li>
              <strong>Log revisions against the specific item,</strong> with the agent&apos;s note and your response.
            </li>
            <li>
              <strong>Keep the job in Review</strong> until every revision is resolved.
            </li>
          </ul>
          <p>
            In ShootPortal, agents open their project from the email link with no account or password, then approve or
            flag deliverables. Listing videos get time-stamped comments (optionally pinned to a spot on the frame) and numbered versions, so
            you don&apos;t need a separate review tool. Small photo fixes happen in the built-in photo editor, which
            saves back to the project. Downloads come in full size, MLS size (2048px) or as a ZIP, and can unlock once
            the balance is paid. For the delivery side, see{" "}
            <BlogLink slug="how-to-deliver-real-estate-photos">how to deliver real estate photos to clients</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "listing-marketing",
      title: "How do you keep agents coming back?",
      tocLabel: "Listing marketing for agents",
      body: (ctx) => (
        <>
          <p>
            Good photos get you the first booking. What keeps an agent sending you every listing is making their job
            easier after the photos land. The day a listing goes live, an agent needs a property website to share, Just
            Listed posts and a flyer for the open house. Most build those themselves late at night from the photos you
            just delivered.
          </p>
          <p>Hand them all of it with the delivery and you become the photographer they don&apos;t replace. You can charge for it too.</p>
          <Figure
            wide
            caption="Real ShootPortal Marketing Kit output, built from the delivered listing photos: a single-property website (left), a Just Listed social post (center), and a print flyer with the agent's contact card (right)."
          >
            <ScreenTrio views={["property-website", "social-kit", "listing-flyer"]} />
          </Figure>
          <ul>
            <li>
              <strong>A property website for each listing</strong> in one of six designs (Modern, Luxury, Coastal,
              Architectural, Showcase or Editorial), built from the project&apos;s photos, video and tours, with status
              labels from Coming Soon to Sold and an unbranded switch for MLS use.
            </li>
            <li>
              <strong>A Social Media Kit:</strong> 5 posts, 3 Stories, a carousel of up to 10 slides and a print flyer
              with a QR code, downloaded as a ZIP.
            </li>
            <li>
              <strong>Saved agent branding.</strong> Each agent&apos;s branding is saved, so the tenth kit takes no more
              effort than the first.
            </li>
          </ul>
          <p>
            Set each product to Included, Paid add-on or not offered. Include them as a reason to book you, or sell them as add-ons
            (defaults are $49 for the website and $29 for the kit, with an optional bundle price and overrides per
            project). The agent pays by card or adds them to the invoice, and the money goes to your Stripe. See{" "}
            <SiteLink href="/property-websites">property websites</SiteLink> for examples, and{" "}
            <BlogLink slug="how-to-sell-property-websites-to-agents">how to sell property websites to agents</BlogLink>{" "}
            for the pitch.
          </p>
          <InlineCta
            trialDays={ctx.trialDays}
            title="Give your agents a listing kit with their next delivery"
            body="Deliver one listing through ShootPortal, generate the property website and Just Listed posts from the photos, and send it to the agent free or as a paid add-on."
          />
        </>
      ),
    },
    {
      id: "daily-review",
      title: "The ten-minute daily review that prevents missed deadlines",
      tocLabel: "Daily review",
      body: () => (
        <>
          <p>
            Systems fail quietly. The cure is a short, fixed review at the same time each day, before you shoot or edit.
            It takes about ten minutes once the pipeline is clean.
          </p>
          <Steps
            items={[
              { title: "Scan new requests and quotes", body: "Anything waiting on you gets a response today. Old quotes get a follow-up or are closed." },
              { title: "Check approved but unscheduled jobs", body: "Approved work without a confirmed time is the most common place listings stall." },
              { title: "Confirm tomorrow's route", body: "Address, access notes, package and agent preferences, read from the record. Check the drive between shoots on the calendar." },
              { title: "Review everything in editing and review", body: "Compare each job against its promised delivery time. Flag anything at risk now, not at 9pm." },
              { title: "Clear open revisions", body: "Every revision request gets a fix or a reply with a time." },
              { title: "Check awaiting payment", body: "Let automatic reminders do the chasing, and mark checks or other offline payments received." },
            ]}
          />
          <p>
            Add a short weekly review: which agents haven&apos;t booked in a while, which properties might come back,
            which towns your requests come from, and whether any stage is consistently where jobs get stuck.
          </p>
        </>
      ),
    },
    {
      id: "scaling-to-a-team",
      title: "How do you scale from solo to a team?",
      tocLabel: "Scaling to a team",
      body: () => (
        <>
          <p>
            Hiring a <BlogLink slug="how-much-to-pay-second-shooter">second shooter</BlogLink> or an editor is where informal systems break, because the information in your head
            has to reach someone else. Before you hire:
          </p>
          <ul>
            <li>
              <strong>Move everything into one system.</strong> If a new shooter needs three apps and your texts to
              prepare for a shoot, the system isn&apos;t ready.
            </li>
            <li>
              <strong>Write <BlogLink slug="hire-train-real-estate-photographers">standard operating procedures</BlogLink></strong> for the shoot, culling, editing and upload steps.
              Agent preferences cover the exceptions; SOPs cover the defaults.
            </li>
            <li>
              <strong>Give access by role.</strong> A shooter needs addresses, access notes and the shot list, not your
              revenue figures.
            </li>
            <li>
              <strong>Decide how jobs get assigned.</strong> Every project needs an owner, so nothing is
              &quot;someone&apos;s&quot; job.
            </li>
          </ul>
          <ProductCallout title="Give a second shooter their jobs, not your books">
            <p>
              ShootPortal <BlogLink slug="manage-multiple-photographers-one-account">staff accounts</BlogLink> are not limited, with more than two dozen permissions and presets. Each photographer has a
              profile and availability, and Instant Booking offers the best combined times across your team. A booked
              shoot can go to the best-fit photographer by drive, workload and the services they&apos;re set up for, or
              you assign it by hand. Team pay covers hourly, per-shoot, percent, drive time or mileage plans.
            </p>
          </ProductCallout>
          <Callout tone="tip" title="Hire into a working system">
            <p>
              Clean up client records and pipeline stages before your first hire. A new team member will follow
              whatever system exists, including its gaps.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "connected-record",
      title: "How ShootPortal ties each agent to their listings, messages and money",
      tocLabel: "One record per agent in ShootPortal",
      body: (ctx) => (
        <>
          <p>
            ShootPortal is our product, so here&apos;s exactly how it maps onto the system above. Everything hangs off
            two records: the <strong>client</strong> (the agent) and the <strong>project</strong> (one listing job).
            Open an agent and you see every project they&apos;ve ordered; open a project and you see that listing&apos;s
            proposal, shoot time, messages, files, video review, approvals, payment status and marketing kit together.
          </p>
          <ComparisonTable
            caption="Where each part of the client management system lives in ShootPortal"
            columns={["What you need to track", "Where it lives in ShootPortal", "Why it helps"]}
            rows={[
              ["New requests", "Book a Shoot on your website and town pages creates the client and project", "No copying from texts; repeat agents matched by email"],
              ["Agent details and preferences", "Client record with notes and referral source", "Read before every job instead of scrolling texts"],
              ["Every listing they've sent", "Projects linked to the client, moving through eight stages", "One board shows where every listing stands"],
              ["Property history", "Each address with its projects and revenue", "Relists start with context and an accurate quote"],
              ["Schedule", "Calendar with drive time; shoots sent to Google or Outlook, and their busy times block booking", "No back-to-back shoots you can't physically reach"],
              ["Conversations", "One message thread per agent, each message optionally tagged to a project, with email notifications", "The request and your reply stay with the agent and the job"],
              ["Deliverables and revisions", "Agent's portal, opened from the email link with no account", "No separate review tool or password resets"],
              ["Money", "Deposits and payments to your own Stripe; lifetime revenue and balance", "Agents pay faster; you see who owes what"],
              ["Listing marketing", "Property website and Social Media Kit, included or paid", "Agents stay loyal and you earn more per listing"],
            ]}
          />
          <Figure caption="Real ShootPortal screen: the client list, with project counts, portal status and balances for each agent (sample client data).">
            <ProductPreview view="clients" />
          </Figure>
          <p>
            In practice, this changes the daily review. &quot;Approved but unscheduled&quot; and &quot;awaiting
            payment&quot; are columns on the board instead of things you reconstruct from memory, and when an agent asks
            what they owe, the balance is on their record.
          </p>
          <AllInOnePlatform intro="Client management is one piece. The same subscription runs your business website, town pages, booking, scheduling, editing, video review, payment, delivery and listing marketing." />
          <TrialCard
            trialDays={ctx.trialDays}
            title="Move your three busiest agents in first"
            body={
              <>
                Import your client list by CSV, publish your website and the towns you serve, add your top agents&apos;
                preferences, and run their next listings through the pipeline. Deliver one with a property website and
                see how the agent responds.
              </>
            }
            secondaryHref="/pricing"
            secondaryLabel="See pricing"
          />
          <p>
            See how agents, properties and balances connect on our{" "}
            <SiteLink href="/real-estate-photography-crm">real estate photography CRM</SiteLink> page.
          </p>
        </>
      ),
    },
    {
      id: "choosing-tools",
      title: "What should you look for in client management software?",
      tocLabel: "Choosing software",
      body: () => (
        <>
          <p>Once your process is clear, judge software by how well it supports it. For a real estate photography business:</p>
          <ul>
            <li>Requests from your website create the client and project on their own</li>
            <li>Client records with notes, history, balances and property history</li>
            <li>A pipeline view of every active job</li>
            <li>Scheduling that accounts for drive time and your existing calendar</li>
            <li>Travel fees calculated from driving distance</li>
            <li>Messaging tied to the client and the job</li>
            <li>Delivery, video review and payment on the same project, with no client logins</li>
            <li>Listing marketing you can include or sell</li>
            <li>Staff accounts with permissions</li>
          </ul>
          <p>
            ShootPortal checks every box on that list. If you require signed contracts, upload your own contract PDF
            to the project and the client e-signs it from a login-free link; there are no contract templates. See how the pieces fit on{" "}
            <SiteLink href="/how-it-works">how ShootPortal works</SiteLink>.
          </p>
          <KeyTakeaways
            items={[
              <>Let your website and Book a Shoot form create client records, instead of copying them from texts.</>,
              <>Record agent preferences, including billing, before the first job.</>,
              <>Organize around properties as well as people; addresses come back.</>,
              <>Use a fixed pipeline with explicit exit rules, and schedule with real drive time.</>,
              <>Listing marketing keeps agents loyal and adds revenue per listing.</>,
              <>A ten-minute daily review catches stalled, late and unpaid jobs early.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How do real estate photographers keep track of clients?",
      answerText:
        "Most use a CRM or business platform with a record for each agent (contact details, preferences, notes, billing), each property linked to the agent, and a pipeline showing every active job. ShootPortal does this with one record per agent, including property history and balances, and one project per listing, created automatically when the agent books from your website.",
      answer: (
        <p>
          Most use a CRM or business platform with a record for each agent (contact details, preferences, notes,
          billing), each property linked to the agent, and a pipeline showing every active job. ShootPortal does this
          with one record per agent, including property history and balances, and one project per listing, created
          automatically when the agent books from your website.
        </p>
      ),
    },
    {
      question: "What pipeline stages should a real estate photography business use?",
      answerText:
        "A common set is new request, quote sent, proposal approved, scheduled, shoot complete, review, awaiting payment and delivered. What matters most is a clear rule for when a job moves from one stage to the next.",
      answer: (
        <p>
          A common set is new request, quote sent, proposal approved, scheduled, shoot complete, review, awaiting
          payment and delivered. What matters most is a clear rule for when a job moves from one stage to the next.
        </p>
      ),
    },
    {
      question: "Do agents need an account to approve, pay and download?",
      answerText:
        "Not in ShootPortal. Clients never have to sign up or set a password. The link in each project email opens their project in your branded portal, already signed in, where they approve, pay, download and comment on videos. Payment links work without a login too. Clients who want a password can set one later. For anyone else, such as a co-listing agent, send a view-only link or an email invite with an expiry date.",
      answer: (
        <p>
          Not in ShootPortal. Clients never have to sign up or set a password. The link in each project email opens their
          project in your branded portal, already signed in, where they approve, pay, download and comment on videos.
          Payment links work without a login too. Clients who want a password can set one later. For anyone else, such
          as a co-listing agent, send a view-only link or an email invite with an expiry date.
        </p>
      ),
    },
    {
      question: "Should I let agents book their own shoot times?",
      answerText:
        "It's your call. ShootPortal's Instant Booking can be off, optional or required. When it's on, agents only see times that fit your hours, service lengths, buffers, existing shoots, calendar busy times and drive time between shoots. If you prefer to control your schedule, offer up to 3 checked times or propose one time instead.",
      answer: (
        <p>
          It&apos;s your call. ShootPortal&apos;s Instant Booking can be off, optional or required. When it&apos;s on,
          agents only see times that fit your hours, service lengths, buffers, existing shoots, calendar busy times and
          drive time between shoots. If you prefer to control your schedule, offer up to 3 checked times or propose one
          time instead.
        </p>
      ),
    },
    {
      question: "How do I handle agents who want invoices sent to their brokerage?",
      answerText:
        "Record the billing arrangement on the agent's profile and confirm it before the first job. In ShootPortal, payment links open without a login, so you can send one directly to the brokerage office or team lead, and you can mark a check or other offline payment as paid when it arrives.",
      answer: (
        <p>
          Record the billing arrangement on the agent&apos;s profile and confirm it before the first job. In
          ShootPortal, payment links open without a login, so you can send one directly to the brokerage office or team
          lead, and you can mark a check or other offline payment as paid when it arrives.
        </p>
      ),
    },
    {
      question: "How does ShootPortal handle a team of photographers?",
      answerText:
        "Staff accounts are not limited, with more than two dozen permissions and presets. Each photographer has a profile and availability, booking offers the best combined times across your team, and a booked shoot can go to the best-fit photographer by drive, workload and services, or you can assign it by hand.",
      answer: (
        <p>
          Staff accounts are not limited, with more than two dozen permissions and presets. Each photographer has a profile and
          availability, booking offers the best combined times across your team, and a booked shoot can go to the
          best-fit photographer by drive, workload and services, or you can assign it by hand.
        </p>
      ),
    },
    {
      question: "How can real estate photographers earn more from each agent?",
      answerText:
        "Offer listing marketing on top of the photos. ShootPortal builds a property website in one of six designs and a Social Media Kit (5 posts, 3 Stories, a carousel and a print flyer with a QR code) from the delivered listing. Include them free or sell them as add-ons, with defaults of $49 and $29, and the agent pays you through your Stripe.",
      answer: (
        <p>
          Offer listing marketing on top of the photos. ShootPortal builds a property website in one of six designs and
          a Social Media Kit (5 posts, 3 Stories, a carousel and a print flyer with a QR code) from the delivered
          listing. Include them free or sell them as add-ons, with defaults of $49 and $29, and the agent pays you
          through your Stripe.
        </p>
      ),
    },
  ],
  related: ["best-photography-crm-software", "how-to-get-real-estate-photography-clients", "how-to-create-photography-client-portal"],
  cta: {
    title: "Keep every agent organized, from the first request",
    body: "Agents book from your website or town pages and the record builds itself: one record per agent, one project per listing, drive-time scheduling, and no client logins. Plus property websites you can include or sell.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

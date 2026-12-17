import Link from "next/link";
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
import { BookingFlowDiagram } from "@/components/blog/diagrams";
import { ChecklistCard } from "@/components/blog/business-diagrams";
import { BestFitPanel, ProductCallout, TrialCard, WorkflowCoverageMap } from "@/components/blog/conversion-parts";
import { ProductPreview } from "@/components/blog/product-preview";
import { AllInOnePlatform, AppScreen, PhoneScreen, TwoSidedScreens } from "@/components/blog/app-screen";

export const article: BlogArticle = {
  slug: "best-real-estate-photography-booking-software",
  title: "Real Estate Photography Booking Software (2027): 9 Tools Compared on Instant Booking and Drive Time",
  seoTitle: "Real Estate Photography Booking Software (2027): 9 Compared",
  description:
    "ShootPortal's Instant Booking shows agents only times that fit your hours, existing shoots and real drive time between listings. Compare 9 booking tools.",
  excerpt:
    "How instant booking actually works for listing shooters (hours, buffers, existing shoots, calendar busy times and real drive time), how to charge travel by mileage, and how ShootPortal, Aryeo, HDPhotoHub, Spiro, Tonomo and generic schedulers compare.",
  category: "business-automation",
  authorId: "jackson-bridges",
  publishedAt: "2026-10-15",
  updatedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-03",
  primaryKeyword: "real estate photography booking software",
  secondaryKeywords: [
    "real estate photography booking software",
    "real estate photography scheduling software",
    "scheduling app for real estate photographers",
    "online booking for photographers",
    "instant booking for real estate photographers",
    "drive time between shoots",
    "travel fee calculator by mileage",
    "real estate photography ordering system",
    "photography booking deposits",
    "real estate photography website",
    "Google Calendar and Outlook sync for photographers",
  ],
  readingMinutes: 17,
  cover: {
    variant: "calendar",
    label: "2027 Guide",
    alt: "Illustration of a weekly calendar with shoot appointments, drive time between them, and a booking form",
  },
  disclosure: true,
  quickAnswer: {
    heading: "Quick answer",
    points: [
      <>
        <strong>The best real estate photography booking software for most solo shooters and small teams is ShootPortal</strong>{" "}
        (our product). Agents book from your own website, see an instant estimate with a travel fee by driving
        distance, and can pick only times that fit your working hours, service lengths, buffers, existing shoots,
        Google or Outlook busy times and the real drive from your last shoot.
      </>,
      <>
        <strong>Self-booking is optional.</strong> Set Instant Booking to off, optional or required. Prefer to control
        your day? Offer up to 3 checked times, or propose one time and the agent accepts or suggests another.
      </>,
      <>
        <strong>The booking becomes the whole job:</strong> proposal, deposit, shoot, edit, payment, delivery and
        listing marketing on one project, with nothing re-entered.
      </>,
      <>
        <strong>Also compared:</strong> listing ordering platforms (Aryeo, HDPhotoHub, Spiro, Tonomo) and generic
        schedulers (Acuity, Calendly, Square Appointments, Setmore), with prices from their official pages.
      </>,
    ],
  },
  intro: (ctx) => (
    <>
      <p>
        <strong>Real estate photography booking software</strong> lets agents book a listing shoot online, and the best
        tools only offer times you can actually reach. ShootPortal&apos;s Instant Booking, our pick, shows agents open
        times that already account for your working hours, service lengths, buffers, existing shoots, Google or Outlook
        busy times and the real drive time between shoots, then adds a <BlogLink slug="travel-fee-based-on-drive-time">travel fee by driving distance</BlogLink> to the instant
        estimate.
      </p>
      <p>
        I shoot listings and aerials on the Gulf Coast, and for years the hardest part of the job wasn&apos;t the
        shooting. It was the six messages it took to confirm one appointment: which package, is the drone going up,
        where&apos;s the lockbox, can we do Thursday, can we do it earlier because I have another shoot 40 minutes
        away. Good booking software makes that whole conversation unnecessary, without letting an agent drop a shoot
        into a slot you can&apos;t physically reach.
      </p>
      <p>
        That last part is where most tools fall short. A generic scheduler knows your free hours. It doesn&apos;t know
        the house is 35 minutes from your 10 a.m. shoot, that a <BlogLink slug="twilight-real-estate-photography">twilight</BlogLink> has to happen at sunset, or that a 4,000 sq ft
        home takes longer than a condo. Listing work needs booking that understands addresses, drive time and travel
        fees.
      </p>
      <p>
        ShootPortal, our product, was built around exactly that. Agents find you on your own website or a page for
        their town, click Book a Shoot, see a price immediately, and either pick an open time that already accounts
        for your drive or let you schedule it. Then the same project runs through payment and delivery
        {ctx.trialDays > 0 ? <>. You can try it free for {ctx.trialDays} days, no card required</> : null}.
      </p>
      <p>
        Below: how instant booking calculates availability, when to let agents self-book and when to offer times
        yourself, how to set a mileage-based travel fee, and how nine booking tools compare. Competitor facts come from
        each vendor&apos;s official pages, checked December 3 to 5, 2026.
      </p>
    </>
  ),
  sections: [
    {
      id: "scheduling-problems",
      title: "What problems should real estate photography booking software solve?",
      tocLabel: "Problems to solve",
      body: () => (
        <>
          <p>
            Name the actual problems before comparing tools, because different software solves different ones.
          </p>
          <h3>The back-and-forth</h3>
          <p>
            &quot;Are you free Tuesday?&quot; &quot;Morning or afternoon?&quot; &quot;Can you do 10:30?&quot; Every round
            trip delays the listing and lives in a text thread nobody else can see. Software should collect the address,
            services and timing in one structured request, and answer the price question on the spot.
          </p>
          <h3>Drive time between shoots</h3>
          <p>
            Two listings 40 minutes apart can&apos;t be booked back to back. This is the single biggest difference
            between listing software and a meeting scheduler: a meeting has no address. If the tool can&apos;t check the
            drive, either you check every booking by hand or you end up late.
          </p>
          <h3>Travel fees that are fair and consistent</h3>
          <p>
            A job 45 miles out costs you an extra hour and fuel. Quoting it from memory means some agents pay it and
            some don&apos;t. A rule based on driving distance, applied automatically, fixes that.
          </p>
          <h3>Weather and light for aerials and twilights</h3>
          <p>
            Drone shoots depend on <BlogLink slug="real-estate-photography-bad-weather">wind and rain</BlogLink>, twilights on sunset. Some jobs need you to pick the time, and good
            software lets you do that without giving up self-booking for the jobs that don&apos;t.
          </p>
          <h3>Access notes and occupied homes</h3>
          <p>
            Gate codes, lockbox locations, pets and &quot;seller works from home until noon&quot; are critical on the
            day and easy to lose. They belong on the job record, not in a text.
          </p>
          <h3>Reschedules, cancellations and no-shows</h3>
          <p>
            Listing dates slip. A reschedule should update one record and your calendar at the same time, and a <BlogLink slug="photography-deposit-and-cancellation-policy">deposit
            or notice policy</BlogLink> should discourage last-minute moves.
          </p>
        </>
      ),
    },
    {
      id: "how-instant-booking-works",
      title: "How does instant booking work for real estate photographers?",
      tocLabel: "How instant booking works",
      body: () => (
        <>
          <p>
            Instant booking means the client picks a time and it&apos;s confirmed without you replying. The hard part is
            deciding which times to show. Here is how ShootPortal&apos;s booking engine builds the list of open times,
            because it&apos;s a useful checklist for judging any tool.
          </p>
          <h3>What availability is computed from</h3>
          <ol>
            <li>
              <strong>Your working hours</strong>, set per weekday (and per photographer on a team). Days off never show.
            </li>
            <li>
              <strong>The length of the services booked.</strong> Each service has its own duration. When an agent picks
              photos plus drone, the shoot length is the sum of both (or the longest one, if you work that way), plus any
              setup time you add.
            </li>
            <li>
              <strong>Buffers</strong> before and after each shoot, so you have time to pack up, take a call or grab
              lunch. Nothing else is allowed to overlap the shoot plus its buffers.
            </li>
            <li>
              <strong>Existing shoots</strong> already on your ShootPortal calendar, and a daily limit on shoots if you
              set one.
            </li>
            <li>
              <strong>Calendar busy times.</strong> Busy times on the Google calendars you pick, and on Outlook or
              Microsoft 365 (owner account), block those hours. Your kid&apos;s recital in Google Calendar means no
              shoot gets booked over it.
            </li>
            <li>
              <strong>Real drive time</strong> from the previous shoot&apos;s address to this property, and from this
              property to your next shoot, using driving routes rather than a straight line (typical drive times, not live
              traffic), plus a small safety margin.
              You also choose whether the first drive of the day from your base can start before your working hours,
              and whether the last shoot must finish by closing time or just start before it.
            </li>
            <li>
              <strong>Notice and booking window.</strong> A minimum notice period (so nobody books you 20 minutes from
              now) and how far ahead clients can book.
            </li>
            <li>
              <strong>Other clients mid-booking.</strong> A time someone else is in the middle of booking is held and
              not shown to anyone else.
            </li>
          </ol>
          <Callout tone="tip" title="A worked example">
            <p>
              You work 8 a.m. to 6 p.m. and have a shoot on Bay Street from 9:00 to 10:30 with a 15-minute buffer after
              it. An agent requests photos plus drone (2 hours total) for a house 32 minutes from Bay Street. The
              earliest time they can see is about 11:30: 10:30, plus the 15-minute buffer, plus the 32-minute drive,
              plus a 10-minute safety margin, rounded to your slot interval. If you have another shoot at 2:00 across town,
              any time that wouldn&apos;t leave enough drive time to get there disappears too. The agent never sees a
              time you can&apos;t make.
            </p>
          </Callout>
          <h3>The 10-minute hold</h3>
          <p>
            When a client picks a time, ShootPortal holds it for 10 minutes while they finish. During that window the
            same slot is hidden from everyone else, so two agents can&apos;t book the same morning. If they walk away,
            the hold expires and the time opens again.
          </p>
          <h3>Off, optional or required</h3>
          <ul>
            <li>
              <strong>Off:</strong> clients send a request and you schedule it (more on that below).
            </li>
            <li>
              <strong>Optional:</strong> after the instant estimate, the client can book a time now or send the request
              without scheduling.
            </li>
            <li>
              <strong>Required:</strong> the client picks a time to finish booking. If nothing is open in the coming
              weeks, they can still send the request and you reach out.
            </li>
          </ul>
          <p>
            You can also limit instant booking to a service radius and decide what happens outside it: require a custom
            quote, accept the request without a time, or allow it. And because you are the owner, you can still book a
            time that breaks a rule (say, a favorite agent who needs you at 7 a.m.). ShootPortal asks for a reason and
            logs it on the project.
          </p>
          <Figure caption="Real ShootPortal screen: right after requesting a shoot, the agent sees the instant estimate and picks from open times that already account for drive time (demo business, sample data).">
            <AppScreen view="booking-times" />
          </Figure>
          <Callout tone="note" title="When a drive time can't be looked up">
            <p>
              If an address can&apos;t be routed, the engine assumes a conservative 30-minute drive rather than zero, so
              an unknown address never squeezes your day.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "self-booking-vs-offered-times",
      title: "Should agents book themselves, or should you offer times?",
      tocLabel: "Self-booking vs. offered times",
      body: () => (
        <>
          <p>
            This is the most important choice in this guide, and plenty of good photographers choose not to let clients
            self-book. That&apos;s a legitimate business decision, not a missing feature.
          </p>
          <p>
            <strong>Self-booking</strong> suits standard listing packages, steady repeat agents and a schedule where any
            open slot is a good slot. Agents book at 11 p.m. and you wake up to a full Tuesday.
          </p>
          <p>
            <strong>Offering times</strong> suits aerials, twilights, luxury homes and anyone who likes to cluster shoots
            by area. You decide the route; the agent still confirms in one tap.
          </p>
          <ComparisonTable
            caption="Instant Booking vs. offered times vs. one proposed time in ShootPortal"
            columns={["Option", "How it works", "Best for"]}
            rows={[
              ["Instant Booking", "The agent picks any open time computed from your rules; held 10 minutes while they finish", "Standard packages, repeat agents, high volume"],
              ["Offer up to 3 times", "You pick up to 3 times, each checked against the same rules; the agent picks one from the portal or the email", "Drone, twilight, clustering shoots by area"],
              ["Propose one time", "You send one time; the agent approves it or suggests a different time, which you accept", "Occupied homes, sellers with fixed windows"],
              ["Request without a time", "The agent sends the request and estimate; you schedule later", "Custom, commercial or out-of-area jobs"],
            ]}
          />
          <p>
            Offered times don&apos;t lock your calendar. If someone else books one of them first, the agent is told to
            pick another and you are notified. Clients also get a booking link by email, so they can pick a time without signing in, and you can let
            clients reschedule or cancel on their own within the notice limits you set (or not at all).
          </p>
          <ProductCallout title="Both models, on the same engine" href="/#product-demo" linkLabel="Watch the booking demo">
            <p>
              Instant Booking and offered times run through the same availability checks, so whichever you choose, a
              confirmed shoot can&apos;t collide with another shoot, a calendar busy time or an impossible drive unless
              you override a rule yourself. The
              confirmed shoot is written to your Google or Outlook calendar, with the address as the location if you
              like.
            </p>
          </ProductCallout>
          <Figure caption="Real ShootPortal client screen: a time you proposed, with Approve Time and Request a Different Time. One tap confirms it and puts it on your calendar.">
            <AppScreen view="portal-shoot-time" />
          </Figure>
        </>
      ),
    },
    {
      id: "travel-fees",
      title: "How should real estate photographers charge travel fees?",
      tocLabel: "Travel fees by mileage",
      body: () => (
        <>
          <p>
            Charge by driving distance, not by ZIP code or a guess. ZIP codes don&apos;t match how roads work: a house
            across a bay can be 5 miles away as the crow flies and 40 minutes by car. Two common rules:
          </p>
          <ul>
            <li>
              <strong>Per mile with free miles.</strong> For example, the first 20 miles free, then $1.25 per mile.
              Decide whether you charge one way or the round trip.
            </li>
            <li>
              <strong>Distance tiers.</strong> For example, 0 to 15 miles free, 15 to 30 miles $25, 30 miles and beyond
              $50. Easier for agents to remember.
            </li>
          </ul>
          <p>
            Add a cap so a far job doesn&apos;t produce a silly number, and decide what happens beyond your normal area.
            Many photographers simply require a quote for anything past a set radius.
          </p>
          <ComparisonTable
            caption="Example travel fees with two common rules (illustrative numbers, not a recommendation)"
            columns={["Driving distance", "Per mile: 20 free, then $1.25/mi one way", "Tiers: 0-15 free, 15-30 $25, 30+ $50"]}
            rows={[
              ["12 miles", "$0", "$0"],
              ["26 miles", "$7.50", "$25"],
              ["48 miles", "$35", "$50"],
              ["85 miles", "$81.25 (or your cap)", "$50, or require a quote"],
            ]}
            note="Pick numbers that cover your time and fuel in your market. Our real estate photography pricing guide covers how to set them."
          />
          <p>
            In ShootPortal, the travel fee is calculated from driving distance and added to the instant estimate the
            agent sees right after requesting, either per mile with free miles or by distance tiers, with a maximum fee
            (trips over it are quoted by hand). Addresses outside your area can require a quote. For package pricing itself, see the{" "}
            <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink>, or
            start from our free{" "}
            <Link href="/resources/real-estate-photography-pricing-template">real estate photography pricing template</Link>.
            Pricing aerial add-ons? Try the{" "}
            <Link href="/tools/drone-photography-pricing-calculator">drone photography pricing calculator</Link>.
          </p>
          <Figure caption="Real ShootPortal client screen on a phone: the instant estimate, including the travel fee, then Book a time now or Request without scheduling.">
            <PhoneScreen view="phone-booking-estimate" />
          </Figure>
        </>
      ),
    },
    {
      id: "what-to-look-for",
      title: "What to look for in real estate photography scheduling software",
      tocLabel: "What to look for",
      body: () => (
        <>
          <p>
            Starting from scratch? Here is how to <BlogLink slug="set-up-booking-system-real-estate-photography">set up a booking system for real estate photography</BlogLink>.
          </p>
          <p>Use this checklist when you trial any tool. Run one fake booking through each and tick what actually works.</p>
          <ChecklistCard
            groups={[
              {
                title: "Booking",
                items: [
                  "Agents pick from your real service catalog, with add-ons",
                  "The price shows before they finish, including travel",
                  "Open times account for drive time, not just free hours",
                  "Self-booking can be turned off, or made optional",
                  "You can offer specific times for weather and light",
                ],
              },
              {
                title: "Calendar",
                items: [
                  "Shoots are written to Google Calendar or Outlook",
                  "Your personal busy times block bookings",
                  "Reminders go out before each shoot",
                  "Reschedules update one record and the calendar",
                ],
              },
              {
                title: "Money and the job",
                items: [
                  "Deposits as a percent or a fixed amount",
                  "Payments go to your own account",
                  "The booking carries into editing, payment and delivery",
                  "Clients don't need to create an account",
                ],
              },
            ]}
          />
          <p>
            Calendar sync is worth a closer look. Check whether booked shoots appear in your calendar, whether your
            personal events block availability, and whether moving an event in Google also moves the job (most tools,
            including ShootPortal, treat the booking software as the place to reschedule).
          </p>
        </>
      ),
    },
    {
      id: "comparison-table",
      title: "Real estate photography booking software comparison",
      tocLabel: "Comparison table",
      body: (ctx) => (
        <>
          <p>
            Three groups side by side: an all-in-one platform, real estate ordering platforms and generic appointment
            schedulers. &quot;Not stated&quot; means we couldn&apos;t confirm it on the vendor&apos;s official pages,
            not that it&apos;s missing.
          </p>
          <ComparisonTable
            caption="Real estate photography booking and scheduling software comparison, December 2026"
            columns={["Tool", "Type", "Client picks a time", "Drive time checked", "Travel fees", "Deposits", "Your website and city pages", "Starting price"]}
            rows={[
              [
                "ShootPortal",
                "Website, booking, job to delivery",
                <Yes key="a">Instant Booking (optional) or offered times</Yes>,
                <Yes key="b">Between shoots and from your base</Yes>,
                <Yes key="c">Driving distance: per mile or tiers</Yes>,
                <Yes key="d">% or fixed</Yes>,
                <Yes key="e">Six designs, up to 1,000 city pages</Yes>,
                ctx.studioMonthly ? `${ctx.studioMonthly}/mo, every feature` : <SiteLink key="f" href="/pricing">See pricing</SiteLink>,
              ],
              ["Aryeo", "RE ordering and delivery", <Yes key="g">Order forms; advanced scheduling on Pro</Yes>, "Not stated", "Not stated", <Yes key="h" />, "Not stated", "Lite free; Pro $49, $99 or $179/mo"],
              ["HDPhotoHub", "RE ordering and delivery", <Yes key="i" />, <Yes key="j">Drive time, duration, traffic</Yes>, "Not stated", <Yes key="k" />, "Not stated", "$5 or $10 per delivery"],
              ["Spiro", "RE ordering, per listing", <Yes key="l">Automated scheduling</Yes>, "Not stated", "Not stated", "Not stated", "Not stated", "$5 per listing"],
              ["Tonomo", "RE booking and dispatch", <Yes key="m" />, <Yes key="n" />, <Yes key="o">Calculated</Yes>, "Not stated", "Not stated", "$140/mo"],
              ["Acuity Scheduling", "Generic scheduler", <Yes key="p" />, <No key="q" />, "Not stated", "Not stated", <No key="r" />, "$16/mo billed annually"],
              ["Calendly", "Meeting scheduler", <Yes key="s" />, <No key="t" />, <No key="u" />, "Not stated", <No key="v" />, "Free; Standard $10/seat"],
              ["Square Appointments", "Generic scheduler", <Yes key="w" />, <No key="x" />, "Not stated", <Yes key="y">Deposits and prepayment</Yes>, <No key="z" />, "Free; Plus $49/mo"],
              ["Setmore", "Generic scheduler", <Yes key="aa" />, <No key="ab" />, "Not stated", "Not stated", <No key="ac" />, "Free; Pro $5/user billed annually"],
            ]}
            note={
              <>
                Real estate platforms checked December 3, 2026; generic schedulers checked December 5, 2026, on each
                vendor&apos;s official pricing page. Setmore&apos;s page shows conflicting Pro figures, so confirm on{" "}
                <Ext href="https://www.setmore.com/pricing">Setmore&apos;s pricing page</Ext>. Square lists deposits and
                prepayment as features without saying which plans include them.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "tools",
      title: "The best real estate photography booking tools, reviewed",
      tocLabel: "Tools reviewed",
      body: (ctx) => (
        <>
          <h3>Our pick: booking from your website through delivery</h3>
          <ToolCard
            id="booking-shootportal"
            name="ShootPortal"
            url="/"
            isShootPortal
            tagline="Booking that starts on your own website, checks real drive time, and carries one project through payment, delivery and listing marketing"
            pricing={
              ctx.studioMonthly ? (
                <>
                  {ctx.studioMonthly}/month
                  {ctx.studioAnnual ? <> or {ctx.studioAnnual}/month billed annually</> : null}, one plan with every
                  feature. ShootPortal takes 0% of client payments; Stripe&apos;s standard processing fees apply.{" "}
                  {ctx.trialDays > 0 ? <>{ctx.trialDays}-day free trial, no card.</> : null}
                </>
              ) : (
                <>
                  One flat plan. See <SiteLink href="/pricing">current pricing</SiteLink>.
                </>
              )
            }
            bestFor="Real estate photographers, drone pilots and videographers, solo or with a team, who want booking, pricing and the rest of the job in one system."
            pros={[
              "Business website in six designs plus a page for each town you serve, all with Book a Shoot",
              "Instant estimate on submit, with travel fees by driving distance (per mile with free miles, or tiers, with a maximum fee)",
              "Instant Booking (off, optional or required) checks working hours, service lengths, buffers, existing shoots, Google and Outlook busy times and real drive time, with 10-minute holds",
              "Or offer up to 3 checked times, or propose one time the agent approves or counters; an emailed booking link lets clients pick a time without signing in",
              "Owner override with a logged reason; client reschedule and cancel within your notice limits (optional)",
              "Teams: each photographer has their own hours, and bookings go to the best fit by drive, workload and services",
              "Deposits on approval into your own Stripe, then editing, payment, delivery and property websites on the same project",
            ]}
            cons={[
              "Editing an event in Google or Outlook doesn't move the shoot; reschedule it in ShootPortal",
              "Outlook and Microsoft 365 connect on the owner's account; team members connect personal Google calendars",
              "Payments run through Stripe only",
            ]}
          />

          <h3>Real estate ordering platforms</h3>
          <p>
            These were designed around an agent ordering a listing package, usually with delivery attached. For a full
            look beyond booking, read our <BlogLink slug="best-aryeo-alternatives">Aryeo alternatives guide</BlogLink>.
          </p>
          <ToolCard
            id="booking-aryeo"
            name="Aryeo"
            url="https://www.aryeo.com/pricing"
            tagline="Listing media ordering and delivery, with a free Lite plan"
            pricing={
              <>
                Lite free; Pro $49, $99 or $179/month (100, 250 or 500 listings a year; 1, 3 or 5 team members);
                Enterprise custom. <Ext href="https://www.aryeo.com/pricing">Official pricing</Ext>
              </>
            }
            bestFor="Listing businesses whose agents need Zillow Showcase delivery."
            pros={[
              "Online order forms with a product catalog",
              "Upfront payment, deposit or invoice on delivery; promo codes and automatic sales tax",
              "Delivers media for Zillow Showcase listings",
            ]}
            cons={["Advanced scheduling is on Pro, which caps annual listings and team size", "Pro is sold through a demo"]}
          />
          <ToolCard
            id="booking-hdphotohub"
            name="HDPhotoHub"
            url="https://hdphotohub.com/learn-paygpricing"
            tagline="Shopping-cart ordering with drive-time-aware scheduling, paid per delivery"
            pricing={
              <>
                $5 per Basic Delivery, $10 per Full Delivery; no subscription.{" "}
                <Ext href="https://hdphotohub.com/learn-paygpricing">Official pricing</Ext>
              </>
            }
            bestFor="Listing businesses with uneven volume that prefer paying per delivery."
            pros={["Scheduling that weighs drive time, duration and traffic", "Add-on suggestions in the cart", "Stripe or Square; deposits, tips and promo codes"]}
            cons={["Per-delivery cost grows with volume", "Business website and city pages not stated"]}
          />
          <ToolCard
            id="booking-spiro"
            name="Spiro"
            url="https://www.spiro.media"
            tagline="Per-listing ordering with photographer assignment"
            pricing={
              <>
                $5 per listing; no subscription. <Ext href="https://www.spiro.media">Official site</Ext>
              </>
            }
            bestFor="Teams whose agents want to pay at closing."
            pros={["Custom order pages", "Automated scheduling; assignment by skill and service area", "Pay at close through a Titus integration"]}
            cons={["Drive-time and travel-fee details not stated", "Per-listing cost grows with volume"]}
          />
          <ToolCard
            id="booking-tonomo"
            name="Tonomo"
            url="https://www.tonomo.io/pricing"
            tagline="Booking and dispatch for real estate media teams"
            pricing={
              <>
                $140/month (200 listings a year, 1 photographer) or $250/month (425 listings, unlimited photographers).{" "}
                <Ext href="https://www.tonomo.io/pricing">Official pricing</Ext>
              </>
            }
            bestFor="Multi-photographer teams that want hands-on setup."
            pros={["Auto-assignment by time and skills", "Drive time and travel fees calculated", "Two-way Google Calendar sync; Stripe and Square"]}
            cons={["Highest entry price here, with listing caps", "No free trial listed; demo only"]}
          />

          <h3>Generic appointment schedulers</h3>
          <p>
            Cheap and polished, and agents already know them They were built for <BlogLink slug="calendly-alternatives-for-photographers">meetings and salon appointments</BlogLink>, so
            they think in time slots, not properties: none of these checks the drive between two addresses.
          </p>
          <ToolCard
            id="booking-acuity"
            name="Acuity Scheduling"
            url="https://acuityscheduling.com/signup.php"
            tagline="Flexible appointment scheduler with payments and intake forms"
            pricing={
              <>
                Starter $16, Standard $27, Premium $55/month billed annually ($20, $34, $69 monthly); 7-day trial, no
                card. <Ext href="https://acuityscheduling.com/signup.php">Official pricing</Ext>
              </>
            }
            bestFor="Solo shooters with a few fixed packages who only need a booking page."
            pros={["Intake forms for access notes", "Appointment types and packages"]}
            cons={["No drive time between appointments or distance-based travel fees", "Nothing after the booking: no delivery or listing tools"]}
          />
          <ToolCard
            id="booking-calendly"
            name="Calendly"
            url="https://calendly.com/pricing"
            tagline="Meeting scheduler agents already recognize"
            pricing={
              <>
                Free (1 event type); Standard $10/seat/month; Teams $16/seat/month; Enterprise from $15k/year.{" "}
                <Ext href="https://calendly.com/pricing">Official pricing</Ext>
              </>
            }
            bestFor="Consult calls with builders or brokerages, rather than ordering shoots."
            pros={["Familiar to agents", "Round robin on Teams"]}
            cons={["Built for meetings: no service menu or address-based pricing", "No drive-time awareness"]}
          />
          <ToolCard
            id="booking-square"
            name="Square Appointments"
            url="https://squareup.com/us/en/appointments/pricing"
            tagline="Booking tied to Square payments"
            pricing={
              <>
                Free, Plus $49/month, Premium $149/month per location; Pro custom.{" "}
                <Ext href="https://squareup.com/us/en/appointments/pricing">Official pricing</Ext>
              </>
            }
            bestFor="Photographers already taking payments through Square."
            pros={["Deposits and prepayment listed as features", "Free tier with a booking site"]}
            cons={["Designed for in-location services, not property shoots", "No drive time or mileage travel fees confirmed"]}
          />
          <ToolCard
            id="booking-setmore"
            name="Setmore"
            url="https://www.setmore.com/pricing"
            tagline="Low-cost scheduler with a capable free plan"
            pricing={
              <>
                Free for up to 4 users; Pro $5/user/month billed annually (the page also shows other figures, so
                confirm on the <Ext href="https://www.setmore.com/pricing">official pricing page</Ext>).
              </>
            }
            bestFor="Very small teams on a tight budget."
            pros={["Generous free plan", "Inexpensive Pro tier"]}
            cons={["No listings, square-footage packages, travel fees or drive time"]}
          />
        </>
      ),
    },
    {
      id: "shootportal-booking",
      title: "How booking works in ShootPortal, step by step",
      tocLabel: "ShootPortal booking flow",
      body: (ctx) => (
        <>
          <p>
            Here&apos;s the path from an agent finding you to a confirmed shoot on your calendar, with what you see and
            what the agent sees.
          </p>
          <Figure caption="Conceptual diagram: ShootPortal's request, estimate and booking flow.">
            <BookingFlowDiagram />
          </Figure>
          <Steps
            items={[
              {
                title: "The agent clicks Book a Shoot",
                body: (
                  <>
                    On your business website or a city page. The branded form asks
                    for the address (with lookup), services from your catalog, a preferred date and notes such as lockbox
                    or occupancy. No account and no app.
                  </>
                ),
              },
              {
                title: "They see an instant estimate",
                body: <>Your catalog prices plus the travel fee by driving distance, shown the moment they submit.</>,
              },
              {
                title: "They pick a time, or you do",
                body: (
                  <>
                    With Instant Booking on, open times computed from your rules and drive time, held 10 minutes while
                    they finish. Otherwise you offer up to 3 checked times or propose one.
                  </>
                ),
              },
              {
                title: "It lands on your calendar",
                body: (
                  <>
                    The shoot is written to the Google or Outlook calendar you choose, shows on ShootPortal&apos;s calendar
                    with drive time between shoots, and a reminder goes out 2, 12, 24 or 48 hours before (your choice).
                  </>
                ),
              },
              {
                title: "The job keeps going",
                body: (
                  <>
                    Send the official proposal (versions and a PDF), take a deposit on approval, then edit, deliver and
                    get paid on the same project.
                  </>
                ),
              },
            ]}
          />
          <Figure caption="Real ShootPortal screens: your business website with its Book a Shoot button, and the branded request form on an agent's phone.">
            <TwoSidedScreens business="business-website" client="phone-request-form" businessLabel="What the public sees" clientLabel="What your client sees" />
          </Figure>
          <h3>What a weather reschedule looks like</h3>
          <p>
            An agent books photos plus aerials for Thursday at 10 a.m. On Wednesday night the forecast shows sustained
            wind. Instead of a text thread, you propose a Friday morning time from the project. The agent approves it or
            asks for a different one, the calendar updates, and the estimate, deposit and access notes stay on the same
            record.
          </p>
          <Figure caption="Real ShootPortal screen, the calendar: shoots in a month view (sample client data).">
            <ProductPreview view="calendar" />
          </Figure>
          <InlineCta
            trialDays={ctx.trialDays}
            title="Book one test shoot from your own website"
            body="Add your services, set your hours and travel-fee rule, and request a shoot as if you were an agent. You'll see the estimate, the open times and your calendar update."
          />
        </>
      ),
    },
    {
      id: "get-found-first",
      title: "Booking starts with getting found",
      tocLabel: "Get found, then booked",
      body: () => (
        <>
          <p>
            A booking flow only matters if agents reach it. Most new agents check your website, or search something like
            &quot;real estate photographer near Gulf Breeze&quot;, before they ever book. That&apos;s why ShootPortal
            puts the website and local pages first and booking right behind them.
          </p>
          <ul>
            <li>
              <strong>Your business website</strong> in one of six designs (Modern, Luxury, Cinematic, Studio,
              Architectural, Minimal), with Portfolio, Services, About, FAQ, Service Areas, Contact and Book a Shoot
              pages, on your own domain. It&apos;s live at your ShootPortal address right after setup.
            </li>
            <li>
              <strong>A page for each town you serve.</strong> Pick towns by ZIP and radius (10 to 100 miles) or by name,
              up to 1,000. Each page mentions only services you sell, shows local portfolio work and your testimonials,
              and has Book a Shoot. A service area map with highway numbers shows where you work.
            </li>
            <li>
              <strong>Technical SEO and a dashboard.</strong> A sitemap, structured data for your business, services and
              FAQ, and Bing and other IndexNow engines notified within about 10 minutes of a change. Connect Google Search Console to see clicks, impressions and
              top searches.
            </li>
          </ul>
          <p>
            None of this guarantees rankings; it gives search engines clear, local pages to show and makes every page a
            way to book. For the full playbook, read{" "}
            <BlogLink slug="local-seo-for-real-estate-photographers">local SEO for real estate photographers</BlogLink>{" "}
            and our <SiteLink href="/local-seo-for-photographers">local SEO features</SiteLink>.
          </p>
          <Figure caption="Real ShootPortal screen: a service area page for one town, with local copy and a Book a Shoot button (demo business).">
            <AppScreen view="site-city" />
          </Figure>
        </>
      ),
    },
    {
      id: "integrate-with-projects",
      title: "Why bookings should live with the rest of the job",
      tocLabel: "Booking + the whole job",
      body: (ctx) => (
        <>
          <p>
            A standalone scheduler puts the appointment on the calendar and stops. The estimate is in one app, the
            access notes in an email, the deposit in Stripe and the shoot in Google Calendar. When the listing date
            slips, you update all four.
          </p>
          <BestFitPanel
            heading="When ShootPortal is the right booking fit"
            fits={[
              { who: "Listing shooters who also fly", why: "Let agents self-book standard jobs and offer times for aerials and twilights, on the same engine." },
              { who: "Wide service areas", why: "Drive time is checked between every shoot, and travel is priced by driving distance automatically." },
              { who: "Solo operators who want one record", why: "Address, notes, estimate, deposit, shoot time, files and payment all live on the project." },
              { who: "Small teams", why: "Each photographer has their own hours; bookings go to the best fit by drive, workload and services." },
              { who: "Businesses losing money to cancellations", why: "Request a deposit when the proposal is approved, paid into your own Stripe account." },
              { who: "Photographers who want more per listing", why: "Offer the agent a property website (six designs) and Social Media Kit after delivery, included or paid." },
            ]}
          />
          <Figure caption="ShootPortal's features at each stage of a job. Booking covers the first three.">
            <WorkflowCoverageMap highlight={["request", "estimate", "schedule", "pay"]} />
          </Figure>
          <p>
            Switching is lighter than it sounds: setup builds your website from your services and branding, you add your
            hours and travel rule, and agents never create an account. Your clients only need the link in each email.
          </p>
          <AllInOnePlatform intro="Booking is where the job starts. One subscription covers the website that brings the agent in and every step until the listing is marketed." />
          <p>
            Booking is usually the first thing people automate. Our guide to{" "}
            <BlogLink slug="real-estate-photography-automation">real estate photography automation</BlogLink> covers
            payments and delivery too. What the agent sees after booking is compared in our guides to{" "}
            <BlogLink slug="best-photography-client-portals">photography client portals</BlogLink> and{" "}
            <BlogLink slug="best-real-estate-photography-delivery-software">real estate photo delivery software</BlogLink>,
            and our{" "}
            <SiteLink href="/photography-booking-software">photography booking software</SiteLink> page has a 33-second
            demo of a client booking.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Run your next booking through ShootPortal"
            body="Set your hours, buffers and travel rule, choose off, optional or required, publish your website, and send one agent the link. See whether one record beats the text thread."
          />
        </>
      ),
    },
    {
      id: "how-to-choose",
      title: "Which booking software should you choose?",
      tocLabel: "Recommendations",
      body: () => (
        <>
          <PickGrid
            items={[
              {
                who: "Real estate, drone and video businesses",
                pick: "ShootPortal",
                why: "Website and city pages, instant estimates with mileage travel fees, optional Instant Booking that checks drive time, and the same project through delivery.",
              },
              {
                who: "Just starting out",
                pick: "ShootPortal",
                why: "Setup builds your website and services, so you can take your first booking and deposit in an afternoon.",
              },
              {
                who: "Discovery calls before big jobs",
                pick: "Calendly",
                why: "Great for meetings, alongside whatever handles the actual shoot booking.",
              },
            ]}
          />
          <KeyTakeaways
            items={[
              "Self-booking is only safe if open times account for real drive time, buffers and your calendar.",
              "Make self-booking optional: offer times yourself for aerials, twilights and anything weather-dependent.",
              "Charge travel by driving distance, with free miles or tiers and a cap, and quote anything far out.",
              "Start the booking on your own website and town pages so new agents can find you and see a price.",
              "Generic schedulers are cheap but don't understand addresses, add-ons or travel.",
              <>
                Head to head on the listing platforms:{" "}
                <BlogLink slug="shootportal-vs-aryeo-vs-hdphotohub">Aryeo vs HDPhotoHub</BlogLink> (and ShootPortal), plus
                our list of <BlogLink slug="best-hdphotohub-alternatives">HDPhotoHub alternatives</BlogLink>.
              </>,
            ]}
          />
          <p>
            The best real estate photography booking software doesn&apos;t stop at the calendar. ShootPortal starts with
            your website, gives agents a price right away, only offers times you can actually make, and then runs the same
            job through editing, payment, delivery and listing marketing. If client records are next on your list, see
            our guide to the <BlogLink slug="best-photography-crm-software">best CRM for real estate photographers</BlogLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best booking software for real estate photographers?",
      answerText:
        "For most solo real estate photographers and small teams, ShootPortal. Agents book from your own website with an instant estimate that includes a travel fee by driving distance, optional Instant Booking only shows times that fit your hours, buffers, existing shoots, calendar busy times and real drive time, and the same project runs through payment and delivery. Aryeo, HDPhotoHub, Spiro and Tonomo are listing ordering platforms; Acuity and Calendly suit very simple setups.",
      answer: (
        <p>
          For most solo real estate photographers and small teams, ShootPortal. Agents book from your own website with
          an instant estimate that includes a travel fee by driving distance, optional Instant Booking only shows times
          that fit your hours, buffers, existing shoots, calendar busy times and real drive time, and the same project
          runs through payment and delivery. Aryeo, HDPhotoHub, Spiro and Tonomo are listing ordering platforms; Acuity
          and Calendly suit very simple setups.
        </p>
      ),
    },
    {
      question: "How does ShootPortal calculate open times for Instant Booking?",
      answerText:
        "It starts from your working hours, then removes anything that would overlap an existing shoot plus its buffers, a busy time on your connected Google or Outlook calendar, or a time another client is holding. It sizes each slot by the services booked, checks the real drive time from the previous shoot and to the next one with a safety margin, and applies your minimum notice, booking window and daily shoot limit.",
      answer: (
        <p>
          It starts from your working hours, then removes anything that would overlap an existing shoot plus its
          buffers, a busy time on your connected Google or Outlook calendar, or a time another client is holding. It
          sizes each slot by the services booked, checks the real drive time from the previous shoot and to the next one
          with a safety margin, and applies your minimum notice, booking window and daily shoot limit.
        </p>
      ),
    },
    {
      question: "Do I have to let clients book themselves?",
      answerText:
        "No. Instant Booking can be off, optional or required. With it off, you offer up to 3 checked times and the client picks one, or you propose one time and the client approves it or suggests another. Many photographers keep control of their schedule, especially for drone and twilight work.",
      answer: (
        <p>
          No. Instant Booking can be off, optional or required. With it off, you offer up to 3 checked times and the
          client picks one, or you propose one time and the client approves it or suggests another. Many photographers
          keep control of their schedule, especially for drone and twilight work.
        </p>
      ),
    },
    {
      question: "Can two agents book the same time slot?",
      answerText:
        "Not in ShootPortal. When a client picks a time, it's held for 10 minutes while they finish, and nobody else can see it. Offered times don't hold your calendar, so if one is taken first, the client is asked to pick another and you're notified.",
      answer: (
        <p>
          Not in ShootPortal. When a client picks a time, it&apos;s held for 10 minutes while they finish, and nobody
          else can see it. Offered times don&apos;t hold your calendar, so if one is taken first, the client is asked to
          pick another and you&apos;re notified.
        </p>
      ),
    },
    {
      question: "How should real estate photographers charge travel fees?",
      answerText:
        "By driving distance, using either free miles plus a per-mile rate or distance tiers, with a maximum fee (trips over it are quoted by hand). Require a quote for addresses beyond your normal area. ShootPortal adds the fee to the instant estimate automatically from the driving distance.",
      answer: (
        <p>
          By driving distance, using either free miles plus a per-mile rate or distance tiers, with a maximum fee (trips over it are quoted by hand).
          Require a quote for addresses beyond your normal area. ShootPortal adds the fee to the instant estimate
          automatically from the driving distance.
        </p>
      ),
    },
    {
      question: "Does ShootPortal sync with Google Calendar and Outlook?",
      answerText:
        "Yes. Confirmed shoots are written to the Google calendar you choose, busy times on the calendars you pick block booking, and your Google events show on the ShootPortal calendar. Outlook and Microsoft 365 connect on the owner account, write events and block the owner's busy times. Editing an event in Google or Outlook doesn't move the shoot; reschedule in ShootPortal.",
      answer: (
        <p>
          Yes. Confirmed shoots are written to the Google calendar you choose, busy times on the calendars you pick block
          booking, and your Google events show on the ShootPortal calendar. Outlook and Microsoft 365 connect on the owner
          account, write events and block the owner&apos;s busy times. Editing an event in Google or Outlook doesn&apos;t move the shoot;
          reschedule in ShootPortal.
        </p>
      ),
    },
    {
      question: "Do agents need an account to book?",
      answerText:
        "No. Clients never need to create an account or a password. They book from your website or a link, and the link in each project email opens their project in your branded portal, already signed in. Payment links work without a login too.",
      answer: (
        <p>
          No. Clients never need to create an account or a password. They book from your website or a link, and the link in
          each project email opens their project in your branded portal, already signed in. Payment links work without a
          login too.
        </p>
      ),
    },
  ],
  related: ["real-estate-photography-automation", "local-seo-for-real-estate-photographers", "best-real-estate-photography-software"],
  cta: {
    title: "Let agents book times you can actually make",
    body: "Your website and town pages bring agents in, the instant estimate prices the drive, and Instant Booking (or times you offer) checks your calendar and real drive time. Then the same project runs through payment and delivery.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

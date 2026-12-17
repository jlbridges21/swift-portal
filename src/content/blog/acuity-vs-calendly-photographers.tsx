import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  KeyTakeaways,
  PickGrid,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";

const CALENDLY_PRICING = "https://calendly.com/pricing";
const CALENDLY_BUFFERS = "https://calendly.com/help/how-to-use-buffers";
const CALENDLY_QUESTIONS = "https://calendly.com/help/how-to-add-or-remove-invitee-questions";
const CALENDLY_TEXTS = "https://calendly.com/help/how-to-send-text-messages-with-automations";
const CALENDLY_LOCATION = "https://calendly.com/help/how-to-set-the-location-for-your-event-type";
const ACUITY_PRICING = "https://acuityscheduling.com/signup.php";
const ACUITY_PADDING = "https://help.acuityscheduling.com/hc/articles/16676926857101";

const faq = (question: string, text: string) => ({ question, answerText: text, answer: <p>{text}</p> });

export const article: BlogArticle = {
  slug: "acuity-vs-calendly-photographers",
  title: "Acuity vs Calendly for photographers (and when to use photography booking software)",
  seoTitle: "Acuity vs Calendly for photographers (2027): which to pick",
  description:
    "Acuity starts at $16 a month billed yearly with payments on every plan; Calendly has a free plan. Compare both for photo sessions and location shoots.",
  excerpt:
    "Acuity Scheduling and Calendly compared for photographers: prices from each official page, booking pages, packages and payments, forms, reminders, buffers and team calendars, plus where both fall short for location shoots and when photography booking software is the better pick.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-03",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "acuity vs calendly for photographers",
  secondaryKeywords: [
    "acuity vs calendly",
    "acuity scheduling for photographers",
    "calendly vs acuity",
    "acuity scheduling pricing",
    "best scheduling app for photographers",
    "photography session booking app",
    "acuity or calendly",
  ],
  readingMinutes: 11,
  cover: {
    variant: "versus",
    tint: "emerald",
    label: "Head to head",
    alt: "Illustration of two booking calendars side by side with a camera between them",
  },
  disclosure: true,
  quickAnswer: {
    heading: "Quick answer",
    points: [
      <>
        <strong>Pick Acuity</strong> for paid photo sessions: packages, payments through Stripe, Square, PayPal or Venmo,
        client forms and time zone conversion on every plan, from $16 a month billed yearly.
      </>,
      <>
        <strong>Pick Calendly</strong> for free or cheap consult booking: a free plan with 1 event type, and Standard at
        $10 a seat a month billed yearly with Stripe and PayPal.
      </>,
      <>
        <strong>Both book blocks of time</strong> with fixed padding or buffers, so neither prices travel or checks the
        drive between location shoots.
      </>,
      <>
        <strong>For real estate, drone and on-location work,</strong> photography booking software such as ShootPortal
        (our product) quotes by service and plans times around the drive.
      </>,
    ],
  },
  intro: (ctx) => (
    <>
      <p>
        In <strong>Acuity vs Calendly for photographers</strong>, Acuity Scheduling is the better fit for paid photo
        sessions, because every plan includes unlimited services, client forms and payments through Stripe,
        Square, PayPal or Venmo. Calendly is better when you mostly book free consultations, since it has a free plan
        and the simplest booking link.
      </p>
      <p>
        Neither was built for shoots at a client&apos;s address, so neither prices travel or plans around the drive to
        the next job. This comparison uses each tool&apos;s official pricing and help pages, checked on 16 December 2026,
        and adds a third option: booking software made for photographers. ShootPortal is our product, so this post
        carries a disclosure
        {ctx.trialDays > 0 ? <>, and it has a {ctx.trialDays}-day free trial if you want to test it on a real request</> : null}.
      </p>
    </>
  ),
  sections: [
    {
      id: "pricing",
      title: "How much do Acuity and Calendly cost?",
      tocLabel: "Pricing",
      body: () => (
        <>
          <p>
            Calendly prices per seat (each person who hosts bookings). Acuity prices per plan, and each plan allows a
            number of calendars, one per staff member or location.
          </p>
          <ComparisonTable
            caption="Acuity Scheduling and Calendly plans, from each official pricing page, checked 16 December 2026"
            columns={["", "Acuity Scheduling", "Calendly"]}
            rows={[
              ["Free plan", "No; 7-day free trial, no card", "Yes: 1 event type, 1 calendar connection"],
              ["Entry plan", "Starter: $16/mo billed yearly, $20 monthly; 1 calendar", "Standard: $10/seat/mo billed yearly"],
              ["Middle plan", "Standard: $27/mo yearly, $34 monthly; up to 6 calendars", "Teams: $16/seat/mo billed yearly"],
              ["Top plan", "Premium: $55/mo yearly, $69 monthly; up to 36 calendars", "Enterprise: from $15,000 a year, 50-seat minimum"],
              ["Trial", "7 days on any plan, no card", "14 days, then the free tier"],
            ]}
            note={
              <>
                Sources: <Ext href={ACUITY_PRICING}>Acuity Scheduling pricing</Ext> and{" "}
                <Ext href={CALENDLY_PRICING}>Calendly pricing</Ext>. Calendly&apos;s page shows yearly prices and says
                yearly billing saves up to 20%; check it for monthly rates.
              </>
            }
          />
          <h3>What a photographer actually pays</h3>
          <ul>
            <li>
              <strong>Solo, consults only:</strong> Calendly Free costs nothing. Acuity has no free plan.
            </li>
            <li>
              <strong>Solo, paid sessions:</strong> Calendly Standard at $10 a month billed yearly, or Acuity Starter at
              $16. Acuity includes <BlogLink slug="stripe-vs-square-vs-paypal-for-photographers">four payment processors</BlogLink> and client forms; Calendly includes Stripe and PayPal.
            </li>
            <li>
              <strong>Solo, with text reminders and packages:</strong> Acuity Standard at $27 a month billed yearly.
            </li>
            <li>
              <strong>Three photographers:</strong> Calendly Standard is $30 a month for 3 seats billed yearly, or $48 on
              Teams. Acuity Standard covers up to 6 calendars for $27.
            </li>
          </ul>
          <p>
            The team math flips the usual assumption: Calendly is cheaper for one person, but Acuity&apos;s flat plan
            becomes cheaper once you have <BlogLink slug="manage-multiple-photographers-one-account">three or more people taking bookings</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "features",
      title: "How do Acuity and Calendly compare feature by feature?",
      tocLabel: "Features",
      body: () => (
        <>
          <ComparisonTable
            caption="Acuity vs Calendly features that matter to photographers, checked 16 December 2026"
            columns={["Feature", "Acuity Scheduling", "Calendly"]}
            rows={[
              ["Services", "Unlimited appointment types on every plan", "1 event type free; unlimited on Standard"],
              ["Payments", "Stripe, Square, PayPal, Venmo on every plan", "Stripe and PayPal on Standard and up"],
              ["Packages and gift certificates", "Packages with payment plans, memberships, gift certificates on Standard", "Not listed"],
              ["Client forms", "Custom client forms on every plan", "Up to 10 custom questions per event type"],
              ["Reminders", "Email on every plan; text on Standard", "Automations and reminders on Standard; texts with invitee opt-in"],
              ["Waitlist", "Standard and up", "Not listed"],
              ["Time between bookings", "Padding before or after, per appointment type", "Buffers before or after, per event type"],
              ["Time zones", "Automatic conversion on every plan", "Not covered in the pages we checked"],
              ["Calendars", "1, 6 or 36 by plan", "1 on Free, up to 6 on Standard"],
              ["Remove Powered by footer", "Premium only", "Listed on Standard"],
            ]}
            note={
              <>
                Sources: <Ext href={ACUITY_PRICING}>Acuity pricing</Ext>, <Ext href={ACUITY_PADDING}>Acuity padding</Ext>,{" "}
                <Ext href={CALENDLY_PRICING}>Calendly pricing</Ext>, <Ext href={CALENDLY_QUESTIONS}>Calendly questions</Ext>,{" "}
                <Ext href={CALENDLY_TEXTS}>Calendly texts</Ext>.
              </>
            }
          />
          <h3>Booking pages and services</h3>
          <p>
            Calendly&apos;s booking page is built around event types: a name, a length, an optional price and a location.
            Acuity is built around appointment types, which work the same way, but every Acuity plan allows unlimited
            services, while Calendly&apos;s free plan allows just one. If you sell a headshot mini session, a family
            session and a brand shoot, you need Calendly Standard or any Acuity plan.
          </p>
          <h3>Payments and packages</h3>
          <p>
            This is Acuity&apos;s clearest win. Every plan takes payments through Stripe, Square, PayPal and Venmo, and
            Standard adds packages with payment plans, memberships and gift certificates, which suit mini-session
            seasons and holiday gift sales. Calendly takes Stripe and PayPal on paid plans. For how much to ask up front
            and how to word it, see our guide to{" "}
            <BlogLink slug="collect-deposits-online-photographers">collecting deposits online</BlogLink>.
          </p>
          <h3>Forms and questions</h3>
          <p>
            Calendly lets you add up to 10 custom questions to each event type. Acuity includes custom client forms on
            every plan. Either can ask what you need before a session: wardrobe, who&apos;s in the photo, the location.
            Our free <SiteLink href="/resources/photography-client-questionnaire">photography client questionnaire</SiteLink>{" "}
            has questions you can paste into either.
          </p>
          <h3>Reminders</h3>
          <p>
            Both send email reminders. Acuity adds text reminders on Standard, subject to regional availability.
            Calendly sends texts through Automations on paid plans, and invitees must opt in to receive them. No-shows
            cost a photographer a whole time slot, so reminders are worth paying for once you have regular sessions.
          </p>
        </>
      ),
    },
    {
      id: "location-shoots",
      title: "Can Acuity or Calendly handle shoots at the client's location?",
      tocLabel: "Location shoots",
      body: () => (
        <>
          <p>
            Only roughly. Both can collect an address: Calendly through a location option that asks the invitee (
            <Ext href={CALENDLY_LOCATION}>Calendly location help</Ext>) and Acuity through a form field. Neither uses that
            address for anything.
          </p>
          <KeyTakeaways
            title="What breaks on location work"
            items={[
              <>
                <strong>Travel time is a fixed number.</strong> Acuity&apos;s padding and Calendly&apos;s buffers are set
                per appointment type, so the gap is the same whether the next client is 2 miles or 40 miles away. See{" "}
                <Ext href={CALENDLY_BUFFERS}>Calendly buffers</Ext> and <Ext href={ACUITY_PADDING}>Acuity padding</Ext>.
              </>,
              <>
                <strong>Padding has gaps.</strong> Acuity&apos;s help page says padding is ignored before the first
                appointment in an availability window and isn&apos;t sent to synced calendars.
              </>,
              <>
                <strong>No travel fee.</strong> Neither tool adds a charge for distance, so you quote it by email or
                absorb it.
              </>,
              <>
                <strong>Price by job size is manual.</strong> A 1,500 and a 5,000 square foot listing need separate
                appointment types or a follow-up quote.
              </>,
            ]}
          />
          <p>
            Photographers usually work around this with a large buffer, which blocks out time you could have booked,
            or a small one, which books you across town with no time to drive. Our guide to{" "}
            <BlogLink slug="scheduling-app-drive-time-real-estate-photographers">
              scheduling apps that account for drive time
            </BlogLink>{" "}
            shows how drive-aware scheduling avoids both.
          </p>
        </>
      ),
    },
    {
      id: "scenarios",
      title: "Which works better in real photography scenarios?",
      tocLabel: "Real scenarios",
      body: () => (
        <>
          <p>
            Feature tables only go so far. Here are four common photography businesses and what each tool costs and
            does for them, using the list prices above.
          </p>
          <h3>A solo family photographer running mini sessions</h3>
          <p>
            Mini-session days need short back-to-back slots, a deposit to hold each one, and ideally a gift option in
            November. Acuity Standard covers all of it: packages, gift certificates, a waitlist for sold-out days and
            text reminders, for $27 a month billed yearly, or $324 a year. Calendly Standard can sell the slots with
            Stripe or PayPal for $120 a year, but has no packages or gift certificates on its pricing page. Verdict:
            Acuity.
          </p>
          <h3>A headshot photographer who starts every client with a call</h3>
          <p>
            If every job starts with a free 15-minute call and the session is booked by hand afterwards, Calendly Free
            does the first step for nothing. Add Calendly Standard ($10 a month billed yearly) only when you want paid
            session types on the same link. Verdict: Calendly.
          </p>
          <h3>A two-photographer wedding and portrait studio</h3>
          <p>
            Two people taking bookings means two Calendly seats ($240 a year on Standard, $384 on Teams) against one
            Acuity Standard plan with up to 6 calendars ($324 a year). Acuity also takes deposits through more
            processors. Verdict: Acuity, and it gets cheaper per person as you add a third shooter.
          </p>
          <h3>A real estate photographer driving to 3 listings a day</h3>
          <p>
            Picture a day with shoots at 9:00 and 11:30. With a fixed 30-minute buffer, both tools will happily book a
            10:30 shoot 40 minutes from the first house, because neither knows where the houses are. Raise the buffer
            to 60 minutes and you lose slots on days when your shoots are next door to each other. Add a travel fee for
            the far job and you are back to email. Verdict: neither; this is the job photography booking software does.
          </p>
          <Callout tone="note" title="These are illustrations">
            <p>
              The scenarios use list prices from each vendor&apos;s pricing page and typical workflows, not data from
              specific businesses. Run your own month of bookings through a trial before you commit.
            </p>
          </Callout>
          <h3>Can you use both?</h3>
          <p>
            Yes, and plenty of photographers do: a free Calendly link for discovery calls in the email signature, and
            Acuity or a photography booking tool for paid shoots. The cost is a second place to check bookings, so make
            sure both tools read the same Google or Outlook calendar to avoid double-booking. To price the shoots you
            take through either, try our <SiteLink href="/tools/photography-quote-builder">photography quote builder</SiteLink>.
          </p>
        </>
      ),
    },
    {
      id: "photography-booking-software",
      title: "When is photography booking software better than Acuity or Calendly?",
      tocLabel: "Photography booking software",
      body: (ctx) => (
        <>
          <p>
            When most of your bookings are shoots at an address, and especially when an agent or business books you
            again and again. Photography booking software starts from the job: the services, the address and the price,
            then the time. That is the gap I saw running Swift Aerial Media on the Gulf Coast of Alabama, where a free
            <BlogLink slug="photography-estimate-software">instant quote</BlogLink> on my website did more to win agents than any calendar link.
          </p>
          <ComparisonTable
            caption="Acuity, Calendly and ShootPortal for location shoots, checked 16 December 2026"
            columns={["", "Acuity", "Calendly", "ShootPortal"]}
            highlightColumn={3}
            rows={[
              ["Client books", "Appointment type", "Event type", "Services and add-ons for a property address"],
              ["Price before booking", "Set per type", "Set per type", "Preliminary estimate with travel fee"],
              ["Travel fee", "No", "No", "Per mile or distance tiers from real driving miles"],
              ["Time between shoots", "Fixed padding", "Fixed buffer", "Drive time from Google route data plus your safety margin (no live traffic)"],
              ["Book without a request", "Yes", "Yes", "No: request first, then pick a time"],
              ["Reminders", "Email; text on Standard", "Email; text on paid plans", "Email 2, 12, 24 or 48 hours before; no SMS"],
              ["Payment", "At booking", "At booking", "Deposit on estimate approval; balance before download"],
              ["After the shoot", "Nothing", "Nothing", "Delivery, video review and invoices on the same project"],
              [
                "Price",
                "From $16/mo yearly",
                "Free; $10/seat/mo yearly",
                ctx.studioMonthly ? `${ctx.studioMonthly}/mo; staff accounts free` : "One flat plan; staff accounts free",
              ],
            ]}
            note={
              <>
                ShootPortal is our product. More on how it books on the{" "}
                <SiteLink href="/photography-booking-software">photography booking software</SiteLink> page.
              </>
            }
          />
          <p>
            Be clear about the trade-offs. ShootPortal has no free plan, no text reminders, and clients always send a
            request before they pick a time, so it is not a drop-in replacement for booking a 15-minute call. Address
            lookup and travel pricing cover U.S. addresses. If most of your work is studio sessions, Acuity is the
            better tool.
          </p>
          <ProductCallout title="Quote a shoot with travel included, then let the client pick a time that fits your drive">
            <p>
              Clients request the services they want at a property address, see a preliminary estimate with travel
              priced from real driving miles, and with Instant Booking on, choose a time that accounts for your
              existing shoots and the drive between them. Times are held for 10 minutes while they finish.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "set-up-for-sessions",
      title: "How do you set up Acuity or Calendly for photo sessions?",
      tocLabel: "Setup for sessions",
      body: () => (
        <>
          <p>If you pick either tool for sessions, these settings prevent most booking problems.</p>
          <Steps
            items={[
              {
                title: "One appointment or event type per package",
                body: "Name it the way clients think (Mini session, Family session, Headshots) and set the length to your real on-site time, not the edit time.",
              },
              {
                title: "Add padding or a buffer after, not before",
                body: "A buffer after each session gives you time to pack up and move. Buffers on both sides stack and remove open slots.",
              },
              {
                title: "Ask for the location and the details",
                body: "Add a required location or address question, plus the few questions you always ask by email.",
              },
              {
                title: "Take a retainer at booking",
                body: "Connect Stripe or another processor and charge a deposit, with your cancellation terms in the confirmation.",
              },
              {
                title: "Turn on reminders",
                body: "Email at minimum. Text reminders need Acuity Standard or a paid Calendly plan with invitee opt-in.",
              },
              {
                title: "Set minimum notice",
                body: "Stop same-day bookings you can't prepare for by requiring at least 24 hours' notice.",
              },
            ]}
          />
          <Callout tone="tip" title="Write the policy before the link goes live">
            <p>
              A deposit only protects you if the terms are clear. Our guide to a{" "}
              <BlogLink slug="photography-deposit-and-cancellation-policy">
                photography deposit and cancellation policy
              </BlogLink>{" "}
              has wording you can adapt.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "decide-fast",
      title: "How do you decide between Acuity and Calendly in 10 minutes?",
      tocLabel: "Decide fast",
      body: () => (
        <>
          <p>Answer these in order and stop at the first yes.</p>
          <Steps
            items={[
              {
                title: "Do most clients book a shoot at their own address?",
                body: "If yes, skip both and look at photography booking software that prices travel and plans around the drive.",
              },
              {
                title: "Do you only need free calls or consults booked?",
                body: "If yes, Calendly Free is enough, and you can add Standard later if you start charging at booking.",
              },
              {
                title: "Do you sell packages, mini sessions or gift certificates?",
                body: "If yes, Acuity Standard is built for it.",
              },
              {
                title: "Will two or more people take bookings?",
                body: "If yes, compare Calendly's per-seat price against one Acuity plan with several calendars. Acuity usually wins from three people.",
              },
              {
                title: "Still undecided?",
                body: "Start the 7-day Acuity trial and the 14-day Calendly trial in the same week, book yourself a test session in each, and keep the one your clients find easier.",
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "verdict",
      title: "Acuity or Calendly: which should a photographer choose?",
      tocLabel: "Verdict",
      body: (ctx) => (
        <>
          <PickGrid
            items={[
              {
                who: "Consult calls and free discovery chats",
                pick: "Calendly",
                why: "Free plan, the simplest link, and clients already know it.",
              },
              {
                who: "Paid portrait, family and headshot sessions",
                pick: "Acuity",
                why: "Unlimited services, four payment options and client forms on every plan.",
              },
              {
                who: "Mini sessions, packages and gift sales",
                pick: "Acuity Standard",
                why: "Packages with payment plans, gift certificates, waitlist and text reminders.",
              },
              {
                who: "Two or more photographers",
                pick: "Acuity Standard",
                why: "Up to 6 calendars for one price, against Calendly's per-seat pricing.",
              },
              {
                who: "Real estate, drone and on-location work",
                pick: "Photography booking software",
                why: "Quotes by service, travel fees by distance and drive-aware times. See our Calendly alternatives guide.",
              },
            ]}
          />
          <p>
            For the full list of options beyond these two, read{" "}
            <BlogLink slug="calendly-alternatives-for-photographers">Calendly alternatives for photographers</BlogLink>,
            and for tools built for listing work, our roundup of{" "}
            <BlogLink slug="best-real-estate-photography-booking-software">
              real estate photography booking software
            </BlogLink>
            .
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Take your next location request from quote to booked shoot"
            body={
              <>
                Add your services and travel fee, turn on Instant Booking, and let a client see the price and pick a
                time that fits your route. No card to start.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    faq(
      "Is Acuity or Calendly better for photographers?",
      "Acuity is better for paid photo sessions because every plan includes unlimited services, client forms and payments through Stripe, Square, PayPal or Venmo. Calendly is better for free consultations because it has a free plan and the simplest booking link.",
    ),
    faq(
      "Is Acuity Scheduling free?",
      "No. Acuity has a 7-day free trial with no card, then plans at $16, $27 or $55 a month billed yearly, or $20, $34 or $69 billed monthly.",
    ),
    faq(
      "Can Calendly take a deposit for a photo session?",
      "Yes, on paid plans. Calendly Standard connects Stripe and PayPal so clients pay when they book. The free plan does not list payments.",
    ),
    faq(
      "Does Acuity or Calendly calculate travel time?",
      "No. Both let you add fixed padding or buffers before or after an appointment type, but neither calculates drive time from the client's address or adds a travel fee.",
    ),
    faq(
      "Which is cheaper for a team of photographers?",
      "For three or more people, usually Acuity. Acuity Standard covers up to 6 calendars for $27 a month billed yearly, while Calendly charges per seat: $10 each on Standard or $16 each on Teams, billed yearly.",
    ),
    faq(
      "Does Acuity or Calendly have a free trial?",
      "Both do. Acuity offers 7 days on any plan with no credit card. Calendly offers a 14-day trial, after which the account drops to the free tier.",
    ),
  ],
  related: ["calendly-alternatives-for-photographers", "best-real-estate-photography-booking-software", "collect-deposits-online-photographers"],
  cta: {
    title: "Book location shoots with the price and the drive already worked out",
    body: "Clients request services at an address, see an estimate with travel included, and pick a time that fits the drive between your shoots. Delivery and payment run on the same project.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

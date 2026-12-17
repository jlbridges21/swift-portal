import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  InlineCta,
  KeyTakeaways,
  No,
  PickGrid,
  SiteLink,
  Steps,
  Yes,
} from "@/components/blog/article-parts";
import { TrialCard } from "@/components/blog/conversion-parts";

const CALENDLY_PRICING = "https://calendly.com/pricing";
const CALENDLY_BUFFERS = "https://calendly.com/help/how-to-use-buffers";
const CALENDLY_LOCATION = "https://calendly.com/help/how-to-set-the-location-for-your-event-type";
const CALENDLY_QUESTIONS = "https://calendly.com/help/how-to-add-or-remove-invitee-questions";
const CALENDLY_TEXTS = "https://calendly.com/help/how-to-send-text-messages-with-automations";
const ACUITY_PRICING = "https://acuityscheduling.com/signup.php";
const ACUITY_PADDING = "https://help.acuityscheduling.com/hc/articles/16676926857101";
const SQUARE_PRICING = "https://squareup.com/us/en/appointments/pricing";
const PIXIESET_STUDIO = "https://pixieset.com/pricing-studio-manager/";
const TONOMO_PRICING = "https://www.tonomo.io/pricing";
const TONOMO_SCHEDULING = "https://www.tonomo.io/features/scheduling";

const faq = (question: string, text: string) => ({ question, answerText: text, answer: <p>{text}</p> });

export const article: BlogArticle = {
  slug: "calendly-alternatives-for-photographers",
  title: "Calendly for photographers: 5 alternatives that know your services",
  seoTitle: "Calendly for photographers: 5 better booking tools (2027)",
  description:
    "Calendly is free for 1 event type, but it books meetings, not shoots. Compare 5 alternatives that quote by service, price travel and deliver the photos.",
  excerpt:
    "Calendly is a great meeting scheduler, but photographers book shoots at an address, priced by service, with drive time in between. We compare Calendly with Acuity Scheduling, Square Appointments, Pixieset Studio Manager, Tonomo and ShootPortal, with prices from each vendor's page and honest notes on where Calendly is still the right tool.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-28",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "calendly for photographers",
  secondaryKeywords: [
    "calendly alternatives for photographers",
    "calendly alternative for photographers",
    "photography scheduling app",
    "booking app for photographers",
    "photo shoot booking software",
    "calendly for real estate photographers",
    "client booking software for photographers",
  ],
  readingMinutes: 12,
  cover: {
    variant: "calendar",
    tint: "amber",
    label: "5 Alternatives",
    alt: "Illustration of a booking calendar with shoot times, a map pin and a price tag",
  },
  disclosure: true,
  quickAnswer: {
    heading: "Quick answer",
    points: [
      <>
        <strong>Calendly works</strong> for consultations and calls. It is free for 1 event type, and Standard is $10 a
        seat a month billed yearly.
      </>,
      <>
        <strong>It falls short for shoots</strong> because it books a length of time, not a priced service at an
        address, and its buffers don&apos;t know how far apart two shoots are.
      </>,
      <>
        <strong>Session photographers:</strong> Acuity Scheduling or Pixieset Studio Manager add packages, forms and
        payments.
      </>,
      <>
        <strong>Real estate and drone photographers:</strong> ShootPortal (our product) or Tonomo, which quote by
        service, price travel and check drive time between shoots.
      </>,
      <>
        <strong>Studios with a front desk:</strong> Square Appointments, free per location with paid tiers for no-show
        fees and waitlists.
      </>,
    ],
  },
  intro: (ctx) => (
    <>
      <p>
        <strong>Calendly for photographers</strong> works well for booking calls and consultations, but it was built to
        schedule meetings, so it doesn&apos;t know your services, prices, the property address or how long you need to
        drive between shoots. If clients book actual shoots from your link, a photography booking tool that quotes by
        service and plans around travel will save you the back-and-forth that Calendly leaves to you.
      </p>
      <p>
        I learned this running Swift Aerial Media on the Gulf Coast of Alabama: a free <BlogLink slug="photography-estimate-software">instant quote</BlogLink> on my website set
        me apart from other photographers far more than a calendar link did, because agents want to know what a shoot
        costs before they pick a time. Below we compare Calendly with five alternatives, using prices from each
        vendor&apos;s own page checked on 16 December 2026. ShootPortal is our product, so this post carries a disclosure
        {ctx.trialDays > 0 ? <>, and you can test it on a real request with a {ctx.trialDays}-day free trial</> : null}.
      </p>
    </>
  ),
  sections: [
    {
      id: "why-photographers-use-calendly",
      title: "Why do photographers use Calendly, and where does it fall short?",
      tocLabel: "Where Calendly falls short",
      body: () => (
        <>
          <p>
            Calendly is popular for good reasons. It is free to start, clients already know how it works, and it
            connects to Google and Outlook calendars so you are never double-booked against a meeting. For a portrait
            photographer taking discovery calls, or anyone booking a 15-minute consult, it does the job well.
          </p>
          <p>
            Shoots are a different kind of appointment, and five gaps show up quickly:
          </p>
          <KeyTakeaways
            title="Where Calendly falls short for shoots"
            items={[
              <>
                <strong>It books time, not services.</strong> Each event type is a length and an optional fixed price.
                A <BlogLink slug="twilight-real-estate-photography">twilight add-on</BlogLink>, a drone package or a 4,000 square foot home all need separate event types or a
                manual quote.
              </>,
              <>
                <strong>The address is an afterthought.</strong> Calendly&apos;s location setting can ask the invitee
                for a location (<Ext href={CALENDLY_LOCATION}>location help</Ext>), but nothing uses that address to
                price travel or check distance.
              </>,
              <>
                <strong>Buffers are fixed.</strong> Calendly lets you add a buffer before or after each event type (
                <Ext href={CALENDLY_BUFFERS}>buffer help</Ext>), but the same 30 minutes applies whether the next shoot is
                2 miles or 40 miles away.
              </>,
              <>
                <strong>No quote or estimate.</strong> The client sees a time slot, not what the shoot will cost with
                add-ons and travel.
              </>,
              <>
                <strong>Booking is where it ends.</strong> Delivery, invoices and payment for the final balance all
                happen in other tools.
              </>,
            ]}
          />
          <p>
            None of these are flaws in Calendly; it is a meeting tool. They are just the jobs a photography booking
            system has to do. Our guide to{" "}
            <BlogLink slug="scheduling-app-drive-time-real-estate-photographers">
              scheduling apps that account for drive time
            </BlogLink>{" "}
            explains why fixed buffers break down on location work.
          </p>
        </>
      ),
    },
    {
      id: "calendly-pricing",
      title: "How much does Calendly cost?",
      tocLabel: "Calendly pricing",
      body: () => (
        <>
          <p>
            From Calendly&apos;s <Ext href={CALENDLY_PRICING}>pricing page</Ext>:
          </p>
          <ul>
            <li>
              <strong>Free:</strong> 1 event type, 1 calendar connection, one-on-one scheduling and a customizable
              booking page.
            </li>
            <li>
              <strong>Standard:</strong> $10 a seat a month billed yearly. Unlimited event types, up to 6 calendars,
              automations and reminders, and Stripe and PayPal payments.
            </li>
            <li>
              <strong>Teams:</strong> $16 a seat a month billed yearly, adding team features and lead routing forms.
            </li>
            <li>
              <strong>Enterprise:</strong> from $15,000 a year with a 50-seat minimum.
            </li>
          </ul>
          <p>
            Monthly billing costs more; the page shows savings of up to 20% for paying yearly. New accounts get a 14-day
            trial and drop to the free tier after it. Text message reminders are sent through Automations on paid
            plans, and invitees must opt in to receive them (<Ext href={CALENDLY_TEXTS}>Calendly text help</Ext>).
          </p>
        </>
      ),
    },
    {
      id: "what-to-look-for",
      title: "What should a photographer's booking tool do that Calendly doesn't?",
      tocLabel: "What to look for",
      body: () => (
        <>
          <p>Use this checklist to judge any Calendly alternative, whatever kind of photography you do.</p>
          <Steps
            items={[
              {
                title: "Book a service, not a block of time",
                body: "The client picks what they want shot, and the appointment length and price follow from it.",
              },
              {
                title: "Show a price before the time",
                body: "An instant estimate with add-ons and travel cuts most of the emails that start with 'how much?'",
              },
              {
                title: "Plan around travel",
                body: "For location work, open times should account for drive time from the previous shoot and to the next one.",
              },
              {
                title: "Take a deposit or payment where it fits",
                body: "Session photographers usually want a retainer at booking. Listing photographers usually want payment before download.",
              },
              {
                title: "Carry on after the booking",
                body: "The job should continue into reminders, delivery and the final invoice without retyping the client's details.",
              },
            ]}
          />
          <p>
            For a full setup walkthrough, see how to{" "}
            <BlogLink slug="set-up-booking-system-real-estate-photography">
              set up a booking system for real estate photography
            </BlogLink>
            .
          </p>
        </>
      ),
    },
    {
      id: "alternatives-compared",
      title: "Which Calendly alternatives work best for photographers?",
      tocLabel: "The alternatives",
      body: (ctx) => (
        <>
          <ComparisonTable
            caption="Calendly and 5 alternatives for photographers, from each vendor's official pages, checked 16 December 2026"
            columns={["Tool", "Starting price", "Books by service", "Travel or drive time", "Delivery"]}
            rows={[
              ["Calendly", "Free; Standard $10/seat/mo yearly", <No key="c1">Event types by length</No>, <No key="c2">Fixed buffers</No>, <No key="c3" />],
              ["Acuity Scheduling", "$16/mo yearly ($20 monthly)", <Yes key="a1">Appointment types, packages</Yes>, <No key="a2">Fixed padding</No>, <No key="a3" />],
              ["Square Appointments", "Free per location; Plus $49/mo", <Yes key="s1">Services with prices</Yes>, <No key="s2">Not listed</No>, <No key="s3" />],
              ["Pixieset Studio Manager", "Free; Plus $12/mo yearly", <Yes key="p1">Session types</Yes>, <No key="p2">Not listed</No>, <Yes key="p3">With Client Gallery</Yes>],
              ["Tonomo", "$140/mo", <Yes key="t1">Services, square footage</Yes>, <Yes key="t2">Live traffic, travel fees</Yes>, <Yes key="t3">Pay to unlock</Yes>],
              [
                "ShootPortal (ours)",
                ctx.studioMonthly ? `${ctx.studioMonthly}/mo, one plan` : "One flat plan",
                <Yes key="sp1">Services and add-ons</Yes>,
                <Yes key="sp2">Drive time and travel fees</Yes>,
                <Yes key="sp3">Pay to unlock</Yes>,
              ],
            ]}
            note={
              <>
                Sources: <Ext href={CALENDLY_PRICING}>Calendly</Ext>, <Ext href={ACUITY_PRICING}>Acuity</Ext>,{" "}
                <Ext href={SQUARE_PRICING}>Square Appointments</Ext>, <Ext href={PIXIESET_STUDIO}>Pixieset Studio Manager</Ext>,{" "}
                <Ext href={TONOMO_PRICING}>Tonomo</Ext>.
              </>
            }
          />

          <h3>1. Acuity Scheduling: best for session photographers who want packages</h3>
          <p>
            Acuity is the closest step up from Calendly. Every plan includes unlimited services, payments through
            Stripe, Square, PayPal and Venmo, email reminders, custom client forms and automatic time zone conversion.
            Standard adds text reminders, a waitlist, packages with payment plans, memberships and gift certificates.
            Plans are Starter $16, Standard $27 and Premium $55 a month billed annually ($20, $34 and $69 monthly), with
            a 7-day trial and no card, per Acuity&apos;s <Ext href={ACUITY_PRICING}>pricing page</Ext>.
          </p>
          <p>
            Its padding before or after appointments is fixed per appointment type, and Acuity&apos;s{" "}
            <Ext href={ACUITY_PADDING}>padding help</Ext> notes it isn&apos;t sent to synced calendars. Fine for a studio;
            limited for a photographer driving between houses. We compare it head to head in{" "}
            <BlogLink slug="acuity-vs-calendly-photographers">Acuity vs Calendly for photographers</BlogLink>.
          </p>

          <h3>2. Square Appointments: best for studios that take payments in person</h3>
          <p>
            Square Appointments has a free plan per location with an online booking site, appointment reminders and
            unlimited staff calendars. Plus ($49 a month per location) adds <BlogLink slug="photography-deposit-and-cancellation-policy">cancellation policies</BlogLink>, no-show fees,
            multi-staff booking and a waitlist; Premium is $149. Online card payments are 3.3% + 30¢ on Free and 2.9% +
            30¢ on paid plans, per Square&apos;s <Ext href={SQUARE_PRICING}>pricing page</Ext>. It suits a studio with a
            card reader at the desk more than a photographer who drives to every job.
          </p>

          <h3>3. Pixieset Studio Manager: best if your galleries are on Pixieset</h3>
          <p>
            Studio Manager books by session type and keeps invoices, contracts with e-signatures and questionnaires next
            to your Pixieset galleries. The free plan has basic booking and 1 session type; Plus ($12 a month billed
            annually) adds a booking site, intake forms and waitlists; Pro ($18) adds booking reminders and retainers
            at booking, per the <Ext href={PIXIESET_STUDIO}>Studio Manager pricing page</Ext>. Our{" "}
            <BlogLink slug="pixieset-pricing">Pixieset pricing breakdown</BlogLink> shows when the Suite bundle is
            cheaper.
          </p>

          <h3>4. Tonomo: best for real estate media teams</h3>
          <p>
            Tonomo is ordering and dispatch for real estate media businesses. Agents book services priced by square
            footage, and its <Ext href={TONOMO_SCHEDULING}>scheduling page</Ext> describes auto-assignment by skills and
            service area, travel time with real-time traffic, calculated travel fees and two-way Google Calendar sync.
            It is $140 a month for 200 listings a year with one photographer, or $250 for 425 listings with unlimited
            photographers. Read our full <BlogLink slug="tonomo-review">Tonomo review</BlogLink>.
          </p>

          <h3>5. ShootPortal: best for real estate, drone and video photographers who want booking, delivery and payment in one</h3>
          <p>
            ShootPortal is our product. Clients send a request from your website with the property address and the
            services they want, and see a preliminary estimate from your prices, including a travel fee calculated from
            real driving miles. With Instant Booking on, they then pick an open time that already accounts for your
            working hours, service lengths, buffers, existing shoots, Google or Outlook busy times and the drive between
            shoots. The same project carries on to delivery and payment.
          </p>
        </>
      ),
    },
    {
      id: "yearly-cost",
      title: "What does each Calendly alternative cost per year?",
      tocLabel: "Yearly cost",
      body: (ctx) => (
        <>
          <p>
            Monthly prices hide the real comparison, because some tools bill per seat, some per location and some per
            listing. Here is the entry plan of each tool for one photographer over a year, billed yearly where that is
            offered, before payment processing.
          </p>
          <ComparisonTable
            caption="Entry-level yearly software cost for one photographer, from each vendor's pricing page"
            columns={["Tool", "Entry plan", "Yearly cost", "What changes the price"]}
            rows={[
              ["Calendly", "Standard, 1 seat", "$120", "Each extra person is another seat"],
              ["Acuity Scheduling", "Starter, 1 calendar", "$192", "Standard ($324) for text reminders, packages and up to 6 calendars"],
              ["Square Appointments", "Free, 1 location", "$0", "Plus ($588) for no-show fees and waitlist; card fees per payment"],
              ["Pixieset Studio Manager", "Plus", "$144", "Pro ($216) for booking reminders and retainers at booking"],
              ["Tonomo", "$140 plan", "$1,680", "200 listings a year and 1 photographer; $250 plan beyond that"],
              [
                "ShootPortal (ours)",
                "One plan",
                ctx.studioMonthly ? `${ctx.studioMonthly} a month` : "One flat monthly plan",
                "Nothing: no seat, listing or location charges; staff accounts are free",
              ],
            ]}
            note="Yearly costs are each listed monthly price multiplied by 12. Processing fees are charged by your payment processor and not included."
          />
          <p>
            The cheapest tool is not always the cheapest outcome. A scheduler that saves $10 a month but leaves you to
            quote travel by email, chase the balance and send a separate delivery link costs you time on every job. Our
            guide to{" "}
            <BlogLink slug="collect-deposits-online-photographers">collecting deposits online</BlogLink> covers the
            payment side, wherever you book.
          </p>
        </>
      ),
    },
    {
      id: "shootportal-vs-calendly",
      title: "How does ShootPortal's booking compare with Calendly?",
      tocLabel: "ShootPortal vs Calendly",
      body: (ctx) => (
        <>
          <ComparisonTable
            caption="Calendly vs ShootPortal for booking shoots, checked 16 December 2026"
            columns={["", "Calendly", "ShootPortal"]}
            highlightColumn={2}
            rows={[
              ["What the client books", "An event type of a set length", "One or more services from your catalog, with add-ons"],
              ["Price shown before booking", "A price set on the event type, if any", "Preliminary estimate including travel"],
              ["Property address", "Optional location question", "Required, with U.S. address lookup"],
              ["Time between bookings", "Fixed buffer per event type", "Drive time from Google route data (no live traffic) plus a safety margin you set"],
              ["Double-booking protection", "Connected calendars", "Calendar busy times, existing shoots and a 10-minute hold while the client picks"],
              ["Booking without a request", "Yes, straight from the link", "No: the client sends a request first, then picks a time"],
              ["Reminders", "Email; text on paid plans", "Email 2, 12, 24 or 48 hours before; no SMS"],
              ["Payment", "Stripe or PayPal at booking", "Deposit on approval of the estimate; final balance before download"],
              ["After the shoot", "Nothing", "Delivery, video review, invoices and payment on the same project"],
              ["Price", "Free, or $10/seat/mo yearly", ctx.studioMonthly ? `${ctx.studioMonthly}/mo, staff accounts free` : "One flat plan, staff accounts free"],
            ]}
            note={
              <>
                Calendly facts from its <Ext href={CALENDLY_PRICING}>pricing</Ext>, <Ext href={CALENDLY_BUFFERS}>buffer</Ext>{" "}
                and <Ext href={CALENDLY_QUESTIONS}>booking question</Ext> help pages. See the{" "}
                <SiteLink href="/photography-booking-software">photography booking software</SiteLink> page for how
                ShootPortal booking works.
              </>
            }
          />
          <h3>Where Calendly is better</h3>
          <ul>
            <li>It has a free plan. ShootPortal has a free trial, then one paid plan.</li>
            <li>Anyone can book straight from a link with no request step, which is right for calls and consults.</li>
            <li>It can send text reminders on paid plans. ShootPortal sends email and in-app notifications only.</li>
            <li>It works anywhere. ShootPortal&apos;s address lookup and travel pricing cover U.S. addresses.</li>
          </ul>
          <h3>Where ShootPortal is better for shoots</h3>
          <ul>
            <li>The client books a service with a price, not an empty block of time.</li>
            <li>Travel is priced per mile or by distance tiers from real driving miles, with a maximum above which you quote by hand.</li>
            <li>Open times account for driving from the previous shoot and to the next.</li>
            <li>With a team, each start time goes to the best-fit photographer by distance, workload and service fit.</li>
            <li>The booking flows into delivery with MLS-size and full-size downloads, locked until paid if you choose.</li>
          </ul>
          <InlineCta
            title="Let agents book a priced shoot that fits your drive"
            body={
              <>
                Clients request the services they want, see an estimate with travel included, and pick a time that
                accounts for the drive from your last shoot.
              </>
            }
            trialDays={ctx.trialDays}
          />
        </>
      ),
    },
    {
      id: "which-to-choose",
      title: "Which Calendly alternative should you choose?",
      tocLabel: "Which to choose",
      body: () => (
        <>
          <PickGrid
            items={[
              {
                who: "Consultations and discovery calls",
                pick: "Keep Calendly",
                why: "Free, familiar and built for exactly this. Many photographers keep it for calls alongside a shoot booking tool.",
              },
              {
                who: "Portrait, family and headshot sessions",
                pick: "Acuity Scheduling",
                why: "Appointment types, packages, intake forms and payments at booking, with text reminders on Standard.",
              },
              {
                who: "Galleries already on Pixieset",
                pick: "Pixieset Studio Manager",
                why: "Session booking, contracts and invoices next to the galleries you already deliver in.",
              },
              {
                who: "Studio with walk-ins and a card reader",
                pick: "Square Appointments",
                why: "Free per location, with no-show fees and waitlists on Plus.",
              },
              {
                who: "Real estate media teams, several shooters",
                pick: "Tonomo or ShootPortal",
                why: "Both assign shoots across a team and plan around travel. Tonomo adds live traffic and two-way calendar sync; ShootPortal has no listing cap.",
              },
              {
                who: "Solo real estate, drone or video photographer",
                pick: "ShootPortal",
                why: "Request, estimate with travel, drive-time booking, delivery and payment in one place for one flat price.",
              },
            ]}
          />
          <p>
            For a wider look at tools built for listing work, see our roundup of{" "}
            <BlogLink slug="best-real-estate-photography-booking-software">
              real estate photography booking software
            </BlogLink>
            .
          </p>
        </>
      ),
    },
    {
      id: "switching-from-calendly",
      title: "How do you switch from Calendly without losing bookings?",
      tocLabel: "Switching from Calendly",
      body: (ctx) => (
        <>
          <Steps
            items={[
              {
                title: "List what clients actually book",
                body: "Turn each Calendly event type into a service with a price and a realistic on-site length, plus the add-ons people ask for by email.",
              },
              {
                title: "Set your travel rules",
                body: "Decide on free miles and a per-mile rate or distance tiers. Our travel fee calculator helps you pick numbers.",
              },
              {
                title: "Set working hours and buffers",
                body: "Add minimum notice, start-time steps, a safety margin for traffic and a maximum number of shoots a day.",
              },
              {
                title: "Swap the link for shoots only",
                body: "Replace the Calendly link on your website and email signature with your booking page. Keep Calendly for calls if you use it for those.",
              },
              {
                title: "Honor existing bookings",
                body: "Leave shoots already booked in Calendly where they are, and add them to your new calendar by hand so drive time is planned around them.",
              },
            ]}
          />
          <Callout tone="tip" title="Price travel before you switch">
            <p>
              The <SiteLink href="/tools/photography-travel-fee-calculator">photography travel fee calculator</SiteLink>{" "}
              shows what a per-mile or tiered fee would add to jobs at different distances, so the first estimate your
              new booking page sends is right.
            </p>
          </Callout>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Send your next shoot request through a booking page that knows your services"
            body={
              <>
                Add your services and travel fee, turn on Instant Booking, and let your next client pick a priced shoot
                at a time that fits your route. No card to start.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    faq(
      "Is Calendly good for photographers?",
      "Calendly is good for booking calls and consultations. For booking shoots it is limited, because it schedules a block of time rather than a priced service at an address, and its fixed buffers don't account for how far apart shoots are.",
    ),
    faq(
      "How much does Calendly cost for photographers?",
      "Calendly's free plan includes 1 event type and 1 calendar connection. Standard is $10 a seat a month billed yearly and adds unlimited event types, reminders and Stripe or PayPal payments. Teams is $16 a seat a month billed yearly.",
    ),
    faq(
      "Can Calendly take payments for photo sessions?",
      "Yes, on paid plans. Calendly's Standard plan connects Stripe and PayPal so clients pay when they book. It charges a fixed price per event type, so add-ons and travel still need a separate invoice.",
    ),
    faq(
      "Can Calendly add travel time between photo shoots?",
      "Only as a fixed buffer before or after each event type. Calendly doesn't calculate drive time from the client's address, so a 30-minute buffer is the same whether the next shoot is 2 miles or 40 miles away.",
    ),
    faq(
      "What is the best Calendly alternative for real estate photographers?",
      "A tool built for listing work, such as ShootPortal or Tonomo, which quote by service, price travel by distance and plan open times around the drive between shoots. ShootPortal is our product; Tonomo is the stronger pick for large teams that need two-way calendar sync.",
    ),
    faq(
      "Can I use Calendly and a photography booking tool together?",
      "Yes. Many photographers keep Calendly for discovery calls and consultations and send shoot bookings to a tool that knows their services, prices and travel.",
    ),
  ],
  related: ["acuity-vs-calendly-photographers", "best-real-estate-photography-booking-software", "set-up-booking-system-real-estate-photography"],
  cta: {
    title: "Let clients book a priced shoot that fits your drive",
    body: "Clients pick services, see an estimate with travel included, and choose a time that accounts for driving between shoots. Delivery and payment follow on the same project.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, ComparisonTable, Ext, Figure, SiteLink } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

const CALENDLY_BUFFERS = "https://calendly.com/help/how-to-use-buffers";
const GOOGLE_ROUTES = "https://developers.google.com/maps/documentation/routes/config_trade_offs";

export const article: BlogArticle = {
  slug: "scheduling-app-drive-time-real-estate-photographers",
  title: "Is There a Scheduling App for Real Estate Photographers That Accounts for Drive Time?",
  seoTitle: "Scheduling App for Real Estate Photographers With Drive Time",
  description:
    "Yes. Drive-time-aware scheduling apps check real driving time between listings, not just open calendar slots. See how it works and what to look for in one.",
  excerpt:
    "Yes, and it is the feature that separates a real estate photography scheduler from a generic booking page. Here is how drive-time-aware scheduling decides which times to offer, what to check before you pick an app, and how ShootPortal does it.",
  category: "answers",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "scheduling app for real estate photographers",
  secondaryKeywords: [
    "scheduling app that accounts for drive time",
    "real estate photography scheduling software",
    "booking app with travel time between appointments",
    "drive time between shoots",
    "photographer scheduling with travel time",
    "best scheduling tool for real estate photographers",
  ],
  readingMinutes: 4,
  cover: {
    variant: "calendar",
    tint: "teal",
    label: "Quick Answer",
    alt: "Illustration of a calendar with time slots on a teal background",
  },
  quickAnswer: {
    heading: "Is there a scheduling app that accounts for drive time?",
    points: [
      <>
        <strong>Yes.</strong> Booking tools built for location work, such as ShootPortal, offer only the times you can
        actually reach from your previous shoot.
      </>,
      <>
        <strong>How it works:</strong> the app looks up the real driving time between listing addresses, adds your
        buffers and a safety margin, and hides any slot you couldn&apos;t make.
      </>,
      <>
        <strong>Generic schedulers use fixed buffers:</strong> the same gap after every appointment, whether the next
        house is 5 minutes away or 50.
      </>,
      <>
        <strong>Also check:</strong> your first drive of the day, calendar sync, slot holds and travel fees by distance.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Yes. A <strong>scheduling app for real estate photographers</strong> can account for drive time: it looks up
        the driving time between your shoots and only offers an agent the times you can actually make. A generic
        booking page only checks whether 2pm is empty on your calendar, which is how photographers end up booked on
        opposite sides of the county back to back.
      </p>
      <p>
        Below is how drive-time-aware scheduling works, what to check before you pick an app, and how ShootPortal
        handles it.
      </p>
    </>
  ),
  sections: [
    {
      id: "how-it-works",
      title: "How does drive-time-aware scheduling work?",
      tocLabel: "How it works",
      body: () => (
        <>
          <p>
            When an agent opens your booking page, the app tests each possible start time against a few rules. A time
            is only shown if it passes all of them:
          </p>
          <ul>
            <li>
              <strong>Working hours and notice:</strong> inside your hours for that day, after your minimum notice and
              within your booking window.
            </li>
            <li>
              <strong>Shoot length and buffers:</strong> the services&apos; combined duration, plus setup time and
              buffers before and after.
            </li>
            <li>
              <strong>Drive in and drive out:</strong> enough time to drive from the previous shoot to this listing, and
              from this listing to the next one, using a driving route between the two addresses.
            </li>
            <li>
              <strong>Your other calendars:</strong> personal events from a synced calendar block time too.
            </li>
          </ul>
          <p>
            <BlogLink slug="calendly-alternatives-for-photographers">Generic schedulers</BlogLink> handle travel with a fixed buffer instead. Calendly&apos;s{" "}
            <Ext href={CALENDLY_BUFFERS}>help article on buffers</Ext> describes them as short breaks before or after a
            meeting, and lists travel as one use, but a buffer is a set amount of time per event type. It can&apos;t
            know that today&apos;s second listing is 40 minutes from the first.
          </p>
        </>
      ),
    },
    {
      id: "what-to-look-for",
      title: "What should a real estate photography scheduling app check?",
      tocLabel: "What to look for",
      body: () => (
        <>
          <ComparisonTable
            caption="Checklist: drive-time features in a real estate photography scheduling app"
            columns={["Feature", "Why it matters"]}
            rows={[
              ["Real driving time between addresses", "Straight-line distance misses rivers, bridges and highways"],
              ["A safety margin on top", "Most route lookups don't include live traffic"],
              ["First drive of the day from your base", "So a 9am shoot an hour away isn't offered at 9am"],
              ["Drive to the next shoot, not just from the last", "A new booking can't make you late for a later one"],
              ["Calendar sync both ways", "Personal events block booking; shoots appear on your phone"],
              ["Short holds on a chosen time", "Two agents can't grab the same slot at once"],
              ["Travel fees by driving distance", "The quote matches the drive the schedule planned"],
            ]}
          />
          <p>
            The traffic point matters. Google&apos;s Routes API documentation explains that{" "}
            <Ext href={GOOGLE_ROUTES}>traffic-unaware routes</Ext> ignore current traffic conditions, while
            traffic-aware routes are slower to calculate and billed at a higher rate. Apps that use the cheaper, cached
            lookup should add a margin for traffic. Charging for the drive is a separate setting: a published{" "}
            <SiteLink href="/glossary#travel-fee">travel fee</SiteLink> by distance tier or per mile keeps long trips
            profitable. Our guide to{" "}
            <BlogLink slug="best-real-estate-photography-booking-software">real estate photography booking software</BlogLink>{" "}
            compares the tools on these points.
          </p>
          <p>
            For the day-to-day routine, see how to <BlogLink slug="schedule-back-to-back-real-estate-shoots">schedule back-to-back real estate shoots</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "shootportal",
      title: "How does ShootPortal schedule around drive time?",
      tocLabel: "In ShootPortal",
      body: (ctx) => (
        <>
          <p>
            ShootPortal&apos;s Instant Booking offers clients only open times that already account for your working
            hours, <BlogLink slug="how-long-real-estate-photo-shoot">service lengths</BlogLink>, buffers, existing shoots, connected calendar busy times and the drive between
            shoots. Drive times come from Google&apos;s Routes API, cached per address pair, with a safety margin you
            set (10 minutes by default). You choose whether the first drive of the day starts before or within your
            working hours.
          </p>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: after requesting a shoot, the client sees the instant estimate and picks an open time that already accounts for drive time.">
            <AppScreen view="booking-times" />
          </Figure>
          <ProductCallout title="Let agents book only the times you can actually drive to" href="/signup" linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}>
            <p>
              Set booking to off, optional or required. A chosen time is held for 10 minutes so two clients can&apos;t
              book it, the calendar shows the drive between shoots, and confirmed shoots are sent to Google Calendar or Outlook,
              whose busy times block booking. The same request quotes travel by driving distance.
            </p>
          </ProductCallout>
          <p>
            See the full <SiteLink href="/photography-booking-software">photography booking software</SiteLink> page,
            and once the shoot is done, read{" "}
            <BlogLink slug="fastest-way-to-deliver-real-estate-photos">the fastest way to deliver real estate photos</BlogLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Does Calendly account for drive time between appointments?",
      answerText:
        "Not automatically. Calendly lets you add fixed buffers before or after an event type, and its help center lists travel as one use, but the buffer is the same length every time. It doesn't look up the driving time between two appointment addresses.",
      answer: (
        <p>
          Not automatically. <BlogLink slug="acuity-vs-calendly-photographers">Calendly</BlogLink> lets you add fixed buffers before or after an event type, and its help center
          lists travel as one use, but the buffer is the same length every time. It doesn&apos;t look up the driving
          time between two appointment addresses.
        </p>
      ),
    },
    {
      question: "Does drive-time scheduling include traffic?",
      answerText:
        "It depends on the app. ShootPortal uses typical (traffic-unaware) driving times from Google and adds a safety margin you set, 10 minutes by default, to cover traffic. If you work in a city with heavy rush hours, raise the margin.",
      answer: (
        <p>
          It depends on the app. ShootPortal uses typical (traffic-unaware) driving times from Google and adds a safety
          margin you set, 10 minutes by default, to cover traffic. If you work in a city with heavy rush hours, raise
          the margin.
        </p>
      ),
    },
    {
      question: "Can I still book a shoot by hand if the app says there isn't enough drive time?",
      answerText:
        "In ShootPortal, yes. Owners can override a conflict when scheduling a shoot themselves, and the reason is logged. You can also offer a client up to 3 checked times to choose from instead of opening your whole calendar.",
      answer: (
        <p>
          In ShootPortal, yes. Owners can override a conflict when scheduling a shoot themselves, and the reason is
          logged. You can also offer a client up to 3 checked times to choose from instead of opening your whole
          calendar.
        </p>
      ),
    },
    {
      question: "Does it work for a team of photographers?",
      answerText:
        "Yes. In ShootPortal each photographer has their own availability, and booking offers the best combined times across the team, with drive time checked from that photographer's own schedule.",
      answer: (
        <p>
          Yes. In ShootPortal each photographer has their own availability, and booking offers the best combined times
          across the team, with drive time checked from that photographer&apos;s own schedule.
         See how to <BlogLink slug="manage-multiple-photographers-one-account">manage multiple photographers</BlogLink> under one account.</p>
      ),
    },
  ],
  related: [
    "best-real-estate-photography-booking-software",
    "fastest-way-to-deliver-real-estate-photos",
    "real-estate-photography-automation",
  ],
  cta: {
    title: "Book shoots around real drive time",
    body: "Agents pick from times you can actually reach, the quote adds travel by driving distance, and the shoot lands on your synced calendar. Clients never need an account.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

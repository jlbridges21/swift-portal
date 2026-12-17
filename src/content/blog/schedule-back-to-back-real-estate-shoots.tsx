import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, ComparisonTable, Ext, Figure, SiteLink } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

const MAPS_DEPART = "https://support.google.com/maps/answer/144339";
const NWS_TWILIGHT = "https://www.weather.gov/lmk/twilight-types";
const NOAA_SOLCALC = "https://gml.noaa.gov/grad/solcalc/";

export const article: BlogArticle = {
  slug: "schedule-back-to-back-real-estate-shoots",
  title: "How Do I Schedule Back-to-Back Real Estate Shoots Without Running Late?",
  seoTitle: "Schedule Back-to-Back Real Estate Shoots and Stay on Time",
  description:
    "Cluster shoots by area, size each slot to the home, and add a buffer plus real drive time between listings. See a sample 4-shoot day and what to do when late.",
  excerpt:
    "Group the day's shoots by area, size each slot to the home, and leave a buffer plus the real drive time between listings. Here is a sample four-shoot day, where twilight fits, how to keep agents updated, and what to do when you're running late anyway.",
  category: "answers",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "schedule back-to-back real estate shoots",
  secondaryKeywords: [
    "back to back real estate photo shoots",
    "how many real estate shoots per day",
    "real estate photography daily schedule",
    "buffer time between photo shoots",
    "running late to a real estate shoot",
    "real estate photographer day plan",
  ],
  readingMinutes: 4,
  cover: {
    variant: "calendar",
    tint: "amber",
    label: "Quick Answer",
    alt: "Illustration of a calendar with time slots on an amber background",
  },
  quickAnswer: {
    heading: "How do I schedule back-to-back shoots without running late?",
    points: [
      <>
        <strong>Cluster by area:</strong> one part of town per morning or afternoon.
      </>,
      <>
        <strong>Size the slot to the home:</strong> a studio and a large home are not the same hour.
      </>,
      <>
        <strong>Drive time plus a buffer</strong> between every pair of shoots, checked at the time of day you&apos;ll
        drive.
      </>,
      <>
        <strong>Protect the ends of the day:</strong> a realistic first drive, and twilight timed from sunset.
      </>,
      <>
        <strong>Tell the next agent early</strong> if you&apos;re slipping, with a new arrival time.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        To <strong>schedule back-to-back real estate shoots</strong> without running late, group the day&apos;s listings
        by area, size each slot to the home, and leave real drive time plus a buffer between every pair. Most late
        arrivals come from a slot that was too short for the house or a drive that was guessed, not from the shoot
        itself.
      </p>
      <p>Here is the workflow, a sample day, and what to do when the day slips anyway.</p>
    </>
  ),
  sections: [
    {
      id: "build-the-day",
      title: "How should I plan a day of back-to-back shoots?",
      tocLabel: "Plan the day",
      body: () => (
        <>
          <ul>
            <li>
              <strong>Cluster by area.</strong> Offer agents in one part of your market the morning and another the
              afternoon. Two shoots 10 minutes apart are worth more than one 40 minutes away.
            </li>
            <li>
              <strong>Size the slot to the home.</strong> Time your last ten shoots and set slot lengths by{" "}
              <BlogLink slug="how-long-real-estate-photo-shoot">home size and services</BlogLink>. Add time for drone, video and occupied homes that need tidying. A{" "}
              <SiteLink href="/resources/real-estate-photography-shot-list">real estate photography shot list</SiteLink>{" "}
              keeps the shoot itself predictable.
            </li>
            <li>
              <strong>Drive time plus a buffer.</strong> Check each drive at the hour you&apos;ll actually leave: Google
              Maps lets you <Ext href={MAPS_DEPART}>set a Depart at time</Ext> for directions. Then add 10 to 15
              minutes for parking, gear and a seller who wants to chat.
            </li>
            <li>
              <strong>Protect the first and last shoot.</strong> Count the drive from home before the first slot, and
              don&apos;t put the biggest home last when you&apos;re most likely to be behind.
            </li>
            <li>
              <strong>Time twilight from sunset.</strong> Civil twilight ends when the sun is{" "}
              <Ext href={NWS_TWILIGHT}>6 degrees below the horizon</Ext>, according to the National Weather Service.
              Look up the date&apos;s sunset with the <Ext href={NOAA_SOLCALC}>NOAA solar calculator</Ext> and arrive
              well before it to set up.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "sample-day",
      title: "What does a realistic back-to-back day look like?",
      tocLabel: "Sample day",
      body: () => (
        <>
          <p>
            An example day with four listings in two areas. Your own slot lengths and drives will differ; the structure
            is what matters.
          </p>
          <ComparisonTable
            caption="Example schedule: four real estate shoots in one day"
            columns={["Time", "What", "Why it's planned this way"]}
            rows={[
              ["8:15", "Leave home", "First drive counted before the first slot"],
              ["9:00 to 10:15", "Shoot 1: 3-bed home, photos and drone", "Biggest job first, while the day is on time"],
              ["10:15 to 10:45", "Drive 15 min plus buffer", "Same area as shoot 2"],
              ["10:45 to 11:45", "Shoot 2: condo, photos", "Short slot for a small unit"],
              ["11:45 to 1:15", "Lunch, then drive 35 min to area B", "Lunch absorbs morning overruns"],
              ["1:15 to 2:30", "Shoot 3: 4-bed home, photos", "Afternoon cluster starts"],
              ["2:30 to 3:00", "Drive 10 min plus buffer", "Short hop within area B"],
              ["3:00 to 4:00", "Shoot 4: townhouse, photos", "Last daylight shoot ends well before twilight"],
            ]}
          />
          <p>
            If the day has a <BlogLink slug="twilight-real-estate-photography">twilight shoot</BlogLink>, book it in the same area as the last daylight listing and leave the gap
            before it open. It&apos;s also your recovery time.
          </p>
        </>
      ),
    },
    {
      id: "running-late",
      title: "What should I do when I'm running late?",
      tocLabel: "Running late",
      body: () => (
        <>
          <p>
            Tell the next agent as soon as you know, not when you&apos;re already late, and give a specific arrival time
            rather than &quot;a few minutes&quot;. If the slip is big, ask whether they want you to keep the time with a
            shorter shoot or move it. On a team, hand the next shoot to a nearby photographer if you can; see{" "}
            <BlogLink slug="manage-multiple-photographers-one-account">how to manage multiple photographers</BlogLink>{" "}
            under one account. Note what caused it. If the same kind of home keeps running over, lengthen that
            slot type instead of rushing it.
          </p>
        </>
      ),
    },
    {
      id: "software",
      title: "Can software enforce the schedule for me?",
      tocLabel: "Let software enforce it",
      body: (ctx) => (
        <>
          <p>
            Yes, if agents book themselves. A{" "}
            <BlogLink slug="scheduling-app-drive-time-real-estate-photographers">scheduling app for real estate photographers</BlogLink>{" "}
            can apply the rules above to every booking, so nobody can grab a slot you couldn&apos;t make.
          </p>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: the client picks an open time that already accounts for drive time.">
            <AppScreen view="booking-times" />
          </Figure>
          <ProductCallout
            title="Offer agents only the times your day can absorb"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              ShootPortal&apos;s Instant Booking sizes each slot from your services&apos; durations plus setup time, adds
              buffers before and after, checks real driving time to and from neighboring shoots (typical road times, not live traffic) with a safety
              margin (10 minutes by default), and can cap <SiteLink href="/tools/shoots-per-day-calculator">shoots per day</SiteLink>. A reminder goes to the client and photographer
              2, 12, 24 or 48 hours before, whichever you choose.
            </p>
          </ProductCallout>
          <p>
            Read more about <SiteLink href="/photography-booking-software">photography booking software</SiteLink>, or
            set up the rest of your system with{" "}
            <BlogLink slug="set-up-booking-system-real-estate-photography">how to set up a booking system for real estate photography</BlogLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How many real estate shoots can I do in a day?",
      answerText:
        "It depends on home sizes, services and drive times. Add up your real slot lengths, drives and buffers for a typical day in your market, and leave time to edit if you deliver the same evening.",
      answer: (
        <p>
          It depends on home sizes, services and drive times. Add up your real slot lengths, drives and buffers for a
          typical day in your market, and leave time to edit if you deliver the same evening.
        </p>
      ),
    },
    {
      question: "How much buffer should I leave between shoots?",
      answerText:
        "On top of the drive itself, start with 10 to 15 minutes for parking, gear and walk-throughs, then adjust from your own records. Raise it if you work in heavy traffic or often run over.",
      answer: (
        <p>
          On top of the drive itself, start with 10 to 15 minutes for parking, gear and walk-throughs, then adjust from your own records.
          Raise it if you work in heavy traffic or often run over.
        </p>
      ),
    },
    {
      question: "Should I tell agents the exact shoot length?",
      answerText:
        "Give a time window, such as arrival at 9:00 and done by about 10:15. It sets expectations for the seller and gives you room if the home needs more prep.",
      answer: (
        <p>
          Give a time window, such as arrival at 9:00 and done by about 10:15. It sets expectations for the seller and
          gives you room if the home needs more{" "}
          <BlogLink slug="how-to-prepare-home-for-real-estate-photos">prep</BlogLink>.
        </p>
      ),
    },
    {
      question: "What if an agent asks for a time that breaks my plan?",
      answerText:
        "Offer two or three times that fit instead of saying yes. In ShootPortal you can send a client up to 3 checked times to choose from, and owners can override a conflict with a logged reason when it's worth it.",
      answer: (
        <p>
          Offer two or three times that fit instead of saying yes. In ShootPortal you can send a client up to 3 checked
          times to choose from, and owners can override a conflict with a logged reason when it&apos;s worth it.
        </p>
      ),
    },
  ],
  related: [
    "scheduling-app-drive-time-real-estate-photographers",
    "set-up-booking-system-real-estate-photography",
    "manage-multiple-photographers-one-account",
  ],
  cta: {
    title: "Stop booking shoots you can't reach on time",
    body: "Agents pick from times that already include your shoot length, buffers and the real drive between listings, and reminders go out before every shoot.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

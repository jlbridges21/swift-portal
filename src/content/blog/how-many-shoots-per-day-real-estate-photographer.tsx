import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, Figure, SiteLink, Steps } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

const PFRE = "https://photographyforrealestate.net/how-long-shoot-average-house/";
const ROUTES_TRAFFIC = "https://developers.google.com/maps/documentation/routes/config_trade_offs";
const CFR_107_29 = "https://www.law.cornell.edu/cfr/text/14/107.29";
const IRS_MILEAGE = "https://www.irs.gov/tax-professionals/standard-mileage-rates";

export const article: BlogArticle = {
  slug: "how-many-shoots-per-day-real-estate-photographer",
  title: "How many shoots per day can a real estate photographer do?",
  seoTitle: "How many shoots per day? The real estate photographer math",
  description:
    "PFRE puts an average home at about 1.5 hours, so 4 shoots fit a 10-hour day with drives and buffers. See the formula, a drive-time table and the editing cap.",
  excerpt:
    "The number of real estate shoots you can do in a day is set by three things: time on site, drive time between properties and the buffers you keep. Then editing decides whether you can repeat it tomorrow. Here is the formula, a ready-made table and how to make your booking calendar enforce the limit.",
  category: "business-automation",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-18",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "how many shoots per day",
  secondaryKeywords: [
    "how many real estate shoots per day",
    "real estate photographer shoots per day",
    "how many houses can a photographer shoot in a day",
    "real estate photography daily schedule",
    "max shoots per day",
    "real estate photography capacity",
    "drive time between shoots",
  ],
  readingMinutes: 7,
  cover: {
    variant: "calendar",
    tint: "teal",
    label: "Guide",
    alt: "Illustration of a booking calendar on a teal background",
  },
  quickAnswer: {
    heading: "How many real estate shoots fit in one day?",
    points: [
      <>
        <strong>About 4</strong> for average homes (around 90 minutes each) with 20 to 40 minute drives in a 10-hour
        day.
      </>,
      <>
        <strong>5 or 6</strong> for small condos close together; <strong>3</strong> for large homes or long drives.
      </>,
      <>
        <strong>Formula:</strong> shoots = (working minutes + drive) / (shoot + buffer + drive), rounded down.
      </>,
      <>
        <strong>Editing is the real cap:</strong> a day you can&apos;t edit by the delivery deadline is a day you
        overbooked.
      </>,
      <>
        <strong>Let the calendar enforce it</strong> with a daily maximum, buffers and drive-time checks.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>How many shoots per day</strong> can a real estate photographer handle? About 4 average homes in a
        10-hour day, once you allow roughly 90 minutes on site per home, a 15-minute buffer and 20 to 40 minutes of
        driving between properties. Small condos close together push that to 5 or 6; large homes or long drives drop it
        to 3.
      </p>
      <p>
        Those numbers come from simple math, not a rule of the trade, so the useful part is the formula. Below is how to
        work out your own number, a table you can use today, the editing check most photographers skip, and how to
        make your booking calendar stop you from going over it.
      </p>
    </>
  ),
  sections: [
    {
      id: "formula",
      title: "How do I work out how many shoots fit in my day?",
      tocLabel: "The formula",
      body: () => (
        <>
          <p>Three inputs decide it:</p>
          <ul>
            <li>
              <strong>Time on site.</strong> Photography for Real Estate says it{" "}
              <Ext href={PFRE}>may take 1.5 hours, more or less</Ext> to photograph an average home, using a 2,000 sq
              ft example. Our guide to{" "}
              <BlogLink slug="how-long-real-estate-photo-shoot">how long a real estate photo shoot takes</BlogLink>{" "}
              breaks that down by home size and add-on.
            </li>
            <li>
              <strong>Drive time between shoots.</strong> Use the real drive from one property to the next, not the
              distance from your office.
            </li>
            <li>
              <strong>Buffer.</strong> Time to pack up, find parking, wait for the lockbox code and absorb a late agent.
              Fifteen minutes per shoot is a sensible minimum.
            </li>
          </ul>
          <p>
            If you drive to the first shoot before your working hours start, the day holds N shoots and N minus 1 drives:
          </p>
          <Callout tone="tip" title="The shoots-per-day formula">
            <p>
              Shoots per day = (working minutes + drive minutes) / (shoot minutes + buffer minutes + drive minutes),
              rounded down.
            </p>
          </Callout>
          <p>
            Example: a 10-hour day is 600 minutes. With 90-minute shoots, a 15-minute buffer and 30-minute drives, that
            is (600 + 30) / (90 + 15 + 30) = 4.67, so 4 shoots. Plug in your own numbers in the{" "}
            <SiteLink href="/tools/shoots-per-day-calculator">shoots per day calculator</SiteLink>, which also lays out
            the day hour by hour.
          </p>
        </>
      ),
    },
    {
      id: "table",
      title: "How many shoots per day by home size and drive time?",
      tocLabel: "Table by drive time",
      body: () => (
        <>
          <ComparisonTable
            caption="Shoots that fit in a 10-hour (600-minute) day, with a 15-minute buffer per shoot and the first drive before hours"
            columns={["Time on site", "20-minute drives", "30-minute drives", "45-minute drives"]}
            rows={[
              ["60 minutes (condo or small home)", "6", "6", "5"],
              ["90 minutes (average home)", "4", "4", "4"],
              ["120 minutes (large home or add-ons)", "4", "3", "3"],
              ["180 minutes (luxury, photo + video)", "2", "2", "2"],
            ]}
            note="Calculated with the formula above. Your numbers change with the length of your working day and your buffer."
          />
          <p>Here is what the 90-minute, 30-minute-drive row looks like as an actual day:</p>
          <ComparisonTable
            caption="A sample day: four average homes, 30-minute drives, 15-minute buffers"
            columns={["Time", "What happens"]}
            rows={[
              ["7:30 to 8:00", "Drive to the first listing (before working hours)"],
              ["8:00 to 9:45", "Shoot 1, then a 15-minute buffer"],
              ["9:45 to 10:15", "Drive"],
              ["10:15 to 12:00", "Shoot 2 and buffer"],
              ["12:00 to 12:30", "Drive (eat lunch here or lose a buffer)"],
              ["12:30 to 2:15", "Shoot 3 and buffer"],
              ["2:15 to 2:45", "Drive"],
              ["2:45 to 4:30", "Shoot 4 and buffer"],
              ["4:30 to 6:00", "90 minutes left: not enough for a fifth shoot plus its drive"],
            ]}
          />
          <p>
            The leftover 90 minutes is the honest margin: one agent running 40 minutes late uses half of it. Fill it
            with uploads and culling, not with a fifth booking.
          </p>
          <p>
            Two patterns stand out. First, drive time hurts short shoots most: going from 20 to 45 minute drives costs a
            condo photographer a full shoot, while an average home stays at 4. Second, adding video or drone to every
            listing changes the day more than the drive does. If you sell bundles, plan the day around the bundle, not
            the photo-only package.
          </p>
          <p>
            In a beach and condo market like the one I serve on the Gulf Coast of Alabama, units can sit in the same
            building or a few minutes apart, which is where the 5-and-6 rows come from. Rural listings are the opposite:
            one long drive can take the place of a shoot.
          </p>
        </>
      ),
    },
    {
      id: "limits",
      title: "What limits the day besides drive time?",
      tocLabel: "Daylight, traffic and twilight",
      body: () => (
        <>
          <p>
            <strong>Daylight.</strong> Exteriors and aerials need light, and the rules for drones tighten at dusk. Under
            Part 107, nobody may fly{" "}
            <Ext href={CFR_107_29}>during civil twilight or at night without anti-collision lighting</Ext> visible for at
            least 3 statute miles. In winter, schedule shoots with drone work earlier in the day.
          </p>
          <p>
            <strong>Twilight shoots.</strong> A twilight shoot is pinned to sunset, so it is usually the last job of the
            day and one per evening. See{" "}
            <BlogLink slug="twilight-real-estate-photography">twilight real estate photography</BlogLink> for timing.
          </p>
          <p>
            <strong>Traffic.</strong> Drive estimates from routing services are often calculated without live traffic.
            Google, for example, notes that{" "}
            <Ext href={ROUTES_TRAFFIC}>TRAFFIC_UNAWARE routes are calculated without accounting for current traffic</Ext>.
            Add a safety margin of 10 to 15 minutes per drive at rush hour rather than trusting the map to the minute.
          </p>
          <p>
            <strong>Cost.</strong> More shoots usually means more miles. The IRS business standard mileage rate is{" "}
            <Ext href={IRS_MILEAGE}>76 cents a mile from July 1, 2026</Ext> (72.5 cents before that), so a 100-mile
            day costs about $76 in vehicle use before your time. Check what a full day really earns in the{" "}
            <SiteLink href="/tools/photography-profit-calculator">photography profit calculator</SiteLink>.
          </p>
        </>
      ),
    },
    {
      id: "editing",
      title: "Can I edit everything I shoot in a day?",
      tocLabel: "The editing cap",
      body: () => (
        <>
          <p>
            This is the check that decides whether a busy day is a good day. If you promise next-day delivery, every
            shoot booked today must be edited by tomorrow. Time your own editing per listing for a week, then:
          </p>
          <Steps
            items={[
              {
                title: "Multiply editing time by shoots",
                body: <p>4 shoots at 60 minutes of editing each is 4 hours of work after a 10-hour day.</p>,
              },
              {
                title: "Compare it with tomorrow's schedule",
                body: <p>If tomorrow is also full, those 4 hours have nowhere to go, and turnaround slips.</p>,
              },
              {
                title: "Lower the daily maximum or outsource",
                body: (
                  <p>
                    Either book fewer shoots or send editing out. Our guide to{" "}
                    <BlogLink slug="outsourcing-real-estate-photo-editing">outsourcing real estate photo
                    editing</BlogLink> covers cost and quality control.
                  </p>
                ),
              },
            ]}
          />
          <p>
            The sustainable number is the lower of what fits on the road and what you can edit before your delivery
            deadline. For most solo photographers editing in-house, that is fewer than the road allows.
          </p>
        </>
      ),
    },
    {
      id: "shootportal",
      title: "How do I make my booking calendar enforce the limit?",
      tocLabel: "In ShootPortal",
      body: (ctx) => (
        <>
          <p>
            Knowing your number is useless if agents can still book a fifth shoot at 4 p.m. across town. ShootPortal&apos;s
            Instant Booking only offers a client times that pass every rule you set in the booking settings:
          </p>
          <ul>
            <li>Working hours for each weekday, and a maximum number of shoots per day (default 6, adjustable per photographer).</li>
            <li>Buffers before and after each shoot (default 15 minutes each), plus extra buffer on services that need it.</li>
            <li>
              Drive time from the previous shoot and to the next one, from Google route data without live traffic, plus
              a travel safety margin of 0 to 30 minutes (default 10).
            </li>
            <li>
              Whether the first drive happens before opening or within working hours, and whether the last shoot must
              finish by closing time.
            </li>
            <li>Busy times from a connected Google Calendar or Outlook, and time off you add.</li>
          </ul>
          <p>
            You can sort open times to show the least driving first, which nudges agents toward the times that keep
            your day tight. The Shoot Calendar shows the drive time around each shoot. With a team, &quot;any
            photographer&quot; bookings go to the person with the best mix of short drives, a lighter day and the right
            skills. The full walkthrough is in{" "}
            <BlogLink slug="schedule-back-to-back-real-estate-shoots">scheduling back-to-back real estate shoots</BlogLink>.
          </p>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: the open times a client sees, already adjusted for drive time.">
            <AppScreen view="booking-times" />
          </Figure>
          <ProductCallout
            title="Cap your day and let clients book only the times you can reach"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              Set your working hours, buffers and daily maximum once. Every open time an agent sees already accounts
              for the drive from your previous shoot. See the{" "}
              <SiteLink href="/photography-booking-software">photography booking software</SiteLink> page.
            </p>
          </ProductCallout>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How many real estate shoots can a beginner do in a day?",
      answerText:
        "Start with 2 or 3. New photographers take longer on site and longer to edit, and a missed delivery costs more than an extra booking earns. Raise the daily maximum once your editing time per listing is steady.",
      answer: (
        <p>
          Start with 2 or 3. New photographers take longer on site and longer to edit, and a missed delivery costs more
          than an extra booking earns. Raise the daily maximum once your editing time per listing is steady.
        </p>
      ),
    },
    {
      question: "How much buffer should I leave between shoots?",
      answerText:
        "At least 15 minutes per shoot on top of the drive, more if you often wait on agents or lockboxes. In ShootPortal, buffers before and after a shoot can be 0 to 60 minutes, with 15 minutes each as the default.",
      answer: (
        <p>
          At least 15 minutes per shoot on top of the drive, more if you often wait on agents or lockboxes. In
          ShootPortal, buffers before and after a shoot can be 0 to 60 minutes, with 15 minutes each as the default.
        </p>
      ),
    },
    {
      question: "Does drone work change how many shoots I can do?",
      answerText:
        "Yes. An aerial add-on adds setup and flight time on site, and drone flights need daylight unless your drone has anti-collision lighting visible for 3 statute miles for civil twilight. Put drone shoots earlier in the day and count them as longer shoots.",
      answer: (
        <p>
          Yes. An aerial add-on adds setup and flight time on site, and drone flights need daylight unless your drone
          has anti-collision lighting visible for 3 statute miles for civil twilight. Put drone shoots earlier in the
          day and count them as longer shoots.
        </p>
      ),
    },
    {
      question: "Should I charge more for shoots that take a long drive?",
      answerText:
        "Yes. A long drive can replace a whole shoot in your day. Add a travel fee from the real driving distance so far-away listings pay for the time they take.",
      answer: (
        <p>
          Yes. A long drive can replace a whole shoot in your day. Add a{" "}
          <BlogLink slug="travel-fee-based-on-drive-time">travel fee from the real driving distance</BlogLink> so
          far-away listings pay for the time they take.
        </p>
      ),
    },
    {
      question: "Can clients book past my daily limit in ShootPortal?",
      answerText:
        "No. Once a photographer reaches the maximum shoots per day, Instant Booking stops offering that day. As the owner you can still book any time yourself from the Shoot Calendar, and the override is noted.",
      answer: (
        <p>
          No. Once a photographer reaches the maximum shoots per day, Instant Booking stops offering that day. As the
          owner you can still book any time yourself from the Shoot Calendar, and the override is noted.
        </p>
      ),
    },
  ],
  related: [
    "schedule-back-to-back-real-estate-shoots",
    "how-long-real-estate-photo-shoot",
    "scheduling-app-drive-time-real-estate-photographers",
  ],
  cta: {
    title: "Book only the shoots your day can hold",
    body: "A daily maximum, buffers and drive-time checks on every open time, so agents book what you can reach and edit on time.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

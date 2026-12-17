import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, SiteLink, Steps } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

const ECFR_107_49 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.49";
const FAA_STUDY_GUIDE =
  "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf";
const DJI_MINI4 = "https://www.dji.com/mini-4-pro/specs";
const DJI_MINI4_MANUAL = "https://dl.djicdn.com/downloads/DJI_Mini_4_Pro/DJI_Mini_4_Pro_User_Manual_EN.pdf";
const DJI_AIR3S = "https://www.dji.com/air-3s/specs";
const DJI_M4 = "https://enterprise.dji.com/matrice-4-series/specs";
const DJI_M400 = "https://enterprise.dji.com/matrice-400/specs";
const DJI_AVATA2 = "https://www.dji.com/avata-2/specs";
const SKYDIO_X10 = "https://www.skydio.com/x10/technical-specs";

export const article: BlogArticle = {
  slug: "drone-wind-limits",
  title: "Drone wind limit: how much wind is too much, by drone class",
  seoTitle: "Drone wind limit: how much wind is too much, by drone",
  description:
    "A DJI Mini 4 Pro is rated for 10.7 m/s (24 mph) of wind and an Air 3S for 12 m/s (27 mph). See wind limits by drone class and a go or no-go check.",
  excerpt:
    "The FAA sets no wind number for drones; the manufacturer's maximum wind speed resistance is your hard ceiling. Here are the official ratings for common drone classes, why wind at 300 feet beats the ground forecast, and a quick go or no-go check.",
  category: "answers",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-31",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "drone wind limit",
  secondaryKeywords: [
    "can you fly a drone in the wind",
    "max wind speed for drone",
    "how much wind is too much for a drone",
    "dji mini 4 pro wind resistance",
    "drone wind speed resistance",
    "flying a drone in gusty wind",
    "level 5 wind resistance",
  ],
  readingMinutes: 4,
  cover: {
    variant: "drone",
    tint: "teal",
    label: "Quick Answer",
    alt: "Illustration of a drone flying above a map grid on a teal background",
  },
  quickAnswer: {
    heading: "How much wind can a drone fly in?",
    points: [
      <>
        <strong>The FAA sets no wind number.</strong> You must assess local weather before every flight.
      </>,
      <>
        <strong>The manufacturer rating is the ceiling:</strong> 10.7 m/s (24 mph) for a DJI Mini 4 Pro, 12 m/s (27 mph)
        for an Air 3S.
      </>,
      <>
        <strong>Leave a margin.</strong> Wind is often stronger at altitude, gusts hit harder near buildings, and you
        need power to fly home.
      </>,
      <>
        <strong>Cold batteries cut wind performance,</strong> per DJI&apos;s own manual.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        There is no FAA <strong>drone wind limit</strong>: the real limit is your drone&apos;s rated maximum wind speed
        resistance, which is 10.7 m/s (about 24 mph) for a DJI Mini 4 Pro and 12 m/s (about 27 mph) for an Air 3S. Plan
        to fly well under that number, because the wind at height and in gusts is stronger than the forecast at ground
        level.
      </p>
      <p>
        Below are the official ratings by drone class, the FAA&apos;s guidance on reading gusts, and a quick go or
        no-go check you can run in the driveway.
      </p>
    </>
  ),
  sections: [
    {
      id: "faa",
      title: "Does the FAA set a wind limit for drones?",
      tocLabel: "FAA rules",
      body: () => (
        <>
          <p>
            No. Under <Ext href={ECFR_107_49}>14 CFR 107.49</Ext>, the remote pilot in command must assess the operating
            environment before flight, and local weather conditions are part of that assessment. The call is yours. The
            FAA&apos;s <Ext href={FAA_STUDY_GUIDE}>remote pilot study guide</Ext> explains how to read gusts in a METAR:
            a &quot;G&quot; after the wind speed marks gusts, and the number after it is the peak gust. It also warns
            that buildings and terrain create gusts that change direction and strength quickly.
          </p>
        </>
      ),
    },
    {
      id: "by-class",
      title: "What are the wind limits by drone class?",
      tocLabel: "Limits by class",
      body: () => (
        <>
          <ComparisonTable
            caption="Manufacturer wind ratings (official spec pages, checked December 2026)"
            columns={["Class", "Example", "Rated wind resistance"]}
            rows={[
              [
                "Under 250 g",
                <Ext key="m" href={DJI_MINI4}>DJI Mini 4 Pro</Ext>,
                "10.7 m/s (24 mph)",
              ],
              ["Mid-size (about 700 g)", <Ext key="a" href={DJI_AIR3S}>DJI Air 3S</Ext>, "12 m/s (27 mph)"],
              [
                "Enterprise (about 1.2 kg)",
                <Ext key="e" href={DJI_M4}>DJI Matrice 4E</Ext>,
                "12 m/s (27 mph) at takeoff and landing",
              ],
              [
                "Heavy enterprise (about 9.7 kg)",
                <Ext key="h" href={DJI_M400}>DJI Matrice 400</Ext>,
                "12 m/s (27 mph) at takeoff and landing",
              ],
              ["Enterprise, US-made", <Ext key="s" href={SKYDIO_X10}>Skydio X10</Ext>, "Gusts to 12.8 m/s (28.6 mph)"],
            ]}
          />
          <p>
            Two things stand out. Heavier drones are not always rated much higher, and these numbers describe what the
            drone can hold, not what makes a smooth shot. A drone fighting a 20 mph wind tilts hard, <BlogLink slug="drone-battery-care">drains its battery
            faster</BlogLink> and gives you shaky video. In DJI&apos;s{" "}
            <Ext href={DJI_MINI4_MANUAL}>Mini 4 Pro user manual</Ext>, the company tells pilots not to fly in wind above
            10.7 m/s, warns the drone may not be able to return home when the wind is too high, and notes that cold
            batteries reduce wind resistance.
          </p>
        </>
      ),
    },
    {
      id: "check",
      title: "How do you decide if it's too windy to fly?",
      tocLabel: "Go or no-go check",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Check gusts, not the average",
                body: <p>Read the nearest airport METAR or an hourly forecast and plan around the peak gust.</p>,
              },
              {
                title: "Check the wind at height",
                body: (
                  <p>
                    Climb to your planned shot height and hover. If the app shows a high-wind warning or the drone drifts,
                    stay lower or come back another day.
                  </p>
                ),
              },
              {
                title: "Fly upwind first",
                body: <p>Start the flight into the wind so the trip home, on a lighter battery, has the wind behind it.</p>,
              },
              {
                title: "Raise your return-to-home margin",
                body: (
                  <p>
                    Land with more battery than usual. A <SiteLink href="/glossary#return-to-home">return-to-home</SiteLink>{" "}
                    flight into a headwind can take far longer than the trip out.
                  </p>
                ),
              },
            ]}
          />
          <Callout tone="tip" title="Shot quality is a separate test">
            <p>
              Even when the drone can hold position, gusty air ruins <BlogLink slug="cinematic-drone-shots">slow cinematic moves</BlogLink>. Our{" "}
              <BlogLink slug="real-estate-drone-photography-tips">real estate drone photography tips</BlogLink> cover
              which shots to keep and which to skip on a breezy day.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "reschedule",
      title: "What should you do when the wind cancels a shoot?",
      tocLabel: "Rescheduling",
      body: () => (
        <>
          <p>
            Move the aerials, not always the whole shoot. Interiors can go ahead and the drone can come back on a calm
            morning. Our guide to <BlogLink slug="real-estate-photography-bad-weather">real estate photography in bad
            weather</BlogLink> covers what to tell agents, and{" "}
            <BlogLink slug="drone-rain-cold-weather">flying in rain, cold and heat</BlogLink> covers the other weather
            limits.
          </p>
          <ProductCallout
            title="Reschedule a windy aerial shoot in a few clicks"
            href="/signup"
            linkLabel="Try it on your next weather call"
          >
            <p>
              ShootPortal has no weather forecast built in, so the go or no-go call stays with you. When you make it, you
              can move the shoot from the Shoot Calendar, email the client about the new time, and the change pushes to
              your connected Google Calendar. If you allow it, clients can also reschedule themselves within your notice
              window.
            </p>
          </ProductCallout>
          <p>
            See <SiteLink href="/photography-booking-software">booking software for photographers</SiteLink> for how
            scheduling works.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Can a drone under 250 grams fly in the wind?",
      answerText:
        "Yes, within its rating. DJI rates the Mini 4 Pro at 10.7 m/s (about 24 mph). Light drones get pushed around more in gusts, so leave a bigger margin and keep them low and close.",
      answer: (
        <p>
          Yes, within its rating. DJI rates the Mini 4 Pro at 10.7 m/s (about 24 mph). Light drones get pushed around
          more in gusts, so leave a bigger margin and keep them low and close.
        </p>
      ),
    },
    {
      question: "What does Level 5 wind resistance mean?",
      answerText:
        "It is how DJI labels some ratings, for example 10.7 m/s (Level 5) on the Avata 2 spec page. Plan around the meters-per-second figure on your own drone's spec sheet, not the level name.",
      answer: (
        <p>
          It is how DJI labels some ratings, for example 10.7 m/s (Level 5) on the{" "}
          <Ext href={DJI_AVATA2}>Avata 2 spec page</Ext>. Plan around the meters-per-second figure on your own
          drone&apos;s spec sheet, not the level name.
        </p>
      ),
    },
    {
      question: "Is wind stronger higher up?",
      answerText:
        "Often, yes. DJI's Mini 4 Pro manual warns that wind speed differs at different altitudes and can affect return-to-home battery estimates. Check the wind at your shot height before you commit.",
      answer: (
        <p>
          Often, yes. DJI&apos;s Mini 4 Pro manual warns that wind speed differs at different altitudes and can affect
          return-to-home battery estimates. Check the wind at your shot height before you commit.
        </p>
      ),
    },
    {
      question: "Does flying in high wind void my warranty?",
      answerText:
        "DJI's after-sales pages exclude damage from high winds from refunds and replacements. A care plan such as DJI Care Refresh is the usual way to cover accidents, so read its terms before you rely on it.",
      answer: (
        <p>
          DJI&apos;s after-sales pages exclude damage from high winds from refunds and replacements. A care plan such as
          <BlogLink slug="dji-care-refresh-worth-it">DJI Care Refresh</BlogLink> is the usual way to cover accidents, so read its terms before you rely on it.
        </p>
      ),
    },
  ],
  related: ["drone-rain-cold-weather", "real-estate-drone-photography-tips", "real-estate-photography-bad-weather"],
  cta: {
    title: "Keep weather delays from turning into lost jobs",
    body: "Move shoots on one calendar, keep clients posted by email, and deliver the finished aerials in a client portal.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  KeyTakeaways,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

const ECFR_107_51 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.51";
const ECFR_107_49 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.49";
const DJI_MINI4_FAQ = "https://www.dji.com/ca/mini-4-pro/faq";
const DJI_MINI4_SPECS = "https://www.dji.com/mini-4-pro/specs";
const DJI_AIR3S_SPECS = "https://www.dji.com/air-3s/specs";
const NWS = "https://www.weather.gov/";
const AWC = "https://aviationweather.gov/";

export const article: BlogArticle = {
  slug: "real-estate-photography-bad-weather",
  title: "Real estate photography bad weather plan: winter, rain, wind and gray skies",
  seoTitle: "Real Estate Photography in Bad Weather: Shoot or Reschedule",
  description:
    "Real estate photography in bad weather: interiors can go ahead, but drones need 3 miles of visibility under Part 107. See what to shoot, reschedule or split.",
  excerpt:
    "A practical plan for shooting listings in rain, snow, wind, fog, cold and gray skies: a shoot-or-reschedule table by condition, how to split interiors and exteriors, Part 107 weather limits for drones, protecting your gear, honest editing of gray skies and a weather policy you can send agents.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-03",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "real estate photography bad weather",
  secondaryKeywords: [
    "real estate photography in rain",
    "real estate photography winter",
    "photographing houses in snow",
    "real estate photos overcast day",
    "reschedule real estate photo shoot weather",
    "real estate photography weather policy",
    "flying drone in bad weather real estate",
  ],
  readingMinutes: 9,
  cover: {
    variant: "calendar",
    tint: "rose",
    label: "Seasonal Guide",
    alt: "Illustration of a calendar grid on a rose background",
  },
  quickAnswer: {
    heading: "Should you shoot real estate in bad weather?",
    points: [
      <>
        <strong>Interiors almost always go ahead.</strong> Overcast light is even and soft indoors; rain only matters at the
        windows.
      </>,
      <>
        <strong>Exteriors depend on the condition:</strong> shoot under flat gray skies, reschedule in steady rain, shoot
        fresh snow if the agent wants a winter listing.
      </>,
      <>
        <strong>Drones have hard limits:</strong> Part 107 requires 3 statute miles of visibility and set distances from
        clouds, and most camera drones aren&apos;t waterproof.
      </>,
      <>
        <strong>Split the job:</strong> shoot interiors today and return for exteriors and aerials, under a weather policy
        agreed in advance.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        In real estate photography bad weather usually changes the exteriors, not the whole shoot: interiors can go ahead
        in almost any weather, while exteriors and drone work move to a better day. The exception is drone flying, where
        Part 107 sets minimum visibility and cloud distances you can&apos;t bend.
      </p>
      <p>
        Agents still list homes in winter, and listing dates don&apos;t move for rain. This guide gives you a
        shoot-or-reschedule call for each condition, how to split a job, the FAA limits for aerials, gear protection,
        honest editing for gray skies, and a weather policy you can copy. For the full shoot workflow, see{" "}
        <BlogLink slug="how-to-photograph-real-estate">how to photograph real estate</BlogLink>.
      </p>
    </>
  ),
  sections: [
    {
      id: "shoot-or-reschedule",
      title: "Should you shoot or reschedule? A call for each weather condition",
      tocLabel: "Shoot or reschedule",
      body: () => (
        <>
          <p>
            Check the forecast the day before and again the morning of the shoot. The{" "}
            <Ext href={NWS}>National Weather Service</Ext> hourly forecast is free and detailed; for drone work, the{" "}
            <Ext href={AWC}>Aviation Weather Center</Ext> shows cloud ceilings and visibility at nearby airports. Then use
            this table:
          </p>
          <ComparisonTable
            caption="Shoot-or-reschedule guide by weather condition"
            columns={["Condition", "Interiors", "Ground exteriors", "Drone"]}
            rows={[
              ["Bright overcast", "Shoot (ideal soft light)", "Shoot; even light, dull sky", "Shoot if ceiling and visibility allow"],
              ["Light drizzle", "Shoot", "Wait for a break or return", "Don't fly"],
              ["Steady rain", "Shoot", "Return on a dry day", "Don't fly"],
              ["Fresh snow, clear roads", "Shoot", "Shoot if the agent wants winter photos", "Shoot if conditions are within limits"],
              ["Old, dirty snow or slush", "Shoot", "Usually return later or keep tight", "Usually skip"],
              ["Strong wind", "Shoot", "Shoot; watch for moving trees in brackets", "Check the drone's wind rating; often skip"],
              ["Fog or haze", "Shoot", "Return unless fog is the look", "Don't fly under 3 miles of visibility"],
              ["Thunderstorms", "Shoot if safe to travel", "Return", "Don't fly"],
            ]}
            note={<>Drone limits: <Ext href={ECFR_107_51}>14 CFR 107.51</Ext>. Always also follow your drone maker&apos;s limits.</>}
          />
        </>
      ),
    },
    {
      id: "split",
      title: "How do you split a shoot between interiors and exteriors?",
      tocLabel: "Splitting the shoot",
      body: () => (
        <>
          <p>
            When the forecast is bad, the cleanest option is often to shoot interiors as booked and come back for the front,
            backyard and aerials. The agent gets interiors on time and the listing can go live with a temporary exterior if
            needed.
          </p>
          <Steps
            items={[
              { title: "Decide by the morning of", body: <>Make the call early and tell the agent which part is moving, not just that the shoot is affected.</> },
              { title: "Shoot interiors fully", body: <>Do every room as planned. <BlogLink slug="window-pull-photoshop">Pull window views</BlogLink> or shoot them as-is; gray outside light through glass is honest.</> },
              { title: "Grab a safe exterior", body: <>Take one front photo even in poor weather. It gives the agent something to list with if the return trip is delayed.</> },
              { title: "Book the return", body: <>Pick the next good-weather window that also suits the facade direction, and confirm it in writing.</> },
              { title: "Deliver in two batches", body: <>Send interiors right away and add exteriors to the same gallery after the return visit.</> },
            ]}
          />
          <p>
            Decide in advance whether a weather return is free or carries a trip fee, and put it in your policy (see the
            template below). Our guide to a{" "}
            <BlogLink slug="photography-deposit-and-cancellation-policy">photography deposit and cancellation policy</BlogLink>{" "}
            covers the wording around rescheduling.
          </p>
        </>
      ),
    },
    {
      id: "drone-limits",
      title: "Can you fly a drone for real estate in bad weather?",
      tocLabel: "Drone limits",
      body: () => (
        <>
          <p>
            Often not, and the rules are specific. Under <Ext href={ECFR_107_51}>14 CFR 107.51</Ext>, flight visibility from
            the control station must be at least 3 statute miles, and the drone must stay at least 500 feet below clouds and
            2,000 feet horizontally from them. Fog, low overcast and heavy precipitation can rule a flight out even when the
            wind is calm. <Ext href={ECFR_107_49}>14 CFR 107.49</Ext> also requires a preflight assessment that includes
            local weather.
          </p>
          <p>
            Then there&apos;s the aircraft. DJI&apos;s Mini 4 Pro FAQ says the drone should avoid contact with water and,
            if it rains during a flight, return and land as soon as possible (<Ext href={DJI_MINI4_FAQ}>DJI FAQ</Ext>).
            Temperature and wind are rated too: DJI lists the Mini 4 Pro at -10° to 40°C (14° to 104°F) and a maximum wind
            speed resistance of 10.7 m/s (<Ext href={DJI_MINI4_SPECS}>DJI specs</Ext>), and the Air 3S at the same
            temperature range with 12 m/s (<Ext href={DJI_AIR3S_SPECS}>DJI specs</Ext>). Wind at roof height is often
            stronger than on the ground.
          </p>
          <p>
            Cold also shortens battery life, and a drone that runs low far from home may trigger return-to-home on a path you
            didn&apos;t plan. I once <BlogLink slug="drone-crash-flyaway-what-to-do">lost a drone</BlogLink> when return-to-home climbed into a tree canopy after an antenna fault, so
            set your return altitude above the tallest trees before every flight. More detail in{" "}
            <BlogLink slug="drone-rain-cold-weather">flying a drone in rain and cold weather</BlogLink> and{" "}
            <BlogLink slug="drone-wind-limits">drone wind limits</BlogLink>.
          </p>
          <Callout tone="note" title="Rules change">
            <p>
              Part 107 limits are from the eCFR, and drone specs from DJI&apos;s official pages, as of December 16, 2026.
              Check the current text and your aircraft&apos;s manual before flying. Not legal advice.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "winter",
      title: "How do you photograph real estate in winter?",
      tocLabel: "Winter",
      body: () => (
        <>
          <p>
            Winter brings low sun, short days and snow. A few adjustments help:
          </p>
          <ul>
            <li>
              <strong>Plan around shorter days.</strong> Sunset comes early, so book exteriors before mid-afternoon on
              shaded facades, and check twilight times with the{" "}
              <SiteLink href="/tools/twilight-photo-time-calculator">twilight photo time calculator</SiteLink>. Winter
              <BlogLink slug="twilight-real-estate-photography">twilight shoots</BlogLink> finish early enough to fit after a full day.
            </li>
            <li>
              <strong>Expose for snow.</strong> Camera meters turn bright snow gray. Add positive exposure compensation and
              check the histogram so snow is white without clipping.
            </li>
            <li>
              <strong>Clear the approach.</strong> Ask the agent to have the driveway and walkways shoveled; footprints
              across a lawn of fresh snow are hard to edit out.
            </li>
            <li>
              <strong>Warm the interior.</strong> Turn on lights and the fireplace. Winter interiors look inviting when
              they&apos;re warm in color.
            </li>
            <li>
              <strong>Ask about summer photos.</strong> Sellers often have good-season photos of the yard or pool. If the
              agent uses them, ask whether your MLS requires them to be marked as seasonal; see{" "}
              <BlogLink slug="mls-photo-rules">MLS photo rules</BlogLink>.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "gear",
      title: "How do you protect camera gear in rain and cold?",
      tocLabel: "Protecting gear",
      body: () => (
        <>
          <KeyTakeaways
            title="Bad-weather gear checklist"
            items={[
              <>A rain cover or a clear plastic bag with a hole for the lens, plus a lens hood to keep drops off the glass.</>,
              <>A large umbrella or an assistant to hold one for exterior brackets.</>,
              <>Several microfiber cloths; check the front element before every frame.</>,
              <>Spare batteries kept warm in an inside pocket, since cold drains them faster.</>,
              <>
                A sealed bag for the camera before moving from cold outside to a warm car or house, so condensation forms
                on the bag, not inside the lens.
              </>,
              <>Towels for the tripod legs and shoe covers or a mat so you don&apos;t track water into the listing.</>,
            ]}
          />
        </>
      ),
    },
    {
      id: "editing",
      title: "How do you edit real estate photos taken on gray days?",
      tocLabel: "Editing gray days",
      body: () => (
        <>
          <p>
            Overcast <BlogLink slug="exterior-real-estate-photography">exteriors</BlogLink> are flat but fixable. Lift contrast and midtones a little, warm the white balance slightly so
            the house doesn&apos;t look cold, and dry out obvious puddles on walkways if they distract. A dull white sky can
            be replaced with a plausible blue one, but check the MLS rules first and avoid dramatic skies that don&apos;t
            match the light on the house. The how-to is in{" "}
            <BlogLink slug="sky-replacement-real-estate">sky replacement for real estate</BlogLink>.
          </p>
          <p>
            Don&apos;t turn brown winter lawns green or add leaves to bare trees. Buyers visit in the same season, and the
            agent is the one answering for misleading photos.
          </p>
        </>
      ),
    },
    {
      id: "policy",
      title: "A weather policy you can send to agents",
      tocLabel: "Weather policy template",
      body: () => (
        <>
          <p>Put a short policy on your booking page and in your confirmation email. Adapt this text:</p>
          <Callout tone="tip" title="Weather policy (copy and edit)">
            <p>
              Interior photography goes ahead in any weather. If rain, fog or wind prevents exterior or drone work, we will
              shoot interiors as scheduled and return for exteriors on the next suitable day at no extra charge [or: for a
              return-trip fee of $X]. Drone flights follow FAA visibility and cloud rules and the pilot makes the final call
              on safety. We will confirm any weather change by [time] the day before or the morning of the shoot.
            </p>
          </Callout>
          <p>
            Agree on the policy before the first job, not on a rainy morning. Agents care most about the listing date, so
            the promise that interiors arrive on time matters more than anything else in the policy.
          </p>
        </>
      ),
    },
    {
      id: "rescheduling",
      title: "How do you reschedule weather-affected shoots without a phone tag?",
      tocLabel: "Rescheduling",
      body: () => (
        <>
          <p>
            Rescheduling the return trip is where most of the time goes: texts back and forth to find a slot that fits the
            weather, the facade direction and your other bookings.
          </p>
          <ProductCallout title="Move weather-hit shoots in a few clicks and let agents pick the new time">
            <p>
              ShootPortal doesn&apos;t read the forecast; you make the weather call. Once you do, you can drag a booking to a
              new day on the Shoot Calendar, offer an agent up to three times on a request that isn&apos;t confirmed yet,
              or, if you use Instant Booking, let agents reschedule themselves within the notice window you set. Open times
              account for real drive time between shoots.
            </p>
          </ProductCallout>
          <p>
            See how it works on the{" "}
            <SiteLink href="/photography-booking-software">photography booking software</SiteLink> page, or read{" "}
            <BlogLink slug="schedule-back-to-back-real-estate-shoots">how to schedule back-to-back real estate shoots</BlogLink>{" "}
            for fitting return trips around existing bookings.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Can you take real estate photos when it's raining?",
      answerText:
        "Yes for interiors, which look fine under overcast light. Exteriors usually look better on a dry day, so many photographers shoot interiors in the rain and return for the front and backyard. Don't fly a drone in rain.",
      answer: (
        <p>
          Yes for interiors, which look fine under overcast light. Exteriors usually look better on a dry day, so many
          photographers shoot interiors in the rain and return for the front and backyard. Don&apos;t fly a drone in rain.
        </p>
      ),
    },
    {
      question: "Are overcast days bad for real estate photography?",
      answerText:
        "No. Overcast light is soft and even, which suits interiors and dark or north-facing exteriors. The main downside is a white sky in exterior photos, which you can leave as is or replace if your MLS allows it.",
      answer: (
        <p>
          No. Overcast light is soft and even, which suits interiors and dark or north-facing exteriors. The main downside is
          a white sky in exterior photos, which you can leave as is or replace if your MLS allows it.
        </p>
      ),
    },
    {
      question: "What visibility do you need to fly a drone for real estate?",
      answerText:
        "Under 14 CFR 107.51, at least 3 statute miles of flight visibility from the control station, and the drone must stay at least 500 feet below and 2,000 feet horizontally from clouds.",
      answer: (
        <p>
          Under <Ext href={ECFR_107_51}>14 CFR 107.51</Ext>, at least 3 statute miles of flight visibility from the control
          station, and the drone must stay at least 500 feet below and 2,000 feet horizontally from clouds.
        </p>
      ),
    },
    {
      question: "Should I charge for a weather reschedule?",
      answerText:
        "That's a business decision; many photographers return for exteriors free when weather is the cause and charge a trip fee for client-caused reschedules. Whatever you choose, write it into your policy before the first booking.",
      answer: (
        <p>
          That&apos;s a business decision; many photographers return for exteriors free when weather is the cause and charge
          a trip fee for client-caused reschedules. Whatever you choose, write it into your policy before the first booking.
        </p>
      ),
    },
    {
      question: "How cold is too cold for a drone?",
      answerText:
        "Check your model's spec page. DJI lists the Mini 4 Pro and Air 3S with an operating temperature of -10 to 40 degrees C (14 to 104 degrees F). Batteries lose capacity in the cold, so plan shorter flights.",
      answer: (
        <p>
          Check your model&apos;s spec page. DJI lists the Mini 4 Pro and Air 3S with an operating temperature of -10 to 40
          degrees C (14 to 104 degrees F) (<Ext href={DJI_MINI4_SPECS}>DJI</Ext>). Batteries lose capacity in the cold, so
          plan shorter flights.
        </p>
      ),
    },
  ],
  related: ["how-to-photograph-real-estate", "drone-rain-cold-weather", "exterior-real-estate-photography"],
  cta: {
    title: "Weather moved the shoot. Your schedule shouldn't fall apart.",
    body: "Reschedule from the Shoot Calendar, offer agents new times, and deliver interiors now and exteriors later in the same branded gallery.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

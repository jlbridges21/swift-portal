import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, SiteLink, Steps } from "@/components/blog/article-parts";
import { ChecklistCard } from "@/components/blog/business-diagrams";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";

// Official sources (checked December 16, 2026).
const NWS_TWILIGHT = "https://www.weather.gov/fsd/twilight";
const NOAA_SOLAR = "https://gml.noaa.gov/grad/solcalc/";
const USNO_ONE_DAY = "https://aa.usno.navy.mil/data/RS_OneDay";
const ECFR_107_29 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.29";
const HOMEJAB_2025 = "https://homejab.com/top-real-estate-photography-services-of-2025/";

export const article: BlogArticle = {
  slug: "twilight-real-estate-photography",
  title: "Twilight Real Estate Photography: Timing, Prep, Shooting and Pricing",
  seoTitle: "Twilight Real Estate Photography: Timing, Prep and Pricing",
  description:
    "Civil twilight ends when the sun is 6 degrees below the horizon, so the best dusk light is short. Get the timing plan, prep checklist, blending and pricing.",
  excerpt:
    "Twilight photos are short shoots with a narrow window. This guide covers how to time them with official sunset and civil twilight data, what to prep at the house, how to shoot and blend the frames, when virtual twilight is the better buy, twilight aerials under Part 107, and how to price twilight as an add-on.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "twilight real estate photography",
  secondaryKeywords: [
    "twilight photography real estate",
    "dusk real estate photography",
    "real estate twilight photos",
    "blue hour real estate photography",
    "virtual twilight real estate",
    "day to dusk photo",
    "twilight photo shoot timing",
    "twilight add-on pricing",
  ],
  readingMinutes: 8,
  cover: {
    variant: "media",
    tint: "rose",
    label: "Shooting Guide",
    alt: "Illustration of a media frame with dusk colors on a rose background",
  },
  quickAnswer: {
    heading: "How do you shoot twilight real estate photos?",
    points: [
      <>
        <strong>Look up sunset and civil twilight for the address</strong> (NOAA and the US Naval Observatory publish
        both) and arrive well before sunset.
      </>,
      <>
        <strong>The usable window is short:</strong> civil twilight ends when the sun is 6 degrees below the horizon,
        per the National Weather Service.
      </>,
      <>
        <strong>Turn on every light</strong>, inside and out, including pool and landscape lights, and replace
        mismatched bulbs.
      </>,
      <>
        <strong>Shoot from a tripod across the whole window,</strong> then blend a sky frame, a window-glow frame and
        a frame for the yard.
      </>,
      <>
        <strong>Sell it as an add-on</strong>, priced as its own short shoot; offer virtual twilight as the budget
        option.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Twilight real estate photography</strong> is shooting the <BlogLink slug="exterior-real-estate-photography">exterior of a home</BlogLink> just after sunset, when
        the sky still has color and the interior lights glow warm against it. Timing is the whole job: the best light
        lasts only part of civil twilight, which ends when the sun is 6 degrees below the horizon.
      </p>
      <p>
        This guide covers how to find the exact window for any address, what to prep at the house, how to shoot and
        blend the frames, when <SiteLink href="/glossary#day-to-dusk">day-to-dusk (virtual twilight)</SiteLink> editing
        is a better buy, how to add twilight aerials legally, and how to price the shoot.
      </p>
    </>
  ),
  sections: [
    {
      id: "timing",
      title: "When is the best time for twilight real estate photos?",
      tocLabel: "Timing",
      body: () => (
        <>
          <p>
            The National Weather Service&apos;s <Ext href={NWS_TWILIGHT}>definitions of twilight</Ext> say evening civil
            twilight ends when the center of the sun is 6 degrees below the horizon. Nautical twilight ends at 12
            degrees and astronomical twilight at 18. For listing photos, the useful part is the stretch after sunset
            when the sky is a deep blue or purple but still brighter than black, which photographers call the{" "}
            <SiteLink href="/glossary#blue-hour">blue hour</SiteLink>. Blue hour is a photography term, not an official
            one, so treat it as a rough window that overlaps civil twilight.
          </p>
          <p>
            The length of civil twilight changes with latitude and season, so look it up for each shoot instead of
            guessing:
          </p>
          <ul>
            <li>
              The <Ext href={NOAA_SOLAR}>NOAA Solar Calculator</Ext> gives sunrise, sunset and the sun&apos;s position
              for any location and date. It is useful for seeing which side of the house will catch the last light.
            </li>
            <li>
              The US Naval Observatory&apos;s <Ext href={USNO_ONE_DAY}>Sun and Moon Data for One Day</Ext> lists sunset
              and the end of civil twilight for a place and date.
            </li>
            <li>
              Our free <SiteLink href="/tools/twilight-photo-time-calculator">twilight photo time calculator</SiteLink> shows both, plus blue hour and an arrival time.
            </li>
          </ul>
          <ComparisonTable
            caption="A common twilight shoot plan (practice timing, adjust to your location)"
            columns={["When", "What to do"]}
            rows={[
              ["45 to 60 minutes before sunset", "Arrive, walk the property, turn on lights, plan two or three compositions"],
              ["Around sunset", "Set up the tripod on the first composition; shoot a sky frame if the sunset is strong"],
              ["Sunset to end of civil twilight", "Shoot the hero composition first, then move to the second and third"],
              ["After civil twilight", "Sky goes dark quickly; finish detail shots of lit features if needed"],
            ]}
            note="The minutes above are common practice among real estate photographers, not an official standard. Use the sunset and civil twilight times for your address and date."
          />
        </>
      ),
    },
    {
      id: "prep",
      title: "How do you prepare a house for a twilight shoot?",
      tocLabel: "Prep checklist",
      body: () => (
        <>
          <p>
            Most twilight photos fail on prep, not on camera settings. A dark room or a cold, blue bulb in one window
            shows up right away against a dusk sky. Send this list to the agent with the booking, along with your usual{" "}
            <BlogLink slug="how-to-prepare-home-for-real-estate-photos">pre-shoot prep checklist</BlogLink>.
          </p>
          <ChecklistCard
            groups={[
              {
                title: "Inside the house",
                items: [
                  "Every light on in every room that faces the camera",
                  "Matching warm bulbs; replace burned-out and cool-white bulbs",
                  "Blinds and curtains open to show the glow",
                  "Ceiling fans off so they don't blur",
                ],
              },
              {
                title: "Outside the house",
                items: [
                  "Porch, garage, path and landscape lights on",
                  "Pool and spa lights on, covers off, water still",
                  "Cars out of the driveway, bins out of sight",
                  "Fire pit or outdoor kitchen lit if the seller agrees",
                ],
              },
            ]}
          />
          <Callout tone="tip" title="Ask about timers and switches">
            <p>
              Landscape and pool lights are often on timers or a panel in the garage. Ask the agent before the shoot
              day how to turn them on, or you will lose the window hunting for switches.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "shooting-blending",
      title: "How do you shoot and blend twilight exteriors?",
      tocLabel: "Shooting and blending",
      body: () => (
        <>
          <p>
            Treat each composition as a short time-lapse on a locked tripod. You shoot the same frame several times as
            the light changes, then pick the best parts of each.
          </p>
          <Steps
            items={[
              {
                title: "Lock the composition",
                body: "Tripod, level camera, manual exposure, fixed white balance and RAW. The front three-quarter angle is the usual hero shot.",
              },
              {
                title: "Bracket every few minutes",
                body: "Shoot a bracket now and again as the sky darkens. Early frames hold the house and landscaping; later frames have the deepest sky and strongest window glow.",
              },
              {
                title: "Shoot a light-painting or flash frame if you use one",
                body: "Some photographers light the facade or landscaping with a flash or handheld light for extra detail. It is optional.",
              },
              {
                title: "Blend in Photoshop",
                body: "Start with the frame that has the best house detail, then mask in the sky and the window glow from later frames. Keep the windows warm but not orange.",
              },
              {
                title: "Finish with honest edits",
                body: "Straighten verticals, clean up color, and keep the sky believable. The goal is the house as it looks at dusk, not a fantasy.",
              },
            ]}
          />
          <p>
            The same bracketing and blending skills apply indoors; see the guides to{" "}
            <BlogLink slug="hdr-real-estate-photography">HDR real estate photography</BlogLink> and{" "}
            <BlogLink slug="flambient-photography">flambient photography</BlogLink>.
          </p>
          <h3>Twilight aerials</h3>
          <p>
            A drone shot at dusk shows the lit house in its setting. Under{" "}
            <Ext href={ECFR_107_29}>14 CFR 107.29</Ext>, flying during civil twilight requires anti-collision lighting
            visible for at least 3 statute miles; for drone rules, civil twilight outside Alaska is defined as up to 30 minutes after official sunset (14 CFR 107.29(c)), and flying after that counts as <BlogLink slug="part-107-night-flying-rules">night operation</BlogLink> with its
            own requirements. Check the current rule text before you fly, and see{" "}
            <BlogLink slug="real-estate-drone-photography-tips">real estate drone photography tips</BlogLink> for
            twilight flight planning.
          </p>
        </>
      ),
    },
    {
      id: "virtual-twilight",
      title: "Is virtual twilight a good alternative?",
      tocLabel: "Virtual twilight",
      body: () => (
        <>
          <p>
            Virtual twilight (<BlogLink slug="day-to-dusk-photoshop">day-to-dusk</BlogLink>) turns a daytime exterior into a dusk scene in editing: a new sky, glowing
            windows and warmer light. It costs less than a second visit and has no weather risk, which is why agents
            order it. HomeJab&apos;s <Ext href={HOMEJAB_2025}>2025 service report</Ext>, based on its own order data,
            put virtual twilight at over 7% of orders by September 2025. That is one marketplace, not the industry.
          </p>
          <ComparisonTable
            caption="Real twilight vs virtual twilight"
            columns={["", "Real twilight shoot", "Virtual twilight"]}
            rows={[
              ["Look", "Real glow from real lights; pool and landscape lighting", "Depends on the editor; can look artificial up close"],
              ["Cost to the agent", "Higher: a separate short shoot", "Lower: an editing charge per image"],
              ["Scheduling", "Needs a specific time and decent weather", "Any daytime exterior works"],
              ["Best for", <span key="lux"><BlogLink slug="luxury-real-estate-photography">Luxury homes</BlogLink>, pools, strong lighting design</span>, "Standard listings, tight budgets, bad weather"],
            ]}
          />
          <p>
            Check your <BlogLink slug="mls-photo-rules">MLS rules on edited photos</BlogLink> and be honest with the agent about what is edited. Shoot the daytime
            exterior from a tripod with the house lights on if you know a virtual twilight edit is coming; it gives the
            editor real window light to work with.
          </p>
        </>
      ),
    },
    {
      id: "pricing",
      title: "How should you price twilight real estate photography?",
      tocLabel: "Pricing",
      body: (ctx) => (
        <>
          <p>
            Price a real twilight shoot as its own short job, not a small add-on. It usually means a second trip or a
            long wait at the property, a fixed time slot that blocks other evening work, and more blending than a
            daytime exterior. Build the price from travel, time on site and editing, then add your margin. The{" "}
            <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink>{" "}
            walks through that math and how to package add-ons.
          </p>
          <p>
            Offer virtual twilight as the lower-priced option. Agents who buy it once often upgrade to a real twilight
            shoot for their higher-priced listings.
          </p>
          <ProductCallout title="Add twilight to the booking and deliver it with the rest of the listing">
            <p>
              In ShootPortal, add twilight and virtual twilight to your service catalog so agents can pick them on the
              booking request and see them in the instant estimate, then deliver the twilight frames in the same
              branded gallery as the daytime set. The{" "}
              <SiteLink href="/photo-video-delivery-software">photo and video delivery</SiteLink> page includes
              full-size and MLS-size downloads, optionally unlocked after payment.
            </p>
          </ProductCallout>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Send your next twilight gallery with a pay-to-download link"
            body={
              <>
                Book the twilight add-on, deliver the finished set in a branded portal, and unlock downloads when the
                balance is paid.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How long after sunset should you take twilight photos?",
      answerText:
        "Shoot from sunset until the end of civil twilight, which the National Weather Service defines as the moment the sun's center is 6 degrees below the horizon. The exact length varies with location and season, so look up sunset and civil twilight times for the address with NOAA or the US Naval Observatory.",
      answer: (
        <p>
          Shoot from sunset until the end of civil twilight, which the National Weather Service defines as the moment
          the sun&apos;s center is 6 degrees below the horizon. The exact length varies with location and season, so
          look up sunset and civil twilight times for the address with NOAA or the US Naval Observatory.
        </p>
      ),
    },
    {
      question: "Can you shoot twilight real estate photos at sunrise?",
      answerText:
        "Yes. Morning civil twilight happens before sunrise and the light is similar. It is harder to schedule because owners are asleep and lights must be turned on in advance, so most photographers shoot dusk.",
      answer: (
        <p>
          Yes. Morning civil twilight happens before sunrise and the light is similar. It is harder to schedule because
          owners are asleep and lights must be turned on in advance, so most photographers shoot dusk.
        </p>
      ),
    },
    {
      question: "How many twilight photos should you deliver?",
      answerText:
        "Commonly two to five: one or two hero exteriors from the front, plus the backyard, pool or a lit feature if the home has one. The window is short, so plan compositions in advance rather than promising a large set.",
      answer: (
        <p>
          Commonly two to five: one or two hero exteriors from the front, plus the backyard, pool or a lit feature if the
          home has one. The window is short, so plan compositions in advance rather than promising a large set.
        </p>
      ),
    },
    {
      question: "What is the difference between twilight and virtual twilight?",
      answerText:
        "A twilight shoot photographs the home at dusk with real lights on. Virtual twilight, also called day-to-dusk, edits a daytime photo to look like dusk. Virtual twilight costs less and avoids weather risk; a real shoot looks more convincing, especially with pools and landscape lighting.",
      answer: (
        <p>
          A twilight shoot photographs the home at dusk with real lights on. Virtual twilight, also called day-to-dusk,
          edits a daytime photo to look like dusk. Virtual twilight costs less and avoids <BlogLink slug="real-estate-photography-bad-weather">weather risk</BlogLink>; a real shoot looks
          more convincing, especially with pools and landscape lighting.
        </p>
      ),
    },
    {
      question: "Do you need a waiver to fly a drone at twilight?",
      answerText:
        "Not for civil twilight. Under 14 CFR 107.29 you may fly during civil twilight if the drone has anti-collision lighting visible for at least 3 statute miles. For drone rules, civil twilight outside Alaska means up to 30 minutes after official sunset (14 CFR 107.29(c)); flying after that is night operation, which has additional requirements. Check the current FAA rules before you fly.",
      answer: (
        <p>
          Not for civil twilight. Under 14 CFR 107.29 you may fly during civil twilight if the drone has anti-collision
          lighting visible for at least 3 statute miles. For drone rules, civil twilight outside Alaska means up to 30 minutes after official sunset (14 CFR 107.29(c)); flying after that is night operation, which has
          additional requirements. Check the current FAA rules before you fly.
        </p>
      ),
    },
  ],
  related: ["real-estate-drone-photography-tips", "hdr-real-estate-photography", "real-estate-photography-pricing-guide"],
  cta: {
    title: "Sell twilight as an add-on and deliver it with the listing.",
    body: "Let agents add twilight on the booking request, deliver the finished frames in a branded gallery with full-size and MLS-size downloads, and unlock them when the balance is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

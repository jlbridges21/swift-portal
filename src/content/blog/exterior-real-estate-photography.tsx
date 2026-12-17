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

const NWS_TWILIGHT = "https://www.weather.gov/lmk/twilight-types";
const ECFR_107_51 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.51";
const ECFR_107_39 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.39";

export const article: BlogArticle = {
  slug: "exterior-real-estate-photography",
  title: "Exterior real estate photography: angles, light and curb appeal",
  seoTitle: "Exterior Real Estate Photography: Angles, Light, Curb Appeal",
  description:
    "Exterior real estate photography works best with sun on the facade, a corner angle and a twilight hero shot. Get the shot list, prep checklist and settings.",
  excerpt:
    "How to shoot listing exteriors that earn the click: the angles to cover, where the sun should be for each facade direction, camera height, the curb appeal prep list to send agents, twilight timing, low drone shots and honest exterior editing.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-31",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "exterior real estate photography",
  secondaryKeywords: [
    "exterior real estate photos",
    "how to photograph the exterior of a house",
    "real estate exterior photography tips",
    "front of house photo angle",
    "curb appeal photography",
    "best time to photograph house exterior",
    "exterior listing photos",
  ],
  readingMinutes: 8,
  cover: {
    variant: "media",
    tint: "amber",
    label: "Shooting Guide",
    alt: "Illustration of stacked media frames on an amber background",
  },
  quickAnswer: {
    heading: "How to shoot real estate exteriors",
    points: [
      <>
        <strong>Angle:</strong> lead with a front three-quarter view from the corner of the lot, then a straight-on front,
        the backyard and the rear elevation.
      </>,
      <>
        <strong>Light:</strong> shoot when the sun is on the main facade (morning for east-facing, afternoon for
        west-facing), or at twilight for north-facing homes.
      </>,
      <>
        <strong>Height:</strong> raise the camera above chest height so you see over cars and fences without tilting.
      </>,
      <>
        <strong>Prep:</strong> cars off the driveway, bins hidden, garage doors closed, every light on.
      </>,
      <>
        <strong>Edit honestly:</strong> straighten verticals and balance exposure, but don&apos;t paint lawns or erase
        permanent features.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Good exterior real estate photography comes down to three choices: a front three-quarter angle from the corner of
        the lot, a time of day when the sun lights the main facade, and a clean, prepped curb. The front exterior is usually
        the first photo in the listing, so it decides whether a buyer clicks.
      </p>
      <p>
        Most real estate photography guides spend their time on interiors. This one covers only the outside: which angles
        to shoot, where the sun should be for each facade direction, camera height, the prep list to send agents, twilight
        timing, low drone shots and how far exterior editing should go. For the interior side, start with{" "}
        <BlogLink slug="how-to-photograph-real-estate">how to photograph real estate</BlogLink>.
      </p>
    </>
  ),
  sections: [
    {
      id: "angles",
      title: "Which exterior angles should you shoot for a listing?",
      tocLabel: "Angles",
      body: () => (
        <>
          <p>
            Cover the property the way a buyer would walk it: arrival, front, sides that matter, backyard, and context.
            This shot list works for most single-family homes:
          </p>
          <ComparisonTable
            caption="Exterior shot list for a single-family listing"
            columns={["Shot", "Where to stand", "Why it matters"]}
            rows={[
              ["Front three-quarter (hero)", "Corner of the lot, about 45° to the facade", "Shows depth, the garage and the side at once"],
              ["Front three-quarter, other side", "Opposite corner", "Gives the agent a choice of hero image"],
              ["Straight-on front", "Centered across the street", "Clean, symmetrical view of the facade"],
              ["Entry detail", "Walkway, longer focal length", "Door, porch and materials up close"],
              ["Backyard wide", "Back corner of the yard toward the house", "Patio, lawn and rear elevation together"],
              ["Rear elevation", "Back of the lot", "Shows the whole back of the house"],
              ["Outdoor features", "Varies", "Pool, deck, outdoor kitchen, view"],
              ["Street or neighborhood", "Sidewalk", "Context buyers ask about"],
            ]}
          />
          <p>
            Shoot both front corners. One will usually have the better light, fewer obstructions or a nicer tree, and the
            agent gets to choose. For pools and backyards in detail, see{" "}
            <BlogLink slug="photograph-pools-outdoor-amenities">how to photograph a pool and outdoor amenities</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "sun",
      title: "Where should the sun be for exterior real estate photos?",
      tocLabel: "Sun position",
      body: () => (
        <>
          <p>
            You want sun on the main facade, coming from behind you or from the side. A facade in shadow against a bright
            sky is the most common exterior problem, and no amount of editing makes it look as good as real sunlight.
          </p>
          <ul>
            <li>
              <strong>East-facing front:</strong> book the shoot in the morning.
            </li>
            <li>
              <strong>West-facing front:</strong> book it in the afternoon.
            </li>
            <li>
              <strong>South-facing front:</strong> lit most of the day in the US; avoid the hardest midday shadows under
              eaves.
            </li>
            <li>
              <strong>North-facing front:</strong> in shade most of the year in the US. Shoot on a bright overcast day or
              come back for twilight.
            </li>
          </ul>
          <p>
            Check the facade direction on a satellite map when the booking comes in, and schedule the exterior around it.
            If interiors and exteriors need different times of day, shoot interiors first and finish outside when the
            light swings around. More on scheduling the whole job in{" "}
            <BlogLink slug="how-long-real-estate-photo-shoot">how long a real estate photo shoot takes</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "height-settings",
      title: "What camera height and settings work for exteriors?",
      tocLabel: "Height and settings",
      body: () => (
        <>
          <p>
            Eye-level exteriors often show the hood of a parked car and the top of the fence more than the house. Raising
            the camera to roughly 8 to 10 feet (a <BlogLink slug="best-tripod-real-estate-photography">tall tripod</BlogLink>, a painter&apos;s pole mast or a step stool) lets you see over
            obstructions while the camera stays level, so verticals stay straight. Don&apos;t tilt the camera up to fit the
            roof in; step back or shoot a little wider and correct in editing.
          </p>
          <p>
            Settings: base ISO, an aperture around f/8 for depth of field, and <BlogLink slug="hdr-real-estate-photography">3 to 5 brackets</BlogLink> to hold detail in the sky and
            under the eaves. Use a focal length around 20 to 35mm on full frame where you can back up far enough; it keeps
            proportions closer to what buyers see. Our guide to{" "}
            <BlogLink slug="real-estate-photography-camera-settings">real estate photography camera settings</BlogLink> has
            the details.
          </p>
        </>
      ),
    },
    {
      id: "curb-appeal",
      title: "How do you prep a house's curb appeal for photos?",
      tocLabel: "Curb appeal prep",
      body: () => (
        <>
          <p>
            Ten minutes of prep outside saves an hour of editing. Send this checklist to the agent or seller before the shoot
            (it&apos;s part of our longer{" "}
            <BlogLink slug="how-to-prepare-home-for-real-estate-photos">guide to preparing a home for real estate photos</BlogLink>
            ):
          </p>
          <KeyTakeaways
            title="Exterior prep checklist"
            items={[
              <>Move all cars off the driveway and away from the curb in front of the house.</>,
              <>Put trash and recycling bins out of sight, ideally in the garage.</>,
              <>Close garage doors and roll up hoses, extension cords and tools.</>,
              <>Mow, edge and blow off walkways the day before, and turn sprinklers off so concrete is dry.</>,
              <>Remove yard signs, toys, pet items and holiday decorations.</>,
              <>Turn on every exterior and interior light, and open blinds evenly on front windows.</>,
              <>Arrange patio furniture and open umbrellas; take covers off grills and furniture.</>,
            ]}
          />
        </>
      ),
    },
    {
      id: "twilight",
      title: "When should you shoot twilight exteriors?",
      tocLabel: "Twilight",
      body: () => (
        <>
          <p>
            A twilight front is the most clicked image many listings have, and it sells as an add-on. The working window is
            civil twilight: the National Weather Service defines evening civil twilight as running from sunset until the
            center of the sun is 6 degrees below the horizon (<Ext href={NWS_TWILIGHT}>NWS twilight definitions</Ext>). The
            sky still has color, and interior lights balance with it.
          </p>
          <Steps
            items={[
              { title: "Find the times", body: <>Use the free <SiteLink href="/tools/twilight-photo-time-calculator">twilight photo time calculator</SiteLink> for the address and date.</> },
              { title: "Arrive before sunset", body: <>Set up the tripod, lock the composition and turn on every light while there&apos;s still daylight.</> },
              { title: "Shoot through the window", body: <>Fire brackets every few minutes from sunset through the end of civil twilight; the best frame is often in the middle.</> },
              { title: "Blend if needed", body: <>Combine a brighter frame for the landscape with a later frame for the sky and windows.</> },
            ]}
          />
          <p>
            The full method is in{" "}
            <BlogLink slug="twilight-real-estate-photography">twilight real estate photography</BlogLink>. If the shoot
            can&apos;t happen at dusk, a{" "}
            <SiteLink href="/glossary#day-to-dusk">day-to-dusk</SiteLink> conversion is the edited alternative; disclose it
            to the agent.
          </p>
        </>
      ),
    },
    {
      id: "drone",
      title: "Should exterior shots include low drone photos?",
      tocLabel: "Low drone shots",
      body: () => (
        <>
          <p>
            A drone at 15 to 30 feet makes an elevated front view that no ground position can match, especially for homes
            behind hedges or on slopes. Higher shots show the lot, the roof and the neighborhood. Paid drone work falls under
            Part 107. A few of the rules that affect exterior shots:
          </p>
          <ul>
            <li>
              Stay at or below <BlogLink slug="drone-altitude-limit-400-feet">400 feet above ground level</BlogLink>, with at least 3 statute miles of visibility (
              <Ext href={ECFR_107_51}>14 CFR 107.51</Ext>).
            </li>
            <li>
              Don&apos;t <BlogLink slug="drone-operations-over-people">fly over people</BlogLink> who aren&apos;t part of the operation unless they&apos;re under a covered structure
              or in a stationary vehicle, or you meet a subpart D category (<Ext href={ECFR_107_39}>14 CFR 107.39</Ext>).
              Neighbors in their yards count.
            </li>
          </ul>
          <Callout tone="note" title="Rules change">
            <p>
              Part 107 references are from the eCFR as of December 16, 2026. Check the official text and your airspace
              before every flight. Not legal advice.
            </p>
          </Callout>
          <p>
            More flight technique in{" "}
            <BlogLink slug="real-estate-drone-photography-tips">real estate drone photography tips</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "editing",
      title: "How far should you edit exterior real estate photos?",
      tocLabel: "Editing",
      body: () => (
        <>
          <p>
            Correct what the camera got wrong: verticals, lens distortion, exposure, white balance, dust spots. A blown-out
            white sky can be replaced with a natural blue one, but many MLSs restrict changes that misrepresent the
            property, so check{" "}
            <BlogLink slug="mls-photo-rules">MLS photo rules</BlogLink> and see{" "}
            <BlogLink slug="sky-replacement-real-estate">sky replacement for real estate</BlogLink> for how to do it
            honestly.
          </p>
          <p>
            Don&apos;t paint brown lawns green, remove power lines or utility boxes, or erase a neighbor&apos;s house. Buyers
            will see those in person, and the agent carries the risk. <BlogLink slug="remove-clutter-real-estate-photos">Removing temporary items</BlogLink> (a car, a bin, a hose) is
            generally fine.
          </p>
        </>
      ),
    },
    {
      id: "sell",
      title: "How do you sell exterior add-ons like twilight and aerials?",
      tocLabel: "Selling add-ons",
      body: () => (
        <>
          <p>
            Twilight and drone exteriors take extra time and a second trip or a later slot, so price them as separate
            services rather than folding them into the base package. The{" "}
            <BlogLink slug="how-to-upsell-real-estate-agents">guide to upselling real estate agents</BlogLink> covers how to
            present them.
          </p>
          <ProductCallout title="Offer twilight and aerial exteriors as add-on services agents can pick when they book">
            <p>
              List each one as its own service with its own price. Agents tick the services they want on your request form,
              see an instant estimate with a travel fee based on real drive time, and you schedule the shoot for the light
              it needs.
            </p>
          </ProductCallout>
          <p>
            See the <SiteLink href="/photography-booking-software">photography booking software</SiteLink> page for how
            requests and scheduling work.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best angle for a front exterior real estate photo?",
      answerText:
        "A front three-quarter view, taken from the corner of the lot at roughly 45 degrees to the facade, with the camera raised and level. It shows depth and more of the house than a straight-on shot.",
      answer: (
        <p>
          A front three-quarter view, taken from the corner of the lot at roughly 45 degrees to the facade, with the camera
          raised and level. It shows depth and more of the house than a straight-on shot.
        </p>
      ),
    },
    {
      question: "What time of day is best for exterior real estate photography?",
      answerText:
        "When the sun is on the main facade: morning for east-facing homes and afternoon for west-facing homes. North-facing fronts in the US look best on bright overcast days or at twilight.",
      answer: (
        <p>
          When the sun is on the main facade: morning for east-facing homes and afternoon for west-facing homes. North-facing
          fronts in the US look best on bright overcast days or at twilight.
        </p>
      ),
    },
    {
      question: "How many exterior photos should a listing have?",
      answerText:
        "Most single-family listings need 5 to 10 exterior images: two front three-quarter views, a straight-on front, an entry detail, the backyard, the rear elevation and any outdoor features. Larger lots and amenities need more.",
      answer: (
        <p>
          Most single-family listings need 5 to 10 exterior images: two front three-quarter views, a straight-on front, an
          entry detail, the backyard, the rear elevation and any outdoor features. See{" "}
          <BlogLink slug="how-many-photos-for-real-estate-listing">how many photos a listing needs</BlogLink> for full
          counts.
        </p>
      ),
    },
    {
      question: "How long does twilight last for photos?",
      answerText:
        "Civil twilight runs from sunset until the sun's center is 6 degrees below the horizon, according to the National Weather Service. Its length varies with your latitude and the time of year, so check the exact times for the address.",
      answer: (
        <p>
          Civil twilight runs from sunset until the sun&apos;s center is 6 degrees below the horizon, according to the{" "}
          <Ext href={NWS_TWILIGHT}>National Weather Service</Ext>. Its length varies with your latitude and the time of
          year, so check the exact times for the address.
        </p>
      ),
    },
    {
      question: "Can I remove cars and trash bins from exterior photos?",
      answerText:
        "Removing temporary items like cars, bins and hoses is generally accepted, but removing permanent features such as power lines or changing the lawn can misrepresent the property. Check your MLS's photo rules.",
      answer: (
        <p>
          Removing temporary items like cars, bins and hoses is generally accepted, but removing permanent features such as
          power lines or changing the lawn can misrepresent the property. Check your MLS&apos;s photo rules.
        </p>
      ),
    },
  ],
  related: ["twilight-real-estate-photography", "photograph-pools-outdoor-amenities", "architectural-photography-tips"],
  cta: {
    title: "Book exteriors at the right time of day, every time",
    body: "Let agents request the shoot and add twilight or aerials as their own services, see an instant estimate, and receive the finished exteriors in a branded gallery.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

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

const NASA_BREWSTER =
  "https://ntrs.nasa.gov/api/citations/20250009408/downloads/MOttavianiFrontiersRemSensingDetailedReprint.pdf?attachment=true";
const ECFR_107_39 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.39";
const ECFR_107_51 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.51";
const NWS_TWILIGHT = "https://www.weather.gov/lmk/twilight-types";

export const article: BlogArticle = {
  slug: "photograph-pools-outdoor-amenities",
  title: "How to photograph a pool, backyard and outdoor amenities for a listing",
  seoTitle: "How to Photograph a Pool, Backyard and Outdoor Amenities",
  description:
    "How to photograph a pool: shoot from a raised corner with a polarizer, since water reflections polarize most near 53 degrees. Get the prep list and shot list.",
  excerpt:
    "How to photograph pools, backyards and outdoor living spaces for real estate listings: the prep checklist, the best angles, using a polarizer on water, daytime versus twilight pool shots, outdoor kitchens and fire pits, community amenities, top-down drone shots and honest editing.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-05",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "how to photograph a pool",
  secondaryKeywords: [
    "pool photography real estate",
    "how to photograph a backyard for real estate",
    "real estate pool photos",
    "photographing outdoor living spaces",
    "twilight pool photography",
    "polarizer for pool photos",
    "drone pool photography",
    "outdoor amenities photography",
  ],
  readingMinutes: 8,
  cover: {
    variant: "drone",
    tint: "emerald",
    label: "Shooting Guide",
    alt: "Illustration of a drone over a map grid on an emerald background",
  },
  quickAnswer: {
    heading: "How to photograph a pool for a listing",
    points: [
      <>
        <strong>Prep:</strong> skim the water, remove the cleaner, hoses and toys, and test the pool lights.
      </>,
      <>
        <strong>Angle:</strong> shoot from a raised corner so the pool, the patio and the back of the house all show, then
        reverse the view toward the yard.
      </>,
      <>
        <strong>Polarizer:</strong> rotate it to cut surface glare so the water looks clear and blue.
      </>,
      <>
        <strong>Two moods:</strong> a sunny daytime frame for blue water and a twilight frame with the pool lights on.
      </>,
      <>
        <strong>From the air:</strong> a top-down drone shot shows the pool shape and the whole lot.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Here&apos;s how to photograph a pool for a real estate listing: clean it, shoot from a raised corner so the pool,
        patio and house appear together, and use a polarizing filter to cut glare off the water. Then add a twilight frame
        with the pool lights on, because that&apos;s often the shot agents choose for the listing.
      </p>
      <p>
        Backyards, pools and outdoor kitchens are where buyers picture themselves living, and they&apos;re easy to
        photograph badly: glare, hoses in the water, cramped angles. This guide covers the prep list, the angles, the
        polarizer, day versus twilight, other outdoor amenities, drone shots and editing. For the front of the house, see{" "}
        <BlogLink slug="exterior-real-estate-photography">exterior real estate photography</BlogLink>.
      </p>
    </>
  ),
  sections: [
    {
      id: "prep",
      title: "How do you prep a pool and backyard for photos?",
      tocLabel: "Prep checklist",
      body: () => (
        <>
          <p>
            Most pool problems are fixed before the camera comes out. Send this list to the agent or the pool service a day
            ahead:
          </p>
          <KeyTakeaways
            title="Pool and backyard prep checklist"
            items={[
              <>Skim leaves and debris, and brush the steps and floor so the water is clear.</>,
              <>Remove the robotic cleaner, hoses, floats, toys and chemical floaters.</>,
              <>Take the pool cover off fully and store the reel out of sight if possible.</>,
              <>Top up the water level so the tile line looks even.</>,
              <>Turn off waterfalls and jets for still water, or leave one running if it&apos;s a feature.</>,
              <>Arrange loungers evenly, open umbrellas, put out a few towels or pillows at most.</>,
              <>Test pool, landscape and string lights for a twilight shot, and fuel the fire pit.</>,
              <>Hide pool equipment covers, trash bins and pet items.</>,
            ]}
          />
        </>
      ),
    },
    {
      id: "angles",
      title: "What are the best angles for pool photos?",
      tocLabel: "Angles",
      body: () => (
        <>
          <p>
            A pool photo has to answer two questions: how big is it, and how does it connect to the house? That&apos;s why
            the corner views work best.
          </p>
          <ComparisonTable
            caption="Pool and backyard shot list"
            columns={["Shot", "Camera position", "What it shows"]}
            rows={[
              ["Pool to house", "Far corner of the pool, raised", "Pool, patio and rear elevation together"],
              ["House to yard", "Back door or patio corner", "The view a buyer has stepping outside"],
              ["Along the long edge", "One end, low or at chest height", "Length of the pool and the landscaping beyond"],
              ["Outdoor kitchen or bar", "Two-point view from the corner", "Grill, counters and seating as one space"],
              ["Fire pit or seating area", "Slightly above seat height", "The gathering space and how it relates to the pool"],
              ["Top-down aerial", "Drone directly overhead", "Pool shape, deck and lot layout"],
              ["Elevated aerial", "Drone at a 30 to 45° tilt behind the pool", "House, pool and yard in one frame"],
            ]}
          />
          <p>
            Raise the camera. From eye level the far edge of the pool compresses into a thin strip; from 8 to 10 feet up
            (a tall tripod, a pole or a ladder on solid ground) you see the water surface and shape. Keep the camera level
            so the house&apos;s verticals stay straight, and keep the pool edge away from the frame edges, where an
            ultra-wide lens stretches it.
          </p>
        </>
      ),
    },
    {
      id: "polarizer",
      title: "Should you use a polarizer to photograph a pool?",
      tocLabel: "Polarizer",
      body: () => (
        <>
          <p>
            Yes. Glare off the water surface is polarized light, and a circular polarizer can remove much of it, so the
            water reads as clear blue instead of a reflected white sky. The effect is strongest near Brewster&apos;s angle,
            which for water is about 53° from vertical (
            <Ext href={NASA_BREWSTER}>NASA ocean-optics paper</Ext>), meaning your line of sight hits the water at roughly 37°
            above the surface. A camera raised a few feet above the deck and looking across the pool is close to that
            angle, which is one more reason to shoot elevated.
          </p>
          <Steps
            items={[
              { title: "Fit the filter", body: <>Screw a circular polarizer onto your lens. Ultra-wide lenses with a filter thread make this easy.</> },
              { title: "Rotate while watching", body: <>Turn the filter while looking at the live view until the glare drops and you can see the pool floor.</> },
              { title: "Check the sky", body: <>On ultra-wide lenses the polarizer darkens the sky unevenly. If the sky turns blotchy, back off the rotation.</> },
              { title: "Remove it indoors", body: <>Take it off for interiors; it costs light and can make window views look odd.</> },
            ]}
          />
        </>
      ),
    },
    {
      id: "light",
      title: "Day or twilight: when should you photograph a pool?",
      tocLabel: "Day or twilight",
      body: () => (
        <>
          <p>
            Shoot both if the agent will pay for it. They do different jobs:
          </p>
          <ul>
            <li>
              <strong>Daytime with sun:</strong> sunlight on clean water gives the bright turquoise that sells summer.
              Choose a time when the house doesn&apos;t throw a shadow across the pool; morning or afternoon depends on
              which way the backyard faces.
            </li>
            <li>
              <strong>Twilight:</strong> with pool, landscape and interior lights on, the water glows against a blue sky. The
              National Weather Service defines evening civil twilight as sunset until the sun&apos;s center is 6 degrees
              below the horizon (<Ext href={NWS_TWILIGHT}>NWS</Ext>). Check the window for the address with the free{" "}
              <SiteLink href="/tools/twilight-photo-time-calculator">twilight photo time calculator</SiteLink>.
            </li>
          </ul>
          <p>
            If the front and back face different directions, the twilight pool shot might be the better twilight hero than
            the front. The full method is in{" "}
            <BlogLink slug="twilight-real-estate-photography">twilight real estate photography</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "amenities",
      title: "How do you photograph outdoor kitchens, fire pits and community amenities?",
      tocLabel: "Other amenities",
      body: () => (
        <>
          <p>
            Treat each outdoor feature like a room: a clean corner view, level camera, consistent height.
          </p>
          <ul>
            <li>
              <strong>Outdoor kitchens:</strong> open the grill lid only if the inside is clean; turn on under-counter
              lights at twilight.
            </li>
            <li>
              <strong>Fire pits and fireplaces:</strong> light them for twilight frames. <BlogLink slug="hdr-real-estate-photography">Bracket</BlogLink> so the flame isn&apos;t a
              white blob.
            </li>
            <li>
              <strong>Decks, porches and screened rooms:</strong> show the view from them as well as the space itself.
            </li>
            <li>
              <strong>Views:</strong> a water or golf view may be the reason for the price. Shoot it from the deck at a
              longer focal length so it isn&apos;t a sliver on the horizon.
            </li>
            <li>
              <strong>Community amenities:</strong> for condos and planned communities, the <BlogLink slug="apartment-multifamily-photography">shared pool, clubhouse, gym</BlogLink> and
              beach access matter as much as the unit. In a beach and condo market like the Alabama Gulf Coast, where I
              run Swift Aerial Media, those shared spaces are often what the listing leads with. Ask management before you
              shoot shared areas, and avoid photographing residents.
            </li>
          </ul>
          <p>
            For vacation rentals, where the pool is often the main booking driver, see{" "}
            <BlogLink slug="airbnb-vacation-rental-photography">Airbnb and vacation rental photography</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "drone",
      title: "How do you shoot a pool with a drone?",
      tocLabel: "Drone shots",
      body: () => (
        <>
          <p>
            The top-down shot is the classic: drone directly above the pool, camera pointed straight down, so the shape,
            deck and yard read like a plan. Then add an elevated angle from behind the pool looking toward the house, and a
            higher shot that shows the lot and neighborhood. A polarizer helps here too, though glare from directly above
            is weaker than at an angle.
          </p>
          <p>Paid drone work is under <BlogLink slug="how-to-get-part-107-license">Part 107</BlogLink>, and pools bring two rules into play:</p>
          <ul>
            <li>
              <strong>People:</strong> you can&apos;t fly over people who aren&apos;t part of the operation unless
              they&apos;re under a covered structure or in a stationary vehicle, or you meet a subpart D category (
              <Ext href={ECFR_107_39}>14 CFR 107.39</Ext>). Neighbors swimming next door count.
            </li>
            <li>
              <strong>Limits:</strong> stay at or below 400 feet above ground with at least 3 statute miles of visibility (
              <Ext href={ECFR_107_51}>14 CFR 107.51</Ext>).
            </li>
          </ul>
          <p>
            Privacy matters too: frame neighboring backyards out where you can. Our guide to{" "}
            <BlogLink slug="fly-drone-over-private-property">flying a drone over private property</BlogLink> covers the
            questions agents ask, and{" "}
            <BlogLink slug="real-estate-drone-photography-tips">real estate drone photography tips</BlogLink> covers
            altitudes and angles.
          </p>
          <Callout tone="note" title="Rules change">
            <p>
              Part 107 references are from the eCFR as of December 16, 2026. Check the official text and your airspace
              before every flight. Not legal advice.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "editing",
      title: "How should you edit pool photos?",
      tocLabel: "Editing",
      body: () => (
        <>
          <p>
            Remove leaves floating on the surface, a stray hose or a pool toy you missed: those are temporary. Correct white
            balance so the water is the color it is in person. Don&apos;t push the water to an unnatural cyan, add a pool
            that doesn&apos;t exist, or erase staining and cracked coping. Buyers and inspectors will see them. For what
            your MLS permits, see{" "}
            <BlogLink slug="mls-photo-rules">MLS photo rules</BlogLink>, and for cleanup methods see{" "}
            <BlogLink slug="remove-clutter-real-estate-photos">how to remove clutter from real estate photos</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "selling",
      title: "How do you sell pool and backyard shots as an add-on?",
      tocLabel: "Selling the add-on",
      body: () => (
        <>
          <p>
            Daytime pool shots belong in the base package. Twilight and aerial pool shots take extra time, so price them as
            add-ons. A drone add-on is usually the <BlogLink slug="how-to-upsell-real-estate-agents">easiest upsell</BlogLink> for homes with a pool, because the top-down view shows
            something no ground photo can.
          </p>
          <ProductCallout title="Let agents add aerials and twilight to a pool listing when they book">
            <p>
              In ShootPortal, list drone aerials and twilight as their own services with their own prices. Agents tick them
              on your request form next to the photo package and see one instant estimate, including a travel fee based on
              real drive time.
            </p>
          </ProductCallout>
          <p>
            See how drone pilots run quotes and bookings on the{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How do you get rid of glare on pool water in photos?",
      answerText:
        "Use a circular polarizer and rotate it while watching the live view until the reflection drops. It works best when you look at the water at an angle, around 37 degrees above the surface for water, so shoot from a raised position.",
      answer: (
        <p>
          Use a circular polarizer and rotate it while watching the live view until the reflection drops. It works best when
          you look at the water at an angle, around 37 degrees above the surface for water (
          <Ext href={NASA_BREWSTER}>NASA</Ext>), so shoot from a raised position.
        </p>
      ),
    },
    {
      question: "What time of day is best to photograph a pool?",
      answerText:
        "For daytime shots, when sun is on the water and the house isn't shading the pool, which depends on which way the backyard faces. For the most dramatic shot, twilight with the pool and landscape lights on.",
      answer: (
        <p>
          For daytime shots, when sun is on the water and the house isn&apos;t shading the pool, which depends on which way
          the backyard faces. For the most dramatic shot, twilight with the pool and landscape lights on.
        </p>
      ),
    },
    {
      question: "How many pool photos should a listing include?",
      answerText:
        "Usually two to four: a pool-to-house view, a house-to-yard view, a twilight frame if it was ordered, and an aerial if the home has a drone package. Add more only for large or resort-style yards.",
      answer: (
        <p>
          Usually two to four: a pool-to-house view, a house-to-yard view, a twilight frame if it was ordered, and an aerial
          if the home has a drone package. Add more only for large or resort-style yards.
        </p>
      ),
    },
    {
      question: "Can I fly a drone over a pool with people swimming?",
      answerText:
        "Not over people who aren't part of the operation, unless they're under a covered structure or in a stationary vehicle, or the flight meets a subpart D category (14 CFR 107.39). Clear the pool or wait until swimmers leave.",
      answer: (
        <p>
          Not over people who aren&apos;t part of the operation, unless they&apos;re under a covered structure or in a
          stationary vehicle, or the flight meets a subpart D category (<Ext href={ECFR_107_39}>14 CFR 107.39</Ext>). Clear
          the pool or wait until swimmers leave.
        </p>
      ),
    },
    {
      question: "Is it OK to edit leaves out of pool photos?",
      answerText:
        "Removing temporary items like floating leaves, hoses or toys is generally accepted. Changing the water color unrealistically or hiding damage like staining or cracked coping misrepresents the property; check your MLS rules.",
      answer: (
        <p>
          Removing temporary items like floating leaves, hoses or toys is generally accepted. Changing the water color
          unrealistically or hiding damage like staining or cracked coping misrepresents the property; check your MLS rules.
        </p>
      ),
    },
  ],
  related: ["real-estate-drone-photography-tips", "exterior-real-estate-photography", "twilight-real-estate-photography"],
  cta: {
    title: "Sell the pool shot as an add-on, not a favor",
    body: "Let agents add aerials and twilight when they request the shoot, see an instant estimate, and receive the finished backyard photos in a branded gallery.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

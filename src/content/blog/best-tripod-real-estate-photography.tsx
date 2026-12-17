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
import { ProductCallout } from "@/components/blog/conversion-parts";

// Manufacturer spec pages (checked December 16, 2026).
const MANFROTTO_190 = "https://www.manfrotto.com/us-en/190xpro-aluminium-3-section-camera-tripod-mt190xpro3/";
const MANFROTTO_055 = "https://www.manfrotto.com/us-en/055-aluminum-3-section-tripod-with-horizontal-column-mt055xpro3/";
const MANFROTTO_410 = "https://www.manfrotto.com/us-en/410-junior-geared-tripod-head-easy-to-use-ergonomic-knobs-410/";
const MANFROTTO_438 = "https://www.manfrotto.com/us-en/compact-camera-leveler-438/";
const PEAK_TRAVEL = "https://www.peakdesign.com/products/travel-tripod";

export const article: BlogArticle = {
  slug: "best-tripod-real-estate-photography",
  title: "Best tripod for real estate photography: legs, heads and leveling compared",
  seoTitle: "Best Tripod for Real Estate Photography: Legs, Heads, Levels",
  description:
    "Manfrotto's 190XPRO aluminum legs weigh 2 kg and reach 160 cm, per its spec page. Compare 3 tripods, 2 heads and a leveler for straight listing photos.",
  excerpt:
    "What actually matters in a real estate tripod: stable legs at chest height, fast leg locks, a head that levels the camera without fiddling, and a weight you can carry through 30 rooms. Three sets of legs, a geared head and a leveling base compared on manufacturer specs, plus a setup routine for straight verticals.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-04",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "best tripod for real estate photography",
  secondaryKeywords: [
    "real estate photography tripod",
    "tripod for interior photography",
    "best tripod head for real estate photography",
    "geared head real estate photography",
    "leveling base for tripod",
    "manfrotto 190 real estate",
    "tripod for hdr bracketing",
  ],
  readingMinutes: 8,
  cover: {
    variant: "ranking",
    tint: "amber",
    label: "Gear Guide",
    alt: "Illustration of a ranked list of gear picks on an amber background",
  },
  quickAnswer: {
    heading: "What is the best tripod for real estate photography?",
    points: [
      <>
        <strong>Best all-round legs: Manfrotto 190XPRO aluminum (3-section).</strong> 2 kg, 160 cm maximum height and
        a 9 cm minimum, with one-handed lever locks.
      </>,
      <>
        <strong>Taller and heavier: Manfrotto 055XPRO3.</strong> 170 cm maximum height for 2.5 kg, useful over
        counters and for exteriors.
      </>,
      <>
        <strong>Smallest to carry: Peak Design Travel Tripod.</strong> Packs to about the width of a water bottle, at
        the cost of shorter, thinner legs.
      </>,
      <>
        <strong>The head matters more than the legs.</strong> A geared head such as the Manfrotto 410, or a leveling
        base under a simple head, is what gets verticals straight in camera.
      </>,
      <>
        <strong>Skip carbon fiber at first.</strong> Indoors you rarely carry the tripod far, so aluminum is the
        better value.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The best tripod for real estate photography is a stable mid-size aluminum set of legs, like the Manfrotto 190XPRO,
        topped with a head that levels precisely, like a geared head or a leveling base. Height and weight matter less
        than you think; what matters is that the camera stays perfectly still and perfectly level through a set of
        bracketed exposures in every room.
      </p>
      <p>
        This guide compares three sets of legs and two ways to level the camera, using the specs on each
        manufacturer&apos;s own page, then shows a setup routine that gets verticals straight before you press the
        shutter. If you are still choosing the body and glass, start with the{" "}
        <BlogLink slug="best-camera-for-real-estate-photography">best camera for real estate photography</BlogLink> and
        the <BlogLink slug="best-lens-for-real-estate-photography">best lens for real estate photography</BlogLink>; the
        tripod is the third piece of the same system.
      </p>
    </>
  ),
  sections: [
    {
      id: "why-tripod",
      title: "Why does real estate photography need a tripod at all?",
      tocLabel: "Why use a tripod",
      body: () => (
        <>
          <p>
            Three things about listing work make a tripod non-negotiable. First, interiors are dark compared with the
            windows, so most photographers shoot <SiteLink href="/glossary#bracketing">bracketed exposures</SiteLink> and
            blend them, which only works if every frame lines up. Second, you shoot at low ISO for clean files, which means
            slow shutter speeds that blur when hand-held. Third, buyers and agents notice leaning walls. Keeping the camera
            level and the sensor vertical is the cheapest way to get{" "}
            <SiteLink href="/glossary#vertical-correction">straight verticals</SiteLink> without cropping in post.
          </p>
          <p>
            The same tripod also has to move fast. A <BlogLink slug="how-long-real-estate-photo-shoot">typical listing</BlogLink> means dozens of setups through kitchens, bathrooms
            and bedrooms, so leg locks, head controls and weight decide how tired you are by the last room.
          </p>
        </>
      ),
    },
    {
      id: "what-to-look-for",
      title: "What should you look for in a real estate tripod?",
      tocLabel: "What to look for",
      body: () => (
        <>
          <p>Use this checklist before you buy anything, including the picks below.</p>
          <ul>
            <li>
              <strong>Height without the center column.</strong> Interiors usually look natural with the lens somewhere
              around chest height, lower in small bathrooms. Legs that reach that height with the column down are more
              stable than a raised column.
            </li>
            <li>
              <strong>A low minimum height.</strong> Useful for low-angle shots of fireplaces, pools and furniture-free
              rooms.
            </li>
            <li>
              <strong>Fast leg locks.</strong> Lever (flip) locks or twist locks both work. Pick the style you can open in
              one move, because you will do it hundreds of times a day.
            </li>
            <li>
              <strong>A precise head.</strong> Ball heads are quick but drift as you tighten them. Geared heads and
              leveling bases let you nudge level in small steps.
            </li>
            <li>
              <strong>Arca-Swiss or a quick-release plate you already own.</strong> One plate system across all heads saves
              swapping plates on the job.
            </li>
            <li>
              <strong>Weight you will actually carry.</strong> The two Manfrotto legs below weigh 2 and 2.5 kg before a
              head goes on; heavier is steadier, lighter gets used.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "best-legs",
      title: "Which tripod legs are best for real estate photography?",
      tocLabel: "Best tripod legs",
      body: () => (
        <>
          <p>
            These three cover the realistic choices: a mid-size all-rounder, a taller and heavier model, and a compact
            travel tripod. Specs come from each manufacturer&apos;s product page; prices change often, so check the
            current price on the maker&apos;s site or your dealer before you buy.
          </p>
          <ComparisonTable
            caption="Tripod legs for real estate photography compared on manufacturer specs"
            columns={["Tripod", "Max height", "Min height", "Weight", "Folded length", "Notes"]}
            rows={[
              [
                <Ext key="190" href={MANFROTTO_190}>
                  Manfrotto 190XPRO aluminum 3-section (MT190XPRO3)
                </Ext>,
                "160 cm (63 in); 135 cm (53 in) with column down",
                "9 cm (3.5 in)",
                "2 kg (4.4 lb)",
                "59 cm (23 in)",
                "Quick Power Lock levers, 90° center column, 15 kg safety payload",
              ],
              [
                <Ext key="055" href={MANFROTTO_055}>
                  Manfrotto 055 aluminum 3-section (MT055XPRO3)
                </Ext>,
                "170 cm (67 in)",
                "9 cm (3.5 in)",
                "2.5 kg (5.5 lb)",
                "61 cm (24 in)",
                "Taller, stiffer sibling of the 190 with the same lever locks and 90° column",
              ],
              [
                <Ext key="peak" href={PEAK_TRAVEL}>
                  Peak Design Travel Tripod (aluminum)
                </Ext>,
                "See Peak Design's spec tab",
                "Low mode (see spec tab)",
                "See spec tab",
                "About the diameter of a water bottle when packed",
                "Built-in ball head; compact, but thinner legs and a non-standard head",
              ],
            ]}
            note="Specs from Manfrotto's US product pages and Peak Design's product page, checked December 16, 2026. Manfrotto lists a standard warranty that can be extended up to 10 years with online registration."
          />
          <h3>Manfrotto 190XPRO aluminum: the default pick</h3>
          <p>
            The 190XPRO hits the middle of every trade-off. Manfrotto lists it at 2 kg with a maximum height of 160 cm
            (135 cm with the column down) and a minimum of 9 cm, so it reaches normal interior heights without raising the
            column and still gets low for a pool or fireplace angle. The Quick Power Lock levers open each section with a
            flick, and the center column swings to horizontal for overhead detail shots. It takes any head with a 3/8 inch
            thread, which matters because you will probably change heads before you change legs.
          </p>
          <h3>Manfrotto 055XPRO3: when you need more height</h3>
          <p>
            The 055 is the bigger version: 170 cm maximum height and 2.5 kg, per Manfrotto. The extra height helps when you
            shoot over kitchen islands, from stair landings or over a fence for an <BlogLink slug="exterior-real-estate-photography">exterior</BlogLink>, and the thicker legs are
            steadier in wind outside. The cost is half a kilogram more on every carry, which adds up over a full shoot day.
          </p>
          <h3>Peak Design Travel Tripod: for shooters who fly or walk</h3>
          <p>
            The Travel Tripod packs to roughly the diameter of a water bottle, according to Peak Design, which makes it the
            easiest of the three to carry through a condo tower or pack in a drone bag. For listing work it has two
            weaknesses: thinner lower leg sections, and an integrated ball head that you can&apos;t swap for a geared head
            without an adapter. It suits photographers who travel to shoots or also use it for drone or video work, less so
            someone shooting several houses a day from a car.
          </p>
          <p>
            Building the rest of your kit at the same time? The{" "}
            <BlogLink slug="real-estate-photography-equipment-list">real estate photography equipment list</BlogLink>{" "}
            covers lights, triggers, bags and spares.
          </p>
        </>
      ),
    },
    {
      id: "best-head",
      title: "What is the best tripod head for real estate photography?",
      tocLabel: "Best tripod head",
      body: () => (
        <>
          <p>
            The head is where straight verticals are won or lost. There are three common setups, and they trade speed for
            precision.
          </p>
          <ComparisonTable
            caption="Tripod head options for real estate photography"
            columns={["Setup", "How you level", "Speed", "Precision", "Example (maker specs)"]}
            rows={[
              [
                "Ball head",
                "Loosen, tilt by eye, tighten",
                "Fastest",
                "Low: the camera often drifts as you lock it",
                "Any quality ball head with a bubble level",
              ],
              [
                "Geared head",
                "Turn a knob for each axis in small steps",
                "Medium",
                "High: each axis moves on its own",
                <>
                  <Ext href={MANFROTTO_410}>Manfrotto 410 Junior</Ext>: 1.22 kg, 5 kg safety payload, front tilt -30° to
                  +90°
                </>,
              ],
              [
                "Leveling base plus simple head",
                "Level the base once, then pan freely",
                "Fast after the first level",
                "High for pan-level; tilt handled by the head",
                <>
                  <Ext href={MANFROTTO_438}>Manfrotto 438</Ext>: 0.65 kg, ±5° tilt range, 15 kg safety payload
                </>,
              ],
            ]}
            note="Weights, tilt ranges and payloads from Manfrotto's US product pages, checked December 16, 2026."
          />
          <p>
            For most real estate photographers, a geared head is the best single upgrade. Manfrotto&apos;s 410 Junior moves
            each axis with its own knob, so you can correct a slight lean without disturbing the framing. It weighs 1.22 kg,
            though, which nearly matches the legs.
          </p>
          <p>
            A leveling base is the lighter alternative. The Manfrotto 438 sits between the legs and the head; you level it
            once with the bubble, and from then on panning the head keeps the horizon level. It only offers about ±5° of
            adjustment, so set the legs roughly level first. Pair it with a simple pan head or ball head you already own.
          </p>
          <Callout tone="tip" title="Use the camera's level, not just the bubble">
            <p>
              The bubble on a tripod head tells you the head is level, not that the camera is. Turn on the electronic level
              in your viewfinder or live view and use it as the final check, then adjust with the geared knobs or the
              leveling base.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "setup-routine",
      title: "How do you set up a tripod for straight verticals in every room?",
      tocLabel: "Setup routine",
      body: () => (
        <>
          <p>
            A repeatable routine matters more than any single piece of gear. This takes under a minute per room once it is
            habit.
          </p>
          <Steps
            items={[
              {
                title: "Place the legs, not the camera",
                body: (
                  <>
                    Stand where the composition works, then spread the legs fully and extend the thickest sections first.
                    Keep the center column down unless you truly need the height.
                  </>
                ),
              },
              {
                title: "Set the height for the room",
                body: (
                  <>
                    Lower in small rooms and bathrooms so countertops don&apos;t dominate, higher in large open spaces.
                    The guide to <BlogLink slug="how-to-photograph-small-rooms">photographing small rooms</BlogLink>{" "}
                    covers height and lens choice for tight spaces.
                  </>
                ),
              },
              {
                title: "Level the camera",
                body: (
                  <>
                    Use the leveling base or geared head until the camera&apos;s electronic level reads flat on both axes.
                    A level sensor keeps door frames and walls vertical.
                  </>
                ),
              },
              {
                title: "Frame by moving the tripod, not tilting",
                body: (
                  <>
                    If the shot needs more floor or ceiling, change the height instead of tilting the camera, which brings
                    back leaning walls.
                  </>
                ),
              },
              {
                title: "Fire without touching",
                body: (
                  <>
                    Use the 2-second timer or a remote, and let the camera shoot the full bracket. Our{" "}
                    <BlogLink slug="hdr-real-estate-photography">HDR real estate photography</BlogLink> guide covers
                    bracket counts and spacing.
                  </>
                ),
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "budget",
      title: "How much should you spend on a real estate tripod?",
      tocLabel: "Budget",
      body: () => (
        <>
          <p>
            Spend on the head before the legs. Mid-size aluminum legs from an established brand are enough for years of
            listing work; the jump to carbon fiber mainly saves weight, which matters less when the car is parked in the
            driveway. A geared head or a leveling base, on the other hand, saves time in every single room.
          </p>
          <PickGrid
            items={[
              {
                who: "Starting out",
                pick: "Mid-size aluminum legs + leveling base",
                why: <>Use the ball head you have on a leveling base like the Manfrotto 438 until you upgrade.</>,
              },
              {
                who: "Shooting several homes a day",
                pick: "Manfrotto 190XPRO + geared head",
                why: <>Fast lever locks and precise leveling cut minutes from each room.</>,
              },
              {
                who: "Large homes and exteriors",
                pick: "Manfrotto 055XPRO3 + geared head",
                why: <>170 cm maximum height for islands, landings and fences, with steadier legs outdoors.</>,
              },
              {
                who: "Fly to shoots or carry everything",
                pick: "Peak Design Travel Tripod",
                why: <>Packs small; accept the integrated ball head and thinner legs.</>,
              },
            ]}
          />
          <p>
            Once the photos are straight in camera, the edit is mostly blending and color. ShootPortal&apos;s browser
            editor can do the blending step for you.
          </p>
          <ProductCallout title="Merge tripod brackets into HDR inside the job">
            <p>
              ShootPortal&apos;s <SiteLink href="/real-estate-photo-editor">real estate photo editor</SiteLink> merges 2
              to 9 bracketed photos into one HDR image with auto-align and deghosting, keeps the original brackets, and
              saves the result to the project the agent receives.
            </p>
          </ProductCallout>
          <KeyTakeaways
            items={[
              <>A stable mid-size aluminum tripod covers almost every listing.</>,
              <>Reach working height with the center column down.</>,
              <>A geared head or leveling base matters more than the legs.</>,
              <>Level with the camera&apos;s electronic level, not just the bubble.</>,
              <>Change height instead of tilting to keep verticals straight.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is a carbon fiber tripod worth it for real estate photography?",
      answerText:
        "Usually not at first. Carbon fiber saves weight and damps vibration a little, but indoors you rarely carry the tripod far and there is no wind. Put the money into a geared head or leveling base, then consider carbon if you travel or hike to shoots.",
      answer: (
        <p>
          Usually not at first. Carbon fiber saves weight and damps vibration a little, but indoors you rarely carry the
          tripod far and there is no wind. Put the money into a geared head or leveling base, then consider carbon if you
          travel or hike to shoots.
        </p>
      ),
    },
    {
      question: "How tall should my tripod be for interior photos?",
      answerText:
        "Tall enough to reach about chest height with the center column down. Most interiors look natural from around there, and lower in small rooms. A raised center column is less stable, so treat it as a backup for occasional high shots.",
      answer: (
        <p>
          Tall enough to reach about chest height with the center column down. Most interiors look natural from around
          there, and lower in small rooms. A raised center column is less stable, so treat it as a backup for occasional
          high shots.
        </p>
      ),
    },
    {
      question: "Do I need a geared head for real estate photography?",
      answerText:
        "No, but it is the fastest way to get level, straight verticals in camera. A leveling base under a simple head is a lighter, cheaper alternative. A plain ball head works if you check the camera's electronic level after tightening.",
      answer: (
        <p>
          No, but it is the fastest way to get level, straight verticals in camera. A leveling base under a simple head is
          a lighter, cheaper alternative. A plain ball head works if you check the camera&apos;s electronic level after
          tightening.
        </p>
      ),
    },
    {
      question: "Can I use a travel tripod for real estate photography?",
      answerText:
        "Yes, if it holds the camera still through a full bracket. Travel tripods pack small but have thinner legs and often a fixed ball head, so leveling takes longer. They suit photographers who fly or walk to shoots more than those working from a car.",
      answer: (
        <p>
          Yes, if it holds the camera still through a full bracket. Travel tripods pack small but have thinner legs and
          often a fixed ball head, so leveling takes longer. They suit photographers who fly or walk to shoots more than
          those working from a car.
        </p>
      ),
    },
    {
      question: "Can the same tripod work for real estate video?",
      answerText:
        "For locked-off shots, yes. For smooth pans you need a fluid video head, which a photo geared head is not. Many shooters keep one set of legs and swap heads, or use a gimbal for moving shots.",
      answer: (
        <p>
          For locked-off shots, yes. For smooth pans you need a fluid video head, which a photo geared head is not. Many
          shooters keep one set of legs and swap heads, or use a gimbal for moving shots.
        </p>
      ),
    },
  ],
  related: [
    "best-camera-for-real-estate-photography",
    "best-lens-for-real-estate-photography",
    "real-estate-photography-equipment-list",
  ],
  cta: {
    title: "Shoot straight, then deliver the gallery and get paid.",
    body: "Merge brackets in the browser, deliver full-size and MLS-size photos in a branded client portal, and unlock downloads when the invoice is paid. ShootPortal takes 0% of client payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

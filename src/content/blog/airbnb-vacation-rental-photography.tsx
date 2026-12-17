import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  InlineCta,
  KeyTakeaways,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";

const AIRBNB_PHOTO_TOUR = "https://www.airbnb.com/help/article/3509";
const AIRBNB_HOME_TOUR = "https://www.airbnb.com/resources/hosting-homes/a/how-to-organize-listing-photos-into-a-home-tour-456";
const AIRBNB_GROUND_RULES = "https://www.airbnb.com/help/article/2895";
const VRBO_PHOTOS = "https://help.vrbo.com/articles/Vrbo-photo-guidelines";
const THUMBTACK_RE = "https://www.thumbtack.com/p/real-estate-photography-prices";
const FAA_BECOME_PILOT = "https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot";

export const article: BlogArticle = {
  slug: "airbnb-vacation-rental-photography",
  title: "Airbnb photography: how to shoot vacation rentals that book (and price it)",
  seoTitle: "Airbnb photography: shoot vacation rentals that book",
  description:
    "Airbnb wants photos of at least 1024 x 683 pixels and puts the first 5 up front. Get a room-by-room shot list, platform rules and a way to price rentals.",
  excerpt:
    "Vacation rental hosts and property managers buy photos again and again: new listings, refreshes, new furniture, new seasons. This guide covers what Airbnb and Vrbo require, how a rental shoot differs from a listing shoot, a shot list built around Airbnb's photo tour, and how to price per property and per portfolio.",
  category: "real-estate-photography",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-17",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "airbnb photography",
  secondaryKeywords: [
    "vacation rental photography",
    "airbnb photographer",
    "short term rental photography",
    "vrbo photography",
    "airbnb photo requirements",
    "airbnb photo tour",
    "how much does airbnb photography cost",
    "airbnb listing photos",
  ],
  readingMinutes: 9,
  cover: {
    variant: "media",
    tint: "teal",
    label: "Guide",
    alt: "Illustration of a photo gallery grid on a teal background",
  },
  quickAnswer: {
    heading: "What makes Airbnb photography different?",
    points: [
      <>
        <strong>The first 5 photos sell the stay.</strong> Airbnb shows them prominently, and the first one is the large
        photo in search.
      </>,
      <>
        <strong>Shoot for the photo tour:</strong> at least one photo of every room and space, at least 1024 x 683
        pixels. Vrbo requires at least 6 photos and no watermarks or text.
      </>,
      <>
        <strong>Sell the experience, not just square footage:</strong> amenities, the view, the bed setup and the details
        guests search for.
      </>,
      <>
        <strong>Keep it accurate.</strong> Airbnb asks hosts to remove photos edited to hide flaws or add amenities.
      </>,
      <>
        <strong>Price per property size, plus a portfolio rate</strong> for managers, and plan for repeat refresh shoots.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Airbnb photography</strong> is listing photography built to win a booking instead of a buyer: bright,
        accurate photos of every room, with the amenities and view that guests filter for front and center. Airbnb says
        the first 5 photos matter most because they are displayed prominently on the listing, and its photo tour wants at
        least one photo of every room.
      </p>
      <p>
        I shoot on the Gulf Coast of Alabama, a beach and condo market where a big share of homes are rentals, so the
        owner of a listing today is often a host tomorrow. Hosts and property managers are a good market for a real
        estate photographer: they need new photos when they furnish, renovate or change managers, and <BlogLink slug="apartment-multifamily-photography">a manager with
        twenty units</BlogLink> can become a steady client. This guide covers the platform rules, the shot list, the shoot itself
        and how to price it.
      </p>
    </>
  ),
  sections: [
    {
      id: "platform-requirements",
      title: "What photo requirements do Airbnb and Vrbo have?",
      tocLabel: "Platform requirements",
      body: () => (
        <>
          <p>
            The platforms publish only a few hard rules. The rest is guidance, but it tells you what the host will be
            judged on.
          </p>
          <ComparisonTable
            caption="Airbnb and Vrbo listing photo rules"
            columns={["", "Airbnb", "Vrbo"]}
            rows={[
              [
                "Minimum size",
                <span key="a1">
                  At least 1024 x 683 px; bigger is better (<Ext href={AIRBNB_PHOTO_TOUR}>Airbnb help</Ext>)
                </span>,
                <span key="v1">
                  At least 1024 x 683 px; ideally 3840 x 2160 or higher (<Ext href={VRBO_PHOTOS}>Vrbo help</Ext>)
                </span>,
              ],
              ["Photo count", "No total stated; every room needs at least one photo to appear in the photo tour", "At least 6 unique photos, kept published"],
              ["What guests see first", "First 5 photos; the first is the large search photo", "Horizontal photos display best"],
              ["Not allowed", "Edits that hide flaws or damage, or add amenities the listing doesn't have", "Watermarks, logos, borders, text overlays, collages, black and white"],
            ]}
            note="From each platform's help pages, checked December 16, 2026."
          />
          <p>
            Airbnb&apos;s photo tour sorts listing photos into rooms with its own AI, and hosts can move photos between
            rooms and reorder them (<Ext href={AIRBNB_HOME_TOUR}>Airbnb Resource Center</Ext>). That changes how you shoot:
            a guest can tap &quot;Bedroom 2&quot; and expect to see it. Cover every space, and give each room at least two
            angles so the tour doesn&apos;t look thin.
          </p>
          <Callout tone="warning" title="Accuracy is enforced">
            <p>
              Airbnb&apos;s ground rules say photos must accurately represent the space, and that it will ask hosts to
              remove content where AI or other editing was used to hide flaws or damage or add amenities (
              <Ext href={AIRBNB_GROUND_RULES}>Ground rules for home hosts</Ext>). Repeated violations can lead to
              suspension. Correct exposure and color freely; don&apos;t remove stains, swap skies over a view that isn&apos;t
              there, or stage furniture the guest won&apos;t find.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "how-different",
      title: "How is a vacation rental shoot different from a listing shoot?",
      tocLabel: "Rental vs listing shoots",
      body: () => (
        <>
          <p>
            The technique is the same as any interior shoot: tripod, level camera, bracketed or flash-blended exposures,
            straight verticals. If you need the foundation, start with{" "}
            <BlogLink slug="how-to-photograph-real-estate">how to photograph real estate</BlogLink>. What changes is the
            buyer and what they need to see.
          </p>
          <ComparisonTable
            caption="Listing shoot vs vacation rental shoot"
            columns={["", "Listing shoot (agent)", "Rental shoot (host or manager)"]}
            rows={[
              ["Who it persuades", "A buyer deciding whether to tour", "A guest deciding whether to book for a few nights"],
              ["Staging", "Often empty or seller's furniture", "Fully furnished and styled; beds made hotel tight"],
              ["Details", "Few detail shots", "Coffee bar, linens, game room, workspace, welcome touches"],
              ["Amenities", "Mentioned in remarks", "Pool, hot tub, grill, beach access, view and parking all photographed"],
              ["People", "Banned by most MLSs", "Not addressed in Airbnb's or Vrbo's photo help pages; most hosts skip them"],
              ["How often", "Once per sale", "New listing, refresh, renovation, seasonal or new manager"],
              ["Turnaround", "Before the listing goes live", "Often between guest stays, so scheduling is tight"],
            ]}
          />
          <p>
            Scheduling is the hidden difference. You usually shoot on a turnover day, after cleaners and before the next
            check-in. Book the cleaning first, then the shoot, and ask the host for the access code and any lock or alarm
            instructions in writing.
          </p>
        </>
      ),
    },
    {
      id: "shot-list",
      title: "What shots does an Airbnb listing need?",
      tocLabel: "Shot list",
      body: () => (
        <>
          <p>
            Plan around the first five photos and the photo tour. The first five should answer &quot;why stay here?&quot;
            before a guest scrolls. A typical order:
          </p>
          <Steps
            items={[
              { title: "The hero", body: "The one shot that sells the stay: the view from the balcony, the pool at dusk, or the main living space with the view through the windows." },
              { title: "Main living area", body: "Wide, from the corner, showing seating for the full guest count." },
              { title: "Primary bedroom", body: "The bed made, nightstands lit, shot from the doorway or corner." },
              { title: "Kitchen", body: "Counters cleared except a few styled items; show the dining space if it's connected." },
              { title: "The standout amenity", body: "Hot tub, game room, beach access path, dock or fire pit." },
            ]}
          />
          <p>After those, cover every room for the tour, then details:</p>
          <ul>
            <li>
              <strong>Every bedroom</strong> with its bed configuration clear (bunks, queen, sleeper sofa opened up if it
              counts toward the guest total).
            </li>
            <li>
              <strong>Every bathroom</strong>, plus a detail of the shower if it&apos;s a selling point.
            </li>
            <li>
              <strong>Outdoor spaces</strong>: balcony, pool, grill, yard. Our guide to{" "}
              <BlogLink slug="photograph-pools-outdoor-amenities">photographing pools and outdoor amenities</BlogLink>{" "}
              covers reflections and timing.
            </li>
            <li>
              <strong>Details guests filter for</strong>: workspace and desk, washer and dryer, coffee setup, parking,
              accessibility features.
            </li>
            <li>
              <strong>Building and location</strong> for condos: the pool deck, the beach walkover, the lobby, and the view
              from the unit&apos;s floor.
            </li>
          </ul>
          <p>
            For how many photos is enough, see{" "}
            <BlogLink slug="how-many-photos-for-real-estate-listing">how many photos a listing needs</BlogLink>. Rentals
            usually need more than a sale listing, because every room should appear in the tour.
          </p>
        </>
      ),
    },
    {
      id: "shooting-tips",
      title: "How do you shoot a vacation rental so it books?",
      tocLabel: "Shooting tips",
      body: () => (
        <>
          <ul>
            <li>
              <strong>Use a <BlogLink slug="best-lens-for-real-estate-photography">moderate wide angle</BlogLink>.</strong> Ultra-wide shots make rooms feel bigger than they are, and
              guests notice at check-in. The accuracy rule above is about more than editing.
            </li>
            <li>
              <strong>Shoot horizontal.</strong> Vrbo says horizontal displays best. Shoot a few verticals for the
              host&apos;s social posts.
            </li>
            <li>
              <strong>Turn every light on and balance color.</strong> Mixed warm bulbs and daylight look dirty. Ask the host
              to swap mismatched bulbs before the shoot.
            </li>
            <li>
              <strong>Style lightly.</strong> A tray on the ottoman, folded towels, one plant. Remove the remotes, cords,
              cleaning supplies, house-rule signs and lockbox.
            </li>
            <li>
              <strong>Time the view.</strong> In a beach market, the view is the product. Check sun direction for
              balconies and plan a <BlogLink slug="twilight-real-estate-photography">twilight hero</BlogLink> if the host will pay for it.
            </li>
            <li>
              <strong>Aerials need a <BlogLink slug="how-to-get-part-107-license">Part 107 certificate</BlogLink></strong> when you are paid. The FAA&apos;s{" "}
              <Ext href={FAA_BECOME_PILOT}>commercial pilot page</Ext> covers the requirements. Condo towers on a busy
              beach also bring flying-over-people limits, so plan the flight around the crowd.
            </li>
          </ul>
          <p>
            Deliver <BlogLink slug="mls-photo-size-requirements">at least 2048 px on the long edge</BlogLink> (above both platforms&apos; minimum), with no watermark or logo, and
            name files by room so the host can sort them into the photo tour quickly.
          </p>
        </>
      ),
    },
    {
      id: "pricing",
      title: "How much should you charge for Airbnb photography?",
      tocLabel: "Pricing",
      body: (ctx) => (
        <>
          <p>
            No public survey of vacation rental photography rates turned up in our research. The closest reference is
            Thumbtack&apos;s real estate photography data: a national average of about $185 to $343 per job (
            <Ext href={THUMBTACK_RE}>Thumbtack</Ext>, updated October 28, 2026). Rental shoots usually run longer than
            listing shoots because of styling, detail shots and amenities, so price from your time, not from that range.
          </p>
          <ComparisonTable
            caption="A pricing structure for vacation rental photography"
            columns={["Price element", "How to set it", "Why"]}
            rows={[
              ["Base by size", "Tiers by bedrooms (studio to 2, 3 to 4, 5+)", "Bedrooms drive room count and time on site"],
              ["Photo count", "Set a range per tier (for example, 25 to 40)", "Stops open-ended detail requests"],
              ["Add-ons", "Twilight, aerials, video tour, amenity detail set", "The view and pool are what book beach rentals"],
              ["Travel", "Charge by driving distance beyond a free zone", "Rental markets spread along coasts and lakes"],
              ["Portfolio rate", "Per-property discount for managers booking several units", "Steady work for a lower margin per job"],
              ["Refresh shoot", "A lighter package for re-shooting changed rooms", "Keeps repeat clients from shopping around"],
            ]}
            note="Structure only. Set your numbers from your hours and local market."
          />
          <p>
            Run your numbers through the free{" "}
            <SiteLink href="/tools/real-estate-photography-pricing-calculator">real estate photography pricing calculator</SiteLink>, and see{" "}
            <BlogLink slug="photography-packages">how to build photography packages</BlogLink> for tiering. A{" "}
            <SiteLink href="/photography-booking-software">booking system with instant estimates</SiteLink> lets hosts
            pick a tier and see the price without a phone call.
          </p>
          <InlineCta
            trialDays={ctx.trialDays}
            title="Quote rental shoots with travel priced from real drive time"
            body="Hosts pick a package on your booking form and see an instant estimate with the travel fee from Google driving miles. Galleries unlock downloads when the job is paid."
          />
        </>
      ),
    },
    {
      id: "finding-clients",
      title: "Where do you find vacation rental photography clients?",
      tocLabel: "Finding clients",
      body: () => (
        <>
          <p>
            Property managers are the best clients: one relationship, many units, recurring refreshes. Look for them
            through:
          </p>
          <ul>
            <li>
              <strong>Local vacation rental management companies.</strong> Search the rentals in your market on Airbnb and
              Vrbo and note which listings are run by managers, then pitch the ones with weak photos.
            </li>
            <li>
              <strong>Cleaning and turnover companies.</strong> They know every new host first.
            </li>
            <li>
              <strong>Agents who sell investment property.</strong> A buyer who closes on a rental needs photos before the
              first guest.
            </li>
            <li>
              <strong><BlogLink slug="interior-design-photography">Interior designers and furnishing companies</BlogLink></strong> who set up rentals and need portfolio shots.
            </li>
          </ul>
          <p>
            The outreach principles are the same as with agents; see{" "}
            <BlogLink slug="how-to-get-real-estate-photography-clients">how to get real estate photography clients</BlogLink>.
            For hotels and larger hospitality properties, the shoot and the buyer change again:{" "}
            <BlogLink slug="hotel-hospitality-photography">hotel and hospitality photography</BlogLink>.
          </p>
          <KeyTakeaways
            items={[
              <>The first 5 photos and a complete room-by-room tour do most of the selling on Airbnb.</>,
              <>Deliver at least 1024 x 683 px (2048 px or more is safer), no watermarks, horizontal.</>,
              <>Accuracy is enforced: correct light and color, never hide flaws or add amenities.</>,
              <>Price by bedrooms, add twilight and aerials, and give managers a portfolio rate.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What size should Airbnb photos be?",
      answerText:
        "Airbnb asks for at least 1024 x 683 pixels and says bigger is better. Vrbo has the same minimum and recommends 3840 x 2160 or higher. Delivering at least 2048 pixels on the long edge, horizontal, covers both.",
      answer: (
        <p>
          Airbnb asks for at least 1024 x 683 pixels and says bigger is better. Vrbo has the same minimum and recommends
          3840 x 2160 or higher. Delivering at least 2048 pixels on the long edge, horizontal, covers both.
        </p>
      ),
    },
    {
      question: "How many photos should an Airbnb listing have?",
      answerText:
        "Airbnb doesn't set a total, but every room or space needs at least one photo to appear in the photo tour, and the first 5 carry the most weight. Vrbo requires at least 6. Most rentals need more photos than a sale listing because every bedroom, bathroom and amenity should be shown.",
      answer: (
        <p>
          Airbnb doesn&apos;t set a total, but every room or space needs at least one photo to appear in the photo tour,
          and the first 5 carry the most weight. Vrbo requires at least 6. Most rentals need more photos than a sale
          listing because every bedroom, bathroom and amenity should be shown.
        </p>
      ),
    },
    {
      question: "Does Airbnb still offer free professional photography?",
      answerText:
        "Airbnb's current host help pages about listing photos don't describe a free photography service for home listings, so assume hosts need to hire their own photographer. Check Airbnb's Resource Center for any current program in your area.",
      answer: (
        <p>
          Airbnb&apos;s current host help pages about listing photos don&apos;t describe a free photography service for
          home listings, so assume hosts need to hire their own photographer. Check Airbnb&apos;s Resource Center for any
          current program in your area.
        </p>
      ),
    },
    {
      question: "Can I use virtual staging or sky replacement for Airbnb photos?",
      answerText:
        "Be careful. Airbnb will ask hosts to remove content edited to hide flaws or damage, add amenities that aren't there, or otherwise misrepresent the listing. A guest arriving at a furnished rental will see the real furniture and the real view, so stage physically and shoot real skies.",
      answer: (
        <p>
          Be careful. Airbnb will ask hosts to remove content edited to hide flaws or damage, add amenities that aren&apos;t
          there, or otherwise misrepresent the listing. A guest arriving at a furnished rental will see the real furniture
          and the real view, so stage physically and shoot real skies.
        </p>
      ),
    },
    {
      question: "Do I need a drone license to shoot aerials of a rental?",
      answerText:
        "If you're paid for the job, yes: commercial drone flights in the US fall under Part 107 and require a Remote Pilot Certificate from the FAA. Check airspace and plan around people, especially at beach condos.",
      answer: (
        <p>
          If you&apos;re paid for the job, yes: commercial drone flights in the US fall under Part 107 and require a Remote
          Pilot Certificate from the FAA. Check airspace and <BlogLink slug="drone-operations-over-people">plan around people</BlogLink>, especially at beach condos.
        </p>
      ),
    },
  ],
  related: ["how-to-photograph-real-estate", "photography-packages", "hotel-hospitality-photography"],
  cta: {
    title: "Book rental shoots and deliver galleries hosts can sort in minutes.",
    body: "Hosts and managers request a shoot from your booking form with an instant estimate and drive-time travel fee, pay online, and download full-size or MLS-size files from a branded gallery.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

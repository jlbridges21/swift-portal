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
import { ChecklistCard } from "@/components/blog/business-diagrams";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { FreeResourceCallout } from "@/components/blog/free-resource-callout";

// Manufacturer specs (checked December 16, 2026).
const DJI_AIR3S = "https://www.dji.com/air-3s/specs";
const DJI_MINI4 = "https://www.dji.com/mini-4-pro/specs";
// FAA and federal rules.
const ECFR_107_29 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.29";
const ECFR_107_51 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.51";
const ECFR_107_39 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.39";
const FAA_B4UFLY = "https://www.faa.gov/uas/getting_started/b4ufly";
const FAA_TFR = "https://www.faa.gov/uas/getting_started/temporary_flight_restrictions";
// MLS rules (examples; every MLS sets its own).
const CRMLS_FAQ = "https://kb.crmls.org/wp-content/uploads/2019/04/2026_Photographs_and_Media_FAQs.pdf";
const STELLAR_PHOTO_RULES = "https://stellarmls.com/photorules";

export const article: BlogArticle = {
  slug: "real-estate-drone-photography-tips",
  title: "Real Estate Drone Photography Tips: The Shots, Settings and Safety Checks That Sell a Listing",
  seoTitle: "Real Estate Drone Photography Tips: Shots, Settings, Safety",
  description:
    "Fly a 45-degree front, a top-down lot and a context shot, bracket 5 frames at 0.7 EV, and set return-to-home above the trees. Shot list and checklist inside.",
  excerpt:
    "A practical field guide to listing aerials: the shots and heights that sell a property, camera settings and bracketing that hold the sky and the shadows, a preflight checklist built around FAA rules, twilight aerials done legally, and editing and MLS notes.",
  category: "drone-business",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "real estate drone photography tips",
  secondaryKeywords: [
    "drone real estate photography",
    "real estate drone shots",
    "aerial real estate photography tips",
    "drone settings for real estate photography",
    "real estate drone shot list",
    "drone bracketing real estate",
    "twilight drone photography real estate",
    "drone return to home altitude",
  ],
  readingMinutes: 9,
  cover: {
    variant: "drone",
    tint: "emerald",
    label: "Field Guide",
    alt: "Illustration of a drone over a house with a checklist on an emerald background",
  },
  quickAnswer: {
    heading: "What are the most useful real estate drone photography tips?",
    points: [
      <>
        <strong>Shoot a fixed set of aerials:</strong> a 45-degree front, the rear, a top-down of the lot, a
        neighborhood context shot and the nearest water or amenity.
      </>,
      <>
        <strong>Bracket every still:</strong> 5 frames at 0.7 EV in DNG, hovering still, then merge to HDR.
      </>,
      <>
        <strong>Check airspace, TFRs and wind before you drive out,</strong> and get LAANC authorization in controlled
        airspace.
      </>,
      <>
        <strong>Set return-to-home altitude above the tallest trees and buildings</strong> around the launch point,
        every flight.
      </>,
      <>
        <strong>Twilight aerials need anti-collision lighting</strong> visible for 3 statute miles under Part 107. Get the sunset-plus-30-minute window for your shoot with the <SiteLink href="/tools/twilight-photo-time-calculator">twilight photo time calculator</SiteLink>.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The most useful <strong>real estate drone photography tips</strong> come down to three habits: fly a fixed shot
        list at heights that show the property in its setting, bracket every still so the sky and the shadows both
        hold detail, and run the same <SiteLink href="/resources/drone-preflight-checklist">preflight checklist</SiteLink> every time. Do those three and your aerials will look
        consistent from listing to listing, and you&apos;ll avoid the mistakes that cost a drone or a client.
      </p>
      <p>
        I&apos;m Jackson, a Part 107 pilot on the Gulf Coast of Alabama, a beach and condo market. This guide is a
        field checklist for listing aerials: the shots, the settings, the safety checks (including
        one I learned by losing a drone), and the editing and MLS rules that decide whether the photos get used.
      </p>
    </>
  ),
  sections: [
    {
      id: "shot-list",
      title: "What aerial shots sell a real estate listing?",
      tocLabel: "Aerial shot list",
      body: () => (
        <>
          <p>
            Aerials answer the questions ground photos can&apos;t: how big is the lot, what is next door, and how far is
            it to the water, the park or downtown. Heights below are starting points to adjust for the house and its
            surroundings, always within the <BlogLink slug="drone-altitude-limit-400-feet">400-foot limit</BlogLink> in{" "}
            <Ext href={ECFR_107_51}>14 CFR 107.51</Ext>.
          </p>
          <ComparisonTable
            caption="Real estate aerial shot list with starting heights"
            columns={["Shot", "Starting height", "Camera angle", "What it shows"]}
            rows={[
              ["Front 45-degree", "30 to 60 ft", "Tilted down about 15 to 30 degrees, from a front corner", "Roofline, front and one side, yard depth"],
              ["Front straight-on", "20 to 40 ft", "Level or slightly down, centered", "Curb appeal over fences and parked cars"],
              ["Rear 45-degree", "30 to 60 ft", "From each back corner", "Pool, deck, backyard size, privacy"],
              ["Top-down lot", "100 to 200 ft", "Straight down (gimbal at -90 degrees)", "Lot shape and lines, driveway, outbuildings"],
              ["Neighborhood context", "150 to 400 ft", "Tilted toward the nearest landmark", "Street, neighbors, how the home sits in the area"],
              ["Water or amenity proximity", "100 to 400 ft", "House in the foreground, amenity behind", "Distance to beach, lake, golf, marina, school"],
              ["Twilight aerial", "30 to 80 ft", "Front 45-degree with interior lights on", "A feature shot for the listing and social posts"],
            ]}
            note="Starting points, not rules. Adjust for trees, roof pitch, lot size and what the agent wants to sell."
          />
          <h3>Tips that make each shot work</h3>
          <ul>
            <li>
              <strong>Lower is often better for the hero shot.</strong> A front aerial from too high flattens the house
              into a roof. Keep the front elevation visible.
            </li>
            <li>
              <strong>Use the telephoto for proximity.</strong> If your drone has a 70 mm camera, a shot from behind the
              house toward the beach or golf course shows the distance honestly without the wide-angle stretch.
            </li>
            <li>
              <strong>Keep the house in the frame of every context shot.</strong> A pretty shot of the lake with no
              listing in it doesn&apos;t help the buyer.
            </li>
            <li>
              <strong>Match the sun.</strong> Shoot the front when it&apos;s lit. For a north-facing front, plan for
              overcast light or <BlogLink slug="twilight-real-estate-photography">a twilight shot</BlogLink>.
            </li>
          </ul>
          <FreeResourceCallout
            resource="real-estate-photography-shot-list"
            note="The full room-by-room list, with exterior, twilight and drone shots, plus a prep list to send the agent before the shoot."
          />
          <p>
            The aerial set you deliver is also what you price. For packages, add-on rates and how to charge for
            controlled-airspace jobs, see{" "}
            <BlogLink slug="real-estate-drone-photography-pricing">real estate drone photography pricing</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "camera-settings",
      title: "What camera settings work best for drone real estate photos?",
      tocLabel: "Camera settings",
      body: () => (
        <>
          <p>
            For ground interiors, see <BlogLink slug="real-estate-photography-camera-settings">real estate photography camera settings</BlogLink>.
          </p>
          <ul>
            <li>
              <strong>Shoot DNG (RAW) plus JPEG</strong> so you can recover highlights and adjust white balance later.
            </li>
            <li>
              <strong>Lowest ISO.</strong> Small drone sensors get noisy fast. Keep ISO at its base value in daylight and
              let the shutter speed change instead.
            </li>
            <li>
              <strong>Aperture is fixed on most models.</strong> The Mini 4 Pro (f/1.7) and Air 3S (f/1.8) have fixed
              apertures, per DJI&apos;s specs, so exposure comes from shutter speed and ISO.
            </li>
            <li>
              <strong>Lock white balance</strong> to a fixed value (daylight, around 5500K, is a good start) so every
              frame in the set matches.
            </li>
            <li>
              <strong>Use the histogram, not the screen.</strong> Phone and controller screens look brighter outdoors
              than the file is.
            </li>
            <li>
              <strong>Full resolution or 12 MP?</strong> On the Mini 4 Pro and Air 3S, DJI lists 7-frame brackets only
              in 12 MP mode; at 48 or 50 MP you get 3 or 5 frames. For most MLS and web use, 5 frames at full
              resolution is a good default.
            </li>
            <li>
              <strong>For video, use ND filters</strong> so you can keep the shutter near double the frame rate (1/60 at
              30 fps) for natural motion.
            </li>
          </ul>
          <p>
            If you&apos;re still choosing an aircraft, sensor size matters most for the shots above. The comparison of
            the <BlogLink slug="best-drone-for-real-estate-photography">best drone for real estate photography</BlogLink>{" "}
            lays out each model&apos;s sensor, bracketing and wind rating.
          </p>
        </>
      ),
    },
    {
      id: "bracketing",
      title: "How do you bracket aerial photos for HDR?",
      tocLabel: "Bracketing aerials",
      body: () => (
        <>
          <p>
            A bright sky and a shaded front porch rarely fit in one exposure. Automatic exposure bracketing (AEB), the basis of <BlogLink slug="hdr-real-estate-photography">HDR real estate photography</BlogLink>, solves
            it: DJI&apos;s <Ext href={DJI_AIR3S}>Air 3S</Ext> and <Ext href={DJI_MINI4}>Mini 4 Pro</Ext> both shoot 3, 5
            or 7 frames at 0.7 EV steps. Five frames at 0.7 EV cover 2.8 stops, which handles most daylight exteriors.
          </p>
          <Steps
            items={[
              {
                title: "Set AEB to 5 frames",
                body: "Choose AEB in the photo mode menu, 5 frames, and set the middle exposure so the histogram is centered.",
              },
              {
                title: "Hover and let the drone settle",
                body: "Wait two or three seconds after you stop moving. Any drift between frames makes ghosting in the merge.",
              },
              {
                title: "Take two sets in wind",
                body: "If it's gusty, shoot each angle twice and keep the sharper set. Move closer or lower if the drone can't hold position.",
              },
              {
                title: "Merge with alignment on",
                body: "Merge in your HDR software with auto-align and deghosting, which corrects small shifts between frames and moving leaves or cars.",
              },
              {
                title: "Finish like a ground photo",
                body: "Level the horizon, correct the lens, set white balance across the set, then export.",
              },
            ]}
          />
          <ProductCallout title="Merge aerial brackets and deliver them from the same project">
            <p>
              ShootPortal&apos;s{" "}
              <SiteLink href="/real-estate-photo-editor">real estate photo editor</SiteLink> merges 2 to 9 bracketed photos
              in the browser with auto-align and deghosting, and the finished aerials go straight to the client&apos;s
              delivery page with full-size, MLS-size (2048px) and ZIP downloads. For DJI DNG files, the editor works from
              the full-size image stored inside the file, so do heavy RAW recovery in Lightroom if you need it.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "flight-checklist",
      title: "How should you plan a real estate drone flight safely?",
      tocLabel: "Preflight checklist",
      body: () => (
        <>
          <p>
            Most problems on a listing flight are decided before takeoff. Run the same list every time, part at your desk
            when you book and part on site.
          </p>
          <ChecklistCard
            groups={[
              {
                title: "At booking",
                items: [
                  <>
                    Check the address in the FAA&apos;s <Ext href={FAA_B4UFLY}>B4UFLY</Ext> app or <BlogLink slug="best-laanc-apps">a LAANC app</BlogLink> for
                    controlled airspace.
                  </>,
                  <>
                    If it&apos;s controlled, plan a <SiteLink href="/glossary#laanc">LAANC</SiteLink> request for your
                    altitude, or a manual authorization if the grid altitude is too low.
                  </>,
                  <>
                    Check for <Ext href={FAA_TFR}>temporary flight restrictions</Ext> again the day before.
                  </>,
                  <>Ask the agent about HOA rules, gated communities and where you can launch.</>,
                ],
              },
              {
                title: "Weather",
                items: [
                  <>Compare <BlogLink slug="drone-wind-limits">forecast wind and gusts</BlogLink> with your drone&apos;s rated wind resistance, and fly well below it.</>,
                  <>Visibility of at least 3 statute miles and 500 feet below clouds (14 CFR 107.51).</>,
                  <><BlogLink slug="drone-battery-care">Cold shortens battery life</BlogLink>; warm batteries before flight.</>,
                ],
              },
              {
                title: "On site",
                items: [
                  <>
                    Walk the property: trees, power lines, chimneys, flagpoles and roof antennas around the launch point.
                  </>,
                  <>
                    Note people nearby. Part 107 limits flying over people who aren&apos;t part of the operation (
                    <Ext href={ECFR_107_39}>14 CFR 107.39</Ext>).
                  </>,
                  <>Launch from an open spot with a clear path straight up.</>,
                ],
              },
              {
                title: "Aircraft",
                items: [
                  <>Charged batteries, undamaged props, current firmware, compass and GPS ready.</>,
                  <><BlogLink slug="remote-id-drone-requirements">Remote ID</BlogLink> broadcasting and your registration number on the aircraft.</>,
                  <>
                    <SiteLink href="/glossary#return-to-home">Return-to-home</SiteLink> altitude set above the tallest
                    obstacle nearby.
                  </>,
                ],
              },
            ]}
          />
          <p>
            New to authorizations near airports? <BlogLink slug="laanc-explained">LAANC</BlogLink> explains how the
            requests work, what the facility map altitudes mean and how long approval takes.
          </p>
        </>
      ),
    },
    {
      id: "return-to-home",
      title: "Why should return-to-home altitude be above the trees?",
      tocLabel: "Return-to-home altitude",
      body: () => (
        <>
          <p>
            Because return-to-home (RTH) is the one maneuver you don&apos;t steer. When the signal drops or the battery
            runs low, most drones first climb from wherever they are to the RTH altitude you set, then fly back toward the
            takeoff point. If there are branches above the drone during that climb, or trees taller than the RTH altitude
            on the way back, it flies into them.
          </p>
          <p>
            That&apos;s how I lost a drone: return-to-home kicked in and the climb took it straight into a tree canopy.
            The fix is simple, and it belongs on every preflight, not just the first flight of the day.
          </p>
          <Callout tone="warning" title="Make RTH altitude part of every preflight">
            <p>
              Before each flight, look at the tallest trees, buildings and power lines around the launch point and set RTH
              altitude clearly above them. Re-check it when you move to a new launch spot. Don&apos;t hover under overhanging branches,
              where an automatic climb has nowhere to go. Read your drone&apos;s manual for how its RTH behaves, and
              don&apos;t count on obstacle sensing to catch thin branches, especially in low light.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "twilight-aerials",
      title: "Can you fly twilight aerials under Part 107?",
      tocLabel: "Twilight aerials",
      body: () => (
        <>
          <p>
            Yes, with lighting. Under <Ext href={ECFR_107_29}>14 CFR 107.29</Ext>, flying during civil twilight (the 30
            minutes after official sunset, or before sunrise, outside Alaska) requires anti-collision lighting visible for
            at least 3 statute miles. Flying after civil twilight ends <BlogLink slug="part-107-night-flying-rules">counts as night</BlogLink>, which also requires that you
            completed the initial knowledge test or training after April 6, 2021.
          </p>
          <ul>
            <li>
              <strong>Check your lighting.</strong> Confirm whether your drone&apos;s built-in lights meet the
              3-statute-mile requirement; many pilots add a separate anti-collision strobe. Check that it doesn&apos;t
              appear in the frame.
            </li>
            <li>
              <strong>Scout in daylight.</strong> Fly the twilight path while you can still see the obstacles.
            </li>
            <li>
              <strong>Turn every light on.</strong> Interior lights, landscape lights and the pool light make the shot.
            </li>
            <li>
              <strong>Bracket and stay low.</strong> Expect slower shutter speeds, so hover longer and keep ISO as low as
              the light allows.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "editing-mls",
      title: "How should you edit drone photos for the MLS?",
      tocLabel: "Editing and MLS rules",
      body: () => (
        <>
          <ul>
            <li>
              <strong>Level the horizon and correct the lens</strong> before anything else. A tilted horizon reads as a
              mistake in an aerial.
            </li>
            <li>
              <strong>Keep the sky believable.</strong> If you <BlogLink slug="sky-replacement-real-estate">replace a gray sky</BlogLink>, keep the light direction consistent with
              the shadows, and tell the agent so they can follow their MLS disclosure rules.
            </li>
            <li>
              <strong>Draw lot lines on a copy.</strong> Deliver one clean top-down and one with lines, labeled as
              approximate unless they come from a survey.
            </li>
            <li>
              <strong>Don&apos;t edit away facts.</strong> Power lines, a neighbor&apos;s roof or a busy road are part of the
              property&apos;s setting.
            </li>
          </ul>
          <p>
            MLS rules vary, and the agent answers for them, so check the local rules for each market you serve. Two
            examples: <Ext href={CRMLS_FAQ}>CRMLS</Ext> in California prohibits branding in MLS media and issues a citation
            and fine for it, and <Ext href={STELLAR_PHOTO_RULES}>Stellar MLS</Ext> in Florida lists removing utility lines
            as a prohibited alteration. Deliver an unbranded MLS set by default.
          </p>
          <KeyTakeaways
            items={[
              <>Fly a fixed aerial shot list: front 45s, rear, top-down lot, context and proximity to amenities.</>,
              <>Bracket 5 frames at 0.7 EV in DNG, hover still, and merge with alignment and deghosting.</>,
              <>Check airspace, TFRs and wind at booking, and get LAANC in controlled airspace.</>,
              <>Set return-to-home altitude above the tallest obstacle every flight.</>,
              <>Twilight aerials need anti-collision lighting visible for 3 statute miles.</>,
              <>Deliver an unbranded MLS set and don&apos;t edit away power lines or neighbors.</>,
            ]}
          />
        </>
      ),
    },
    {
      id: "deliver",
      title: "How do you deliver drone photos to the agent?",
      tocLabel: "Delivery",
      body: (ctx) => (
        <>
          <p>
            Deliver aerials with the ground photos, in the same gallery, in two sizes: full resolution for print and
            MLS-size for upload. Label the lot-line versions and the twilight shots so the agent can find them, and send a
            <BlogLink slug="real-estate-reels-vertical-video">short clip of the best aerial for social posts</BlogLink> if video was part of the package.
          </p>
          <p>
            If you run your aerial work as a business, the booking, airspace notes, invoice and delivery for each listing
            belong together. That&apos;s what{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> is for.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Send your next aerial set with a gallery that unlocks when the agent pays in full"
            body={
              <>
                Merge the brackets in the browser, deliver full-size and MLS-size downloads in a branded portal, and unlock
                them when the balance is paid.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What height should I fly for real estate drone photos?",
      answerText:
        "Start around 30 to 60 feet for front and rear 45-degree shots, 100 to 200 feet for a top-down of the lot, and higher (up to the 400-foot Part 107 limit) for neighborhood context and proximity to water or amenities. Adjust for trees, lot size and what the listing needs to show.",
      answer: (
        <p>
          Start around 30 to 60 feet for front and rear 45-degree shots, 100 to 200 feet for a top-down of the lot, and
          higher (up to the 400-foot Part 107 limit) for neighborhood context and proximity to water or amenities. Adjust
          for trees, lot size and what the listing needs to show.
        </p>
      ),
    },
    {
      question: "Should I bracket drone photos for real estate?",
      answerText:
        "Yes, for almost every exterior still. A bright sky and shaded areas rarely fit one exposure. DJI's Mini 4 Pro and Air 3S bracket 3, 5 or 7 frames at 0.7 EV steps; 5 frames covers 2.8 stops, which handles most daylight scenes. Hover still while the frames are taken and merge with alignment on.",
      answer: (
        <p>
          Yes, for almost every exterior still. A bright sky and shaded areas rarely fit one exposure. DJI&apos;s Mini 4
          Pro and Air 3S bracket 3, 5 or 7 frames at 0.7 EV steps; 5 frames covers 2.8 stops, which handles most daylight
          scenes. Hover still while the frames are taken and merge with alignment on.
        </p>
      ),
    },
    {
      question: "Do I need LAANC for real estate drone photography?",
      answerText:
        "Only when the property is in controlled airspace, which is common near airports. Check the address in B4UFLY or a LAANC app when you book. If it's controlled, request LAANC authorization for your planned altitude, or apply for a manual authorization if the facility map altitude is too low.",
      answer: (
        <p>
          Only when the property is in controlled airspace, which is common near airports. Check the address in B4UFLY or
          a LAANC app when you book. If it&apos;s controlled, request LAANC authorization for your planned altitude, or
          apply for a manual authorization if the facility map altitude is too low.
        </p>
      ),
    },
    {
      question: "Can I fly a drone for twilight real estate photos?",
      answerText:
        "Yes. Part 107 (14 CFR 107.29) allows flight during civil twilight with anti-collision lighting visible for at least 3 statute miles. Flying after civil twilight is night operation, which also requires that you completed the initial knowledge test or training after April 6, 2021.",
      answer: (
        <p>
          Yes. Part 107 (14 CFR 107.29) allows flight during civil twilight with anti-collision lighting visible for at
          least 3 statute miles. Flying after civil twilight is night operation, which also requires that you completed
          the initial knowledge test or training after April 6, 2021.
        </p>
      ),
    },
    {
      question: "What should return-to-home altitude be for real estate flights?",
      answerText:
        "Higher than the tallest trees, buildings and power lines between any point of your flight and the launch spot. Set it before every flight, re-check it when you change launch spots, and read your drone's manual for how its return path works.",
      answer: (
        <p>
          Higher than the tallest trees, buildings and power lines between any point of your flight and the launch spot.
          Set it before every flight, re-check it when you change launch spots, and read your drone&apos;s manual for how
          its return path works.
        </p>
      ),
    },
  ],
  related: ["best-drone-for-real-estate-photography", "laanc-explained", "real-estate-drone-photography-pricing"],
  cta: {
    title: "From the flight to the paid download, in one place.",
    body: "Book the shoot with an instant estimate, merge your aerial brackets in the browser, and deliver a branded gallery that unlocks when the balance is paid. ShootPortal takes 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

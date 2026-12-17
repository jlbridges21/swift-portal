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

// National Association of Realtors research (checked December 16, 2026).
const NAR_BUYERS_2024 =
  "https://www.nar.realtor/sites/default/files/2024-11/2024-profile-of-home-buyers-and-sellers-highlights-11-04-2024_2.pdf";
const FAA_PART_107 = "https://www.faa.gov/uas/commercial_operators";
// Adobe help: Upright perspective correction in Lightroom Classic.
const ADOBE_UPRIGHT =
  "https://helpx.adobe.com/lightroom-classic/desktop/process-and-develop-photos/guided-upright-perspective-correction.html";

export const article: BlogArticle = {
  slug: "how-to-photograph-real-estate",
  title: "How to Photograph Real Estate: Gear, Angles, Lighting and Shot Order From Start to Delivery",
  seoTitle: "How to Photograph Real Estate: 7 Steps, Gear to Delivery",
  description:
    "Photos are the listing feature buyers rate most useful (41%, NAR 2024). Learn the gear, corner angles, HDR or flash lighting and the shot order pros use.",
  excerpt:
    "The whole job in one guide: the gear that matters, how to frame a room from the corner with straight verticals, when to use bracketed HDR, flash or flambient, how to shoot the exterior, the order to work through a house, and how to edit and deliver files agents can upload right away.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "how to photograph real estate",
  secondaryKeywords: [
    "real estate photography tips",
    "how to take real estate photos",
    "real estate photography for beginners",
    "how to shoot real estate photos",
    "interior real estate photography",
    "real estate photography techniques",
    "how to take pictures of a house for sale",
  ],
  readingMinutes: 8,
  cover: {
    variant: "media",
    tint: "indigo",
    label: "How-To Guide",
    alt: "Illustration of a photo and video frame on an indigo background",
  },
  quickAnswer: {
    heading: "How do you photograph real estate?",
    points: [
      <>
        <strong>Use a tripod, a wide-angle lens and a camera that brackets.</strong> Most listing work is done at 16 to
        24 mm on full frame, not the widest setting.
      </>,
      <>
        <strong>Shoot rooms from the corners at about chest height</strong> with the camera level, so walls and door
        frames stay vertical.
      </>,
      <>
        <strong>Pick one lighting method:</strong> bracketed exposures blended as HDR, flash, or a flash and ambient
        blend (flambient). All three can look natural.
      </>,
      <>
        <strong>Work in a fixed order:</strong> exterior front first, then the main living spaces, bedrooms, baths,
        backyard and details, so nothing gets missed.
      </>,
      <>
        <strong>Edit for true color and straight lines</strong>, then deliver full-size and MLS-size files the agent can
        upload the same day.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>How to photograph real estate</strong> comes down to five things: a steady camera on a tripod, a wide
        but not extreme lens, rooms shot from the corners with straight verticals, one consistent way of handling the
        bright windows, and a set shot order. Get those right and the photos look professional on any camera made in the
        last few years.
      </p>
      <p>
        The stakes are real for the agent. In the National Association of Realtors&apos;{" "}
        <Ext href={NAR_BUYERS_2024}>2024 Profile of Home Buyers and Sellers highlights</Ext>, photos were the website
        feature buyers most often rated very useful (41 percent). This guide walks through the job in the order you
        will do it, from the bag you pack to the gallery you send, and links to deeper guides for each step.
      </p>
    </>
  ),
  sections: [
    {
      id: "gear",
      title: "What gear do you need to photograph real estate?",
      tocLabel: "Gear",
      body: () => (
        <>
          <p>
            Less than most people think. The lens and tripod matter more than the camera body, because every interior
            is a wide shot taken in mixed light, usually as several exposures that have to line up.
          </p>
          <ComparisonTable
            caption="Real estate photography gear, in order of importance"
            columns={["Item", "Why it matters", "What to look for"]}
            rows={[
              [
                "Wide-angle zoom",
                "Shows a whole room from one corner",
                "About 16 to 35 mm on full frame, or 10 to 18 mm on APS-C",
              ],
              ["Tripod", "Keeps brackets aligned and verticals straight", "Sturdy legs, a head you can level fast"],
              [
                "Camera that brackets",
                "Captures window and shadow detail in one sequence",
                "RAW files, auto exposure bracketing (AEB), a 2-second timer or remote",
              ],
              ["Flash and trigger (optional)", "Cleaner color and brighter rooms", "One speedlight with a radio trigger to start"],
              ["Spare batteries and cards", "A full house is hundreds of frames", "At least one spare of each"],
            ]}
          />
          <p>
            For specific bodies and lenses, with specs taken from the manufacturers, see the{" "}
            <BlogLink slug="best-camera-for-real-estate-photography">best camera for real estate photography</BlogLink>{" "}
            and the <BlogLink slug="best-lens-for-real-estate-photography">best lens for real estate photography</BlogLink>.
            A drone and video gear can wait until agents ask for them.
          </p>
        </>
      ),
    },
    {
      id: "composition",
      title: "How should you compose real estate photos?",
      tocLabel: "Composition",
      body: () => (
        <>
          <p>
            Good listing composition is quiet. The goal is an accurate sense of space and flow, not a dramatic angle.
            Four habits cover most rooms.
          </p>
          <h3>Shoot from the corners</h3>
          <p>
            Standing in a corner and shooting toward the opposite corner shows three walls and gives the room depth. Two
            corner angles of a main room are usually enough. Bedrooms and baths often need one. Step a little off the
            exact corner if a doorway, window or fireplace makes a better anchor for the frame.
          </p>
          <h3>Keep the camera at about chest height</h3>
          <p>
            A common practice is to set the camera at roughly chest height, or close to doorknob height in smaller rooms.
            That height shows the floor and the tops of counters and furniture without looking down on them. Go lower in
            kitchens and baths if the counters block the room, and a little higher in rooms with a lot of furniture. Pick
            a height that looks natural and keep it consistent through the house.
          </p>
          <h3>Keep verticals straight</h3>
          <p>
            Level the camera so it isn&apos;t tilted up or down. If you tilt it, walls and door frames lean in toward the
            top or bottom of the frame, which makes a room look like it is falling over. Use the camera&apos;s electronic
            level and the tripod head. Small errors can be fixed in editing: Adobe&apos;s{" "}
            <Ext href={ADOBE_UPRIGHT}>Upright tool in Lightroom Classic</Ext> has a Vertical mode for exactly this, but
            the fix crops the frame, so get it close in camera. The glossary entry on{" "}
            <SiteLink href="/glossary#vertical-correction">vertical correction</SiteLink> explains why it matters.
          </p>
          <h3>Don&apos;t go too wide</h3>
          <p>
            The widest end of an ultra-wide zoom stretches furniture at the edges and makes rooms look bigger than they
            are, which disappoints buyers at the showing. Most rooms work between about 16 and 24 mm on full frame. Tight
            spaces like baths and laundry rooms are the exception; the guide to{" "}
            <BlogLink slug="how-to-photograph-small-rooms">how to photograph small rooms</BlogLink> covers those.
          </p>
        </>
      ),
    },
    {
      id: "lighting",
      title: "Should you use HDR, flash or flambient for interiors?",
      tocLabel: "Lighting",
      body: () => (
        <>
          <p>
            Interiors are hard because the windows are many times brighter than the room. No single exposure holds
            both. There are three common ways to deal with that, and each can produce clean, natural photos.
          </p>
          <ComparisonTable
            caption="The three common lighting approaches for real estate interiors"
            columns={["Approach", "How it works", "Strengths", "Trade-offs"]}
            rows={[
              [
                "Ambient bracketing (HDR)",
                "3 to 7 exposures of the same frame, blended in editing",
                "Fast on site, little gear, easy to learn",
                "Mixed light can leave color casts; overdone merges look flat and gray",
              ],
              [
                "Flash only",
                "One or more flashes light the room for a single exposure",
                "Clean color, crisp detail",
                "Can look harsh or flat without practice; more gear",
              ],
              [
                "Flambient",
                "An ambient frame blended with a flash frame, by hand",
                "Natural mood with accurate whites",
                "Slower to edit; needs layer masking skills",
              ],
            ]}
          />
          <p>
            If you are starting out, learn bracketing first. The guide to{" "}
            <BlogLink slug="hdr-real-estate-photography">HDR real estate photography</BlogLink> covers how many
            brackets to take and how far apart. When color casts start to bother you, add a flash and read the guide to{" "}
            <BlogLink slug="flambient-photography">flambient photography</BlogLink>. Whichever you choose, decide whether
            room lights are on or off and keep that choice consistent for the whole house.
          </p>
          <Callout tone="tip" title="Settings in one line">
            <p>
              Tripod, RAW, aperture around f/8, the lowest native ISO, white balance locked, bracketing on and a
              2-second timer. The full walkthrough is in{" "}
              <BlogLink slug="real-estate-photography-camera-settings">real estate photography camera settings</BlogLink>.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "exteriors",
      title: "How do you photograph the outside of a house?",
      tocLabel: "Exteriors",
      body: () => (
        <>
          <p>
            The <BlogLink slug="exterior-real-estate-photography">front exterior</BlogLink> is usually the listing&apos;s lead photo, so give it the most care.
          </p>
          <ul>
            <li>
              <strong>Shoot from a front corner</strong> so the facade and one side both show. Take a straight-on view too;
              some homes look best that way.
            </li>
            <li>
              <strong>Plan for the sun.</strong> Check which way the front faces. A facade in full shade against a
              bright sky is hard to fix; come back when the light is on it if you can.
            </li>
            <li>
              <strong>Clear the frame:</strong> cars out of the driveway, bins out of sight, garage doors closed.
            </li>
            <li>
              <strong>Bracket exteriors too</strong> when the sky is much brighter than the house.
            </li>
            <li>
              <strong>Cover the outdoor living:</strong> <BlogLink slug="photograph-pools-outdoor-amenities">backyard, patio, pool, deck</BlogLink> and any view, from the corners like a
              room.
            </li>
          </ul>
          <p>
            Twilight exteriors and aerials are popular add-ons. See the guide to{" "}
            <BlogLink slug="twilight-real-estate-photography">twilight real estate photography</BlogLink> for timing,
            and remember that <BlogLink slug="how-to-get-part-107-license">flying a drone for paid work</BlogLink> falls under the FAA&apos;s{" "}
            <Ext href={FAA_PART_107}>Part 107 rules for commercial operators</Ext>.
          </p>
        </>
      ),
    },
    {
      id: "shot-order",
      title: "What order should you shoot a house in?",
      tocLabel: "Shot order",
      body: () => (
        <>
          <p>
            A fixed order keeps you from missing rooms and makes editing faster, because files come off the card in the
            sequence you will deliver them. Agree the shot count with the agent first, and ask them to send the seller a
            prep list; the guide to{" "}
            <BlogLink slug="how-to-prepare-home-for-real-estate-photos">how to prepare a home for real estate photos</BlogLink>{" "}
            has one you can forward.
          </p>
          <Steps
            items={[
              {
                title: "Walk through first",
                body: <>Turn on every light, open blinds, note the best angles and anything to move. Five minutes here saves twenty later.</>,
              },
              {
                title: "Front exterior",
                body: <>Shoot it while the light is right, before you go inside.</>,
              },
              {
                title: "Main living spaces",
                body: <>Entry, living room, kitchen and dining. These sell the home, so give them two angles each.</>,
              },
              {
                title: "Bedrooms and bathrooms",
                body: <>Primary suite first, then the rest. One or two angles each.</>,
              },
              {
                title: "Bonus rooms and features",
                body: <>Office, laundry, garage, closets that matter, and details like a fireplace or new fixtures.</>,
              },
              {
                title: "Backyard and outdoor living",
                body: <>Patio, pool, yard and views, plus a rear exterior.</>,
              },
              {
                title: "Check before you leave",
                body: <>Scroll the card against your list. Reshooting a missed room now takes a minute; driving back takes an hour.</>,
              },
            ]}
          />
          <p>
            For a printable room-by-room version, use the free{" "}
            <SiteLink href="/resources/real-estate-photography-shot-list">real estate photography shot list</SiteLink>.
          </p>
        </>
      ),
    },
    {
      id: "edit-deliver",
      title: "How do you edit and deliver real estate photos?",
      tocLabel: "Editing and delivery",
      body: () => (
        <>
          <p>
            Editing should make the photo look like the room on a good day: straight lines, neutral whites, windows that
            aren&apos;t blown out, and no changes that misrepresent the property. <BlogLink slug="mls-photo-rules">MLS rules on photo editing</BlogLink> vary, so
            check yours before removing anything beyond clutter.
          </p>
          <ul>
            <li>Merge brackets or blend flash frames.</li>
            <li>Correct lens distortion and verticals.</li>
            <li>Set white balance so walls and ceilings read neutral.</li>
            <li>Match exposure and color across the set so rooms feel consistent.</li>
            <li>Export a full-size version and a <BlogLink slug="mls-photo-size-requirements">smaller web version for the MLS</BlogLink>.</li>
          </ul>
          <p>
            Delivery is where many new photographers look less professional than their photos. A shared drive folder
            works, but agents then have to sort, download and resize. A <BlogLink slug="how-to-deliver-real-estate-photos">branded gallery</BlogLink> with both sizes ready is faster
            for them and easier to get paid through.
          </p>
          <ProductCallout title="Edit the brackets and deliver the gallery in one place">
            <p>
              ShootPortal&apos;s photo editor merges 2 to 9 bracketed shots into HDR with auto-align and deghosting,
              and the finished photos go to the agent in a branded portal with full-size, MLS-size (2048 px) and ZIP
              downloads, optionally unlocked after the invoice is paid. See how it fits with booking and invoicing on
              the <SiteLink href="/real-estate-photography-software">real estate photography software</SiteLink> page.
            </p>
          </ProductCallout>
          <KeyTakeaways
            items={[
              <>A tripod and a good wide zoom matter more than the camera body.</>,
              <>Shoot from corners at about chest height with the camera level.</>,
              <>Pick HDR, flash or flambient and use it consistently.</>,
              <>Follow the same shot order every time, and check the card before leaving.</>,
              <>Edit for accuracy, not drama, and deliver MLS-ready files fast.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best focal length for real estate photography?",
      answerText:
        "Most interiors work between about 16 and 24 mm on a full-frame camera, which is about 10 to 16 mm on APS-C. Wider settings fit more in but stretch furniture at the edges and make rooms look larger than they are. Use the widest end only for small spaces like bathrooms.",
      answer: (
        <p>
          Most interiors work between about 16 and 24 mm on a full-frame camera, which is about 10 to 16 mm on APS-C.
          Wider settings fit more in but stretch furniture at the edges and make rooms look larger than they are. Use
          the widest end only for small spaces like bathrooms.
        </p>
      ),
    },
    {
      question: "How high should the camera be for real estate photos?",
      answerText:
        "A common practice is about chest height, or near doorknob height in smaller rooms. That shows the floor and the tops of furniture without looking down on the room. Adjust for kitchens and furnished rooms, and keep the camera level so verticals stay straight.",
      answer: (
        <p>
          A common practice is about chest height, or near doorknob height in smaller rooms. That shows the floor and the
          tops of furniture without looking down on the room. Adjust for kitchens and furnished rooms, and keep the
          camera level so verticals stay straight.
        </p>
      ),
    },
    {
      question: "Do I need a flash for real estate photography?",
      answerText:
        "No. Many photographers deliver clean listings with bracketed exposures blended as HDR. A flash helps with color casts from mixed light and gives crisper detail, which is why many add one later and blend flash and ambient frames (flambient).",
      answer: (
        <p>
          No. Many photographers deliver clean listings with bracketed exposures blended as HDR. A flash helps with color
          casts from mixed light and gives crisper detail, which is why many add one later and blend flash and ambient
          frames (flambient).
        </p>
      ),
    },
    {
      question: "How many photos should I take of a house?",
      answerText:
        "Agree the number of delivered photos with the agent before the shoot. Cover the front exterior, every main living space from one or two angles, each bedroom and bathroom, key features and the backyard. Use a shot list so nothing gets missed.",
      answer: (
        <p>
          Agree the number of delivered photos with the agent before the shoot. Cover the front exterior, every main
          living space from one or two angles, each bedroom and bathroom, key features and the backyard. Use a shot list
          so nothing gets missed.
        </p>
      ),
    },
    {
      question: "Can you photograph real estate with a phone?",
      answerText:
        "You can, and phones handle bright windows better than they used to. The limits are lens choice, control over vertical lines, and consistency across a whole house. For paid work, a camera on a tripod with a wide zoom gives more control and more reliable results.",
      answer: (
        <p>
          You can, and phones handle bright windows better than they used to. The limits are lens choice, control over
          vertical lines, and consistency across a whole house. For paid work, a camera on a tripod with a wide zoom gives
          more control and more reliable results.
        </p>
      ),
    },
  ],
  related: ["real-estate-photography-camera-settings", "hdr-real-estate-photography", "how-to-prepare-home-for-real-estate-photos"],
  cta: {
    title: "Send your next listing gallery with MLS-size downloads ready.",
    body: "Book the shoot, merge the brackets, and deliver full-size and MLS-size photos in a branded portal that can unlock when the agent pays. ShootPortal takes 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

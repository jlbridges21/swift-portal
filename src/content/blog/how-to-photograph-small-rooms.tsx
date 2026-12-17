import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, SiteLink, Steps } from "@/components/blog/article-parts";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { FreeResourceCallout } from "@/components/blog/free-resource-callout";

// Official sources (checked December 16, 2026).
const CANON_FOCAL_LENGTH = "https://www.canon.co.uk/pro/infobank/understanding-focal-length/";
const ADOBE_UPRIGHT =
  "https://helpx.adobe.com/lightroom-classic/desktop/process-and-develop-photos/guided-upright-perspective-correction.html";

export const article: BlogArticle = {
  slug: "how-to-photograph-small-rooms",
  title: "How to Photograph Small Rooms: Bathrooms, Closets, Laundry and Small Bedrooms",
  seoTitle: "How to Photograph Small Rooms: Bathrooms, Closets, Bedrooms",
  description:
    "Shoot small rooms from a corner or doorway at about 16 to 20mm, not the widest lens you own. See room-by-room setups, mirror fixes and when to skip a room.",
  excerpt:
    "Small rooms are where listing photos go wrong: stretched corners, the photographer in the mirror, a toilet front and center. This guide covers camera positions, focal length limits, mirrors and reflections, vertical versus horizontal frames, room-by-room setups, and when a room is better left out.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "how to photograph small rooms",
  secondaryKeywords: [
    "how to photograph a small bathroom",
    "real estate photography small rooms",
    "photographing small bedrooms",
    "how to photograph a closet for real estate",
    "bathroom mirror reflection photography",
    "laundry room real estate photo",
    "small room wide angle distortion",
  ],
  readingMinutes: 7,
  cover: {
    variant: "checklist",
    tint: "teal",
    label: "Shooting Guide",
    alt: "Illustration of a checklist card on a teal background",
  },
  quickAnswer: {
    heading: "How do you photograph a small room?",
    points: [
      <>
        <strong>Shoot from a corner or the doorway</strong> so the frame shows the longest view of the room and at
        least two walls.
      </>,
      <>
        <strong>Stay around 16 to 20mm on full frame</strong> (about 10 to 13mm on APS-C); wider stretches the edges
        and makes fixtures look distorted.
      </>,
      <>
        <strong>Use mirrors deliberately:</strong> shoot at an angle to them so you, the tripod and the flash stay out
        of the reflection.
      </>,
      <>
        <strong>Try a vertical frame</strong> for narrow bathrooms, closets and laundry rooms.
      </>,
      <>
        <strong>Skip rooms that don&apos;t help sell the home,</strong> or cover them with one simple frame.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Knowing <strong>how to photograph small rooms</strong> comes down to three choices: stand in the spot that
        shows the longest line through the room, resist the widest focal length your lens offers, and control what the
        mirrors and glass reflect. Get those right and a 5-by-8-foot bathroom looks clean and honest instead of
        stretched and cramped.
      </p>
      <p>
        This guide covers camera position, focal length limits, mirrors, vertical versus horizontal frames, setups for
        bathrooms, closets, laundry rooms and small bedrooms, and when to leave a room out of the listing entirely.
      </p>
    </>
  ),
  sections: [
    {
      id: "camera-position",
      title: "Where should you stand to photograph a small room?",
      tocLabel: "Camera position",
      body: () => (
        <>
          <p>
            In a small room, position matters more than focal length. The goal is to show the longest diagonal and
            enough of two walls that a buyer understands the layout.
          </p>
          <Steps
            items={[
              {
                title: "Start in the doorway or a corner",
                body: "Put your back to the corner opposite the room's main feature (the vanity, the window, the bed). In very small rooms, the doorway is often the only spot that works.",
              },
              {
                title: "Set the camera lower than for big rooms",
                body: "Chest height or slightly below keeps counters and vanities from dominating the frame. In bathrooms, a height just above the vanity top usually works.",
              },
              {
                title: "Keep the camera level",
                body: "Tilting down to fit the floor in makes walls lean. Level the camera and fix the crop instead; vertical lines need to stay vertical.",
              },
              {
                title: "Step into the tub or closet if it helps",
                body: "Standing in the tub or shower (dry, with permission) often gives the best view of a bathroom vanity. A closet shot often works best from just inside the door.",
              },
            ]}
          />
          <p>
            If you only take one thing from this section: two walls and a corner read as a room, one flat wall reads as
            a wall.
          </p>
        </>
      ),
    },
    {
      id: "focal-length",
      title: "What focal length should you use in small rooms?",
      tocLabel: "Focal length limits",
      body: () => (
        <>
          <p>
            The temptation is to go as wide as possible. Canon&apos;s explainer on{" "}
            <Ext href={CANON_FOCAL_LENGTH}>understanding focal length</Ext> notes that a shorter focal length gives a
            wider angle of view, and that sensor size changes the angle of view a lens delivers. In a tiny room, the
            widest settings also put the nearest objects very close to the lens, so they look oversized and objects at
            the frame edges look stretched: a toilet that seems to fill half the bathroom, a doorway that leans outward.
          </p>
          <ComparisonTable
            caption="Focal length guide for small rooms (full-frame equivalents, common practice)"
            columns={["Focal length", "Result in a small room", "Use it for"]}
            rows={[
              ["12 to 14mm", "Shows the most, but stretched edges and oversized foreground", "Rarely; only when nothing else fits and you can keep fixtures out of the corners"],
              ["16 to 20mm", "Wide but believable", "Most bathrooms, laundry rooms and small bedrooms"],
              ["21 to 24mm", "Natural proportions, less of the room", "Vignettes, walk-in closets, vanity details"],
              ["28mm and longer", "Detail shots", "Fixtures, tile, built-ins"],
            ]}
            note="On APS-C bodies, divide by the crop factor (about 1.5 or 1.6) to get the matching lens setting."
          />
          <p>
            An <SiteLink href="/glossary#ultra-wide-lens">ultra-wide lens</SiteLink> is still the right tool for real
            estate; the point is not to use its widest end in every room. For lens picks, see the guide to the{" "}
            <BlogLink slug="best-lens-for-real-estate-photography">best lens for real estate photography</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "mirrors",
      title: "How do you keep yourself out of bathroom mirrors?",
      tocLabel: "Mirrors and reflections",
      body: () => (
        <>
          <p>
            Bathrooms are full of mirrors, glass shower doors and shiny tile. The fix is geometry: a mirror reflects
            back along the same angle you shoot it at, so shooting it head-on shows the camera.
          </p>
          <ul>
            <li>
              <strong>Shoot the mirror at an angle.</strong> From a corner, the mirror reflects the opposite wall or the
              shower instead of you.
            </li>
            <li>
              <strong>Step out of the reflection.</strong> Use a 2-second timer or remote and stand outside the room or
              behind the door.
            </li>
            <li>
              <strong>Mind the flash.</strong> If you use a <BlogLink slug="best-flash-real-estate-photography">bounce flash</BlogLink>, aim it away from the mirror and check the frame
              for a bright spot on glass.
            </li>
            <li>
              <strong>Clean up in editing.</strong> A small tripod leg or reflection at the edge is <BlogLink slug="remove-clutter-real-estate-photos">a quick clone job</BlogLink>;
              never remove or change permanent features of the home.
            </li>
          </ul>
          <Callout tone="tip" title="Window light is the other small-room problem">
            <p>
              A small bathroom with a bright window has extreme contrast. Bracket and merge, or blend a flash frame:
              see <BlogLink slug="hdr-real-estate-photography">HDR real estate photography</BlogLink> and{" "}
              <BlogLink slug="flambient-photography">flambient photography</BlogLink>.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "vertical-horizontal",
      title: "Should small rooms be shot vertical or horizontal?",
      tocLabel: "Vertical vs horizontal",
      body: () => (
        <>
          <p>
            Horizontal is the usual default for listing photos, and it is the safe choice for the gallery. A vertical
            frame is the better choice when the room itself is tall and narrow: a powder room, a walk-in shower, a
            linen closet, a narrow laundry nook. It shows the space without the empty side walls a horizontal frame
            would include.
          </p>
          <p>
            Shoot both when you are unsure, and ask the agent how their MLS, website and social posts display verticals.
            Whatever the orientation, apply{" "}
            <SiteLink href="/glossary#vertical-correction">vertical correction</SiteLink> so door frames and walls run
            straight up. Adobe&apos;s help on{" "}
            <Ext href={ADOBE_UPRIGHT}>correcting perspective with Upright</Ext> explains Lightroom&apos;s automatic and
            guided options, and recommends enabling lens corrections first.
          </p>
        </>
      ),
    },
    {
      id: "room-by-room",
      title: "How do you photograph each type of small room?",
      tocLabel: "Room-by-room setups",
      body: () => (
        <>
          <ComparisonTable
            caption="Small room setups for listing photos"
            columns={["Room", "Best position", "Watch for"]}
            rows={[
              ["Full bathroom", "Corner or doorway, showing vanity and tub or shower", "Toilet front and center (move it to the edge or out of frame), mirror reflections, lid down"],
              ["Half bath / powder room", "Doorway, often vertical", "Very tight; one clean frame is enough"],
              ["Walk-in closet", "Just inside the door, toward the longest wall of shelving", "Clutter; ask the seller to clear the floor"],
              ["Reach-in closet", "Usually skipped, or one straight-on frame with doors open", "Little sales value unless it is unusually large"],
              ["Laundry room", "Doorway, showing machines and storage", "Piles of laundry, detergent bottles, bright window"],
              ["Small bedroom", "Corner opposite the window, showing the bed and window wall", "Bed filling the frame; lower the camera and show floor space"],
            ]}
          />
          <ProductCallout title="Edit the set in the browser, then deliver it from the listing">
            <p>
              ShootPortal&apos;s <SiteLink href="/real-estate-photo-editor">real estate photo editor</SiteLink> merges
              2 to 9 bracketed photos, crops, and lets you copy one edit across the whole set before you deliver it from
              the same project. For automatic vertical correction, use Lightroom or another editor with perspective
              tools.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "skip-a-room",
      title: "When should you skip a small room?",
      tocLabel: "When to skip a room",
      body: (ctx) => (
        <>
          <p>
            Not every room earns a slot in the gallery, especially when your <BlogLink slug="mls-photo-size-requirements">MLS caps the photo count</BlogLink>. Skip or limit a
            room when the photo would make the home look smaller or messier than it is, or when it adds nothing a buyer
            would miss:
          </p>
          <ul>
            <li>Reach-in closets, pantries and utility rooms with nothing notable</li>
            <li>A second or third bathroom that looks the same as the first</li>
            <li>Rooms used as storage that the seller can&apos;t clear before the shoot</li>
            <li>Spaces so small that no position shows more than one wall</li>
          </ul>
          <p>
            Agree on this with the agent before the shoot. A{" "}
            <SiteLink href="/resources/real-estate-photography-shot-list">real estate photography shot list</SiteLink>{" "}
            with a line for &quot;skip&quot; or &quot;one frame&quot; avoids surprises, and it helps you answer{" "}
            <BlogLink slug="how-many-photos-for-real-estate-listing">how many photos a real estate listing needs</BlogLink>.
          </p>
          <FreeResourceCallout
            resource="real-estate-photography-shot-list"
            note="Room-by-room shots, including bathrooms, closets and laundry rooms, with common photo counts by home size."
          />
          <TrialCard
            trialDays={ctx.trialDays}
            title="Deliver every room in one branded gallery the agent can download in two sizes"
            body={
              <>
                Edit the set in the browser and deliver full-size and MLS-size downloads from the listing&apos;s
                project, unlocked when the invoice is paid if you choose.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best focal length for a small bathroom?",
      answerText:
        "Around 16 to 20mm on a full-frame camera (about 10 to 13mm on APS-C) is a common starting point. It shows the room without stretching the edges. Go wider only when nothing else fits, and keep fixtures out of the frame corners.",
      answer: (
        <p>
          Around 16 to 20mm on a full-frame camera (about 10 to 13mm on APS-C) is a common starting point. It shows the
          room without stretching the edges. Go wider only when nothing else fits, and keep fixtures out of the frame
          corners.
        </p>
      ),
    },
    {
      question: "How do you photograph a bathroom without the toilet?",
      answerText:
        "Shoot from the corner or doorway that puts the vanity and tub or shower in the center and the toilet at the frame edge or out of view. Keep the lid down. Don't edit the toilet out of the photo: removing permanent fixtures misrepresents the home.",
      answer: (
        <p>
          Shoot from the corner or doorway that puts the vanity and tub or shower in the center and the toilet at the
          frame edge or out of view. Keep the lid down. Don&apos;t edit the toilet out of the photo: removing permanent
          fixtures misrepresents the home.
        </p>
      ),
    },
    {
      question: "How do you avoid your reflection in a bathroom mirror?",
      answerText:
        "Shoot the mirror at an angle rather than head-on, use a timer or remote and step out of the reflection, and aim any flash away from the glass. Remove small leftover reflections, such as a tripod leg, in editing.",
      answer: (
        <p>
          Shoot the mirror at an angle rather than head-on, use a timer or remote and step out of the reflection, and aim
          any flash away from the glass. Remove small leftover reflections, such as a tripod leg, in editing.
        </p>
      ),
    },
    {
      question: "Should you photograph closets for a real estate listing?",
      answerText:
        "Walk-in closets, yes: they are a selling point. Reach-in closets usually add little and use up a photo slot, so skip them unless they are unusually large or the agent asks.",
      answer: (
        <p>
          Walk-in closets, yes: they are a selling point. Reach-in closets usually add little and use up a photo slot, so
          skip them unless they are unusually large or the agent asks.
        </p>
      ),
    },
    {
      question: "Why do my small room photos look distorted?",
      answerText:
        "Usually because the lens is at its widest setting and close objects sit near the frame edges, or because the camera is tilted. Zoom in slightly, move objects away from the corners of the frame, keep the camera level and apply vertical correction.",
      answer: (
        <p>
          Usually because the lens is at its widest setting and close objects sit near the frame edges, or because the
          camera is tilted. Zoom in slightly, move objects away from the corners of the frame, keep the camera level and
          apply vertical correction.
        </p>
      ),
    },
  ],
  related: ["best-lens-for-real-estate-photography", "hdr-real-estate-photography", "how-many-photos-for-real-estate-listing"],
  cta: {
    title: "Shoot the rooms, then edit and deliver from one place.",
    body: "Merge brackets and copy your edit across the set in the browser, then deliver full-size and MLS-size downloads in a branded gallery that can unlock when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

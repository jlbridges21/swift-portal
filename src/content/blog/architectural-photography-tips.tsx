import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

const CANON_TSE17 = "https://asia.canon/en/consumer/ts-e17mm-f-4l/main/specification";
const ADOBE_GUIDED_UPRIGHT =
  "https://helpx.adobe.com/lightroom-classic/desktop/process-and-develop-photos/guided-upright-perspective-correction.html";
const NWS_TWILIGHT = "https://www.weather.gov/lmk/twilight-types";
const NIKON_Z1430 = "https://www.nikonusa.com/p/nikkor-z-14-30mm-f4-s/20070/overview";

export const article: BlogArticle = {
  slug: "architectural-photography-tips",
  title: "Architectural photography tips for real estate photographers",
  seoTitle: "Architectural Photography Tips for Real Estate Photographers",
  description:
    "Architectural photography tips: keep verticals straight with a level camera or a shift lens (Canon's TS-E 17mm shifts 12mm). Get the routine and edit steps.",
  excerpt:
    "Ten architectural photography habits that make listing photos look designed rather than snapped: straight verticals, the right focal length, one- and two-point perspective, light by facade direction, twilight glass, clean lines and honest editing, plus how to turn the results into a portfolio that wins builders and architects.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-29",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "architectural photography tips",
  secondaryKeywords: [
    "architectural photography for real estate",
    "how to photograph architecture",
    "architectural photography composition",
    "keep verticals straight photography",
    "architectural exterior photography",
    "architectural interior photography tips",
    "perspective correction real estate",
  ],
  readingMinutes: 8,
  cover: {
    variant: "layers",
    tint: "indigo",
    label: "Craft Guide",
    alt: "Illustration of stacked layered panels on an indigo background",
  },
  quickAnswer: {
    heading: "The architectural photography tips that matter most",
    points: [
      <>
        <strong>Keep verticals vertical:</strong> level the camera, use a shift lens or correct in editing, and leave room
        around the frame for the crop.
      </>,
      <>
        <strong>Step back and zoom in:</strong> a longer focal length from farther away shows a building with less
        distortion than the widest setting up close.
      </>,
      <>
        <strong>Choose one- or two-point perspective</strong> on purpose for every frame, never something in between.
      </>,
      <>
        <strong>Pick the light by facade direction:</strong> sun on the main face, soft overcast for dark materials,
        twilight for glass.
      </>,
      <>
        <strong>Edit honestly:</strong> correct lines and color, don&apos;t change the building.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The architectural photography tips that most improve real estate work are simple: keep vertical lines vertical,
        shoot from farther back with a longer focal length, and choose the light by which way the building faces. Those
        three habits are what make a listing photo look designed instead of snapped.
      </p>
      <p>
        Architectural photographers spend hours on a single frame; listing photographers get about an hour for a whole
        house. This guide takes the architectural habits that survive that time limit and shows how to apply them to
        exteriors and interiors, with gear notes, a shooting routine and the editing steps. It assumes you already know the
        basics in{" "}
        <BlogLink slug="how-to-photograph-real-estate">how to photograph real estate</BlogLink>.
      </p>
    </>
  ),
  sections: [
    {
      id: "verticals",
      title: "How do you keep vertical lines straight in architectural photos?",
      tocLabel: "Straight verticals",
      body: () => (
        <>
          <p>
            Converging verticals (walls that lean in toward the top of the frame) are the clearest sign of an amateur
            building photo. They happen when the camera tilts up or down. There are three ways to avoid them:
          </p>
          <ol>
            <li>
              <strong>Level the camera.</strong> Use the electronic level and keep the sensor parallel to the walls. For
              interiors, a camera height around the middle of the wall keeps the horizon in the middle of the frame, so
              floors and ceilings get equal space.
            </li>
            <li>
              <strong>Shift instead of tilting.</strong> A shift lens slides the image up while the camera stays level.
              Canon lists its TS-E 17mm f/4L with up to 12mm of shift and 6.5° of tilt (
              <Ext href={CANON_TSE17}>Canon specifications</Ext>). The glossary entry on the{" "}
              <SiteLink href="/glossary#tilt-shift-lens">tilt-shift lens</SiteLink> explains the movements.
            </li>
            <li>
              <strong>Correct in editing.</strong> <BlogLink slug="how-to-edit-real-estate-photos-lightroom">Lightroom&apos;s Guided Upright</BlogLink> lets you draw guides along lines that
              should be vertical or horizontal, and it transforms the photo to match (
              <Ext href={ADOBE_GUIDED_UPRIGHT}>Adobe help</Ext>). Correction crops the edges, so frame a little looser than
              you want the final image.
            </li>
          </ol>
          <p>
            For listing work, a level camera plus correction in editing is enough almost every time. Read more about{" "}
            <SiteLink href="/glossary#vertical-correction">vertical correction</SiteLink> and when it starts to look
            stretched.
          </p>
        </>
      ),
    },
    {
      id: "focal-length",
      title: "What focal length should you use for architecture?",
      tocLabel: "Focal length",
      body: () => (
        <>
          <p>
            Ultra-wide lenses are needed indoors, but architectural photographers rarely shoot at the widest setting. A
            lens like Nikon&apos;s 14-30mm covers a 114° to 72° angle of view on full frame (
            <Ext href={NIKON_Z1430}>Nikon spec page</Ext>); the narrower end is often the better choice. The wider you go,
            the more objects near the frame edges stretch and the bigger the foreground gets.
          </p>
          <ComparisonTable
            caption="Focal length starting points (full-frame equivalent)"
            columns={["Subject", "Starting focal length", "Why"]}
            rows={[
              ["Small bathroom or laundry", "14-16mm", "No room to step back; keep key fixtures away from the edges"],
              ["Bedrooms and kitchens", "16-24mm", "Shows the room without stretching furniture"],
              ["Large open-plan rooms", "18-28mm", "Room to step back; less distortion at the edges"],
              ["Front elevation", "24-50mm from across the street", "Flatter, more accurate proportions"],
              ["Details and materials", "35-70mm", "Isolates texture, hardware and joinery"],
            ]}
          />
          <p>
            Our guide to the{" "}
            <BlogLink slug="best-lens-for-real-estate-photography">best lens for real estate photography</BlogLink> covers
            the specific zooms that fit these ranges, and{" "}
            <BlogLink slug="how-to-photograph-small-rooms">how to photograph small rooms</BlogLink> covers the tight
            spaces where you have no choice.
          </p>
        </>
      ),
    },
    {
      id: "perspective",
      title: "One-point or two-point perspective: which should you use?",
      tocLabel: "Perspective",
      body: () => (
        <>
          <p>
            Every architectural frame should commit to one of two layouts:
          </p>
          <ul>
            <li>
              <strong>One-point perspective:</strong> camera square to the back wall, centered. Lines run toward a single
              point and the image feels calm and symmetrical. It suits hallways, bathrooms with a centered vanity, kitchens
              with an island and formal facades.
            </li>
            <li>
              <strong>Two-point perspective:</strong> camera aimed into a corner, so two walls recede at different angles.
              It shows depth and more of the room, which is why most listing photos use it. <BlogLink slug="exterior-real-estate-photography">Facades shot from the front
              corner</BlogLink> use it too.
            </li>
          </ul>
          <p>
            The mistake is the in-between frame: almost square to a wall, but not quite. The back wall&apos;s top and bottom
            edges slope slightly and the photo looks careless. If the line is nearly horizontal, make it exactly horizontal.
          </p>
          <Callout tone="tip" title="Mind the edges">
            <p>
              Architectural photographers check all four edges before pressing the shutter. Cut a door frame or window in
              half and the eye goes straight to it. Either include the whole element or crop it clearly out.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "light",
      title: "When is the best light for photographing a building?",
      tocLabel: "Light",
      body: () => (
        <>
          <p>
            Architecture is about form, and form shows through light direction. Before the shoot, check which way the main
            facade faces on a map:
          </p>
          <ul>
            <li>
              <strong>East-facing:</strong> morning sun lights the front.
            </li>
            <li>
              <strong>West-facing:</strong> afternoon sun lights the front.
            </li>
            <li>
              <strong>North-facing</strong> (in the US): the front is in shade most of the day, so shoot under overcast
              or at twilight.
            </li>
            <li>
              <strong>South-facing:</strong> lit most of the day; midday can be harsh, so mid-morning or mid-afternoon
              gives better shadows.
            </li>
          </ul>
          <p>
            Side light (sun hitting the facade at an angle) shows brick, stone and siding texture. Flat frontal light hides
            it. Overcast light is kind to dark materials and busy landscaping.
          </p>
          <p>
            Glass-heavy modern buildings often look best at twilight, when interior lights glow and the sky still has
            color. The National Weather Service defines evening civil twilight as the period from sunset until the
            sun&apos;s center is 6 degrees below the horizon (<Ext href={NWS_TWILIGHT}>NWS</Ext>). The free{" "}
            <SiteLink href="/tools/twilight-photo-time-calculator">twilight photo time calculator</SiteLink> gives you that
            window for any address and date, and{" "}
            <BlogLink slug="twilight-real-estate-photography">twilight real estate photography</BlogLink> covers the
            shoot itself.
          </p>
        </>
      ),
    },
    {
      id: "interiors",
      title: "How do you apply architectural thinking to interiors?",
      tocLabel: "Interiors",
      body: () => (
        <>
          <p>
            Interior architecture is about space, flow and materials. Four habits carry over directly to listing work:
          </p>
          <ul>
            <li>
              <strong>Show the connection between rooms.</strong> Shoot through a doorway or along a sightline so buyers see
              how the kitchen opens to the living area.
            </li>
            <li>
              <strong>Balance window and room exposure.</strong> Architectural photographers want the view and the room
              both readable. Use <BlogLink slug="hdr-real-estate-photography">HDR bracketing</BlogLink> or flash with a{" "}
              <BlogLink slug="window-pull-photoshop">window pull</BlogLink>.
            </li>
            <li>
              <strong>Keep color neutral.</strong> Mixed daylight and warm bulbs turn white walls two colors. Correct white
              balance so materials look like they do in person.
            </li>
            <li>
              <strong>Simplify.</strong> <BlogLink slug="remove-clutter-real-estate-photos">Remove cords, small appliances</BlogLink>, rugs that fight the floor lines, and anything on
              the toilet tank. Fewer objects make the architecture the subject.
            </li>
          </ul>
          <p>
            For design-led homes and designer clients, see{" "}
            <BlogLink slug="interior-design-photography">interior design photography</BlogLink>, which goes deeper on
            styling and detail shots.
          </p>
        </>
      ),
    },
    {
      id: "routine",
      title: "A step-by-step routine for an architectural exterior",
      tocLabel: "Shooting routine",
      body: () => (
        <>
          <Steps
            items={[
              { title: "Scout the facade", body: <>Note the direction it faces, the time the sun hits it, and obstructions like cars, bins or wires.</> },
              { title: "Pick the position", body: <>Back up across the street or to the lot edge. Choose a straight-on (one-point) view and a corner (two-point) view.</> },
              { title: "Set the height", body: <>Raise the tripod so the camera sees over fences and shows the roofline without tilting. A <BlogLink slug="best-tripod-real-estate-photography">taller tripod</BlogLink> or mast helps on low-slung homes.</> },
              { title: "Level and frame loose", body: <>Level the camera, frame with margin on all sides for perspective correction, and check all four edges.</> },
              { title: "Bracket", body: <>Shoot 3 to 5 brackets at base ISO so you can hold the sky and the shaded eaves.</> },
              { title: "Shoot details", body: <>Take a few longer-lens frames of materials, entry hardware and roofline details while the light is right.</> },
              { title: "Correct and finish", body: <>Merge, apply lens corrections, fix verticals with guided correction, then neutralize color.</> },
            ]}
          />
          <p>
            The camera settings behind these steps (aperture, ISO, bracket spacing) are covered in{" "}
            <BlogLink slug="real-estate-photography-camera-settings">real estate photography camera settings</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "editing",
      title: "How much should you edit architectural photos?",
      tocLabel: "Editing",
      body: () => (
        <>
          <p>
            Edit the photograph, not the building. Correct perspective, lens distortion, color casts, exposure and dust
            spots freely. Be careful with anything that changes what a buyer would see in person: removing permanent
            features, changing materials or colors, or adding a dramatic sky to a listing without saying so. Many MLSs have
            rules on this, so read{" "}
            <BlogLink slug="mls-photo-rules">MLS photo rules</BlogLink> before you <BlogLink slug="sky-replacement-real-estate">replace skies</BlogLink> or remove objects.
          </p>
          <p>
            Two signs of over-editing to watch for: walls that look wider at the top than the bottom after aggressive
            vertical correction, and HDR halos around rooflines. If correction makes a room look stretched, back off the
            correction and shoot from a different height next time.
          </p>
        </>
      ),
    },
    {
      id: "portfolio",
      title: "How do architectural skills win better clients?",
      tocLabel: "Better clients",
      body: () => (
        <>
          <p>
            Architectural-style photos are what builders, architects, interior designers and <BlogLink slug="luxury-real-estate-photography">luxury agents</BlogLink> look for. They
            usually pay more and book repeat work, as covered in{" "}
            <BlogLink slug="new-construction-photography">new construction photography</BlogLink> and{" "}
            <BlogLink slug="commercial-real-estate-photography">commercial real estate photography</BlogLink>. To win
            them, your best frames need to be where those clients look: a portfolio on your own site, organized by project.
            Our{" "}
            <BlogLink slug="real-estate-photography-portfolio">real estate photography portfolio</BlogLink> guide covers
            what to include.
          </p>
          <ProductCallout title="Publish your best architectural shoots to your own website portfolio">
            <p>
              ShootPortal&apos;s business website has an Architectural template among its six designs. When a project is
              delivered, you choose which photos to publish to your portfolio; nothing goes public until you do, and the
              street address is never shown.
            </p>
          </ProductCallout>
          <p>
            See how it fits together on the{" "}
            <SiteLink href="/real-estate-photography-website">real estate photography website builder</SiteLink> page.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do I need a tilt-shift lens for real estate photography?",
      answerText:
        "No. A level camera and perspective correction in Lightroom or a similar editor handle verticals well for listing photos. A tilt-shift lens is worth it if you shoot architecture for builders or architects who want maximum image quality.",
      answer: (
        <p>
          No. A level camera and perspective correction in Lightroom or a similar editor handle verticals well for listing
          photos. A tilt-shift lens is worth it if you shoot architecture for builders or architects who want maximum image
          quality.
        </p>
      ),
    },
    {
      question: "What height should the camera be for architectural interiors?",
      answerText:
        "A common starting point is around the middle of the wall height, which keeps floors and ceilings balanced when the camera is level. Go lower in rooms with tall ceilings you want to show, and higher to see over kitchen islands.",
      answer: (
        <p>
          A common starting point is around the middle of the wall height, which keeps floors and ceilings balanced when the
          camera is level. Go lower in rooms with tall ceilings you want to show, and higher to see over kitchen islands.
        </p>
      ),
    },
    {
      question: "Why do my building photos look distorted at the edges?",
      answerText:
        "Ultra-wide focal lengths stretch objects near the frame edges. Step back and zoom in, or keep important objects like furniture and columns away from the edges of the frame.",
      answer: (
        <p>
          Ultra-wide focal lengths stretch objects near the frame edges. Step back and zoom in, or keep important objects
          like furniture and columns away from the edges of the frame.
        </p>
      ),
    },
    {
      question: "What is the best time of day for architectural photography?",
      answerText:
        "It depends on which way the facade faces: morning for east-facing, afternoon for west-facing, and overcast or twilight for north-facing fronts in the US. Glass-heavy buildings often look best at twilight, which the NWS defines as sunset until the sun is 6 degrees below the horizon.",
      answer: (
        <p>
          It depends on which way the facade faces: morning for east-facing, afternoon for west-facing, and overcast or
          twilight for north-facing fronts in the US. Glass-heavy buildings often look best at twilight, which the{" "}
          <Ext href={NWS_TWILIGHT}>NWS</Ext> defines as sunset until the sun is 6 degrees below the horizon.
        </p>
      ),
    },
    {
      question: "Is perspective correction allowed for MLS photos?",
      answerText:
        "Correcting lens distortion and vertical lines is standard and doesn't change what the property looks like. Rules vary by MLS for changes like sky replacement or removing permanent features, so check your MLS's photo rules.",
      answer: (
        <p>
          Correcting lens distortion and vertical lines is standard and doesn&apos;t change what the property looks like.
          Rules vary by MLS for changes like sky replacement or removing permanent features, so check your MLS&apos;s photo
          rules.
        </p>
      ),
    },
  ],
  related: ["best-lens-for-real-estate-photography", "real-estate-photography-portfolio", "exterior-real-estate-photography"],
  cta: {
    title: "Turn architectural shoots into a portfolio that books clients",
    body: "Publish your best delivered projects to your own website, let clients request shoots with an instant estimate, and deliver every gallery under your brand.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

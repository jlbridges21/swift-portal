import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  KeyTakeaways,
  SiteLink,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

// Manufacturer product pages and prices (checked December 16, 2026).
const CANON_RF1435 = "https://www.usa.canon.com/shop/p/rf14-35mm-f4-l-is-usm";
const CANON_RF1530 = "https://www.usa.canon.com/shop/p/rf15-30mm-f4-5-6-3-is-stm";
const CANON_RFS1018 = "https://www.usa.canon.com/shop/p/rf-s10-18mm-f4-5-6-3-is-stm";
const CANON_TSE17 = "https://www.usa.canon.com/shop/p/ts-e-17mm-f-4l";
const CANON_TSE24 = "https://www.usa.canon.com/shop/p/ts-e-24mm-f-3-5l-ii";
const CANON_R10 = "https://www.usa.canon.com/shop/p/eos-r10";
const NIKON_Z1430 = "https://www.nikonusa.com/p/nikkor-z-14-30mm-f4-s/20070/overview";
const NIKON_Z1728 = "https://www.nikonusa.com/p/nikkor-z-17-28mm-f28/20115/overview";
const NIKON_ZDX1228 = "https://www.nikonusa.com/p/nikkor-z-dx-12-28mm-f35-56-pz-vr/20118/overview";
const NIKON_PC19 = "https://www.nikonusa.com/p/pc-nikkor-19mm-f4e-ed/20065/overview";
const NIKON_Z50II = "https://www.nikonusa.com/p/z50ii/1784/overview";
const NIKON_Z6III = "https://www.nikonusa.com/p/z6iii/1890/overview";
// Adobe help: Upright perspective correction and profile corrections in Lightroom Classic.
const ADOBE_UPRIGHT =
  "https://helpx.adobe.com/lightroom-classic/desktop/process-and-develop-photos/guided-upright-perspective-correction.html";

export const article: BlogArticle = {
  slug: "best-lens-for-real-estate-photography",
  title: "Best Lens for Real Estate Photography: Focal Lengths, Distortion and 8 Lenses Compared",
  seoTitle: "Best Lens for Real Estate Photography: 16-35mm and Beyond",
  description:
    "Canon's RF 15-30mm wide zoom lists at $639.99, and Nikon's Z DX 12-28mm at $339.95. Compare 8 lenses, focal lengths and tilt-shift vs fixing it in post.",
  excerpt:
    "Which focal lengths real estate photographers use on full frame and APS-C, why the widest setting is rarely the right one, how distortion and converging verticals get fixed, whether a tilt-shift lens is worth it, and eight Canon and Nikon lenses with specs and prices from the makers' US stores.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "best lens for real estate photography",
  secondaryKeywords: [
    "best lens for real estate",
    "real estate photography lens",
    "best wide angle lens for real estate photography",
    "16-35mm real estate photography",
    "tilt shift lens real estate photography",
    "best budget lens for real estate photography",
    "best aps-c lens for real estate photography",
    "focal length for real estate photography",
  ],
  readingMinutes: 7,
  cover: {
    variant: "layers",
    tint: "teal",
    label: "Buyer's Guide",
    alt: "Illustration of stacked layers on a teal background",
  },
  quickAnswer: {
    heading: "What is the best lens for real estate photography?",
    points: [
      <>
        <strong>A rectilinear ultra-wide zoom:</strong> about 14 to 35 mm on full frame, or 10 to 18 mm on APS-C. Most
        rooms are shot between 16 and 24 mm full-frame equivalent.
      </>,
      <>
        <strong>Best value full frame:</strong> Canon RF 15-30mm F4.5-6.3 IS STM ($639.99) or Nikon Z 14-30mm f/4 S
        ($1,099.95), per each maker&apos;s US store.
      </>,
      <>
        <strong>Best on APS-C:</strong> Nikon Z DX 12-28mm ($339.95) or Canon RF-S 10-18mm ($369.99 list).
      </>,
      <>
        <strong>Tilt-shift is optional.</strong> It keeps verticals straight in camera, but most listing work corrects
        them in editing for far less money.
      </>,
      <>
        <strong>Skip fisheye lenses.</strong> They bend straight lines, which looks wrong in a listing.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The <strong>best lens for real estate photography</strong> is a rectilinear ultra-wide zoom: roughly 14 to 35
        mm on a full-frame camera or 10 to 18 mm on APS-C. A zoom in that range fits a whole room from the corner, keeps
        straight lines straight, and lets you back off to a more natural view in larger spaces.
      </p>
      <p>
        This guide covers which focal lengths to use, how distortion and leaning walls get corrected, when a tilt-shift
        lens is worth the money, and eight lenses with prices from Canon USA and Nikon USA as shown on December 16, 2026.
        Prices change with sales, so check the linked page before you buy.
      </p>
    </>
  ),
  sections: [
    {
      id: "focal-length",
      title: "What focal length is best for real estate photography?",
      tocLabel: "Focal length",
      body: () => (
        <>
          <p>
            On full frame, most interiors look right between about 16 and 24 mm. Wider than 16 mm fits more in, but the
            edges stretch: chairs near the frame edge look oversized and rooms look deeper than they are. Buyers notice
            that at the showing, and agents notice it in the feedback. That&apos;s why the glossary entry for an{" "}
            <SiteLink href="/glossary#ultra-wide-lens">ultra-wide lens</SiteLink> recommends avoiding the extreme end.
          </p>
          <ComparisonTable
            caption="Common focal lengths by space (full-frame equivalent)"
            columns={["Space", "Typical range", "Notes"]}
            rows={[
              ["Living rooms, kitchens, open plans", "16 to 24 mm", "Two corner angles; stay near 20 mm if the room allows"],
              ["Bedrooms", "16 to 20 mm", "From the doorway corner or the far corner"],
              ["Bathrooms, laundry, closets", "14 to 16 mm", "The widest setting is justified here"],
              ["Exteriors", "16 to 35 mm", "Step back and zoom in to keep the house proportional"],
              ["Details (fixtures, finishes)", "35 mm and longer", "A short zoom or kit lens works"],
            ]}
          />
          <h3>APS-C equivalents</h3>
          <p>
            APS-C sensors are smaller, so the same focal length shows a narrower view. Nikon lists its DX sensors at
            15.7 x 23.5 mm (<Ext href={NIKON_Z50II}>Z50II</Ext>) against 35.9 x 23.9 mm for FX (
            <Ext href={NIKON_Z6III}>Z6III</Ext>), about 1.5 times smaller across. Canon&apos;s APS-C sensor is
            22.3 x 14.9 mm (<Ext href={CANON_R10}>EOS R10</Ext>), about 1.6 times smaller. Multiply by those
            numbers to compare: 10 mm on APS-C gives roughly the view of 15 to 16 mm on full frame, and 18 mm roughly
            27 to 29 mm.
          </p>
        </>
      ),
    },
    {
      id: "lenses",
      title: "Which lenses do real estate photographers use?",
      tocLabel: "Lens comparison",
      body: () => (
        <>
          <p>
            These are current Canon RF and Nikon Z lenses that fit the range above. Sony and Fujifilm make lenses in the
            same ranges for their systems; check their own stores for current prices. The camera guide covers the bodies
            these pair with: see the{" "}
            <BlogLink slug="best-camera-for-real-estate-photography">best camera for real estate photography</BlogLink>.
          </p>
          <ComparisonTable
            caption="Ultra-wide zooms for real estate, from Canon USA and Nikon USA (checked December 16, 2026)"
            columns={["Lens", "Format", "Range (full-frame view)", "Price on maker's US store", "Worth knowing"]}
            rows={[
              [
                <Ext key="l1" href={CANON_RF1435}>Canon RF 14-35mm F4 L IS USM</Ext>,
                "Full frame",
                "14 to 35 mm",
                "$1,499 list ($1,349 on sale)",
                "540 g; focuses to 0.2 m at all zoom settings",
              ],
              [
                <Ext key="l2" href={CANON_RF1530}>Canon RF 15-30mm F4.5-6.3 IS STM</Ext>,
                "Full frame",
                "15 to 30 mm",
                "$639.99",
                "Slower aperture doesn't matter on a tripod at f/8",
              ],
              [
                <Ext key="l3" href={NIKON_Z1430}>Nikon Z 14-30mm f/4 S</Ext>,
                "Full frame",
                "14 to 30 mm",
                "$1,099.95",
                "485 g; takes 82 mm screw-in filters",
              ],
              [
                <Ext key="l4" href={NIKON_Z1728}>Nikon Z 17-28mm f/2.8</Ext>,
                "Full frame",
                "17 to 28 mm",
                "$1,099.95",
                "Less wide; better for larger homes than small baths",
              ],
              [
                <Ext key="l5" href={CANON_RFS1018}>Canon RF-S 10-18mm F4.5-6.3 IS STM</Ext>,
                "APS-C",
                "About 16 to 29 mm",
                "$369.99 list ($279.99 on sale)",
                "Light and inexpensive starter option",
              ],
              [
                <Ext key="l6" href={NIKON_ZDX1228}>Nikon Z DX 12-28mm f/3.5-5.6 PZ VR</Ext>,
                "APS-C",
                "About 18 to 43 mm",
                "$339.95",
                "Not as wide as a 10 mm; tight baths may be a squeeze",
              ],
            ]}
            note="Full-frame view for APS-C lenses uses the sensor sizes above (about 1.6x Canon, 1.5x Nikon). Prices as shown on each maker's US store and may include temporary sales."
          />
          <p>
            If you shoot a lot of small condos or older homes with tight bathrooms, prioritize the wide end: 14 or 15 mm
            on full frame, 10 mm on APS-C. The guide to{" "}
            <BlogLink slug="how-to-photograph-small-rooms">how to photograph small rooms</BlogLink> shows how to use
            that extra width without distorting the space.
          </p>
        </>
      ),
    },
    {
      id: "distortion",
      title: "How do you fix distortion and leaning walls?",
      tocLabel: "Distortion",
      body: () => (
        <>
          <p>
            Two different problems get called distortion, and they have different fixes.
          </p>
          <ul>
            <li>
              <strong>Lens distortion</strong> is the lens bending straight lines, usually bowing them outward at the
              widest setting. A lens profile in your editing software removes most of it in one click. Adobe&apos;s
              Lightroom Classic help, for example, says to turn on Enable Profile Corrections before using its{" "}
              <Ext href={ADOBE_UPRIGHT}>Upright perspective tools</Ext>.
            </li>
            <li>
              <strong>Converging verticals</strong> come from tilting the camera up or down. The fix is a level camera on
              site, then a vertical correction in editing for small errors. See{" "}
              <SiteLink href="/glossary#vertical-correction">vertical correction</SiteLink> in the glossary.
            </li>
          </ul>
          <p>
            Correcting verticals in software crops the edges of the frame. Leave a little room around the composition,
            which is one reason to own a lens slightly wider than you think you need. Shooting at f/8 or so also keeps the
            corners sharp; the reasons are in{" "}
            <BlogLink slug="real-estate-photography-camera-settings">real estate photography camera settings</BlogLink>.
          </p>
          <Callout tone="warning" title="Fisheye is not ultra-wide">
            <p>
              A fisheye lens bends every straight line that doesn&apos;t pass through the center of the frame. Walls,
              counters and ceilings curve, and correcting it loses a lot of the image. Use a rectilinear lens for
              listings.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "tilt-shift",
      title: "Is a tilt-shift lens worth it for real estate photography?",
      tocLabel: "Tilt-shift",
      body: () => (
        <>
          <p>
            A <SiteLink href="/glossary#tilt-shift-lens">tilt-shift lens</SiteLink> slides its optics up or down
            relative to the sensor. You keep the camera level, so verticals stay straight, and shift the lens to include
            more ceiling or floor. Nothing gets cropped in editing, and image quality at the edges stays high.
          </p>
          <ComparisonTable
            caption="Tilt-shift lens vs correcting in editing"
            columns={["", "Tilt-shift lens", "Ultra-wide zoom + correction"]}
            rows={[
              ["Straight verticals", "In camera", "In editing (crops edges)"],
              ["Speed on site", "Slower: manual focus, shift per frame", "Faster"],
              ["Widest view", "Fixed, e.g. 17 mm or 19 mm", "Zoom from about 14 mm"],
              [
                "Price (maker's US store)",
                <span key="ts">
                  <Ext href={CANON_TSE17}>Canon TS-E 17mm f/4L</Ext> $2,599;{" "}
                  <Ext href={CANON_TSE24}>TS-E 24mm f/3.5L II</Ext> $2,399
                </span>,
                "$279.99 to $1,499 for the zooms above",
              ],
              ["Best for", <BlogLink key="lx" slug="luxury-real-estate-photography">Architecture, luxury listings, print</BlogLink>, "Everyday listing work"],
            ]}
          />
          <p>
            Canon&apos;s TS-E lenses are EF-mount, so they need Canon&apos;s EF to RF mount adapter on a mirrorless
            body. Nikon&apos;s <Ext href={NIKON_PC19}>PC NIKKOR 19mm f/4E ED</Ext> (shift ±12 mm, tilt ±7.5°) is listed
            as archived on Nikon USA, so look for it used. For most listing photographers, the money is better spent on a
            good zoom and a <BlogLink slug="best-tripod-real-estate-photography">sturdy tripod</BlogLink>; consider tilt-shift once architectural or luxury clients ask for it. For where
            the lens fits in the whole shoot, see{" "}
            <BlogLink slug="how-to-photograph-real-estate">how to photograph real estate</BlogLink>.
          </p>
          <ProductCallout title="Merge your wide-angle brackets and deliver MLS-size files">
            <p>
              After you correct the lens profile, ShootPortal&apos;s{" "}
              <SiteLink href="/real-estate-photo-editor">real estate photo editor</SiteLink> merges 2 to 9 bracketed
              shots into <BlogLink slug="hdr-real-estate-photography">HDR</BlogLink> with auto-align and deghosting, and the agent downloads full-size or MLS-size (2048 px)
              files from a branded portal.
            </p>
          </ProductCallout>
          <KeyTakeaways
            items={[
              <>Buy a rectilinear ultra-wide zoom: 14 to 35 mm full frame, 10 to 18 mm APS-C.</>,
              <>Shoot most rooms at 16 to 24 mm full-frame equivalent; save the widest end for small spaces.</>,
              <>Fix lens distortion with a profile and verticals with a level camera plus light correction.</>,
              <>Tilt-shift lenses are excellent but optional for everyday listings.</>,
              <>Never use a fisheye for interiors.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is 16-35mm good for real estate photography?",
      answerText:
        "Yes. A 16-35mm zoom on full frame covers almost every interior and exterior a listing needs. Most rooms work between 16 and 24 mm, and the longer end handles exteriors and details. Only very small bathrooms may need something wider, around 14 mm.",
      answer: (
        <p>
          Yes. A 16-35mm zoom on full frame covers almost every interior and exterior a listing needs. Most rooms work
          between 16 and 24 mm, and the longer end handles exteriors and details. Only very small bathrooms may need
          something wider, around 14 mm.
        </p>
      ),
    },
    {
      question: "What lens should I use on an APS-C camera for real estate?",
      answerText:
        "A 10-18mm or similar ultra-wide zoom. On Canon APS-C, 10 mm gives roughly the view of 16 mm on full frame; on Nikon DX, Fujifilm and Sony APS-C, about 15 mm. Nikon's Z DX 12-28mm is cheaper but starts at about an 18 mm equivalent view, which is tight for small rooms.",
      answer: (
        <p>
          A 10-18mm or similar ultra-wide zoom. On Canon APS-C, 10 mm gives roughly the view of 16 mm on full frame; on
          Nikon DX, Fujifilm and Sony APS-C, about 15 mm. Nikon&apos;s Z DX 12-28mm is cheaper but starts at about an 18
          mm equivalent view, which is tight for small rooms.
        </p>
      ),
    },
    {
      question: "Do I need a fast aperture lens for real estate photography?",
      answerText:
        "No. Interiors are shot on a tripod at around f/8 for depth of field, so an f/4 or even f/4.5-6.3 zoom loses nothing. A faster lens helps only if you also shoot handheld video or low-light exteriors without a tripod.",
      answer: (
        <p>
          No. Interiors are shot on a tripod at around f/8 for depth of field, so an f/4 or even f/4.5-6.3 zoom loses
          nothing. A faster lens helps only if you also shoot handheld video or low-light exteriors without a tripod.
        </p>
      ),
    },
    {
      question: "Can I use a kit lens for real estate photography?",
      answerText:
        "Usually not for interiors. Most kit zooms start around 24 to 28 mm full-frame equivalent, which is too narrow to show a room from the corner. A kit lens is fine for exteriors and detail shots, so keep it alongside an ultra-wide.",
      answer: (
        <p>
          Usually not for interiors. Most kit zooms start around 24 to 28 mm full-frame equivalent, which is too narrow to
          show a room from the corner. A kit lens is fine for exteriors and detail shots, so keep it alongside an
          ultra-wide.
        </p>
      ),
    },
    {
      question: "Are prime lenses better than zooms for real estate?",
      answerText:
        "Not for most listing work. A zoom lets you frame each room precisely from where you can stand. Primes are sharper at a given price, but on a tripod at f/8 a good ultra-wide zoom is sharp enough, and you avoid swapping lenses in every room.",
      answer: (
        <p>
          Not for most listing work. A zoom lets you frame each room precisely from where you can stand. Primes are sharper
          at a given price, but on a tripod at f/8 a good ultra-wide zoom is sharp enough, and you avoid swapping lenses in
          every room.
        </p>
      ),
    },
  ],
  related: ["best-camera-for-real-estate-photography", "how-to-photograph-small-rooms", "how-to-photograph-real-estate"],
  cta: {
    title: "Deliver every wide-angle gallery with MLS-size downloads ready.",
    body: "Merge brackets in the browser, then send full-size and MLS-size photos in a branded portal that unlocks when the agent pays. ShootPortal takes 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

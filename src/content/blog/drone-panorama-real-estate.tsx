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

const MINI4PRO_MANUAL = "https://dl.djicdn.com/downloads/DJI_Mini_4_Pro/20231221/DJI_Mini_4_Pro_User_Manual-EN.pdf";
const LR_PANORAMA = "https://helpx.adobe.com/lightroom-classic/desktop/process-and-develop-photos/panorama.html";
const PTGUI = "https://www.ptgui.com/";
const KUULA_SPECS = "https://kuula.co/help/image-specs";
const ECFR_107_51 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.51";

export const article: BlogArticle = {
  slug: "drone-panorama-real-estate",
  title: "Drone panorama for real estate: sphere, 180° and stitching",
  seoTitle: "Drone panorama for real estate: sphere, 180° and stitching",
  description:
    "DJI drones shoot four panorama types: Sphere, 180°, Wide Angle and Vertical. See when each sells a listing, how to capture it cleanly, and how to stitch it.",
  excerpt:
    "How to use drone panoramas on real estate jobs: the four in-drone panorama types and when each one helps a listing, a capture checklist, stitching in the drone versus in Lightroom or PTGui, exporting a 360 for a viewer like Kuula, and getting the finished tour in front of buyers on a property website.",
  category: "drone-flying",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-28",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "drone panorama",
  secondaryKeywords: [
    "drone 360 panorama",
    "dji sphere panorama",
    "aerial 360 photo real estate",
    "how to stitch drone panorama",
    "drone panorama lightroom",
    "equirectangular drone panorama",
    "aerial virtual tour",
  ],
  readingMinutes: 7,
  cover: {
    variant: "layers",
    tint: "emerald",
    label: "Aerial 360",
    alt: "Illustration of stacked image layers on an emerald background",
  },
  quickAnswer: {
    heading: "Which drone panorama should you use for a listing?",
    points: [
      <>
        <strong>Sphere:</strong> a full 360 you can drag around in a viewer. Best for showing where the home sits relative to
        the beach, lake, golf course or downtown.
      </>,
      <>
        <strong>180°:</strong> a wide sweep with the horizon across the frame. Best as a still photo of a view.
      </>,
      <>
        <strong>Wide Angle and Vertical:</strong> a wider or taller still from several frames, for big lots or tall buildings
        with their surroundings.
      </>,
      <>
        <strong>Stitch on the desktop</strong> for the best quality, export a 2:1 equirectangular file for 360 viewers, and
        share it as a link.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        A <strong>drone panorama</strong> is several aerial photos, taken from one hover point as the camera turns, stitched
        into one wider image or a full 360° sphere. DJI&apos;s consumer drones shoot four types automatically (Sphere, 180°,
        Wide Angle and Vertical), and for real estate the sphere is the one that turns into an interactive aerial tour buyers
        can explore.
      </p>
      <p>
        On the Gulf Coast beach and condo market where I fly, the view often is the listing: how far it is to the sand, what
        the unit looks out on, what&apos;s down the street. A panorama shows that in one frame. This guide covers which type to
        shoot, how to capture it cleanly, how to stitch it, and how to put it in front of buyers. For the rest of the aerial
        shot list, start with the{" "}
        <BlogLink slug="real-estate-drone-photography-tips">real estate drone photography tips</BlogLink>.
      </p>
    </>
  ),
  sections: [
    {
      id: "panorama-types",
      title: "What are the drone panorama types, and when does each help a listing?",
      tocLabel: "Panorama types",
      body: () => (
        <>
          <p>
            DJI&apos;s <Ext href={MINI4PRO_MANUAL}>Mini 4 Pro user manual</Ext> lists the Pano modes as Sphere, 180°, Wide Angle
            and Vertical, and says the aircraft automatically takes several photos and combines them based on the type you
            pick. Other DJI models and brands offer similar sets; check your app.
          </p>
          <ComparisonTable
            caption="Drone panorama types for real estate"
            columns={["Type", "What you get", "Best real estate use", "How buyers see it"]}
            rows={[
              ["Sphere", "A full 360° view around and below the drone", "Location context: water, amenities, the neighborhood", "Interactive 360 viewer or virtual tour"],
              ["180°", "A wide horizontal sweep", "A view from a condo height, a waterfront, a skyline", "A wide still photo"],
              ["Wide Angle", "A wider-than-lens still from a grid of frames", "Large lots, farms, commercial sites", "A still photo"],
              ["Vertical", "A tall still from frames stacked top to bottom", "Tall buildings with their surroundings, a lot running to the water", "A still photo, good for vertical social posts"],
            ]}
            note={
              <>
                Modes per DJI&apos;s <Ext href={MINI4PRO_MANUAL}>Mini 4 Pro manual</Ext>. The number of frames each mode takes
                varies by model and app version.
              </>
            }
          />
          <p>
            A sphere is the one agents notice, because it works like a tour. If you already sell interior 360 tours, an aerial
            sphere is a natural first stop that buyers enter from the outside. The guide to{" "}
            <BlogLink slug="how-to-make-virtual-tour">making a virtual tour</BlogLink> covers the ground-level side, and the
            glossary explains how a <SiteLink href="/glossary#3d-tour">3D tour (virtual tour)</SiteLink> differs from a set of
            stills.
          </p>
        </>
      ),
    },
    {
      id: "capture",
      title: "How do you capture a clean drone panorama?",
      tocLabel: "Capture checklist",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Pick the height for the story",
                body: (
                  <>
                    Go high enough to show what matters, like the beach or the clubhouse, without shrinking the home to a dot.
                    Part 107 caps you at <BlogLink slug="drone-altitude-limit-400-feet">400 feet above ground</BlogLink> unless you&apos;re within 400 feet of a structure (
                    <Ext href={ECFR_107_51}>14 CFR 107.51</Ext>). Many listing spheres work well far below that.
                  </>
                ),
              },
              {
                title: "Position the home off-center",
                body: (
                  <>
                    In a sphere the viewer can spin anywhere, so hover slightly to the side of the property, where the house and
                    the key feature both read clearly when looking down.
                  </>
                ),
              },
              {
                title: "Shoot in calm air and good light",
                body: (
                  <>
                    <BlogLink slug="drone-wind-limits">Wind moves the drone</BlogLink> between frames, which causes stitching errors. Midday light keeps shadows short and even; golden hour looks great but puts the sun in some of the frames.
                  </>
                ),
              },
              {
                title: "Lock exposure",
                body: (
                  <>
                    If your app allows, lock exposure and white balance so frames facing the sun and away from it match. That
                    makes blending far easier.
                  </>
                ),
              },
              {
                title: "Hold still until it's done",
                body: (
                  <>
                    Don&apos;t touch the sticks during capture. Wait for the app to confirm the panorama finished before you
                    move.
                  </>
                ),
              },
              {
                title: "Shoot it twice",
                body: <>A second capture costs a minute and saves a reshoot if a gust or a bird ruins one frame.</>,
              },
            ]}
          />
          <Callout tone="tip" title="Mind the sky">
            <p>
              A drone camera usually can&apos;t point straight up. The Mini 4 Pro&apos;s controllable gimbal tilt is -90° to
              +60°, per its manual, so the very top of a sphere has to be filled in by the stitching software or in editing.
              Clear blue sky hides that best.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "manual-sphere",
      title: "How do you shoot a drone panorama manually?",
      tocLabel: "Manual capture",
      body: () => (
        <>
          <p>
            If your drone has no Pano mode, or you want more resolution or overlap than the automatic mode gives, shoot the
            frames yourself and stitch them on the computer. The principle is the same as the automatic mode: the drone stays
            in one spot and only the camera direction changes.
          </p>
          <Steps
            items={[
              {
                title: "Switch to manual exposure",
                body: (
                  <>
                    Meter for the brightest important area, usually the sky toward the sun side, and keep the same settings for
                    every frame. Shoot RAW if your drone supports it, so you can recover shadows later.
                  </>
                ),
              },
              {
                title: "Start with a ring at the horizon",
                body: (
                  <>
                    Level the gimbal and yaw in even steps all the way around, overlapping each frame generously with the last. More overlap gives the stitching software more to match.
                  </>
                ),
              },
              {
                title: "Add rings below",
                body: (
                  <>
                    Tilt the gimbal down in steps and repeat the ring at each angle, then finish with one or two frames pointing
                    straight down, so the ground under the drone is covered.
                  </>
                ),
              },
              {
                title: "Count your frames",
                body: (
                  <>
                    Note how many frames each ring took so you can check the set on the card before you land. A missing frame
                    means a hole in the sphere.
                  </>
                ),
              },
            ]}
          />
          <p>
            Manual capture takes longer than a Pano mode, so watch the battery and the wind, and expect a little drift between
            the first and last frames. Stitching software can absorb small shifts, but not a drone that wandered several
            meters.
          </p>
        </>
      ),
    },
    {
      id: "stitching",
      title: "Should you stitch in the drone or on your computer?",
      tocLabel: "Stitching",
      body: () => (
        <>
          <p>
            In-drone stitching is fast and fine for a social post or a quick check on site. For paid work, stitch the
            individual frames on your computer, where you control alignment, blending, exposure and output size. Check whether
            your drone saves the source frames to the card alongside the stitched file; if it does, those are what you want.
          </p>
          <ComparisonTable
            caption="Ways to stitch a drone panorama"
            columns={["Option", "Strengths", "Limits"]}
            rows={[
              ["In the drone or app", "Instant, no extra software", "Less control over alignment, blending and resolution"],
              [
                "Lightroom Classic Photo Merge",
                "Spherical, Cylindrical and Perspective projections; Boundary Warp and Fill Edges; saves a Pano DNG you can edit",
                "Built for flat panoramas; full 360 spheres are better handled in dedicated software",
              ],
              [
                "PTGui",
                "Full 360 × 180 spherical panoramas, equirectangular output, multi-row stitching; HDR in PTGui Pro",
                "Paid license; the free trial watermarks output",
              ],
            ]}
            note={
              <>
                Sources: Adobe&apos;s <Ext href={LR_PANORAMA}>Lightroom Classic panorama help</Ext> and{" "}
                <Ext href={PTGUI}>PTGui</Ext>, checked December 16, 2026. Check PTGui&apos;s site for current license prices.
              </>
            }
          />
          <p>
            For a 180° or Wide Angle still, Lightroom is usually enough. Adobe&apos;s{" "}
            <Ext href={LR_PANORAMA}>help page</Ext> describes Cylindrical as keeping vertical lines straight for wide panoramas,
            and Perspective as best for architecture; use Boundary Warp to fill the canvas instead of cropping away the edges.
            Then edit it like any aerial photo; the{" "}
            <BlogLink slug="sky-replacement-real-estate">sky replacement</BlogLink> guide helps when the sky is flat.
          </p>
        </>
      ),
    },
    {
      id: "export-and-share",
      title: "How do you turn a drone 360 into something buyers can explore?",
      tocLabel: "Export and share",
      body: () => (
        <>
          <p>
            A sphere needs a viewer. Export it as an equirectangular image at a 2:1 aspect ratio, then upload it to a 360 host.
            Kuula&apos;s <Ext href={KUULA_SPECS}>image specs</Ext>, for example, ask for an equirectangular, 360°-wide image in
            JPG, PNG or WEBP. Without 360 metadata, Kuula treats an image over 3,840 px wide as a full panorama at 2:1 and as a
            partial panorama if it is wider than 2:1. Kuula sets no file size limit, but older phones may struggle with huge
            files.
          </p>
          <p>
            From there, the viewer gives you a link or embed code. That link is what goes in front of buyers: on a{" "}
            <BlogLink slug="how-to-sell-property-websites-to-agents">property website</BlogLink>, in the agent&apos;s listing remarks where the MLS allows, and on social. Choosing the hardware for the
            interior side of a tour is covered in the{" "}
            <BlogLink slug="best-360-camera-real-estate">best 360 cameras for real estate</BlogLink>.
          </p>
          <ProductCallout title="Put the aerial 360 on the listing's own website" href="/how-it-works">
            <p>
              In ShootPortal, paste the tour link on the project. Kuula, Matterport and CloudPano links play inline in the
              client&apos;s gallery, and the property website for the listing has a tour section that shows it next to the
              photos and video. ShootPortal doesn&apos;t stitch panoramas or host 360 images itself; you bring the link from
              your viewer.
            </p>
          </ProductCallout>
          <p>
            See how listing sites come together on the{" "}
            <SiteLink href="/property-websites">property websites</SiteLink> page. And if you&apos;re <BlogLink slug="drone-photography-pricing-guide">pricing the add-on</BlogLink>, the{" "}
            <SiteLink href="/tools/drone-photography-pricing-calculator">drone photography pricing calculator</SiteLink> helps
            you account for the extra editing time.
          </p>
          <KeyTakeaways
            items={[
              <>Sphere for location context and tours; 180° and Wide Angle for stills of a view or a big lot.</>,
              <>Calm air, locked exposure, hands off the sticks, and shoot it twice.</>,
              <>Stitch paid work on the desktop: Lightroom for flat panoramas, dedicated software for full spheres.</>,
              <>Export 2:1 equirectangular for 360 viewers, then share the viewer link.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Can every drone shoot a 360 panorama?",
      answerText:
        "Many current DJI consumer drones have a built-in Sphere mode; the Mini 4 Pro manual lists Sphere, 180°, Wide Angle and Vertical. If yours doesn't, you can shoot overlapping frames manually by rotating in steps at several gimbal angles and stitch them on a computer.",
      answer: (
        <p>
          Many current DJI consumer drones have a built-in Sphere mode; the{" "}
          <Ext href={MINI4PRO_MANUAL}>Mini 4 Pro manual</Ext> lists Sphere, 180°, Wide Angle and Vertical. If yours doesn&apos;t,
          you can shoot overlapping frames manually by rotating in steps at several gimbal angles and stitch them on a
          computer.
        </p>
      ),
    },
    {
      question: "What file format do 360 viewers need?",
      answerText:
        "An equirectangular image at a 2:1 aspect ratio is the safe choice. Kuula, for example, accepts equirectangular JPG, PNG or WEBP files and treats images wider than 2:1 as partial panoramas.",
      answer: (
        <p>
          An equirectangular image at a 2:1 aspect ratio is the safe choice. Kuula, for example, accepts equirectangular JPG,
          PNG or WEBP files and treats images wider than 2:1 as partial panoramas (<Ext href={KUULA_SPECS}>Kuula</Ext>).
        </p>
      ),
    },
    {
      question: "Why does my drone panorama have stitching errors?",
      answerText:
        "Usually because the drone drifted in wind between frames, exposure changed between frames, or something moved, like cars, people or waves. Shoot in calm air, lock exposure, and restitch the source frames on a computer where you can fix alignment.",
      answer: (
        <p>
          Usually because the drone drifted in wind between frames, exposure changed between frames, or something moved, like
          cars, people or waves. Shoot in calm air, lock exposure, and restitch the source frames on a computer where you can
          fix alignment.
        </p>
      ),
    },
    {
      question: "Can Lightroom stitch a drone panorama?",
      answerText:
        "Yes. In Lightroom Classic, select the frames and use Photo Merge > Panorama. Adobe offers Spherical, Cylindrical and Perspective projections, Boundary Warp to fill the canvas, and saves the result as a Pano DNG. For full 360 spheres, dedicated software like PTGui gives more control.",
      answer: (
        <p>
          Yes. In Lightroom Classic, select the frames and use Photo Merge &gt; Panorama. Adobe offers Spherical, Cylindrical
          and Perspective projections, Boundary Warp to fill the canvas, and saves the result as a Pano DNG (
          <Ext href={LR_PANORAMA}>Adobe</Ext>). For full 360 spheres, dedicated software like PTGui gives more control.
        </p>
      ),
    },
  ],
  related: ["how-to-make-virtual-tour", "real-estate-drone-photography-tips", "best-360-camera-real-estate"],
  cta: {
    title: "Deliver the aerial tour with the rest of the listing media.",
    body: "Photos, video and 360 tour links on one project, a branded client gallery, and a property website with a tour section, ready for the agent to share.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

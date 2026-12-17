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

// Manufacturer spec pages (checked December 16, 2026).
const GODOX_AD200PRO2 = "https://godox.com/product-b/Flash/AD200ProII.html";
const GODOX_V1PRO = "https://godox.com/product-b/V1Pro.html";
const GODOX_TT600 = "https://godox.com/product-d/TT600.html";
const BH_TT600_SPECS = "https://www.bhphotovideo.com/c/product/1341884-REG/godox_tt600_camera_speedlite.html/specs";
const PROFOTO_A10 = "https://profoto.com/us/a10";

export const article: BlogArticle = {
  slug: "best-flash-real-estate-photography",
  title: "Best flash for real estate photography (and one-light setups that work)",
  seoTitle: "Best Flash for Real Estate Photography + One-Light Setups",
  description:
    "Godox rates the AD200Pro II at 200Ws and about 500 full-power flashes per charge. Compare 4 flashes for listing interiors, plus one-light setups that work.",
  excerpt:
    "Which flash to buy for real estate interiors and flambient: a pocket strobe, a round-head speedlight, a budget AA speedlight and a premium option compared on the makers' own specs, plus three one-light setups, a radio trigger plan and the camera settings to start from.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-05",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "best flash for real estate photography",
  secondaryKeywords: [
    "flash for real estate photography",
    "real estate photography lighting",
    "one light real estate photography",
    "speedlight for interior photography",
    "godox ad200 real estate",
    "flambient flash setup",
    "off camera flash real estate",
    "best speedlight for real estate",
  ],
  readingMinutes: 8,
  cover: {
    variant: "layers",
    tint: "rose",
    label: "Gear Guide",
    alt: "Illustration of stacked image layers on a rose background",
  },
  quickAnswer: {
    heading: "What is the best flash for real estate photography?",
    points: [
      <>
        <strong>Best overall: Godox AD200Pro II.</strong> 200Ws pocket strobe, about 500 full-power flashes per charge,
        and power adjustable down to 1/512.
      </>,
      <>
        <strong>Best speedlight: Godox V1Pro.</strong> 76Ws round head with a lithium battery rated for about 500
        full-power flashes and a 1.3 second recycle.
      </>,
      <>
        <strong>Best budget: Godox TT600.</strong> Manual-only AA speedlight with a built-in 2.4 GHz receiver.
      </>,
      <>
        <strong>Premium: Profoto A10.</strong> 1.0 second recycle and Profoto Air control, at a much higher price.
      </>,
      <>
        <strong>One light is enough to start.</strong> Bounce it off the ceiling behind the camera and blend with an
        ambient frame.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The best flash for real estate photography is a powerful, battery-powered unit you can fire off the camera by
        radio, and for most photographers that means a 200Ws pocket strobe like the Godox AD200Pro II or a lithium
        speedlight like the Godox V1Pro. You don&apos;t need a bag of lights: one flash bounced off a ceiling, blended with
        an ambient exposure, fixes most of the color casts and flat shadows that make listing interiors look dull.
      </p>
      <p>
        Below, four flashes are compared on the specs their makers publish, followed by three one-light setups and the
        settings to start from. If you haven&apos;t shot flash-and-ambient blends before, read the{" "}
        <BlogLink slug="flambient-photography">flambient photography</BlogLink> guide alongside this one; it covers the
        blending side in detail.
      </p>
    </>
  ),
  sections: [
    {
      id: "why-flash",
      title: "Why use flash for real estate photos instead of HDR alone?",
      tocLabel: "Why flash",
      body: () => (
        <>
          <p>
            Bracketed <BlogLink slug="hdr-real-estate-photography">HDR real estate photography</BlogLink> handles the
            bright windows, but it keeps whatever color the room&apos;s light has: yellow bulbs, green bounce from a lawn,
            blue daylight. Flash adds a clean, neutral light that you then blend with the ambient frame. That is the idea
            behind <SiteLink href="/glossary#flambient">flambient</SiteLink>, and it is why most <BlogLink slug="luxury-real-estate-photography">high-end listing shooters</BlogLink>
            carry at least one flash.
          </p>
          <p>
            The trade-off is time. Each room needs extra frames and a few minutes of blending. Many photographers shoot
            bracketed HDR for most rooms and reach for flash in kitchens, rooms with mixed light and anything with strong
            color casts.
          </p>
        </>
      ),
    },
    {
      id: "what-matters",
      title: "What specs matter in a real estate flash?",
      tocLabel: "Specs that matter",
      body: () => (
        <>
          <ul>
            <li>
              <strong>Power.</strong> Bouncing off a high ceiling loses a lot of light. More watt-seconds (Ws) let you keep
              a low ISO and a mid aperture.
            </li>
            <li>
              <strong>Battery and recycle time.</strong> You may fire hundreds of pops on one listing. Lithium packs last
              longer and recycle faster than AA cells.
            </li>
            <li>
              <strong>Built-in radio.</strong> A receiver inside the flash means one transmitter on the camera fires it
              from across the room.
            </li>
            <li>
              <strong>Manual power control in fine steps.</strong> You will mostly shoot manual, so small steps matter more
              than TTL.
            </li>
            <li>
              <strong>One system.</strong> Pick one brand&apos;s radio protocol so every flash and trigger you buy later
              works together.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "best-flashes",
      title: "Which flash is best for real estate photography?",
      tocLabel: "Best flashes compared",
      body: () => (
        <>
          <p>
            Specs come from each maker&apos;s product page except the TT600, whose Godox page lists no spec table, so its
            figures come from B&amp;H&apos;s spec sheet. Prices change often; check your dealer.
          </p>
          <ComparisonTable
            caption="Flashes for real estate photography compared on published specs"
            columns={["Flash", "Type", "Power", "Battery and full-power flashes", "Recycle time", "Radio"]}
            rows={[
              [
                <Ext key="ad200" href={GODOX_AD200PRO2}>
                  Godox AD200Pro II
                </Ext>,
                "Pocket strobe with swappable heads",
                "200Ws; 1/512 to 1/1 in 0.1 steps",
                "14.4V / 2980mAh lithium; about 500",
                "About 0.01 to 1.8 s",
                "Godox 2.4 GHz built in",
              ],
              [
                <Ext key="v1" href={GODOX_V1PRO}>
                  Godox V1Pro
                </Ext>,
                "Round-head speedlight",
                "76Ws; 28 to 105 mm zoom",
                "7.2V / 2980mAh lithium; about 500",
                "About 1.3 s",
                "Godox 2.4 GHz built in",
              ],
              [
                <Ext key="tt600" href={BH_TT600_SPECS}>
                  Godox TT600
                </Ext>,
                "Manual speedlight (no TTL)",
                "Guide number 60 m (197 ft) at ISO 100, 200 mm",
                "4 AA batteries",
                "About 0.1 to 2.6 s",
                "Godox 2.4 GHz built in",
              ],
              [
                <Ext key="a10" href={PROFOTO_A10}>
                  Profoto A10
                </Ext>,
                "Round-head speedlight",
                "See Profoto's spec page",
                "Li-ion; Profoto says it lasts up to 4 times longer than AA",
                "1.0 s",
                "Profoto Air, up to 6 groups",
              ],
            ]}
            note={
              <>
                Sources: Godox product pages for the AD200Pro II and V1Pro, B&amp;H&apos;s TT600 spec sheet (see also the{" "}
                <Ext href={GODOX_TT600}>Godox TT600 page</Ext>), and Profoto&apos;s A10 page, checked December 16, 2026.
              </>
            }
          />
          <h3>Godox AD200Pro II: the best all-rounder</h3>
          <p>
            Godox rates the AD200Pro II at 200Ws with about 500 full-power flashes from its 14.4V lithium battery, and power
            that steps from 1/512 to full in 0.1 increments. In practice that means enough output to bounce off a vaulted
            ceiling and enough battery for a long listing, in a body small enough to put on a light stand in a corner. The
            heads swap between a speedlight-style head (guide number 52 m at ISO 100, 35 mm) and a bare bulb (guide number
            60 m with Godox&apos;s reflector, 28 mm), according to Godox.
          </p>
          <h3>Godox V1Pro: the best speedlight</h3>
          <p>
            The V1Pro is a 76Ws round-head flash that fits on the camera&apos;s hot shoe or a stand. Godox lists a 7.2V
            lithium battery, about 500 full-power flashes, roughly 1.3 seconds to recycle, and up to 100 consecutive
            full-power flashes before heat becomes a problem. It is less powerful than the AD200Pro II, so it works best in
            rooms with normal ceiling heights, but it can also serve as an on-camera fill or a second light later.
          </p>
          <h3>Godox TT600: the budget way in</h3>
          <p>
            The TT600 is manual only and runs on four AA batteries, per B&amp;H&apos;s spec sheet, with a built-in Godox 2.4
            GHz receiver. It is a sensible first flash or a cheap second light. Carry rechargeable AAs and expect slower
            recycling than the lithium models once the cells run down.
          </p>
          <h3>Profoto A10: premium build and control</h3>
          <p>
            Profoto lists a 1.0 second recycle for the A10, a lithium battery it says lasts up to four times longer than AA
            batteries, and control of up to six Profoto groups over its Air system. It costs much more than the Godox
            options. It makes sense if you already shoot Profoto lights; otherwise the Godox system does the same listing
            jobs for less.
          </p>
        </>
      ),
    },
    {
      id: "one-light-setups",
      title: "What are the best one-light setups for real estate interiors?",
      tocLabel: "One-light setups",
      body: () => (
        <>
          <p>
            All three setups start with the camera on a tripod and an ambient bracket shot first. The flash frame is then
            added on top. If you still need a tripod, see the{" "}
            <BlogLink slug="best-tripod-real-estate-photography">best tripod for real estate photography</BlogLink>.
          </p>
          <ComparisonTable
            caption="One-light setups for real estate photography"
            columns={["Setup", "Where the flash goes", "Best for", "Watch for"]}
            rows={[
              [
                "On-camera bounce",
                "In the hot shoe, head turned up and slightly back toward the ceiling behind you",
                "Fast shoots, normal ceilings, white or light ceilings",
                "Colored ceilings tint the light; dark wood absorbs it",
              ],
              [
                "Light stand behind the camera",
                "On a stand behind and above the camera, aimed at the ceiling or back wall",
                "Most rooms; the most even, natural-looking fill",
                "Keep the stand out of mirrors and glass",
              ],
              [
                "Hand-held multiple pops",
                "You walk the flash to two or three spots, one frame each, then blend",
                "Large or L-shaped rooms one flash can't fill",
                "More frames and longer blending",
              ],
            ]}
          />
          <h3>How to shoot one-light flambient, step by step</h3>
          <Steps
            items={[
              {
                title: "Shoot the ambient bracket",
                body: <>Tripod locked, lights on, a normal bracket for the windows and room.</>,
              },
              {
                title: "Set the flash exposure",
                body: (
                  <>
                    <BlogLink slug="real-estate-photography-camera-settings">Common starting points</BlogLink> are ISO 100 to 400, around f/7.1 to f/8, and a shutter speed at or below your
                    camera&apos;s flash sync speed, then adjust flash power until the room looks evenly lit.
                  </>
                ),
              },
              {
                title: "Bounce, don't point",
                body: (
                  <>
                    Aim the flash at the ceiling or the wall behind the camera so the light spreads. Direct flash at the room
                    creates hard shadows and hot spots.
                  </>
                ),
              },
              {
                title: "Add a window frame if needed",
                body: (
                  <>
                    For a clean view, shoot one frame exposed for the window. The{" "}
                    <BlogLink slug="window-pull-photoshop">window pull in Photoshop</BlogLink> guide covers blending it in.
                  </>
                ),
              },
              {
                title: "Blend in post",
                body: (
                  <>
                    Layer the flash frame over the ambient, set it to luminosity or reduce opacity, and mask as needed. The{" "}
                    <BlogLink slug="flambient-photography">flambient workflow</BlogLink> walks through each layer.
                  </>
                ),
              },
            ]}
          />
          <Callout tone="tip" title="Turn off the room lights for the flash frame, or not">
            <p>
              Leaving lamps on keeps their warm glow in the ambient frame, which buyers like. Turning them off for the flash
              frame gives cleaner color to blend. Try both in the first room and keep whichever blends faster for you.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "triggers-accessories",
      title: "What triggers and accessories do you need?",
      tocLabel: "Triggers and accessories",
      body: () => (
        <>
          <ul>
            <li>
              <strong>A radio transmitter for your camera brand.</strong> All three Godox flashes above have a built-in
              Godox 2.4 GHz receiver, so one Godox transmitter on the camera fires them. Profoto uses its own Air remotes.
            </li>
            <li>
              <strong>A light stand with an umbrella or cold-shoe adapter</strong> for the stand setup.
            </li>
            <li>
              <strong>Spare batteries.</strong> One spare lithium pack, or a full set of rechargeable AAs per flash.
            </li>
            <li>
              <strong>A bounce card or diffuser</strong> for ceilings that are too dark or too high to bounce off.
            </li>
          </ul>
          <p>
            The full list of bags, stands and spares is in the{" "}
            <BlogLink slug="real-estate-photography-equipment-list">real estate photography equipment list</BlogLink>.
            Twilight exteriors use the same flash for porch and landscape fill; the{" "}
            <BlogLink slug="twilight-real-estate-photography">twilight real estate photography</BlogLink> guide covers timing.
          </p>
          <p>
            Flash photos take longer to edit, which makes clean, fast delivery more important once they are done.
          </p>
          <ProductCallout title="Deliver flash-lit galleries in full and MLS sizes, paid first">
            <p>
              ShootPortal&apos;s <SiteLink href="/photo-video-delivery-software">photo and video delivery</SiteLink> gives
              agents a branded portal with full-size and <BlogLink slug="mls-photo-size-requirements">MLS-size downloads</BlogLink> (fit within 2048 pixels), and can keep downloads
              locked until the project is marked Delivered, which happens automatically when the full invoice is paid
              online if you turn that on.
            </p>
          </ProductCallout>
          <KeyTakeaways
            items={[
              <>A 200Ws pocket strobe or lithium speedlight covers most listing interiors.</>,
              <>Pick one radio system and stay with it.</>,
              <>Bounce the flash off the ceiling or back wall; don&apos;t point it at the room.</>,
              <>One light plus an ambient bracket is enough to start flambient.</>,
              <>Use flash where color casts are worst, HDR elsewhere, if time is tight.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do I need flash for real estate photography?",
      answerText:
        "No. Bracketed HDR alone produces listing-ready photos in many homes. Flash helps most with color casts, mixed lighting and dark rooms, and it is the basis of the flambient style many high-end agents expect.",
      answer: (
        <p>
          No. Bracketed HDR alone produces listing-ready photos in many homes. Flash helps most with color casts, mixed
          lighting and dark rooms, and it is the basis of the flambient style many high-end agents expect.
        </p>
      ),
    },
    {
      question: "Is a speedlight powerful enough for real estate photography?",
      answerText:
        "For rooms with normal ceilings, yes, especially a lithium speedlight like the Godox V1Pro at 76Ws. For vaulted ceilings, large open plans or dark surfaces, a 200Ws strobe like the Godox AD200Pro II gives more headroom.",
      answer: (
        <p>
          For rooms with normal ceilings, yes, especially a lithium speedlight like the Godox V1Pro at 76Ws. For vaulted
          ceilings, large open plans or dark surfaces, a 200Ws strobe like the Godox AD200Pro II gives more headroom.
        </p>
      ),
    },
    {
      question: "Should I use TTL or manual flash for real estate?",
      answerText:
        "Manual. The camera and flash stay in one place for each room, so a fixed manual power gives consistent frames to blend. TTL can change output from frame to frame, which makes blending harder.",
      answer: (
        <p>
          Manual. The camera and flash stay in one place for each room, so a fixed manual power gives consistent frames to
          blend. TTL can change output from frame to frame, which makes blending harder.
        </p>
      ),
    },
    {
      question: "How many flashes do I need for real estate photography?",
      answerText:
        "One to start. A single bounced flash plus an ambient bracket handles most rooms, and you can walk it to a second position for large spaces. Add a second flash later to light big rooms in one frame.",
      answer: (
        <p>
          One to start. A single bounced flash plus an ambient bracket handles most rooms, and you can walk it to a second
          position for large spaces. Add a second flash later to light big rooms in one frame.
        </p>
      ),
    },
    {
      question: "Can I mix flash brands?",
      answerText:
        "Only if they share a radio system or you add receivers. It is simpler to stay in one system, such as Godox 2.4 GHz or Profoto Air, so one transmitter controls every light.",
      answer: (
        <p>
          Only if they share a radio system or you add receivers. It is simpler to stay in one system, such as Godox 2.4
          GHz or Profoto Air, so one transmitter controls every light.
        </p>
      ),
    },
  ],
  related: ["flambient-photography", "best-camera-for-real-estate-photography", "hdr-real-estate-photography"],
  cta: {
    title: "Light it well, then deliver it like a pro.",
    body: "Send each flash-lit gallery in a branded client portal with full-size and MLS-size downloads, take card payments straight to your Stripe account, and unlock downloads when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

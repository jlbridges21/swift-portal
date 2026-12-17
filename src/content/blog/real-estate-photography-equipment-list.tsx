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

const NIKON_Z1430 = "https://www.nikonusa.com/p/nikkor-z-14-30mm-f4-s/20070/overview";
const FAA_REGISTER = "https://www.faa.gov/uas/getting_started/register_drone";
const FAA_BECOME_PILOT = "https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot";
const DJI_MINI4_SPECS = "https://www.dji.com/mini-4-pro/specs";
const CANON_TSE17 = "https://asia.canon/en/consumer/ts-e17mm-f-4l/main/specification";

export const article: BlogArticle = {
  slug: "real-estate-photography-equipment-list",
  title: "Real estate photography equipment: the complete starter kit list",
  seoTitle: "Real Estate Photography Equipment: Starter Kit List",
  description:
    "Real estate photography equipment starts with a camera, an ultra-wide lens, a tripod and one flash. See the full kit, what to buy later and what to skip.",
  excerpt:
    "A complete real estate photography gear list in three stages: the day-one kit (camera, ultra-wide lens, tripod, flash), what to add after your first paid jobs (drone, second flash, video), what to skip, and the bag checklist to pack before every shoot.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-23",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "real estate photography equipment",
  secondaryKeywords: [
    "real estate photography gear",
    "real estate photography gear list",
    "real estate photography starter kit",
    "equipment needed for real estate photography",
    "what equipment do i need for real estate photography",
    "real estate photography kit",
    "real estate photography essentials",
  ],
  readingMinutes: 8,
  cover: {
    variant: "checklist",
    tint: "teal",
    label: "Gear Checklist",
    alt: "Illustration of a checklist with ticked items on a teal background",
  },
  quickAnswer: {
    heading: "What equipment do you need for real estate photography?",
    points: [
      <>
        <strong>Day one:</strong> a camera that shoots RAW and auto exposure bracketing, an ultra-wide lens (about 14 to
        16mm on full frame, 10mm on APS-C), a sturdy tripod and one flash with a trigger.
      </>,
      <>
        <strong>Small but essential:</strong> spare batteries, two memory cards, a bubble level or the camera&apos;s
        electronic level, and a remote or phone app to fire the shutter.
      </>,
      <>
        <strong>Add after your first paid jobs:</strong> a drone (only with a Part 107 certificate for paid work), a second
        flash, and a gimbal if agents ask for video.
      </>,
      <>
        <strong>Skip at the start:</strong> tilt-shift lenses, studio strobes and 360 cameras. Correct verticals in editing
        and add the rest when clients pay for it.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The real estate photography equipment you need to start is short: a camera that shoots RAW and brackets exposures,
        an ultra-wide lens, a tripod and one flash. Everything else, from a drone to a gimbal, is an add-on you buy when
        agents start paying for it.
      </p>
      <p>
        Most gear lists are written to sell gear. This one is ordered by what earns money first. It covers the day-one kit,
        what to add after your first jobs, what to leave in the store, and a bag checklist you can copy. If you&apos;re
        still deciding whether to start at all, read{" "}
        <BlogLink slug="how-to-start-real-estate-photography-business">how to start a real estate photography business</BlogLink>{" "}
        first, then come back for the kit.
      </p>
    </>
  ),
  sections: [
    {
      id: "full-list",
      title: "The complete real estate photography equipment list at a glance",
      tocLabel: "The full list",
      body: () => (
        <>
          <p>
            Here is the whole kit in one table, grouped by when you actually need each item. Prices change too often to print
            here, so check the manufacturer or your camera store for current prices.
          </p>
          <ComparisonTable
            caption="Real estate photography equipment by stage"
            columns={["Item", "Stage", "Why you need it", "Starter choice"]}
            rows={[
              ["Camera body", "Day one", "RAW files and auto exposure bracketing for HDR", "Full frame or APS-C, used is fine"],
              ["Ultra-wide lens", "Day one", "Fits a room into the frame without fisheye bending", "14-30mm / 16-35mm (FF) or 10-18mm (APS-C)"],
              ["Tripod", "Day one", "Identical brackets and level, repeatable heights", "Sturdy legs plus a head you can level quickly"],
              ["Flash and trigger", "Day one", "Fills shadows and fixes color casts (flambient)", "One speedlight with a radio trigger"],
              ["Batteries and cards", "Day one", "A dead battery ends a shoot", "Two spares of each"],
              ["Remote or app", "Day one", "No camera shake on long exposures", "Wired remote or the maker's app"],
              ["Editing software", "Day one", "HDR merges, vertical correction, color", "Lightroom or an HDR merge editor"],
              ["Drone", "After first jobs", "Aerials and lot context sell as an add-on", "Small camera drone, Part 107 required for paid work"],
              ["Second flash", "After first jobs", "Bounce light in big rooms", "Same model as the first"],
              ["Gimbal and mic", "When agents ask", "Smooth walkthrough video", "Phone or camera gimbal"],
              ["Tilt-shift lens", "Much later", "Perfect verticals in camera", "Only if architecture work justifies it"],
            ]}
          />
        </>
      ),
    },
    {
      id: "camera",
      title: "Which camera do you need for real estate photography?",
      tocLabel: "Camera",
      body: () => (
        <>
          <p>
            Almost any interchangeable-lens camera made in the last decade can shoot listing photos. What matters is a short
            list of features, not the newest model:
          </p>
          <ul>
            <li>
              <strong>RAW capture</strong>, so you can recover window highlights and shadow detail. See the glossary entry for{" "}
              <SiteLink href="/glossary#raw-file">RAW files</SiteLink>.
            </li>
            <li>
              <strong>Auto exposure bracketing</strong> (AEB) of at least 3 frames, ideally 5, for{" "}
              <BlogLink slug="hdr-real-estate-photography">HDR real estate photography</BlogLink>.
            </li>
            <li>
              <strong>A hot shoe</strong> for a flash trigger, and a <strong>remote release</strong> port or app control.
            </li>
            <li>
              <strong>An electronic level</strong> in the viewfinder or on the screen, which saves minutes per room.
            </li>
          </ul>
          <p>
            Full frame gives you more ultra-wide lens choices and cleaner shadows, but APS-C works fine for listing photos
            viewed on phones and MLS sites. A used body plus a good lens beats a new body plus a cheap lens. The full
            breakdown is in our guide to the{" "}
            <BlogLink slug="best-camera-for-real-estate-photography">best camera for real estate photography</BlogLink>, and
            if you&apos;re testing the waters with what you own, read{" "}
            <BlogLink slug="real-estate-photography-iphone">real estate photography with an iPhone</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "lens",
      title: "What lens should a real estate photographer buy first?",
      tocLabel: "Lens",
      body: () => (
        <>
          <p>
            Your lens matters more than your body. A rectilinear ultra-wide zoom is the workhorse: it keeps straight walls
            straight (unlike a fisheye) and lets you show a whole room from a corner. On full frame, that means a zoom
            starting at 14 to 16mm; on APS-C, one starting around 10mm.
          </p>
          <p>
            As an example of the class, Nikon lists its NIKKOR Z 14-30mm f/4 S at a 114° maximum angle of view on full frame,
            with an 82mm screw-in filter thread and a weight of 485 g (
            <Ext href={NIKON_Z1430}>Nikon spec page</Ext>). The filter thread matters more than it sounds: it means you can
            add a polarizer for pools and windows without a bulky holder. Canon, Sony and third-party makers sell
            equivalents; compare them in our{" "}
            <BlogLink slug="best-lens-for-real-estate-photography">best lens for real estate photography</BlogLink> guide.
          </p>
          <p>
            Don&apos;t shoot every room at the widest setting. Most interiors look natural between about 16 and 24mm on full
            frame; the widest end stretches furniture and makes rooms feel fake. The glossary entry on the{" "}
            <SiteLink href="/glossary#ultra-wide-lens">ultra-wide lens</SiteLink> covers the trade-off.
          </p>
          <Callout tone="note" title="What about tilt-shift lenses?">
            <p>
              A tilt-shift lens corrects verticals in camera. Canon&apos;s TS-E 17mm f/4L, for example, offers up to 12mm of
              shift and weighs about 820 g (<Ext href={CANON_TSE17}>Canon specifications</Ext>). It&apos;s a fine
              architectural tool but a poor first purchase: it&apos;s manual focus, heavy, and editing software fixes
              verticals well enough for listing work.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "tripod-flash",
      title: "Do you need a tripod and flash for real estate photos?",
      tocLabel: "Tripod and flash",
      body: () => (
        <>
          <p>
            Yes to both. A tripod keeps every bracket perfectly aligned, lets you shoot at slow shutter speeds at low ISO, and
            makes your camera height consistent from room to room (chest height is a common starting point). Look for legs
            that don&apos;t flex when extended and a head you can level quickly. Our{" "}
            <BlogLink slug="best-tripod-real-estate-photography">best tripod for real estate photography</BlogLink> guide
            compares the types.
          </p>
          <p>
            One on-camera or off-camera flash with a radio trigger lets you fix mixed color temperatures and lift dark
            corners. That&apos;s the basis of the{" "}
            <BlogLink slug="flambient-photography">flambient method</BlogLink>, which many working photographers prefer over
            pure HDR. A second flash helps in big open-plan rooms, but one is enough to learn on. See the{" "}
            <BlogLink slug="best-flash-real-estate-photography">best flash for real estate photography</BlogLink> for
            specific models.
          </p>
        </>
      ),
    },
    {
      id: "drone",
      title: "When should you add a drone to your real estate photography kit?",
      tocLabel: "Drone",
      body: () => (
        <>
          <p>
            Add a drone once you have steady ground work and agents asking for aerials, not before. It&apos;s the most
            regulated item on this list:
          </p>
          <ul>
            <li>
              <strong>Certificate:</strong> paid drone work falls under Part 107, so you need a Remote Pilot Certificate. The
              FAA requires you to be at least 16 and pass the initial knowledge test (
              <Ext href={FAA_BECOME_PILOT}>FAA: become a drone pilot</Ext>). Our guide on{" "}
              <BlogLink slug="how-to-get-part-107-license">how to get a Part 107 license</BlogLink> walks through it. I
              passed with a 92 (70 is needed) after one to two weeks of study.
            </li>
            <li>
              <strong>Registration:</strong> <BlogLink slug="how-to-register-drone-faa">Part 107 registration</BlogLink> costs $5 per drone and is valid for three years (
              <Ext href={FAA_REGISTER}>FAA drone registration</Ext>). The under-250-gram exception applies only to
              recreational flying, so a light drone flown for a client still needs registering.
            </li>
            <li>
              <strong>Size:</strong> small drones are easier to carry and less intimidating on a residential street. DJI
              lists the Mini 4 Pro&apos;s takeoff weight as under 249 g with a 1/1.3-inch, 48 MP sensor (
              <Ext href={DJI_MINI4_SPECS}>DJI specs</Ext>). Compare options in the{" "}
              <BlogLink slug="best-drone-for-real-estate-photography">best drone for real estate photography</BlogLink>{" "}
              guide.
            </li>
          </ul>
          <Callout tone="note" title="Rules change">
            <p>
              Registration fees and Part 107 requirements are from FAA.gov as of December 16, 2026. Check the FAA pages
              linked above before you fly for pay. Not legal advice.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "software",
      title: "What software do real estate photographers need?",
      tocLabel: "Software",
      body: () => (
        <>
          <p>
            You need two kinds of software: one to edit and one to run the business.
          </p>
          <p>
            <strong>Editing:</strong> Lightroom is the common choice for color, lens corrections and vertical correction;
            Photoshop handles <BlogLink slug="window-pull-photoshop">window pulls</BlogLink> and object removal. ShootPortal also includes an in-browser{" "}
            <SiteLink href="/real-estate-photo-editor">real estate photo editor</SiteLink> that merges 2 to 9 bracketed
            frames into an HDR image and batch-copies adjustments across a shoot. It edits the camera&apos;s embedded JPEG
            when you upload RAW files, so it&apos;s not a full RAW developer.
          </p>
          <p>
            <strong>Business:</strong> quotes, booking, delivery and payment. Most new photographers glue this together from
            a calendar, email, <BlogLink slug="google-drive-alternative-for-photographers">Google Drive</BlogLink> and an invoicing app. That works for five jobs and gets messy at twenty.
          </p>
          <ProductCallout title="Run the business side from day one: quotes, booking, delivery and payment in one place">
            <p>
              Agents request a shoot on your site and see an instant estimate built from your own prices, with a travel fee
              from real drive time. You deliver in a branded gallery and can keep full-size downloads locked until the
              project is paid and delivered.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "skip",
      title: "What real estate photography gear can you skip at first?",
      tocLabel: "What to skip",
      body: () => (
        <>
          <KeyTakeaways
            title="Leave these in the store for now"
            items={[
              <>
                <strong>Tilt-shift lenses:</strong> fix verticals in editing until architecture clients pay for more.
              </>,
              <>
                <strong>Studio strobes and light stands:</strong> speedlights are lighter and fast enough for listings.
              </>,
              <>
                <strong>360 cameras:</strong> buy one when an agent orders tours. Our{" "}
                <BlogLink slug="best-360-camera-real-estate">360 camera guide</BlogLink> covers the options.
              </>,
              <>
                <strong>A second camera body:</strong> useful as a backup later; a rental covers emergencies.
              </>,
              <>
                <strong>Expensive bags:</strong> any padded backpack that fits your kit will do.
              </>,
            ]}
          />
        </>
      ),
    },
    {
      id: "bag-checklist",
      title: "Real estate photography bag checklist before every shoot",
      tocLabel: "Bag checklist",
      body: () => (
        <>
          <p>Copy this list into your phone and run it the night before each shoot:</p>
          <Steps
            items={[
              { title: "Power", body: <>Camera batteries charged (two spares), flash batteries, drone batteries and controller charged.</> },
              { title: "Storage", body: <>Two formatted memory cards in the camera bag, one in the drone.</> },
              { title: "Optics", body: <>Ultra-wide lens, lens cloth, polarizer if there&apos;s a pool or lots of glass.</> },
              { title: "Support", body: <>Tripod with the plate attached, remote or app paired, level checked.</> },
              { title: "Light", body: <>Flash, trigger, spare AAs if your flash uses them.</> },
              {
                title: "Job details",
                body: (
                  <>
                    Address, access instructions, the agent&apos;s shot list and add-ons ordered. Our{" "}
                    <SiteLink href="/resources/real-estate-photography-shot-list">real estate photography shot list</SiteLink>{" "}
                    covers what to capture room by room.
                  </>
                ),
              },
              { title: "Drone extras", body: <>Remote Pilot Certificate on hand, <BlogLink slug="drone-airspace-classes">airspace checked</BlogLink>, registration number on the drone.</> },
            ]}
          />
          <p>
            Once the kit is sorted, <BlogLink slug="real-estate-photography-pricing-guide">price your services</BlogLink> before your first booking. The free{" "}
            <SiteLink href="/tools/real-estate-photography-pricing-calculator">real estate photography pricing calculator</SiteLink>{" "}
            helps you set a rate that covers this gear and your time.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Can I start real estate photography with an APS-C camera?",
      answerText:
        "Yes. APS-C cameras produce excellent listing photos as long as you pair them with an ultra-wide lens starting around 10mm and shoot RAW brackets. Full frame mainly adds wider lens choices and cleaner shadows.",
      answer: (
        <p>
          Yes. APS-C cameras produce excellent listing photos as long as you pair them with an ultra-wide lens starting around
          10mm and shoot RAW brackets. Full frame mainly adds wider lens choices and cleaner shadows.
        </p>
      ),
    },
    {
      question: "Do I need a drone to start real estate photography?",
      answerText:
        "No. Start with ground photos and add a drone when agents ask for aerials. Paid drone work needs a Part 107 Remote Pilot Certificate and a registered drone ($5 per drone for three years, according to the FAA).",
      answer: (
        <p>
          No. Start with ground photos and add a drone when agents ask for aerials. Paid drone work needs a Part 107 Remote
          Pilot Certificate and a registered drone ($5 per drone for three years, according to the{" "}
          <Ext href={FAA_REGISTER}>FAA</Ext>).
        </p>
      ),
    },
    {
      question: "Is a flash necessary for real estate photography?",
      answerText:
        "Not strictly, since HDR bracketing alone can produce clean listing photos, but one flash makes color casts and dark corners much easier to fix and is the basis of the flambient method.",
      answer: (
        <p>
          Not strictly, since HDR bracketing alone can produce clean listing photos, but one flash makes color casts and dark
          corners much easier to fix and is the basis of the{" "}
          <BlogLink slug="flambient-photography">flambient method</BlogLink>.
        </p>
      ),
    },
    {
      question: "What focal length is best for real estate interiors?",
      answerText:
        "Most rooms look natural between about 16 and 24mm on full frame (about 10 to 16mm on APS-C). Going wider fits more in but stretches furniture and makes rooms look bigger than they are.",
      answer: (
        <p>
          Most rooms look natural between about 16 and 24mm on full frame (about 10 to 16mm on APS-C). Going wider fits more
          in but stretches furniture and makes rooms look bigger than they are.
        </p>
      ),
    },
    {
      question: "Does a drone under 250 grams need to be registered for real estate work?",
      answerText:
        "Yes. The FAA's under-250-gram exception applies only to recreational flying. Any drone flown under Part 107, including for a real estate client, must be registered.",
      answer: (
        <p>
          Yes. The FAA&apos;s under-250-gram exception applies only to recreational flying. Any drone flown under Part 107,
          including for a real estate client, must be registered (<Ext href={FAA_REGISTER}>FAA</Ext>).
        </p>
      ),
    },
  ],
  related: ["best-lens-for-real-estate-photography", "how-to-start-real-estate-photography-business", "best-camera-for-real-estate-photography"],
  cta: {
    title: "Your kit is ready. Is your booking process?",
    body: "Let agents request shoots with an instant estimate, schedule them around real drive time, and deliver in a branded gallery that unlocks downloads once the job is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

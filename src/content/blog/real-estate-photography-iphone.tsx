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

const IPHONE_17_SPECS = "https://www.apple.com/iphone-17/specs/";
const IPHONE_18_PRO_SPECS = "https://www.apple.com/iphone-18-pro/specs/";
const APPLE_PRORAW = "https://support.apple.com/en-us/119916";
const APPLE_HEIF = "https://support.apple.com/en-us/116944";
const APPLE_ADVANCED = "https://support.apple.com/guide/iphone/change-advanced-camera-settings-iphb362b394e/ios";
const APPLE_CLEANUP = "https://support.apple.com/guide/iphone/clean-up-extend-and-reframe-photos-xy0grrlxue5w/ios";
const LR_MOBILE_HDR = "https://helpx.adobe.com/lightroom/mobile/add-and-capture-photos/capture-photos/capture-hdr-photos.html";
const LR_MOBILE_PRO = "https://helpx.adobe.com/lightroom/mobile/add-and-capture-photos/capture-photos/capture-photos-in-pro-mode.html";
const NAR_GEN_TRENDS =
  "https://cms.nar.realtor/sites/default/files/2025-03/2025-home-buyers-and-sellers-generational-trends-report-04-01-2025.pdf";

export const article: BlogArticle = {
  slug: "real-estate-photography-iphone",
  title: "Real estate photography iPhone guide: settings, apps and when a phone is enough",
  seoTitle: "Real Estate Photography on iPhone: Settings and Apps",
  description:
    "The iPhone 17's 13mm ultra wide covers a 120-degree view, wide enough for most rooms. Get the real estate photography iPhone settings, apps and limits.",
  excerpt:
    "A practical real estate photography iPhone guide: which iPhone cameras are wide enough for rooms, the settings to change before a shoot, ProRAW and HDR apps, how to export files the MLS accepts, and an honest look at when a phone is enough and when to buy a real camera.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-25",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "real estate photography iphone",
  secondaryKeywords: [
    "iphone real estate photography",
    "real estate photos with iphone",
    "best iphone settings for real estate photography",
    "iphone ultra wide real estate",
    "real estate photography app iphone",
    "can you take real estate photos with a phone",
    "iphone proraw real estate",
  ],
  readingMinutes: 8,
  cover: {
    variant: "media",
    tint: "emerald",
    label: "How-to",
    alt: "Illustration of a photo frame and media tiles representing phone photography on an emerald background",
  },
  quickAnswer: {
    heading: "Is an iPhone good enough for real estate photos?",
    points: [
      <>
        <strong>Often, yes:</strong> recent iPhones have a 13mm ultra wide with a 120-degree view, wide enough for most
        rooms.
      </>,
      <>
        <strong>Use a tripod,</strong> shoot at 0.5x, keep the phone level, and lock exposure on the room, not the
        windows.
      </>,
      <>
        <strong>Shoot JPEG or ProRAW,</strong> not HEIC, so the MLS and delivery tools accept the files without
        converting.
      </>,
      <>
        <strong>It falls short</strong> on bright windows, dark rooms, twilights and luxury listings, where a real camera
        with bracketing or flash wins.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        A <strong>real estate photography iPhone</strong> setup is good enough for rentals, small listings, social posts
        and agents just starting out, as long as you shoot on a tripod at 0.5x with the phone level. Recent iPhones have a
        13mm ultra wide camera with a 120-degree field of view, enough to show most rooms from a corner.
      </p>
      <p>
        Where a phone falls short is light: rooms with bright windows, dark interiors and <BlogLink slug="twilight-real-estate-photography">twilight exteriors</BlogLink>. This guide
        covers which iPhones work, the settings to change before you shoot, the apps that help, how to export files the
        MLS accepts, and the point where buying a real camera pays for itself.
      </p>
    </>
  ),
  sections: [
    {
      id: "which-iphone",
      title: "Which iPhone is best for real estate photography?",
      tocLabel: "Which iPhone",
      body: () => (
        <>
          <p>
            For rooms, the camera that matters is the ultra wide. Apple lists the same 13mm, 120-degree ultra wide on
            the base iPhone 17 and the iPhone 18 Pro. The Pro adds a telephoto and, per Apple, Apple ProRAW.
          </p>
          <ComparisonTable
            caption="iPhone cameras that matter for listing photos (Apple spec pages, checked December 16, 2026)"
            columns={["", "iPhone 17", "iPhone 18 Pro"]}
            rows={[
              ["Ultra wide", "48MP, 13mm, f/2.2, 120° field of view", "48MP, 13mm, f/2.2, 120° field of view"],
              ["Main", "48MP, 26mm, f/1.6", "48MP, 24mm, variable aperture f/1.48 to f/4.0"],
              ["Telephoto", "None", "48MP, 100mm (4x)"],
              ["Apple ProRAW", "Not listed", "Yes"],
              ["Smart HDR", "Smart HDR 5", "Smart HDR 5"],
            ]}
            note={
              <>
                Sources: <Ext href={IPHONE_17_SPECS}>iPhone 17 specs</Ext> and{" "}
                <Ext href={IPHONE_18_PRO_SPECS}>iPhone 18 Pro specs</Ext>. Apple says ProRAW works on iPhone 12 Pro and
                later Pro models (<Ext href={APPLE_PRORAW}>Apple Support</Ext>).
              </>
            }
          />
          <p>
            If you already own a recent iPhone with an ultra wide, start with it. The Pro&apos;s extras (ProRAW, a
            telephoto for exterior details) help, but they don&apos;t fix the main limit, which is dynamic range in a
            single frame.
          </p>
        </>
      ),
    },
    {
      id: "iphone-settings",
      title: "What iPhone settings should you use for real estate photos?",
      tocLabel: "Settings",
      body: () => (
        <>
          <p>Change these once, before your first listing:</p>
          <Steps
            items={[
              {
                title: "Set Formats to Most Compatible (or turn on ProRAW)",
                body: (
                  <p>
                    In Settings, Camera, Formats, choose Most Compatible so photos save as JPEG instead of HEIF (
                    <Ext href={APPLE_HEIF}>Apple Support</Ext>). On a Pro, turn on Apple ProRAW if you will edit on a
                    computer; Apple says a 12MP ProRAW file is about 25 MB and a 48MP one about 75 MB (
                    <Ext href={APPLE_PRORAW}>Apple Support</Ext>).
                  </p>
                ),
              },
              {
                title: "Turn on Grid and the level",
                body: <p>Use the grid and level overlay in Settings, Camera to keep walls vertical. Tilted phones make rooms look like they are falling over.</p>,
              },
              {
                title: "Leave Lens Correction on",
                body: (
                  <p>
                    Apple says Lens Correction adjusts ultra wide photos for more natural results and is on by default (
                    <Ext href={APPLE_ADVANCED}>Apple Support</Ext>). It keeps straight lines near the edges straighter.
                  </p>
                ),
              },
              {
                title: "Use 0.5x for rooms, 1x for details",
                body: <p>Shoot interiors on the ultra wide. Use 1x (or the telephoto) for exteriors from the street, kitchen details and amenities.</p>,
              },
              {
                title: "Lock exposure and focus",
                body: <p>Press and hold on a mid-tone wall to lock, then slide exposure down a touch if the windows are blowing out. Keep the same setting through a room.</p>,
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "how-to-shoot",
      title: "How do you shoot a room with an iPhone?",
      tocLabel: "How to shoot a room",
      body: () => (
        <>
          <ul>
            <li>
              <strong>Use a <BlogLink slug="best-tripod-real-estate-photography">tripod</BlogLink> and a phone mount.</strong> It keeps the phone level, lets you use the timer, and lets
              the phone take its multi-frame HDR shot without shake.
            </li>
            <li>
              <strong>Shoot from chest height,</strong> lower for kitchens and bathrooms so counters don&apos;t dominate.
            </li>
            <li>
              <strong>Shoot from a corner or doorway</strong> to show the most floor and two walls.
            </li>
            <li>
              <strong>Turn on every light and open the blinds evenly.</strong> Phones handle mixed light poorly, so match
              bulb colors where you can.
            </li>
            <li>
              <strong>Stay level instead of tilting down.</strong> Lower the tripod rather than tilting the phone, so
              vertical lines stay vertical.
            </li>
          </ul>
          <p>
            Our <BlogLink slug="how-to-photograph-real-estate">guide to photographing real estate</BlogLink> covers
            angles room by room, and the{" "}
            <SiteLink href="/resources/real-estate-photography-shot-list">real estate photography shot list</SiteLink>{" "}
            tells you which shots a listing needs.
          </p>
        </>
      ),
    },
    {
      id: "iphone-apps",
      title: "Which apps help with real estate photography on iPhone?",
      tocLabel: "Apps",
      body: () => (
        <>
          <p>
            <strong>The built-in Camera app</strong> is fine for most rooms. Smart HDR blends several frames on its own,
            and you get the 0.5x ultra wide.
          </p>
          <p>
            <strong>Lightroom mobile</strong> adds two useful capture modes. Its <BlogLink slug="hdr-real-estate-photography">HDR mode</BlogLink> merges several exposures into one
            32-bit DNG, with auto-alignment and deghosting (<Ext href={LR_MOBILE_HDR}>Adobe help</Ext>), which gives you
            more room to recover windows than a single frame. Its Pro mode lets you set shutter speed, ISO, focus and
            white balance by hand (<Ext href={LR_MOBILE_PRO}>Adobe help</Ext>). Lightroom also handles editing: copy
            settings from one room to the rest so the set looks consistent.
          </p>
          <p>
            <strong>Photos Clean Up</strong> removes small distractions on Apple Intelligence iPhones (iPhone 15 Pro and
            iPhone 16 or later, per <Ext href={APPLE_CLEANUP}>Apple Support</Ext>). For what you can and can&apos;t
            remove from a listing, read{" "}
            <BlogLink slug="remove-clutter-real-estate-photos">how to remove objects from real estate photos</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "export-for-mls",
      title: "How do you export iPhone photos for the MLS?",
      tocLabel: "Exporting for the MLS",
      body: () => (
        <>
          <p>
            Two things trip up phone shooters: file format and size. HEIC files are smaller, but many websites and
            browsers won&apos;t open them, and MLS photo limits vary. Shoot or export JPEG, then resize to your MLS&apos;s
            limits. Our <BlogLink slug="mls-photo-size-requirements">MLS photo size requirements</BlogLink> guide lists
            common limits, and the free <SiteLink href="/tools/mls-photo-resizer">MLS photo resizer</SiteLink> batch
            resizes JPEG, PNG and WebP files in your browser without uploading them anywhere (it can&apos;t open HEIC in
            most browsers, so export as JPEG first).
          </p>
          <Callout tone="tip" title="Already shot in HEIC?">
            <p>
              Apple says photos shared by AirDrop, Messages or email may be converted automatically to a more compatible
              format such as JPEG (<Ext href={APPLE_HEIF}>Apple Support</Ext>). Exporting from Lightroom as JPEG also
              works.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "when-iphone-is-enough",
      title: "When is an iPhone enough, and when do you need a real camera?",
      tocLabel: "When a phone is enough",
      body: () => (
        <>
          <p>
            Photos carry a listing online. In NAR&apos;s 2025 generational trends report, 83% of buyers who used the
            internet rated photos &quot;very useful,&quot; ahead of every other website feature (
            <Ext href={NAR_GEN_TRENDS}>NAR, Exhibit 3-6</Ext>). So match the tool to what the listing is worth.
          </p>
          <ComparisonTable
            caption="Where an iPhone works and where it struggles"
            columns={["Job", "iPhone enough?", "Why"]}
            rows={[
              ["Long-term rentals and small condos", "Usually", "Small rooms, even light"],
              ["Social posts and Reels", "Yes", "Vertical video and quick turnaround"],
              ["Bright rooms with big windows", "Struggles", "One frame can't hold the view and the room; use Lightroom HDR mode"],
              ["Dark interiors and wood", "Struggles", "Noise and color shifts in low light"],
              ["Twilight exteriors", "Rarely", "Needs long exposures and blending"],
              ["Luxury and paid professional work", "No", "Agents expect bracketed or flash-lit, consistent sets"],
            ]}
          />
          <p>
            If you are charging agents for photos, a used camera with an ultra-wide lens and bracketing is the step up
            that changes your results most. Our <BlogLink slug="best-camera-for-real-estate-photography">best camera for real estate photography</BlogLink>{" "}
            guide covers budget options, and{" "}
            <BlogLink slug="real-estate-photography-camera-settings">real estate photography camera settings</BlogLink>{" "}
            explains bracketing.
          </p>
          <ProductCallout title="Ready to charge for it? Look like a business from the first job">
            <p>
              When you move from favors to paid shoots, ShootPortal gives you a website where agents request a shoot and
              see an instant estimate, then delivers your photos in a branded portal with full-size and MLS-size
              downloads. One note for phone shooters: project uploads accept JPEG, PNG, WebP and RAW (including Apple
              ProRAW DNG), but not HEIC, so set your camera to Most Compatible. See{" "}
              <SiteLink href="/real-estate-photography-software">real estate photography software</SiteLink> and our
              guide on <BlogLink slug="how-to-start-real-estate-photography-business">starting a real estate photography business</BlogLink>.
            </p>
          </ProductCallout>
          <KeyTakeaways
            items={[
              <>Recent iPhones have a 13mm, 120-degree ultra wide: wide enough for most rooms.</>,
              <>Tripod, 0.5x, level phone, locked exposure.</>,
              <>Shoot JPEG (Most Compatible) or ProRAW, not HEIC.</>,
              <>Upgrade to a real camera when windows, twilights or paying agents demand it.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Can you take professional real estate photos with an iPhone?",
      answerText:
        "For small, well-lit homes, yes, if you use a tripod, the 0.5x ultra wide and a level phone. For rooms with bright windows, dark interiors or twilight shots, a camera with bracketing or flash produces more consistent professional results.",
      answer: (
        <p>
          For small, well-lit homes, yes, if you use a tripod, the 0.5x ultra wide and a level phone. For rooms with
          bright windows, dark interiors or twilight shots, a camera with bracketing or flash produces more consistent
          professional results.
        </p>
      ),
    },
    {
      question: "Should I use 0.5x for real estate photos?",
      answerText:
        "Yes for interiors. The ultra wide on recent iPhones is 13mm with a 120-degree field of view. Keep the phone level and avoid putting furniture right at the edges, where stretching shows most.",
      answer: (
        <p>
          Yes for interiors. The ultra wide on recent iPhones is 13mm with a 120-degree field of view (
          <Ext href={IPHONE_17_SPECS}>Apple</Ext>). Keep the phone level and avoid putting furniture right at the edges,
          where stretching shows most.
        </p>
      ),
    },
    {
      question: "Is ProRAW worth it for real estate photos?",
      answerText:
        "If you edit on a computer, yes: it gives more room to recover windows and fix white balance. Apple says ProRAW files are about 25 MB at 12MP and 75 MB at 48MP, so storage fills fast. If you deliver straight from the phone, JPEG is simpler.",
      answer: (
        <p>
          If you edit on a computer, yes: it gives more room to recover windows and fix white balance. Apple says ProRAW
          files are about 25 MB at 12MP and 75 MB at 48MP (<Ext href={APPLE_PRORAW}>Apple Support</Ext>), so storage fills
          fast. If you deliver straight from the phone, JPEG is simpler.
        </p>
      ),
    },
    {
      question: "Why won't the MLS accept my iPhone photos?",
      answerText:
        "Usually because they are HEIC files or too large. Set Settings, Camera, Formats to Most Compatible to shoot JPEG, export existing photos as JPEG, and resize them to your MLS's limits.",
      answer: (
        <p>
          Usually because they are HEIC files or too large. Set Settings, Camera, Formats to Most Compatible to shoot JPEG,
          export existing photos as JPEG, and resize them with the{" "}
          <SiteLink href="/tools/mls-photo-resizer">MLS photo resizer</SiteLink>.
        </p>
      ),
    },
    {
      question: "What's the best app for real estate photography on iPhone?",
      answerText:
        "The built-in Camera app is fine for most rooms. Lightroom mobile adds an HDR capture mode that merges exposures into a DNG and a Pro mode with manual controls, plus editing you can copy across a whole set.",
      answer: (
        <p>
          The built-in Camera app is fine for most rooms. Lightroom mobile adds an HDR capture mode that merges exposures
          into a DNG and a Pro mode with manual controls (<Ext href={LR_MOBILE_HDR}>Adobe</Ext>), plus editing you can copy
          across a whole set.
        </p>
      ),
    },
  ],
  related: ["best-camera-for-real-estate-photography", "mls-photo-size-requirements", "how-to-photograph-real-estate"],
  cta: {
    title: "Turn phone shoots into paid jobs.",
    body: "Agents request a shoot from your website with an instant estimate, and you deliver MLS-size and full-size photos in a branded portal that can unlock when they pay.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, Figure, SiteLink, Steps } from "@/components/blog/article-parts";
import { AppScreen } from "@/components/blog/app-screen";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";

// Official Adobe Lightroom Classic help pages (checked December 16, 2026).
const ADOBE_HDR_MERGE =
  "https://helpx.adobe.com/lightroom-classic/desktop/process-and-develop-photos/hdr-photo-merge.html";
const ADOBE_UPRIGHT =
  "https://helpx.adobe.com/lightroom-classic/desktop/process-and-develop-photos/guided-upright-perspective-correction.html";
const ADOBE_MASKING = "https://helpx.adobe.com/lightroom-classic/help/masking.html";
const ADOBE_COPY_PASTE = "https://helpx.adobe.com/lightroom-classic/help/copy-paste-settings.html";
const ADOBE_EXPORT = "https://helpx.adobe.com/lightroom-classic/help/export-files-disk-or-cd.html";

export const article: BlogArticle = {
  slug: "how-to-edit-real-estate-photos-lightroom",
  title: "How to Edit Real Estate Photos in Lightroom: A 10-Step Listing Workflow",
  seoTitle: "How to Edit Real Estate Photos in Lightroom: 10 Steps",
  description:
    "To edit real estate photos in Lightroom, merge brackets, fix lens and verticals, neutralize color, mask windows, sync and export. See all 10 steps.",
  excerpt:
    "A step-by-step Lightroom Classic workflow for listing photos: import, HDR merge, lens profile corrections, Upright vertical correction, white balance and color casts, masking skies and windows, syncing settings across the set, presets, and exporting full-size and MLS-size files.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "how to edit real estate photos in lightroom",
  secondaryKeywords: [
    "lightroom real estate editing",
    "real estate photo editing lightroom classic",
    "lightroom hdr merge real estate",
    "lightroom upright vertical correction",
    "lightroom presets for real estate",
    "lightroom export settings for mls",
    "edit interior photos lightroom",
  ],
  readingMinutes: 9,
  cover: {
    variant: "layers",
    tint: "teal",
    label: "Editing Guide",
    alt: "Illustration of stacked photo layers with adjustment sliders on a teal background",
  },
  quickAnswer: {
    heading: "How do you edit real estate photos in Lightroom?",
    points: [
      <>
        <strong>Merge brackets first</strong> with Photo Merge &gt; HDR, which saves a DNG you edit like any RAW file.
      </>,
      <>
        <strong>Fix geometry next:</strong> turn on profile corrections, then use Upright (Vertical or Guided) so walls
        are straight.
      </>,
      <>
        <strong>Neutralize color:</strong> set white balance from a white wall or ceiling, then remove casts with HSL
        and masks.
      </>,
      <>
        <strong>Edit one hero photo per room type and sync it</strong> across the set, then fine-tune each photo.
      </>,
      <>
        <strong>Export two sizes:</strong> full resolution for print and web, and a smaller long-edge size that meets
        your MLS&apos;s rules.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        To learn <strong>how to edit real estate photos in Lightroom</strong>, follow one order every time: merge the
        brackets, correct the lens and the verticals, set white balance and remove color casts, balance windows and
        skies with masks, then sync the edit across the set and export. Doing it in that order means the corrections
        you copy to other photos are already right.
      </p>
      <p>
        The steps below use Lightroom Classic and link to Adobe&apos;s own help pages for each tool. They assume you
        <BlogLink slug="real-estate-photography-camera-settings">shot bracketed RAW files</BlogLink> on a tripod; if not, start with{" "}
        <BlogLink slug="hdr-real-estate-photography">HDR real estate photography</BlogLink> for how to shoot the
        brackets.
      </p>
    </>
  ),
  sections: [
    {
      id: "workflow",
      title: "What is the Lightroom workflow for real estate photos?",
      tocLabel: "The 10-step workflow",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Import into one folder per listing",
                body: "Import the RAW files into a dated folder named for the address, add a keyword for the agent, and apply a lens profile preset on import if you use one.",
              },
              {
                title: "Merge each bracket into an HDR DNG",
                body: "Select a bracket and choose Photo > Photo Merge > HDR. Use auto align for handheld or drone brackets, and deghost only when something moved. The result is saved as a DNG next to the brackets.",
              },
              {
                title: "Turn on profile corrections",
                body: "In the Lens Corrections panel, enable Remove Chromatic Aberration and Enable Profile Corrections so the lens distortion is gone before you straighten.",
              },
              {
                title: "Straighten verticals with Upright",
                body: "In the Transform panel, try Vertical first. If it overcorrects, use Guided and draw two vertical lines on wall edges or door frames. Turn on Constrain Crop.",
              },
              {
                title: "Set white balance",
                body: "Use the White Balance Selector on a white ceiling or wall, then adjust Temp and Tint by eye. Interiors usually need warmer than daylight but not orange.",
              },
              {
                title: "Set tone",
                body: "Lift Shadows, pull Highlights, set Whites and Blacks so nothing important is clipped. Keep Contrast moderate so the room doesn't look flat or crunchy.",
              },
              {
                title: "Remove color casts",
                body: "Lower saturation of the cast color in HSL (often yellow, orange or green on walls and ceilings), or mask the ceiling and neutralize it locally.",
              },
              {
                title: "Mask windows and the sky",
                body: "Use Select Sky for exteriors and a brush or linear gradient on windows to pull back highlights. For a real view outside, do a window pull in Photoshop.",
              },
              {
                title: "Sync settings across the set",
                body: "Select the edited photo plus the rest of that room or lighting set and use Sync. Then go photo by photo to fix what differs.",
              },
              {
                title: "Export full-size and MLS-size files",
                body: "Export JPEG in sRGB at full resolution, then a second export resized to a long edge your MLS accepts.",
              },
            ]}
          />
          <p>
            The next sections explain the steps where most edits go wrong: merging, verticals, color and exporting.
          </p>
        </>
      ),
    },
    {
      id: "hdr-merge",
      title: "How do you merge HDR brackets in Lightroom?",
      tocLabel: "HDR merge",
      body: () => (
        <>
          <p>
            Select the bracketed frames and choose Photo Merge &gt; HDR (Ctrl+H or Cmd+H). In the preview, Auto Align
            fixes small shifts between frames, Auto Settings gives a starting tone, and Deghost Amount removes doubled
            edges from things that moved. Adobe&apos;s{" "}
            <Ext href={ADOBE_HDR_MERGE}>Lightroom Classic HDR photo merge help page</Ext> notes that a ±2 EV bracket
            ideally needs only three photos, and that the merged file is saved as a DNG.
          </p>
          <p>
            For a full listing, set your merge options once on the first bracket, then merge the rest with the same
            options. Adobe&apos;s shortcut list includes a headless HDR merge (Ctrl+Shift+H) for exactly this. Check each merged file
            for ghosting on ceiling fans and on trees seen through windows.
          </p>
        </>
      ),
    },
    {
      id: "verticals",
      title: "How do you fix vertical lines in Lightroom?",
      tocLabel: "Vertical correction",
      body: () => (
        <>
          <p>
            Straight walls are the single biggest tell of a professional real estate photo, and the{" "}
            <SiteLink href="/glossary#vertical-correction">vertical correction</SiteLink> glossary entry explains why.
            In Lightroom, turn on profile corrections first, then open the Transform panel. Adobe&apos;s{" "}
            <Ext href={ADOBE_UPRIGHT}>Upright perspective correction help page</Ext> recommends enabling profile
            corrections before using the Upright modes.
          </p>
          <ul>
            <li>
              <strong>Vertical:</strong> corrects converging verticals and levels the image. Try it first on most
              interiors.
            </li>
            <li>
              <strong>Guided:</strong> draw two or more lines along edges that should be vertical (door frames, wall
              corners). Use it when Vertical misreads a room with angled ceilings.
            </li>
            <li>
              <strong>Constrain Crop:</strong> crops out the blank edges that the correction leaves behind.
            </li>
          </ul>
          <p>
            When you sync, choose whether to copy the Upright mode (each photo is analyzed on its own) or the exact
            transform (every photo gets the same correction). The mode is usually right for a set of different rooms.
          </p>
        </>
      ),
    },
    {
      id: "color",
      title: "How do you fix color casts in real estate photos?",
      tocLabel: "Color casts",
      body: () => (
        <>
          <p>
            A <SiteLink href="/glossary#color-cast">color cast</SiteLink> is a tint from mixed light: warm bulbs,
            daylight through windows, and light bouncing off wood floors, colored walls or a green lawn. White balance
            fixes the overall tint, but a room often has more than one cast at once. Work from global to local:
          </p>
          <ComparisonTable
            caption="Common casts in listing photos and how to fix them in Lightroom"
            columns={["Cast", "Usual cause", "Fix"]}
            rows={[
              ["Yellow or orange ceiling", "Warm bulbs, light bounced off wood floors", "Lower yellow and orange saturation in HSL, or mask the ceiling and cool it"],
              ["Green tint on walls", "Light bounced off a lawn or trees", "Move Tint toward magenta, or lower green saturation in a mask"],
              ["Blue shadows near windows", "Daylight mixed with warm interior light", "Brush the area and warm it slightly"],
              ["Color fringing on window frames", "Lens chromatic aberration", "Remove Chromatic Aberration in Lens Corrections"],
            ]}
          />
          <p>
            Lightroom&apos;s <Ext href={ADOBE_MASKING}>Masking tools</Ext> include Select Sky, Select Subject, brushes,
            linear and radial gradients, and color and luminance range masks. A luminance range mask on a ceiling, or a
            brush over the windows with highlights pulled down, handles most interior problems. When a room has casts
            the edit can&apos;t fix, a flash frame is the better tool, which is where{" "}
            <BlogLink slug="flambient-photography">flambient photography</BlogLink> comes in.
          </p>
        </>
      ),
    },
    {
      id: "sync-presets",
      title: "How do you edit a whole listing quickly in Lightroom?",
      tocLabel: "Sync and presets",
      body: () => (
        <>
          <p>
            Edit one photo per lighting situation (the main living areas, the bedrooms, the bathrooms, the exteriors),
            then copy the settings to the photos that match. Adobe&apos;s{" "}
            <Ext href={ADOBE_COPY_PASTE}>copy and paste edit settings help page</Ext> covers the three ways to do it:
            Copy and Paste, Sync, and Auto Sync, which applies each change to every selected photo as you make it.
          </p>
          <p>
            Save what you repeat on every shoot as <BlogLink slug="lightroom-presets-real-estate">presets</BlogLink>: an import preset with profile corrections and your camera
            profile, a base interior preset, and an exterior preset with Select Sky. Presets are a starting point; every
            room still needs a check for white balance, verticals and windows.
          </p>
          <Callout tone="tip" title="Leave the window pull for Photoshop">
            <p>
              Lightroom can darken a bright window, but it can&apos;t paste in a properly exposed view. For that, open
              the frames as layers in Photoshop and follow the{" "}
              <BlogLink slug="window-pull-photoshop">window pull in Photoshop</BlogLink> steps.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "export",
      title: "What export settings should you use for real estate photos?",
      tocLabel: "Export settings",
      body: (ctx) => (
        <>
          <p>
            Export JPEG in the sRGB color space, which is what browsers and listing sites expect. Make two exports:
          </p>
          <ul>
            <li>
              <strong>Full size:</strong> no resizing, quality 80 to 100, for print, the agent&apos;s website and the
              <BlogLink slug="how-to-sell-property-websites-to-agents">property website</BlogLink>.
            </li>
            <li>
              <strong>MLS size:</strong> in Image Sizing, choose Long Edge and enter the size your MLS asks for, with
              Don&apos;t Enlarge checked. Adobe&apos;s{" "}
              <Ext href={ADOBE_EXPORT}>Lightroom Classic export help page</Ext> explains how Long Edge keeps the aspect
              ratio. Requirements vary by MLS; see{" "}
              <BlogLink slug="mls-photo-size-requirements">MLS photo size requirements</BlogLink> before you set a
              number.
            </li>
          </ul>
          <ProductCallout title="Merge brackets, copy one edit to the set, and deliver both sizes from the project">
            <p>
              For quick listings, ShootPortal&apos;s{" "}
              <SiteLink href="/real-estate-photo-editor">real estate photo editor</SiteLink> runs in the browser: merge
              2 to 9 brackets into HDR with auto-align and deghosting, copy one photo&apos;s adjustments to the rest of the
              set (up to 200 photos per session), and save back to the project, where clients download full-size and MLS-size (2048px) files. It
              opens RAW files from the JPEG stored inside them rather than the raw sensor data, so keep Lightroom for
              heavy RAW recovery.
            </p>
          </ProductCallout>
          <Figure caption="Real ShootPortal screen (demo data): the built-in photo editor adjusting exposure, highlights and shadows on an interior photo.">
            <AppScreen view="photo-editor" />
          </Figure>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Edit in Lightroom, deliver in a branded gallery"
            body={
              <>
                Upload the finished set to the listing&apos;s project, and the agent downloads full-size and MLS-size
                files from one link, unlocked when the invoice is paid if you choose.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Should I use Lightroom Classic or Lightroom for real estate photos?",
      answerText:
        "Either works, but Lightroom Classic is the more common choice for real estate because it works with local folders, has batch HDR merging, and fits a high-volume import, edit and export routine. Lightroom (the cloud version) suits editing across devices.",
      answer: (
        <p>
          Either works, but Lightroom Classic is the more common choice for real estate because it works with local
          folders, has batch HDR merging, and fits a high-volume import, edit and export routine. Lightroom (the cloud
          version) suits editing across devices.
        </p>
      ),
    },
    {
      question: "Can you do HDR in Lightroom without Photomatix?",
      answerText:
        "Yes. Lightroom Classic's Photo Merge > HDR merges bracketed photos into a DNG with auto align and deghosting. Adobe's help notes that a ±2 EV bracket ideally needs only three photos.",
      answer: (
        <p>
          Yes. Lightroom Classic&apos;s Photo Merge &gt; HDR merges bracketed photos into a DNG with auto align and
          deghosting. Adobe&apos;s help notes that a ±2 EV bracket ideally needs only three photos.
        </p>
      ),
    },
    {
      question: "Are Lightroom presets enough for real estate editing?",
      answerText:
        "Presets save time on the settings every photo shares, such as profile corrections and a base tone, but each room still needs its own white balance, vertical correction and window check. Treat presets as a starting point.",
      answer: (
        <p>
          Presets save time on the settings every photo shares, such as profile corrections and a base tone, but each
          room still needs its own white balance, vertical correction and window check. Treat presets as a starting
          point.
        </p>
      ),
    },
    {
      question: "Why do my real estate photos look gray after HDR?",
      answerText:
        "Merged HDR files often start flat. Set the white and black points so the image has a full tonal range, add a little contrast, and avoid pushing Shadows and Highlights to the extremes, which flattens the room further.",
      answer: (
        <p>
          Merged HDR files often start flat. Set the white and black points so the image has a full tonal range, add a
          little contrast, and avoid pushing Shadows and Highlights to the extremes, which flattens the room further.
        </p>
      ),
    },
    {
      question: "What color space should I export real estate photos in?",
      answerText:
        "Export JPEGs in sRGB. It is the standard for web browsers, listing sites and the MLS, so colors look the same for the agent and buyers as they did on your screen.",
      answer: (
        <p>
          Export JPEGs in sRGB. It is the standard for web browsers, listing sites and the MLS, so colors look the same
          for the agent and buyers as they did on your screen.
        </p>
      ),
    },
  ],
  related: ["hdr-real-estate-photography", "window-pull-photoshop", "real-estate-photography-camera-settings"],
  cta: {
    title: "Finish the edit, then deliver it like a studio.",
    body: "Upload the set to the listing's project and the agent gets a branded gallery with full-size and MLS-size downloads, optionally unlocked after payment.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

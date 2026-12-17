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

const ADOBE_APPLY_PRESETS = "https://helpx.adobe.com/lightroom-classic/desktop/process-and-develop-photos/apply-presets.html";
const ADOBE_PRESETS_FAQ = "https://helpx.adobe.com/lightroom-classic/kb/presets-faq.html";
const ADOBE_MASKING = "https://helpx.adobe.com/lightroom-classic/help/masking.html";
const ADOBE_COPY_PASTE = "https://helpx.adobe.com/lightroom-classic/help/copy-paste-settings.html";

export const article: BlogArticle = {
  slug: "lightroom-presets-real-estate",
  title: "Lightroom presets real estate photographers can build free: 6 recipes with exact settings",
  seoTitle: "Lightroom presets for real estate: 6 free recipes",
  description:
    "Lightroom Classic stores presets as XMP files you add from the Presets panel's plus icon. Copy 6 free real estate preset recipes with exact slider values.",
  excerpt:
    "Six free Lightroom preset recipes for real estate photos, written out slider by slider so you can build them in a few minutes: an import base, bright interiors, HDR merge finish, exteriors with sky, drone aerials and a twilight starter. Plus which settings to leave out of a preset, how to save and import them, and where presets stop helping.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-18",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "lightroom presets real estate",
  secondaryKeywords: [
    "free lightroom presets for real estate photography",
    "real estate lightroom presets",
    "lightroom presets for interior photography",
    "best lightroom settings for real estate photos",
    "real estate presets",
    "lightroom preset for hdr real estate",
    "how to make a lightroom preset",
  ],
  readingMinutes: 8,
  cover: {
    variant: "layers",
    tint: "amber",
    label: "Free Presets",
    alt: "Illustration of stacked editing layers on an amber background",
  },
  quickAnswer: {
    heading: "What makes a good Lightroom preset for real estate?",
    points: [
      <>
        <strong>It fixes, it doesn&apos;t style.</strong> Lens corrections, verticals, highlight and shadow recovery and
        color-cast control, not a filter look.
      </>,
      <>
        <strong>It leaves out white balance and exposure</strong> when you apply it to mixed rooms, because a preset sets
        fixed values.
      </>,
      <>
        <strong>Build one per situation:</strong> import base, interiors, HDR merges, exteriors, aerials and twilight.
      </>,
      <>
        <strong>Save it from the Develop module&apos;s Presets panel</strong>, then fine-tune each room after applying it.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Lightroom presets real estate</strong> photographers actually rely on are correction presets: they turn on
        lens profiles, straighten verticals, pull back bright windows and tame yellow walls, then leave white balance and
        exposure to you. Below are six free presets written out slider by slider, so you can build them yourself in
        Lightroom Classic in about ten minutes.
      </p>
      <p>
        There&apos;s no file to download here, on purpose. Presets bought or downloaded from strangers are tuned to their
        camera, lens and taste; recipes you build are tuned to yours, and you know exactly what each slider does. Treat the
        numbers as starting points, apply them, then adjust each room. For the full editing order, see{" "}
        <BlogLink slug="how-to-edit-real-estate-photos-lightroom">how to edit real estate photos in Lightroom</BlogLink>.
      </p>
    </>
  ),
  sections: [
    {
      id: "how-presets-work",
      title: "How do Lightroom presets work, and what should you leave out?",
      tocLabel: "How presets work",
      body: () => (
        <>
          <p>
            A Develop preset saves the settings you tick and applies them to any photo in one click. Lightroom Classic
            stores presets as XMP files, and you import them through the plus icon on the Develop module&apos;s Presets
            panel, as Adobe&apos;s <Ext href={ADOBE_PRESETS_FAQ}>presets FAQ</Ext> and{" "}
            <Ext href={ADOBE_APPLY_PRESETS}>apply presets help page</Ext> describe. A preset sets each included slider to a
            fixed value; it doesn&apos;t add to what&apos;s already there. That one fact decides what belongs in a real
            estate preset:
          </p>
          <ComparisonTable
            caption="What to include in a real estate preset"
            columns={["Setting", "Include?", "Why"]}
            rows={[
              ["Lens corrections (profile, chromatic aberration)", "Yes", "Same fix for every frame from that lens"],
              ["Transform (Upright)", "Yes", "Upright analyzes each photo when applied"],
              ["Highlights, Shadows, Whites, Blacks", "Yes", "Recovery that works across most rooms"],
              ["HSL (orange, yellow, green saturation)", "Yes", "Controls color casts from walls and lamps"],
              ["Texture, Clarity, Dehaze, sharpening", "Yes", "Consistent finish across the set"],
              ["White balance", "No", "Every room's light is different"],
              ["Exposure", "Usually no", "Brackets and rooms vary; set per photo"],
              ["Crop", "No", "Composition is per photo"],
              ["Masks", "Only AI masks such as Select Sky", "Brush strokes are drawn for one frame; AI masks recalculate"],
            ]}
          />
          <p>
            Profiles matter too. A neutral profile such as Adobe Neutral gives you a flatter start, which suits interiors
            with bright windows; Adobe Color adds more contrast and saturation. Pick one and keep it the same across a
            listing so rooms match.
          </p>
        </>
      ),
    },
    {
      id: "recipes",
      title: "What are the 6 free Lightroom presets for real estate?",
      tocLabel: "The 6 preset recipes",
      body: () => (
        <>
          <p>
            Values are for Lightroom Classic&apos;s current process version. Blank means leave it at 0 or default. Name
            each preset with a prefix such as &quot;RE&quot; so they sort together.
          </p>
          <h3>1. RE Import Base (apply on import)</h3>
          <ComparisonTable
            caption="RE Import Base"
            columns={["Panel", "Setting"]}
            rows={[
              ["Profile", "Adobe Neutral (or Adobe Color if you prefer more contrast)"],
              ["Lens Corrections", "Remove Chromatic Aberration: on. Enable Profile Corrections: on"],
              ["Detail", "Sharpening Amount 40, Radius 1.0, Detail 25, Masking 30"],
              ["Everything else", "Untouched"],
            ]}
          />
          <h3>2. RE Interior Bright</h3>
          <ComparisonTable
            caption="RE Interior Bright"
            columns={["Panel", "Setting"]}
            rows={[
              ["Basic", "Contrast -10, Highlights -60, Shadows +45, Whites +15, Blacks -10"],
              ["Presence", "Texture +5, Clarity +5, Vibrance +10, Saturation -5"],
              ["HSL / Saturation", "Orange -15, Yellow -25, Green -15"],
              ["Transform", "Upright: Vertical, Constrain Crop: on"],
            ]}
          />
          <p>
            The HSL moves are the quiet workhorse: tungsten bulbs and beige walls push orange and yellow, and green spills
            from lawns through windows. If whites still look dirty, mask the ceiling and neutralize it; the glossary
            explains <SiteLink href="/glossary#color-cast">color casts</SiteLink> and where they come from.
          </p>
          <h3>3. RE HDR Merge Finish</h3>
          <ComparisonTable
            caption="RE HDR Merge Finish (for merged HDR DNGs)"
            columns={["Panel", "Setting"]}
            rows={[
              ["Basic", "Contrast +15, Highlights -40, Shadows +20, Whites +10, Blacks -15"],
              ["Presence", "Clarity -5, Dehaze +5, Vibrance +5, Saturation -5"],
              ["HSL / Saturation", "Orange -10, Yellow -20"],
              ["Transform", "Upright: Vertical, Constrain Crop: on"],
            ]}
          />
          <p>
            Merged HDRs come out flat and gray, so this one adds contrast back and drops Clarity a touch to avoid the
            crunchy, haloed look. The <BlogLink slug="hdr-real-estate-photography">HDR real estate photography</BlogLink>{" "}
            guide covers bracketing and merging.
          </p>
          <h3>4. RE Exterior Sky</h3>
          <ComparisonTable
            caption="RE Exterior Sky"
            columns={["Panel", "Setting"]}
            rows={[
              ["Basic", "Contrast +10, Highlights -50, Shadows +30, Whites +10, Blacks -10"],
              ["Presence", "Clarity +10, Dehaze +8, Vibrance +15"],
              ["HSL / Hue", "Green +10 (moves yellowed grass toward green)"],
              ["Mask: Select Sky", "Exposure -0.30, Highlights -20, Saturation +10, Temp -5"],
              ["Transform", "Upright: Auto, Constrain Crop: on"],
            ]}
          />
          <p>
            Select Sky is an AI mask, so it recalculates for each photo the preset is applied to (Adobe&apos;s{" "}
            <Ext href={ADOBE_MASKING}>masking help page</Ext> covers it). Check the edge along rooflines and trees. If the
            sky is blown out or gray, a preset can&apos;t save it; that&apos;s a job for{" "}
            <BlogLink slug="sky-replacement-real-estate">sky replacement in Photoshop</BlogLink>.
          </p>
          <h3>5. RE Drone Aerial</h3>
          <ComparisonTable
            caption="RE Drone Aerial"
            columns={["Panel", "Setting"]}
            rows={[
              ["Basic", "Contrast +10, Highlights -45, Shadows +25, Whites +5, Blacks -10"],
              ["Presence", "Texture +10, Clarity +8, Dehaze +12, Vibrance +12"],
              ["Lens Corrections", "Remove Chromatic Aberration: on. Use the DNG's built-in profile"],
              ["Transform", "None (don't force verticals on top-down shots)"],
            ]}
          />
          <h3>6. RE Twilight Starter</h3>
          <ComparisonTable
            caption="RE Twilight Starter (real twilight brackets)"
            columns={["Panel", "Setting"]}
            rows={[
              ["Basic", "Highlights -50, Shadows +35, Whites +10, Blacks -5"],
              ["Presence", "Vibrance +15"],
              ["HSL / Saturation", "Orange +10, Blue +10"],
              ["Mask: Select Sky", "Temp -10, Saturation +10"],
              ["Transform", "Upright: Vertical, Constrain Crop: on"],
            ]}
          />
          <p>
            For real twilight (a virtual one is a different job: see <BlogLink slug="day-to-dusk-photoshop">day to dusk in Photoshop</BlogLink>), set white balance by hand: cooler for the sky, warm windows from the interior lights. The
            timing side is in the{" "}
            <BlogLink slug="twilight-real-estate-photography">twilight real estate photography</BlogLink> guide.
          </p>
        </>
      ),
    },
    {
      id: "build-and-save",
      title: "How do you create and save a preset in Lightroom Classic?",
      tocLabel: "Create and save",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Edit one typical photo with the recipe",
                body: "Pick an average room, not your hardest one, and enter the values from the recipe in the Develop module.",
              },
              {
                title: "Click the plus icon on the Presets panel",
                body: "In the Develop module's left panel, click + next to Presets and choose Create Preset.",
              },
              {
                title: "Name it and choose a group",
                body: "Use a clear name such as 'RE Interior Bright' and put it in a group called 'Real Estate'.",
              },
              {
                title: "Tick only the settings you changed",
                body: "Click Check None, then tick the panels in the recipe. Leave White Balance, Exposure and Crop unticked.",
              },
              {
                title: "Create, then test on five rooms",
                body: "Apply it to a bright room, a dark room, a kitchen, a bathroom and an exterior. Adjust the recipe if two or more need the same fix, and update the preset.",
              },
            ]}
          />
          <p>
            To apply the import base automatically, pick it under Develop Settings in the Import dialog&apos;s Apply During
            Import panel. To bring presets from another computer, Adobe&apos;s{" "}
            <Ext href={ADOBE_PRESETS_FAQ}>presets FAQ</Ext> lists the Settings folder where XMP presets live and explains
            the import steps.
          </p>
        </>
      ),
    },
    {
      id: "batch",
      title: "How do you use presets across a whole listing?",
      tocLabel: "Using presets on a listing",
      body: () => (
        <>
          <p>
            A fast order: apply the import base on import, merge brackets, apply the right recipe to the first frame of each
            room, set white balance and exposure by hand, then sync those changes to the rest of that room. Adobe&apos;s{" "}
            <Ext href={ADOBE_COPY_PASTE}>copy and paste settings page</Ext> covers Sync, Auto Sync and Previous. Finish with
            the per-photo fixes a preset can&apos;t make: window pulls, <BlogLink slug="remove-clutter-real-estate-photos">clutter cleanup</BlogLink> and crops. The{" "}
            <BlogLink slug="window-pull-photoshop">window pull tutorial</BlogLink> covers the most common one.
          </p>
          <p>
            Exports come last. Make a full-size JPEG and an <BlogLink slug="mls-photo-size-requirements">MLS-size copy</BlogLink>; if you need the MLS version only, the free{" "}
            <SiteLink href="/tools/mls-photo-resizer">MLS photo resizer</SiteLink> handles the resize in the browser.
          </p>
          <Callout tone="tip" title="When presets stop helping">
            <p>
              If you spend longer fixing a preset&apos;s result than editing from scratch, the preset is wrong for that
              situation. Split it (for example, &quot;Interior Bright&quot; and &quot;Interior Dark Wood&quot;) instead of
              pushing one recipe further.
            </p>
          </Callout>
          <ProductCallout title="Batch-fix a listing in the browser and deliver it from the same place" href="/how-it-works">
            <p>
              ShootPortal&apos;s photo editor isn&apos;t Lightroom and has no presets, but you can copy one photo&apos;s
              adjustments and paste them across up to 200 photos in a session, merge 2 to 9 brackets into HDR, and save the
              edit straight to the project the agent downloads from. RAW files are edited from the full-size JPEG the camera
              embeds, not developed from raw data.
            </p>
          </ProductCallout>
          <p>
            More on what the editor can and can&apos;t do is on the{" "}
            <SiteLink href="/real-estate-photo-editor">real estate photo editor</SiteLink> page, and{" "}
            <BlogLink slug="best-real-estate-photo-editing-software">the best real estate photo editing software</BlogLink>{" "}
            compares it with Lightroom and outsourced editing.
          </p>
          <KeyTakeaways
            items={[
              <>Build correction presets, not looks: lens profile, Upright, recovery, HSL and finish.</>,
              <>Leave white balance, exposure and crop out, because a preset sets fixed values.</>,
              <>Keep six presets for six situations instead of one that fights every room.</>,
              <>Apply, then fix each room by hand; presets get you most of the way, not all of it.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Are there free Lightroom presets for real estate photography?",
      answerText:
        "Yes, but the most reliable free presets are the ones you build. The six recipes in this guide give exact slider values for an import base, interiors, HDR merges, exteriors, drone aerials and twilight, and take about ten minutes to set up.",
      answer: (
        <p>
          Yes, but the most reliable free presets are the ones you build. The six recipes in this guide give exact slider
          values for an import base, interiors, HDR merges, exteriors, drone aerials and twilight, and take about ten
          minutes to set up.
        </p>
      ),
    },
    {
      question: "Should a real estate preset include white balance?",
      answerText:
        "Usually not. A preset sets fixed values, so a white balance that suits a sunny living room will turn a tungsten-lit bedroom orange. Set white balance per room and sync it within that room.",
      answer: (
        <p>
          Usually not. A preset sets fixed values, so a white balance that suits a sunny living room will turn a
          tungsten-lit bedroom orange. Set white balance per room and sync it within that room.
        </p>
      ),
    },
    {
      question: "How do I import presets into Lightroom Classic?",
      answerText:
        "In the Develop module, click the plus icon on the Presets panel and choose Import Presets, then select the XMP files or a ZIP of them. Adobe's presets FAQ explains where the files are stored.",
      answer: (
        <p>
          In the Develop module, click the plus icon on the Presets panel and choose Import Presets, then select the XMP
          files or a ZIP of them. Adobe&apos;s <Ext href={ADOBE_PRESETS_FAQ}>presets FAQ</Ext> explains where the files are
          stored.
        </p>
      ),
    },
    {
      question: "Do presets work on merged HDR files?",
      answerText:
        "Yes. A merged HDR is a DNG, so presets apply like any RAW file. Merged files start flatter than single frames, which is why the HDR Merge Finish recipe adds contrast and lowers clarity.",
      answer: (
        <p>
          Yes. A merged HDR is a DNG, so presets apply like any RAW file. Merged files start flatter than single frames,
          which is why the HDR Merge Finish recipe adds contrast and lowers clarity.
        </p>
      ),
    },
    {
      question: "Can presets replace a sky or do a window pull?",
      answerText:
        "No. A Select Sky mask in a preset can darken or add color to an existing sky, but replacing a blown-out sky or pulling a window view needs Photoshop or a separate frame.",
      answer: (
        <p>
          No. A Select Sky mask in a preset can darken or add color to an existing sky, but replacing a blown-out sky or
          pulling a window view needs Photoshop or a separate frame. See the{" "}
          <BlogLink slug="flambient-photography">flambient photography guide</BlogLink> for a lighting approach that
          reduces how often you need either.
        </p>
      ),
    },
  ],
  related: ["how-to-edit-real-estate-photos-lightroom", "hdr-real-estate-photography", "best-real-estate-photo-editing-software"],
  cta: {
    title: "Edit the set, then send it in a gallery that gets you paid.",
    body: "Finish the listing, upload it to the project, and the agent gets a branded gallery with full-size and MLS-size downloads that unlock when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

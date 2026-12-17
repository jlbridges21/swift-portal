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

const ADOBE_SKY = "https://helpx.adobe.com/photoshop/desktop/effects-filters/artistic-stylize-filters/replace-the-sky-in-images.html";
const ADOBE_SKY_PRESETS =
  "https://helpx.adobe.com/photoshop/desktop/effects-filters/artistic-stylize-filters/select-and-manage-sky-presets.html";
const ADOBE_SELECT_SKY = "https://helpx.adobe.com/photoshop/desktop/quick-actions/select-skies-in-images.html";
const ADOBE_LR_MASKING = "https://helpx.adobe.com/lightroom-classic/help/masking.html";
const ADOBE_MASKS = "https://helpx.adobe.com/photoshop/using/masking-layers.html";
const CRMLS_ALTERED = "https://kb.crmls.org/knowledgebase/digitally-altered-images-faqs/";

export const article: BlogArticle = {
  slug: "sky-replacement-real-estate",
  title: "How to replace sky in Photoshop (and Lightroom) for real estate photos",
  seoTitle: "How to replace sky in Photoshop: real estate steps",
  description:
    "Photoshop's Edit > Sky Replacement swaps the sky and relights the house; Lightroom can only mask and adjust the sky. See the steps, settings and MLS rules.",
  excerpt:
    "How to replace a gray or blown-out sky in real estate photos with Photoshop's Sky Replacement: the steps, what each setting does, fixing halos around trees and rooflines, matching light and reflections, what Lightroom can and can't do, and the MLS disclosure rules to follow.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-30",
  primaryKeyword: "how to replace sky in photoshop",
  secondaryKeywords: [
    "sky replacement real estate",
    "photoshop sky replacement",
    "how to replace sky in lightroom",
    "real estate sky replacement",
    "replace sky in real estate photos",
    "sky replacement tool photoshop",
    "blue sky replacement",
  ],
  readingMinutes: 8,
  cover: {
    variant: "layers",
    tint: "emerald",
    label: "Editing How-To",
    alt: "Illustration of stacked editing layers on an emerald background",
  },
  quickAnswer: {
    heading: "How do you replace a sky in Photoshop?",
    points: [
      <>
        <strong>Open the photo and choose Edit &gt; Sky Replacement.</strong> Photoshop detects the sky and masks it
        automatically.
      </>,
      <>
        <strong>Pick a sky</strong> from the built-in presets or your own photos, and move or scale it so the light comes
        from the same side as on the house.
      </>,
      <>
        <strong>Set Shift Edge and Fade Edge</strong> to clean the roofline, and use Lighting and Color Adjustment to match
        the house to the new sky.
      </>,
      <>
        <strong>Output to New Layers</strong> so you can fix halos and window reflections afterward.
      </>,
      <>
        <strong>Lightroom can&apos;t swap a sky.</strong> It can only mask and improve the one you shot.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>How to replace sky in Photoshop:</strong> open the photo, choose Edit &gt; Sky Replacement, pick a new sky,
        adjust the edge and lighting sliders, and output the result to new layers. Photoshop finds and masks the sky for
        you and shifts the color of the house to match, so a gray exterior can become a blue-sky one in a few minutes.
      </p>
      <p>
        For real estate, the hard part isn&apos;t the button, it&apos;s making the result believable and honest: clean
        edges around trees, light that matches the new sky, <BlogLink slug="window-pull-photoshop">windows</BlogLink> that reflect it, and a listing that follows your
        MLS&apos;s rules. This guide covers all of that, plus what Lightroom can do when you don&apos;t want to leave it.
        For the rest of the edit, start with{" "}
        <BlogLink slug="how-to-edit-real-estate-photos-lightroom">how to edit real estate photos in Lightroom</BlogLink>.
      </p>
    </>
  ),
  sections: [
    {
      id: "when-to-replace",
      title: "When should you replace a sky in a real estate photo?",
      tocLabel: "When to replace",
      body: () => (
        <>
          <p>
            Replace the sky when the sky you captured hurts the photo and editing can&apos;t fix it: a flat white overcast,
            a sky blown out by exposing for the house, or haze. If the sky is already blue, a{" "}
            <SiteLink href="/glossary#sky-replacement">sky replacement</SiteLink> usually isn&apos;t needed; a Select Sky
            mask with a little less exposure and a touch more saturation does the job.
          </p>
          <p>
            Choose skies that look like the place and the season. A dramatic sunset sky on a midday exterior, or puffy summer
            clouds over bare winter trees, reads as fake. A plain, slightly graded blue sky with a few soft clouds is the
            safe default for listings. For a sunset or dusk look, follow the separate{" "}
            <BlogLink slug="day-to-dusk-photoshop">day to dusk Photoshop tutorial</BlogLink>, because that edit also changes
            the light on the house.
          </p>
        </>
      ),
    },
    {
      id: "steps",
      title: "How do you replace a sky in Photoshop step by step?",
      tocLabel: "Step by step",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Finish the base edit",
                body: "Blend or merge the bracket, correct lens distortion and verticals, and set white balance before the sky swap. Straightening after replacing the sky can warp the new clouds.",
              },
              {
                title: "Open Edit > Sky Replacement",
                body: "Photoshop detects and masks the sky. Click the sky thumbnail to choose from the preset groups or add your own sky photo with the plus icon.",
              },
              {
                title: "Position the sky",
                body: "Drag the sky with the Sky Move tool, use Scale to keep clouds in proportion to the house, and Flip if the bright side of the sky is on the wrong side.",
              },
              {
                title: "Clean the edge",
                body: "Use Shift Edge to move the boundary between sky and house, and Fade Edge to soften it. Paint with the Sky Brush where the mask misses, such as gaps between branches.",
              },
              {
                title: "Match the light",
                body: "Set Brightness and Temperature on the sky, then use Lighting Mode, Lighting Adjustment and Color Adjustment so the house picks up the sky's color. Raise Edge Lighting to reduce halos.",
              },
              {
                title: "Output to New Layers",
                body: "Choose Output: New Layers rather than Duplicate Layer. You get the sky, its mask and the lighting adjustments as separate layers you can edit.",
              },
              {
                title: "Fix reflections and details",
                body: "Mask the new sky into windows, glass doors and the pool where the old sky reflected. Check chimneys, antennas and fence tops at 100%.",
              },
            ]}
          />
          <p>
            Adobe&apos;s <Ext href={ADOBE_SKY}>Sky Replacement help page</Ext> explains each control, and its{" "}
            <Ext href={ADOBE_SKY_PRESETS}>sky presets page</Ext> covers importing and organizing your own skies.
          </p>
        </>
      ),
    },
    {
      id: "settings",
      title: "What do the Sky Replacement settings do?",
      tocLabel: "The settings",
      body: () => (
        <>
          <ComparisonTable
            caption="Photoshop Sky Replacement settings, and how to use them for listings"
            columns={["Setting", "What it does", "Real estate tip"]}
            rows={[
              ["Shift Edge", "Moves where the border between sky and photo begins", "Nudge it until no old sky shows along the roofline"],
              ["Fade Edge", "Softens the transition along that border", "Keep it low on crisp rooflines, higher around trees"],
              ["Brightness / Temperature", "Adjusts the new sky only", "Match the sky's brightness to how the house is lit"],
              ["Scale / Flip", "Resizes and mirrors the sky", "Small clouds over a big house look like a model"],
              ["Lighting Mode", "Blend mode used for the lighting adjustment", "Screen for a brighter scene, Multiply for a darker one"],
              ["Lighting Adjustment", "How strongly the sky's light affects the photo", "Low values for a blue-sky swap; the house should still look like daylight"],
              ["Color Adjustment", "How much the house takes on the sky's color", "Keep low so white trim stays white"],
              ["Edge Lighting", "Adjusts lighting along object edges", "Raise it to cut halos; zero means no edge adjustment"],
              ["Output", "New Layers or Duplicate Layer", "New Layers, so you can fix it later"],
            ]}
            note={<>Based on Adobe&apos;s <Ext href={ADOBE_SKY}>Sky Replacement help page</Ext>, checked December 16, 2026.</>}
          />
        </>
      ),
    },
    {
      id: "halos-and-trees",
      title: "How do you fix halos around trees and rooflines?",
      tocLabel: "Fixing halos",
      body: () => (
        <>
          <p>
            Halos, a pale outline where the old sky shows through, are the most common giveaway. Work through these in order:
          </p>
          <ul>
            <li>
              <strong>Raise Edge Lighting and adjust Shift Edge</strong> in the dialog before you output.
            </li>
            <li>
              <strong>Paint the sky mask</strong> on the output layers with a soft black or white brush. Adobe&apos;s{" "}
              <Ext href={ADOBE_MASKS}>layer mask help page</Ext> covers the basics.
            </li>
            <li>
              <strong>For dense trees, pick a lighter sky.</strong> A sky close in brightness to the original hides gaps
              between leaves far better than a dark blue one.
            </li>
            <li>
              <strong>Start from Select Sky</strong> if the automatic mask is poor: run{" "}
              <Ext href={ADOBE_SELECT_SKY}>Select &gt; Sky</Ext>, refine the selection, and mask a sky layer by hand.
            </li>
          </ul>
          <p>
            Exposure helps too. A frame where the sky isn&apos;t fully blown out leaves detail at the edges for Photoshop to
            work with, which is one more reason to <BlogLink slug="hdr-real-estate-photography">bracket exteriors</BlogLink>; see{" "}
            <BlogLink slug="exterior-real-estate-photography">exterior real estate photography</BlogLink> for shooting tips.
          </p>
        </>
      ),
    },
    {
      id: "lightroom",
      title: "Can you replace a sky in Lightroom?",
      tocLabel: "Lightroom",
      body: () => (
        <>
          <p>
            No. Lightroom and Lightroom Classic don&apos;t have a sky replacement tool. What they do have is the Select Sky
            mask, an AI mask that finds the sky so you can adjust it locally, as described on Adobe&apos;s{" "}
            <Ext href={ADOBE_LR_MASKING}>masking help page</Ext>. That covers more listings than you&apos;d think:
          </p>
          <ComparisonTable
            caption="Lightroom sky mask vs Photoshop Sky Replacement"
            columns={["", "Lightroom Select Sky mask", "Photoshop Sky Replacement"]}
            rows={[
              ["Swaps in a new sky", "No", "Yes"],
              ["Fixes a pale but visible blue sky", "Yes: lower exposure and highlights, add saturation", "Yes, but overkill"],
              ["Fixes a white or blown-out sky", "No", "Yes"],
              ["Works in a preset across a set", "Yes, the mask recalculates per photo", "No, one image at a time"],
              ["Relights the house to match", "No", "Yes, with Lighting and Color Adjustment"],
            ]}
          />
          <p>
            The usual workflow is to edit in Lightroom, send only the bad-sky frames to Photoshop with Edit In, replace the
            sky, and save back. If you&apos;d rather build the sky mask into a preset, the{" "}
            <BlogLink slug="lightroom-presets-real-estate">free Lightroom preset recipes</BlogLink> include one for
            exteriors.
          </p>
        </>
      ),
    },
    {
      id: "rules",
      title: "Is sky replacement allowed in real estate listing photos?",
      tocLabel: "MLS rules",
      body: () => (
        <>
          <p>
            Generally yes, but check your MLS. California Regional MLS&apos;s{" "}
            <Ext href={CRMLS_ALTERED}>digitally altered images FAQ</Ext>, under rules in effect since January 1, 2026, allows
            lighting and color corrections that don&apos;t change how the property is represented, bans adding, removing or
            changing any real part of the property, and requires altered photos to be labeled with the unaltered version
            beside them. It doesn&apos;t name sky replacement specifically, and it advises disclosing when you&apos;re unsure.
          </p>
          <p>
            Practical rules that keep you safe anywhere: replace the sky, not the view (don&apos;t remove a neighboring
            building or power lines that are really there), don&apos;t change the lawn or landscaping, keep the daytime
            original, and tell the agent which images have a new sky. More on what MLSs restrict is in{" "}
            <BlogLink slug="mls-photo-rules">MLS photo rules</BlogLink>. Use skies you have the rights to, such as
            Photoshop&apos;s built-in presets or your own sky photos; the guide to{" "}
            <BlogLink slug="real-estate-photo-copyright">real estate photo copyright</BlogLink> explains why that matters.
          </p>
          <Callout tone="note" title="Rules vary">
            <p>
              Based on CRMLS&apos;s published FAQ, checked December 16, 2026. Other MLSs and states set their own rules.
              This isn&apos;t legal advice; the listing agent is responsible for what&apos;s published.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "deliver",
      title: "How do you deliver edited photos with replaced skies?",
      tocLabel: "Delivering the set",
      body: () => (
        <>
          <p>
            Deliver full-size and MLS-size files, and keep the original next to any replaced-sky image so the agent can
            follow MLS rules without asking you for it later. If you&apos;d rather not do sky swaps yourself, many{" "}
            <BlogLink slug="outsourcing-real-estate-photo-editing">editing services</BlogLink> include them; see{" "}
            <BlogLink slug="ai-real-estate-photo-editing">AI real estate photo editing</BlogLink> for what automated tools
            do.
          </p>
          <ProductCallout title="Send the finished set in one gallery, paid before download" href="/how-it-works">
            <p>
              ShootPortal&apos;s browser editor doesn&apos;t replace skies, so do that step in Photoshop. Then upload the
              finals to the project: the agent gets a branded gallery with full-size and MLS-size (2048 px) downloads, and
              you can keep downloads locked until the invoice is paid.
            </p>
          </ProductCallout>
          <p>
            See the <SiteLink href="/real-estate-photo-editor">real estate photo editor</SiteLink> page for what the
            built-in editor does handle, such as HDR merges and batch adjustments.
          </p>
          <KeyTakeaways
            items={[
              <>Edit &gt; Sky Replacement does the masking; your job is choosing a believable sky and cleaning edges.</>,
              <>Output to New Layers so you can fix halos and window reflections.</>,
              <>Lightroom can only mask and improve the sky you shot; use Photoshop for a real swap.</>,
              <>Replace the sky, never the property, and give the agent the original too.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Where is Sky Replacement in Photoshop?",
      answerText:
        "In the Edit menu: Edit > Sky Replacement. It opens a dialog with sky presets, edge and lighting controls, and Sky Move and Sky Brush tools.",
      answer: (
        <p>
          In the Edit menu: Edit &gt; Sky Replacement. It opens a dialog with sky presets, edge and lighting controls, and
          Sky Move and Sky Brush tools (<Ext href={ADOBE_SKY}>Adobe</Ext>).
        </p>
      ),
    },
    {
      question: "Can I add my own skies to Photoshop?",
      answerText:
        "Yes. In the Sky Replacement dialog, open the sky list and use the plus icon to import your own sky photos into a group. Adobe's sky presets help page covers organizing them.",
      answer: (
        <p>
          Yes. In the Sky Replacement dialog, open the sky list and use the plus icon to import your own sky photos into a
          group. Adobe&apos;s <Ext href={ADOBE_SKY_PRESETS}>sky presets help page</Ext> covers organizing them.
        </p>
      ),
    },
    {
      question: "Why does my replaced sky look fake?",
      answerText:
        "Usually the light doesn't match: the sun is on the wrong side, the clouds are the wrong scale, the sky is far darker than the house, or the windows still reflect the old gray sky. Flip and scale the sky, lower its contrast, and mask it into reflections.",
      answer: (
        <p>
          Usually the light doesn&apos;t match: the sun is on the wrong side, the clouds are the wrong scale, the sky is far
          darker than the house, or the windows still reflect the old gray sky. Flip and scale the sky, lower its contrast,
          and mask it into reflections.
        </p>
      ),
    },
    {
      question: "Can I replace skies in a batch of photos?",
      answerText:
        "Not reliably in one click. Each exterior needs its own sky position and edge check. In Lightroom you can apply a Select Sky mask adjustment across many photos, but that only improves the existing sky.",
      answer: (
        <p>
          Not reliably in one click. Each exterior needs its own sky position and edge check. In Lightroom you can apply a
          Select Sky mask adjustment across many photos, but that only improves the existing sky (
          <Ext href={ADOBE_LR_MASKING}>Adobe</Ext>).
        </p>
      ),
    },
    {
      question: "Do I have to disclose a sky replacement to the MLS?",
      answerText:
        "It depends on your MLS. CRMLS requires altered images to be labeled with the original beside them and advises disclosing when unsure. Tell the agent which images have a new sky and let them follow their MLS rules.",
      answer: (
        <p>
          It depends on your MLS. <Ext href={CRMLS_ALTERED}>CRMLS</Ext> requires altered images to be labeled with the
          original beside them and advises disclosing when unsure. Tell the agent which images have a new sky and let them
          follow their MLS rules.
        </p>
      ),
    },
  ],
  related: ["day-to-dusk-photoshop", "how-to-edit-real-estate-photos-lightroom", "exterior-real-estate-photography"],
  cta: {
    title: "Finish the edit in Photoshop, then get paid before the download.",
    body: "Upload the finals to the project and the agent gets a branded gallery with full-size and MLS-size downloads, unlocked when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

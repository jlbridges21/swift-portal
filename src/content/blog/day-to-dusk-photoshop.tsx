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
const ADOBE_MASKS = "https://helpx.adobe.com/photoshop/using/masking-layers.html";
const ADOBE_SELECT_SKY = "https://helpx.adobe.com/photoshop/desktop/quick-actions/select-skies-in-images.html";
const CRMLS_ALTERED = "https://kb.crmls.org/knowledgebase/digitally-altered-images-faqs/";
const NWS_TWILIGHT = "https://www.weather.gov/fsd/twilight";

export const article: BlogArticle = {
  slug: "day-to-dusk-photoshop",
  title: "Day to dusk Photoshop tutorial: how to make a virtual twilight in 9 steps",
  seoTitle: "Day to dusk Photoshop tutorial: virtual twilight in 9 steps",
  description:
    "A day to dusk edit swaps in a sunset sky, darkens the house about a stop and lights the windows. Follow 9 Photoshop steps with layer settings and MLS checks.",
  excerpt:
    "How to turn a daytime exterior into a virtual twilight in Photoshop: how to shoot the base frame, replace the sky, darken and cool the house, light the windows and fixtures, add light spill, and keep the result believable and MLS-compliant. Includes layer and blend-mode settings and a real versus virtual twilight comparison.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-24",
  primaryKeyword: "day to dusk photoshop",
  secondaryKeywords: [
    "virtual twilight photoshop",
    "day to dusk editing",
    "day to night photoshop real estate",
    "virtual twilight real estate",
    "how to make a twilight photo in photoshop",
    "day to dusk real estate photos",
    "fake twilight photo",
  ],
  readingMinutes: 8,
  cover: {
    variant: "layers",
    tint: "rose",
    label: "Photoshop How-To",
    alt: "Illustration of stacked editing layers on a rose background",
  },
  quickAnswer: {
    heading: "How do you do a day to dusk edit in Photoshop?",
    points: [
      <>
        <strong>Start with a tripod exterior</strong> shot with every interior and exterior light on, ideally on an
        overcast day or with soft light.
      </>,
      <>
        <strong>Replace the sky</strong> with a dusk sky using Edit &gt; Sky Replacement, output to new layers.
      </>,
      <>
        <strong>Darken and cool the house</strong> about one to one and a half stops with a masked Curves layer.
      </>,
      <>
        <strong>Light the windows and fixtures</strong> with warm color on layers set to Overlay, Soft Light or Linear
        Dodge (Add), then add soft light spill.
      </>,
      <>
        <strong>Label it as a virtual twilight</strong> and only light fixtures that really exist.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Day to dusk Photoshop</strong> editing turns a daytime exterior into a twilight photo: you replace the sky
        with a dusk sky, darken and cool the house, then add warm light to the windows and fixtures. Done carefully, it gives
        agents a twilight look without a second trip at sunset.
      </p>
      <p>
        This tutorial walks through the full edit in nine steps, with the layer settings that make it believable, plus how
        to shoot the daytime frame so the edit is easier. If you&apos;re deciding between a real twilight shoot and a
        virtual one, the{" "}
        <BlogLink slug="twilight-real-estate-photography">twilight real estate photography guide</BlogLink> covers timing,
        prep and pricing for the real thing.
      </p>
    </>
  ),
  sections: [
    {
      id: "shoot-for-it",
      title: "How should you shoot the daytime photo for a day to dusk edit?",
      tocLabel: "Shooting the base frame",
      body: () => (
        <>
          <p>
            The best virtual twilights start on location. Five things make the edit far easier:
          </p>
          <ul>
            <li>
              <strong>Tripod and brackets.</strong> Shoot your normal exterior bracket <BlogLink slug="best-tripod-real-estate-photography">from a tripod</BlogLink> so every frame lines
              up.
            </li>
            <li>
              <strong>Every light on.</strong> Interior lamps, porch lights, sconces, landscape and pool lights. Real
              window glow, even faint in daylight, gives you shapes and color to build on.
            </li>
            <li>
              <strong>Soft light if you can choose.</strong> Hard midday shadows give away a daytime photo. Overcast or
              late-afternoon light, with the front of the house in shade, converts most convincingly.
            </li>
            <li>
              <strong>Blinds and curtains half open.</strong> Fully open windows show empty, dark rooms; closed ones look
              dead. Partly open reads as lived in.
            </li>
            <li>
              <strong>A clean sky edge.</strong> A clear line between roof, trees and sky makes the sky swap faster.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "steps",
      title: "How do you turn day to dusk in Photoshop, step by step?",
      tocLabel: "The 9 steps",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Finish the base edit first",
                body: "Merge or blend the bracket, straighten verticals and clean up the frame (hoses, cars, bins) in Lightroom or Camera Raw. Open the result in Photoshop.",
              },
              {
                title: "Replace the sky",
                body: "Choose Edit > Sky Replacement and pick a sunset or dusk sky from the built-in presets or your own. Match the sky's light direction to the house, set Output to New Layers, and click OK.",
              },
              {
                title: "Darken the house",
                body: "Add a Curves layer that drops the midtones and highlights by roughly one to one and a half stops. Mask it to the house and ground (invert a Select Sky selection) so the new sky stays bright.",
              },
              {
                title: "Cool the shadows",
                body: "Add a Color Balance or Photo Filter layer, cooling filter, at low density on the same mask. Dusk light is blue; the house should look lit by the sky, not by the sun.",
              },
              {
                title: "Select the window glass",
                body: "Use the Object Selection or Quick Selection tool on each pane. Save the selection; you'll use it twice.",
              },
              {
                title: "Light the windows",
                body: "On a new layer, fill the window selection with a warm orange-yellow. Set the blend mode to Overlay or Soft Light at 50 to 80% opacity. Add a second, brighter layer only near lamps so the glow isn't flat.",
              },
              {
                title: "Turn on the fixtures",
                body: "For each real sconce, porch light and landscape light, paint a soft warm dot on a layer set to Linear Dodge (Add) or Screen, then a larger, fainter halo around it.",
              },
              {
                title: "Add light spill",
                body: "Paint faint warm light on the walls, eaves, path and lawn below windows and fixtures, at 10 to 25% opacity. This is what makes the glow look real.",
              },
              {
                title: "Grade, check and export",
                body: "Add a final Curves layer for contrast, check edges at 100% for halos, flatten a copy, and export sRGB JPEGs at full size and MLS size.",
              },
            ]}
          />
          <p>
            Adobe&apos;s help pages cover the tools used here:{" "}
            <Ext href={ADOBE_SKY}>Sky Replacement</Ext> (including Shift Edge, Fade Edge, Lighting Mode and Edge
            Lighting), <Ext href={ADOBE_SELECT_SKY}>Select Sky</Ext> and{" "}
            <Ext href={ADOBE_MASKS}>layer masks</Ext>.
          </p>
        </>
      ),
    },
    {
      id: "settings",
      title: "What layer settings work for a virtual twilight?",
      tocLabel: "Layer settings",
      body: () => (
        <>
          <ComparisonTable
            caption="Starting settings for a day to dusk layer stack (adjust by eye)"
            columns={["Layer", "Blend mode", "Opacity", "Notes"]}
            rows={[
              ["New sky (Sky Replacement output)", "Normal", "100%", "Lighting Mode: Multiply for darker scenes, Screen for lighter"],
              ["Darken house (Curves)", "Normal", "100%", "Masked to everything except the sky"],
              ["Cool shadows (Photo Filter, cooling)", "Normal", "30 to 50%", "Same mask as the Curves layer"],
              ["Window glow", "Overlay or Soft Light", "50 to 80%", "Warm orange-yellow fill in the window selection"],
              ["Lamp hot spots", "Linear Dodge (Add)", "40 to 70%", "Small, soft brush near visible lamps"],
              ["Fixture glows", "Linear Dodge (Add) or Screen", "50 to 80%", "Only on fixtures that exist"],
              ["Light spill", "Soft Light or Screen", "10 to 25%", "Large soft brush below windows and fixtures"],
              ["Final contrast (Curves)", "Normal", "100%", "Gentle S-curve; check it doesn't crush the eaves"],
            ]}
          />
          <p>
            The sky sets the color story. A real dusk sky moves from warm near the horizon to deep blue overhead, which is
            the civil twilight look the National Weather Service describes in its{" "}
            <Ext href={NWS_TWILIGHT}>definitions of twilight</Ext>. Pick a sky whose warm side is on the same side as the
            light on the house, and keep it believable: a purple-and-pink sunset over a north-facing house in December
            looks wrong even to buyers who can&apos;t say why. The glossary entries on{" "}
            <SiteLink href="/glossary#day-to-dusk">day-to-dusk</SiteLink> and{" "}
            <SiteLink href="/glossary#blue-hour">blue hour</SiteLink> cover the terms.
          </p>
        </>
      ),
    },
    {
      id: "believable",
      title: "How do you make a day to dusk edit look real?",
      tocLabel: "Making it believable",
      body: () => (
        <>
          <p>The edits that give a virtual twilight away are predictable:</p>
          <ul>
            <li>
              <strong>Hard sun shadows.</strong> Dusk light is soft. Lighten or paint out strong cast shadows from trees and
              eaves, or start from an overcast frame.
            </li>
            <li>
              <strong>Uniform window color.</strong> Real rooms glow unevenly: brighter near lamps, darker in corners and
              hallways. Vary the glow.
            </li>
            <li>
              <strong>No light falling anywhere.</strong> A lit window with no spill onto the sill, wall or lawn looks pasted
              on.
            </li>
            <li>
              <strong>A bright, sunny ground.</strong> If the lawn and driveway are as bright as noon, the darkening layer
              isn&apos;t doing enough.
            </li>
            <li>
              <strong>Halos around the roofline and trees.</strong> Check edges at 100% and refine the sky mask with the Sky
              Brush or a layer mask.
            </li>
          </ul>
          <ComparisonTable
            caption="Real twilight vs day to dusk edit"
            columns={["", "Real twilight shoot", "Day to dusk in Photoshop"]}
            rows={[
              ["When you shoot", "A narrow window after sunset", "Any daytime exterior"],
              ["Weather risk", "High; a cloudy evening can cancel it", "Low"],
              ["Editing time", "Blending brackets", "Longer: sky, masks and hand-painted light"],
              ["Look", "Real glow and reflections", "Depends on the editor's skill"],
              ["Best for", "Luxury homes, pools, landscape lighting", "Standard listings, tight timelines"],
            ]}
          />
          <p>
            If you shoot real twilights, the free{" "}
            <SiteLink href="/tools/twilight-photo-time-calculator">twilight photo time calculator</SiteLink> gives sunset
            and blue hour for any address and date.
          </p>
        </>
      ),
    },
    {
      id: "rules",
      title: "Is a virtual twilight allowed on the MLS?",
      tocLabel: "MLS and disclosure",
      body: () => (
        <>
          <p>
            Usually, with disclosure. Rules vary by MLS, and some have tightened. California Regional MLS, for example,
            put new rules for digitally altered images into effect on January 1, 2026: its{" "}
            <Ext href={CRMLS_ALTERED}>digitally altered images FAQ</Ext> says altered photos must be labeled, the unaltered
            version must appear right before or after the altered one, and you can&apos;t add, remove or modify any real
            part of the property. Lighting and color corrections are allowed when they don&apos;t change how the property is
            represented, and CRMLS advises disclosing when you&apos;re unsure.
          </p>
          <p>
            For day to dusk work, that means: only light fixtures that exist, don&apos;t add landscape lighting the house
            doesn&apos;t have, deliver the daytime original with the edit, and name the file and caption &quot;virtual
            twilight&quot;. The guide to <BlogLink slug="mls-photo-rules">MLS photo rules</BlogLink> covers other common
            restrictions.
          </p>
          <Callout tone="note" title="Check your own MLS">
            <p>
              This section is based on CRMLS&apos;s published FAQ, checked December 16, 2026. Your MLS and state may have
              different rules. It isn&apos;t legal advice; the agent is responsible for what goes on the listing.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "selling",
      title: "How should you sell and deliver virtual twilights?",
      tocLabel: "Selling the add-on",
      body: () => (
        <>
          <p>
            Most photographers sell a virtual twilight per image <BlogLink slug="how-to-upsell-real-estate-agents">as an add-on</BlogLink>, usually for the front exterior and sometimes
            the backyard. Price it by your editing time, or by an outsourcing cost plus margin if you send it out; the
            guide to <BlogLink slug="outsourcing-real-estate-photo-editing">outsourcing real estate photo editing</BlogLink>{" "}
            covers handing these off.
          </p>
          <ProductCallout title="Offer virtual twilight as an add-on agents can tick" href="/how-it-works">
            <p>
              In ShootPortal, add &quot;Virtual twilight (per image)&quot; to your service catalog so agents can add it when
              they request the shoot and see it on the instant estimate. Deliver the edit and the daytime original in the
              same branded gallery. The edit itself happens in Photoshop: ShootPortal&apos;s browser editor doesn&apos;t
              replace skies.
            </p>
          </ProductCallout>
          <p>
            More on <BlogLink slug="how-to-deliver-real-estate-photos">delivering listing media</BlogLink> is on the{" "}
            <SiteLink href="/photo-video-delivery-software">photo and video delivery</SiteLink> page.
          </p>
          <KeyTakeaways
            items={[
              <>Shoot the base frame from a tripod with every light on, in soft light if you can.</>,
              <>Sky Replacement first, then darken and cool the house on a mask.</>,
              <>Warm window glow, real fixtures only, and light spill are what sell the effect.</>,
              <>Label it as virtual twilight and deliver the daytime original alongside it.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How long does a day to dusk edit take in Photoshop?",
      answerText:
        "It depends on the house and on how much of the layer stack you reuse. Complex homes with many windows, trees along the roofline or a pool take longer. Selecting window glass and painting fixture light are usually the slowest steps, so a saved layer stack saves the most time.",
      answer: (
        <p>
          It depends on the house and on how much of the layer stack you reuse. Complex homes with many windows, trees
          along the roofline or a pool take longer. Selecting window glass and painting fixture light are usually the
          slowest steps, so a saved layer stack saves the most time.
        </p>
      ),
    },
    {
      question: "Can I save a day to dusk edit as a Photoshop action?",
      answerText:
        "Partly. You can record the layer stack (adjustment layers, blend modes, empty glow layers) as an action or save it as a template file. The window selections and fixture glows are different on every house, so they stay manual.",
      answer: (
        <p>
          Partly. You can record the layer stack (adjustment layers, blend modes, empty glow layers) as an action or save
          it as a template file. The window selections and fixture glows are different on every house, so they stay manual.
        </p>
      ),
    },
    {
      question: "Can you do a day to dusk edit in Lightroom?",
      answerText:
        "Not fully. Lightroom can darken and cool the house and warm the windows with masks, but it can't replace the sky. You need Photoshop's Sky Replacement or another editor for that step.",
      answer: (
        <p>
          Not fully. <BlogLink slug="how-to-edit-real-estate-photos-lightroom">Lightroom</BlogLink> can darken and cool the house and warm the windows with masks, but it can&apos;t replace the
          sky. You need Photoshop&apos;s <Ext href={ADOBE_SKY}>Sky Replacement</Ext> or another editor for that step; see{" "}
          <BlogLink slug="sky-replacement-real-estate">how to replace a sky in real estate photos</BlogLink>.
        </p>
      ),
    },
    {
      question: "Do I need to disclose a virtual twilight?",
      answerText:
        "Often, yes. CRMLS, for example, requires altered images to be labeled and the unaltered version shown next to them. Check your MLS rules, and label virtual twilights clearly when you deliver them.",
      answer: (
        <p>
          Often, yes. CRMLS, for example, requires altered images to be labeled and the unaltered version shown next to
          them (<Ext href={CRMLS_ALTERED}>CRMLS</Ext>). Check your MLS rules, and label virtual twilights clearly when you
          deliver them.
        </p>
      ),
    },
    {
      question: "What color should the windows be in a virtual twilight?",
      answerText:
        "A warm orange-yellow similar to tungsten or warm LED bulbs, brighter near lamps and darker in corners. Avoid pure orange or one flat color across every window.",
      answer: (
        <p>
          A warm orange-yellow similar to tungsten or warm LED bulbs, brighter near lamps and darker in corners. Avoid pure
          orange or one flat color across every window.
        </p>
      ),
    },
  ],
  related: ["twilight-real-estate-photography", "sky-replacement-real-estate", "window-pull-photoshop"],
  cta: {
    title: "Sell the twilight add-on and deliver it with the listing.",
    body: "Agents tick the virtual twilight add-on in the instant estimate, and the edit goes out with the daytime original in a branded gallery that unlocks downloads when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

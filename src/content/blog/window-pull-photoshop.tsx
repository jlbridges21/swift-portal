import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, SiteLink, Steps } from "@/components/blog/article-parts";
import { ChecklistCard } from "@/components/blog/business-diagrams";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";

// Official Adobe Photoshop help pages (checked December 16, 2026).
const ADOBE_MASKS = "https://helpx.adobe.com/photoshop/using/masking-layers.html";
const ADOBE_AUTO_ALIGN =
  "https://helpx.adobe.com/photoshop/desktop/create-manage-layers/create-layer-compositions/align-image-layers.html";
const ADOBE_REFINE_EDGES =
  "https://helpx.adobe.com/photoshop/desktop/make-selections/refine-modify-selections/refine-and-soften-selection-edges.html";
const ADOBE_MATCH_COLOR =
  "https://helpx.adobe.com/photoshop/desktop/adjust-color/selective-color-adjustments/match-color-of-two-layers-in-the-same-image.html";

export const article: BlogArticle = {
  slug: "window-pull-photoshop",
  title: "Window Pull Photoshop Tutorial: 7 Steps for Real Estate Photos",
  seoTitle: "Window Pull Photoshop Tutorial: 7 Steps for Real Estate",
  description:
    "A window pull in Photoshop masks a darker window exposure over the room so the view outside shows. Follow 7 steps with masks, edge refining and color fixes.",
  excerpt:
    "How to do a window pull in Photoshop for real estate photos: shoot a darker window frame (with or without flash), stack and align the layers, mask the windows, refine the edges, match color and brightness, and avoid the mistakes that make a view look pasted on.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "window pull photoshop",
  secondaryKeywords: [
    "window pull real estate photography",
    "how to do a window pull",
    "window pull tutorial",
    "real estate window masking",
    "blown out windows real estate photos",
    "window pull flash",
  ],
  readingMinutes: 7,
  cover: {
    variant: "layers",
    tint: "indigo",
    label: "Editing Guide",
    alt: "Illustration of two image layers with a window shape masked between them on an indigo background",
  },
  quickAnswer: {
    heading: "How do you do a window pull in Photoshop?",
    points: [
      <>
        <strong>Shoot a window frame on site:</strong> a darker exposure (often with flash) from the same tripod
        position that shows the view outside.
      </>,
      <>
        <strong>Stack the room and window frames as layers,</strong> window on top, and auto-align if anything moved.
      </>,
      <>
        <strong>Add a black layer mask</strong> to the window layer and paint or select the glass back in.
      </>,
      <>
        <strong>Refine and blend the edges</strong> so there are no halos on the frames and mullions.
      </>,
      <>
        <strong>Match brightness and color:</strong> the view should be a little brighter than the room, never darker
        than it would look in person.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        A <strong>window pull in Photoshop</strong> is a composite: you place a darker exposure of the window on a
        layer above the room exposure and mask it so only the glass shows, which brings back the view that the room
        exposure blew out. The result is a bright room with a clear, believable view outside.
      </p>
      <p>
        The <SiteLink href="/glossary#window-pull">window pull</SiteLink> glossary entry has the one-line definition.
        This window pull Photoshop tutorial covers what to shoot on site, seven steps using layer masks, edge refining
        and color matching, and the mistakes that give a window pull away. It is the same masking skill used in{" "}
        <BlogLink slug="flambient-photography">flambient photography</BlogLink>, applied to the windows.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-to-shoot",
      title: "What do you need to shoot for a window pull?",
      tocLabel: "What to shoot",
      body: () => (
        <>
          <p>
            Everything starts on site. A window pull needs at least two frames from the same <BlogLink slug="best-tripod-real-estate-photography">locked-off tripod</BlogLink>
            position: the room exposure and a window exposure. You have two options for the window frame.
          </p>
          <ComparisonTable
            caption="Two ways to shoot the window frame"
            columns={["Method", "How", "Best for"]}
            rows={[
              [
                "Darker ambient exposure",
                "Underexpose by 2 to 4 stops until the view outside looks right. Part of an HDR bracket often works.",
                "Simple pulls, small windows, when you don't carry flash",
              ],
              [
                "Flash window frame",
                "Expose for the outside, then add a bounced or direct flash to light the frames, sills and blinds.",
                "Large windows, sliders, rooms where the frames go black in the dark exposure",
              ],
            ]}
          />
          <p>
            The <BlogLink slug="best-flash-real-estate-photography">flash frame</BlogLink> looks more natural because the window frames and the wall around them are lit, not just
            the view. Keep the camera, focus and zoom identical between frames, and fire the shutter with a remote or a
            timer. The guide on{" "}
            <BlogLink slug="how-to-photograph-real-estate">how to photograph real estate</BlogLink> covers the tripod
            routine.
          </p>
        </>
      ),
    },
    {
      id: "steps",
      title: "How do you do a window pull step by step?",
      tocLabel: "The 7 steps",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Make matching base edits",
                body: "In Lightroom or Camera Raw, apply the same lens corrections and the same vertical correction to the room and window frames so they line up exactly.",
              },
              {
                title: "Open both frames as layers",
                body: "In Lightroom Classic, select both and choose Edit In > Open as Layers in Photoshop. Put the window frame on top.",
              },
              {
                title: "Align the layers if needed",
                body: "If the tripod moved, select both layers and use Edit > Auto-Align Layers. Lock the room layer as the reference.",
              },
              {
                title: "Add a black (hide all) mask to the window layer",
                body: "Alt-click (Option-click) the Add Layer Mask button. The window layer disappears and you paint it back only where you want it.",
              },
              {
                title: "Select the glass and fill the mask with white",
                body: "Use the Object Selection, Quick Selection or Polygonal Lasso tool on the panes, then fill the selection on the mask with white. Straight-edged windows are fastest with the Polygonal Lasso.",
              },
              {
                title: "Refine the edges",
                body: "Open Select and Mask on the mask, or feather it slightly, so the transition at frames and mullions is clean without a halo.",
              },
              {
                title: "Match brightness and color",
                body: "Clip a Curves or Levels adjustment to the window layer to set brightness, and fix any color shift with a clipped Color Balance layer or Match Color.",
              },
            ]}
          />
          <p>
            Adobe&apos;s help pages cover each tool in detail: <Ext href={ADOBE_MASKS}>masking layers</Ext>,{" "}
            <Ext href={ADOBE_AUTO_ALIGN}>auto-aligning image layers</Ext>,{" "}
            <Ext href={ADOBE_REFINE_EDGES}>refining selection edges</Ext> (including the Smooth, Feather, Contrast and
            Shift Edge sliders) and{" "}
            <Ext href={ADOBE_MATCH_COLOR}>matching color between layers</Ext>.
          </p>
        </>
      ),
    },
    {
      id: "edges-color",
      title: "How do you make a window pull look natural?",
      tocLabel: "Making it look natural",
      body: () => (
        <>
          <p>
            A good window pull is one nobody notices. Three things decide it: brightness, color and edges.
          </p>
          <ul>
            <li>
              <strong>Brightness:</strong> in person, the view outside is brighter than the room. Keep it that way. A
              view as dark as the interior, or darker, is the most common giveaway.
            </li>
            <li>
              <strong>Color:</strong> the window frame is often cooler (daylight) than the room (warm bulbs). Warm the
              window layer slightly, or neutralize both, so the light reads as one scene. Match Color&apos;s Neutralize
              option can remove a cast from the target layer.
            </li>
            <li>
              <strong>Edges:</strong> zoom to 100% and check every frame edge, mullion and blind. Shift Edge in Select
              and Mask pulls the mask in by a pixel or two if a bright line shows; a soft brush on the mask fixes
              small spots.
            </li>
          </ul>
          <Callout tone="tip" title="Blinds and screens">
            <p>
              Window screens and partly open blinds make masking slow. Raise the blinds fully or close them to the same
              level in every room, and ask whether screens can come off the main view windows before you shoot. The
              checklist on{" "}
              <BlogLink slug="how-to-prepare-home-for-real-estate-photos">how to prepare a home for real estate photos</BlogLink>{" "}
              includes both.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "mistakes",
      title: "What are the most common window pull mistakes?",
      tocLabel: "Common mistakes",
      body: (ctx) => (
        <>
          <ChecklistCard
            groups={[
              {
                title: "Shooting mistakes",
                items: [
                  "Tripod moved between frames, so the layers don't line up",
                  "Window frame too dark: view looks like a night sky at noon",
                  "Flash reflected in the glass",
                  "Blinds at different heights in each frame",
                ],
              },
              {
                title: "Editing mistakes",
                items: [
                  "Bright halo around frames and mullions",
                  "View darker than the room, so it looks pasted on",
                  "Window color much cooler than the room",
                  "Different views in two windows of the same room",
                ],
              },
            ]}
          />
          <p>
            If you edit in Lightroom first, keep the window layer&apos;s edits simple there and do the blending in
            Photoshop. The full Lightroom routine, including masking skies and syncing settings, is in{" "}
            <BlogLink slug="how-to-edit-real-estate-photos-lightroom">how to edit real estate photos in Lightroom</BlogLink>.
          </p>
          <ProductCallout title="Save the window pulls for the hero rooms, merge the rest in the browser">
            <p>
              A window pull is a layers job, so do it in Photoshop. ShootPortal&apos;s{" "}
              <SiteLink href="/real-estate-photo-editor">real estate photo editor</SiteLink> doesn&apos;t composite
              layers. Where it saves time is the rest of the set: merge 2 to 9 HDR brackets with auto-align and
              deghosting, copy one edit across the set (up to 200 photos per session), and save it back to the listing&apos;s project for delivery.
            </p>
          </ProductCallout>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Deliver your finished set with full-size and MLS-size downloads"
            body={
              <>
                Upload the edited photos to the listing&apos;s project and the agent downloads both sizes from one
                branded link, unlocked when the balance is paid if you choose.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is a window pull in real estate photography?",
      answerText:
        "A window pull is an editing technique that blends a darker exposure of a window, where the view outside is properly exposed, into a brighter room exposure using a layer mask. It shows the view instead of a blown-out white window.",
      answer: (
        <p>
          A window pull is an editing technique that blends a darker exposure of a window, where the view outside is
          properly exposed, into a brighter room exposure using a layer mask. It shows the view instead of a blown-out
          white window.
        </p>
      ),
    },
    {
      question: "Do you need a flash for a window pull?",
      answerText:
        "No. A darker ambient exposure, often one frame of your HDR bracket, works for many windows. A flash frame looks more natural on large windows and sliders because it lights the frames and sills, which go dark in an ambient-only exposure.",
      answer: (
        <p>
          No. A darker ambient exposure, often one frame of your HDR bracket, works for many windows. A flash frame looks
          more natural on large windows and sliders because it lights the frames and sills, which go dark in an
          ambient-only exposure.
        </p>
      ),
    },
    {
      question: "Can you do a window pull in Lightroom?",
      answerText:
        "Not a true one. Lightroom can mask and darken a bright window, but it can't blend in a second exposure. For a real window pull, open the frames as layers in Photoshop and mask the window layer.",
      answer: (
        <p>
          Not a true one. Lightroom can mask and darken a bright window, but it can&apos;t blend in a second exposure.
          For a real window pull, open the frames as layers in Photoshop and mask the window layer.
        </p>
      ),
    },
    {
      question: "How long does a window pull take?",
      answerText:
        "It depends on the window. A plain rectangular window with a clean frame can take a few minutes; a wall of sliders with mullions, screens or blinds takes much longer. Time your own edits before you decide which rooms get a pull.",
      answer: (
        <p>
          It depends on the window. A plain rectangular window with a clean frame can take a few minutes; a wall of
          sliders with mullions, screens or blinds takes much longer. <BlogLink slug="outsourcing-real-estate-photo-editing">Time your own edits</BlogLink> before you decide which rooms
          get a pull.
        </p>
      ),
    },
    {
      question: "Is a window pull the same as HDR?",
      answerText:
        "No. HDR merges a bracket automatically across the whole frame, while a window pull hand-masks a single darker frame into only the windows. Many photographers merge HDR for the room and still do a window pull for the view.",
      answer: (
        <p>
          No. <BlogLink slug="hdr-real-estate-photography">HDR</BlogLink> merges a bracket automatically across the
          whole frame, while a window pull hand-masks a single darker frame into only the windows. Many photographers
          merge HDR for the room and still do a window pull for the view.
        </p>
      ),
    },
  ],
  related: ["flambient-photography", "how-to-edit-real-estate-photos-lightroom", "hdr-real-estate-photography"],
  cta: {
    title: "Spend your editing time on the hero rooms, not on delivery.",
    body: "Upload the finished set to the listing's project and the agent gets a branded gallery with full-size and MLS-size downloads that can unlock when the balance is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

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

const MINI4_DOWNLOADS = "https://www.dji.com/mini-4-pro/downloads";
const AIR3S_DOWNLOADS = "https://www.dji.com/air-3s/downloads";
const MINI4_SPECS = "https://www.dji.com/mini-4-pro/specs";
const AIR3S_SPECS = "https://www.dji.com/air-3s/specs";
const RESOLVE = "https://www.blackmagicdesign.com/products/davinciresolve";

export const article: BlogArticle = {
  slug: "color-grade-dji-d-log",
  title: "D-Log M color grading: how to grade DJI footage with free LUTs",
  seoTitle: "D-Log M Color Grading: Free DJI LUT and 7-Step Workflow",
  description:
    "DJI posts a free D-Log M to Rec.709 LUT for each drone, and DaVinci Resolve's free version grades it well. Follow the 7-step workflow and fix common problems.",
  excerpt:
    "A practical D-Log M color grading workflow for DJI drone footage: where to download DJI's free official LUT, why you correct exposure and white balance before the LUT, a node order for DaVinci Resolve's free version, how to use the LUT in other editors, a natural look for real estate, fixes for noise, banding and clipped skies, and export settings for delivery.",
  category: "drone-flying",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-01",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "d-log m color grading",
  secondaryKeywords: [
    "d-log m lut",
    "dji d-log m to rec709 lut",
    "how to color grade dji footage",
    "d-log m davinci resolve",
    "dji mini 4 pro lut",
    "dji air 3s lut",
    "free dji luts",
    "grade drone footage",
  ],
  readingMinutes: 7,
  cover: {
    variant: "layers",
    tint: "rose",
    label: "Editing Guide",
    alt: "Illustration of stacked editing layers on a rose background",
  },
  quickAnswer: {
    heading: "How do you color grade D-Log M?",
    points: [
      <>
        <strong>Download DJI&apos;s free D-Log M to Rec.709 LUT</strong> from your drone&apos;s downloads page on dji.com.
      </>,
      <>
        <strong>Correct first:</strong> set exposure and white balance on a node or layer before the LUT.
      </>,
      <>
        <strong>Apply the LUT</strong> to convert the flat log image to normal contrast and color.
      </>,
      <>
        <strong>Then shape the look:</strong> gentle contrast, sky and greens, saturation, after the LUT.
      </>,
      <>
        <strong>Export H.264 or H.265 in Rec.709</strong> for clients and the web.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>D-Log M color grading</strong> comes down to three moves: fix exposure and white balance first, apply
        DJI&apos;s free D-Log M to Rec.709 LUT to restore normal contrast and color, then shape the final look after the LUT.
        DaVinci Resolve&apos;s free version does all of it, and so does any editor that accepts .cube LUT files.
      </p>
      <p>
        D-Log M is the 10-bit flat profile on <BlogLink slug="best-drone-for-real-estate-photography">drones such as the DJI Mini 4 Pro and Air 3S</BlogLink>. It records a gray, low-contrast
        image so the bright sky and the shaded side of a building both keep detail, which you then bring back in the edit.
        This guide gives you the free LUT, a step-by-step workflow you can repeat on every job, a natural look for real
        estate, and fixes for the problems that show up most. If you haven&apos;t shot in D-Log M yet, start with the{" "}
        <BlogLink slug="dji-video-settings">DJI camera settings for video</BlogLink>.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-is-d-log-m",
      title: "What is D-Log M, and why does it look washed out?",
      tocLabel: "What D-Log M is",
      body: () => (
        <>
          <p>
            D-Log M is a log color mode: it stores brightness on a flattened curve so more of the scene&apos;s range fits in
            the file. The <Ext href={MINI4_SPECS}>Mini 4 Pro spec sheet</Ext> lists D-Log M as 10-bit 4:2:0 in H.265, and
            the <Ext href={AIR3S_SPECS}>Air 3S</Ext> records it in 10-bit too. Ten bits gives 1,024 levels per channel
            instead of 256 in 8-bit, which is why log footage can be pushed in the grade without breaking into bands.
          </p>
          <p>
            The flat look is normal. It&apos;s not meant to be watched; it&apos;s meant to be converted. Note that D-Log M
            is a different profile from the full D-Log on DJI&apos;s larger cinema cameras, so use the LUT made for D-Log M,
            not one for D-Log.
          </p>
        </>
      ),
    },
    {
      id: "free-lut",
      title: "Where do you get the free DJI D-Log M LUT?",
      tocLabel: "The free DJI LUT",
      body: () => (
        <>
          <p>
            DJI publishes an official conversion LUT for each D-Log M drone, free, on the model&apos;s downloads page. It
            comes as a .cube file in Mac and Windows versions.
          </p>
          <ComparisonTable
            caption="Official DJI D-Log M LUTs (dji.com downloads pages, checked December 16, 2026)"
            columns={["Drone", "File name on DJI's site", "Format"]}
            rows={[
              ["DJI Mini 4 Pro", "DJI Mini 4 Pro D-Log M to Rec.709 (v1.0)", ".cube, Mac and Windows"],
              ["DJI Air 3S", "DJI Air 3s DJI D-Log M to Rec.709 (v1.0)", ".cube, Mac and Windows"],
            ]}
            note={
              <>
                Sources: <Ext href={MINI4_DOWNLOADS}>Mini 4 Pro downloads</Ext>,{" "}
                <Ext href={AIR3S_DOWNLOADS}>Air 3S downloads</Ext>. Other D-Log M models have their own LUT on their
                downloads page.
              </>
            }
          />
          <p>
            The official LUT is a technical conversion: it maps log to standard Rec.709 contrast and color. It&apos;s not a
            creative look, which is good. You get a neutral, accurate starting point, and you add style on top. Creative LUTs
            from third parties can work too, but they&apos;re usually built for a specific exposure, so put them after your
            corrections and dial their strength down.
          </p>
        </>
      ),
    },
    {
      id: "workflow",
      title: "How do you color grade D-Log M step by step?",
      tocLabel: "Step-by-step workflow",
      body: () => (
        <>
          <p>
            This order works in DaVinci Resolve, which Blackmagic offers as a free version alongside the paid Studio
            edition (<Ext href={RESOLVE}>Blackmagic Design</Ext>). In Resolve each step is a serial node; in other editors,
            stack adjustment layers or effects in the same order.
          </p>
          <Steps
            items={[
              {
                title: "Set up the project for Rec.709",
                body: (
                  <>
                    Use the default color science and a Rec.709 Gamma 2.4 output for standard delivery. If playback of H.265
                    clips stutters, generate optimized media or proxies first.
                  </>
                ),
              },
              {
                title: "Node 1: exposure",
                body: (
                  <>
                    Before the LUT, nudge exposure (Offset or Gain) so the brightest detail you want sits just below white.
                    The LUT expects a properly exposed log image; feeding it a dark one crushes the shadows.
                  </>
                ),
              },
              {
                title: "Node 2: white balance",
                body: (
                  <>
                    Neutralize white trim, concrete or a cloud with the temperature and tint controls. Correcting before the
                    LUT keeps the conversion clean.
                  </>
                ),
              },
              {
                title: "Node 3: the DJI LUT",
                body: (
                  <>
                    Apply the D-Log M to Rec.709 LUT for your drone. The image should now look like normal video with good
                    contrast.
                  </>
                ),
              },
              {
                title: "Node 4: contrast and saturation",
                body: (
                  <>
                    Small moves only. A gentle S-curve and a little saturation are usually enough after the LUT.
                  </>
                ),
              },
              {
                title: "Node 5: sky and greens",
                body: (
                  <>
                    Use a qualifier or hue-versus-saturation curve to deepen a pale sky or calm yellow-green grass without
                    touching the house.
                  </>
                ),
              },
              {
                title: "Copy the grade across the shoot, then check each clip",
                body: (
                  <>
                    Clips from the same flight usually share one grade. Paste it to all, then trim exposure clip by clip where
                    the light changed.
                  </>
                ),
              },
            ]}
          />
          <Callout tone="tip" title="Grade on a calibrated screen if you can">
            <p>
              Agents will watch on phones and laptops. A quick check of your export on a phone catches skies that look fine on
              your monitor but too cyan everywhere else.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "real-estate-look",
      title: "What look works for real estate drone footage?",
      tocLabel: "A real estate look",
      body: () => (
        <>
          <p>
            Listing video should look like a clear day at the property, not a movie poster. Buyers should recognize the house
            when they arrive. Aim for:
          </p>
          <ul>
            <li>
              <strong>Neutral whites.</strong> Trim, siding and roofs read as their real color. Warmth belongs to golden hour
              footage, not midday.
            </li>
            <li>
              <strong>Believable greens.</strong> Lawns can be healthy but not neon. Pull saturation back if grass glows.
            </li>
            <li>
              <strong>Blue sky without cyan.</strong> Deepen it a little; push it too far and it turns teal and noisy.
            </li>
            <li>
              <strong>A match with the ground camera.</strong> If interiors were shot on a <BlogLink slug="best-camera-for-real-estate-photography">mirrorless camera</BlogLink>, grade one
              exterior from each camera side by side until the house color matches.
            </li>
          </ul>
          <p>
            Many MLS systems and portals have rules about what an edited listing image may change; the same caution applies
            to video. Don&apos;t <BlogLink slug="sky-replacement-real-estate">replace a gray sky</BlogLink> with a fake one or hide permanent features without the agent knowing.
            See <BlogLink slug="mls-photo-rules">MLS photo rules</BlogLink> for the details.
          </p>
        </>
      ),
    },
    {
      id: "problems",
      title: "How do you fix common D-Log M problems?",
      tocLabel: "Fixing problems",
      body: () => (
        <>
          <ComparisonTable
            caption="Common D-Log M grading problems and fixes"
            columns={["Problem", "Likely cause", "Fix"]}
            rows={[
              ["Noisy shadows", "Underexposed in the field or ISO above 100", "Light noise reduction before the LUT; expose brighter next time"],
              ["Banding in the sky", "Heavy grading, or 8-bit Normal footage treated like log", "Confirm the clip is 10-bit D-Log M; ease off sky saturation"],
              ["Clipped highlights after the LUT", "Exposure not brought down before the LUT", "Lower exposure on the node before the LUT"],
              ["Orange or green cast", "White balance left on auto in the field", "Correct on node 2; lock white balance next shoot"],
              ["Clips don't match", "Light changed between flights", "Shot-match to a reference clip, then trim exposure"],
            ]}
          />
          <p>
            Most of these start in the field. A locked white balance, ISO 100 and a sensible ND filter save more time than
            any node. Our guide to the <BlogLink slug="best-nd-filters-drone">best ND filters for drones</BlogLink> covers the
            gear side.
          </p>
        </>
      ),
    },
    {
      id: "export-deliver",
      title: "How should you export and deliver graded drone video?",
      tocLabel: "Export and delivery",
      body: () => (
        <>
          <p>
            Export in Rec.709 as H.264 for the widest compatibility, or H.265 for smaller files at the same quality. Keep the
            frame rate you shot at. A 4K master for the agent and a lighter 1080p copy for quick sharing covers most requests;
            add a vertical cut if they post <BlogLink slug="real-estate-reels-vertical-video">Reels</BlogLink>.
          </p>
          <p>
            Big masters take a while to upload. Estimate it before you promise a delivery time with the{" "}
            <SiteLink href="/tools/video-upload-time-calculator">video upload time calculator</SiteLink>, and see{" "}
            <BlogLink slug="how-to-send-large-video-files-to-clients">how to send large video files to clients</BlogLink>{" "}
            for the options.
          </p>
          <ProductCallout title="Get the grade approved before the final export" href="/how-it-works">
            <p>
              Post the graded cut to a ShootPortal project. The agent comments on exact timestamps (&quot;sky too blue
              here&quot;), you upload the next version to the same review thread, and the master unlocks for download when
              the job is paid and delivered. MP4 and MOV files up to 5 GB each upload with resume.
            </p>
          </ProductCallout>
          <p>
            More on the review side is on the{" "}
            <SiteLink href="/video-review-approval-software">video review and approval software</SiteLink> page.
          </p>
          <KeyTakeaways
            items={[
              <>DJI&apos;s D-Log M to Rec.709 LUT is free on each drone&apos;s downloads page.</>,
              <>Exposure and white balance go before the LUT; the look goes after it.</>,
              <>Keep real estate grades neutral and recognizable.</>,
              <>Most grading problems are fixed in the field with ISO 100, ND filters and locked white balance.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is there an official LUT for D-Log M?",
      answerText:
        "Yes. DJI posts a free D-Log M to Rec.709 LUT, as a .cube file for Mac and Windows, on the downloads page for each D-Log M drone, such as the Mini 4 Pro and Air 3S.",
      answer: (
        <p>
          Yes. DJI posts a free D-Log M to Rec.709 LUT, as a .cube file for Mac and Windows, on the downloads page for each
          D-Log M drone, such as the <Ext href={MINI4_DOWNLOADS}>Mini 4 Pro</Ext> and{" "}
          <Ext href={AIR3S_DOWNLOADS}>Air 3S</Ext>.
        </p>
      ),
    },
    {
      question: "Do I need DaVinci Resolve Studio to grade D-Log M?",
      answerText:
        "No. The free version of DaVinci Resolve applies .cube LUTs and has the color tools this workflow uses. Blackmagic sells Studio separately for extra features. Premiere Pro and Final Cut Pro can also apply the DJI LUT.",
      answer: (
        <p>
          No. The free version of <Ext href={RESOLVE}>DaVinci Resolve</Ext> applies .cube LUTs and has the color tools this
          workflow uses. Blackmagic sells Studio separately for extra features. Premiere Pro and Final Cut Pro can also apply
          the DJI LUT.
        </p>
      ),
    },
    {
      question: "Should I correct before or after the LUT?",
      answerText:
        "Correct exposure and white balance before the LUT, because the conversion LUT expects a properly exposed log image. Do creative adjustments such as contrast, saturation and sky color after the LUT.",
      answer: (
        <p>
          Correct exposure and white balance before the LUT, because the conversion LUT expects a properly exposed log image.
          Do creative adjustments such as contrast, saturation and sky color after the LUT.
        </p>
      ),
    },
    {
      question: "Why does my D-Log M footage look noisy after grading?",
      answerText:
        "Usually because it was underexposed or shot above base ISO, then brightened in the edit. Expose D-Log M as bright as you can without clipping important highlights, keep ISO at 100 in daylight, and add light noise reduction before the LUT.",
      answer: (
        <p>
          Usually because it was underexposed or shot above base ISO, then brightened in the edit. Expose D-Log M as bright as
          you can without clipping important highlights, keep ISO at 100 in daylight, and add light noise reduction before
          the LUT.
        </p>
      ),
    },
    {
      question: "Is D-Log M better than HLG for grading?",
      answerText:
        "For a standard Rec.709 delivery, D-Log M is the usual choice because DJI provides a conversion LUT and it grades predictably. HLG is meant for HDR delivery to HDR screens.",
      answer: (
        <p>
          For a standard Rec.709 delivery, D-Log M is the usual choice because DJI provides a conversion LUT and it grades
          predictably. HLG is meant for HDR delivery to HDR screens.
        </p>
      ),
    },
  ],
  related: ["dji-video-settings", "real-estate-video-editing-software", "how-to-send-large-video-files-to-clients"],
  cta: {
    title: "Graded and exported. Now get sign-off and get paid.",
    body: "Share the cut for timestamped feedback, post revisions in the same thread, and release the master for download when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

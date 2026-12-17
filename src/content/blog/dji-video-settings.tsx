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

const MINI4_SPECS = "https://www.dji.com/mini-4-pro/specs";
const AIR3S_SPECS = "https://www.dji.com/air-3s/specs";
const AIR3S_ND = "https://store.dji.com/product/dji-air-3s-nd-filters-set";
const MINI4_DOWNLOADS = "https://www.dji.com/mini-4-pro/downloads";
const ECFR_107_29 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.29";

export const article: BlogArticle = {
  slug: "dji-video-settings",
  title: "Best DJI camera settings for video: frame rate, shutter, D-Log M and ND",
  seoTitle: "DJI Camera Settings for Video: Frame Rate, Shutter, ND",
  description:
    "Shoot DJI video in 4K at 24 or 30 fps with the shutter at double the frame rate and ISO 100, using ND filters to get there. See settings for each situation.",
  excerpt:
    "The DJI camera settings that make drone video look smooth and gradeable: which frame rate to pick, the 180-degree shutter rule, ISO limits in D-Log M, Normal vs HLG vs D-Log M, H.264 vs H.265, white balance and which ND filter to use, with a settings table for real estate exteriors, slow reveals and twilight.",
  category: "drone-flying",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-29",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "dji camera settings for video",
  secondaryKeywords: [
    "best dji video settings",
    "dji mini 4 pro video settings",
    "dji air 3s video settings",
    "drone shutter speed for video",
    "180 degree rule drone",
    "d-log m settings",
    "dji nd filter guide",
    "drone video frame rate",
  ],
  readingMinutes: 8,
  cover: {
    variant: "checklist",
    tint: "indigo",
    label: "Settings Guide",
    alt: "Illustration of a settings checklist card on an indigo background",
  },
  quickAnswer: {
    heading: "What are the best DJI video settings?",
    points: [
      <>
        <strong>Resolution and frame rate:</strong> 4K at 24, 25 or 30 fps for normal motion; 4K at 60 fps or higher when
        you plan to slow it down.
      </>,
      <>
        <strong>Shutter:</strong> about double the frame rate (1/50 at 24 or 25 fps, 1/60 at 30, 1/120 at 60).
      </>,
      <>
        <strong>ISO:</strong> 100 in daylight. Use an ND filter, not ISO or a faster shutter, to control brightness.
      </>,
      <>
        <strong>Color:</strong> D-Log M (10-bit) if you&apos;ll color grade; Normal if the clip goes out unedited.
      </>,
      <>
        <strong>Locked white balance</strong> (around 5600K in sun) and manual exposure, so the shot doesn&apos;t shift
        mid-move.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The best <strong>DJI camera settings for video</strong> are 4K at 24, 25 or 30 fps, a shutter speed about double the
        frame rate, ISO 100, locked white balance, and an ND filter to bring the exposure into range. Record in D-Log M if
        you&apos;ll color grade, or in Normal color if the footage goes to the client as shot.
      </p>
      <p>
        Most DJI camera drones, such as the Mini 4 Pro and Air 3S, have a single fixed aperture, so you can&apos;t stop
        down like you would on a ground camera. That leaves shutter, ISO and ND filters as your only exposure controls, and
        it&apos;s why auto settings that look fine for stills produce choppy, flickery video. This guide covers each setting,
        the reasons behind it, and a table you can copy for real estate exteriors, slow reveals and twilight. For the ground
        camera side of a listing shoot, see{" "}
        <BlogLink slug="real-estate-photography-camera-settings">real estate photography camera settings</BlogLink>.
      </p>
    </>
  ),
  sections: [
    {
      id: "frame-rate",
      title: "What frame rate should you use for DJI drone video?",
      tocLabel: "Frame rate",
      body: () => (
        <>
          <p>
            Pick the frame rate for how the clip will play back, not the highest number in the menu.
          </p>
          <ul>
            <li>
              <strong>24 fps</strong> gives the familiar film look and is the safe default for <BlogLink slug="real-estate-video-shot-list">listing videos</BlogLink> and brand
              films.
            </li>
            <li>
              <strong>30 fps</strong> looks a touch smoother and matches most social and web video. Use 25 fps if you
              deliver to PAL regions.
            </li>
            <li>
              <strong>48, 50 or 60 fps</strong> lets you slow a clip to half speed on a 24 or 30 fps timeline, which smooths
              out bumpy wind or a fast pass.
            </li>
            <li>
              <strong>100 or 120 fps</strong> is for real slow motion. The <Ext href={MINI4_SPECS}>Mini 4 Pro</Ext> records
              4K at up to 100 fps and the <Ext href={AIR3S_SPECS}>Air 3S</Ext> at up to 120 fps, both as slow-motion modes.
            </li>
          </ul>
          <p>
            Keep one frame rate per project where you can. Mixing 24 and 30 fps clips on one timeline creates stutter that no
            grade will fix.
          </p>
        </>
      ),
    },
    {
      id: "shutter",
      title: "What shutter speed should you use? The 180-degree rule",
      tocLabel: "Shutter speed",
      body: () => (
        <>
          <p>
            The 180-degree rule sets the shutter at about double the frame rate. That adds just enough motion blur for
            movement to look natural. DJI&apos;s own <Ext href={AIR3S_ND}>Air 3S ND filter page</Ext> explains it as
            exposure time equals shutter angle divided by frame rate times 360, so 24 fps at 180 degrees is 1/48 second,
            which you round to the nearest available setting.
          </p>
          <ComparisonTable
            caption="Shutter speed for each frame rate (180-degree rule)"
            columns={["Frame rate", "Ideal shutter", "Closest common setting"]}
            rows={[
              ["24 fps", "1/48", "1/50"],
              ["25 fps", "1/50", "1/50"],
              ["30 fps", "1/60", "1/60"],
              ["50 fps", "1/100", "1/100"],
              ["60 fps", "1/120", "1/120"],
              ["100 or 120 fps", "1/200 or 1/240", "1/200 or 1/240"],
            ]}
          />
          <p>
            In bright sun, auto exposure on a fixed-aperture drone will push the shutter to 1/1000 or faster. Each frame is
            then razor sharp, and the result looks jittery, especially in trees, water and anything passing the frame. You
            can stretch the rule a little (a 1/100 shutter at 30 fps is still fine), but past about four times the frame rate
            the stutter shows.
          </p>
        </>
      ),
    },
    {
      id: "iso",
      title: "What ISO should you use for drone video?",
      tocLabel: "ISO",
      body: () => (
        <>
          <p>
            Use the lowest ISO, 100, whenever there&apos;s enough light. Small drone sensors get noisy fast, and noise in log
            footage gets worse once you add contrast in the grade.
          </p>
          <p>
            Log and HDR modes also cap the ISO. The <Ext href={MINI4_SPECS}>Mini 4 Pro spec sheet</Ext> lists ISO 100 to 6400
            for Normal video but 100 to 1600 in D-Log M and HLG, with a separate Night mode that goes to 12800. The{" "}
            <Ext href={AIR3S_SPECS}>Air 3S</Ext> lists 100 to 12800 in Normal and 100 to 3200 in D-Log M and HLG. If you
            find yourself at the D-Log M ceiling at dusk, the footage will be noisy whatever you do in the edit.
          </p>
        </>
      ),
    },
    {
      id: "color-profile",
      title: "Should you shoot D-Log M, HLG or Normal?",
      tocLabel: "D-Log M vs HLG vs Normal",
      body: () => (
        <>
          <ComparisonTable
            caption="DJI color modes compared (Mini 4 Pro and Air 3S spec sheets)"
            columns={["Mode", "What it is", "Use it when"]}
            rows={[
              [
                "Normal",
                "Finished-looking color and contrast; 8-bit on Mini 4 Pro, 10-bit with H.265 at 4K on Air 3S",
                "The clip goes to the client unedited or with light trims",
              ],
              ["HLG", "10-bit high dynamic range for HDR screens", "You deliver HDR video and know it will be watched on HDR displays"],
              [
                "D-Log M",
                "10-bit flat log profile that keeps highlight and shadow detail for grading",
                "You color grade, match drone and ground footage, or shoot bright sky with dark shade",
              ],
            ]}
            note={
              <>
                Sources: <Ext href={MINI4_SPECS}>DJI Mini 4 Pro specs</Ext>, <Ext href={AIR3S_SPECS}>DJI Air 3S specs</Ext>.
              </>
            }
          />
          <p>
            D-Log M looks flat and gray straight out of the drone. That&apos;s intended: it keeps more room to recover the
            sky and the shaded side of a house. It also means every clip needs at least a conversion LUT, and DJI publishes a
            free D-Log M to Rec.709 LUT on each model&apos;s <Ext href={MINI4_DOWNLOADS}>downloads page</Ext>. The full
            workflow is in <BlogLink slug="color-grade-dji-d-log">how to color grade DJI D-Log M footage</BlogLink>.
          </p>
          <p>
            Exposing D-Log M: keep the brightest part you care about (white trim, the sky near the sun) just below clipping
            on the histogram. Log footage that&apos;s underexposed gets noisy when you lift it.
          </p>
        </>
      ),
    },
    {
      id: "codec-bitrate",
      title: "Should you record in H.264 or H.265?",
      tocLabel: "H.264 vs H.265",
      body: () => (
        <>
          <p>
            Use H.265 for 10-bit modes. On the <Ext href={MINI4_SPECS}>Mini 4 Pro</Ext>, D-Log M, HLG and 4K at 100 fps are
            H.265 only, and the maximum bitrate is 150 Mbps. On the <Ext href={AIR3S_SPECS}>Air 3S</Ext>, all 4K recording is
            H.265, with a peak bitrate of 130 Mbps. H.265 packs more quality into the same bitrate but asks more of your
            editing computer; if playback stutters, <BlogLink slug="real-estate-video-editing-software">make proxies in your editor</BlogLink>.
          </p>
          <p>
            H.264 is fine for 8-bit Normal clips that go straight out. Either way, those bitrates fill storage fast: at 150
            Mbps, a minute of footage is a little over 1 GB, so carry a fast, large microSD card.
          </p>
        </>
      ),
    },
    {
      id: "nd-filters",
      title: "Which ND filter should you use?",
      tocLabel: "ND filters",
      body: () => (
        <>
          <p>
            ND filters cut light so you can hold ISO 100 and the 180-degree shutter in daylight. Each doubling of the ND
            number is one stop: ND8 is 3 stops, ND16 is 4, ND32 is 5, ND64 is 6, ND128 is 7 and ND256 is 8. DJI sells
            model-specific sets, for example ND8, ND32 and ND128 for the <Ext href={AIR3S_ND}>Air 3S</Ext>.
          </p>
          <Steps
            items={[
              {
                title: "Set ISO 100 and your target shutter",
                body: <>For example 30 fps at 1/60, with no filter on.</>,
              },
              {
                title: "Read where auto exposure wants the shutter",
                body: (
                  <>
                    If the meter wants 1/1000 to hit a good exposure, you&apos;re 4 stops too bright (1/60 to 1/120 to 1/250
                    to 1/500 to 1/1000).
                  </>
                ),
              },
              {
                title: "Fit the filter with that many stops",
                body: <>Four stops means ND16. Between two filters, pick the stronger one and adjust shutter slightly.</>,
              },
              {
                title: "Re-check when the light changes",
                body: <>A cloud bank or a turn from front light to back light can swing two stops. Swap filters between flights.</>,
              },
            ]}
          />
          <p>
            As a starting point in midday sun, many pilots end up around ND32 to ND64 at 24 or 30 fps, and lighter filters in
            the morning and late afternoon. Our guide to the <BlogLink slug="best-nd-filters-drone">best ND filters for
            drones</BlogLink> compares sets.
          </p>
        </>
      ),
    },
    {
      id: "settings-table",
      title: "What settings should you use for each situation?",
      tocLabel: "Settings by situation",
      body: () => (
        <>
          <ComparisonTable
            caption="Starting DJI video settings by situation (adjust for your light and model)"
            columns={["Situation", "Frame rate", "Shutter", "ISO", "Color", "ND"]}
            rows={[
              ["Listing exterior, midday sun", "24 or 30 fps", "1/50 or 1/60", "100", "D-Log M or Normal", "ND32 to ND64"],
              ["Slow reveal or orbit", "60 fps (slow to 50%)", "1/120", "100", "D-Log M", "ND16 to ND32"],
              ["Overcast or golden hour", "24 or 30 fps", "1/50 or 1/60", "100", "D-Log M", "None to ND8"],
              ["Fast fly-by", "60 fps", "1/120", "100", "Normal or D-Log M", "ND16 to ND32"],
              ["Twilight", "24 or 30 fps", "1/50 or 1/60", "Raise as needed", "Normal (Night mode for more ISO)", "None"],
            ]}
          />
          <p>
            Lock white balance for every shot: around 5600K in sun, a little higher in shade or overcast. Auto white balance
            drifts as the drone turns from sky to rooftops, and that color shift is hard to fix in post. Use manual exposure
            for the same reason, and fly in your controller&apos;s smoother flight mode for slow, even moves.
          </p>
          <Callout tone="warning" title="Twilight flights have their own rules">
            <p>
              Part 107 flights <BlogLink slug="part-107-night-flying-rules">during civil twilight or at night</BlogLink> need anti-collision lighting visible for at least 3
              statute miles, under <Ext href={ECFR_107_29}>14 CFR 107.29</Ext>. Check the eCFR for the current text before
              you plan a dusk shoot. For more on drone moves that use these settings, see{" "}
              <BlogLink slug="cinematic-drone-shots">cinematic drone shots</BlogLink>.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "delivery",
      title: "How do you deliver DJI video to clients?",
      tocLabel: "Delivering the video",
      body: () => (
        <>
          <p>
            A two-minute 4K listing video exported at a high bitrate can easily be a few gigabytes. Before you promise a
            same-day turnaround, check how long the upload will take on your connection with the{" "}
            <SiteLink href="/tools/video-upload-time-calculator">video upload time calculator</SiteLink>, and read{" "}
            <BlogLink slug="how-to-send-large-video-files-to-clients">how to send large video files to clients</BlogLink>{" "}
            for the options.
          </p>
          <ProductCallout title="Send the cut for review, then deliver it when it's paid" href="/how-it-works">
            <p>
              In ShootPortal, upload MP4 or MOV files up to 5 GB each with resumable uploads. Agents leave comments pinned to
              a timestamp, you post the next version in the same thread, and the final file unlocks for download when the
              project is paid and delivered.
            </p>
          </ProductCallout>
          <p>
            More on that workflow is on the{" "}
            <SiteLink href="/video-review-approval-software">video review and approval software</SiteLink> page.
          </p>
          <KeyTakeaways
            items={[
              <>4K at 24, 25 or 30 fps; 60 fps or more only when you&apos;ll slow it down.</>,
              <>Shutter about double the frame rate, ISO 100, and ND filters to make it work in daylight.</>,
              <>D-Log M in H.265 if you grade; Normal if the clip goes out as shot.</>,
              <>Lock white balance and exposure so nothing shifts mid-move.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is 4K 30fps or 4K 60fps better for drone video?",
      answerText:
        "Use 4K 30fps (or 24fps) for footage that plays at normal speed, with a 1/60 shutter. Use 4K 60fps only when you plan to slow clips to half speed on a 30fps timeline, and set the shutter to 1/120.",
      answer: (
        <p>
          Use 4K 30fps (or 24fps) for footage that plays at normal speed, with a 1/60 shutter. Use 4K 60fps only when you plan
          to slow clips to half speed on a 30fps timeline, and set the shutter to 1/120.
        </p>
      ),
    },
    {
      question: "Do I need ND filters on a DJI drone?",
      answerText:
        "For daylight video, yes. DJI's consumer drones like the Mini 4 Pro and Air 3S have a fixed aperture, so without ND filters the only way to avoid overexposure is a very fast shutter, which makes motion look choppy.",
      answer: (
        <p>
          For daylight video, yes. DJI&apos;s consumer drones like the <Ext href={MINI4_SPECS}>Mini 4 Pro</Ext> and Air 3S
          have a fixed aperture, so without ND filters the only way to avoid overexposure is a very fast shutter, which makes
          motion look choppy.
        </p>
      ),
    },
    {
      question: "What ISO is D-Log M on the Mini 4 Pro?",
      answerText:
        "DJI's spec sheet lists ISO 100 to 1600 for D-Log M and HLG video on the Mini 4 Pro, compared with 100 to 6400 in Normal. Shoot it at ISO 100 whenever the light allows.",
      answer: (
        <p>
          DJI&apos;s <Ext href={MINI4_SPECS}>spec sheet</Ext> lists ISO 100 to 1600 for D-Log M and HLG video on the Mini 4
          Pro, compared with 100 to 6400 in Normal. Shoot it at ISO 100 whenever the light allows.
        </p>
      ),
    },
    {
      question: "Should I use auto settings for drone video?",
      answerText:
        "Not for client work. Auto exposure speeds up the shutter in bright light and auto white balance drifts as the drone turns, so footage flickers or shifts color mid-shot. Set exposure and white balance manually and use ND filters.",
      answer: (
        <p>
          Not for client work. Auto exposure speeds up the shutter in bright light and auto white balance drifts as the drone
          turns, so footage flickers or shifts color mid-shot. Set exposure and white balance manually and use ND filters.
        </p>
      ),
    },
    {
      question: "Is D-Log M worth it for real estate video?",
      answerText:
        "Usually, if you edit. D-Log M keeps more detail in bright skies and shaded walls, which helps when you match aerials to interior footage. If clips go to the agent unedited, Normal color saves time.",
      answer: (
        <p>
          Usually, if you edit. D-Log M keeps more detail in bright skies and shaded walls, which helps when you match aerials
          to interior footage. If clips go to the agent unedited, Normal color saves time.
        </p>
      ),
    },
  ],
  related: ["color-grade-dji-d-log", "best-nd-filters-drone", "real-estate-photography-camera-settings"],
  cta: {
    title: "Shot it right. Now get it approved and paid.",
    body: "Upload the cut, let the agent comment on exact timestamps, post the revision in the same thread, and release the full-quality download when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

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

// Manufacturer spec pages and manuals (checked December 16, 2026).
const CANON_R6III_SPECS = "https://www.canon.co.uk/cameras/eos-r6-mark-iii/specifications/";
const CANON_R6III_MANUAL = "https://cam.start.canon/en/C022/manual/html/UG-10_Custom_0030.html";
const NIKON_Z6III_BKT = "https://onlinemanual.nikonimglib.com/z6III/en/psm_auto_bracketing_161.html";
const NIKON_Z5II_MODE_M = "https://onlinemanual.nikonimglib.com/z5II/en/csme_auto_bracketing_mode_m_255.html";
const SONY_A7IV_BRACKET = "https://helpguide.sony.net/ilc/2110/v1/en/contents/TP1000616641.html";
const FUJI_XT5_SPECS = "https://www.fujifilm-x.com/en-us/products/cameras/x-t5/specifications/";
// Diffraction explainer.
const CIC_DIFFRACTION = "https://www.cambridgeincolour.com/tutorials/diffraction-photography.htm";

export const article: BlogArticle = {
  slug: "real-estate-photography-camera-settings",
  title: "Real Estate Photography Camera Settings: Aperture, ISO, Bracketing and White Balance",
  seoTitle: "Real Estate Photography Camera Settings: A Cheat Sheet",
  description:
    "Canon's R6 Mark III brackets 2 to 7 frames at up to ±3 EV, per Canon's manual. Get the aperture, ISO, white balance and AEB settings for listing interiors.",
  excerpt:
    "The settings most real estate photographers use for interiors and exteriors, and why: aperture around f/8, the lowest native ISO, shutter speed set by the bracket, locked white balance, RAW files, auto exposure bracketing on Canon, Nikon, Sony and Fujifilm, a 2-second timer, and focus that doesn't drift between frames.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "real estate photography camera settings",
  secondaryKeywords: [
    "best camera settings for real estate photography",
    "real estate photography settings",
    "aperture for real estate photography",
    "iso for real estate photography",
    "white balance real estate photography",
    "aeb settings real estate photography",
    "interior photography camera settings",
  ],
  readingMinutes: 7,
  cover: {
    variant: "checklist",
    tint: "indigo",
    label: "Settings Guide",
    alt: "Illustration of a checklist on an indigo background",
  },
  quickAnswer: {
    heading: "What camera settings should you use for real estate photography?",
    points: [
      <>
        <strong>Aperture f/7.1 to f/11</strong> (f/8 is a common default) for front-to-back sharpness without much
        diffraction softening.
      </>,
      <>
        <strong>ISO at the lowest native setting, usually 100</strong>, and no higher than about 400 on a tripod.
      </>,
      <>
        <strong>Shutter speed set by the bracket:</strong> the camera varies it across 3 to 5 or more frames.
      </>,
      <>
        <strong>RAW files and a locked white balance</strong> (a fixed Kelvin value or daylight), so color matches
        across frames.
      </>,
      <>
        <strong>Tripod, 2-second timer or remote, and manual focus</strong> after focusing once, so brackets line up.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The standard <strong>real estate photography camera settings</strong> for interiors are manual or aperture
        priority mode, an aperture between f/7.1 and f/11, ISO 100 to 400, RAW files, a fixed white balance, auto
        exposure bracketing (AEB), and a tripod with a 2-second timer. The shutter speed is whatever each bracket needs.
      </p>
      <p>
        These ranges are common practice, not rules, and the reasons behind each one matter more than the exact numbers.
        Feature details for Canon, Nikon, Sony and Fujifilm come from each maker&apos;s spec page or online manual, linked
        where they appear.
      </p>
    </>
  ),
  sections: [
    {
      id: "cheat-sheet",
      title: "What are the best camera settings for real estate photography?",
      tocLabel: "Cheat sheet",
      body: () => (
        <>
          <ComparisonTable
            caption="Real estate photography camera settings at a glance"
            columns={["Setting", "Interiors (bracketed)", "Exteriors (daylight)", "Why"]}
            rows={[
              ["Mode", "Manual (M) or aperture priority (A/Av)", "Same", "Aperture stays fixed while the bracket changes shutter speed"],
              ["Aperture", "f/7.1 to f/11", "f/8 to f/11", "Enough depth of field for a whole room"],
              ["ISO", "100 (up to 400 if needed)", "100", "Cleanest files; the tripod handles slow shutter speeds"],
              ["Shutter speed", "Varies by bracket", "Varies by bracket", "Exposure is controlled by time, not ISO"],
              ["White balance", "Fixed: daylight or a Kelvin value", "Daylight", "Identical color in every frame of the bracket"],
              ["File format", "RAW", "RAW", "Full latitude to correct color and recover highlights"],
              ["Bracketing", "3 to 5 frames, 1 to 2 EV apart", "3 frames if the sky is bright", "Covers windows and shadows"],
              ["Drive", "2-second timer or remote", "Same", "No shake from pressing the button"],
              ["Focus", "Focus once, then switch to manual", "Same", "Focus can't shift between brackets"],
            ]}
          />
          <p>
            The rest of this guide explains each line. If you light rooms with <BlogLink slug="best-flash-real-estate-photography">flash</BlogLink> instead of, or as well as,
            bracketing, the guide to <BlogLink slug="flambient-photography">flambient photography</BlogLink> covers the
            flash side. Still choosing gear? See the{" "}
            <BlogLink slug="best-camera-for-real-estate-photography">best camera for real estate photography</BlogLink>{" "}
            and the <BlogLink slug="best-lens-for-real-estate-photography">best lens for real estate photography</BlogLink>,
            or start with the overview of{" "}
            <BlogLink slug="how-to-photograph-real-estate">how to photograph real estate</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "aperture",
      title: "What aperture should you use for real estate photos?",
      tocLabel: "Aperture",
      body: () => (
        <>
          <p>
            An ultra-wide lens already has a lot of depth of field, so f/7.1 to f/11 keeps everything from the nearest
            countertop to the far wall acceptably sharp. Most photographers start at f/8 and only go to f/11 when there is
            something close to the lens.
          </p>
          <p>
            Going further, to f/16 or f/22, costs sharpness. Light spreads as it passes through a small opening, an
            effect called diffraction. As{" "}
            <Ext href={CIC_DIFFRACTION}>Cambridge in Colour&apos;s guide to lens diffraction</Ext> explains, it sets a
            resolution limit that more megapixels can&apos;t get around, and it becomes visible sooner on sensors with
            smaller pixels. For listing photos viewed on a phone, f/11 is still fine; f/22 usually isn&apos;t worth it.
          </p>
        </>
      ),
    },
    {
      id: "iso-shutter",
      title: "What ISO and shutter speed should you use?",
      tocLabel: "ISO and shutter speed",
      body: () => (
        <>
          <p>
            Use the camera&apos;s lowest native ISO, which is ISO 100 on most current bodies (for example, the{" "}
            <Ext href={CANON_R6III_SPECS}>Canon EOS R6 Mark III spec sheet</Ext> lists a normal range starting at ISO
            100). Low ISO gives the cleanest shadows, which matters when you brighten dark corners in editing. Raise it to
            200 or 400 only when the longest bracket would otherwise take many seconds, or when something in the room
            moves, like a ceiling fan you couldn&apos;t turn off.
          </p>
          <p>
            Shutter speed is not something you set per photo. On a tripod the bracket changes it for you: the darkest
            frame might be a fraction of a second and the brightest a second or more. That&apos;s why ISO stays fixed.
          </p>
          <Callout tone="warning" title="Auto ISO can change what the bracket varies">
            <p>
              Sony&apos;s <Ext href={SONY_A7IV_BRACKET}>a7 IV Help Guide</Ext> notes that in manual mode with ISO AUTO,
              bracketing changes the ISO instead of the shutter speed. Nikon has a similar control: Custom Setting e6
              chooses what varies in mode M, and with auto ISO on the camera varies ISO (
              <Ext href={NIKON_Z5II_MODE_M}>Z5II manual</Ext>). Turn auto ISO off for brackets.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "white-balance-raw",
      title: "What white balance and file format should you use?",
      tocLabel: "White balance and RAW",
      body: () => (
        <>
          <p>
            Shoot <SiteLink href="/glossary#raw-file">RAW files</SiteLink>. They hold more highlight and shadow detail
            than JPEGs, and they let you set white balance precisely afterward, which matters in rooms lit by both cool
            daylight and warm bulbs.
          </p>
          <p>
            Even with RAW, lock the <SiteLink href="/glossary#white-balance">white balance</SiteLink> in camera to
            daylight or a fixed Kelvin value instead of auto. Auto white balance can pick a slightly different value for
            each frame of a bracket, which makes merges blotchy and forces you to sync settings by hand. A fixed value
            gives every frame and every room the same starting point. <BlogLink slug="how-to-edit-real-estate-photos-lightroom">Correct the final color in editing</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "aeb",
      title: "How do you set up auto exposure bracketing (AEB)?",
      tocLabel: "Bracketing setup",
      body: () => (
        <>
          <p>
            Auto exposure bracketing takes a series of exposures with one press. For most interiors, 3 frames at 2 EV
            apart or 5 frames at 1 to 2 EV apart is enough. The guide to{" "}
            <BlogLink slug="hdr-real-estate-photography">HDR real estate photography</BlogLink> covers spacing and when
            to add frames. Each brand puts the setting in a different place.
          </p>
          <ComparisonTable
            caption="Where to find auto exposure bracketing, by brand"
            columns={["Brand", "Example body", "Frames and steps (maker's docs)", "Where to set it"]}
            rows={[
              [
                "Canon",
                "EOS R6 Mark III",
                <span key="c">
                  2, 3, 5 or 7 frames (<Ext href={CANON_R6III_MANUAL}>manual</Ext>), up to ±3 EV in 1/3 or 1/2 stops
                </span>,
                "AEB in the shooting menu; frame count under Custom Functions, Number of bracketed shots",
              ],
              [
                "Nikon",
                "Z6III",
                <span key="n">
                  3, 5, 7 or 9 frames, 0.3 to 3 EV; max 5 at 2 EV or more (<Ext href={NIKON_Z6III_BKT}>manual</Ext>)
                </span>,
                "Photo shooting menu, Auto bracketing",
              ],
              [
                "Sony",
                "a7 IV",
                "Shot count and EV step selectable in camera",
                "Drive mode, Cont. Bracket or Single Bracket; Bracket Settings for the self-timer",
              ],
              [
                "Fujifilm",
                "X-T5",
                <span key="f">
                  2, 3, 5, 7 or 9 frames, 1/3 EV steps up to ±3 EV (<Ext href={FUJI_XT5_SPECS}>specs</Ext>)
                </span>,
                "Drive mode, AE bracketing (BKT)",
              ],
            ]}
          />
          <Steps
            items={[
              {
                title: "Set the base exposure",
                body: <>In manual, pick the aperture and ISO, then a shutter speed that exposes the room&apos;s midtones correctly.</>,
              },
              {
                title: "Choose frames and spacing",
                body: <>Start with 5 frames at 1 EV or 3 frames at 2 EV. Add range for bright windows.</>,
              },
              {
                title: "Set the order",
                body: <>Most bodies let you change the sequence. Any order works, but keep it the same so files are easy to group.</>,
              },
              {
                title: "Pair it with the timer",
                body: <>Use the 2-second self-timer or a remote so the whole sequence fires hands-off.</>,
              },
              {
                title: "Check the darkest and brightest frames",
                body: <>The darkest should show detail outside the window; the brightest, detail in the darkest corner.</>,
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "tripod-timer-focus",
      title: "How do you keep brackets sharp and aligned?",
      tocLabel: "Tripod, timer and focus",
      body: () => (
        <>
          <p>
            Brackets only merge cleanly if every frame lines up. Three habits make that happen.
          </p>
          <ul>
            <li>
              <strong>A sturdy <BlogLink slug="best-tripod-real-estate-photography">tripod</BlogLink></strong>, with the center column down where possible, on a floor that isn&apos;t
              bouncing under your feet.
            </li>
            <li>
              <strong>A 2-second timer or a remote.</strong> Canon lists a 2-second self-timer with remote on the{" "}
              <Ext href={CANON_R6III_SPECS}>R6 Mark III</Ext>, Fujifilm a 10 or 2-second timer on the{" "}
              <Ext href={FUJI_XT5_SPECS}>X-T5</Ext>, and Sony&apos;s Help Guide says to turn on the self-timer during
              bracketing under Bracket Settings. Many photographers use the phone app or a cable release instead.
            </li>
            <li>
              <strong>Focus once, then switch to manual focus.</strong> Focus about a third of the way into the room,
              then lock it. Autofocus can hunt differently in dark and bright frames and leave one slightly off.
            </li>
          </ul>
          <ProductCallout title="Merge the brackets where the listing lives">
            <p>
              ShootPortal&apos;s <SiteLink href="/real-estate-photo-editor">real estate photo editor</SiteLink> merges 2 to 9
              bracketed shots into HDR with auto-align and deghosting, opens RAW files such as CR3, NEF, ARW and RAF by
              editing the full-size image the camera stores in the file, and keeps the RAW original. Copy adjustments
              across the set, then deliver from the same project.
            </p>
          </ProductCallout>
          <KeyTakeaways
            items={[
              <>Aperture f/7.1 to f/11; f/8 is a safe default.</>,
              <>ISO 100 when possible, 400 at most, with auto ISO off for brackets.</>,
              <>Let the bracket set the shutter speed: 3 to 5 frames, 1 to 2 EV apart.</>,
              <>RAW plus a fixed white balance for consistent color.</>,
              <>Tripod, 2-second timer or remote, and manual focus after focusing once.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best aperture for real estate photography?",
      answerText:
        "f/8 is a common default, within a range of about f/7.1 to f/11. That gives enough depth of field for a whole room with an ultra-wide lens, while avoiding the softening from diffraction that becomes visible at very small apertures like f/16 and f/22.",
      answer: (
        <p>
          f/8 is a common default, within a range of about f/7.1 to f/11. That gives enough depth of field for a whole
          room with an ultra-wide lens, while avoiding the softening from diffraction that becomes visible at very small
          apertures like f/16 and f/22.
        </p>
      ),
    },
    {
      question: "Should I shoot real estate in manual or aperture priority?",
      answerText:
        "Either works with bracketing. Manual gives the most consistent results room to room because nothing changes unless you change it. Aperture priority is faster when light varies a lot, since the camera sets the base shutter speed and the bracket works around it.",
      answer: (
        <p>
          Either works with bracketing. Manual gives the most consistent results room to room because nothing changes
          unless you change it. Aperture priority is faster when light varies a lot, since the camera sets the base
          shutter speed and the bracket works around it.
        </p>
      ),
    },
    {
      question: "How many brackets should I take for real estate interiors?",
      answerText:
        "Three to five is typical. Three frames 2 EV apart or five frames 1 to 2 EV apart cover most rooms. Very bright windows or dark rooms can need more range. Check that the darkest frame shows the view outside and the brightest shows detail in the darkest corner.",
      answer: (
        <p>
          Three to five is typical. Three frames 2 EV apart or five frames 1 to 2 EV apart cover most rooms. Very bright
          windows or dark rooms can need more range. Check that the darkest frame shows the view outside and the
          brightest shows detail in the darkest corner.
        </p>
      ),
    },
    {
      question: "What white balance should I use for real estate photos?",
      answerText:
        "Set a fixed white balance, such as daylight or a Kelvin value, rather than auto, so every frame in a bracket matches. Shoot RAW and correct the final color in editing so walls and ceilings look neutral.",
      answer: (
        <p>
          Set a fixed white balance, such as daylight or a Kelvin value, rather than auto, so every frame in a bracket
          matches. Shoot RAW and correct the final color in editing so walls and ceilings look neutral.
        </p>
      ),
    },
    {
      question: "Should I turn image stabilization off on a tripod?",
      answerText:
        "Check your camera and lens manual. Some manufacturers recommend turning stabilization off on a tripod and some systems detect a tripod automatically. If you see slight blur in long brackets on a tripod, test with stabilization off.",
      answer: (
        <p>
          Check your camera and lens manual. Some manufacturers recommend turning stabilization off on a tripod and some
          systems detect a tripod automatically. If you see slight blur in long brackets on a tripod, test with
          stabilization off.
        </p>
      ),
    },
  ],
  related: ["hdr-real-estate-photography", "flambient-photography", "best-camera-for-real-estate-photography"],
  cta: {
    title: "Merge tonight's brackets and send the gallery before morning.",
    body: "Open RAW files in the browser through the full-size JPEG inside each one, merge 2 to 9 brackets into HDR, and deliver full-size and MLS-size photos in a branded portal. ShootPortal takes 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

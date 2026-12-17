import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, SiteLink, Steps } from "@/components/blog/article-parts";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";

// Official help pages (checked December 16, 2026).
const ADOBE_HDR_MERGE =
  "https://helpx.adobe.com/lightroom-classic/desktop/process-and-develop-photos/hdr-photo-merge.html";
const PHOTOMATIX = "https://www.hdrsoft.com/";

export const article: BlogArticle = {
  slug: "hdr-real-estate-photography",
  title: "HDR Real Estate Photography: Brackets, EV Spacing and a Natural-Looking Merge",
  seoTitle: "HDR Real Estate Photography: Brackets, Merging, Natural Look",
  description:
    "Adobe says a ±2 EV bracket needs only 3 photos to merge into HDR. Learn bracket counts, shooting steps, merge options and how to avoid the overcooked look.",
  excerpt:
    "How HDR works for listing interiors: how many brackets to shoot and how far apart, a tripod routine that keeps frames aligned, merging in Lightroom, Photomatix or the ShootPortal editor, the edits that stop HDR looking gray and crunchy, and when flambient is the better choice.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "hdr real estate photography",
  secondaryKeywords: [
    "hdr photography real estate",
    "real estate hdr bracketing",
    "how many brackets for real estate photography",
    "hdr merge lightroom real estate",
    "bracketed exposures interior photography",
    "natural hdr real estate",
    "hdr vs flambient",
  ],
  readingMinutes: 8,
  cover: {
    variant: "layers",
    tint: "indigo",
    label: "Shooting Guide",
    alt: "Illustration of stacked image layers representing bracketed exposures on an indigo background",
  },
  quickAnswer: {
    heading: "How does HDR real estate photography work?",
    points: [
      <>
        <strong>Shoot 3 to 5 bracketed exposures of each frame</strong> from a tripod, 1 to 2 stops apart, so the
        windows and the darkest corners each get a usable exposure.
      </>,
      <>
        <strong>Adobe&apos;s Lightroom help says a ±2 EV bracket needs only three photos</strong> to merge into an HDR
        image.
      </>,
      <>
        <strong>Merge in Lightroom, Photomatix or a browser editor</strong> with alignment on, and deghosting only when
        something moved.
      </>,
      <>
        <strong>Edit for a natural look:</strong> white walls, real contrast, no halos around windows.
      </>,
      <>
        <strong>Choose flambient instead</strong> when color casts are strong or the client pays for a higher-end
        look.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>HDR real estate photography</strong> means taking several exposures of the same frame, from dark to
        bright, and merging them into one photo that shows both the view through the windows and the detail in the
        room. It is the fastest reliable way to handle the huge difference in brightness between a sunny window and a
        shaded interior, which is why most listing photographers learn it first.
      </p>
      <p>
        This guide covers how many brackets to shoot and how far apart, a shooting routine that keeps the frames lined
        up, three ways to merge them, the edits that keep HDR from looking gray and overcooked, and when{" "}
        <BlogLink slug="flambient-photography">flambient photography</BlogLink> is the better tool for the job.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-is-hdr",
      title: "What is HDR in real estate photography?",
      tocLabel: "What HDR is",
      body: () => (
        <>
          <p>
            HDR stands for high dynamic range. A camera sensor can hold detail across a limited range of brightness in
            one exposure. A typical living room on a sunny afternoon goes far beyond that: expose for the room and the
            windows blow out to white; expose for the windows and the room turns into shadow.
          </p>
          <p>
            <SiteLink href="/glossary#bracketing">Bracketing</SiteLink> solves this by recording the scene several times
            at different shutter speeds without moving the camera. Software then builds one image that takes the
            highlights from the dark frames and the shadows from the bright frames. The glossary entry on{" "}
            <SiteLink href="/glossary#hdr">HDR (high dynamic range)</SiteLink> has the short definition.
          </p>
          <p>
            For listings, HDR has three practical advantages: it needs no flash, it is quick on site, and it is easy to
            <BlogLink slug="outsourcing-real-estate-photo-editing">hand off to an editor</BlogLink> or an automated service because the input is simply a set of brackets. Its weakness is
            color. Light bouncing off a green lawn, wood floors or a painted wall tints the whole room, and merging does
            not remove that tint.
          </p>
        </>
      ),
    },
    {
      id: "brackets-ev-spacing",
      title: "How many brackets should you shoot, and how far apart?",
      tocLabel: "Brackets and EV spacing",
      body: () => (
        <>
          <p>
            The goal is coverage: your darkest frame should hold detail outside the brightest window, and your
            brightest frame should show the darkest corner with little noise. How many frames that takes depends on the
            scene, not on a magic number.
          </p>
          <p>
            Adobe&apos;s <Ext href={ADOBE_HDR_MERGE}>Lightroom Classic HDR photo merge help page</Ext> says a standard
            shooter using a ±2.0 bracket ideally needs only three photos to merge. Many real estate photographers shoot
            more frames than that for interiors with bright windows. The table shows common practice, not a rule.
          </p>
          <ComparisonTable
            caption="Common bracket setups for real estate interiors (practice ranges, not standards)"
            columns={["Setup", "Total range", "Good for", "Trade-off"]}
            rows={[
              ["3 frames at 2 EV", "4 stops", "Evenly lit rooms, overcast days, exteriors", "May not hold a sunlit window view"],
              ["5 frames at 1 EV", "4 stops", "Most interiors; smoother blends", "More files to manage"],
              ["5 frames at 2 EV", "8 stops", "Rooms with bright windows and dark corners", "Longest exposures can pick up motion"],
              ["7 frames at 1 to 2 EV", "6 to 12 stops", "Extreme contrast: window walls, dark wood, sun in frame", "Slow on site and in editing"],
            ]}
            note="Check your camera's auto exposure bracketing (AEB) menu: the frame counts and step sizes it offers vary by model."
          />
          <p>
            A simple way to check coverage on site: look at the histogram of your darkest frame (the window area should
            not be clipped) and your brightest frame (the shadows should sit well off the left edge). If either fails,
            widen the bracket.
          </p>
        </>
      ),
    },
    {
      id: "how-to-shoot",
      title: "How do you shoot HDR brackets for a listing?",
      tocLabel: "Shooting routine",
      body: () => (
        <>
          <p>
            Merging works best when the frames line up exactly and nothing changes between them except the shutter
            speed. This routine keeps it that way. For exact apertures, ISO and white balance, see the full guide to{" "}
            <BlogLink slug="real-estate-photography-camera-settings">real estate photography camera settings</BlogLink>.
          </p>
          <Steps
            items={[
              {
                title: "Set up on a tripod at about chest height",
                body: "Level the camera so verticals stay straight. Most interiors look natural with the camera roughly at the height of a light switch to chest height.",
              },
              {
                title: "Shoot RAW in manual or aperture priority with AEB",
                body: "Fix the aperture and ISO so only shutter speed changes between frames. Use your camera's lowest native ISO when the tripod allows long exposures.",
              },
              {
                title: "Lock white balance",
                body: "Auto white balance can shift between brackets. A fixed setting keeps the frames consistent and makes color correction one decision instead of five.",
              },
              {
                title: "Fire with a 2-second timer or a remote",
                body: "Pressing the shutter by hand shakes the camera on the slow frames. Many cameras can shoot a full bracket from one timer press.",
              },
              {
                title: "Decide on the room lights and keep the decision",
                body: "Lights on add warmth and life; lights off avoid mixed color. Either works, but don't switch lights between brackets of the same frame.",
              },
              {
                title: "Watch for motion",
                body: "Ceiling fans, trees outside, curtains and people walking past create ghosts. Turn fans off and wait for a still moment.",
              },
            ]}
          />
          <Callout tone="tip" title="Small rooms need the same discipline">
            <p>
              Bathrooms and laundry rooms often have the worst contrast: a bright window and no other light. See{" "}
              <BlogLink slug="how-to-photograph-small-rooms">how to photograph small rooms</BlogLink> for camera
              positions that work in tight spaces.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "how-to-merge",
      title: "How do you merge HDR brackets?",
      tocLabel: "Merging",
      body: () => (
        <>
          <p>
            Three common routes, from most control to least effort. All of them need well-shot brackets; none of them
            can rescue a frame that moved.
          </p>
          <h3>Lightroom Classic: Photo Merge HDR</h3>
          <p>
            Select the brackets and choose Photo &gt; Photo Merge &gt; HDR. According to{" "}
            <Ext href={ADOBE_HDR_MERGE}>Adobe&apos;s HDR photo merge help</Ext>, the merge preview lets you switch automatic
            alignment and automatic tone on or off, choose a deghost amount of None, Low, Medium or High (Adobe suggests trying Low
            first), and the merged result is saved as a DNG file you can edit like any RAW photo. Because the output
            stays a raw-style file, you keep wide latitude for highlights and white balance afterward.
          </p>
          <p>
            The full edit after the merge is in <BlogLink slug="how-to-edit-real-estate-photos-lightroom">how to edit real estate photos in Lightroom</BlogLink>.
          </p>
          <h3>Photomatix</h3>
          <p>
            <Ext href={PHOTOMATIX}>Photomatix Pro</Ext> is a dedicated HDR program. Its site lists merge presets
            designed for real estate interiors and batch HDR merging, which helps when you shoot many frames per
            listing. Check its current pricing page before buying; it also sells a Lightroom plugin for batch merges.
          </p>
          <p>
            Compare it with AI and human options in our guide to the <BlogLink slug="best-real-estate-photo-editing-software">best real estate photo editing software</BlogLink>.
          </p>
          <h3>A browser editor, such as the one built into ShootPortal</h3>
          <p>
            If you want the merge to happen where the listing is delivered, a browser editor saves the export and
            upload step. ShootPortal&apos;s editor is one example; its limits are listed below so you can decide
            whether it fits your workflow.
          </p>
          <ProductCallout title="Merge the brackets inside the listing's project, then deliver from the same place">
            <p>
              The <SiteLink href="/real-estate-photo-editor">real estate photo editor</SiteLink> in ShootPortal merges 2
              to 9 bracketed photos in the browser, with auto-align for handheld or drone frames and deghosting for
              things that moved. The merged photo is saved next to the brackets, which are left unchanged. It opens
              38 RAW formats, but RAW brackets merge from the full-size JPEG stored inside each file, so for
              heavy highlight recovery Lightroom&apos;s DNG merge holds more latitude. HEIC photos aren&apos;t supported.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "avoid-overcooked",
      title: "How do you keep HDR from looking overcooked?",
      tocLabel: "Avoiding the HDR look",
      body: () => (
        <>
          <p>
            The &quot;HDR look&quot; that agents dislike comes from pushing the merge too far: every shadow lifted, every
            highlight pulled down, and local contrast cranked until textures look crunchy. Buyers want the room to look
            the way it does when they walk in. These are the usual problems and fixes.
          </p>
          <ComparisonTable
            caption="Common HDR problems in listing photos and how to fix them"
            columns={["Problem", "What it looks like", "Fix"]}
            rows={[
              ["Flat, gray image", "Whites look dingy, no true blacks", "Set a real black point and white point; add global contrast back"],
              ["Halos", "Glowing outlines around windows and door frames", "Lower clarity and local contrast; mask the window area instead"],
              ["Color cast", "Green, yellow or blue tint on white walls and ceilings", "Correct white balance on a neutral wall, then desaturate the cast color locally"],
              ["Crunchy texture", "Grainy carpet, gritty walls", "Reduce texture and clarity sliders; check noise in the darkest areas"],
              ["Gray windows", "View looks foggy or flat", <>Do a <BlogLink slug="window-pull-photoshop">window pull</BlogLink> from the darkest bracket</>],
              ["Ghosting", "Doubled ceiling fan blades or trees", "Deghost, or shoot again with the fan off"],
            ]}
          />
          <p>
            A <SiteLink href="/glossary#window-pull">window pull</SiteLink> is the standard fix for gray or blown
            windows: mask the darkest bracket into the window area so the view looks clean. When casts are strong and
            hard to remove, that is usually the point where a flash frame (flambient) saves time overall.
          </p>
          <p>
            One test before you deliver: view the photo at the size a buyer will see it, on a phone. If the first thing
            you notice is the processing rather than the room, pull it back.
          </p>
        </>
      ),
    },
    {
      id: "hdr-vs-flambient",
      title: "HDR vs flambient: which should you use?",
      tocLabel: "HDR vs flambient",
      body: (ctx) => (
        <>
          <p>
            Both methods solve the same problem. HDR uses only the light in the room; flambient adds a flash frame for
            clean color and blends it with an ambient frame. Many photographers shoot HDR for standard listings and
            flambient for higher-priced work.
          </p>
          <ComparisonTable
            caption="HDR vs flambient for real estate interiors"
            columns={["", "HDR", "Flambient"]}
            rows={[
              ["Gear", <>Camera, <BlogLink slug="best-lens-for-real-estate-photography">wide lens</BlogLink>, tripod</>, "Same, plus a speedlight and spare batteries"],
              ["Time on site", "Faster: one bracket per frame", "Slower: ambient frames plus several flash pops"],
              ["Editing", "Merge, then correct", "Layer blending in Photoshop or a similar editor"],
              ["Color accuracy", "Picks up casts from walls, floors and lawns", "Flash gives neutral whites and cleaner color"],
              ["Window views", "Good with a wide bracket, often needs a window pull", "Flash frame helps balance windows"],
              ["Outsourcing", "Easy: send brackets", "Possible, but more files and instructions"],
              ["Best for", "Volume listings, quick turnarounds", <><BlogLink slug="luxury-real-estate-photography">Luxury listings</BlogLink>, rooms with strong color casts</>],
            ]}
          />
          <p>
            For the full method, gear and blending steps, read the guide to{" "}
            <BlogLink slug="flambient-photography">flambient photography</BlogLink>. If you shoot exteriors at dusk,
            the same bracketing skills carry over to{" "}
            <BlogLink slug="twilight-real-estate-photography">twilight real estate photography</BlogLink>.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Merge your next listing's brackets and deliver it from one project"
            body={
              <>
                Merge HDR brackets in the browser, copy the look to the whole set, and send the agent full-size and
                MLS-size downloads in a branded gallery.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How many brackets do you need for real estate HDR?",
      answerText:
        "Enough to cover the brightest window and the darkest corner. Adobe's Lightroom help says a ±2 EV bracket needs only three photos to merge, which suits evenly lit rooms. Many real estate photographers shoot 5 frames 1 to 2 stops apart for rooms with bright windows, and up to 7 for extreme contrast.",
      answer: (
        <p>
          Enough to cover the brightest window and the darkest corner. Adobe&apos;s Lightroom help says a ±2 EV bracket
          needs only three photos to merge, which suits evenly lit rooms. Many real estate photographers shoot 5 frames 1
          to 2 stops apart for rooms with bright windows, and up to 7 for extreme contrast.
        </p>
      ),
    },
    {
      question: "Can you shoot HDR real estate photos handheld?",
      answerText:
        "You can, if the camera shoots the bracket quickly and your merge software aligns frames, but a tripod gives sharper results and lets you use low ISO and slow shutter speeds. Handheld brackets also make window pulls and vertical correction harder because every frame is slightly different.",
      answer: (
        <p>
          You can, if the camera shoots the bracket quickly and your merge software aligns frames, but a tripod gives
          sharper results and lets you use low ISO and slow shutter speeds. Handheld brackets also make window pulls and
          vertical correction harder because every frame is slightly different.
        </p>
      ),
    },
    {
      question: "Should room lights be on or off for HDR?",
      answerText:
        "Either works. Lights on make a room feel warm and lived in but add mixed color temperatures to correct. Lights off give more even color but can look flat. Pick one approach per room and keep it the same across every bracket of that frame.",
      answer: (
        <p>
          Either works. Lights on make a room feel warm and lived in but add mixed color temperatures to correct. Lights
          off give more even color but can look flat. Pick one approach per room and keep it the same across every
          bracket of that frame.
        </p>
      ),
    },
    {
      question: "Why do my HDR real estate photos look gray?",
      answerText:
        "Usually because the merge lifted the shadows and lowered the highlights too far, leaving no true black or white. Set a black point and a white point, add global contrast back, and lower clarity. Gray windows need a window pull from the darkest bracket.",
      answer: (
        <p>
          Usually because the merge lifted the shadows and lowered the highlights too far, leaving no true black or
          white. Set a black point and a white point, add global contrast back, and lower clarity. Gray windows need a
          window pull from the darkest bracket.
        </p>
      ),
    },
    {
      question: "Is HDR or flambient better for real estate?",
      answerText:
        "HDR is faster on site and easier to outsource, so it suits volume listings. Flambient gives cleaner color and whiter walls but takes longer to shoot and edit, so it suits luxury listings and rooms with strong color casts. Many photographers offer both.",
      answer: (
        <p>
          HDR is faster on site and easier to outsource, so it suits volume listings. Flambient gives cleaner color and
          whiter walls but takes longer to shoot and edit, so it suits luxury listings and rooms with strong color casts.
          Many photographers offer both.
        </p>
      ),
    },
  ],
  related: ["flambient-photography", "real-estate-photography-camera-settings", "twilight-real-estate-photography"],
  cta: {
    title: "Merge, edit and deliver every listing from one project.",
    body: "Merge HDR brackets in the browser, copy your edit to the whole set, and deliver full-size and MLS-size downloads in a branded gallery that can unlock once the balance is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

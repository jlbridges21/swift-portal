import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  KeyTakeaways,
  PickGrid,
  SiteLink,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

// Manufacturer pages, prices and manuals (checked December 16, 2026).
const CANON_R6III = "https://www.usa.canon.com/shop/p/eos-r6-mark-iii";
const CANON_R6III_SPECS = "https://www.canon.co.uk/cameras/eos-r6-mark-iii/specifications/";
const CANON_R6III_MANUAL = "https://cam.start.canon/en/C022/manual/html/UG-10_Custom_0030.html";
const NIKON_Z6III = "https://www.nikonusa.com/p/z6iii/1890/overview";
const NIKON_Z6III_BKT = "https://onlinemanual.nikonimglib.com/z6III/en/psm_auto_bracketing_161.html";
const NIKON_Z5II = "https://www.nikonusa.com/p/z5ii/1680/overview";
const NIKON_Z5II_BKT = "https://onlinemanual.nikonimglib.com/z5II/en/psm_auto_bracketing_156.html";
const NIKON_Z50II = "https://www.nikonusa.com/p/z50ii/1784/overview";
const NIKON_Z50II_BKT = "https://onlinemanual.nikonimglib.com/z50II/en/09-03-28.html";
const SONY_A7IV_GUIDE = "https://helpguide.sony.net/ilc/2110/v1/en/contents/TP1000616641.html";
const FUJI_XT5_SPECS = "https://www.fujifilm-x.com/en-us/products/cameras/x-t5/specifications/";
const FUJI_XT5_SHOP = "https://shopusa.fujifilm-x.com/x-t5-x-t5/";

export const article: BlogArticle = {
  slug: "best-camera-for-real-estate-photography",
  title: "Best Camera for Real Estate Photography: 6 Bodies Compared on Bracketing, Flash and Price",
  seoTitle: "Best Camera for Real Estate Photography (2026): 6 Picks",
  description:
    "The Nikon Z6III brackets up to 9 frames, or 5 at 2 to 3 EV apart, per Nikon's manual. Compare 6 bodies on bracketing, flash control and US prices.",
  excerpt:
    "Six cameras real estate photographers actually buy, compared on what changes a listing shoot: auto exposure bracketing (frames and EV steps), wireless flash control, resolution and the price on each maker's own US store. Plus why sensor size and dynamic range claims matter less than you think.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "best camera for real estate photography",
  secondaryKeywords: [
    "best camera for real estate",
    "real estate photography camera",
    "best budget camera for real estate photography",
    "full frame vs aps-c real estate photography",
    "camera with auto exposure bracketing",
    "best mirrorless camera for real estate photography",
    "canon r6 mark iii real estate",
    "nikon z6iii real estate photography",
  ],
  readingMinutes: 7,
  cover: {
    variant: "ranking",
    tint: "amber",
    label: "Buyer's Guide",
    alt: "Illustration of a ranked list on an amber background",
  },
  quickAnswer: {
    heading: "What is the best camera for real estate photography?",
    points: [
      <>
        <strong>Best all-round: Nikon Z6III.</strong> 24.5 MP full frame, brackets up to 9 frames, and radio flash
        control built into Nikon&apos;s lighting system.
      </>,
      <>
        <strong>Best for Canon shooters: Canon EOS R6 Mark III.</strong> 32.5 MP, 2 to 7 frame brackets at up to
        ±3 EV, and Canon radio (RT) flash control.
      </>,
      <>
        <strong>Best value full frame: Nikon Z5II.</strong> The same 9-frame bracketing as the Z6III for less.
      </>,
      <>
        <strong>Best on a budget: Nikon Z50II (APS-C).</strong> 20.9 MP is plenty for listings, and it still
        brackets up to 9 frames.
      </>,
      <>
        <strong>Buy the system for the lenses.</strong> A good ultra-wide zoom and a tripod affect your photos more than
        the difference between these bodies.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The <strong>best camera for real estate photography</strong> is one that shoots RAW, brackets at least 3 to 5
        exposures automatically, fires from a 2-second timer or remote, and fits a wide-angle lens you like. For most
        photographers buying new in 2026 that points to a full-frame mirrorless body such as the Nikon Z6III or Canon EOS
        R6 Mark III, with the Nikon Z5II and Z50II as cheaper routes in.
      </p>
      <p>
        Every spec below comes from the manufacturer&apos;s own spec page or online manual, and every price is what the
        maker&apos;s US store showed on December 16, 2026. Prices move with sales, so check the linked page before you
        buy. Nothing here is sponsored.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-matters",
      title: "What should a real estate photography camera have?",
      tocLabel: "What matters",
      body: () => (
        <>
          <p>
            Listing photos are shot on a tripod, in rooms that are much darker than the windows, and <BlogLink slug="mls-photo-size-requirements">delivered at web
            sizes</BlogLink>. That makes a short list of features matter and most headline specs irrelevant.
          </p>
          <ul>
            <li>
              <strong>Auto exposure bracketing (AEB).</strong> The camera takes a series of frames at different
              exposures with one press. More frames and larger EV steps cover brighter windows. See{" "}
              <SiteLink href="/glossary#bracketing">bracketing</SiteLink> in the glossary.
            </li>
            <li>
              <strong>RAW files</strong>, so you can set white balance and recover highlights in editing.
            </li>
            <li>
              <strong>A 2-second timer or remote release</strong>, so pressing the button doesn&apos;t shake the tripod.
            </li>
            <li>
              <strong><BlogLink slug="best-flash-real-estate-photography">Wireless flash control</BlogLink></strong> if you plan to light rooms. Built-in radio control or a hot-shoe
              radio trigger both work.
            </li>
            <li>
              <strong>A tilting or flip-out screen</strong>, which helps when the camera is at chest height in a tight
              corner.
            </li>
          </ul>
          <p>
            What matters less: burst speed, autofocus tracking and video specs (unless you also shoot listing video), and
            very high resolution. A 20 to 33 MP file is far larger than the photos an MLS displays. For how these
            features fit into a full listing shoot, see{" "}
            <BlogLink slug="how-to-photograph-real-estate">how to photograph real estate</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "comparison",
      title: "How do the best real estate cameras compare?",
      tocLabel: "Spec comparison",
      body: () => (
        <>
          <p>
            Six bodies cover most new purchases: three full-frame Nikons and Canons, Sony&apos;s popular a7 IV, and two
            APS-C options. Bracketing figures come from each maker&apos;s manual or spec sheet.
          </p>
          <ComparisonTable
            caption="Real estate camera specs from manufacturers' pages (checked December 16, 2026)"
            columns={["Camera", "Sensor", "Auto exposure bracketing", "Wireless flash (maker's spec)", "US price on maker's store"]}
            rows={[
              [
                <Ext key="z6" href={NIKON_Z6III}>Nikon Z6III</Ext>,
                "Full frame, 24.5 MP",
                <span key="z6b">
                  3, 5, 7 or 9 frames, 0.3 to 3 EV steps; max 5 frames at 2 EV or more (
                  <Ext href={NIKON_Z6III_BKT}>manual</Ext>)
                </span>,
                "Radio-controlled and optical Advanced Wireless Lighting",
                "Starting at $1,999.95",
              ],
              [
                <Ext key="r6" href={CANON_R6III}>Canon EOS R6 Mark III</Ext>,
                "Full frame, 32.5 MP",
                <span key="r6b">
                  2, 3, 5 or 7 frames (<Ext href={CANON_R6III_MANUAL}>manual</Ext>), up to ±3 EV in 1/3 or 1/2 stops (
                  <Ext href={CANON_R6III_SPECS}>specs</Ext>)
                </span>,
                "Canon Wireless E-TTL, radio (RT) only, with compatible Speedlites and transmitters",
                "$2,799 list ($2,599 with instant savings)",
              ],
              [
                <Ext key="a7" href={SONY_A7IV_GUIDE}>Sony a7 IV</Ext>,
                "Full frame, about 33 MP",
                "Continuous or single bracketing; shot count and EV step set in camera (Help Guide does not list the values)",
                "Light-signal, or radio with Sony's Wireless Radio Commander",
                "Check Sony's store",
              ],
              [
                <Ext key="z5" href={NIKON_Z5II}>Nikon Z5II</Ext>,
                "Full frame, 24.5 MP",
                <span key="z5b">
                  3, 5, 7 or 9 frames, 0.3 to 3 EV steps; max 5 frames at 2 EV or more (
                  <Ext href={NIKON_Z5II_BKT}>manual</Ext>)
                </span>,
                "Optical Advanced Wireless Lighting listed",
                "Starting at $1,599.95",
              ],
              [
                <Ext key="xt5" href={FUJI_XT5_SPECS}>Fujifilm X-T5</Ext>,
                "APS-C, 40.2 MP",
                "2, 3, 5, 7 or 9 frames, 1/3 EV steps up to ±3 EV",
                "Commander mode on the included EF-X8 clip-on flash (optical); hot shoe and sync terminal for radio triggers",
                <Ext key="xt5p" href={FUJI_XT5_SHOP}>$1,999.95 body</Ext>,
              ],
              [
                <Ext key="z50" href={NIKON_Z50II}>Nikon Z50II</Ext>,
                "APS-C, 20.9 MP",
                <span key="z50b">
                  3, 5, 7 or 9 frames, 0.3 to 3 EV steps; max 5 frames at 2 EV or more (
                  <Ext href={NIKON_Z50II_BKT}>manual</Ext>)
                </span>,
                "Optical Advanced Wireless Lighting listed; built-in flash",
                "Starting at $959.95",
              ],
            ]}
            note="Prices as shown on Canon USA, Nikon USA and Fujifilm's US store on December 16, 2026, and may include temporary sales. Sony's US store did not load for our check, so we left its price out rather than guess."
          />
          <h3>How to read the bracketing column</h3>
          <p>
            The useful number is the total range a bracket covers. Five frames at 1 EV apart run from 2 stops under to
            2 stops over the base exposure, which handles most rooms. Five frames at 2 EV apart run 4 stops each way,
            enough for a bright window on a sunny day. All six cameras can do one of those. The Canon tops out at 7
            frames, the Nikons and Fujifilm at 9, but most photographers use 3 to 5. The{" "}
            <BlogLink slug="hdr-real-estate-photography">HDR real estate photography</BlogLink> guide covers spacing in
            detail.
          </p>
        </>
      ),
    },
    {
      id: "full-frame-vs-apsc",
      title: "Do you need a full-frame camera for real estate photography?",
      tocLabel: "Full frame vs APS-C",
      body: () => (
        <>
          <p>
            No. Full frame helps in two ways: it usually holds a little more detail in shadows at the same ISO, and the
            choice of wide-angle lenses is bigger. But on a tripod at low ISO, with brackets covering the bright and dark
            parts of the room, an APS-C camera produces listing photos that are hard to tell apart on a phone screen.
          </p>
          <p>
            The real difference is the lens. APS-C sensors are smaller, so you need a shorter focal length for the same
            view: about 10 to 18 mm on APS-C gives roughly the view of 15 to 29 mm on full frame, depending on the brand. Check that a good
            ultra-wide zoom exists for the system before you buy the body. The guide to the{" "}
            <BlogLink slug="best-lens-for-real-estate-photography">best lens for real estate photography</BlogLink>{" "}
            lists options for each.
          </p>
          <Callout tone="note" title="About dynamic range claims">
            <p>
              Manufacturers rarely publish a dynamic range figure for still photos. Canon, for example, advertises up to
              15+ stops for the R6 Mark III, but its own page ties that to Canon Log 2 video recording, not stills.
              Bracketing makes the difference between bodies much smaller anyway, because you are capturing several
              exposures instead of stretching one.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "best-for",
      title: "Which camera is best for each kind of photographer?",
      tocLabel: "Best for",
      body: () => (
        <>
          <PickGrid
            items={[
              {
                who: "Best all-round",
                pick: "Nikon Z6III",
                why: <>Up to 9-frame brackets, radio flash control in Nikon&apos;s system, and a vari-angle screen.</>,
              },
              {
                who: "Canon lens owners",
                pick: "Canon EOS R6 Mark III",
                why: <>32.5 MP, brackets of 2 to 7 frames, and Canon RT radio flash with Canon Speedlites.</>,
              },
              {
                who: "Value full frame",
                pick: "Nikon Z5II",
                why: <>The same bracketing range as the Z6III at a lower starting price.</>,
              },
              {
                who: "Lowest cost to start",
                pick: "Nikon Z50II",
                why: <>APS-C with a built-in flash and full bracketing, at the lowest price in this list.</>,
              },
              {
                who: "Most detail per file",
                pick: "Fujifilm X-T5",
                why: <>40.2 MP on APS-C and 9-frame brackets; add a radio trigger for off-camera flash.</>,
              },
              {
                who: "Already on Sony",
                pick: "Sony a7 IV",
                why: <>Bracketing and radio flash with Sony&apos;s commander; confirm current price on Sony&apos;s store.</>,
              },
            ]}
          />
          <ComparisonTable
            caption="Best camera for real estate photography by need"
            columns={["If you...", "Choose", "Why"]}
            rows={[
              ["Shoot HDR only", "Any of the six", "All bracket at least 5 frames; spend the difference on a lens"],
              ["Plan to add flash or flambient", "Nikon Z6III or Canon R6 Mark III", "Radio flash control listed in the maker's spec"],
              ["Are starting on a tight budget", "Nikon Z50II or Z5II", "Lowest starting prices on Nikon USA"],
              ["Also shoot listing video", "Canon R6 Mark III or Nikon Z6III", "Stronger video specs, if that work pays"],
            ]}
          />
        </>
      ),
    },
    {
      id: "settings-and-editing",
      title: "Which settings and software get the most from the camera?",
      tocLabel: "Settings and editing",
      body: () => (
        <>
          <p>
            Any of these bodies will underperform with the wrong settings. Shoot RAW, lock white balance, stop down to
            around f/8, and fire brackets from the 2-second timer. The full walkthrough, including how to set up
            bracketing on Canon, Nikon, Sony and Fujifilm, is in{" "}
            <BlogLink slug="real-estate-photography-camera-settings">real estate photography camera settings</BlogLink>.
          </p>
          <ProductCallout title="Merge your brackets without leaving the job">
            <p>
              ShootPortal&apos;s <SiteLink href="/real-estate-photo-editor">real estate photo editor</SiteLink> merges
              2 to 9 bracketed shots into HDR with auto-align and deghosting, and opens RAW files from about 40 formats,
              including CR3, NEF, ARW and RAF, by editing the full-size image the camera stores inside the file. The edit
              saves back to the project the agent receives.
            </p>
          </ProductCallout>
          <p>
            Budgeting for a new business? The guide to{" "}
            <BlogLink slug="how-to-start-real-estate-photography-business">how to start a real estate photography business</BlogLink>{" "}
            covers the full kit list and what to buy later.
          </p>
          <KeyTakeaways
            items={[
              <>Look for RAW, auto bracketing of at least 5 frames, and a 2-second timer or remote.</>,
              <>All six bodies here can bracket enough for listing interiors.</>,
              <>APS-C is fine for listings; check the ultra-wide lens options first.</>,
              <>Radio flash control matters only if you plan to light rooms.</>,
              <>Spend leftover budget on the <BlogLink slug="best-tripod-real-estate-photography">lens and tripod</BlogLink>, not a pricier body.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is a full-frame camera better for real estate photography?",
      answerText:
        "Not necessarily. Full frame offers slightly cleaner shadows and more wide-angle lenses, but on a tripod at low ISO with bracketing, APS-C cameras produce listing photos that look the same on a phone. Choose based on the lenses available for the system.",
      answer: (
        <p>
          Not necessarily. Full frame offers slightly cleaner shadows and more wide-angle lenses, but on a tripod at low
          ISO with bracketing, APS-C cameras produce listing photos that look the same on a phone. Choose based on the
          lenses available for the system.
        </p>
      ),
    },
    {
      question: "How many megapixels do you need for real estate photos?",
      answerText:
        "Around 20 MP is plenty. MLS and listing sites display photos far smaller than that, and a 20 to 33 MP file still leaves room to crop and straighten verticals. Very high resolution mainly adds storage and editing time.",
      answer: (
        <p>
          Around 20 MP is plenty. MLS and listing sites display photos far smaller than that, and a 20 to 33 MP file still
          leaves room to crop and straighten verticals. Very high resolution mainly adds storage and editing time.
        </p>
      ),
    },
    {
      question: "How many bracketed frames does a real estate camera need?",
      answerText:
        "At least 3, and ideally 5. Five frames at 1 to 2 EV apart cover most rooms, including bright windows. All six cameras in this comparison can shoot 5 or more frames automatically, according to their manufacturers' manuals and spec pages.",
      answer: (
        <p>
          At least 3, and ideally 5. Five frames at 1 to 2 EV apart cover most rooms, including bright windows. All six
          cameras in this comparison can shoot 5 or more frames automatically, according to their manufacturers&apos;
          manuals and spec pages.
        </p>
      ),
    },
    {
      question: "Can I use an older or used camera for real estate photography?",
      answerText:
        "Yes. Any camera that shoots RAW, brackets automatically and accepts a good wide-angle lens can produce professional listing photos. Check the bracketing frame count in its manual and the shutter count on a used body before buying.",
      answer: (
        <p>
          Yes. Any camera that shoots RAW, brackets automatically and accepts a good wide-angle lens can produce
          professional listing photos. Check the bracketing frame count in its manual and the shutter count on a used
          body before buying.
        </p>
      ),
    },
    {
      question: "Do I need built-in wireless flash control?",
      answerText:
        "Only if you plan to use flash. Cameras with built-in radio control, like the Nikon Z6III and Canon EOS R6 Mark III with Canon RT Speedlites, need no extra receiver on the camera side. Any camera with a hot shoe can also fire off-camera flashes with a compatible radio trigger.",
      answer: (
        <p>
          Only if you plan to use flash. Cameras with built-in radio control, like the Nikon Z6III and Canon EOS R6 Mark
          III with Canon RT Speedlites, need no extra receiver on the camera side. Any camera with a hot shoe can also fire
          off-camera flashes with a compatible radio trigger.
        </p>
      ),
    },
  ],
  related: ["best-lens-for-real-estate-photography", "real-estate-photography-camera-settings", "how-to-photograph-real-estate"],
  cta: {
    title: "Turn every bracket set into a delivered listing gallery.",
    body: "Merge brackets in the browser, deliver full-size and MLS-size photos in a branded portal, and get paid before the downloads unlock. ShootPortal takes 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

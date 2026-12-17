import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  KeyTakeaways,
  PickGrid,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

// Official product and pricing pages (checked December 16, 2026).
const RESOLVE = "https://www.blackmagicdesign.com/products/davinciresolve";
const PREMIERE_PLANS = "https://www.adobe.com/products/premiere/plans.html";
const FCP = "https://www.apple.com/final-cut-pro/";
const FCP_SPECS = "https://www.apple.com/final-cut-pro/specs/";
const CAPCUT_PRICING = "https://www.capcut.com/pricing";
const CAPCUT_MATERIALS = "https://www.capcut.com/clause/material-license-agreement?lang=en";

export const article: BlogArticle = {
  slug: "real-estate-video-editing-software",
  title: "Best video editing software for real estate videos: DaVinci Resolve, Premiere Pro, Final Cut Pro and CapCut",
  seoTitle: "Best Video Editing Software for Real Estate: 4 Compared",
  description:
    "DaVinci Resolve is free, with Studio at $295 one time, per Blackmagic. Compare 4 editors for listing videos on price, platform, color and speed to pick yours.",
  excerpt:
    "DaVinci Resolve, Premiere Pro, Final Cut Pro and CapCut compared for listing videos: price on each maker's site, platforms, drone color grading, speed for fast turnarounds and vertical cutdowns, plus a simple editing workflow and the export settings agents can actually play.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-31",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "best video editing software for real estate",
  secondaryKeywords: [
    "real estate video editing software",
    "best video editor for real estate videos",
    "davinci resolve real estate video",
    "premiere pro vs davinci resolve real estate",
    "final cut pro real estate video",
    "capcut real estate video",
    "free video editing software for real estate",
  ],
  readingMinutes: 8,
  cover: {
    variant: "versus",
    tint: "indigo",
    label: "Software Comparison",
    alt: "Illustration of two panels compared side by side on an indigo background",
  },
  quickAnswer: {
    heading: "What is the best video editing software for real estate?",
    points: [
      <>
        <strong>Best overall: DaVinci Resolve.</strong> Free, runs on Mac, Windows and Linux, and has the strongest
        color tools for drone footage. Studio is $295 one time.
      </>,
      <>
        <strong>Best on a Mac: Final Cut Pro.</strong> $299.99 one time, or included in Apple Creator Studio at $12.99
        a month.
      </>,
      <>
        <strong>Best for Adobe users: Premiere Pro.</strong> US$22.99 a month on an annual plan, with After Effects and
        Photoshop alongside.
      </>,
      <>
        <strong>Fastest for social cutdowns: CapCut.</strong> Easy, but its built-in music isn&apos;t licensed for client
        work.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The best video editing software for real estate is DaVinci Resolve for most photographers: the free version
        handles 4K listing videos and drone color grading, and it runs on Mac, Windows and Linux. Final Cut Pro is the
        fastest choice on a Mac, Premiere Pro fits anyone already paying for Adobe, and CapCut is the quickest way to make
        vertical cutdowns, with one licensing catch.
      </p>
      <p>
        Below, the four are compared on what matters for a{" "}
        <SiteLink href="/glossary#listing-video">listing video</SiteLink>: price on each maker&apos;s site, how fast you
        can turn a shoot around, how well they grade drone footage, and how easy the 9:16 version is. Planning the shoot
        itself? Start with the{" "}
        <BlogLink slug="real-estate-video-shot-list">real estate video shot list</BlogLink>.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-matters",
      title: "What does real estate video editing software need to do?",
      tocLabel: "What it needs to do",
      body: () => (
        <>
          <p>
            Listing videos are short, repetitive and on a deadline. An editor that suits them does five things well:
          </p>
          <ul>
            <li>
              <strong>Handles your camera and drone files</strong> smoothly, including 4K and 10-bit log footage if you
              shoot it.
            </li>
            <li>
              <strong>Grades color</strong> so interiors, exteriors and aerials match. See{" "}
              <BlogLink slug="color-grade-dji-d-log">how to color grade DJI D-Log</BlogLink> for the drone side.
            </li>
            <li>
              <strong>Reuses templates:</strong> title cards, agent lower thirds, a branded outro, saved as presets or
              project templates.
            </li>
            <li>
              <strong>Reframes for vertical</strong> so one edit becomes a 16:9 video and a 9:16 Reel.
            </li>
            <li>
              <strong>Exports files agents can play</strong> everywhere, usually H.264 or H.265 MP4.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "comparison",
      title: "How do DaVinci Resolve, Premiere Pro, Final Cut Pro and CapCut compare?",
      tocLabel: "Side-by-side comparison",
      body: () => (
        <>
          <ComparisonTable
            caption="Video editing software for real estate compared on official pricing and platform pages"
            columns={["Editor", "Price (US, official site)", "Platforms", "Best at", "Watch for"]}
            rows={[
              [
                <Ext key="r" href={RESOLVE}>
                  DaVinci Resolve
                </Ext>,
                "Free; Studio $295 one time",
                "Mac, Windows, Linux",
                "Color grading, free 4K editing",
                "Steeper learning curve; free version is limited to 8-bit formats up to 60 fps UHD",
              ],
              [
                <Ext key="p" href={PREMIERE_PLANS}>
                  Adobe Premiere Pro
                </Ext>,
                "US$22.99/mo on an annual plan billed monthly; 7-day free trial",
                "Mac, Windows",
                "Working alongside Photoshop and After Effects",
                "Ongoing subscription",
              ],
              [
                <Ext key="f" href={FCP}>
                  Final Cut Pro
                </Ext>,
                "$299.99 one time, or Apple Creator Studio at $12.99/mo or $129/yr (30-day trial)",
                "Mac (macOS 15.6 or later); iPad through Creator Studio",
                "Speed on Apple silicon Macs",
                "Mac only",
              ],
              [
                <Ext key="c" href={CAPCUT_PRICING}>
                  CapCut
                </Ext>,
                "Free; Pro listed at $19.99/mo or $179.99/yr",
                "Desktop, web and mobile",
                "Quick vertical edits, captions, templates",
                "Built-in Sounds are non-commercial only; prices vary by region",
              ],
            ]}
            note="Prices and requirements from Blackmagic Design, Adobe, Apple and CapCut, checked December 16, 2026. CapCut says its listed prices are for reference and final pricing shows after you sign in."
          />
        </>
      ),
    },
    {
      id: "davinci-resolve",
      title: "Is DaVinci Resolve good for real estate videos?",
      tocLabel: "DaVinci Resolve",
      body: () => (
        <>
          <p>
            Yes, and it is the best starting point because the free version is a complete editor. Blackmagic&apos;s page
            says the free version supports virtually all 8-bit formats at up to 60 fps in Ultra HD (3840 x 2160), which
            covers a standard 4K listing video. Its color page is what professional colorists use, which matters when you
            need a drone shot at noon to match an interior lit by lamps.
          </p>
          <p>
            Studio, at $295 one time, adds 10-bit video at up to 120 fps, resolutions beyond 4K, and the AI tools, including
            noise reduction, Magic Mask and text-based editing. If your drone or camera records 10-bit log, test the free
            version with your own clips before you buy, and upgrade if it doesn&apos;t handle them the way you need.
          </p>
          <p>The downside is the learning curve. Resolve has more panels and settings than the others.</p>
        </>
      ),
    },
    {
      id: "premiere-pro",
      title: "Should real estate videographers use Premiere Pro?",
      tocLabel: "Premiere Pro",
      body: () => (
        <>
          <p>
            Premiere Pro makes sense if you already edit photos in Adobe apps. Adobe lists Premiere alone at US$22.99 a
            month on an annual plan, billed monthly, with a 7-day free trial. You get a mature editor, motion graphics
            templates and a direct path to After Effects for animated titles or map graphics.
          </p>
          <p>
            For a solo photographer <BlogLink slug="how-to-start-videography-business">adding video</BlogLink>, the subscription is the main cost to weigh against Resolve&apos;s free
            version or Final Cut&apos;s one-time price. For a team sharing projects and templates, Adobe&apos;s ecosystem is
            a strength.
          </p>
        </>
      ),
    },
    {
      id: "final-cut-pro",
      title: "Is Final Cut Pro worth it for real estate video?",
      tocLabel: "Final Cut Pro",
      body: () => (
        <>
          <p>
            On a Mac, often yes. Apple sells Final Cut Pro as a one-time purchase at $299.99, or as part of Apple Creator
            Studio at $12.99 a month or $129 a year, which also includes Final Cut Pro for iPad. Apple offers a 30-day free
            trial of Creator Studio. Final Cut needs macOS 15.6 or later, according to Apple&apos;s{" "}
            <Ext href={FCP_SPECS}>Final Cut Pro specs page</Ext>, and some features require Apple silicon.
          </p>
          <p>
            Its magnetic timeline and fast rendering make it quick for short, repetitive edits, which is exactly what
            listing videos are. It is Mac only, so it is out if you or your editors use Windows.
          </p>
        </>
      ),
    },
    {
      id: "capcut",
      title: "Can you use CapCut for real estate videos?",
      tocLabel: "CapCut",
      body: () => (
        <>
          <p>
            For quick vertical cutdowns, captions and simple edits, CapCut is fast and easy. CapCut&apos;s pricing page
            lists Pro at $19.99 a month or $179.99 a year, though it says prices vary and the final price shows after you sign
            in.
          </p>
          <Callout tone="warning" title="Don't use CapCut's built-in music for client videos">
            <p>
              CapCut&apos;s <Ext href={CAPCUT_MATERIALS}>Materials License Agreement</Ext> limits ordinary Sounds to
              personal, non-commercial use, and its Commercial Sounds can only be shared on CapCut, TikTok and TikTok for
              Business. A listing video for an agent is commercial. Import a track licensed for client work instead; the
              guide to{" "}
              <BlogLink slug="royalty-free-music-real-estate-video">royalty free music for real estate videos</BlogLink>{" "}
              compares libraries.
            </p>
          </Callout>
          <p>
            Many shooters edit the main video in Resolve, Final Cut or Premiere, then use CapCut only for{" "}
            <BlogLink slug="real-estate-reels-vertical-video">vertical Reels</BlogLink> with captions, bringing their own
            licensed music.
          </p>
        </>
      ),
    },
    {
      id: "which-to-pick",
      title: "Which video editor should you pick?",
      tocLabel: "Which to pick",
      body: () => (
        <>
          <PickGrid
            items={[
              {
                who: "Starting out, any computer",
                pick: "DaVinci Resolve (free)",
                why: <>No cost, full 4K editing and the best color tools; upgrade to Studio only if you need it.</>,
              },
              {
                who: "Mac user who values speed",
                pick: "Final Cut Pro",
                why: <>One-time $299.99 or Creator Studio; fast on Apple silicon.</>,
              },
              {
                who: "Already on Adobe",
                pick: "Premiere Pro",
                why: <>Same ecosystem as Photoshop and After Effects, easy to share with editors.</>,
              },
              {
                who: "Mostly social clips",
                pick: "CapCut plus licensed music",
                why: <>Fast captions and vertical edits; never ship its built-in music to clients.</>,
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "workflow",
      title: "What is a fast editing workflow for listing videos?",
      tocLabel: "Editing workflow",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Build a project template once",
                body: <>Title card, agent lower third, branded outro, color preset and export presets saved together.</>,
              },
              {
                title: "Lay down the music first",
                body: <>Cut clips to the beat; it makes simple edits feel finished.</>,
              },
              {
                title: "Order clips like a walkthrough",
                body: (
                  <>
                    <BlogLink slug="cinematic-drone-shots">Exterior and aerial</BlogLink>, entry, living, kitchen, primary suite, outdoor spaces, closing aerial. Use your{" "}
                    <BlogLink slug="dji-video-settings">DJI video settings</BlogLink> consistently so drone clips grade the
                    same way every time.
                  </>
                ),
              },
              {
                title: "Grade, then match",
                body: <>Apply your base look, then match interiors to exteriors so the video feels like one place.</>,
              },
              {
                title: "Export two versions",
                body: (
                  <>
                    A 16:9 MP4 for YouTube and the listing, and a 9:16 cut for Reels. Make a branded and an unbranded
                    version if the MLS needs one.
                  </>
                ),
              },
              {
                title: "Send for review before final delivery",
                body: <>Collect the agent&apos;s notes once, on one version, instead of by text message.</>,
              },
            ]}
          />
          <ProductCallout title="Collect agent notes at the exact second, then deliver the final">
            <p>
              ShootPortal&apos;s <SiteLink href="/video-review-approval-software">video review and approval</SiteLink>{" "}
              lets clients comment at a timestamp, optionally pinned to a point on the frame, on numbered versions of the
              same video. You reply, resolve notes as you fix them, and <BlogLink slug="how-to-share-videos-with-clients">deliver the approved cut</BlogLink> in a branded portal.
              Upload MP4, MOV or M4V files up to 5 GB each.
            </p>
          </ProductCallout>
          <p>
            Before uploading a large master, check the{" "}
            <SiteLink href="/tools/video-upload-time-calculator">video upload time calculator</SiteLink>, and see{" "}
            <BlogLink slug="how-to-send-large-video-files-to-clients">how to send large video files to clients</BlogLink>{" "}
            for delivery options. For review tools beyond ShootPortal, read the comparison of the{" "}
            <BlogLink slug="best-video-review-approval-software">best video review and approval software</BlogLink>.
          </p>
          <KeyTakeaways
            items={[
              <>DaVinci Resolve&apos;s free version is enough for most 4K listing videos.</>,
              <>Final Cut Pro is the quickest choice on a Mac; Premiere Pro suits Adobe users.</>,
              <>CapCut is good for vertical edits, but bring your own licensed music.</>,
              <>A saved project template saves more time than switching editors.</>,
              <>Get notes on one version, at the timestamp, before you deliver.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best free video editing software for real estate?",
      answerText:
        "DaVinci Resolve. Blackmagic's free version runs on Mac, Windows and Linux and supports 8-bit formats at up to 60 fps in Ultra HD, enough for 4K listing videos, with professional color tools for drone footage.",
      answer: (
        <p>
          DaVinci Resolve. Blackmagic&apos;s free version runs on Mac, Windows and Linux and supports 8-bit formats at up
          to 60 fps in Ultra HD, enough for 4K listing videos, with professional color tools for drone footage.
        </p>
      ),
    },
    {
      question: "Do I need DaVinci Resolve Studio for real estate videos?",
      answerText:
        "Only if you need what it adds: 10-bit video at up to 120 fps, resolutions beyond 4K, and AI tools such as noise reduction and Magic Mask. It costs $295 one time on Blackmagic's site. Test your own 10-bit drone clips in the free version first.",
      answer: (
        <p>
          Only if you need what it adds: 10-bit video at up to 120 fps, resolutions beyond 4K, and AI tools such as noise
          reduction and Magic Mask. It costs $295 one time on Blackmagic&apos;s site. Test your own 10-bit drone clips in
          the free version first.
        </p>
      ),
    },
    {
      question: "Is Final Cut Pro a one-time purchase?",
      answerText:
        "Yes, Apple still sells Final Cut Pro for Mac as a one-time purchase at $299.99. It is also included in the Apple Creator Studio subscription at $12.99 a month or $129 a year, which adds Final Cut Pro for iPad.",
      answer: (
        <p>
          Yes, Apple still sells Final Cut Pro for Mac as a one-time purchase at $299.99. It is also included in the Apple
          Creator Studio subscription at $12.99 a month or $129 a year, which adds Final Cut Pro for iPad.
        </p>
      ),
    },
    {
      question: "Can I edit real estate videos on my phone?",
      answerText:
        "Yes, for short vertical clips. CapCut and Final Cut Pro for iPad both work on mobile devices. For a full listing video with color matching between drone and interior footage, a desktop editor is faster and more precise.",
      answer: (
        <p>
          Yes, for short vertical clips. CapCut and Final Cut Pro for iPad both work on mobile devices. For a full listing
          video with color matching between drone and interior footage, a desktop editor is faster and more precise.
        </p>
      ),
    },
    {
      question: "What export settings should I use for real estate videos?",
      answerText:
        "Export an H.264 or H.265 MP4 at the resolution you shot, usually 1080p or 4K, at your project frame rate. That plays on phones, YouTube, social platforms and property websites. Make a separate 9:16 export for Reels.",
      answer: (
        <p>
          Export an H.264 or H.265 MP4 at the resolution you shot, usually 1080p or 4K, at your project frame rate. That
          plays on phones, YouTube, social platforms and property websites. Make a separate 9:16 export for Reels.
        </p>
      ),
    },
  ],
  related: ["real-estate-video-shot-list", "royalty-free-music-real-estate-video", "best-video-review-approval-software"],
  cta: {
    title: "Edit in any app, then review and deliver in one place.",
    body: "Upload the cut, collect agent notes pinned to the timestamp on numbered versions, and deliver the approved video in a branded portal that can unlock downloads when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

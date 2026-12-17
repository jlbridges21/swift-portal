import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  InlineCta,
  KeyTakeaways,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { AppScreen } from "@/components/blog/app-screen";

const YT_ENCODING = "https://support.google.com/youtube/answer/1722171?hl=en";
const VIMEO_COMPRESSION =
  "https://help.vimeo.com/hc/en-us/articles/12426043233169-Video-and-audio-compression-guidelines";
const APPLE_HEVC = "https://support.apple.com/en-us/116944";
const MS_HEVC = "https://apps.microsoft.com/detail/9nmzlz57r3t7";

export const article: BlogArticle = {
  slug: "how-to-deliver-4k-video-to-clients",
  title: "How to deliver 4K video to clients: export, stream and download",
  seoTitle: "Deliver 4K video to clients: export, stream and download",
  description:
    "YouTube recommends 35 to 45 Mbps for 4K at 24 to 30 fps. Learn how to deliver 4K video to clients so it plays smoothly and downloads at full quality.",
  excerpt:
    "Where 4K quality actually gets lost between your timeline and the client's screen, the export settings that hold up (with YouTube's and Vimeo's numbers), H.264 vs. H.265 compatibility, which versions to send, and how to give clients a smooth stream plus the untouched 4K original.",
  category: "media-delivery",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-31",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "deliver 4k video to clients",
  secondaryKeywords: [
    "4k video delivery",
    "how to send 4k video to client",
    "4k export settings for clients",
    "best bitrate for 4k delivery",
    "h.264 vs h.265 for clients",
    "stream 4k video for clients",
    "client video delivery without compression",
  ],
  readingMinutes: 8,
  cover: {
    variant: "bigfile",
    tint: "teal",
    label: "How-To Guide",
    alt: "Illustration of a large video file moving to a client's delivery page on a teal background",
  },
  quickAnswer: {
    heading: "How to deliver 4K video without losing quality",
    points: [
      <>
        <strong>Export at a delivery bitrate, not a streaming one.</strong> YouTube recommends 35 to 45 Mbps for 4K at 24
        to 30 fps; Vimeo suggests 30 to 60 Mbps.
      </>,
      <>
        <strong>Use H.264 in an MP4 for compatibility.</strong> H.265 is smaller but some older devices and Windows PCs
        can&apos;t play it without extra software.
      </>,
      <>
        <strong>Give the client two ways in:</strong> a smooth stream to watch on any connection, and the untouched 4K
        original to download.
      </>,
      <>
        <strong>Avoid anything that re-compresses:</strong> messaging apps, email and social uploads are for sharing, not
        delivery.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>To deliver 4K video to clients without losing quality,</strong> export a high-bitrate file (YouTube
        recommends 35 to 45 Mbps for 4K at 24 to 30 fps), hand over that exact file as a download, and give the client a
        separate streaming link that plays smoothly on any connection. Most quality loss happens after export, when the
        file is squeezed through something that re-compresses it.
      </p>
      <p>
        This guide is about keeping the picture intact from your timeline to the client&apos;s screen: where 4K gets
        degraded, the export settings that hold up, which versions to send, and how to let a client watch and download
        without a quality trade. If your problem is just getting a big file across, the guide on{" "}
        <BlogLink slug="how-to-send-large-video-files-to-clients">how to send large video files to clients</BlogLink>{" "}
        compares transfer services and their size limits.
      </p>
    </>
  ),
  sections: [
    {
      id: "where-quality-is-lost",
      title: "Where does 4K video lose quality on the way to the client?",
      tocLabel: "Where quality is lost",
      body: () => (
        <>
          <p>
            A 4K export that looks perfect on your monitor can reach the client looking soft or blocky. The usual causes:
          </p>
          <ComparisonTable
            caption="Common places 4K quality is lost, and the fix"
            columns={["Where", "What happens", "Fix"]}
            rows={[
              ["Your export", "Bitrate set too low for 4K, or a web preset meant for 1080p", "Use the bitrates in the next section"],
              [
                "Phone sharing",
                "Apple says AirDrop, Messages or email may convert HEVC to H.264 when the other device can't play it",
                "Send a link to the file, not the file through a messaging app",
              ],
              ["Streaming platforms", "Uploads are re-encoded into streaming versions", "Fine for watching; also give the original for download"],
              ["Social uploads", "Each app re-compresses what you upload", "Deliver a clean file and let the client post it"],
              ["The client's device", "Older computers stutter on high-bitrate or H.265 4K", "Send H.264, or add a 1080p version"],
            ]}
            note={
              <>
                Apple&apos;s conversion behavior: <Ext href={APPLE_HEVC}>Apple Support on HEIF and HEVC media</Ext>, checked
                December 16, 2026.
              </>
            }
          />
          <p>
            Streaming re-encodes are not a problem in themselves. Adaptive streaming is what lets a client watch a 4K
            listing film on hotel Wi-Fi without buffering. The problem is when the stream is the only thing the client
            gets.
          </p>
        </>
      ),
    },
    {
      id: "export-settings",
      title: "What export settings should you use to deliver 4K video?",
      tocLabel: "Export settings",
      body: () => (
        <>
          <p>
            Two of the biggest video hosts publish the upload settings they want, which makes a sensible floor for a client
            delivery file:
          </p>
          <ComparisonTable
            caption="Recommended upload bitrates for 4K and 1080p (SDR)"
            columns={["", "YouTube, 24 to 30 fps", "YouTube, 48 to 60 fps", "Vimeo"]}
            rows={[
              ["4K (2160p)", "35 to 45 Mbps", "53 to 68 Mbps", "30 to 60 Mbps"],
              ["1080p", "8 Mbps", "12 Mbps", "10 to 20 Mbps"],
              ["Codec", "H.264, High Profile", "H.264, High Profile", "H.264 High Profile, ProRes 422 HQ or H.265"],
              ["Audio", "AAC-LC (or Opus), 48 kHz", "AAC-LC (or Opus), 48 kHz", "AAC-LC, 48 kHz"],
            ]}
            note={
              <>
                Sources: <Ext href={YT_ENCODING}>YouTube recommended upload encoding settings</Ext> and{" "}
                <Ext href={VIMEO_COMPRESSION}>Vimeo compression guidelines</Ext>, checked December 16, 2026.
              </>
            }
          />
          <p>For a client 4K delivery file, that works out to:</p>
          <ul>
            <li>
              <strong>MP4 container, H.264 High Profile,</strong> at the top of those ranges or a little above if your
              footage has fine detail like trees or water. YouTube also asks for the moov atom at the front of the file
              (often called Fast Start), which lets playback begin before the whole file loads.
            </li>
            <li>
              <strong>Your native frame rate,</strong> constant, as Vimeo recommends. Don&apos;t convert 30 fps footage to
              60.
            </li>
            <li>
              <strong>AAC audio at 48 kHz.</strong> Vimeo suggests 320 kb/s.
            </li>
          </ul>
          <h3>H.264 or H.265?</h3>
          <p>
            H.265 (HEVC) gives similar quality in a smaller file, and many drones record it. The catch is playback. Apple
            says HEVC needs iOS 11 or macOS High Sierra or later to fully view and edit, and that video at 1080p and 60
            fps or lower is more broadly compatible with older devices (<Ext href={APPLE_HEVC}>Apple Support</Ext>). On
            Windows, a PC may need Microsoft&apos;s <Ext href={MS_HEVC}>HEVC Video Extensions</Ext> from the Microsoft Store. An agent who
            can&apos;t open your file will assume the file is broken. Send H.264 unless the client asks for H.265.
          </p>
          <p>
            If you shot in log, grade before export; the{" "}
            <BlogLink slug="dji-video-settings">DJI video settings guide</BlogLink> covers recording settings that give
            you room to grade.
          </p>
        </>
      ),
    },
    {
      id: "which-versions",
      title: "Should you send a 4K file, a 1080p file, or both?",
      tocLabel: "Which versions",
      body: () => (
        <>
          <p>
            Usually both, plus whatever the client posts to social media. File size is just bitrate times length: a
            two-minute film at 40 Mbps is 40 × 120 ÷ 8 = 600 MB. The same film at YouTube&apos;s 8 Mbps for 1080p is about
            120 MB.
          </p>
          <ComparisonTable
            caption="A typical deliverable set for a listing or brand film"
            columns={["Version", "What it's for", "Typical settings"]}
            rows={[
              ["4K master", "Archive, big screens, the client's own website or YouTube", "H.264 MP4, 35 to 45 Mbps at 24 to 30 fps"],
              ["1080p web version", "MLS links, email, older laptops", "H.264 MP4, about 8 to 12 Mbps"],
              ["Vertical cut", "Reels, TikTok, Shorts", "1080 × 1920, separate edit"],
            ]}
            note={<>Bitrates from YouTube&apos;s recommended upload settings, linked above.</>}
          />
          <p>
            Agree on the set in your quote, so the client knows the 4K master is included (or an extra). For the vertical
            edit, see <BlogLink slug="real-estate-reels-vertical-video">real estate reels</BlogLink>. To estimate how long
            your uploads will take on your connection, use the{" "}
            <SiteLink href="/tools/video-upload-time-calculator">video upload time calculator</SiteLink>.
          </p>
        </>
      ),
    },
    {
      id: "watch-and-download",
      title: "How do clients watch 4K smoothly and still get the original?",
      tocLabel: "Stream plus download",
      body: () => (
        <>
          <p>
            Separate watching from downloading. A full-bitrate 4K file played straight from a link has to load at 35 to 45
            Mbps or more, which stutters on a phone or slow Wi-Fi. A streaming player instead serves a lower-bitrate
            version that adapts to the connection. The best setup gives the client both:
          </p>
          <ol>
            <li>
              <strong>A stream for watching and review.</strong> It starts fast on any device, and it&apos;s where the
              client leaves feedback before you finalize.
            </li>
            <li>
              <strong>A full-quality option on demand.</strong> One click to see the real 4K file, so the client can judge
              sharpness before approving.
            </li>
            <li>
              <strong>The original file to download,</strong> byte for byte what you exported, with no re-encode.
            </li>
          </ol>
          <p>
            Most tools give you only one or two of these. Transfer links and cloud folders hand over the original but
            often play poorly in the browser, and they may expire. Streaming hosts play well but may not offer the original.
            The <BlogLink slug="how-to-share-videos-with-clients">guide to sharing videos with clients</BlogLink> compares
            YouTube, Vimeo, Drive, Dropbox and Frame.io on review and final delivery.
          </p>
          <Callout tone="tip" title="Check it like the client will">
            <p>
              Before you send the link, open it on your phone over cellular and on an ordinary laptop. If either struggles,
              the client&apos;s will too.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "in-shootportal",
      title: "How do you deliver 4K video to clients in ShootPortal?",
      tocLabel: "In ShootPortal",
      body: (ctx) => (
        <>
          <p>
            ShootPortal was built for this handoff, so here&apos;s exactly what happens when you deliver a 4K listing film
            through a client project:
          </p>
          <Steps
            items={[
              {
                title: "Upload the original",
                body: (
                  <>
                    Add the MP4, MOV or M4V file to the project, up to 5 GB per video. Files over 6 MB upload in resumable
                    chunks, so a dropped connection picks up where it stopped. One large file uploads at a time.
                  </>
                ),
              },
              {
                title: "The client watches a 1080p stream",
                body: (
                  <>
                    Once processing finishes, the client&apos;s player streams an adaptive 1080p version that starts quickly
                    on a phone or laptop.
                  </>
                ),
              },
              {
                title: "They switch to Watch in 4K",
                body: (
                  <>
                    When the original is taller than 1080p, a Watch in 4K button (labeled 5K or 6K for larger sources) plays
                    your untouched original. The full review page plays the original by default, so comments land on the
                    exact frame.
                  </>
                ),
              },
              {
                title: "They leave time-stamped feedback",
                body: (
                  <>
                    Comments carry a timestamp and an optional point on the frame. You reply, upload version 2, and resolve
                    notes as you fix them.
                  </>
                ),
              },
              {
                title: "They download the original when paid",
                body: (
                  <>
                    With &quot;Unlock downloads after delivery&quot; on, the full-quality download opens when the project
                    reaches Delivered, which can happen automatically when the client pays the full balance through your
                    Stripe account.
                  </>
                ),
              },
            ]}
          />
          <Figure caption="ShootPortal video review: version 2 of a listing film with time-stamped client comments, replies and Resolve buttons.">
            <AppScreen view="video-review" />
          </Figure>
          <p>
            For listing promotion, you can also turn on a public watch page or an embed code (with autoplay, muted, loop and
            controls options) for the agent&apos;s website, and add the film to a property website, where it plays with the
            same 1080p stream and Watch in 4K switch.
          </p>
          <p>
            Two limits to know. Project ZIP downloads skip any single file over 400 MB, so large videos download on their
            own rather than inside the ZIP. And ShootPortal doesn&apos;t edit or re-export your film for you: export settings
            are still your job. More on the review side is on the{" "}
            <SiteLink href="/video-review-approval-software">video review and approval software</SiteLink> page, and the
            whole delivery flow on <SiteLink href="/photo-video-delivery-software">photo and video delivery software</SiteLink>.
          </p>
          <InlineCta
            trialDays={ctx.trialDays}
            title="Deliver your next 4K film on one link"
            body="Upload the original, let the client watch a fast stream or switch to 4K, collect time-stamped notes, and unlock the download when they pay."
          />
        </>
      ),
    },
    {
      id: "checklist",
      title: "What should you check before you send a 4K video?",
      tocLabel: "Pre-send checklist",
      body: () => (
        <>
          <KeyTakeaways
            title="4K delivery checklist"
            items={[
              <>Exported at 35 to 45 Mbps (24 to 30 fps) or 53 to 68 Mbps (48 to 60 fps), H.264 MP4, Fast Start on.</>,
              <>Audio is AAC at 48 kHz, and levels are checked on phone speakers.</>,
              <>A 1080p version and any vertical cuts are exported if the quote includes them.</>,
              <>The link plays on a phone over cellular and on an ordinary laptop.</>,
              <>The client can download the original file, not only a stream.</>,
              <>Payment terms are clear before the download opens.</>,
            ]}
          />
          <p>
            If the client wants changes, a structured review round saves a lot of back and forth; see the{" "}
            <BlogLink slug="video-approval-workflow">video approval workflow</BlogLink>. And if late payments are the
            problem, read how to <BlogLink slug="get-paid-before-delivering-real-estate-photos">get paid before delivering</BlogLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What bitrate should I use to deliver 4K video?",
      answerText:
        "Start from YouTube's recommended upload settings: 35 to 45 Mbps for 4K at 24 to 30 fps, and 53 to 68 Mbps at 48 to 60 fps, in H.264. Vimeo suggests 30 to 60 Mbps for 4K. Go higher for footage with lots of fine detail.",
      answer: (
        <p>
          Start from <Ext href={YT_ENCODING}>YouTube&apos;s recommended upload settings</Ext>: 35 to 45 Mbps for 4K at 24 to
          30 fps, and 53 to 68 Mbps at 48 to 60 fps, in H.264. <Ext href={VIMEO_COMPRESSION}>Vimeo</Ext> suggests 30 to 60
          Mbps for 4K. Go higher for footage with lots of fine detail.
        </p>
      ),
    },
    {
      question: "How big is a 4K video file?",
      answerText:
        "Multiply the bitrate by the length and divide by 8. A two-minute 4K film at 40 Mbps is 40 x 120 / 8 = 600 MB. Camera originals are bigger: a drone recording at 130 Mbps writes about 975 MB per minute.",
      answer: (
        <p>
          Multiply the bitrate by the length and divide by 8. A two-minute 4K film at 40 Mbps is 40 × 120 ÷ 8 = 600 MB.
          Camera originals are bigger: a drone recording at 130 Mbps writes about 975 MB per minute.
        </p>
      ),
    },
    {
      question: "Should I send clients H.265 (HEVC) instead of H.264?",
      answerText:
        "Only if they ask for it. H.265 files are smaller, but Apple says HEVC needs iOS 11 or macOS High Sierra or later and that 1080p is more broadly compatible with older devices, and a Windows PC may need Microsoft's HEVC Video Extensions. H.264 plays almost everywhere.",
      answer: (
        <p>
          Only if they ask for it. H.265 files are smaller, but <Ext href={APPLE_HEVC}>Apple</Ext> says HEVC needs iOS 11 or
          macOS High Sierra or later and that 1080p is more broadly compatible with older devices, and a Windows PC may need
          Microsoft&apos;s{" "}
          <Ext href={MS_HEVC}>HEVC Video Extensions</Ext>. H.264 plays almost everywhere.
        </p>
      ),
    },
    {
      question: "Does streaming lower the quality of my 4K video?",
      answerText:
        "The stream is a re-encoded, lower-bitrate version, so yes, slightly. That's the point: it plays without buffering. Your original file isn't changed, so pair the stream with a full-quality view and a download of the original.",
      answer: (
        <p>
          The stream is a re-encoded, lower-bitrate version, so yes, slightly. That&apos;s the point: it plays without
          buffering. Your original file isn&apos;t changed, so pair the stream with a full-quality view and a download of
          the original.
        </p>
      ),
    },
    {
      question: "Can I deliver a 4K video by text message or AirDrop?",
      answerText:
        "It's not reliable for delivery. Apple says media sent by AirDrop, Messages or email may be converted to a more compatible format such as H.264 if the receiving device doesn't support it. Send a link to the original file instead.",
      answer: (
        <p>
          It&apos;s not reliable for delivery. <Ext href={APPLE_HEVC}>Apple</Ext> says media sent by AirDrop, Messages or
          email may be converted to a more compatible format such as H.264 if the receiving device doesn&apos;t support it.
          Send a link to the original file instead.
        </p>
      ),
    },
  ],
  related: ["how-to-send-large-video-files-to-clients", "how-to-share-videos-with-clients", "video-approval-workflow"],
  cta: {
    title: "Send 4K that plays fast and downloads untouched.",
    body: "Clients stream a 1080p version on any connection, switch to Watch in 4K to judge the real file, leave time-stamped notes, and download your original when they pay.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

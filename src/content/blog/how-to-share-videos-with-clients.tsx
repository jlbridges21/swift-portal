import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  No,
  PickGrid,
  SiteLink,
  Steps,
  Yes,
} from "@/components/blog/article-parts";
import { VideoReviewDiagram } from "@/components/blog/diagrams";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

export const article: BlogArticle = {
  slug: "how-to-share-videos-with-clients",
  title: "How to Share Videos With Clients: Private Review Links, Approvals and Final Delivery",
  seoTitle: "How to Share Videos With Clients: 7 Options Compared",
  description:
    "Share a private review link with time-stamped comments first, then the final file with download control. Compare YouTube, Vimeo, Drive and Frame.io.",
  excerpt:
    "Sharing a client video is two jobs: a private review link where the client leaves time-stamped notes and approves a version, then a final handoff they can download. Here is how to do both, with YouTube, Vimeo, Google Drive, Dropbox, Frame.io, WeTransfer and a client portal compared.",
  category: "media-delivery",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "how to share videos with clients",
  secondaryKeywords: [
    "best way to share video files with clients",
    "best way to send videos to clients",
    "share video with client for review",
    "private video link for clients",
    "client video approval",
    "how to share a video privately",
    "video review link",
  ],
  readingMinutes: 10,
  cover: {
    variant: "review",
    tint: "teal",
    label: "How-To Guide",
    alt: "Illustration of a video player with time-stamped comment markers along the timeline",
  },
  quickAnswer: {
    heading: "The short answer",
    points: [
      <>
        <strong>Split it into two links.</strong> A private review link for the cut, then a separate final handoff
        with the download.
      </>,
      <>
        <strong>For review,</strong> use a tool where the client clicks the frame and leaves a time-stamped note:
        Frame.io, Vimeo review links, Dropbox Replay or a client portal (see <BlogLink slug="frame-io-alternatives">Frame.io alternatives</BlogLink>).
      </>,
      <>
        <strong>For the final file,</strong> send the original export, not a stream. YouTube and WeTransfer are fine
        for a quick look, but not for approvals or a lasting download.
      </>,
      <>
        <strong>Keep a record:</strong> numbered versions and an explicit approval close each round before you invoice
        and deliver.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The best answer to <strong>how to share videos with clients</strong> is two links: a private review link where
        the client leaves time-stamped comments and approves a version, then a final link where they download the
        original file. Sending one public YouTube link or a Drive folder skips both the feedback record and the
        approval.
      </p>
      <p>
        Real estate agents, brand managers and homeowners usually watch on a phone, between other things. They
        won&apos;t install an app or create an account, and they&apos;ll forward your link to whoever else has an
        opinion. A good setup expects all of that.
      </p>
      <p>
        This guide covers the review stage, privacy, versions and approvals, and the final handoff, then compares seven
        common ways to share a video. If your problem is purely file size, our guide on{" "}
        <BlogLink slug="how-to-send-large-video-files-to-clients">how to send large video files to clients</BlogLink>{" "}
        covers bitrate math and transfer limits.
      </p>
    </>
  ),
  sections: [
    {
      id: "best-way-to-share",
      title: "What is the best way to share videos with clients?",
      tocLabel: "The best way",
      body: () => (
        <>
          <p>
            Every client video goes through two different moments, and each needs a different kind of link.
          </p>
          <h3>1. Review: &quot;what should change?&quot;</h3>
          <p>
            The client watches a draft and tells you what to fix. What you need here is a player that streams smoothly
            on a phone, lets the client pause and type a note tied to that second, and keeps every version and comment
            in one place. You don&apos;t want the client downloading a draft and posting it.
          </p>
          <h3>2. Delivery: &quot;here are your files&quot;</h3>
          <p>
            The approved video goes out as the original export, with the formats the client asked for, such as a
            horizontal MLS cut, a <BlogLink slug="real-estate-reels-vertical-video">vertical social cut</BlogLink>, and a branded and unbranded version. Here you care about full
            quality, a link that still works next month, and, if you want, downloads that wait for payment.
          </p>
          <p>
            Most problems come from using one tool for both. A YouTube link is great for watching and useless for a
            master file. A <BlogLink slug="wetransfer-alternatives-for-photographers">WeTransfer link</BlogLink> carries the master but expires and collects no feedback. Pick a review tool
            and a delivery method on purpose, or one platform that does both.
          </p>
          <Figure caption="Conceptual diagram: a review loop of comments, fixes and new versions, ending in an approval and the final delivery.">
            <VideoReviewDiagram />
          </Figure>
        </>
      ),
    },
    {
      id: "share-for-review",
      title: "How do you share a video with a client for review?",
      tocLabel: "Sharing for review",
      body: () => (
        <>
          <p>
            Whatever tool you use, the steps are the same. These keep a two-round revision from turning into five.
          </p>
          <Steps
            items={[
              {
                title: "Export a review copy, not the master",
                body: "A 1080p H.264 file streams fast on any phone and is small enough to upload quickly. Burn in a small \"DRAFT\" or version label if you worry about it being posted.",
              },
              {
                title: "Upload it as version 1 of a named deliverable",
                body: "Use the property address or project name and the cut, for example \"123 Gulf Shore Dr, 60s listing film, v1\", so later versions stack under the same item.",
              },
              {
                title: "Send a private link with one line of instructions",
                body: "Tell the client to pause where something should change and type the note there. First-time clients appreciate a one-sentence how-to.",
              },
              {
                title: "Ask for consolidated notes by a date",
                body: "Name one reviewer on the client side, or a deadline for everyone's notes, so you fix one round at a time.",
              },
              {
                title: "Reply, fix, resolve and upload v2",
                body: "Reply to anything unclear, mark notes resolved as you fix them, and upload the next cut as a new version of the same item.",
              },
              {
                title: "Get an explicit approval",
                body: "An approve button, not a thumbs-up text. It is your record that the round is closed and the final can be invoiced and delivered.",
              },
            ]}
          />
          <p>
            Write the number of included revision rounds in your proposal before the shoot. Two rounds is a common
            default, and it makes a third round a conversation about a fee rather than an argument.
          </p>
        </>
      ),
    },
    {
      id: "options-compared",
      title: "Which tools can you use to share videos with clients?",
      tocLabel: "7 options compared",
      body: (ctx) => (
        <>
          <p>
            Here is how seven common options handle privacy, comments, versions and downloads. Prices are entry paid
            tiers from each official page, checked December 16, 2026.
          </p>
          <ComparisonTable
            caption="Ways to share videos with clients, compared"
            columns={["Option", "Privacy", "Time-stamped comments", "Versions", "Download control", "Price"]}
            rows={[
              ["YouTube (unlisted)", "Anyone with the link; can be reshared", <No key="y1" />, <No key="y2" />, "Stream only, no original file", "Free"],
              ["Vimeo review link", "Private review links", <Yes key="v1">Time-coded, guests give name and email</Yes>, <Yes key="v2">Version history</Yes>, "Varies by plan", "See Vimeo's plans page"],
              ["Google Drive", "Anyone with the link, or named people", <No key="g1">Not built for video review</No>, <No key="g2" />, <Yes key="g3">Can block viewer downloads</Yes>, "2 TB $9.99/mo (Google One)"],
              ["Dropbox + Replay", "Links; password and expiry on higher plans", <Yes key="d1">Replay</Yes>, <Yes key="d2">Version comparison</Yes>, <Yes key="d3">Essentials, Standard and up</Yes>, "Replay add-on $10/user/mo billed annually"],
              ["Frame.io", "Share links; passphrase and expiry on Pro", <Yes key="f1">Frame-accurate</Yes>, <Yes key="f2">Version stacks</Yes>, <Yes key="f3">Pro and up</Yes>, "Free tier; Pro $15/member/mo"],
              ["WeTransfer", "Anyone with the link", <No key="w1" />, <No key="w2" />, "Download only; free links expire in 3 days", "Free up to 3 GB; see pricing page"],
              ["Client portal (ShootPortal, our product)", "Per-client project link, no account", <Yes key="s1">Time-stamped, optional point on the frame</Yes>, <Yes key="s2">Numbered versions</Yes>, <Yes key="s3">Locked until delivered; a full payment can deliver</Yes>, ctx.studioMonthly ? `${ctx.studioMonthly}/mo, all features` : "One plan, all features"],
            ]}
            note="Sources linked in the sections below. Google One price is the Google AI Plus 2 TB plan. Dropbox lists link passwords, expiration and download blocking for Essentials, Standard, Advanced and higher plans, not Plus. Vimeo's and WeTransfer's paid prices didn't load when we checked, so confirm them on their pages."
          />
          <h3>YouTube unlisted</h3>
          <p>
            YouTube&apos;s help center says unlisted videos can be seen and reshared by anyone with the link, and viewers
            don&apos;t need a Google Account (
            <Ext href="https://support.google.com/youtube/answer/157177">YouTube privacy settings</Ext>). It&apos;s the
            easiest way to show an agent a finished film or embed it on a listing page. It is not a review tool: there are
            no time-stamped private notes, no versions, and the client never gets your original file.
          </p>
          <h3>Vimeo</h3>
          <p>
            Vimeo review links carry private, time-coded collaborator comments, and anyone with the link can comment
            after giving a name and email. Replacing the file creates a new version, and earlier comments stay visible (
            <Ext href="https://help.vimeo.com/hc/en-us/articles/12426058338961">Vimeo help</Ext>). Vimeo notes that
            options vary by plan, so check its{" "}
            <Ext href="https://vimeo.com/upgrade-plan">plans page</Ext> for current prices.
          </p>
          <h3>Google Drive</h3>
          <p>
            Drive works for a quick share. Anyone with the link can view without signing in, and you can stop viewers
            from downloading, but access expiration dates are only for work and school accounts (
            <Ext href="https://support.google.com/drive/answer/2494822">Drive sharing</Ext>). Storage is cheap: Google
            One lists 2 TB for $9.99 a month (
            <Ext href="https://one.google.com/about/plans">Google One plans</Ext>). Clients still see Google&apos;s
            interface, not your brand.
          </p>
          <h3>Dropbox and Dropbox Replay</h3>
          <p>
            A plain Dropbox link previews the video. Passwords, expiration and blocking downloads are listed for
            Essentials, Standard, Advanced and higher plans (
            <Ext href="https://help.dropbox.com/share/set-link-permissions">Dropbox link settings</Ext>). Replay adds
            review and approvals with version comparison, and reviewers don&apos;t need a Dropbox account (
            <Ext href="https://help.dropbox.com/installs/dropbox-replay">Replay overview</Ext>). The Replay add-on is $10
            per user a month billed annually, or $12 monthly (
            <Ext href="https://www.dropbox.com/replay">Dropbox Replay</Ext>).
          </p>
          <h3>Frame.io</h3>
          <p>
            Frame.io is the editor&apos;s standard, with frame-accurate comments and version stacks. Its free plan
            includes share links that clients can view and comment on without an account; passphrases, link expiry,
            download control and custom-branded shares start on Pro at $15 per member a month (
            <Ext href="https://frame.io/pricing">Frame.io pricing</Ext>).
          </p>
          <h3>WeTransfer</h3>
          <p>
            WeTransfer is a delivery pipe, not a review tool. The free plan sends up to 3 GB, 10 transfers in a rolling
            30 days, and transfers expire after 3 days (
            <Ext href="https://wetransfer.com/resources/free-file-transfer/start-sending-files-for-free">WeTransfer free</Ext>
            ). Clients who come back next week find a dead link.
          </p>
          <h3>A client portal</h3>
          <p>
            A portal keeps the review, approval, invoice and download on one project page with your logo. That&apos;s
            what <SiteLink href="/video-review-approval-software">video review and approval software</SiteLink> built
            for client work does. Our roundup of the{" "}
            <BlogLink slug="best-video-review-approval-software">best video review software</BlogLink> compares nine
            tools in depth.
          </p>
        </>
      ),
    },
    {
      id: "keep-it-private",
      title: "How do you share a video privately with a client?",
      tocLabel: "Keeping it private",
      body: () => (
        <>
          <p>
            &quot;Private&quot; means different things in different tools. Check which kind you are actually getting.
          </p>
          <ul>
            <li>
              <strong>Anyone with the link.</strong> YouTube unlisted, Drive &quot;anyone with the link&quot; and plain
              Dropbox links. Hidden from search, but whoever receives the link can forward it. Fine for most listing
              videos, which end up public anyway.
            </li>
            <li>
              <strong>Password or passphrase.</strong> Dropbox on Essentials and up, Frame.io Pro, Vimeo depending on
              plan. Useful for unreleased brand work or a client who wants control.
            </li>
            <li>
              <strong>Named people only.</strong> YouTube private videos and Drive sharing to specific emails. Secure,
              but clients often hit a sign-in wall on the wrong Google account.
            </li>
            <li>
              <strong>Per-client project links.</strong> A portal link that opens that client&apos;s project. Nothing to
              sign into, and it doesn&apos;t expose your other work.
            </li>
          </ul>
          <Callout tone="tip" title="Ask before you post">
            <p>
              Agreeing up front on who owns the video and where you may show it avoids awkward requests later. Write
              your portfolio and social rights into the proposal or <BlogLink slug="photography-contract-template">usage terms</BlogLink>.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "versions-approvals",
      title: "How do you manage video versions and client approvals?",
      tocLabel: "Versions and approvals",
      body: () => (
        <>
          <p>
            Most revision chaos comes from two things: feedback on an old version, and nobody being sure what was
            approved. Three habits fix both.
          </p>
          <ul>
            <li>
              <strong>One item, many versions.</strong> Upload v2 to the same deliverable instead of sending a new link.
              The client always opens the latest cut, and the history shows what changed.
            </li>
            <li>
              <strong>Comments tied to time.</strong> &quot;Swap the drone shot at 0:42&quot; is actionable. &quot;The
              middle feels slow&quot; is a conversation. Tools that pin notes to the timeline get you more of the first
              kind.
            </li>
            <li>
              <strong>A real approval.</strong> A click on approve, recorded with a date, is the trigger for the final
              invoice and the master files.
            </li>
          </ul>
          <ProductCallout title="Get a video approved and paid on the same page">
            <p>
              In ShootPortal, clients pause the film and leave a note pinned to the second, optionally marking a spot on
              the frame. You reply and resolve, upload the next numbered version, and the client approves each
              deliverable. When
              everything is approved, the project moves to Awaiting Payment, and downloads can stay locked until the
              client pays. Clients never create an account.
            </p>
          </ProductCallout>
          <Figure caption="Real ShootPortal screen (demo data): a listing film on version 2 with time-stamped client comments, replies and Resolve buttons.">
            <AppScreen view="video-review" />
          </Figure>
        </>
      ),
    },
    {
      id: "final-delivery",
      title: "How do you send the final video to a client?",
      tocLabel: "The final handoff",
      body: () => (
        <>
          <p>
            Once the cut is approved, the client needs the actual files. A few rules make the handoff clean.
          </p>
          <ul>
            <li>
              <strong>Deliver the original export.</strong> Streaming players re-encode for playback, so a client who
              screen-records or downloads a stream gets a lower-quality copy. Give them the file you exported.
            </li>
            <li>
              <strong>Name every file.</strong> Address, cut and format, for example{" "}
              <code>123-gulf-shore_60s_16x9_unbranded.mp4</code>. Agents upload to different places, and the <BlogLink slug="mls-photo-rules">MLS
              often needs the unbranded cut</BlogLink> (see{" "}
              <SiteLink href="/glossary#branded-unbranded">branded and unbranded media</SiteLink>).
            </li>
            <li>
              <strong>Use a link that lasts.</strong> Agents come back weeks later for a relist or a price drop. Expiring
              transfers mean re-uploading old jobs.
            </li>
            <li>
              <strong>Decide when downloads open.</strong> With{" "}
              <SiteLink href="/glossary#pay-to-download">pay-to-download delivery</SiteLink>, the client watches
              everything right away but downloads unlock when the invoice is paid.
            </li>
          </ul>
          <p>
            For files over a few gigabytes, such as ProRes masters or raw drone footage, the transfer method matters more
            than the player. Our guide on{" "}
            <BlogLink slug="how-to-send-large-video-files-to-clients">how to send large video files to clients</BlogLink>{" "}
            compares the real size limits. If you deliver photos on the same job, see our comparison of{" "}
            <BlogLink slug="best-photo-video-delivery-platforms">photo and video delivery platforms</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "which-to-pick",
      title: "Which way of sharing videos should you choose?",
      tocLabel: "Which to choose",
      body: () => (
        <>
          <PickGrid
            items={[
              {
                who: "Showing a finished listing film",
                pick: "YouTube unlisted or Vimeo",
                why: "Easy to watch and embed. Send the file separately.",
              },
              {
                who: "Editors and agencies with several reviewers",
                pick: "Frame.io",
                why: "Frame-accurate comments, version stacks and team features built for post-production.",
              },
              {
                who: "Already paying for Dropbox",
                pick: "Dropbox + Replay",
                why: "Review and approvals on the storage you already use, for a per-user add-on.",
              },
              {
                who: "Real estate, drone and small video businesses",
                pick: "A client portal",
                why: "Review, approval, payment and the download on one branded project, with no client account.",
              },
            ]}
          />
          <p>
            Whatever you choose, keep the two-link habit: review first, files second. Your client gets one clear place to
            give notes, and you get a record of what they approved.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best way to send videos to clients?",
      answerText:
        "Use a private review link for drafts and a separate, lasting download link for the approved final. Review tools such as Frame.io, Vimeo review links, Dropbox Replay or a client portal collect time-stamped notes; the final handoff should be the original export, not a stream.",
      answer: (
        <p>
          Use a private review link for drafts and a separate, lasting download link for the approved final. Review
          tools such as Frame.io, Vimeo review links, Dropbox Replay or a client portal collect time-stamped notes; the
          final handoff should be the original export, not a stream.
        </p>
      ),
    },
    {
      question: "Is YouTube unlisted private enough for client videos?",
      answerText:
        "For most listing videos, yes. YouTube says unlisted videos can be seen and reshared by anyone with the link, and they don't appear in search. For unreleased brand work, use a password-protected link or share to named people instead.",
      answer: (
        <p>
          For most listing videos, yes. YouTube says unlisted videos can be seen and reshared by anyone with the link,
          and they don&apos;t appear in search. For unreleased brand work, use a password-protected link or share to
          named people instead.
        </p>
      ),
    },
    {
      question: "Do clients need an account to comment on a video?",
      answerText:
        "Not with most review tools. Frame.io share links, Dropbox Replay and Vimeo review links let reviewers comment without an account (Vimeo asks guests for a name and email). In ShootPortal, the link in each project email opens the client's project already signed in.",
      answer: (
        <p>
          Not with most review tools. Frame.io share links, Dropbox Replay and Vimeo review links let reviewers comment
          without an account (Vimeo asks guests for a name and email). In ShootPortal, the link in each project email
          opens the client&apos;s project already signed in.
        </p>
      ),
    },
    {
      question: "Can I share a video from Google Drive without letting the client download it?",
      answerText:
        "Yes. In Drive's share settings you can stop viewers and commenters from downloading, printing or copying. Access expiration dates are only available on work and school accounts.",
      answer: (
        <p>
          Yes. In Drive&apos;s share settings you can stop viewers and commenters from downloading, printing or
          copying. Access expiration dates are only available on work and school accounts.
        </p>
      ),
    },
    {
      question: "How many revision rounds should I include?",
      answerText:
        "Two rounds is a common default for listing and small commercial videos. Put the number in your proposal before the shoot, ask for consolidated notes from one reviewer, and quote extra rounds separately.",
      answer: (
        <p>
          Two rounds is a common default for listing and small commercial videos. Put the number in your proposal before
          the shoot, ask for consolidated notes from one reviewer, and quote extra rounds separately.
        </p>
      ),
    },
  ],
  related: ["best-video-review-approval-software", "how-to-send-large-video-files-to-clients", "best-photo-video-delivery-platforms"],
  cta: {
    title: "Share your next video for review and get it approved and paid on one link",
    body: "Clients leave time-stamped notes on each version, approve the final cut, pay, and download it, with no account to create.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how video review works",
  },
};

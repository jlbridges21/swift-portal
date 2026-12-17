import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { VideoReviewDiagram } from "@/components/blog/diagrams";
import { PhoneScreen } from "@/components/blog/app-screen";

const VIMEO_REVIEW_HELP = "https://help.vimeo.com/hc/en-us/articles/12426192100113-Video-review-page";
const FRAME_PRICING = "https://frame.io/pricing";
const REPLAY_HELP = "https://help.dropbox.com/installs/dropbox-replay";

export const article: BlogArticle = {
  slug: "how-to-get-client-feedback-on-video",
  title: "How to get client feedback on a video without 40 emails",
  seoTitle: "How to get client feedback on a video: one link, one round",
  description:
    "Vimeo, Frame.io and Dropbox Replay all let clients comment on a video without an account. Here is the one-link, timestamped process, with a copyable script.",
  excerpt:
    "The fastest way to get client feedback on a video is one review link where the client pauses, types a note at that exact moment, and tells you when they are done. Here is the process, the message to send with the link, and how to keep revisions to one or two rounds.",
  category: "media-delivery",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-10",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "how to get client feedback on a video",
  secondaryKeywords: [
    "client video feedback",
    "timestamped video comments",
    "video review link for clients",
    "how to collect video feedback",
    "real estate video revisions",
    "video feedback process",
    "client video approval",
  ],
  readingMinutes: 8,
  cover: {
    variant: "review",
    tint: "rose",
    label: "Guide",
    alt: "Illustration of a video frame with timestamped comment markers on the timeline",
  },
  quickAnswer: {
    heading: "How do you get client feedback on a video?",
    points: [
      <>
        <strong>Send one review link,</strong> not a file attachment and not a Drive folder.
      </>,
      <>
        <strong>Ask for timestamped comments:</strong> pause, type the change at that moment, one change per comment.
      </>,
      <>
        <strong>Ask for one finished signal,</strong> such as a &quot;Done with feedback&quot; button or a reply, so you
        start the edit once.
      </>,
      <>
        <strong>Upload the fix as version 2 on the same link</strong> and ask for approval, not another open round.
      </>,
      <>
        <strong>Put the number of revision rounds in your quote</strong> before you shoot.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Here is how to get client feedback on a video in one round: send a single review link where the client can
        pause the video and leave a comment pinned to that exact second, then ask them to tell you when they have
        finished. Every change lands on the timeline next to the frame it is about, so you never have to guess what
        &quot;the part near the end&quot; means.
      </p>
      <p>
        The 40-email version happens when feedback arrives in pieces: a text from the agent, a reply-all from the
        seller, a voice memo about the music. This guide covers the process, the message to send with the link, the
        tools that do timestamped review, and how to close the loop with an approval instead of another round.
      </p>
    </>
  ),
  sections: [
    {
      id: "why-email-fails",
      title: "Why does video feedback by email turn into 40 messages?",
      tocLabel: "Why email fails",
      body: () => (
        <>
          <p>
            Email feedback on video fails for three reasons, and none of them are the client&apos;s fault:
          </p>
          <ul>
            <li>
              <strong>No time reference.</strong> &quot;Shorten the kitchen&quot; could mean any of four clips. You
              reply to ask which one, and the thread doubles.
            </li>
            <li>
              <strong>Feedback arrives in pieces.</strong> The agent sends two notes tonight and three more tomorrow
              after the seller watches it. You either edit twice or wait without knowing if more is coming.
            </li>
            <li>
              <strong>Nobody knows which version is current.</strong> Once v2 and v3 are attachments in different
              threads, people comment on the old cut.
            </li>
          </ul>
          <p>
            The fix is a review link with timestamped comments plus a clear &quot;I&apos;m done&quot; signal. If you
            still deliver video as a Drive or Dropbox link, our guide on{" "}
            <BlogLink slug="how-to-share-videos-with-clients">how to share videos with clients</BlogLink> covers the
            delivery side; this post is about the review loop before final delivery.
          </p>
        </>
      ),
    },
    {
      id: "process",
      title: "What is the best process for collecting client video feedback?",
      tocLabel: "The process",
      body: () => (
        <>
          <p>This works for listing films, agent intro videos and drone reels alike:</p>
          <Steps
            items={[
              {
                title: "Agree on revision rounds in the quote",
                body: (
                  <p>
                    Before you shoot, state what is included, for example one round of changes to the edit, with
                    re-shoots and music swaps after approval quoted separately. It turns &quot;can you also...&quot;
                    into a simple yes with a price.
                  </p>
                ),
              },
              {
                title: "Send one review link to one decision-maker",
                body: (
                  <p>
                    Ask the agent who has the final say. If the seller or broker wants to weigh in, they comment on the
                    same link before the deadline, not in a separate thread.
                  </p>
                ),
              },
              {
                title: "Ask for one change per comment, at the moment it happens",
                body: (
                  <p>
                    Pause, type the note, move on. A comment at 0:42 that says &quot;swap for the wide shot&quot; is a
                    two-minute fix. A paragraph at the end of an email is a phone call.
                  </p>
                ),
              },
              {
                title: "Give a deadline and ask for a finished signal",
                body: (
                  <p>
                    &quot;Comments by Thursday at 5, then tap Done&quot; means you edit once with every note in hand.
                  </p>
                ),
              },
              {
                title: "Reply to each comment and resolve it as you fix it",
                body: (
                  <p>
                    If you won&apos;t make a change, say why in a reply (for example, the clip doesn&apos;t exist in
                    the footage). Resolved comments are your checklist.
                  </p>
                ),
              },
              {
                title: "Upload the fix as version 2 on the same link and ask for approval",
                body: (
                  <p>
                    The ask is now &quot;approve or flag anything we missed&quot;, not &quot;any other thoughts?&quot;.
                    Approval is what releases final delivery.
                  </p>
                ),
              },
            ]}
          />
          <Figure caption="How a timestamped review works: each comment sits on the timeline at the second it refers to.">
            <VideoReviewDiagram />
          </Figure>
        </>
      ),
    },
    {
      id: "message",
      title: "What should you send the client with the review link?",
      tocLabel: "Message to send",
      body: () => (
        <>
          <p>
            Most clients have never used a review tool. A short message turns a confusing link into a two-minute task.
            Copy this and change the details:
          </p>
          <blockquote>
            <p>Hi Dana, your first cut of 27 Harbor Light Lane is ready to review: [link]</p>
            <p>
              Press play, and when something needs changing, pause and type your note. It saves at that exact moment
              in the video, so one change per comment works best. Music, text and clip order are all fair game.
            </p>
            <p>
              Please leave everything by Thursday at 5 PM, then tap Done with feedback (or reply &quot;done&quot;). I
              will make all the changes in one pass and send version 2 for your approval. Your package includes one
              round of edits.
            </p>
          </blockquote>
          <p>
            If you send a lot of these, keep this with your other client messages in our{" "}
            <SiteLink href="/resources/photography-email-templates">photography email templates</SiteLink>.
          </p>
        </>
      ),
    },
    {
      id: "tools",
      title: "Which tools let clients leave timestamped comments?",
      tocLabel: "Tools that do it",
      body: () => (
        <>
          <p>
            You don&apos;t need a big platform, but you do need comments tied to the timeline and a way for clients to
            comment without creating an account. Checked on each vendor&apos;s own pages on December 16, 2026:
          </p>
          <ComparisonTable
            caption="Client video feedback options compared"
            columns={["Option", "Timestamped comments", "Client needs an account?", "Best for"]}
            rows={[
              ["Email or text", "No", "No", "One-line approvals only"],
              [
                "Vimeo review links",
                "Yes, time-coded on the timeline",
                "No; guests enter a name and email",
                "Videos you already host on Vimeo",
              ],
              ["Frame.io", "Yes, frame-accurate and range comments", "No, per its pricing FAQ", "Editors and agencies"],
              ["Dropbox Replay", "Yes, frame-by-frame with markups", "No, per Dropbox Help", "Teams already on Dropbox"],
              [
                "ShootPortal",
                "Yes, plus an optional point on the frame",
                "Clients open it from their portal or a one-click email link",
                "Real estate and drone businesses delivering in the same place",
              ],
            ]}
          />
          <p>
            Vimeo&apos;s help center says review links can go to people{" "}
            <Ext href={VIMEO_REVIEW_HELP}>without a Vimeo account</Ext>, and that the Free plan includes one review
            link per video. Frame.io&apos;s <Ext href={FRAME_PRICING}>pricing page</Ext> answers &quot;Do my external
            clients need to have an account?&quot; with no. Dropbox Help says Replay reviewers need{" "}
            <Ext href={REPLAY_HELP}>no special software or Dropbox account</Ext>. For a side-by-side on price and
            features, see our{" "}
            <BlogLink slug="vimeo-review-vs-frame-io-vs-dropbox-replay">Vimeo review vs Frame.io comparison</BlogLink>{" "}
            or the wider roundup of{" "}
            <BlogLink slug="best-video-review-approval-software">video review and approval software</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "shootportal",
      title: "How do you collect video feedback in ShootPortal?",
      tocLabel: "In ShootPortal",
      body: (ctx) => (
        <>
          <p>
            I started ShootPortal partly because sending clients a Google Drive folder looked unprofessional, and video
            review was the same problem. In ShootPortal the review happens on the project the client already knows, so
            feedback, versions, approval and payment sit in one place:
          </p>
          <ul>
            <li>
              <strong>Upload the cut to the project.</strong> MP4, MOV or M4V up to 5 GB per file, with uploads that
              resume if the connection drops.
            </li>
            <li>
              <strong>The client watches in the portal.</strong> Videos stream in 1080p, with a Watch in 4K option
              that switches to your original file when it is larger than 1080p. Clients sign in from a one-click email
              link, no password.
            </li>
            <li>
              <strong>They comment at the moment.</strong> Each comment saves the timestamp, and on the review page
              they can also click one spot on the frame to mark what they mean.
            </li>
            <li>
              <strong>They tap Done with feedback.</strong> In the media viewer, that flags the video as needing
              changes and notifies you, so you know the notes are complete.
            </li>
            <li>
              <strong>You reply, resolve and add version 2</strong> to the same review thread, with a note on what
              changed.
            </li>
            <li>
              <strong>The client approves the deliverable,</strong> and the project shows when everything is
              approved. If you turn on Unlock downloads after delivery, full-resolution downloads open once the project
              is delivered.
            </li>
          </ul>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: the client reviewing version 2 of a listing film on a phone.">
            <PhoneScreen view="phone-video-review" />
          </Figure>
          <ProductCallout
            title="Get every video note in one round, pinned to the second it's about"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              Clients comment on the timeline, tap Done with feedback when they are finished, and approve the final
              version in the same portal where they pay and download. See{" "}
              <SiteLink href="/video-review-approval-software">video review and approval</SiteLink> for the full
              feature list.
            </p>
          </ProductCallout>
          <Callout tone="note" title="What it doesn't do">
            <p>
              ShootPortal comments are single timestamps with an optional point on the frame. There is no drawing on
              the frame, no in/out range comments, no team-only comments and no Premiere or Final Cut integration. If
              your editor needs comments inside the editing app, Frame.io or Dropbox Replay fits better.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "revisions",
      title: "How do you stop endless revision rounds?",
      tocLabel: "Stopping endless rounds",
      body: () => (
        <>
          <p>Most extra rounds come from scope that was never written down. A few rules that hold up:</p>
          <ul>
            <li>
              <strong>Separate changes from new work.</strong> Trimming a clip or fixing a typo in a title card is a
              change. A new music track after approval, a second version for vertical social, or re-shooting the
              backyard at twilight is new work with a price.
            </li>
            <li>
              <strong>Count rounds, not comments.</strong> Ten comments in one batch is one round. Two comments a day
              for a week is seven.
            </li>
            <li>
              <strong>Approval closes the edit.</strong> Ask for it in writing on the final version. With a review
              tool, the approval is recorded on the video itself.
            </li>
            <li>
              <strong>Plan the edit before you shoot.</strong> Most &quot;can we add...&quot; requests are shots the
              agent expected and didn&apos;t ask for. A shared{" "}
              <BlogLink slug="real-estate-video-shot-list">real estate video shot list</BlogLink> fixes that up front.
            </li>
          </ul>
          <p>
            Large originals take time to upload, so budget it before you promise a turnaround; the{" "}
            <SiteLink href="/tools/video-upload-time-calculator">video upload time calculator</SiteLink> estimates it
            from your file size and upload speed.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Can clients leave video feedback without creating an account?",
      answerText:
        "Yes, with most review tools. Vimeo review links, Frame.io share links and Dropbox Replay all let outside reviewers comment without an account of their own, according to each vendor's help or pricing pages. In ShootPortal, clients open the project from a one-click email link with no password.",
      answer: (
        <p>
          Yes, with most review tools. Vimeo review links, Frame.io share links and Dropbox Replay all let outside
          reviewers comment without an account of their own, according to each vendor&apos;s help or pricing pages. In
          ShootPortal, clients open the project from a one-click email link with no password.
        </p>
      ),
    },
    {
      question: "How many revision rounds should a real estate video include?",
      answerText:
        "There is no standard, so decide and write it in your quote. One round of edit changes is a common, easy-to-explain starting point, with re-shoots, new music after approval or extra versions priced separately.",
      answer: (
        <p>
          There is no standard, so decide and write it in your quote. One round of edit changes is a common,
          easy-to-explain starting point, with re-shoots, new music after approval or extra versions priced separately.
        </p>
      ),
    },
    {
      question: "What if the agent and the seller give conflicting feedback?",
      answerText:
        "Agree before you send the link that the agent is the decision-maker. Ask the seller to comment on the same link, then let the agent approve the final version. Conflicting notes on one timeline are far easier to settle than notes in two email threads.",
      answer: (
        <p>
          Agree before you send the link that the agent is the decision-maker. Ask the seller to comment on the same
          link, then let the agent approve the final version. Conflicting notes on one timeline are far easier to settle
          than notes in two email threads.
        </p>
      ),
    },
    {
      question: "Should clients review a low-resolution proxy or the final file?",
      answerText:
        "A smooth-playing stream is fine for edit notes about timing, clips and text. Color and sharpness notes need the full-quality file, so offer it for the final check. In ShootPortal the client watches a 1080p stream and can switch to Watch in 4K for the original.",
      answer: (
        <p>
          A smooth-playing stream is fine for edit notes about timing, clips and text. Color and sharpness notes need
          the full-quality file, so offer it for the final check. In ShootPortal the client watches a 1080p stream and
          can switch to Watch in 4K for the original.
        </p>
      ),
    },
    {
      question: "Can clients draw on the video frame to show a change?",
      answerText:
        "In some tools. Dropbox Help mentions on-screen markups in Replay, and Frame.io lists annotations. ShootPortal lets the client click one point on the frame with each comment, but it has no drawing tools.",
      answer: (
        <p>
          In some tools. Dropbox Help mentions on-screen markups in Replay, and Frame.io lists annotations. ShootPortal
          lets the client click one point on the frame with each comment, but it has no drawing tools.
        </p>
      ),
    },
  ],
  related: [
    "vimeo-review-vs-frame-io-vs-dropbox-replay",
    "best-video-review-approval-software",
    "how-to-share-videos-with-clients",
  ],
  cta: {
    title: "Collect video notes, approval and payment in one place",
    body: "Clients comment at the exact second, tap Done with feedback when they finish, approve version 2 and download once the project is delivered.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

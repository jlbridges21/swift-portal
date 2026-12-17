import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  No,
  SiteLink,
  Steps,
  Yes,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";
import { VideoReviewDiagram } from "@/components/blog/diagrams";

const FRAMEIO = "https://frame.io/pricing";
const VIMEO_REVIEW = "https://vimeo.com/product/video-review-comments";

export const article: BlogArticle = {
  slug: "video-approval-workflow",
  title: "Video approval workflow for small production teams",
  seoTitle: "Video approval workflow for small teams: 6 stages",
  description:
    "Frame.io's free plan allows 2 members and 2 GB. Here are the 6 stages of a video approval workflow for small teams, plus roles and revision rules.",
  excerpt:
    "A video approval workflow moves every cut along one path: numbered versions, time-stamped feedback from one link, resolved notes, a recorded approval and delivery tied to final payment. Here are the six stages, who does what on a small team, the rules that keep rounds short, and the tools that run it.",
  category: "media-delivery",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-21",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "video approval workflow",
  secondaryKeywords: [
    "video approval process",
    "video review and approval workflow",
    "client video approval",
    "video feedback workflow",
    "video revision process",
    "video approval software for small teams",
    "how to get video approved by client",
  ],
  readingMinutes: 8,
  cover: {
    variant: "review",
    tint: "emerald",
    label: "Workflow Guide",
    alt: "Illustration of a video frame with time-stamped review comments on an emerald background",
  },
  quickAnswer: {
    heading: "What does a good video approval workflow look like?",
    points: [
      <>
        <strong>One path for every cut:</strong> internal check, numbered version, client feedback, fixes, next version,
        approval.
      </>,
      <>
        <strong>Feedback at a timestamp, in one place,</strong> never scattered across email and texts.
      </>,
      <>
        <strong>One decision-maker on the client side</strong> and a set number of included revision rounds.
      </>,
      <>
        <strong>Approval recorded,</strong> then final payment, then the full-quality download.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        A <strong>video approval workflow</strong> is the fixed path every cut follows from first upload to final
        sign-off: you upload a numbered version, the client leaves time-stamped comments from one link, you resolve each
        note and upload the next version, and the client&apos;s approval is recorded before final payment and delivery.
        For a small production team, the point is that nobody has to ask which version is current or where the notes
        are.
      </p>
      <p>
        Big studios solve this with producers and dedicated review seats. Small teams, two to five people making listing
        films, brand videos or event recaps, need something lighter. Below are the six stages, who does what, the rules
        that keep revision rounds short, and how the main tools handle it.
      </p>
    </>
  ),
  sections: [
    {
      id: "stages",
      title: "What are the stages of a video approval workflow?",
      tocLabel: "The six stages",
      body: () => (
        <>
          <Figure caption="Conceptual diagram: a cut moves from upload to time-stamped feedback, a new version and approval.">
            <VideoReviewDiagram />
          </Figure>
          <Steps
            items={[
              {
                title: "Agree the brief and the revision policy",
                body: "Before shooting, write down the deliverables, length, music approach, the number of included revision rounds and who on the client side approves. This one paragraph prevents most approval fights.",
              },
              {
                title: "Review internally first",
                body: "The editor exports, someone else watches the whole cut once on a phone and once on a large screen, and fixes obvious problems before the client sees it.",
              },
              {
                title: "Share version 1 from one review link",
                body: "Upload the cut as version 1 and send one link. The client should never have to download a file to give feedback.",
              },
              {
                title: "Collect time-stamped feedback by a deadline",
                body: "Ask for all notes from all stakeholders by a date, each pinned to the moment in the video. Consolidated notes make a round; drip-fed notes make five.",
              },
              {
                title: "Resolve every note and upload version 2",
                body: "Reply to anything unclear, fix the rest, mark each note resolved and add a short version note listing what changed.",
              },
              {
                title: "Record approval, collect payment, deliver",
                body: "The client approves the final version in writing, the final invoice goes out, and the full-quality download opens once it is paid.",
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "roles",
      title: "Who does what in a small team's approval process?",
      tocLabel: "Roles",
      body: () => (
        <>
          <p>
            On a team of two to five, one person often wears several hats. That&apos;s fine, as long as each job has an
            owner.
          </p>
          <ComparisonTable
            caption="Roles in a small-team video approval workflow"
            columns={["Role", "Does", "Doesn't"]}
            rows={[
              ["Editor", "Exports versions, replies to notes, fixes and uploads the next version", "Negotiate scope or extra rounds"],
              ["Producer or owner", "Sets the revision policy, does the internal review, resolves scope questions, sends invoices", "Edit around unclear notes without asking"],
              ["Client decision-maker", "Consolidates feedback from their side and gives final approval", "Forward the link for open-ended comments after approval"],
              ["Other stakeholders (seller, co-agent, marketing lead)", "Comment by the deadline through the same link", "Approve, unless named as the decision-maker"],
            ]}
          />
          <p>
            The rule that matters most is one decision-maker. When a listing agent, a seller and a broker can all
            approve, the last opinion wins and rounds never end.
          </p>
        </>
      ),
    },
    {
      id: "rules",
      title: "How do you keep video revision rounds short?",
      tocLabel: "Keeping rounds short",
      body: () => (
        <>
          <ul>
            <li>
              <strong>Include a set number of rounds,</strong> commonly two, and price extra rounds in your terms before the
              shoot.
            </li>
            <li>
              <strong>Feedback only through the review link.</strong> If a note arrives by text, add it to the link
              yourself and reply there, so the record stays in one place.
            </li>
            <li>
              <strong>Every note at a timestamp.</strong> &quot;The middle part drags&quot; becomes &quot;0:42 to 0:55
              feels slow&quot;.
            </li>
            <li>
              <strong>Name versions, not files.</strong> v1, v2, v3 on the same thread beats Final_FINAL_2.mp4.
            </li>
            <li>
              <strong>Approval is final.</strong> Changes after approval are a new request, quoted separately.
            </li>
          </ul>
          <p>
            Our guide to <BlogLink slug="how-to-get-client-feedback-on-video">getting client feedback on video</BlogLink>{" "}
            has wording you can send with each version, and{" "}
            <BlogLink slug="real-estate-photo-revision-requests">handling revision requests</BlogLink> covers how to say
            no to out-of-scope changes politely.
          </p>
        </>
      ),
    },
    {
      id: "tools",
      title: "Which tools run a video approval workflow for small teams?",
      tocLabel: "Tools compared",
      body: () => (
        <>
          <p>
            Most small teams pick between a dedicated review tool, a video host with review features, and a client
            portal that combines review with invoicing and delivery. Prices below are from official pages on December 16,
            2026.
          </p>
          <ComparisonTable
            caption="Video approval tools for small teams"
            columns={["Tool", "Entry price", "Client comments without an account", "Payment and delivery on the same page"]}
            rows={[
              ["Frame.io", "Free (2 members, 2 GB, 2 projects); Pro $15 per member a month, up to 5 members", "Not stated on the pricing page", <No key="f" />],
              ["Vimeo", "Review comments on any paid plan", <Yes key="v">Yes, from the review link</Yes>, <No key="v2" />],
              ["ShootPortal (our product)", "One flat plan", <Yes key="s">Yes, from the project link</Yes>, <Yes key="s2">Invoice, approval and download on one project</Yes>],
            ]}
            note={
              <>
                Sources: <Ext href={FRAMEIO}>Frame.io pricing</Ext> and{" "}
                <Ext href={VIMEO_REVIEW}>Vimeo review comments</Ext>. Frame.io&apos;s Pro plan adds passphrase-protected
                shares, share link expiration and download permissions.
              </>
            }
          />
          <p>
            <strong>Pick Frame.io</strong> if your team lives in post-production and wants a dedicated review tool with
            protected share links. <strong>Pick Vimeo</strong> if you already host there and only need comments.{" "}
            <strong>Pick ShootPortal</strong> if your clients are agents or local businesses and you want the review, the
            invoice and the delivery on the same project. Our{" "}
            <BlogLink slug="best-video-review-approval-software">video review and approval software comparison</BlogLink>{" "}
            and <BlogLink slug="frame-io-alternatives">Frame.io alternatives</BlogLink> cover more options.
          </p>
        </>
      ),
    },
    {
      id: "in-shootportal",
      title: "How the video approval workflow runs in ShootPortal",
      tocLabel: "Doing it in ShootPortal",
      body: (ctx) => (
        <>
          <p>Here is each stage as it looks in ShootPortal, for you and for the client.</p>
          <ul>
            <li>
              <strong>Upload.</strong> Upload MP4, MOV or M4V files up to 5 GB each to the project. Large files upload in
              resumable chunks, so a dropped connection doesn&apos;t restart a big export. The{" "}
              <SiteLink href="/tools/video-upload-time-calculator">video upload time calculator</SiteLink> estimates how
              long yours will take.
            </li>
            <li>
              <strong>Versions.</strong> Each review thread holds numbered versions with version notes, so v2 sits under
              v1, not in a new email.
            </li>
            <li>
              <strong>Feedback.</strong> The client opens the project from the email link, with no account, and leaves
              comments pinned to a timestamp, optionally with a click on the spot in the frame. Anyone you shared the
              project with can comment too, and replies are threaded.
            </li>
            <li>
              <strong>Resolve.</strong> Your team marks notes resolved or reopens them. In the media viewer, the client can
              tap Done with feedback, which flags the video as needing changes and notifies you.
            </li>
            <li>
              <strong>Approve.</strong> The client approves or rejects each deliverable, with a comment if they reject it.
              Once everything is approved, the project shows it, and approvals lock after the final payment.
            </li>
            <li>
              <strong>Deliver.</strong> Playback streams at 1080p, with a Watch in 4K option when the source is larger.
              With Unlock downloads after delivery on, the full-quality download opens when the project is delivered.
            </li>
          </ul>
          <Figure caption="Real ShootPortal screen: a listing film on version 2, with time-stamped client comments, replies and Resolve buttons (sample data).">
            <AppScreen view="video-review" />
          </Figure>
          <ProductCallout title="Collect time-stamped feedback, record approval and get paid on one project">
            <p>
              Versions, comments, approvals, the invoice and the download live on the same project, and clients never
              create an account.
              {ctx.trialDays > 0 ? <> Try it with your next cut free for {ctx.trialDays} days.</> : null}
            </p>
          </ProductCallout>
          <Callout tone="note" title="What ShootPortal's video review doesn't do">
            <p>
              No drawing on frames (a comment can mark one point), no comments across a time range, no team-only comments
              hidden from the client, and no formats beyond MP4, MOV and M4V. If you need those, a dedicated tool like
              Frame.io fits better. See the{" "}
              <SiteLink href="/video-review-approval-software">video review and approval software</SiteLink> page for the
              full feature list.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "bottlenecks",
      title: "Where do video approvals usually get stuck?",
      tocLabel: "Common bottlenecks",
      body: () => (
        <>
          <p>When a project stalls, it is almost always at one of these points, and each has a simple fix.</p>
          <ComparisonTable
            caption="Common video approval bottlenecks and fixes"
            columns={["Bottleneck", "What it looks like", "Fix"]}
            rows={[
              ["No feedback at all", "The link sits unopened for a week", "Send a short follow-up with a feedback date, then a call if the date passes"],
              ["Feedback in pieces", "Three people send notes on three days", "Name one decision-maker who consolidates notes by a deadline"],
              ["Vague notes", "\"Make it pop\" or \"something feels off\"", "Ask for a timestamp and one example of what they want instead"],
              ["Scope creep", "New shots or a different song in round three", "Point to the brief, then quote the change as a new request"],
              ["Wrong version reviewed", "Notes on v1 after v2 was posted", "Keep all versions in one thread and say which is current in every message"],
            ]}
          />
          <p>
            The fixes only work if they were agreed up front, which is why the brief and revision policy are stage one,
            not an afterthought.
          </p>
        </>
      ),
    },
    {
      id: "after-approval",
      title: "What happens after the client approves the video?",
      tocLabel: "After approval",
      body: () => (
        <>
          <p>
            Approval should trigger three things in order: the final invoice, delivery of the full-quality file, and an
            archive of the project files. Send the file the way the client will use it: a 1080p version for social and
            the MLS, the full-resolution master for their own archive. Our guide to{" "}
            <BlogLink slug="how-to-deliver-4k-video-to-clients">delivering 4K video to clients</BlogLink> covers file
            sizes and formats.
          </p>
          <p>
            Keep the review thread. When the same client asks for a 30-second cut of the same film six months later, the
            approved version and every note are still on the project.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How many revision rounds should a video include?",
      answerText:
        "Two rounds is a common default for small production teams. Write the number into your terms before the shoot, ask for consolidated feedback each round, and quote extra rounds or changes after approval separately.",
      answer: (
        <p>
          Two rounds is a common default for small production teams. Write the number into your terms before the shoot,
          ask for consolidated feedback each round, and quote extra rounds or changes after approval separately.
        </p>
      ),
    },
    {
      question: "How do clients leave time-stamped comments on a video?",
      answerText:
        "Send them a review link from a tool that supports it, such as Vimeo, Frame.io or ShootPortal. They pause the video and type a note that is saved at that moment. In ShootPortal and Vimeo, clients don't need an account to comment.",
      answer: (
        <p>
          Send them a review link from a tool that supports it, such as <BlogLink slug="vimeo-review-vs-frame-io-vs-dropbox-replay">Vimeo, Frame.io</BlogLink> or ShootPortal. They pause the
          video and type a note that is saved at that moment. In ShootPortal and Vimeo, clients don&apos;t need an account
          to comment.
        </p>
      ),
    },
    {
      question: "Should clients approve a video before paying?",
      answerText:
        "Yes. Let the client approve the final version, then send the final invoice, and release the full-quality download once it's paid. They can watch the video before paying, so approval isn't blind.",
      answer: (
        <p>
          Yes. Let the client approve the final version, then send the final invoice, and release the full-quality
          download once it&apos;s paid. They can watch the video before paying, so approval isn&apos;t blind.
        </p>
      ),
    },
    {
      question: "Is Frame.io free for small teams?",
      answerText:
        "Frame.io has a free plan for up to 2 members with 2 GB of storage and up to 2 projects. Its Pro plan is $15 per member a month for up to 5 members, per Frame.io's pricing page in December 2026.",
      answer: (
        <p>
          Frame.io has a free plan for up to 2 members with 2 GB of storage and up to 2 projects. Its Pro plan is $15 per
          member a month for up to 5 members, per Frame.io&apos;s pricing page in December 2026.
        </p>
      ),
    },
    {
      question: "What is the largest video I can upload for review in ShootPortal?",
      answerText:
        "Up to 5 GB per file, in MP4, MOV or M4V. Large files upload in resumable chunks, and playback streams at 1080p with a Watch in 4K option when the source is larger.",
      answer: (
        <p>
          Up to 5 GB per file, in MP4, MOV or M4V. Large files upload in resumable chunks, and playback streams at 1080p
          with a Watch in 4K option when the source is larger.
        </p>
      ),
    },
  ],
  related: ["best-video-review-approval-software", "how-to-get-client-feedback-on-video", "frame-io-alternatives"],
  cta: {
    title: "Run your next cut from v1 to paid download on one project",
    body: "Numbered versions, time-stamped client comments, per-deliverable approval and the final invoice in one place. Clients comment and pay from a link, no account needed.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

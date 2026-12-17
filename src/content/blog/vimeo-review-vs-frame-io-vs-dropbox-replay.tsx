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
import { ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

const VIMEO_REVIEW_HELP = "https://help.vimeo.com/hc/en-us/articles/12426192100113-Video-review-page";
const VIMEO_VERSIONS_HELP = "https://help.vimeo.com/hc/en-us/articles/12426058338961-How-to-manage-video-versions-and-access-history";
const VIMEO_PRICING = "https://vimeo.com/pricing";
const FRAME_PRICING = "https://frame.io/pricing";
const FRAME_CLIENT_LINKS = "https://help.frame.io/en/articles/9105242-share-links-explained-for-clients";
const ADOBE_FRAME = "https://blog.adobe.com/en/publish/2021/10/07/adobe-completes-frameio-acquisition";
const REPLAY = "https://www.dropbox.com/replay";
const REPLAY_HELP = "https://help.dropbox.com/installs/dropbox-replay";
const DROPBOX_PLANS = "https://www.dropbox.com/plans";

export const article: BlogArticle = {
  slug: "vimeo-review-vs-frame-io-vs-dropbox-replay",
  title: "Vimeo review vs Frame.io vs Dropbox Replay for client video approval",
  seoTitle: "Vimeo review vs Frame.io vs Dropbox Replay (2027)",
  description:
    "Frame.io Pro is $15 per member a month; Dropbox Replay is a $10 add-on billed yearly. Compare client access, comments, versions and approval side by side.",
  excerpt:
    "Vimeo review, Frame.io and Dropbox Replay all let a client comment on a video without an account. They differ in price, comment tools, versions and what happens after approval. We compare them for real estate and drone video, including where our own product, ShootPortal, fits and where it doesn't.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-15",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "vimeo review vs frame.io",
  secondaryKeywords: [
    "frame.io vs vimeo",
    "dropbox replay vs frame.io",
    "vimeo review page",
    "dropbox replay review",
    "client video approval software",
    "video review tool for clients",
    "frame.io alternative for real estate video",
  ],
  readingMinutes: 13,
  disclosure: true,
  cover: {
    variant: "versus",
    tint: "indigo",
    label: "3 Tools Compared",
    alt: "Illustration of two app windows side by side with a versus badge between them",
  },
  quickAnswer: {
    heading: "Vimeo review vs Frame.io vs Dropbox Replay: quick answer",
    points: [
      <>
        <strong>Frame.io</strong> has the deepest review tools (frame-accurate and range comments, annotations, version
        stacks) and the most editing-app integrations. Pro is $15 per member a month.
      </>,
      <>
        <strong>Dropbox Replay</strong> is the cheapest full tool if you already pay for Dropbox: a $10 per user a
        month add-on billed annually, with a limited version on some plans.
      </>,
      <>
        <strong>Vimeo review</strong> makes sense when Vimeo already hosts and embeds your videos; the Free plan includes
        one review link per video.
      </>,
      <>
        <strong>ShootPortal</strong> (our product) is for real estate and drone businesses that want review, approval,
        payment and delivery on the same project, with simpler comment tools.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        In the Vimeo review vs Frame.io question, Frame.io is the stronger review tool and Vimeo is the simpler choice
        if your videos already live on Vimeo; Dropbox Replay sits between them and costs least if you already pay for
        Dropbox. All three let a client comment on a video without creating an account.
      </p>
      <p>
        The bigger difference for a real estate or drone business is what happens around the review: where the client
        finds the link, whether approval means anything, and how the final file gets paid for and delivered. We checked
        every price and feature below on each vendor&apos;s own site on December 16, 2026. ShootPortal is our product,
        so we include it, say where it fits, and say plainly where the other three are better.
      </p>
    </>
  ),
  sections: [
    {
      id: "comparison",
      title: "How do Vimeo review, Frame.io and Dropbox Replay compare?",
      tocLabel: "Side-by-side",
      body: (ctx) => (
        <>
          <p>
            This table covers what matters when the reviewer is a client, not an editor. &quot;Not stated&quot; means
            the vendor&apos;s pages we checked don&apos;t say either way.
          </p>
          <ComparisonTable
            caption="Client video review tools compared (checked December 16, 2026)"
            columns={["", "Vimeo review", "Frame.io", "Dropbox Replay", "ShootPortal"]}
            highlightColumn={4}
            rows={[
              [
                "Price",
                "Check Vimeo's pricing page",
                "Free; Pro $15 and Team $25 per member a month",
                "$10 per user a month billed annually ($12 monthly) add-on",
                ctx.studioMonthly ? `${ctx.studioMonthly}/mo, one plan, every feature` : "One plan, every feature",
              ],
              [
                "Free option",
                "1 review link per video on Free",
                "Free: 2 members, 2 GB, 2 projects",
                "Limited version (4 file uploads on Plus and team plans)",
                ctx.trialDays > 0 ? `${ctx.trialDays}-day trial, no card` : "Free trial",
              ],
              [
                "Client needs an account?",
                <No key="v1">No; guests enter name and email</No>,
                <No key="f1">No</No>,
                <No key="d1">No</No>,
                "Client portal with one-click email sign-in",
              ],
              [
                "Timestamped comments",
                <Yes key="v2" />,
                <Yes key="f2">Frame-accurate and range</Yes>,
                <Yes key="d2">Frame-by-frame</Yes>,
                <Yes key="s2">Single timestamp</Yes>,
              ],
              [
                "Drawing on the frame",
                "Not stated",
                <Yes key="f3">Annotations</Yes>,
                <Yes key="d3">On-screen markups</Yes>,
                <No key="s3">One point marker only</No>,
              ],
              [
                "Versions",
                <Yes key="v4">Previous versions toggle</Yes>,
                <Yes key="f4">Version stacks</Yes>,
                <Yes key="d4">Versions in one place</Yes>,
                <Yes key="s4">Numbered versions, notes</Yes>,
              ],
              [
                "Client approval",
                <Yes key="v5">Status can be set to Approved</Yes>,
                <Yes key="f5">Reviewers can set a status</Yes>,
                "Final approval mentioned, not detailed",
                <Yes key="s5">Approve or request changes per item</Yes>,
              ],
              [
                "Link passwords / expiry",
                "Password on paid plans; expiry",
                "Passphrase and expiry on Pro",
                "Password-protected links with the add-on",
                <No key="s6">No password links</No>,
              ],
              [
                "Editing-app integrations",
                "Not stated",
                <Yes key="f7">Premiere, After Effects and more</Yes>,
                <Yes key="d7">Premiere, Final Cut, Resolve, more</Yes>,
                <No key="s7">None</No>,
              ],
              [
                "Payment and delivery after approval",
                <No key="v8" />,
                <No key="f8" />,
                <No key="d8" />,
                <Yes key="s8">Invoices, pay-to-unlock downloads</Yes>,
              ],
            ]}
            note="Sources: Vimeo Help Center, frame.io/pricing, Frame.io Help Center, dropbox.com/replay, dropbox.com/plans and Dropbox Help. ShootPortal is our product."
          />
          <p>
            Prices change often in this category. Always confirm on{" "}
            <Ext href={VIMEO_PRICING}>Vimeo&apos;s pricing page</Ext>, <Ext href={FRAME_PRICING}>Frame.io pricing</Ext>{" "}
            and the <Ext href={REPLAY}>Dropbox Replay page</Ext> before you buy.
          </p>
        </>
      ),
    },
    {
      id: "vimeo",
      title: "What is Vimeo review good for?",
      tocLabel: "Vimeo review",
      body: () => (
        <>
          <p>
            Vimeo&apos;s review page is a share link on a video you already host. According to the{" "}
            <Ext href={VIMEO_REVIEW_HELP}>Vimeo Help Center</Ext>, review links can go to people &quot;even those
            without a Vimeo account or a team seat&quot;; guests type their name and email before they comment.
            Comments are time-coded on the timeline, and clicking one jumps to that moment.
          </p>
          <p>What it does well:</p>
          <ul>
            <li>
              <strong>Approval status.</strong> With the Change status option turned on, reviewers can mark the video
              as Approved.
            </li>
            <li>
              <strong>Versions.</strong> A View previous versions toggle lets reviewers see earlier cuts, and{" "}
              <Ext href={VIMEO_VERSIONS_HELP}>version management</Ext> replaces the video with a new edit while keeping
              its link.
            </li>
            <li>
              <strong>Hosting and embedding in one place.</strong> The approved cut is already the video you embed on
              the agent&apos;s listing page or your site.
            </li>
          </ul>
          <p>Where it falls short for client work:</p>
          <ul>
            <li>
              <strong>Plan limits.</strong> The help center says the Free plan includes one review link per video;
              more review links, password protection and custom branding need a paid plan (it names Creator, Core,
              Professional, Studio and Enterprise). Vimeo&apos;s plan prices were not readable on its pricing page when
              we checked, so we don&apos;t quote them here.
            </li>
            <li>
              <strong>No drawing tools mentioned.</strong> The help article describes written, time-coded comments
              only.
            </li>
            <li>
              <strong>Nothing after approval.</strong> Invoicing, payment and photo delivery happen somewhere else.
            </li>
          </ul>
          <p>
            <strong>Pick Vimeo review if</strong> you already pay for Vimeo to host listing films and want the review
            on the same video you will embed.
          </p>
        </>
      ),
    },
    {
      id: "frame-io",
      title: "What is Frame.io good for?",
      tocLabel: "Frame.io",
      body: () => (
        <>
          <p>
            Frame.io, which <Ext href={ADOBE_FRAME}>Adobe acquired in 2021</Ext>, is the most complete review tool of
            the three. Its{" "}
            <Ext href={FRAME_PRICING}>pricing page</Ext> lists four plans:
          </p>
          <ComparisonTable
            caption="Frame.io plans (frame.io/pricing, December 16, 2026)"
            columns={["Plan", "Price", "Members", "Storage"]}
            rows={[
              ["Free", "$0", "Up to 2", "2 GB, up to 2 projects"],
              ["Pro", "$15 per member a month + tax", "Up to 5", "2 TB + 2 TB per extra member"],
              ["Team", "$25 per member a month + tax", "Up to 15", "3 TB + 2 TB per extra member"],
              ["Enterprise", "Custom", "Custom", "Custom"],
            ]}
            note="Frame.io says annual plans are discounted 13%."
          />
          <p>What it does well:</p>
          <ul>
            <li>
              <strong>Comment tools.</strong> Frame-accurate and range-based comments, comment attachments and
              annotations. The Team plan adds internal comments, so your editor&apos;s notes stay separate from the
              client&apos;s.
            </li>
            <li>
              <strong>Versions and status.</strong> Version stacks keep every cut together. Frame.io&apos;s{" "}
              <Ext href={FRAME_CLIENT_LINKS}>guide for clients</Ext> explains that the sender can let reviewers set a
              field such as status on the asset, and that reviewers can draw on the video with a paintbrush tool.
            </li>
            <li>
              <strong>Share controls.</strong> Pro adds passphrase-protected shares, link expiration, custom-branded
              shares, and the option to turn off downloads or comments. Frame.io&apos;s pricing FAQ says external
              clients don&apos;t need an account.
            </li>
            <li>
              <strong>Editing-app integration.</strong> Comments show up inside Adobe apps, so an editor in Premiere
              Pro can work through notes without switching windows.
            </li>
          </ul>
          <p>Where it falls short for a real estate media business:</p>
          <ul>
            <li>
              <strong>Per-member pricing.</strong> Every editor and coordinator who needs to manage reviews is another
              seat.
            </li>
            <li>
              <strong>It stops at approval.</strong> It doesn&apos;t invoice the agent, take payment or hold the files
              until the bill is paid.
            </li>
            <li>
              <strong>More than most agents need.</strong> An agent approving a 90-second listing film rarely needs
              range comments or version stacks.
            </li>
          </ul>
          <p>
            <strong>Pick Frame.io if</strong> you or your editors cut in Premiere or After Effects, you handle several
            rounds on longer brand or commercial pieces, or you need internal comments. We cover the wider field in{" "}
            <BlogLink slug="frame-io-alternatives">Frame.io alternatives</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "replay",
      title: "What is Dropbox Replay good for?",
      tocLabel: "Dropbox Replay",
      body: () => (
        <>
          <p>
            Dropbox Replay is review and approval for video, audio, images and PDFs, built into Dropbox. The{" "}
            <Ext href={REPLAY}>Replay page</Ext> prices the add-on at $10 per user a month billed annually ($120 a
            year), or $12 billed monthly, and says Basic users must move to Plus or higher to buy it. Dropbox&apos;s{" "}
            <Ext href={DROPBOX_PLANS}>plans page</Ext> lists a limited Replay on Plus, Standard and Advanced:
            &quot;4 file uploads, live review, versions, and video collaboration.&quot;
          </p>
          <p>What it does well:</p>
          <ul>
            <li>
              <strong>No account for reviewers.</strong> <Ext href={REPLAY_HELP}>Dropbox Help</Ext> says reviewers
              need no special software or Dropbox account.
            </li>
            <li>
              <strong>Markups and versions.</strong> Frame-by-frame feedback with on-screen markups, every version with
              its comments in one place, and unresolved comments carried over to the next version.
            </li>
            <li>
              <strong>Big files and editing apps.</strong> The Replay page lists uploads up to 150 GB and integrations
              with Premiere Pro, After Effects, Final Cut Pro, DaVinci Resolve and Pro Tools.
            </li>
            <li>
              <strong>Price if you already use Dropbox.</strong> Your existing storage covers the uploads.
            </li>
          </ul>
          <p>Where it falls short:</p>
          <ul>
            <li>
              <strong>Approval is thin on detail.</strong> The pages we checked mention getting final approval and
              resolving comments but don&apos;t describe an approval status the client sets.
            </li>
            <li>
              <strong>Delivery is still a Dropbox link.</strong> For many agents that is fine; if you want a branded
              hand-off, see our take on{" "}
              <BlogLink slug="google-drive-vs-dropbox-photo-delivery">Google Drive vs Dropbox for photo delivery</BlogLink>
              .
            </li>
          </ul>
          <p>
            <strong>Pick Dropbox Replay if</strong> your footage and finals already live in Dropbox and your editor
            uses one of the supported apps.
          </p>
        </>
      ),
    },
    {
      id: "client-experience",
      title: "What does the client see when they open the link?",
      tocLabel: "The client's side",
      body: () => (
        <>
          <p>
            Agents judge the tool in the first ten seconds. Here is what each one asks of the person reviewing, based
            on the vendors&apos; own help pages:
          </p>
          <ul>
            <li>
              <strong>Vimeo review:</strong> the video plays on a Vimeo review page. Before the first comment, a guest
              types a name and email. Comments sit on the timeline, and clicking one jumps to that moment. If you turned
              on the status option, the reviewer can mark the video Approved.
            </li>
            <li>
              <strong>Frame.io:</strong> the client opens a share link in the browser. Frame.io&apos;s{" "}
              <Ext href={FRAME_CLIENT_LINKS}>guide for clients</Ext> says a reviewer who isn&apos;t signed in is
              asked for a name and email on the first comment, and can pick a paintbrush to draw on the frame. One
              catch: once they leave that session, they can&apos;t edit the comments they left.
            </li>
            <li>
              <strong>Dropbox Replay:</strong> the client opens the review link in the browser with no Dropbox account
              and leaves frame-by-frame comments and markups.
            </li>
            <li>
              <strong>ShootPortal:</strong> the client opens their project in your branded portal from a one-click email
              link (no password). The video sits next to the photos, any tour link and the invoice. They comment at the
              moment, tap Done with feedback, and later approve the final version on the same page.
            </li>
          </ul>
          <p>
            The first three are a link per video. That is fine for one film, but a listing with photos, a drone reel
            and a vertical cut means three or more links, plus a separate gallery. If agents keep asking &quot;where was
            that link again?&quot;, a single project page helps more than better comment tools. Our comparison of{" "}
            <BlogLink slug="best-photography-client-portals">client portals for photographers</BlogLink> goes deeper on
            that.
          </p>
        </>
      ),
    },
    {
      id: "cost",
      title: "What does each option cost a small video business?",
      tocLabel: "Cost for a small team",
      body: (ctx) => (
        <>
          <p>
            Take a common setup: the owner plus one editor, both needing to upload and manage reviews, with clients
            reviewing for free. Using the published prices we checked:
          </p>
          <ComparisonTable
            caption="Monthly cost for 2 people managing reviews (clients review free in all four)"
            columns={["Option", "What you pay", "What's included"]}
            rows={[
              [
                "Frame.io Pro",
                "2 members x $15 = $30 a month + tax, about 13% less billed annually",
                "4 TB storage (2 TB + 2 TB for the extra member); review only",
              ],
              [
                "Dropbox Replay",
                "2 users x $10 = $20 a month billed annually, on top of a Dropbox Plus or higher plan",
                "Review only; storage comes from your Dropbox plan",
              ],
              ["Vimeo review", "Depends on the Vimeo plan; check its pricing page", "Hosting, embeds and review links"],
              [
                "ShootPortal",
                ctx.studioMonthly ? `${ctx.studioMonthly} a month for the business` : "One plan for the business",
                "Review plus booking, invoices, payments, photo delivery and websites; staff accounts are not limited",
              ],
            ]}
          />
          <p>
            The review tool is rarely the biggest cost. The time spent chasing approval and payment across email,
            Dropbox and an invoicing app usually is. If you want to put a number on that time, the{" "}
            <SiteLink href="/tools/photographer-hourly-rate-calculator">photographer hourly rate calculator</SiteLink>{" "}
            shows what an hour of admin costs you, and{" "}
            <BlogLink slug="how-much-to-charge-for-real-estate-video">what to charge for real estate video</BlogLink>{" "}
            covers building revision rounds into the price.
          </p>
        </>
      ),
    },
    {
      id: "privacy",
      title: "How do you keep an unreleased listing video private during review?",
      tocLabel: "Keeping review links private",
      body: () => (
        <>
          <p>
            A listing film often goes to review before the listing is live, and some sellers don&apos;t want the
            interior public early. Each tool handles this differently:
          </p>
          <ul>
            <li>
              <strong>Vimeo:</strong> the help center says password protection needs a paid plan. On Free you can set
              a review link to expire up to one month out.
            </li>
            <li>
              <strong>Frame.io:</strong> Pro adds passphrase-protected shares, link expiration and the option to turn
              off downloads or comments on a share.
            </li>
            <li>
              <strong>Dropbox Replay:</strong> password-protected links come with the Replay add-on, and you choose who
              can view, download and comment.
            </li>
            <li>
              <strong>ShootPortal:</strong> there are no password-protected links. Clients see the video inside their
              signed-in portal, invites to other people can expire after 24 hours, a week, 30 or 60 days or on a
              custom date, and full-resolution downloads can stay locked until the project is delivered. A public
              link to a video exists only if you create one, and you can reset or disable it.
            </li>
          </ul>
          <p>
            Whatever you use, turn off downloads on the review link and send the final file only after approval and
            payment. Our guide on how to{" "}
            <BlogLink slug="get-paid-before-delivering-real-estate-photos">get paid before delivering</BlogLink> walks
            through the order of steps.
          </p>
        </>
      ),
    },
    {
      id: "shootportal",
      title: "Where does ShootPortal fit for client video approval?",
      tocLabel: "Where ShootPortal fits",
      body: (ctx) => (
        <>
          <p>
            ShootPortal is not a dedicated review tool. It is business software for real estate photographers, drone
            pilots and videographers, and video review is one part of the project, next to the booking, invoice,
            photos and delivery. That changes what approval means: the client approves on the same project they pay
            on, and the files they download are the version they approved.
          </p>
          <ul>
            <li>
              <strong>Upload:</strong> MP4, MOV or M4V up to 5 GB per file, with resumable uploads.
            </li>
            <li>
              <strong>Watch:</strong> a 1080p adaptive stream, with Watch in 4K switching to your original when it is
              larger than 1080p. The full review page plays the original by default.
            </li>
            <li>
              <strong>Comment:</strong> each comment saves the timestamp and an optional single point clicked on the
              frame. Threaded replies; your team resolves and reopens comments.
            </li>
            <li>
              <strong>Versions:</strong> numbered versions with version notes on one review thread.
            </li>
            <li>
              <strong>Done with feedback:</strong> in the media viewer, the client taps it when finished, which flags
              the video as needing changes and notifies you.
            </li>
            <li>
              <strong>Approve:</strong> clients approve or request changes on each deliverable (video, photos, tours,
              documents), and the project shows when everything is approved. Approvals lock after the final payment.
            </li>
            <li>
              <strong>Get paid, then deliver:</strong> with Unlock downloads after delivery turned on, full-resolution
              downloads open when the project is marked Delivered, which can happen automatically when a Stripe payment
              clears the balance.
            </li>
          </ul>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: a listing film on version 2 with time-stamped client comments, replies and Resolve buttons.">
            <AppScreen view="video-review" />
          </Figure>
          <ProductCallout
            title="Get a listing film approved and paid for on the same project"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              Timestamped client comments, numbered versions, per-item approval and downloads that unlock on delivery,
              in the portal where the agent already books and pays. See{" "}
              <SiteLink href="/video-review-approval-software">video review and approval in ShootPortal</SiteLink>.
            </p>
          </ProductCallout>
          <Callout tone="note" title="What the other three do better">
            <p>
              Frame.io and Dropbox Replay have drawing tools, editing-app integrations and password-protected links;
              ShootPortal has none of these. Frame.io also has range comments and internal comments on Team. Replay takes files up to 150 GB against ShootPortal&apos;s 5 GB. If your
              editor lives in Premiere, use one of them for the editing rounds.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "which",
      title: "Which one should you pick?",
      tocLabel: "Which to pick",
      body: () => (
        <>
          <PickGrid
            items={[
              {
                who: "Videos already hosted on Vimeo",
                pick: "Vimeo review",
                why: "Review happens on the same video you embed, and Free covers one review link per video.",
              },
              {
                who: "Editors in Premiere or After Effects",
                pick: "Frame.io",
                why: "Deepest comment tools and Adobe integration; pay per member.",
              },
              {
                who: "Everything already in Dropbox",
                pick: "Dropbox Replay",
                why: "Cheapest full add-on, large files, Final Cut and Resolve integrations.",
              },
              {
                who: "Real estate and drone businesses billing agents",
                pick: "ShootPortal",
                why: "Review, approval, invoice and delivery on one project, with fewer comment tools.",
              },
            ]}
          />
          <p>
            Some businesses use two: Frame.io or Replay between the shooter and the editor, then the client-facing
            review and delivery in a portal. If you go that way, keep the client on a single link so feedback doesn&apos;t
            split across tools. Our guide on{" "}
            <BlogLink slug="how-to-get-client-feedback-on-video">how to get client feedback on a video</BlogLink>{" "}
            includes a message to send with the review link.
          </p>
        </>
      ),
    },
    {
      id: "trial-checklist",
      title: "How do you test a video review tool before committing?",
      tocLabel: "Test before you buy",
      body: () => (
        <>
          <p>Run one real job through each tool you are considering. It takes an afternoon:</p>
          <Steps
            items={[
              {
                title: "Upload your largest typical file",
                body: (
                  <p>
                    A 4K drone and interior film is often several gigabytes. Time it with the{" "}
                    <SiteLink href="/tools/video-upload-time-calculator">video upload time calculator</SiteLink> and
                    check it against the tool&apos;s file limit.
                  </p>
                ),
              },
              {
                title: "Send the link to a friend on a phone",
                body: <p>Most agents review on a phone between showings. Can they comment without help?</p>,
              },
              {
                title: "Leave three comments and reply to one",
                body: <p>Check that you get notified and that each comment jumps to the right moment.</p>,
              },
              {
                title: "Upload version 2",
                body: <p>Confirm the client sees the new cut on the same link and old comments stay attached to v1.</p>,
              },
              {
                title: "Approve, then deliver",
                body: (
                  <p>
                    Note every step from approval to the agent holding the final file and you holding the payment. That
                    gap is where most of the admin lives.
                  </p>
                ),
              },
            ]}
          />
          <p>
            For a wider view, our roundup of the{" "}
            <BlogLink slug="best-video-review-approval-software">best video review and approval software</BlogLink>{" "}
            compares more tools, and{" "}
            <BlogLink slug="how-to-send-large-video-files-to-clients">how to send large video files to clients</BlogLink>{" "}
            covers final delivery of big masters.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is Vimeo review free?",
      answerText:
        "Partly. Vimeo's help center says the Free plan includes one review link per video. More review links, password protection and custom branding need a paid plan. Check Vimeo's pricing page for current plan prices.",
      answer: (
        <p>
          Partly. Vimeo&apos;s help center says the Free plan includes one review link per video. More review links,
          password protection and custom branding need a paid plan. Check{" "}
          <Ext href={VIMEO_PRICING}>Vimeo&apos;s pricing page</Ext> for current plan prices.
        </p>
      ),
    },
    {
      question: "Do clients need a Frame.io account to leave comments?",
      answerText:
        "No. Frame.io's pricing page FAQ says external clients don't need an account to view and comment through a share link.",
      answer: (
        <p>
          No. Frame.io&apos;s pricing page FAQ says external clients don&apos;t need an account to view and comment
          through a share link.
        </p>
      ),
    },
    {
      question: "Is Dropbox Replay included with my Dropbox plan?",
      answerText:
        "A limited version is. Dropbox's plans page lists Replay on Plus, Standard and Advanced with 4 file uploads. The full add-on is $10 per user a month billed annually or $12 billed monthly, and Basic users must upgrade to Plus or higher first.",
      answer: (
        <p>
          A limited version is. Dropbox&apos;s plans page lists Replay on Plus, Standard and Advanced with 4 file
          uploads. The full add-on is $10 per user a month billed annually or $12 billed monthly, and Basic users must
          upgrade to Plus or higher first.
        </p>
      ),
    },
    {
      question: "Which tool lets clients draw on the video?",
      answerText:
        "Frame.io lists annotations and Dropbox Replay lists on-screen markups. Vimeo's review page help describes written, time-coded comments only. ShootPortal lets the client mark a single point on the frame with each comment but has no drawing tools.",
      answer: (
        <p>
          Frame.io lists annotations and Dropbox Replay lists on-screen markups. Vimeo&apos;s review page help
          describes written, time-coded comments only. ShootPortal lets the client mark a single point on the frame
          with each comment but has no drawing tools.
        </p>
      ),
    },
    {
      question: "Can I use ShootPortal with Frame.io?",
      answerText:
        "Yes, side by side, but they don't connect. ShootPortal has no Frame.io or editing-app integration. Some businesses run editor rounds in Frame.io, then upload the client cut to the ShootPortal project for client review, approval, payment and delivery.",
      answer: (
        <p>
          Yes, side by side, but they don&apos;t connect. ShootPortal has no Frame.io or editing-app integration. Some
          businesses run editor rounds in Frame.io, then upload the client cut to the ShootPortal project for client
          review, approval, payment and delivery.
        </p>
      ),
    },
  ],
  related: ["frame-io-alternatives", "best-video-review-approval-software", "how-to-get-client-feedback-on-video"],
  cta: {
    title: "Get listing videos approved, paid for and delivered in one place",
    body: "Clients comment at the exact second, approve version 2 in their portal, pay the invoice and download the files you delivered.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

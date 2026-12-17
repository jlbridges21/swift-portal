import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  InlineCta,
  PickGrid,
  SiteLink,
  Steps,
  ToolCard,
} from "@/components/blog/article-parts";
import { BestFitPanel, ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { TwoSidedScreens } from "@/components/blog/app-screen";

const FRAME_PRICING = "https://frame.io/pricing";
const REPLAY = "https://www.dropbox.com/replay";
const DROPBOX_PLANS = "https://www.dropbox.com/plans";
const VIMEO_PRICING = "https://vimeo.com/pricing";
const VIMEO_REVIEW_HELP = "https://help.vimeo.com/hc/en-us/articles/12426192100113-Video-review-page";
const WIPSTER = "https://www.wipster.io/pricing";
const FILESTAGE = "https://filestage.io/pricing/";
const ZIFLOW = "https://www.ziflow.com/pricing";
const KROCK = "https://krock.io/pricing/";

export const article: BlogArticle = {
  slug: "frame-io-alternatives",
  title: "7 Frame.io Alternatives for Video Client Review in 2027",
  seoTitle: "Frame.io Alternatives (2027): 7 Review Tools Compared",
  description:
    "Frame.io Pro is $15 per member a month. Compare 7 Frame.io alternatives, from Dropbox Replay to Wipster, on price, versions, approvals and client access.",
  excerpt:
    "Who should stay on Frame.io, who should leave, and seven Frame.io alternatives compared on price, versions, approvals and what your client has to do to leave a note.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "frame.io alternatives",
  secondaryKeywords: [
    "frame.io alternative",
    "wipster alternative",
    "dropbox replay vs frame.io",
    "frame.io pricing",
    "free frame.io alternative",
    "video review tool for clients",
    "client video approval",
    "frame.io competitors",
  ],
  readingMinutes: 13,
  cover: { variant: "review", tint: "teal", label: "Video Review", alt: "Illustration of a video frame with time-stamped comment markers on a teal background" },
  disclosure: true,
  quickAnswer: {
    heading: "The short answer",
    points: [
      <>
        <strong>Stay on Frame.io</strong> if you run a post-production team: its Premiere Pro and Final Cut Pro
        integrations and Camera to Cloud are the reasons to pay per member.
      </>,
      <>
        <strong>Already on Dropbox?</strong> Dropbox Replay is the cheapest switch: a limited version comes with
        paid Dropbox plans, and the full add-on is $10 per user a month billed annually.
      </>,
      <>
        <strong>Agencies with approval chains</strong> fit Filestage or Ziflow, which build multi-step approvals
        but start around $199 a month.
      </>,
      <>
        <strong>Small video businesses delivering to clients</strong> fit ShootPortal (our product): time-stamped
        comments that can mark a spot on the frame, numbered versions and client approval sit on the same project as
        the invoice and the download.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The best <strong>frame.io alternatives</strong> depend on why you use it. If your team <BlogLink slug="real-estate-video-editing-software">cuts in Premiere</BlogLink> and
        shoots to the cloud, few tools replace Frame.io; if you mainly send finished edits to clients for notes, a
        simpler review tool, or one built into your delivery and invoicing, usually costs less and confuses clients
        less.
      </p>
      <p>
        I&apos;m Jackson, a real estate and drone photographer on the Gulf Coast of Alabama, and I built ShootPortal,
        one of the tools below, so read this as a disclosed comparison. Every competitor price and feature here comes
        from the vendor&apos;s own pricing page, checked on December 16, 2026 and linked so you can confirm it.
      </p>
    </>
  ),
  sections: [
    {
      id: "why-leave",
      title: "Why do people look for Frame.io alternatives?",
      tocLabel: "Why people switch",
      body: () => (
        <>
          <p>
            Frame.io, now part of Adobe, is the reference product for video review. People rarely leave because it
            works badly. They leave because they pay for a post-production platform and use a slice of it.
          </p>
          <h3>1. Per-member pricing adds up</h3>
          <p>
            Pro is $15 per member a month and Team is $25 per member a month, with annual billing saving 13% (
            <Ext href={FRAME_PRICING}>Frame.io pricing</Ext>). A three-person shop on Team pays $75 a month before
            tax, and Pro stops at 5 members.
          </p>
          <h3>2. The review is only one step of the client job</h3>
          <p>
            For a small video business, review sits between a booking and a payment. Frame.io handles the middle, so
            the client gets a review link from one tool, an invoice from another and a download link from a third.
            That&apos;s three things to explain to a client who just wants to approve the edit.
          </p>
          <h3>3. Built for editors, not clients</h3>
          <p>
            Most of what makes Frame.io special (panel integrations, camera uploads, enterprise security) helps the
            people making the video. If your reviewers are clients, a plainer review page is often enough.
          </p>
          <h3>4. Storage you don&apos;t need</h3>
          <p>
            Pro includes 2TB plus 2TB per additional member. That&apos;s generous for raw footage and more than you
            need if you only upload final cuts for approval.
          </p>
        </>
      ),
    },
    {
      id: "stay",
      title: "Who should stay on Frame.io?",
      tocLabel: "Who should stay",
      body: () => (
        <>
          <p>A fair comparison starts with what you would give up. Stay on Frame.io if these matter to you:</p>
          <ul>
            <li>
              <strong>Editing-app integrations.</strong> Frame.io lists Premiere and Final Cut Pro integrations and a
              Lightroom connection on its pricing page, and After Effects and LumaFusion on its{" "}
              <Ext href="https://frame.io/integrations">integrations page</Ext>. Comments land where the editor
              works. None of the client-focused tools below, ShootPortal included, offers that.
            </li>
            <li>
              <strong>Camera to Cloud.</strong> Files go from supported cameras and devices (Frame.io names Atomos,
              Canon, Fujifilm, Leica, Nikon, Panasonic LUMIX, RED and Teradek) straight to Frame.io during the shoot (
              <Ext href="https://frame.io/c2c">Camera to Cloud</Ext>). It&apos;s listed even on the free plan.
            </li>
            <li>
              <strong>Share controls.</strong> Pro adds passphrase-protected shares, link expiry, the option to
              disable downloads or comments and to hide previous versions, and a static watermark.
            </li>
            <li>
              <strong>Enterprise needs.</strong> Single sign-on, forensic watermarking and DRM are on Enterprise.
            </li>
          </ul>
          <Callout tone="note" title="The simple rule">
            <p>
              If the people commenting are your editors, keep Frame.io. If they&apos;re your clients, the
              alternatives below are worth a look.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "frame-pricing",
      title: "How much does Frame.io cost?",
      tocLabel: "Frame.io pricing",
      body: () => (
        <>
          <p>Here is what Frame.io lists today, on monthly billing:</p>
          <ComparisonTable
            caption="Frame.io plans, checked December 16, 2026"
            columns={["Plan", "Price", "Members", "Storage"]}
            rows={[
              ["Free", "$0", "2", "2GB, up to 2 projects"],
              ["Pro", "$15 per member/month", "Up to 5", "2TB + 2TB per additional member"],
              ["Team", "$25 per member/month", "Up to 15", "3TB + 2TB per additional member"],
              ["Enterprise", "Custom", "Custom", "Custom"],
            ]}
            note={
              <>
                From <Ext href={FRAME_PRICING}>Frame.io&apos;s pricing page</Ext>, plus tax. Annual billing saves 13%.
                Pro and Team offer a free trial; the page doesn&apos;t state its length.
              </>
            }
          />
          <p>
            The free plan is a real option for a one-person business sending a few edits a month: 2 members and 2GB.
            Most people who outgrow it do so on storage or project count, not features.
          </p>
        </>
      ),
    },
    {
      id: "at-a-glance",
      title: "Frame.io alternatives at a glance",
      tocLabel: "Comparison table",
      body: () => (
        <>
          <p>
            &quot;Not stated&quot; means the vendor&apos;s pricing page doesn&apos;t say. Prices are the lowest paid
            tier on the billing terms shown.
          </p>
          <ComparisonTable
            caption="Frame.io alternatives compared"
            columns={["Tool", "Lowest paid price", "Free option", "Versions", "Approvals", "Best for"]}
            rows={[
              ["Frame.io (baseline)", "$15/member/mo", "Yes, 2 members, 2GB", "Yes", "Not detailed on pricing page", "Post-production teams"],
              ["ShootPortal", "One flat plan", "Free trial", "Numbered versions", "Client approves the deliverable on the project", "Video businesses delivering to clients"],
              ["Dropbox Replay", "$10/user/mo add-on (annual)", "Limited on Basic", "Version comparison", "Mentioned, not detailed", "Teams already on Dropbox"],
              ["Vimeo review", "Check pricing page", "Check pricing page", "Not stated", "Not stated", "Videos already hosted on Vimeo"],
              ["Wipster", "$9.95/mo (annual)", "Free trial", "Version comparison", "Not stated", "Light, low-cost review"],
              ["Filestage", "$199/mo (annual)", "Yes, 5 files/mo", "Unlimited", "Approve or request changes", "Marketing and agency approvals"],
              ["Ziflow", "$199/mo (annual)", "Yes, 2 users, 2GB", "Unlimited", "Staged workflows", "Multi-step proofing"],
              ["Krock.io", "$10/user", "Yes, 1 user, 2GB", "Compare versions (Pro)", "Mentioned, not detailed", "Animation and storyboard teams"],
            ]}
            note={<>All competitors checked on their official pricing pages on December 16, 2026. Links are in each profile below.</>}
          />
        </>
      ),
    },
    {
      id: "alternatives",
      title: "The 7 best Frame.io alternatives",
      tocLabel: "The 7 alternatives",
      body: (ctx) => (
        <>
          <p>
            ShootPortal is first because it&apos;s ours, and we&apos;d rather say so than bury it. It is not a
            like-for-like Frame.io replacement; it replaces Frame.io for one kind of business. The rest are ordered from
            closest to Frame.io to most specialized.
          </p>

          <ToolCard
            rank={1}
            id="alt-shootportal"
            name="ShootPortal"
            url="/"
            isShootPortal
            tagline="Client video review on the same project as the booking, invoice and delivery"
            pricing={
              ctx.studioMonthly ? (
                <>
                  {ctx.studioMonthly}/month{ctx.studioAnnual ? <> or {ctx.studioAnnual}/month billed annually</> : null}
                  , one plan with every feature and staff accounts that are not limited.{" "}
                  {ctx.trialDays > 0 ? <>{ctx.trialDays}-day free trial, no card.</> : null}
                </>
              ) : (
                <>
                  One flat plan. See <SiteLink href="/pricing">current pricing</SiteLink>.
                </>
              )
            }
            bestFor="Real estate videographers, drone pilots and small video businesses whose reviewers are clients."
            pros={[
              "Time-stamped comments, optionally pinned to a spot on the frame; you reply and resolve them",
              "Numbered versions, and the client approves the finished cut on the project",
              "Clients open the review from the project email with no account or password",
              "Payment, full-size downloads and public video pages live on the same project",
            ]}
            cons={[
              "No Premiere, Final Cut or Resolve integration, and no Camera to Cloud",
              "Built for a business and its clients, not for an internal editing team",
              "One plan only, so you pay for booking and delivery tools even if you only want review",
            ]}
          >
            <p>
              You upload the cut to the project as version 1. The client clicks the link in their email, lands on the
              project already signed in, pauses on a frame, taps the spot and types the change. You reply, resolve the
              note, upload version 2, and the client approves it. Then they pay and download from the same page.
            </p>
            <Figure caption="Left: your side of a video review, with version 2 of a listing film and time-stamped client comments. Right: the client marking a change on their phone.">
              <TwoSidedScreens business="video-review" client="phone-video-review" />
            </Figure>
          </ToolCard>

          <ToolCard
            rank={2}
            id="alt-replay"
            name="Dropbox Replay"
            url={REPLAY}
            tagline="Review and approval inside Dropbox, with editing-app integrations"
            pricing={
              <>
                Add-on $10 per user/month billed annually or $12 monthly; requires Dropbox Plus or higher. Paid Dropbox
                plans include a limited version with 4 file uploads. <Ext href={REPLAY}>Replay page</Ext>,{" "}
                <Ext href={DROPBOX_PLANS}>Dropbox plans</Ext>
              </>
            }
            bestFor="Teams whose footage already lives in Dropbox."
            pros={[
              "Integrations with Premiere Pro, Final Cut Pro, DaVinci Resolve, After Effects and Pro Tools (per its FAQ)",
              "Live reviews, version comparison, captions and password-protected links",
              "Files already in Dropbox don't count against storage twice",
            ]}
            cons={["The included version caps you at 4 file uploads", "A Dropbox subscription is required for the add-on", "Approvals are mentioned but not detailed"]}
          >
            <p>
              Replay is the closest Frame.io swap for editors, and the cheapest if you <BlogLink slug="dropbox-vs-picdrop-vs-pic-time">already pay for Dropbox</BlogLink>. It
              takes uploads up to 150GB and media up to 12 hours long.
            </p>
          </ToolCard>

          <ToolCard
            rank={3}
            id="alt-vimeo"
            name="Vimeo review"
            url={VIMEO_REVIEW_HELP}
            tagline="Review links on videos you already host on Vimeo"
            pricing={
              <>
                Vimeo&apos;s plan names and prices were changing when we checked, so we haven&apos;t quoted them. See{" "}
                <Ext href={VIMEO_PRICING}>Vimeo pricing</Ext>.
              </>
            }
            bestFor="Businesses that already host client videos on Vimeo."
            pros={[
              "Review links from the Share panel; viewers see time-coded comments on the timeline",
              "Presentation mode shares a view-only version with no comments",
              "Hosting, player and review in one subscription",
            ]}
            cons={["Plan lineup and which tier includes which review controls were unclear on official pages", "No invoicing or paid download"]}
          >
            <p>
              Vimeo&apos;s <Ext href={VIMEO_REVIEW_HELP}>help center</Ext> describes review links as a way to collect
              private, time-coded feedback. Confirm what your plan includes before you move work over.
            </p>
          </ToolCard>

          <ToolCard
            rank={4}
            id="alt-wipster"
            name="Wipster"
            url={WIPSTER}
            tagline="Simple, low-cost video review with unlimited reviewers"
            pricing={
              <>
                Light $9.95/month billed annually ($11.95 monthly), 50GB. Team $19.95 per user/month billed annually
                ($25 monthly), from 250GB. Enterprise custom. <Ext href={WIPSTER}>Official pricing</Ext>
              </>
            }
            bestFor="Solo editors and small teams who want review and nothing else."
            pros={["Unlimited reviewers on every plan", "Version comparison, HD playback and password protection", "Premiere Pro, After Effects and Slack integrations; free trial with no card"]}
            cons={["Disabling downloads and managing share links are Enterprise features", "Frame-accurate comments and approvals not stated on the pricing page"]}
          />

          <ToolCard
            rank={5}
            id="alt-filestage"
            name="Filestage"
            url={FILESTAGE}
            tagline="Approval workflows for marketing teams and agencies"
            pricing={
              <>
                Free plan (5 new files a month, 1 active project). Starter $199/month and Business $329/month on yearly
                billing, or $249 and $399 monthly. <Ext href={FILESTAGE}>Official pricing</Ext>
              </>
            }
            bestFor="Agencies where several stakeholders must sign off."
            pros={["Video review with timestamps and annotations on every plan", "Unlimited versions; approve or request changes", "14-day trial of Business features"]}
            cons={["Priced for teams, not freelancers", "Extra decision types and automations start on Business"]}
          />

          <ToolCard
            rank={6}
            id="alt-ziflow"
            name="Ziflow"
            url={ZIFLOW}
            tagline="Online proofing with staged approval workflows"
            pricing={
              <>
                Free (2 users, 2GB). Standard $199/month and Pro $329/month, billed annually. Enterprise by quote.{" "}
                <Ext href={ZIFLOW}>Official pricing</Ext>
              </>
            }
            bestFor="Brands and agencies that run sequential or parallel review stages."
            pros={["Unlimited proofs and reviewers on all plans", "Timestamped video comments and range comments", "2 or 3 workflow stages on Standard and Pro"]}
            cons={["Expensive for a small business", "Free plan keeps 60 days of review history"]}
          />

          <ToolCard
            rank={7}
            id="alt-krock"
            name="Krock.io"
            url={KROCK}
            tagline="Review plus storyboard and animatic tools"
            pricing={
              <>
                Free (1 user, 2GB). Pro $10 per user, 2TB. Enterprise from $400 for 100+ users. 1 month free on annual
                billing. <Ext href={KROCK}>Official pricing</Ext>
              </>
            }
            bestFor="Animation and pre-production teams."
            pros={["Unlimited reviewers", "Compare versions and share link expiry on Pro", "Storyboard and animatic export; 7-day trial"]}
            cons={["The pricing page shows both 'no seat limits' and 10 member seats for Pro, so confirm", "Approval workflow not detailed"]}
          />

          <InlineCta
            trialDays={ctx.trialDays}
            title="Get your next edit approved and paid on one page"
            body="Upload the cut, let the client leave time-stamped notes, post version 2, and unlock the download once they pay the balance. No account for the client to create."
          />
        </>
      ),
    },
    {
      id: "shootportal-review",
      title: "How does ShootPortal video review work for client projects?",
      tocLabel: "ShootPortal video review",
      body: () => (
        <>
          <p>
            ShootPortal is business software for real estate photographers, drone pilots and videographers, and video
            review is one part of the project. That&apos;s the whole difference from Frame.io: review isn&apos;t a
            separate place.
          </p>
          <ul>
            <li>
              <strong>Comments pinned to the moment.</strong> The client pauses, can tap a spot on the frame, and writes
              the note. It saves the time and any marked spot, and shows as a marker on the timeline.
            </li>
            <li>
              <strong>Replies and resolve.</strong> You answer in a thread and mark each note resolved, so nothing gets
              lost between rounds.
            </li>
            <li>
              <strong>Numbered versions.</strong> Each new cut is the next version of the same review, and the client
              approves the finished cut on the project.
            </li>
            <li>
              <strong>No client account.</strong> The link in each project email opens the project already signed in.
              You can also invite a co-listing agent by email to comment, or send a view-only link.
            </li>
            <li>
              <strong>Then payment and delivery.</strong> Downloads can stay locked until the balance is paid, and finished
              films can go on a public video page or an embeddable player.
            </li>
          </ul>
          <p>
            What it doesn&apos;t do: integrations with editing apps, Camera to Cloud, or enterprise controls like SSO.
            The <SiteLink href="/video-review-approval-software">video review and approval software</SiteLink> page
            shows each screen, and our guide to the{" "}
            <BlogLink slug="best-video-review-approval-software">best video review software</BlogLink> compares nine
            tools on client feedback alone. For the two side by side, see{" "}
            <SiteLink href="/compare/frame-io">ShootPortal vs Frame.io</SiteLink>.
          </p>
          <ProductCallout title="Send your next listing film for review with the invoice attached">
            <p>
              Upload the cut, and the client gets one link to comment on the frame, approve, pay and download.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "which-fits",
      title: "Which Frame.io alternative fits your business?",
      tocLabel: "Which one fits",
      body: () => (
        <>
          <p>Match the tool to who leaves the comments and what happens after approval.</p>
          <PickGrid
            items={[
              { who: "Editors in Premiere or Final Cut", pick: "Frame.io or Dropbox Replay", why: "Both list editing-app integrations; Replay is cheaper if you already pay for Dropbox." },
              { who: "Clients approving finished edits", pick: "ShootPortal", why: "Review, approval, payment and download on one project, with no client account." },
              { who: "Agencies with sign-off chains", pick: "Filestage or Ziflow", why: "Staged approvals and decision types for several stakeholders." },
              { who: "You want the cheapest dedicated tool", pick: "Wipster Light or Krock.io Pro", why: "Around $10 a month, with unlimited reviewers." },
              { who: "Your videos already live on Vimeo", pick: "Vimeo review", why: "Review links on the same videos you host and embed." },
              { who: "Animation or storyboards", pick: "Krock.io", why: "Storyboard and animatic tools next to review." },
            ]}
          />
          <h3>Looking for a Wipster alternative instead?</h3>
          <p>
            The same logic applies. If Wipster&apos;s limits are about team features, Frame.io Team or Ziflow are the
            step up. If the problem is that review, invoice and delivery live in three places, a <BlogLink slug="best-photography-client-portals">client-project tool</BlogLink>
            such as ShootPortal solves that, and Krock.io is the closest like-for-like swap on price.
          </p>
          <BestFitPanel
            heading="ShootPortal is a good Frame.io alternative if:"
            fits={[
              { who: "Your reviewers are clients", why: "They comment from the project link without making an account." },
              { who: "You also deliver and invoice", why: "Approval, payment and full-size downloads happen on one page." },
              { who: "You shoot listings or aerials", why: "Booking with drive time, photo delivery and property websites come in the same plan." },
              { who: "Per-member bills sting", why: "One plan, and staff accounts are not limited." },
            ]}
            notFor={[
              "Post-production teams that need comments inside Premiere, Final Cut or Resolve.",
              "Productions that rely on Camera to Cloud or forensic watermarking.",
            ]}
          />
        </>
      ),
    },
    {
      id: "switch",
      title: "How do you switch from Frame.io without losing feedback?",
      tocLabel: "How to switch",
      body: () => (
        <>
          <Steps
            items={[
              { title: "Finish open reviews first", body: "Let current projects reach approval in Frame.io. Moving a review mid-round loses the comment history clients are looking at." },
              { title: "Export what you need to keep", body: "Download final masters and any comment lists you want for your records before you downgrade." },
              { title: "Check old share links", body: "Clients bookmark review links. Decide how long the old links must keep working, and keep the free plan if you need them live." },
              { title: "Run one new job end to end", body: "Send the next client edit through the new tool, from first cut to approval and delivery, before you move everything." },
              { title: "Tell clients what changes", body: "One short email: where the link will come from and that they don't need an account, if that's true of your new tool." },
            ]}
          />
          <p>
            If you deliver large files outside the review, our guide on{" "}
            <BlogLink slug="how-to-share-videos-with-clients">how to share videos with clients</BlogLink> compares links,
            portals and transfer services, and the <SiteLink href="/glossary#listing-video">listing video</SiteLink>{" "}
            glossary entry covers the deliverable most real estate clients review.
          </p>
        </>
      ),
    },
    {
      id: "verdict",
      title: "Should you leave Frame.io?",
      body: (ctx) => (
        <>
          <p>
            Not if your editors live in it. Frame.io&apos;s integrations and Camera to Cloud are worth the per-member
            price for post-production. But if you mostly send finished edits to clients, you&apos;re paying for tools
            your reviewers never touch, and your client still juggles separate links for review, payment and files.
          </p>
          <p>
            For that kind of business, pick by what happens after approval. If nothing does, Wipster or Krock.io are
            cheap and simple. If <BlogLink slug="get-paid-before-delivering-real-estate-photos">payment and delivery follow</BlogLink>, keep them on one project.
          </p>
          <p>
            Replacing more than review? Our guides to <BlogLink slug="honeybook-alternatives">HoneyBook alternatives</BlogLink>,{" "}
            <BlogLink slug="dubsado-alternatives">Dubsado alternatives</BlogLink> and{" "}
            <BlogLink slug="pixieset-alternatives">Pixieset alternatives</BlogLink> cover the client and gallery side.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Run your next client edit through ShootPortal"
            body={
              <>
                Upload the cut, collect time-stamped notes, post version 2, and let the client approve, pay and
                download from the same link.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best free Frame.io alternative?",
      answerText:
        "Frame.io's own free plan (2 members, 2GB) is often enough for occasional client review. Among alternatives, Krock.io Free (1 user, 2GB), Ziflow Free (2 users, 2GB, 60 days of history) and Filestage Free (5 new files a month) all have free tiers, checked on their pricing pages on December 16, 2026.",
      answer: (
        <p>
          Frame.io&apos;s own free plan (2 members, 2GB) is often enough for occasional client review. Among
          alternatives, Krock.io Free (1 user, 2GB), Ziflow Free (2 users, 2GB, 60 days of history) and Filestage Free (5
          new files a month) all have free tiers, checked on their pricing pages on December 16, 2026.
        </p>
      ),
    },
    {
      question: "Is Dropbox Replay included with Dropbox?",
      answerText:
        "Partly. Dropbox's plans page lists Replay on Plus, Standard and Advanced with 4 file uploads. The full Replay add-on is $10 per user a month billed annually, or $12 monthly, and needs Dropbox Plus or higher.",
      answer: (
        <p>
          Partly. Dropbox&apos;s <Ext href={DROPBOX_PLANS}>plans page</Ext> lists Replay on Plus, Standard and Advanced
          with 4 file uploads. The full Replay add-on is $10 per user a month billed annually, or $12 monthly, and needs
          Dropbox Plus or higher.
        </p>
      ),
    },
    {
      question: "What is a good Wipster alternative?",
      answerText:
        "Krock.io is the closest on price, at $10 per user on Pro with unlimited reviewers. Frame.io Team or Ziflow suit bigger teams. If your reviewers are clients who also pay and download, ShootPortal keeps review, approval, payment and delivery on one project.",
      answer: (
        <p>
          Krock.io is the closest on price, at $10 per user on Pro with unlimited reviewers. Frame.io Team or Ziflow suit
          bigger teams. If your reviewers are clients who also pay and download, ShootPortal keeps review, approval,
          payment and delivery on one project.
        </p>
      ),
    },
    {
      question: "Does ShootPortal integrate with Premiere Pro or Final Cut Pro?",
      answerText:
        "No. ShootPortal has no editing-app integrations and no Camera to Cloud. You export the cut and upload it to the project. If your team needs comments inside the editor, Frame.io or Dropbox Replay is the better fit.",
      answer: (
        <p>
          No. ShootPortal has no editing-app integrations and no Camera to Cloud. You export the cut and upload it to
          the project. If your team needs comments inside the editor, Frame.io or Dropbox Replay is the better fit.
        </p>
      ),
    },
    {
      question: "Do clients need an account to leave video comments in ShootPortal?",
      answerText:
        "No. The link in each project email opens the client's project already signed in, where they comment on the frame, approve, pay and download. You can also invite someone else by email to comment, or send a view-only link.",
      answer: (
        <p>
          No. The link in each project email opens the client&apos;s project already signed in, where they comment on
          the frame, approve, pay and download. You can also invite someone else by email to comment, or send a
          view-only link.
        </p>
      ),
    },
  ],
  related: ["best-video-review-approval-software", "how-to-share-videos-with-clients", "how-to-send-large-video-files-to-clients"],
  cta: {
    title: "Get the edit approved, paid and delivered from one link",
    body: "Time-stamped client comments, numbered versions and approval, on the same project as the invoice and the full-size download.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

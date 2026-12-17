import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  InlineCta,
  KeyTakeaways,
  No,
  PickGrid,
  SiteLink,
  ToolCard,
  Yes,
} from "@/components/blog/article-parts";
import { VideoReviewDiagram } from "@/components/blog/diagrams";
import { BestFitPanel, BlogReview, ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { AllInOnePlatform, AppScreen, TwoSidedScreens } from "@/components/blog/app-screen";

export const article: BlogArticle = {
  slug: "best-photo-video-delivery-platforms",
  title: "Best Photo and Video Delivery Platforms for 2027: 12 Compared for Photographers, Videographers and Drone Pilots",
  seoTitle: "Best Photo and Video Delivery Platforms 2027: 12 Compared",
  description:
    "The best photo and video delivery platforms compared: file limits, frame-accurate video review, branding and getting paid before download. Pick by job.",
  excerpt:
    "Galleries, video review tools, file transfer services and all-in-one portals compared for mixed photo, video and drone work: per-file limits, revision rounds, branding, payment and what clients see on a phone.",
  category: "media-delivery",
  authorId: "jackson-bridges",
  publishedAt: "2026-10-15",
  updatedAt: "2026-12-16",
  factsVerifiedAt: "2026-10-15",
  primaryKeyword: "best photo and video delivery platform",
  secondaryKeywords: [
    "client video delivery",
    "photo delivery software",
    "video review software for photographers",
    "deliver large video files to clients",
    "Dropbox Replay alternative",
    "Frame.io alternative",
    "drone footage delivery",
    "real estate video delivery",
    "photography website with portfolio",
  ],
  readingMinutes: 12,
  cover: {
    variant: "media",
    label: "2027 Guide",
    alt: "Illustration of a photo gallery and a video timeline with comment markers",
  },
  disclosure: true,
  quickAnswer: {
    heading: "Quick answer",
    points: [
      <>
        <strong>Best for mixed photo, video and drone jobs: ShootPortal</strong> (our product). Stills, video, tours and
        3D or map embeds on one branded project, with time-stamped video comments, numbered versions and downloads that
        can wait for payment.
      </>,
      <>
        <strong>Best for weddings and portraits with print sales:</strong> a gallery platform such as Pixieset, Pic-Time
        or ShootProof.
      </>,
      <>
        <strong>Best for post-production teams:</strong> Frame.io, priced per member, with editor integrations.
      </>,
      <>
        <strong>Best for a one-off huge file:</strong> Google Drive or WeTransfer, with no review or payment step.
      </>,
      <>
        <strong>Check per-file video limits first.</strong> Published limits run from 3 GB to 5 TB.
      </>,
    ],
  },
  intro: (ctx) => (
    <>
      <p>
        The <strong>best photo and video delivery platform</strong> depends on what you hand over. A still photo is a
        solved problem. A four-minute 4K brand film, forty stills, a drone map and a revised cut two days later, to a
        client who wants to comment on version two and pay before downloading, is not. That job is where most
        photographers, videographers and drone pilots end up stitching three or four tools together.
      </p>
      <p>
        I&apos;m Jackson, a real estate and drone photographer on the Gulf Coast. My deliveries mix listing stills,
        aerial video and the occasional <BlogLink slug="construction-drone-photography">construction progress film</BlogLink>, and I&apos;ve run them through Drive folders,
        transfer links and review tools before building ShootPortal (our product, disclosed above). This guide compares
        12 options in four categories and tells you which category fits which kind of deliverable.
      </p>
      <p>
        If you mainly deliver listings, our{" "}
        <BlogLink slug="best-real-estate-photography-delivery-software">real estate photography delivery software comparison</BlogLink>{" "}
        is the more specific read.{" "}
        {ctx.studioMonthly ? <>ShootPortal is one {ctx.studioMonthly}/month plan with every feature. </> : null}
        Competitor prices and file limits come from official vendor pages, checked October 15, 2026.
      </p>
    </>
  ),
  sections: [
    {
      id: "pick-by-deliverable",
      title: "Which delivery platform fits which deliverable?",
      tocLabel: "Pick by deliverable",
      body: () => (
        <>
          <p>
            Shooting listings? Compare <BlogLink slug="best-real-estate-photography-delivery-software">real estate photo delivery software</BlogLink>, built around MLS sizes and agents.
          </p>
          <p>
            Start from the deliverable, not the brand. Each category was built for one slice of the hand-off: galleries
            for browsing and prints, review tools for editors, transfer services for raw size. Match yours first.
          </p>
          <ComparisonTable
            caption="Which category of delivery platform fits each kind of deliverable"
            columns={["What you deliver", "What matters most", "Best-fit category"]}
            rows={[
              ["Listing photos + video + tour", "MLS sizes, one link, payment before download", "All-in-one client portal (ShootPortal)"],
              ["Brand or commercial film with revisions", "Frame-accurate comments, versions, approval, final invoice", "All-in-one portal, or a review tool plus separate billing"],
              ["Drone stills, video, maps and 3D models", "Mixed media on one page, embeds for maps and models", "All-in-one portal (ShootPortal)"],
              ["Wedding or portrait gallery", "Browsing, favorites, print store", "Gallery platform"],
              ["Footage for an outside editor", "Raw size, speed", "Cloud storage or file transfer"],
            ]}
          />
          <p>
            Most businesses reading this are in the first three rows. That is the gap ShootPortal was built for, and the
            reason it leads this list. The other categories are reviewed fairly below, because the right tool depends on
            your clients.
          </p>
        </>
      ),
    },
    {
      id: "generic-tools",
      title: "Where Google Drive, Dropbox and WeTransfer fall short",
      tocLabel: "Storage and transfer",
      body: () => (
        <>
          <p>
            Almost everyone starts with tools they already pay for. They move files reliably. They just aren&apos;t
            delivery platforms.
          </p>
          <h3>Google Drive</h3>
          <p>
            Drive handles very large files (Google states up to 5 TB per file) and storage is cheap through{" "}
            <Ext href="https://one.google.com/about/plans">Google One plans</Ext>. But clients see Google&apos;s
            interface, not yours, and there&apos;s no approval, time-stamped video comment or payment step.
            &quot;Request access&quot; is a common first impression.
          </p>
          <h3>Dropbox, Transfer and Replay</h3>
          <p>
            Dropbox Transfer adds expiration, passwords and branding on Standard and above. Transfer sizes run from 2
            GB on Basic to 100 GB on Standard, and Transfers on Basic and Plus expire after 7 days. Dropbox Replay is a
            separate add-on for frame-level comments and approvals. See{" "}
            <Ext href="https://www.dropbox.com/plans">Dropbox plans</Ext> and{" "}
            <Ext href="https://www.dropbox.com/replay">Replay</Ext>.
          </p>
          <h3>WeTransfer</h3>
          <p>
            The default for &quot;just send the file.&quot; The free plan allows 10 transfers or 3 GB per rolling 30
            days; the top Ultimate plan allows transfers up to 1 TB with branded pages and passwords. Check{" "}
            <Ext href="https://wetransfer.com/pricing">WeTransfer&apos;s pricing page</Ext> for current prices. Every
            transfer expires, and nothing ties it to the job or the invoice.
          </p>
          <Callout tone="note" title="The real cost is around the file">
            <p>
              None of these are bad products. The cost is a separate payment link, feedback scattered in email, and a
              client who can&apos;t find last month&apos;s link. Our{" "}
              <BlogLink slug="google-drive-vs-dropbox-photo-delivery">Google Drive vs Dropbox for photographers</BlogLink>{" "}
              guide goes deep on that choice.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "gallery-platforms",
      title: "Gallery platforms: built for browsing, proofing and prints",
      tocLabel: "Gallery platforms",
      body: () => (
        <>
          <p>
            For proofing-first galleries, see <BlogLink slug="dropbox-vs-picdrop-vs-pic-time">Dropbox vs Picdrop vs Pic-Time</BlogLink>.
          </p>
          <p>
            Client galleries are the natural home for portrait, wedding and event work. They&apos;re polished, and most
            include a print store. Video support has improved but comes with per-plan limits, and none of them run a
            paid project with video revision rounds.
          </p>
          <ToolCard
            id="pv-pixieset"
            name="Pixieset Client Gallery"
            url="https://pixieset.com/pricing/"
            tagline="Widely used gallery for portrait and wedding photographers"
            pricing={
              <>
                Free (3 GB), Basic $10/mo (10 GB), Plus $20/mo (100 GB), Pro $30/mo (1 TB), Ultimate $50/mo; about 20%
                less billed annually. <Ext href="https://pixieset.com/pricing/">Official pricing</Ext>
              </>
            }
            bestFor="Photographers selling prints and downloads who deliver some video."
            pros={["Integrated store with lab fulfillment", "Configurable download sizes; custom domain from Basic"]}
            cons={["Video metered in minutes by plan (Basic: 30 minutes HD)", "4K downloads only on Pro and Ultimate", "No time-stamped video comments found"]}
          />
          <ToolCard
            id="pv-pictime"
            name="Pic-Time"
            url="https://www.pic-time.com/pricing"
            tagline="Gallery and print-sales platform with long-form video"
            pricing={
              <>
                Free, Beginner $8/mo, Professional $25/mo, Advanced $50/mo (less billed annually).{" "}
                <Ext href="https://www.pic-time.com/pricing">Official pricing</Ext>
              </>
            }
            bestFor="Photographers who deliver highlight films alongside galleries."
            pros={["Featured videos up to 90 minutes / 20 GB, up to 4K", "Custom branding from Beginner; custom domain from Professional"]}
            cons={["Regular clips capped at 3 minutes / 3 GB", "Commission on payments it collects on some tiers"]}
          />
          <ToolCard
            id="pv-shootproof"
            name="ShootProof"
            url="https://www.shootproof.com/pricing/"
            tagline="Galleries plus contracts and invoicing, commission-free sales"
            pricing={
              <>
                Free (3 GB, photos only), Starter $9.99/mo, Standard $19.99/mo, Professional $31.99/mo, Premium $60/mo.{" "}
                <Ext href="https://www.shootproof.com/pricing/">Official pricing</Ext>
              </>
            }
            bestFor="Portrait and event studios that want galleries, contracts and invoices from one vendor."
            pros={["Commission-free sales on every plan", "Video up to 4K on paid plans"]}
            cons={["Video uploads via the web uploader only", "Download All disabled above 2,500 files"]}
          />
          <ToolCard
            id="pv-smugmug"
            name="SmugMug"
            url="https://www.smugmug.com/plans"
            tagline="Unlimited photo storage with portfolio sites and sales"
            pricing={
              <>
                Direct $20/mo, Portfolio $23.50/mo, Pro $37/mo (billed annually).{" "}
                <Ext href="https://www.smugmug.com/plans">Official pricing</Ext>
              </>
            }
            bestFor="Photographers with large archives who mainly deliver stills."
            pros={["Unlimited photo storage on all plans", "Client favoriting and download limits on Pro"]}
            cons={["Video capped at 20 minutes and 3 GB per file", "Video display copies top out at 1080p"]}
          />
          <ToolCard
            id="pv-zenfolio"
            name="Zenfolio"
            url="https://zenfolio.com/plans/"
            tagline="Portfolio, galleries and selling with booking on the top plan"
            pricing={
              <>
                Basic $9/mo, Professional $23/mo, Advanced $40/mo (less billed annually).{" "}
                <Ext href="https://zenfolio.com/plans/">Official pricing</Ext>
              </>
            }
            bestFor="Photographers who want a portfolio site and galleries in one subscription."
            pros={["4K video on Advanced", "Booking and scheduling on Advanced"]}
            cons={["7% commerce fee per order on selling plans", "Its own pages give conflicting video size limits"]}
          />
        </>
      ),
    },
    {
      id: "video-review-tools",
      title: "Video review tools: built for editors, not for client billing",
      tocLabel: "Video review tools",
      body: () => (
        <>
          <p>
            Post-production teams solved revisions years ago with time-coded comments. These tools do that well, but
            they have no payment step, no stills gallery and no project around the video. They&apos;re also another
            subscription, usually priced per member.
          </p>
          <ToolCard
            id="pv-frameio"
            name="Frame.io"
            url="https://frame.io/pricing"
            tagline="Adobe's review and approval platform for video teams"
            pricing={
              <>
                Free (2 GB), Pro $15/member/mo, Team $25/member/mo, Enterprise custom.{" "}
                <Ext href="https://frame.io/pricing">Official pricing</Ext>
              </>
            }
            bestFor="Editing teams and agencies trading notes inside Premiere Pro or Final Cut Pro."
            pros={["Frame-accurate and range comments with annotations", "Files up to 5 TB per asset", "Editor integrations so notes land on the timeline"]}
            cons={["No estimates, payments or photo gallery", "Per-member pricing adds up for small teams"]}
          />
          <ToolCard
            id="pv-vimeo"
            name="Vimeo review links"
            url="https://vimeo.com/upgrade-plan"
            tagline="Time-coded review built into a video host"
            pricing={
              <>
                Current plan prices couldn&apos;t be verified. See{" "}
                <Ext href="https://vimeo.com/upgrade-plan">Vimeo&apos;s plans page</Ext>.
              </>
            }
            bestFor="Videographers who already host on Vimeo."
            pros={["Time-coded comments; reviewers don't need an account", "New versions keep the same link and comment history"]}
            cons={["Free plans get one review link per video", "Custom branding is paid-only"]}
          />
          <ToolCard
            id="pv-wipster"
            name="Wipster"
            url="https://wipster.io/pricing"
            tagline="Simple review and approval for small creative teams"
            pricing={
              <>
                Light $9.95/mo billed annually ($11.95 monthly, 50 GB); Team $19.95/user/mo annually.{" "}
                <Ext href="https://wipster.io/pricing">Official pricing</Ext>
              </>
            }
            bestFor="Small video teams that want a review-only tool."
            pros={["Free trial with no credit card", "Custom branding on Team"]}
            cons={["No payments or client gallery", "Branding requires the per-user Team plan"]}
          />
          <p>
            Dropbox Replay belongs here too: uploads up to 150 GB, media up to 12 hours, comments, markup and
            approvals, as a per-user add-on.
          </p>
          <h3>The client-facing alternative: review inside the project</h3>
          <p>
            If your reviewers are clients rather than editors, you don&apos;t need a separate review suite. In
            ShootPortal the client opens the video in your portal, leaves a comment at a moment (optionally pinned to a
            spot on the frame), you reply and resolve it, and the new cut lands as the next numbered version. When they
            approve the deliverable, the invoice and download are on the same page. It&apos;s included in the plan.
          </p>
          <Figure caption="Real ShootPortal screens: your view of version 2 with time-stamped comments and Resolve buttons, and the client commenting from a phone with no app or account.">
            <TwoSidedScreens business="video-review" client="phone-video-review" />
          </Figure>
          <p>
            For a deeper comparison, see our guide to the{" "}
            <BlogLink slug="best-video-review-approval-software">best video review software</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "large-files",
      title: "How large a video file can each platform deliver?",
      tocLabel: "File size limits",
      body: () => (
        <>
          <p>
            The fastest way to rule platforms out is to hold their per-file limit against your longest deliverable. A 4K
            drone reel or an unedited event recording passes 3 GB easily. The bitrate math is in{" "}
            <BlogLink slug="how-to-send-large-video-files-to-clients">how to send large video files to clients</BlogLink>.
          </p>
          <ComparisonTable
            caption="Published video and transfer limits"
            columns={["Platform", "Published per-file limit", "Notes"]}
            rows={[
              ["ShootPortal", "5 GB per video (MP4, MOV, M4V)", "Resumable uploads recover from a dropped connection; ZIPs skip files over 400 MB"],
              ["Google Drive", "Up to 5 TB", "Storage limited by your Google One plan"],
              ["Frame.io", "Up to 5 TB per asset", "Storage by plan and member count"],
              ["Dropbox Transfer", "2 GB (Basic) to 100 GB (Standard+)", "More on higher business plans"],
              ["Dropbox Replay", "150 GB uploads, up to 12 hr media", "Paid add-on"],
              ["WeTransfer", "3 GB per 30 days free; up to 1 TB (Ultimate)", "Transfers expire"],
              ["Pic-Time", "3 GB clips; 20 GB / 90 min featured videos", "Mobile app uploads capped at 1 GB"],
              ["SmugMug", "3 GB / 20 min", "Display copies up to 1080p"],
              ["Pixieset", "No per-file limit stated", "Metered by plan video minutes"],
            ]}
            note="Competitor limits from official help or pricing pages, checked October 15, 2026. Zenfolio's pages conflict, so it's omitted."
          />
          <h3>The download is what clients judge</h3>
          <p>
            Check three things on any trial: can the client grab one file or a ZIP of everything, can they pick a web
            size or the original, and what happens on a phone over cellular data. Expiring links are a hidden cost: a
            client who needs a file six months later shouldn&apos;t have to email you.
          </p>
        </>
      ),
    },
    {
      id: "managing-revisions",
      title: "How do you manage video revisions without an email thread?",
      tocLabel: "Revisions",
      body: () => (
        <>
          <p>
            A client watches the cut on their phone, texts &quot;can we change the part near the beginning with the
            drone shot?&quot;, and you spend ten minutes guessing. A workable process has four parts:
          </p>
          <ol>
            <li>
              <strong>Feedback anchored to a moment</strong>, ideally to a spot on the frame too.
            </li>
            <li>
              <strong>Numbered versions</strong>, with old comments kept on the version they were written on.
            </li>
            <li>
              <strong>Resolve and reopen</strong>, so you mark a note handled and the client can confirm.
            </li>
            <li>
              <strong>An explicit approval</strong>, which tells you when to send the final invoice.
            </li>
          </ol>
          <Figure caption="Conceptual diagram: time-stamped comments pinned to points in a video, across numbered versions.">
            <VideoReviewDiagram />
          </Figure>
          <p>
            ShootPortal covers all four inside the client portal, and photos get the same approve-or-request-changes
            step. When a still needs a fix, the built-in editor changes it on the delivered project. It opens about 40
            RAW formats by editing the full-size image stored in the file (the RAW original is kept), merges 2 to 9
            brackets into <BlogLink slug="hdr-real-estate-photography">HDR</BlogLink>, and lets you copy adjustments across a batch. The{" "}
            <SiteLink href="/video-review-approval-software">video review and approval</SiteLink> page walks through a
            full round.
          </p>
          <Figure caption="Real ShootPortal screen: the built-in photo editor adjusting an interior. Save, and the client's gallery and downloads update.">
            <AppScreen view="photo-editor" />
          </Figure>
        </>
      ),
    },
    {
      id: "comparison-table",
      title: "Photo and video delivery platforms compared side by side",
      tocLabel: "Comparison table",
      body: (ctx) => (
        <>
          <p>&quot;Not stated&quot; means we couldn&apos;t confirm it on an official page.</p>
          <ComparisonTable
            caption="Photo and video delivery platform comparison"
            highlightColumn={1}
            columns={["Platform", "Category", "Time-coded video comments", "Client approval step", "Takes client payment", "Print store", "Starting paid price"]}
            rows={[
              ["ShootPortal", "All-in-one client portal", <Yes key="a">Time-stamped, versions</Yes>, <Yes key="a1">Per item</Yes>, <Yes key="b">Via your Stripe; optional download lock</Yes>, <No key="b1">Paid project delivery instead</No>, ctx.studioMonthly ? `${ctx.studioMonthly}/mo, all features` : "One flat plan"],
              ["Pixieset", "Gallery", <No key="d">Not found</No>, <Yes key="d1">Favorites / proofing</Yes>, <Yes key="e">Store</Yes>, <Yes key="e1" />, "$10/mo"],
              ["Pic-Time", "Gallery", <No key="f">Not found</No>, "Not stated", <Yes key="g">Store</Yes>, <Yes key="g1" />, "$8/mo"],
              ["ShootProof", "Gallery", <No key="h">Not found</No>, "Not stated", <Yes key="i">Store, invoices</Yes>, <Yes key="i1" />, "$9.99/mo"],
              ["SmugMug", "Gallery", <No key="j">Not found</No>, <Yes key="j1">Favoriting (Pro)</Yes>, <Yes key="k">Portfolio plan+</Yes>, <Yes key="k1" />, "$20/mo (annual)"],
              ["Zenfolio", "Gallery", <No key="l">Not found</No>, "Not stated", <Yes key="m">Professional+</Yes>, <Yes key="m1" />, "$9/mo"],
              ["Frame.io", "Video review", <Yes key="n">Frame-accurate</Yes>, "Not confirmed", <No key="o" />, <No key="o1" />, "$15/member/mo"],
              ["Vimeo review", "Video review", <Yes key="p" />, <Yes key="p1">&quot;Approved&quot; status</Yes>, <No key="q">Not stated</No>, <No key="q1" />, "Not verified"],
              ["Wipster", "Video review", "Not stated", "Not stated", <No key="r" />, <No key="r1" />, "$9.95/mo (annual)"],
              ["Dropbox + Replay", "Storage / review", <Yes key="s">With Replay</Yes>, <Yes key="s1">With Replay</Yes>, <No key="t" />, <No key="t1" />, "$9.99/mo (Plus)"],
              ["WeTransfer", "File transfer", <No key="u" />, <No key="u1" />, <No key="v" />, <No key="v1" />, "Not verified"],
              ["Google Drive", "Storage", <No key="w" />, <No key="w1" />, <No key="x" />, <No key="x1" />, "$1.99/mo (100 GB)"],
            ]}
            note="Read across the ShootPortal row: video comments, approval and payment on the same project. Prices are monthly list prices from official pages, checked October 15, 2026; Vimeo and WeTransfer prices couldn't be verified."
          />
        </>
      ),
    },
    {
      id: "shootportal-delivery",
      title: "How ShootPortal handles photo and video delivery",
      tocLabel: "ShootPortal delivery",
      body: (ctx) => (
        <>
          <p>
            In ShootPortal, delivery is one stage of a project that already holds the estimate, the shoot date and
            the payment status. For the client it is one link to watch, comment, approve, pay and download.
            They never create an account: the link in each project email opens their project in your branded portal,
            already signed in.
          </p>
          <ul>
            <li>
              <strong>Mixed media in one place:</strong> photos in folders, video files, YouTube embeds, 360 tours from
              Kuula, Matterport or CloudPano, documents, and 3D or mapping embeds from Polycam, Sketchfab, DroneDeploy,
              Pix4D and others. That last part matters for <BlogLink slug="drone-mapping-software">drone operators delivering models and maps</BlogLink>.
            </li>
            <li>
              <strong>Large uploads:</strong> videos up to 5 GB each, resumable, so a big file recovers from a dropped
              connection.
            </li>
            <li>
              <strong>Downloads:</strong> single files or a ZIP (files over 400 MB download on their own), with photos as
              full-size originals or <BlogLink slug="mls-photo-size-requirements">MLS size (2048px)</BlogLink>.
            </li>
            <li>
              <strong>Payment:</strong> card, Apple Pay, Google Pay or optional ACH through your own Stripe, with an
              optional lock that holds downloads until the final payment. ShootPortal takes 0%.
            </li>
            <li>
              <strong>Sharing:</strong> share links for a photo or folder with an expiry date, view-only links or email
              invites for people outside the project, a public video page and an embeddable player for other websites.
            </li>
          </ul>
          <h3>A delivery, start to finish</h3>
          <p>
            A commercial drone job for a builder: a two-minute progress film, forty stills and a Pix4D model. You upload
            v1 of the film, the stills in folders and the model embed. The site manager pauses at 0:42, pins a comment on
            the crane they want cropped, and approves the stills. You resolve the note and post v2. They approve, pay the
            balance on the same page, and the downloads open: the film, a ZIP of the stills and the model still embedded
            for their team.
          </p>
          <ProductCallout title="The automatic parts">
            <p>
              Client emails go out from your branded templates (when your own action triggers one, you preview it
              before it sends), reminders nudge an outstanding review or payment after 24 hours, 3 days or 7 days, and
              a fully paid project moves to Delivered and sends the receipt on its own.
            </p>
          </ProductCallout>
          <InlineCta
            trialDays={ctx.trialDays}
            title="One link for the gallery, the review, the invoice and the download"
            body="Put one real job through ShootPortal: upload the cut and the stills, collect time-stamped comments, post v2, and let downloads open when the balance is paid."
          />
          <p>
            Galleries, review rounds and download options are covered in detail on the{" "}
            <SiteLink href="/photo-video-delivery-software">photo and video delivery software</SiteLink> page.
          </p>
        </>
      ),
    },
    {
      id: "delivery-to-growth",
      title: "Can your delivery platform help you win the next client?",
      tocLabel: "Delivery to growth",
      body: () => (
        <>
          <p>
            Here is the question most delivery comparisons never ask. Your delivered work is your best marketing, yet it
            usually sits in client folders while your website shows the same twelve photos from two years ago. A
            delivery platform that also runs your website can close that gap.
          </p>
          <ul>
            <li>
              <strong>Portfolio from delivered work.</strong> In ShootPortal, delivered projects show up as portfolio
              suggestions. One click publishes the photos you choose to your website portfolio and the page for the
              matching town. Addresses and client names are never shown.
            </li>
            <li>
              <strong>A website built for local search.</strong> Your{" "}
              <SiteLink href="/real-estate-photography-website">business website</SiteLink> comes in six designs
              (Modern, Luxury, Cinematic, Studio, Architectural, Minimal), with a page for each town you serve and a map
              of your area with highway numbers. Sitemaps and structured data are handled, and the SEO &amp; Visibility
              dashboard shows which pages are indexed plus Search Console clicks and searches once you connect it.
            </li>
            <li>
              <strong>Video that keeps working.</strong> Public video pages and the embeddable player let a finished
              film live on your site or the client&apos;s, not just in a download folder.
            </li>
            <li>
              <strong>Listing marketing you can sell.</strong> For real estate jobs, a property website and Social Media
              Kit are built from the delivery. Include them or sell them to the agent.
            </li>
          </ul>
          <Figure caption="Real ShootPortal screens: delivered projects suggested for your portfolio, and a town page they feed, with local work and Book a Shoot.">
            <TwoSidedScreens business="portfolio-suggested" client="site-city" />
          </Figure>
          <p>
            None of this guarantees rankings. It does mean every job you deliver can add real, local work to pages built
            to be found, which is how <SiteLink href="/local-seo-for-photographers">local SEO for photographers</SiteLink>{" "}
            actually works.
          </p>
        </>
      ),
    },
    {
      id: "how-to-choose",
      title: "Choosing the right platform for your work",
      tocLabel: "Recommendations",
      body: () => (
        <>
          <BestFitPanel
            heading="Who should choose ShootPortal for delivery"
            fits={[
              {
                who: "Videographers selling to businesses",
                why: "Time-stamped comments, numbered versions and approval, with the balance collected before the final file downloads.",
              },
              {
                who: "Drone operators with mixed deliverables",
                why: "Video, stills, tours and DroneDeploy, Pix4D or Matterport embeds on one project, so the client opens one link.",
              },
              {
                who: "Real estate photographers and videographers",
                why: "MLS and full-size downloads, listing video review, and a property website you can sell to the agent.",
              },
              {
                who: "Anyone whose website is out of date",
                why: "Delivered work publishes to your portfolio and town pages in one click.",
              },
            ]}
          />
          <PickGrid
            items={[
              { who: "Photo, video and drone per client", pick: "ShootPortal", why: "One portal for review, payment and download across every media type." },
              { who: "Replacing Replay or Frame.io for clients", pick: "ShootPortal", why: "Time-stamped comments, versions and approvals included, beside the invoice." },
              { who: "Weddings and portraits with prints", pick: "Pixieset, Pic-Time or ShootProof", why: "Print stores are the core product." },
              { who: "Footage to an outside editor", pick: "Google Drive or WeTransfer", why: "Fast for raw size; no review or payment step." },
            ]}
          />
          <AllInOnePlatform />
          <KeyTakeaways
            items={[
              "Pick the category from your deliverable before comparing brands.",
              "Hold per-file limits against your longest video.",
              "Expiring transfer links turn into support requests months later.",
              "Delivery that feeds your own website keeps your portfolio current without extra work.",
              <>
                If clients also need estimates and messages in the same place, see our{" "}
                <BlogLink slug="best-photography-client-portals">client portal comparison</BlogLink>.
              </>,
              <>
                Drone operators: read{" "}
                <BlogLink slug="best-drone-business-management-software">drone business management software</BlogLink>.
              </>,
            ]}
          />
        </>
      ),
    },
    {
      id: "bottom-line",
      title: "The bottom line",
      body: (ctx) => (
        <>
          <p>
            A wedding photographer selling albums wants a gallery store. A real estate photographer, drone operator or
            videographer handing over footage, stills and a tour or model needs all of it on one page, with the review
            and the invoice attached, and ideally with the best work flowing back onto their own website. For that work,
            the best photo and video delivery platform is ShootPortal.
          </p>
          <p>
            <SiteLink href="/how-it-works">See how delivery and review work</SiteLink>, or keep comparing with our{" "}
            <BlogLink slug="how-to-deliver-real-estate-photos">step-by-step listing delivery guide</BlogLink>.
          </p>
          <BlogReview excerpt="delivery" />
          <TrialCard
            trialDays={ctx.trialDays}
            title="Run one delivery through it"
            body="Upload a real cut and the stills from the same job, collect time-stamped feedback, post v2, let the download open when the balance is paid, and publish the best frames to your portfolio."
            secondaryHref="/#product-demo"
            secondaryLabel="Watch the demo"
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best photo and video delivery platform?",
      answerText:
        "For mixed photo, video and drone work, ShootPortal: stills, video, tours and 3D or map embeds on one branded project with time-stamped video comments, numbered versions, payment through your own Stripe and downloads that can wait for payment. For weddings and portraits with print sales, a gallery like Pixieset, Pic-Time or ShootProof. For editing teams, Frame.io.",
      answer: (
        <p>
          For mixed photo, video and drone work, ShootPortal: stills, video, tours and 3D or map embeds on one branded
          project with time-stamped video comments, numbered versions, payment through your own Stripe and downloads that
          can wait for payment. For weddings and portraits with print sales, a gallery like Pixieset, Pic-Time or
          ShootProof. For editing teams, Frame.io.
        </p>
      ),
    },
    {
      question: "What is the best way to deliver large video files to clients?",
      answerText:
        "Use a platform with resumable uploads and a client page that doesn't expire. ShootPortal puts the video on the client's branded project with time-stamped review and an optional payment lock. For raw size alone, Frame.io and Google Drive accept files up to 5 TB and Dropbox Replay up to 150 GB.",
      answer: (
        <p>
          Use a platform with resumable uploads and a client page that doesn&apos;t expire. ShootPortal puts the video on
          the client&apos;s branded project with time-stamped review and an optional payment lock. For raw size alone,
          Frame.io and Google Drive accept files up to 5 TB and Dropbox Replay up to 150 GB.
        </p>
      ),
    },
    {
      question: "Is WeTransfer good enough for professional delivery?",
      answerText:
        "For a single transfer, yes. But transfers expire, branding needs a paid plan, and there's no approval, revision or payment step. A delivery platform like ShootPortal keeps files on the client's project, with review and payment attached.",
      answer: (
        <p>
          For a single transfer, yes. But transfers expire, branding needs a paid plan, and there&apos;s no approval,
          revision or payment step. A delivery platform like ShootPortal keeps files on the client&apos;s project, with
          review and payment attached.
        </p>
      ),
    },
    {
      question: "Which platforms support time-stamped video comments?",
      answerText:
        "ShootPortal, Frame.io, Vimeo review links and Dropbox Replay support time-coded video comments. We found no evidence of the feature in Pixieset, Pic-Time, ShootProof, SmugMug or Zenfolio.",
      answer: (
        <p>
          ShootPortal, Frame.io, Vimeo review links and Dropbox Replay support time-coded video comments. We found no
          evidence of the feature in Pixieset, Pic-Time, ShootProof, SmugMug or Zenfolio.
        </p>
      ),
    },
    {
      question: "What is a good Dropbox Replay alternative for client video review?",
      answerText:
        "ShootPortal. Clients pin comments to a timestamp, optionally with a spot on the frame, you reply and resolve them, new cuts become numbered versions, and the client approves, pays and downloads on the same project. It's included in the plan instead of a per-user add-on, and clients don't need an account.",
      answer: (
        <p>
          ShootPortal. Clients pin comments to a timestamp, optionally with a spot on the frame, you reply and resolve
          them, new cuts become numbered versions, and the client approves, pays and downloads on the same project. It&apos;s included in
          the plan instead of a per-user add-on, and clients don&apos;t need an account.
        </p>
      ),
    },
    {
      question: "Can clients pay before downloading their photos and videos?",
      answerText:
        "Gallery platforms sell prints and downloads through a store. ShootPortal can hold downloads until the project is delivered, while clients still view everything, and with payment automation on, paying the full balance opens them automatically. File transfer and video review tools generally have no payment step.",
      answer: (
        <p>
          Gallery platforms sell prints and downloads through a store. ShootPortal can hold downloads until the project is
          delivered, while clients still view everything, and with payment automation on, paying the full balance opens
          them automatically. File
          transfer and video review tools generally have no payment step.
        </p>
      ),
    },
    {
      question: "Does ShootPortal have a print store?",
      answerText:
        "No. ShootPortal doesn't sell prints or run an online store. It's built for paid project delivery: the client pays for the job and downloads full-size or MLS-size files, with video review, a built-in photo editor and listing marketing on the same project. Clients can still mark favorite photos.",
      answer: (
        <p>
          No. ShootPortal doesn&apos;t sell prints or run an online store. It&apos;s built for paid project delivery: the
          client pays for the job and downloads full-size or MLS-size files, with video review, a built-in photo editor
          and listing marketing on the same project. Clients can still mark favorite photos.
        </p>
      ),
    },
  ],
  related: ["best-real-estate-photography-delivery-software", "how-to-send-large-video-files-to-clients", "google-drive-vs-dropbox-photo-delivery"],
  cta: {
    title: "One link for review, payment and delivery.",
    body: "Upload photos, video and 3D or map embeds, collect time-stamped comments across versions, get paid to your own Stripe, and turn the best delivered work into portfolio and town-page content in one click.",
    secondaryHref: "/#product-demo",
    secondaryLabel: "Watch the demo",
  },
};

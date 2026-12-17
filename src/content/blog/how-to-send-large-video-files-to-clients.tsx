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
  SiteLink,
  Yes,
} from "@/components/blog/article-parts";
import { DeliveryPathDiagram } from "@/components/blog/diagrams";
import { DocumentCard, FileSizeChart } from "@/components/blog/business-diagrams";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { TwoSidedScreens } from "@/components/blog/app-screen";

export const article: BlogArticle = {
  slug: "how-to-send-large-video-files-to-clients",
  title: "How to Send Large Video Files to Clients Without Losing Quality",
  seoTitle: "How to Send Large Video Files to Clients (4K Limits)",
  description:
    "A minute of 150 Mbps drone footage is about 1.1 GB, far past Gmail's 25 MB limit. See the real limits for Drive, Dropbox, WeTransfer and MASV in one table.",
  excerpt:
    "Bitrate math, real sending limits, and a decision table for videographers and drone pilots who need to get big video files to clients intact and on time.",
  category: "media-delivery",
  authorId: "jackson-bridges",
  publishedAt: "2026-10-15",
  updatedAt: "2026-12-16",
  factsVerifiedAt: "2026-10-15",
  disclosure: true,
  primaryKeyword: "how to send large video files to clients",
  secondaryKeywords: [
    "send large video files",
    "send 4K video to client",
    "best way to send video files to clients",
    "video file transfer for videographers",
    "deliver drone footage to clients",
    "real estate video delivery",
  ],
  readingMinutes: 15,
  cover: {
    variant: "bigfile",
    tint: "indigo",
    label: "How-To Guide",
    alt: "Illustration of a large video file moving from an editing timeline to a client's delivery page",
  },
  quickAnswer: {
    heading: "The short answer",
    points: [
      <>
        <strong>Email is out.</strong> One minute of 150 Mbps drone footage is about 1.1 GB; Gmail&apos;s attachment
        limit is 25 MB.
      </>,
      <>
        <strong>Send a delivery file, not your master</strong>, unless the client is paying for the master. A
        well-exported H.264 or H.265 file is what most clients actually play and post.
      </>,
      <>
        <strong>For a one-off handoff</strong>, a cloud link or <BlogLink slug="wetransfer-alternatives-for-photographers">transfer service</BlogLink> (Google Drive, Dropbox Transfer,
        WeTransfer, MASV) is fine. Check the size cap and expiry first.
      </>,
      <>
        <strong>For paying clients, use a link that doesn&apos;t expire.</strong> ShootPortal (our product) takes
        resumable uploads on the client&apos;s project, and the download can unlock when the client pays.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>How to send large video files to clients:</strong> upload the file to a link-based service and email the
        link, because Gmail and Outlook.com cap attachments at 25 MB and one minute of 150 Mbps drone footage is about 1.1 GB.
        Pick the service by file size and how long the client needs access: a transfer service such as Dropbox Transfer,
        WeTransfer or MASV for one-off sends, and a permanent link on cloud storage or a client portal for files a paying
        client will come back to.
      </p>
      <p>
        Below: the file-size math with real camera bitrates, the actual limits of each sending option (with sources),
        which version of the file to send, and a decision table. For client work, our recommendation is to deliver
        through a project in <SiteLink href="/photo-video-delivery-software">ShootPortal</SiteLink>, so the client gets
        one branded link that doesn&apos;t expire. If you deliver listing photos as well, our guide to{" "}
        <BlogLink slug="how-to-deliver-real-estate-photos">delivering real estate photos</BlogLink> covers the stills
        side.
      </p>
    </>
  ),
  sections: [
    {
      id: "why-video-files-are-big",
      title: "Why video files are so hard to send: the bitrate math",
      tocLabel: "Bitrate math",
      body: () => (
        <>
          <p>
            File size is mostly a function of bitrate and duration. Cameras and drones list their maximum video bitrate
            in megabits per second (Mbps). To turn that into storage, multiply by 60 seconds, divide by 8 (bits to
            bytes), and divide by 1,000 (megabytes to gigabytes):
          </p>
          <p>
            <strong>GB per minute = Mbps × 60 ÷ 8 ÷ 1,000</strong>
          </p>
          <h3>Example 1: a consumer drone</h3>
          <p>
            DJI lists the Air 3&apos;s maximum video bitrate as 150 Mbps for H.264 and H.265 (
            <Ext href="https://www.dji.com/air-3/specs">DJI Air 3 specs</Ext>). That works out to:
          </p>
          <ul>
            <li>150 × 60 ÷ 8 ÷ 1,000 = <strong>about 1.125 GB per minute</strong></li>
            <li>A 10-minute flight at that bitrate: <strong>about 11.25 GB</strong></li>
            <li>An hour of footage: <strong>about 67.5 GB</strong></li>
          </ul>
          <p>
            Real files can come in smaller, because the figure is a maximum and some modes record at lower rates. But
            it&apos;s the right number to plan around.
          </p>
          <p>
            Plug your own bitrate and upload speed into the <SiteLink href="/tools/video-upload-time-calculator">video upload time calculator</SiteLink>.
          </p>
          <h3>Example 2: a ProRes master</h3>
          <p>
            Apple&apos;s ProRes white paper lists target data rates by resolution and frame rate. For UHD (3840 × 2160)
            at 24p, ProRes 422 HQ is 707 Mb/s, which Apple lists as about 318 GB per hour; at 30p it&apos;s 884 Mb/s, or
            about 398 GB per hour (
            <Ext href="https://www.apple.com/final-cut-pro/docs/Apple_ProRes.pdf">Apple ProRes White Paper</Ext>). So:
          </p>
          <ul>
            <li>707 × 60 ÷ 8 ÷ 1,000 = <strong>about 5.3 GB per minute</strong> (UHD 24p, 422 HQ)</li>
            <li>A 10-minute UHD 24p master: <strong>about 53 GB</strong></li>
          </ul>
          <Figure caption="Approximate sizes from published bitrates (DJI Air 3 specs at its 150 Mbps maximum; Apple ProRes White Paper, UHD 24p ProRes 422 HQ) compared with common sending limits from each provider's help pages. Decimal GB.">
            <FileSizeChart
              files={[
                { label: "1 min drone footage", size: 1.125, note: "150 Mbps" },
                { label: "10 min drone footage", size: 11.25, note: "150 Mbps" },
                { label: "1 min ProRes 422 HQ", size: 5.3, note: "UHD 24p" },
                { label: "10 min ProRes 422 HQ", size: 53, note: "UHD 24p" },
              ]}
              limits={[
                { label: "Gmail attachment", size: 0.025 },
                { label: "Outlook.com via OneDrive", size: 2 },
                { label: "WeTransfer Free", size: 3 },
                { label: "iCloud Mail Drop", size: 5 },
                { label: "Dropbox Transfer (Plus)", size: 50 },
                { label: "Dropbox Transfer (Standard)", size: 100 },
              ]}
            />
          </Figure>
          <p>
            The takeaway: a single minute of ordinary drone footage is already roughly 45 times Gmail&apos;s attachment
            limit, and a short ProRes master is bigger than most free transfer tiers allow. You need a link-based method,
            and you need to decide which version of the file the client actually needs.
          </p>
        </>
      ),
    },
    {
      id: "email-limits",
      title: "Email attachment limits (and why they don't matter for video)",
      tocLabel: "Email limits",
      body: () => (
        <>
          <p>
            Email is still how most clients expect to hear that their video is ready. It&apos;s just not how the video
            should travel. The published limits:
          </p>
          <ul>
            <li>
              <strong>Gmail:</strong> 25 MB per message on personal accounts. Above that, Gmail removes the attachment
              and adds a Google Drive link instead (
              <Ext href="https://support.google.com/mail/answer/6584">Gmail attachment limits</Ext>). At 150 Mbps, 25 MB
              holds roughly 1.3 seconds of footage.
            </li>
            <li>
              <strong>Outlook.com:</strong> 25 MB for attachments; files shared through OneDrive can be up to 2 GB (
              <Ext href="https://support.microsoft.com/en-us/outlook/sending-limits-in-outlook-com">Outlook.com sending limits</Ext>).
            </li>
            <li>
              <strong>iCloud Mail Drop:</strong> up to 5 GB per message, with attachments available for 30 days (
              <Ext href="https://support.apple.com/en-us/108329">Apple Mail Drop limits</Ext>). That&apos;s about 4.4
              minutes of 150 Mbps footage, and the link disappears after a month.
            </li>
          </ul>
          <p>
            Notice that every option above eventually becomes &quot;a link to cloud storage.&quot; That&apos;s the honest
            answer to the email question: the email carries the message and the link; the file lives somewhere built
            for large files. The rest of this guide is about choosing that somewhere.
          </p>
        </>
      ),
    },
    {
      id: "masters-vs-delivery-files",
      title: "Delivery files vs. masters: send the right version",
      tocLabel: "Masters vs delivery files",
      body: () => (
        <>
          <p>
            &quot;Without losing quality&quot; doesn&apos;t mean &quot;send the biggest file you have.&quot; It means
            sending each client the version that looks right on the screen they&apos;ll use, without re-compressing it
            through some tool that quietly makes it worse. Most video businesses end up with three tiers of file:
          </p>
          <h3>1. The master</h3>
          <p>
            A high-bitrate export, often in an editing-friendly codec such as Apple ProRes, intended for archiving,
            further editing, color work, or broadcast. Masters are large by design. As the math above shows, minutes of
            UHD ProRes run into tens of gigabytes. Most clients never need one, and many can&apos;t even play one
            smoothly on a laptop. Send masters when the client or their editor has asked for them, or when your contract
            says they&apos;re part of the deliverable.
          </p>
          <h3>2. The delivery file</h3>
          <p>
            A high-quality export in a widely playable format, usually an MP4 using H.264 or H.265 (HEVC). This is the
            file a realtor puts on their website, a builder shows in a meeting, or a marketing team uploads to social.
            H.264 plays nearly everywhere. H.265 typically reaches similar visual quality at a smaller size, but some
            older devices and software handle it less reliably, so H.264 is the safer default when you don&apos;t know
            where the file will end up.
          </p>
          <h3>3. Web and social versions</h3>
          <p>
            Shorter cuts, vertical crops, or lighter exports made for a specific platform. Each major platform publishes
            its own upload recommendations, and they change; check the platform&apos;s current help page rather than
            relying on a preset you saved two years ago.
          </p>
          <Callout tone="tip" title="Don't let the delivery tool decide your quality">
            <p>
              Many streaming and social platforms re-encode what you upload. That&apos;s fine for a preview, but it
              means the &quot;download&quot; a client grabs from a streaming page may not be your original export.
              When quality matters, deliver your own exported file as a download, alongside any streaming link.
            </p>
          </Callout>
          <p>
            A practical habit: name exports so the tier is obvious, for example{" "}
            <em>OakSt_ListingFilm_v3_DELIVERY_UHD.mp4</em> and <em>OakSt_ListingFilm_v3_MASTER_ProRes422HQ.mov</em>.
            When the client forwards files to their web person, nobody has to guess which one to use.
          </p>
        </>
      ),
    },
    {
      id: "what-to-send-agents",
      title: "What video files should you send a real estate agent?",
      tocLabel: "What to send agents",
      body: () => (
        <>
          <p>
            Agents rarely ask for a master. They ask for something that plays on their phone, posts to Instagram and works
            on the listing. Here&apos;s the package I&apos;d deliver for a typical listing film, and it keeps the total
            download to a few gigabytes instead of fifty:
          </p>
          <ul>
            <li>
              <strong>Main film, branded:</strong> 16:9, 4K or 1080p, H.264 MP4. For the agent&apos;s website, YouTube and
              email.
            </li>
            <li>
              <strong>Main film, unbranded:</strong> the same cut without agent names, logos or phone numbers. <BlogLink slug="mls-photo-rules">Many MLSs
              restrict branding</BlogLink> on virtual tours and video links, so check your local MLS rules.
            </li>
            <li>
              <strong>Vertical cut:</strong> 9:16, 30 to 60 seconds, for <BlogLink slug="real-estate-reels-vertical-video">Reels, TikTok and Stories</BlogLink>.
            </li>
            <li>
              <strong>A few aerial clips or stills,</strong> if drone work was part of the package.
            </li>
            <li>
              <strong>The master,</strong> only if the agent or their editor asked for it, or your agreement includes it.
            </li>
          </ul>
          <Figure caption="Example delivery email for illustration. The email carries the message; the link carries the files.">
            <DocumentCard eyebrow="Example email" title="Subject: Your listing film for 27 Harbor Light Lane is ready">
              <p>Hi [Agent name],</p>
              <p>
                Your film is ready to watch: [project link]. You&apos;ll find the main film, an unbranded version for the
                MLS, and a vertical cut for social. If anything needs changing, pause the video, click the spot and leave a
                note, and I&apos;ll post a new version.
              </p>
              <p>Once the balance is paid, the full-quality downloads unlock on the same page.</p>
              <p>[Your name]</p>
            </DocumentCard>
          </Figure>
          <p>
            For the photo side of the same listing (sizes, MLS versions, naming), see{" "}
            <BlogLink slug="how-to-deliver-real-estate-photos">how to deliver real estate photos</BlogLink>, or compare{" "}
            <BlogLink slug="best-real-estate-photography-delivery-software">real estate photo delivery software</BlogLink>{" "}
            that handles photos and video together.
          </p>
        </>
      ),
    },
    {
      id: "sending-options",
      title: "Ways to send large video files to clients: real limits compared",
      tocLabel: "Sending options",
      body: () => (
        <>
          <p>
            For a one-time handoff (raw footage to an editor, a master to an ad agency, a final file to a client who
            just wants it in their downloads folder), a cloud link or transfer service is simple and cheap. Here&apos;s
            what each one actually allows, according to its own documentation.
          </p>
          <h3>Google Drive</h3>
          <p>
            Drive accepts individual files up to 5 TB, and each user can upload or copy 750 GB within 24 hours (
            <Ext href="https://support.google.com/drive/answer/37603">Drive file limits</Ext>,{" "}
            <Ext href="https://support.google.com/a/answer/172541">Drive upload limits</Ext>). Size won&apos;t stop you;
            your storage plan and upload speed will (a free Google account includes 15 GB, per{" "}
            <Ext href="https://one.google.com/about/plans">Google One plans</Ext>). Drive&apos;s built-in player is fine for a quick preview, but it
            isn&apos;t a review tool, and a shared folder looks the same for every client.
          </p>
          <h3>Dropbox Transfer</h3>
          <p>
            Dropbox Transfer sends a copy of files without sharing a folder. Size limits depend on plan: 2 GB on Basic,
            50 GB on Plus and Family, 100 GB on Standard, Professional, Essentials, Advanced, and Business, and 250 GB on
            Business Plus, Enterprise, or with the Replay add-on. Transfers on Basic, Plus, and Family expire after 7
            days; higher plans default to 30 days and can set custom expiry and passwords (
            <Ext href="https://help.dropbox.com/share/dropbox-transfer">Dropbox Transfer help</Ext>).
          </p>
          <h3>WeTransfer</h3>
          <p>
            WeTransfer&apos;s free tier allows 3 GB and 10 transfers per rolling 30 days, with links expiring after 3
            days (
            <Ext href="https://wetransfer.com/resources/free-file-transfer/start-sending-files-for-free">WeTransfer free</Ext>).
            WeTransfer&apos;s own pages aren&apos;t consistent on whether 3 GB is per transfer or a total, so treat 3 GB
            as the ceiling. Paid plans raise limits and add custom expiry, passwords, and branded pages; see{" "}
            <Ext href="https://wetransfer.com/pricing">WeTransfer pricing</Ext> for current prices.
          </p>
          <h3>MASV</h3>
          <p>
            MASV is built for very large media files and charges by the gigabyte: $0.25 per GB pay-as-you-go, with the
            first 15 GB each month free (a card is required). Files are stored free for 5 days, then billed for storage (
            <Ext href="https://masv.io/pricing">MASV pricing</Ext>). Sending that 53 GB ProRes master would cost roughly
            $13 at the pay-as-you-go rate, before any free allowance. It&apos;s a good fit for occasional huge handoffs
            to post houses and agencies.
          </p>
          <ComparisonTable
            caption="Large video file sending options compared by size limit, expiry, and review features"
            columns={["", "Size limit (per provider)", "Link expiry", "Time-stamped review", "Best use"]}
            rows={[
              ["Email (Gmail / Outlook.com)", "25 MB attachment", "n/a", <No key="a" />, "The notification, not the file"],
              ["iCloud Mail Drop", "5 GB per message", "30 days", <No key="b" />, "Short clips to Apple users"],
              ["Google Drive", "5 TB per file; 750 GB uploaded per day", "Expiry on eligible work/school accounts", <No key="c" />, "Storage, archives, simple links"],
              ["Dropbox Transfer", "2 GB to 250 GB by plan", "7 days on Basic/Plus; custom on higher plans", <No key="d">Replay is a separate add-on</No>, "One-off handoffs"],
              ["WeTransfer Free", "3 GB, 10 transfers per 30 days", "3 days", <No key="e" />, "Small, quick sends"],
              ["MASV", "Pay per GB ($0.25/GB PAYG)", "Free storage 5 days", <No key="f" />, "Very large masters to post houses"],
              ["Review platforms (Frame.io, Vimeo, Dropbox Replay)", "Large; see each vendor", "Configurable on paid plans", <Yes key="g" />, "Editor and team feedback"],
              ["ShootPortal client project", "5 GB per video file (MP4, MOV, M4V); resumable uploads", "Stays on the client's project; share links and invites can expire", <Yes key="h">Time-stamped, optional point on the frame, numbered versions</Yes>, "Client review, approval, payment, and final delivery"],
            ]}
            note="Limits from each provider's help or pricing pages, checked 2026-10-15. Plans and limits change; confirm before relying on a number."
          />
          <p>
            For a closer look at the two storage services most photographers already pay for, see{" "}
            <BlogLink slug="google-drive-vs-dropbox-photo-delivery">Google Drive vs Dropbox for photographers</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "review-platforms",
      title: "What if the client needs to review the cut first?",
      tocLabel: "Review before final",
      body: () => (
        <>
          <p>
            For the full review-to-handoff process, see <BlogLink slug="how-to-share-videos-with-clients">how to share videos with clients</BlogLink>.
          </p>
          <p>
            Sending a review cut is a different job from sending the final file. A review cut can be a lighter export
            streamed from a review link, where the client leaves comments pinned to a timestamp; the full-quality file
            only needs to travel once the cut is approved. Our comparison of the{" "}
            <BlogLink slug="best-video-review-approval-software">best video review software</BlogLink> covers Frame.io,
            Dropbox Replay, Vimeo and ShootPortal&apos;s own{" "}
            <SiteLink href="/video-review-approval-software">video review and approval software</SiteLink>.
          </p>
        </>
      ),
    },
    {
      id: "delivering-finals",
      title: "Sending the final files: access, expiry and payment",
      tocLabel: "Delivering finals",
      body: () => (
        <>
          <p>
            Once a cut is approved, the final delivery is about access: who can watch it, who can download it, for how
            long, and whether downloading depends on payment.
          </p>
          <h3>Download permissions and expiring links</h3>
          <ul>
            <li>
              <strong>Separate watching from downloading.</strong> Most clients need to watch and share a preview
              immediately; the full-quality download can wait for approval or payment.
            </li>
            <li>
              <strong>Use expiring links for third parties.</strong> An agency editor or a seller who needs one file
              doesn&apos;t need permanent access to the whole project. Note that not every service supports expiry on
              every plan: Google Drive limits access expiration to eligible work or school accounts (
              <Ext href="https://support.google.com/drive/answer/2494822">Drive sharing</Ext>), and Dropbox Transfer only
              offers custom expiry on its higher plans.
            </li>
            <li>
              <strong>Keep the client&apos;s copy permanent.</strong> The paying client should be able to come back in
              six months and find the file, which a 3-day or 7-day transfer link can&apos;t offer.
            </li>
          </ul>
          <h3>Tie the download to payment</h3>
          <p>
            For video, the risk of delivering before payment is real: once a client has the file, the invoice slides
            down their list. A cleaner approach is to let the client watch the approved cut right away and unlock
            downloads when the final payment clears. We go deeper on policy wording in{" "}
            <BlogLink slug="get-paid-before-delivering-real-estate-photos">how to get paid before delivering</BlogLink>.
          </p>
          <Figure caption="Conceptual diagram: upload, client review, optional payment step, then download. Illustrative only.">
            <DeliveryPathDiagram showPaywall />
          </Figure>
          <ProductCallout title="Watch now, download when paid">
            <p>
              In ShootPortal, the approved video stays on the client&apos;s project. Turn on the download lock and the
              client can watch it right away while the file unlocks when the project is delivered, which a payment that
              clears the balance can trigger automatically. For a third party, send a view-only link or an email invite
              with an expiry date.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "review-to-delivery-loop",
      title: "Sending large video files through a client project",
      tocLabel: "Client project delivery",
      body: (ctx) => (
        <>
          <p>
            Transfer links solve the size problem but create two others: they expire, and the client ends up with a
            different link for every file. Delivering through a client project keeps every file for the job behind one
            link. Here&apos;s how that works in ShootPortal for a two-minute listing film:
          </p>
          <ol>
            <li>
              <strong>Upload to the project.</strong> Uploads are resumable (ShootPortal uses the open tus protocol), so a
              dropped connection partway through a multi-gigabyte file picks up where it left off instead of starting
              over. Each video can be up to 5 GB, in MP4, MOV or M4V.
            </li>
            <li>
              <strong>The client watches in their portal.</strong> The link in the project email opens it already signed
              in, with no account or password to create.
            </li>
            <li>
              <strong>Payment unlocks the download.</strong> With &quot;Unlock downloads after delivery&quot; turned on
              and payment automation on, the client pays by card, Apple Pay, Google Pay or optional bank payment to your
              own Stripe account, the paid project moves to Delivered, and they can then download the file. (Project
              ZIPs skip any single file over 400 MB, so large videos download on their own.) ShootPortal takes no cut.
            </li>
            <li>
              <strong>The file stays put.</strong> It doesn&apos;t expire after 3 or 7 days, so the client can come back
              for it months later.
            </li>
          </ol>
          <Figure caption="Real ShootPortal screens: on the left, the workflow automation that unlocks downloads, moves the project, and sends the receipt when a payment lands; on the right, what the client sees: media ready, deliverables to approve, and a Pay Now button.">
            <TwoSidedScreens business="automation" client="portal-pay" />
          </Figure>
          <p>
            Your part is still editing, exporting and choosing which file to upload. For a one-off raw-footage handoff to
            an outside editor, a transfer link is fine; files for a paying client belong on the project. See the{" "}
            <SiteLink href="/photo-video-delivery-software">video delivery platform</SiteLink> page or the{" "}
            <SiteLink href="/photography-client-portal">client portal for photographers</SiteLink> for what clients see.
          </p>
          <InlineCta
            trialDays={ctx.trialDays}
            title="Stop sending links that expire"
            body="Upload your next cut to a ShootPortal project. Resumable uploads, one branded link for the client, and a download that can unlock when they pay."
          />
        </>
      ),
    },
    {
      id: "4k-considerations",
      title: "4K-specific considerations",
      tocLabel: "4K tips",
      body: () => (
        <>
          <p>4K makes every step above heavier. A few things to plan for specifically:</p>
          <ul>
            <li>
              <strong>Upload time is the real bottleneck.</strong> A 50 GB master on a typical home upload connection can
              take hours. Start uploads before you need them, use tools with resumable uploads, and avoid uploading over
              mobile hotspots from the field unless you have to.
            </li>
            <li>
              <strong>Daily caps add up.</strong> Google Drive&apos;s 750 GB-per-day upload limit sounds generous until
              you&apos;re archiving several days of UHD ProRes at once.
            </li>
            <li>
              <strong>Playback depends on the viewer&apos;s device.</strong> A high-bitrate 4K file can stutter on an older
              laptop or over hotel Wi-Fi, even if it&apos;s perfect on your editing machine. Test your delivery file on a
              phone and an ordinary laptop before sending.
            </li>
            <li>
              <strong>10-bit and log footage needs context.</strong> If you send <BlogLink slug="color-grade-dji-d-log">ungraded D-Log M</BlogLink> or HLG footage (the Air
              3 records these in 10-bit H.265, per DJI&apos;s specs), tell the recipient. Ungraded log footage looks flat
              and washed out, which an unprepared client can easily read as an error.
            </li>
            <li>
              <strong>Keep your own archive.</strong> Transfer links expire and review-platform storage fills up. Your
              master archive should live on drives or storage you control, independent of delivery.
            </li>
          </ul>
          <p>
            If you run a drone business and want the rest of the operation (booking, quoting, invoicing) to be as
            organized as your file handling, see our roundup of{" "}
            <BlogLink slug="best-drone-business-management-software">drone business management software</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "which-method",
      title: "How to send large video files to clients: a decision table",
      tocLabel: "Decision table",
      body: (ctx) => (
        <>
          <p>Match the method to the job, not the other way around:</p>
          <ComparisonTable
            caption="If you need to do X, use Y: choosing a way to send large video files"
            columns={["If you need to…", "Use", "Why"]}
            rows={[
              ["Send a 20-second preview clip", "Email or a quick cloud link", "Small enough; low ceremony"],
              ["Hand raw footage to an editor once", "Dropbox Transfer, WeTransfer (paid), or MASV", "Built for one-off large sends; check plan caps"],
              ["Send a 50+ GB ProRes master to an agency", "MASV or a high-tier Dropbox Transfer", "Pay-per-GB or 100 GB+ caps; no ongoing storage needed"],
              ["Deliver finals to a paying client", "A client project (ShootPortal)", "Link doesn't expire; download can wait for payment"],
              ["Put the film on an agent's or brand's website", "ShootPortal's embeddable player or public watch page", "No file to send; plays on their site"],
              ["Archive everything long-term", "Storage you control (Drive, Dropbox, or local drives)", "Delivery links expire; archives shouldn't"],
            ]}
            note="General guidance. Check each provider's current limits and plan features before choosing."
          />
          <p>
            For a wider comparison of platforms that combine delivery and presentation, including gallery tools that
            handle video, see our guide to the{" "}
            <BlogLink slug="best-photo-video-delivery-platforms">best photo and video delivery platforms</BlogLink>. To
            see how review, delivery, and payment connect in one project, look at{" "}
            <SiteLink href="/how-it-works">how ShootPortal works</SiteLink>.
          </p>
          <KeyTakeaways
            items={[
              <>Do the math: GB per minute = Mbps × 60 ÷ 8 ÷ 1,000. A 150 Mbps drone clip is about 1.1 GB per minute.</>,
              <>Email carries the notification; a link carries the file.</>,
              <>Send most clients a delivery file (H.264/H.265 MP4); send masters only when they&apos;re part of the job.</>,
              <>Transfer services are for one-off handoffs; check size caps and expiry by plan.</>,
              <>Give paying clients a link that doesn&apos;t expire, and keep your own archive.</>,
            ]}
          />
          <TrialCard
            trialDays={ctx.trialDays}
            title="Send your next cut through one project"
            body={
              <>
                Upload a real cut, open it as your client, and see the pay and download steps from their side. One
                link replaces the transfer, the invoice, and the follow-up email.
              </>
            }
            secondaryHref="/how-it-works"
            secondaryLabel="See how delivery works"
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best way to send large video files to clients?",
      answerText:
        "Use a link instead of an attachment. For one-off handoffs, Google Drive, Dropbox Transfer, WeTransfer, or MASV work, depending on file size. For paying clients, a client portal such as ShootPortal keeps the file on the client's project behind a link that doesn't expire, with downloads that can unlock when they pay.",
      answer: (
        <p>
          Use a link instead of an attachment. For one-off handoffs, Google Drive, Dropbox Transfer, WeTransfer, or MASV
          work, depending on file size. For paying clients, a client portal such as ShootPortal keeps the file on the
          client&apos;s project behind a link that doesn&apos;t expire, with downloads that can unlock when they pay.
        </p>
      ),
    },
    {
      question: "What is the largest video file I can send for free?",
      answerText:
        "On free tiers: WeTransfer Free allows 3 GB, Dropbox Transfer on Basic allows 2 GB, and iCloud Mail Drop allows 5 GB per message for 30 days. Google Drive accepts files up to 5 TB, but a free account has 15 GB of storage. MASV gives the first 15 GB each month free, then charges per GB.",
      answer: (
        <p>
          On free tiers: WeTransfer Free allows 3 GB, Dropbox Transfer on Basic allows 2 GB, and iCloud Mail Drop allows 5
          GB per message for 30 days. Google Drive accepts files up to 5 TB, but a free account has 15 GB of storage. MASV
          gives the first 15 GB each month free, then charges per GB.
        </p>
      ),
    },
    {
      question: "How big is a minute of 4K drone footage?",
      answerText:
        "It depends on bitrate. At the DJI Air 3's 150 Mbps maximum, one minute is about 1.125 GB (150 × 60 ÷ 8 ÷ 1,000). A UHD 24p ProRes 422 HQ master runs about 5.3 GB per minute based on Apple's published data rate.",
      answer: (
        <p>
          It depends on bitrate. At the DJI Air 3&apos;s 150 Mbps maximum, one minute is about 1.125 GB (150 × 60 ÷ 8 ÷
          1,000). A UHD 24p ProRes 422 HQ master runs about 5.3 GB per minute based on Apple&apos;s published data rate.
        </p>
      ),
    },
    {
      question: "Can I email a 4K video?",
      answerText:
        "Not as an attachment. Gmail and Outlook.com cap attachments at 25 MB, which holds only about a second of 150 Mbps footage. iCloud Mail Drop allows 5 GB for 30 days. Send a link to cloud storage, a transfer, or a review page instead.",
      answer: (
        <p>
          Not as an attachment. Gmail and Outlook.com cap attachments at 25 MB, which holds only about a second of 150
          Mbps footage. iCloud Mail Drop allows 5 GB for 30 days. Send a link to cloud storage, a transfer, or a review
          page instead.
        </p>
      ),
    },
    {
      question: "Does compressing video for delivery reduce quality?",
      answerText:
        "Any lossy export discards some data, but a well-made H.264 or H.265 delivery file looks excellent on the screens most clients use. Keep a high-quality master for archiving and re-editing, and deliver masters only when the client needs them.",
      answer: (
        <p>
          Any lossy export discards some data, but a well-made H.264 or H.265 delivery file looks excellent on the
          screens most clients use. Keep a high-quality master for archiving and re-editing, and deliver masters only
          when the client needs them.
        </p>
      ),
    },
    {
      question: "Do clients need an account to watch and download their video?",
      answerText:
        "Not in ShootPortal. Clients never create an account or a password. The link in each project email opens their project in your branded portal, already signed in, where they watch, pay and download. For anyone else, such as a co-listing agent, send a view-only link or an email invite with an expiry date.",
      answer: (
        <p>
          Not in ShootPortal. Clients never create an account or a password. The link in each project email opens their
          project in your branded portal, already signed in, where they watch, pay and download. For
          anyone else, such as a co-listing agent, send a view-only link or an email invite with an expiry date.
        </p>
      ),
    },
    {
      question: "How do I stop clients downloading video before they pay?",
      answerText:
        "Let clients watch the approved video but keep downloads locked until the final payment clears. Some review platforms let you disable downloads on a share link manually; client portals such as ShootPortal offer an optional setting that keeps downloads locked until the project is delivered, and a payment that clears the balance can move it there automatically.",
      answer: (
        <p>
          Let clients watch the approved video but keep downloads locked until the final payment clears. Some review
          platforms let you disable downloads on a share link manually; client portals such as ShootPortal offer an
          optional setting that keeps downloads locked until the project is delivered, and a payment that clears the
          balance can move it there automatically.
        </p>
      ),
    },
  ],
  related: [
    "best-video-review-approval-software",
    "best-photo-video-delivery-platforms",
    "google-drive-vs-dropbox-photo-delivery",
  ],
  cta: {
    title: "Send big video files with a link that doesn't expire.",
    body: "Resumable uploads to the client's project, one branded link with no account to create, and payment to your own Stripe, with downloads that can unlock when the client pays.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how delivery works",
  },
};

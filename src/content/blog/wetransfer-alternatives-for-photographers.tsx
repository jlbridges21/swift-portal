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
  ToolCard,
  Yes,
} from "@/components/blog/article-parts";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { TwoSidedScreens } from "@/components/blog/app-screen";
import { DeliveryPathDiagram } from "@/components/blog/diagrams";

const WT_LIMITS = "https://wetransfer.com/help-center/subscriptions/plan-limits";
const WT_FREE = "https://wetransfer.com/resources/free-file-transfer/start-sending-files-for-free";
const WT_PRICING = "https://wetransfer.com/pricing";
const MASV_PRICING = "https://masv.io/pricing";
const DBX_TRANSFER = "https://help.dropbox.com/share/dropbox-transfer";
const DBX_PLANS = "https://www.dropbox.com/plans";
const DRIVE_LIMITS = "https://support.google.com/drive/answer/37603";
const GOOGLE_ONE = "https://one.google.com/about/plans";
const SMASH_PRICING = "https://fromsmash.com/pricing";
const FILEMAIL_HOME = "https://filemail.com/";
const FILEMAIL_PRO = "https://www.filemail.com/plans/pro";
const PICTIME_PRICING = "https://www.pic-time.com/pricing";
const PICTIME_DOWNLOADS =
  "https://help.pic-time.com/en/articles/7904535-how-do-i-sell-high-resolution-downloads-through-my-gallery-and-shop";
const PIXIESET_PRICING = "https://pixieset.com/pricing/";

export const article: BlogArticle = {
  slug: "wetransfer-alternatives-for-photographers",
  title: "WeTransfer Alternatives for Photographers: 8 Ways to Send Client Files (2027)",
  seoTitle: "WeTransfer Alternatives for Photographers (2027): 8 Compared",
  description:
    "WeTransfer Free now caps you at 3 GB and 10 transfers per 30 days, with links gone after 3 days. Compare 8 alternatives by size, expiry, branding and price.",
  excerpt:
    "WeTransfer Free allows 3 GB and 10 transfers in any 30 days, and its links expire after 3 days. We compare MASV, Dropbox Transfer, Google Drive, Smash, Filemail, Pic-Time, Pixieset and ShootPortal on size limits, expiry, branding, payment before download and price, and say which fits which job.",
  category: "media-delivery",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "wetransfer alternatives for photographers",
  secondaryKeywords: [
    "wetransfer alternative",
    "best wetransfer alternative for large files",
    "free wetransfer alternative",
    "masv vs wetransfer",
    "smash vs wetransfer",
    "send photos to clients without wetransfer",
    "wetransfer free limit",
    "dropbox transfer vs wetransfer",
  ],
  readingMinutes: 12,
  cover: {
    variant: "bigfile",
    tint: "teal",
    label: "8 Options Compared",
    alt: "Illustration of a large file moving from a photographer to a client",
  },
  disclosure: true,
  quickAnswer: {
    heading: "Quick answer",
    points: [
      <>
        <strong>Huge raw video or ProRes masters:</strong> MASV. It charges $0.25 per GB with the first 15 GB each
        month free, and it is built for very large media files.
      </>,
      <>
        <strong>Free one-off sends:</strong> Smash (2 GB per transfer before it queues larger ones, 7 days) or Filemail
        (up to 5 GB per transfer, no account needed).
      </>,
      <>
        <strong>Already paying for storage:</strong> Dropbox Transfer (50 GB on Plus, 100 GB on Standard and up) or a
        Google Drive link.
      </>,
      <>
        <strong>Paying clients, finished work:</strong> a client gallery or portal. Pic-Time and Pixieset sell prints
        and downloads; ShootPortal (our product) keeps files on the client&apos;s project and can unlock downloads
        when the balance is paid.
      </>,
    ],
  },
  intro: (ctx) => (
    <>
      <p>
        The best <strong>WeTransfer alternatives for photographers</strong> depend on the job: MASV for very large
        video files, Smash or Filemail for free one-off sends, <BlogLink slug="google-drive-vs-dropbox-photo-delivery">Dropbox Transfer or Google Drive</BlogLink> if you already pay for
        storage, and a client gallery or portal when the client is paying for finished photos. WeTransfer Free now
        allows 10 transfers or 3 GB in any rolling 30 days, and free transfers expire after 3 days, per{" "}
        <Ext href={WT_LIMITS}>WeTransfer&apos;s plan limits</Ext>.
      </p>
      <p>
        That is fine for a quick favor, but not for a delivery an agent or brand will come back to next month. I
        started ShootPortal (our product) partly because sending clients a bare storage link looked unprofessional
        next to the work itself, and a transfer link that dies after a weekend is the same problem.
      </p>
      <p>
        Below we compare 8 options on size limits, expiry, branding, payment before download and price, with figures
        from each vendor&apos;s official pages, checked December 16, 2026
        {ctx.trialDays > 0 ? <>. ShootPortal has a {ctx.trialDays}-day free trial if you want to test it</> : null}.
      </p>
    </>
  ),
  sections: [
    {
      id: "why-photographers-leave-wetransfer",
      title: "Why are photographers looking for WeTransfer alternatives?",
      tocLabel: "Why leave WeTransfer",
      body: () => (
        <>
          <p>
            WeTransfer still does the simple thing well: drop files, get a link, no account needed for the recipient.
            The reasons photographers look elsewhere are the limits on the free plan and the gap between a transfer
            and a delivery.
          </p>
          <ul>
            <li>
              <strong>The free plan got smaller.</strong> WeTransfer describes Free as &quot;up to 10 transfers (or 3
              GB total) in any 30-day rolling window&quot; (<Ext href={WT_LIMITS}>plan limits</Ext>). A single shoot
              of 40 full-size JPEGs plus a short drone clip can use most of that.
            </li>
            <li>
              <strong>Links expire in 3 days on Free</strong> (<Ext href={WT_FREE}>WeTransfer Free</Ext>). An agent who
              opens the email on Monday for a Friday shoot finds nothing.
            </li>
            <li>
              <strong>Paid plans are priced for senders, not deliveries.</strong> Starter allows 10 transfers or 300 GB
              per 30 days; Ultimate removes the transfer count and adds custom expiry, passwords and branded pages.
              WeTransfer&apos;s pricing page did not load prices for us, so check{" "}
              <Ext href={WT_PRICING}>current WeTransfer pricing</Ext> before you compare.
            </li>
            <li>
              <strong>A transfer is not an invoice.</strong> No transfer service in this list <BlogLink slug="get-paid-before-delivering-real-estate-photos">holds downloads until
              the client pays</BlogLink>. You send the files and hope the payment follows.
            </li>
          </ul>
          <p>
            So the first question isn&apos;t &quot;which transfer service?&quot; but &quot;is this a handoff or a
            delivery?&quot; A handoff is raw footage to an editor or a one-time favor: it should be fast and then
            disappear. A delivery is finished work for a paying client: it should carry your brand, stay available and
            ideally be tied to payment.
          </p>
        </>
      ),
    },
    {
      id: "comparison-table",
      title: "WeTransfer alternatives for photographers: comparison table",
      tocLabel: "Comparison table",
      body: (ctx) => (
        <>
          <p>
            Size limits and expiry are from each vendor&apos;s help or pricing page. &quot;Not listed&quot; means we
            couldn&apos;t find it on the official page, not that the feature is missing.
          </p>
          <ComparisonTable
            caption="WeTransfer and 8 alternatives compared for photographers"
            columns={["Service", "Size limit", "Expiry", "Your branding", "Pay before download", "Entry price"]}
            rows={[
              ["WeTransfer Free", "10 transfers or 3 GB per 30 days", "3 days", <No key="wt1" />, <No key="wt2" />, "Free; paid plans on its pricing page"],
              ["MASV", "No per-file cap listed", "Stored free for 5 days, then $0.07/GB/mo", <Yes key="m1">Branded portals</Yes>, <No key="m2" />, "$0.25/GB; first 15 GB a month free"],
              ["Dropbox Transfer", "2 GB Basic, 50 GB Plus, 100 GB Standard, 250 GB Business Plus", "7 days on Basic/Plus; custom on Standard and up", <Yes key="d1">Logo and background on Standard and up</Yes>, <No key="d2" />, "Plus lists $9.99/mo"],
              ["Google Drive", "Up to 5 TB per file", "Until you delete or unshare", <No key="g1" />, <No key="g2" />, "15 GB free; 100 GB $1.99/mo"],
              ["Smash", "2 GB per transfer on Free, larger ones queue", "7 days Free; 30 days Pro", <Yes key="s1">Logo, background, subdomain on Pro</Yes>, <No key="s2" />, "Free; Pro price not listed"],
              ["Filemail", "5 GB Free; 250 GB Pro", "Permanent on Pro", <Yes key="f1">Logo, colors, subdomain on Pro</Yes>, <No key="f2" />, "Free; check paid prices"],
              ["Pic-Time", "Plan storage: 20 GB to unlimited photos", "Gallery stays while you keep it", <Yes key="p1">From Beginner</Yes>, <Yes key="p2">Sells prints and downloads</Yes>, "Free; Beginner $8/mo"],
              [<BlogLink key="pxs" slug="pixieset-pricing">Pixieset Client Gallery</BlogLink>, "Plan storage: 3 GB to unlimited", "Not listed on pricing page", <Yes key="x1" />, <Yes key="x2">Store sales</Yes>, "Free; Basic $10/mo"],
              ["ShootPortal", "Per file: photos 100 MB, RAW 500 MB, video 5 GB", "Files stay on the client's project", <Yes key="sp1">Your logo, colors and domain</Yes>, <Yes key="sp2">Downloads unlock when the balance is paid</Yes>, ctx.studioMonthly ? `${ctx.studioMonthly}/mo, every feature` : "One flat plan"],
            ]}
            note={
              <>
                Checked December 16, 2026 on each official page, linked in the reviews below. Dropbox showed
                promotional prices; $9.99 is the listed Plus price. Pixieset Basic is $8/mo billed annually or $10
                monthly. Google&apos;s 2 TB tier is $9.99/mo. Filemail&apos;s pricing page showed no amounts when we
                checked.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "transfer-services-reviewed",
      title: "Which transfer services are the best WeTransfer alternatives?",
      tocLabel: "Transfer services",
      body: () => (
        <>
          <p>
            These five are pure transfer or storage tools. They move files well; none of them handles the invoice.
          </p>

          <ToolCard
            rank={1}
            id="tool-masv"
            name="MASV"
            url={MASV_PRICING}
            tagline="Pay-per-GB transfer built for very large media files"
            pricing={
              <>
                $0.25 per GB pay-as-you-go with the first 15 GB each month free; annual subscriptions from $58/month for
                250 GB a month. A card is required to sign up. <Ext href={MASV_PRICING}>Official pricing</Ext>
              </>
            }
            bestFor="Videographers and drone operators sending raw footage, ProRes masters or big archives to editors, agencies and post houses."
            pros={[
              "Built for very large files; no per-file cap listed on the pricing page",
              "Branded portals on every plan, so clients can upload to you",
              "You pay only for what you send, which suits occasional huge jobs",
            ]}
            cons={[
              "Files are stored free for 5 days, then billed at $0.07 per GB per month",
              "Costs add up for routine photo deliveries; no galleries or payment collection",
            ]}
          >
            <p>
              This is where MASV is plainly better than everything else here, ShootPortal included. A 50 GB master for
              an agency is a job for MASV: at its pay-as-you-go rate, if that is your only send of the month, the 35 GB above the free 15 GB costs about $8.75. Our guide on{" "}
              <BlogLink slug="how-to-send-large-video-files-to-clients">how to send large video files to clients</BlogLink>{" "}
              shows how to estimate file sizes from bitrate before you pick a service.
            </p>
          </ToolCard>

          <ToolCard
            rank={2}
            id="tool-dropbox-transfer"
            name="Dropbox Transfer"
            url={DBX_TRANSFER}
            tagline="Send a copy of files from the Dropbox you already pay for"
            pricing={
              <>
                Included with Dropbox plans. Plus lists $9.99/month for 2 TB; Standard $15 per user per month (prices
                shown with a promotion when we checked). <Ext href={DBX_PLANS}>Dropbox plans</Ext>
              </>
            }
            bestFor="Photographers who already store everything in Dropbox and want a cleaner one-off send than a shared folder."
            pros={[
              "50 GB per transfer on Plus and Family, 100 GB on Standard and most business plans, 250 GB on Business Plus",
              "Custom expiration, passwords, logos and backgrounds on Standard and higher",
              "Sends a copy, so the client never sees your folder structure",
            ]}
            cons={[
              "Fixed 7-day expiry on Basic, Family and Plus",
              "Basic (free) caps transfers at 2 GB; no payment collection",
            ]}
          >
            <p>
              Limits and customization by plan are from{" "}
              <Ext href={DBX_TRANSFER}>Dropbox&apos;s Transfer help page</Ext>.
            </p>
          </ToolCard>

          <ToolCard
            rank={3}
            id="tool-google-drive"
            name="Google Drive"
            url={DRIVE_LIMITS}
            tagline="Storage with share links that last until you remove them"
            pricing={
              <>
                Every Google account includes 15 GB. Google lists 100 GB at $1.99/month and 2 TB at $9.99/month.{" "}
                <Ext href={GOOGLE_ONE}>Google One plans</Ext>
              </>
            }
            bestFor="Archives and simple, long-lived links for clients who already use Google."
            pros={[
              "Files up to 5 TB each, per Google's upload limits page",
              "Links don't expire unless you change sharing",
              "Cheap storage if you already pay for Google",
            ]}
            cons={[
              "Every delivery looks like Google, not your business",
              "No previews built for clients, no MLS-size versions, no payment",
            ]}
          >
            <p>
              File limits are on <Ext href={DRIVE_LIMITS}>Google Drive&apos;s storage help page</Ext>. If Drive links
              are your current delivery method, our{" "}
              <BlogLink slug="google-drive-alternative-for-photographers">Google Drive alternative for photographers</BlogLink>{" "}
              guide covers what to switch to.
            </p>
          </ToolCard>

          <ToolCard
            rank={4}
            id="tool-smash"
            name="Smash"
            url={SMASH_PRICING}
            tagline="A free transfer service that queues large files instead of refusing them"
            pricing={
              <>
                Free plan at $0. Pro, Team and Enterprise are subscriptions; the pricing page showed no amounts when we
                checked. <Ext href={SMASH_PRICING}>Smash pricing</Ext>
              </>
            }
            bestFor="Free one-off sends over WeTransfer's limit when you can wait a little."
            pros={[
              "Free transfers are prioritized up to 2 GB; larger ones join a queue rather than being refused",
              "Password-protected transfers on every plan",
              "Pro adds a custom subdomain, logo, background and 30-day availability",
            ]}
            cons={["Free links last up to 7 days", "Big free transfers wait behind Pro users; no payments"]}
          />

          <ToolCard
            rank={5}
            id="tool-filemail"
            name="Filemail"
            url={FILEMAIL_PRO}
            tagline="Anonymous free sends and a Pro plan with permanent links"
            pricing={
              <>
                Free sends up to 5 GB per transfer without an account (<Ext href={FILEMAIL_HOME}>Filemail</Ext>). Pro
                allows up to 250 GB per transfer with 1 TB of storage; its page lists files as available permanently (
                <Ext href={FILEMAIL_PRO}>Filemail Pro</Ext>). Check the site for current prices.
              </>
            }
            bestFor="Photographers who want a free, no-account send a bit larger than WeTransfer Free."
            pros={[
              "5 GB per free transfer, no registration needed",
              "Pro: 250 GB transfers, custom subdomain, logo, background and colors",
              "7-day free trial on paid plans",
            ]}
            cons={["Prices weren't shown on the pricing section when we checked", "No galleries or payment collection"]}
          />
        </>
      ),
    },
    {
      id: "gallery-and-portal-options",
      title: "What should you use instead of WeTransfer for paying clients?",
      tocLabel: "Galleries and portals",
      body: (ctx) => (
        <>
          <p>
            When the files are finished work for a paying client, a <BlogLink slug="best-photography-client-portals">gallery or portal</BlogLink> beats any transfer. The link
            carries your brand, the client sees photos before downloading, and the files stay put. Our comparison of{" "}
            <BlogLink slug="dropbox-vs-picdrop-vs-pic-time">Dropbox vs Picdrop vs Pic-Time</BlogLink> goes deeper on
            proofing galleries.
          </p>

          <ToolCard
            rank={6}
            id="tool-pic-time"
            name="Pic-Time"
            url={PICTIME_PRICING}
            tagline="Client galleries with a print and download store"
            pricing={
              <>
                Free (10 GB photos, dropping to 3 GB after 3 months); Beginner $8/month or $7 billed annually;
                Professional $25; Advanced $50. <Ext href={PICTIME_PRICING}>Official pricing</Ext>
              </>
            }
            bestFor="Wedding, portrait and family photographers who earn from prints and albums after the session."
            pros={[
              "Logo and watermark branding from Beginner",
              "Sells high-resolution downloads per image, in packages or by volume",
              "No commission on self-collected payments on Professional and Advanced",
            ]}
            cons={[
              "Built around print sales, not per-shoot service invoices",
              "Commission rates for lower plans aren't listed on the pricing page",
            ]}
          >
            <p>
              How download sales work is described in{" "}
              <Ext href={PICTIME_DOWNLOADS}>Pic-Time&apos;s help center</Ext>.
            </p>
          </ToolCard>

          <ToolCard
            rank={7}
            id="tool-pixieset"
            name="Pixieset Client Gallery"
            url={PIXIESET_PRICING}
            tagline="Clean client galleries with a built-in store"
            pricing={
              <>
                Free (3 GB, 15% store commission); Basic $8/month billed annually or $10 monthly for 10 GB; Plus $16 to
                $20; Pro $24 to $30; Ultimate $40 to $50. <Ext href={PIXIESET_PRICING}>Official pricing</Ext>
              </>
            }
            bestFor="Portrait and event photographers who want polished galleries and simple store sales."
            pros={[
              "Full-resolution downloads from Basic",
              "Store with online payments and automatic fulfillment on paid plans",
              "Commission-free store sales on paid plans",
            ]}
            cons={["Storage on lower plans fills quickly with full-size files", "Booking and invoicing are a separate product"]}
          />

          <ToolCard
            rank={8}
            id="tool-shootportal"
            name="ShootPortal"
            url="/"
            isShootPortal
            tagline="Delivery on the client's project, with downloads that can unlock when the balance is paid"
            pricing={
              ctx.studioMonthly ? (
                <>
                  {ctx.studioMonthly}/month, one plan with every feature. ShootPortal takes 0% of client payments;
                  Stripe&apos;s processing fees apply.{ctx.trialDays > 0 ? <> {ctx.trialDays}-day free trial, no card.</> : null}
                </>
              ) : (
                <>
                  One flat monthly plan with every feature. See <SiteLink href="/pricing">current pricing</SiteLink>.
                </>
              )
            }
            bestFor="Real estate photographers, drone pilots and videographers delivering finished work to repeat clients."
            pros={[
              "Full-size, MLS-size (2048px) and ZIP downloads from one branded portal",
              "Optional: downloads unlock automatically once the balance is paid",
              "Clients never create an account; share links for a photo or folder can carry an expiry date",
              "Video review with time-stamped comments on the same project",
            ]}
            cons={[
              "Videos up to 5 GB per file, and ZIPs skip files over 400 MB; use MASV for 50 GB+ raw camera masters",
              "No print sales or online store",
            ]}
          >
            <p>
              The files live on the client&apos;s project, next to the estimate, invoice and messages, rather than on a
              link that expires. See the{" "}
              <SiteLink href="/photo-video-delivery-software">photo and video delivery software</SiteLink> page for how
              delivery works.
            </p>
          </ToolCard>
        </>
      ),
    },
    {
      id: "transfer-vs-delivery",
      title: "Is a file transfer service enough to deliver client work?",
      tocLabel: "Transfer vs delivery",
      body: (ctx) => (
        <>
          <p>
            For a handoff, yes. For a paid delivery, usually not, because a transfer leaves three jobs undone: getting
            paid, giving the client the right file sizes, and keeping the files available when they come back.
          </p>
          <ComparisonTable
            caption="A transfer link vs a client delivery portal"
            columns={["", "Transfer link (WeTransfer, Smash, Filemail)", "Client portal or gallery"]}
            rows={[
              ["Who it looks like", "The transfer service", "Your business"],
              ["Client sees photos first", "Downloads a ZIP to look", "Previews in the browser"],
              ["Files later", "Often expire after 3 to 30 days", "Still on the project"],
              ["Payment", "Separate invoice, sent and chased", "Downloads can wait for payment"],
              ["Sizes", "Whatever you uploaded", "Full-size and MLS-size side by side (ShootPortal)"],
            ]}
          />
          <Figure caption="Conceptual diagram: a delivery that previews first and unlocks downloads after payment.">
            <DeliveryPathDiagram />
          </Figure>
          <ProductCallout title="Send your next listing gallery with downloads that unlock when the agent pays">
            <p>
              Upload once to the project. The agent previews everything from the email link without an account, pays
              the balance by card, and full-size, MLS-size and ZIP downloads open on their own. ShootPortal takes 0% of the payment.
              {ctx.trialDays > 0 ? <> Try it on one shoot during the {ctx.trialDays}-day trial.</> : null}
            </p>
          </ProductCallout>
          <Figure caption="Real ShootPortal screens: payment settings with the option to unlock downloads after payment (left), and the client's portal with media ready and a Pay Now button (right).">
            <TwoSidedScreens business="payment-settings" client="phone-portal-pay" clientLabel="What the client sees" />
          </Figure>
          <p>
            New to the idea? Here is what{" "}
            <SiteLink href="/glossary#pay-to-download">pay-to-download delivery</SiteLink> means and how it differs
            from invoicing after the fact.
          </p>
        </>
      ),
    },
    {
      id: "how-to-choose",
      title: "How do you choose the right WeTransfer alternative?",
      tocLabel: "How to choose",
      body: () => (
        <>
          <p>Match the tool to the file and the relationship, not to habit.</p>
          <PickGrid
            items={[
              {
                who: "Raw video or masters over 50 GB",
                pick: "MASV",
                why: "Built for very large media, priced by the gigabyte, and the first 15 GB each month is free.",
              },
              {
                who: "Free one-off sends",
                pick: "Smash or Filemail",
                why: "Smash prioritizes up to 2 GB free and queues larger sends; Filemail allows 5 GB without an account.",
              },
              {
                who: "You already pay for cloud storage",
                pick: "Dropbox Transfer or Google Drive",
                why: "No new subscription. Dropbox Transfer sends a copy with expiry; Drive links last until you unshare.",
              },
              {
                who: "Portrait and wedding galleries with print sales",
                pick: "Pic-Time or Pixieset",
                why: "Proofing, stores and print fulfillment are what they're built for.",
              },
              {
                who: "Real estate, drone and commercial deliveries",
                pick: "ShootPortal",
                why: "MLS-size and full-size downloads, payment before download, and the files stay on the client's project.",
              },
            ]}
          />
          <h3>A quick test before you switch</h3>
          <Steps
            items={[
              {
                title: "Measure a typical delivery",
                body: "Add up one normal shoot: full-size JPEGs, any video, and the ZIP. That number rules out some free tiers immediately.",
              },
              {
                title: "Check how long clients need the files",
                body: "Agents re-download for price drops and relists. If clients come back weeks later, rule out 3- and 7-day links.",
              },
              {
                title: "Decide how payment and delivery connect",
                body: "If you chase invoices after delivery, pick a tool that can hold downloads until payment.",
              },
              {
                title: "Send yourself a test on your phone",
                body: "Open the link as the client would, on cellular data, and try to download one photo and the full set.",
              },
            ]}
          />
          <Callout tone="note" title="Keep a transfer tool for handoffs">
            <p>
              Most working photographers end up with two tools: a transfer service for editors and one-off favors, and
              a gallery or portal for paid client delivery. That is normal, not a failure to consolidate.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "verdict",
      title: "Our verdict",
      body: (ctx) => (
        <>
          <p>
            If you only need to replace WeTransfer for occasional sends, Smash and Filemail cover the free use case,
            and Dropbox Transfer is the easy upgrade if you already pay for Dropbox. For very large raw video, MASV is
            the strongest option here and worth its per-GB price.
          </p>
          <p>
            If the files are paid work for repeat clients, stop <BlogLink slug="how-to-deliver-real-estate-photos">treating delivery as a transfer</BlogLink>. A gallery or portal
            keeps your brand on the link and the files available. For real estate, drone and commercial work, ShootPortal
            adds MLS-size downloads and payment before download on the same project as the estimate. Compare more
            options in our roundup of the{" "}
            <BlogLink slug="best-photo-video-delivery-platforms">best photo and video delivery platforms</BlogLink>.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Replace your next transfer link with a delivery that gets you paid"
            body={
              <>
                Upload one shoot to a ShootPortal project, turn on downloads after payment, and send the client a
                branded link. They preview, pay and download in one place.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best free WeTransfer alternative for photographers?",
      answerText:
        "For free one-off sends, Smash and Filemail are the closest replacements. Smash prioritizes transfers up to 2 GB on its free plan and queues larger ones, with links valid for 7 days. Filemail lets you send up to 5 GB per transfer without an account. For paid client delivery, a free gallery tier such as Pic-Time or Pixieset works, but storage is small.",
      answer: (
        <p>
          For free one-off sends, Smash and Filemail are the closest replacements. Smash prioritizes transfers up to 2
          GB on its free plan and queues larger ones, with links valid for 7 days. Filemail lets you send up to 5 GB per
          transfer without an account. For paid client delivery, a free gallery tier such as Pic-Time or Pixieset works,
          but storage is small.
        </p>
      ),
    },
    {
      question: "What are WeTransfer's free limits now?",
      answerText:
        "WeTransfer's help center says Free allows up to 10 transfers or 3 GB total in any rolling 30-day window, and its free-transfer page says transfers expire after 3 days. Starter raises the total to 300 GB per 30 days, and Ultimate removes the transfer count. Check WeTransfer's pricing page for current prices.",
      answer: (
        <p>
          WeTransfer&apos;s help center says Free allows up to 10 transfers or 3 GB total in any rolling 30-day window,
          and its free-transfer page says transfers expire after 3 days. Starter raises the total to 300 GB per 30 days,
          and Ultimate removes the transfer count. Check <Ext href={WT_PRICING}>WeTransfer&apos;s pricing page</Ext>{" "}
          for current prices.
        </p>
      ),
    },
    {
      question: "Is MASV better than WeTransfer for video?",
      answerText:
        "For very large raw video or ProRes masters, yes. MASV is built for big media files, lists no per-file cap on its pricing page, and charges $0.25 per GB after the first 15 GB each month. Files are stored free for 5 days. For small clips under a few GB, a free transfer or your delivery portal is cheaper.",
      answer: (
        <p>
          For very large raw video or ProRes masters, yes. MASV is built for big media files, lists no per-file cap on
          its pricing page, and charges $0.25 per GB after the first 15 GB each month. Files are stored free for 5 days.
          For small clips under a few GB, a free transfer or your delivery portal is cheaper.
        </p>
      ),
    },
    {
      question: "Can clients pay before downloading with a transfer service?",
      answerText:
        "Not with the transfer services we compared. WeTransfer, MASV, Dropbox Transfer, Smash and Filemail don't list payment before download. Gallery tools such as Pic-Time and Pixieset sell prints and downloads through a store, and ShootPortal can keep full-size, MLS-size and ZIP downloads locked until the client's balance is paid.",
      answer: (
        <p>
          Not with the transfer services we compared. WeTransfer, MASV, Dropbox Transfer, Smash and Filemail don&apos;t
          list payment before download. Gallery tools such as Pic-Time and Pixieset sell prints and downloads through a
          store, and ShootPortal can keep full-size, MLS-size and ZIP downloads locked until the client&apos;s balance
          is paid.
        </p>
      ),
    },
    {
      question: "How long should delivery links last for real estate clients?",
      answerText:
        "Longer than a transfer link. Agents come back for price drops, relists and marketing, often weeks later, so a 3- or 7-day link causes reshares and support emails. Keep finished files on a gallery or the client's project, and use expiring links only for one-off handoffs.",
      answer: (
        <p>
          Longer than a transfer link. Agents come back for price drops, relists and marketing, often weeks later, so a
          3- or 7-day link causes reshares and support emails. Keep finished files on a gallery or the client&apos;s
          project, and use expiring links only for one-off handoffs.
        </p>
      ),
    },
  ],
  related: ["how-to-send-large-video-files-to-clients", "dropbox-vs-picdrop-vs-pic-time", "google-drive-alternative-for-photographers"],
  cta: {
    title: "Deliver like a business, not a transfer link",
    body: "Branded delivery on the client's project with full-size, MLS-size and ZIP downloads, previews first, and downloads that unlock when the balance is paid. Clients never need an account. 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

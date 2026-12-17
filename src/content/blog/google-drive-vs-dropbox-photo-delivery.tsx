import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  InlineCta,
  No,
  PickGrid,
  SiteLink,
  Steps,
  Yes,
} from "@/components/blog/article-parts";
import { BeforeAfter } from "@/components/blog/business-diagrams";
import { BestFitPanel, BlogReview, ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { AllInOnePlatform, AppScreen, TwoSidedScreens } from "@/components/blog/app-screen";

export const article: BlogArticle = {
  slug: "google-drive-vs-dropbox-photo-delivery",
  title: "Google Drive vs Dropbox for Photographers: Sharing Limits and a Better Way to Deliver",
  seoTitle: "Google Drive vs Dropbox for Photographers (2027)",
  description:
    "Google Drive and Dropbox both list 2 TB for $9.99 a month, but their sharing limits differ. See the side-by-side table and when delivery software fits better.",
  excerpt:
    "Drive and Dropbox are cheap, reliable storage. They were never built for handing finished work to a paying client. How they compare on price and sharing, where they fall short, and how to move delivery out of a shared folder in an afternoon.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2026-10-15",
  updatedAt: "2026-12-16",
  factsVerifiedAt: "2026-10-15",
  disclosure: true,
  primaryKeyword: "Google Drive vs Dropbox for photographers",
  secondaryKeywords: [
    "is Dropbox good for photographers",
    "Google Drive alternative for photographers",
    "Dropbox alternative for photographers",
    "best way to deliver photos to clients",
    "photo delivery software",
    "client photo delivery",
    "Dropbox Replay alternative",
    "branded photo delivery",
    "real estate photography website",
  ],
  readingMinutes: 11,
  cover: {
    variant: "folders",
    tint: "indigo",
    label: "Comparison",
    alt: "Illustration of generic cloud folders beside a branded photo delivery page",
  },
  quickAnswer: {
    heading: "The short answer",
    points: [
      <>
        <strong>Drive vs Dropbox:</strong> both list 2 TB for $9.99 a month on personal plans. Dropbox gates link
        expiry, passwords and branding behind higher plans; Drive blocks downloads on personal accounts but limits
        access expiry to work or school accounts.
      </>,
      <>
        <strong>Is Dropbox good for photographers?</strong> Yes for storage and syncing working files; not on its own
        for client delivery.
      </>,
      <>
        <strong>The best Google Drive alternative for photographers is dedicated delivery software</strong>, not another
        cloud drive. Keep Drive or Dropbox as your archive and move the client handoff.
      </>,
      <>
        <strong>Neither one ties delivery to payment</strong>, collects approvals, or shows your brand by default.
      </>,
      <>
        <strong>For real estate, drone and video work,</strong> ShootPortal (our product) gives clients one branded link
        to approve, pay and download, with no account to create, and turns delivered work into portfolio and town-page
        content for your own website.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        For photographers, <strong>Google Drive vs Dropbox</strong> is close to a tie: both list 2 TB for $9.99 a month on
        personal plans, so the real differences are sharing controls. Drive lets personal accounts block downloads, while
        Dropbox puts passwords, link expiry and branding on its higher plans, and neither ties delivery to payment or
        collects client approvals.
      </p>
      <p>
        That makes both excellent archives and weak delivery tools. I&apos;m Jackson, a real estate and drone photographer
        on the Gulf Coast of Alabama, and one reason I started ShootPortal was that delivering through Google Drive looked
        unprofessional: &quot;request access&quot; screens as a first impression, and a separate &quot;let me know once
        you&apos;ve paid&quot; email for every job. If you&apos;re really looking for a{" "}
        <strong>Google Drive alternative for photographers</strong>, you probably don&apos;t need to replace Drive. You
        need to stop asking it to be your client experience.
      </p>
      <p>
        This comparison covers <strong>Google Drive</strong>, <strong>Dropbox</strong> and{" "}
        <strong>dedicated photo delivery software</strong>, with prices and sharing limits from each company&apos;s own
        pages (checked October 15, 2026). It ends with a plan for moving delivery out of a shared folder in an afternoon
        while keeping your archive where it is.
      </p>
    </>
  ),
  sections: [
    {
      id: "storage-vs-delivery",
      title: "Why Google Drive isn't a delivery tool",
      tocLabel: "Storage vs delivery",
      body: () => (
        <>
          <p>A &quot;file sharing&quot; tool does two different jobs for a photographer:</p>
          <ul>
            <li>
              <strong>Storage:</strong> keeping originals, edits and exports safe, synced and recoverable. Price per
              terabyte and reliability matter most. Clients never see it.
            </li>
            <li>
              <strong>Delivery:</strong> the moment a client receives finished work. Presentation, download options,
              feedback and payment matter most. It is part of what you sell.
            </li>
          </ul>
          <p>
            Drive and Dropbox are storage products with sharing added on. Delivery software is a client-facing product
            that happens to store files. Most frustration with Drive and Dropbox comes from using a storage tool for a
            delivery job.
          </p>
          <Figure caption="Conceptual comparison: delivering through generic shared folders versus a dedicated delivery page.">
            <BeforeAfter
              beforeTitle="Shared folder delivery"
              afterTitle="Dedicated delivery"
              before={[
                "Same generic interface for every client",
                "You export web and full-size sets separately",
                "Feedback arrives by email or text",
                "Invoice sent from a different app",
                "Downloads available whether or not you're paid",
                "Clients search their inbox for old links",
              ]}
              after={[
                "Your logo, colors and often your domain",
                "Download sizes built in",
                "Approvals and comments on the files",
                "Payment collected in the same place",
                "Downloads can wait for payment",
                "Every past job behind one link",
              ]}
            />
          </Figure>
        </>
      ),
    },
    {
      id: "google-drive",
      title: "Google Drive for photographers: pros and cons",
      tocLabel: "Google Drive",
      body: () => (
        <>
          <p>
            For personal accounts, Drive storage comes through Google One (
            <Ext href="https://one.google.com/about/plans">Google One plans</Ext>): 15 GB free, 100 GB for $1.99 a
            month, 2 TB for $9.99 a month (Google AI Plus) and 5 TB for $19.99 a month (Google AI Pro). Annual billing
            saves up to 16%, per Google. Google Workspace lists Business Starter at $7, Standard at $14 and Plus at $22
            per user per month on monthly billing (
            <Ext href="https://workspace.google.com/pricing">Workspace pricing</Ext>), and runs promotions often.
          </p>
          <h3>What Drive does well</h3>
          <ul>
            <li>
              <strong>Cheap storage.</strong> 2 TB for $9.99 a month is a strong price for a RAW archive.
            </li>
            <li>
              <strong>Huge file limits.</strong> Files up to 5 TB, with a 750 GB per-user daily upload limit (
              <Ext href="https://support.google.com/drive/answer/37603">Drive file limits</Ext>).
            </li>
            <li>
              <strong>Familiar.</strong> Most clients have a Google account.
            </li>
            <li>
              <strong>Download blocking on personal accounts.</strong> Owners can stop viewers from downloading,
              printing or copying (<Ext href="https://support.google.com/drive/answer/2494822">Drive sharing settings</Ext>).
            </li>
          </ul>
          <h3>Where Drive falls short for delivery</h3>
          <ul>
            <li>
              <strong>Access expiry is for work or school accounts.</strong> Google says expiration dates are only
              available on eligible work or school accounts.
            </li>
            <li>
              <strong>No branding.</strong> Every delivery looks like Google Drive.
            </li>
            <li>
              <strong>No web and print sizes.</strong> You export and upload each size yourself.
            </li>
            <li>
              <strong>Download blocking is manual.</strong> <BlogLink slug="get-paid-before-delivering-real-estate-photos">Block downloads while unpaid</BlogLink>, then remember to switch it back
              when the client pays. Nothing connects it to an invoice.
            </li>
            <li>
              <strong>Generic feedback.</strong> Comments exist, but there&apos;s no approval status or frame-accurate
              video review.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "dropbox",
      title: "Is Dropbox good for photographers?",
      tocLabel: "Is Dropbox good?",
      body: () => (
        <>
          <p>
            <strong>
              Yes for storage, desktop sync and sending big files to an editor, but not on its own as a client delivery
              tool.
            </strong>{" "}
            Dropbox Plus gives one person 2 TB for $9.99 a month billed yearly, and Transfer on Plus sends up to 50 GB. But link
            expiry and branded sharing aren&apos;t on Plus, and nothing in Dropbox ties a download to a payment or records a
            client&apos;s approval.
          </p>
          <p>
            Dropbox&apos;s plans page shows yearly billing by default (
            <Ext href="https://www.dropbox.com/plans">Dropbox plans</Ext>): Plus at $9.99 a month for one person with 2
            TB and 50 GB transfers; Standard at $15 per user a month starting at 3 TB for the team with 100 GB transfers;
            Advanced at $24 per user a month (3+ users) starting at 15 TB. Monthly billing costs more.
          </p>
          <h3>What Dropbox does well</h3>
          <ul>
            <li>
              <strong>Desktop sync.</strong> Many photographers prefer it for working files and editor handoffs.
            </li>
            <li>
              <strong>Dropbox Transfer</strong> for one-off sends: 50 GB on Plus, 100 GB on Standard and Advanced (
              <Ext href="https://help.dropbox.com/share/dropbox-transfer">Dropbox Transfer</Ext>).
            </li>
            <li>
              <strong>Sharing controls on higher plans:</strong> passwords and branded sharing on Standard and Advanced.
            </li>
            <li>
              <strong>Dropbox Replay</strong>, a paid add-on with frame-accurate video comments (
              <Ext href="https://www.dropbox.com/replay">Dropbox Replay</Ext>).
            </li>
          </ul>
          <h3>Where Dropbox falls short for delivery</h3>
          <ul>
            <li>
              <strong>Plus lacks the controls photographers want most.</strong> Link expiration isn&apos;t available on
              Basic or Plus (<Ext href="https://help.dropbox.com/share/set-link-permissions">link permissions</Ext>), and
              branded sharing isn&apos;t on Plus (
              <Ext href="https://help.dropbox.com/share/branded-sharing">branded sharing</Ext>).
            </li>
            <li>
              <strong>Transfers expire.</strong> After 7 days on Basic, Plus and Family; clients often come back later.
            </li>
            <li>
              <strong>No payments or approvals.</strong> Like Drive, a delivery and an invoice never meet.
            </li>
          </ul>
          <Callout tone="note" title="Dropbox's own pages don't fully agree">
            <p>
              The current plans page lists Basic, Plus, Standard, Advanced and Enterprise, but some help articles still
              reference older plan names and disagree on which include password links. Confirm a sharing feature on your
              own account before building your process around it.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "drive-vs-dropbox",
      title: "Google Drive vs Dropbox for photographers: head to head",
      tocLabel: "Drive vs Dropbox",
      body: () => (
        <>
          <p>At the 2 TB personal tier they cost the same. The differences are sharing controls and workflow habit.</p>
          <ComparisonTable
            caption="Google Drive versus Dropbox for photographers"
            columns={["", "Google Drive", "Dropbox"]}
            rows={[
              ["2 TB personal plan", "$9.99/mo (Google AI Plus)", "$9.99/mo (Plus, billed yearly)"],
              ["Team plans", "Workspace from $7/user/mo", "Standard $15/user/mo (billed yearly)"],
              ["Sending large files", "Files up to 5 TB", "Transfer: 50 GB (Plus), 100 GB (Standard)"],
              ["Block downloads", <Yes key="a">Personal accounts too</Yes>, "See plan details"],
              ["Link expiry", <No key="b">Work/school accounts only</No>, <No key="c">Not on Basic or Plus</No>],
              ["Password links", <No key="d" />, <Yes key="e">Standard and up</Yes>],
              ["Branded sharing", <No key="f" />, <Yes key="g">Higher plans; not Plus</Yes>],
              ["Payment tied to delivery", <No key="h" />, <No key="i" />],
              ["Approvals / proofing", <No key="j" />, <No key="k" />],
            ]}
            note="From Google and Dropbox pricing and help pages, checked October 15, 2026. Some Dropbox help articles conflict; verify on your account."
          />
          <p>
            <strong>Verdict:</strong> if you already pay for one, keep it. Neither is a meaningfully better delivery tool
            at the personal tier, and both stop short of payments, approvals and a branded client experience.
          </p>
        </>
      ),
    },
    {
      id: "dedicated-delivery",
      title: "What is the best Google Drive alternative for photographers?",
      tocLabel: "The alternative",
      body: (ctx) => (
        <>
          <p>
            Dedicated delivery software, chosen by who your clients are. There are three kinds.
          </p>
          <h3>1. Client gallery platforms (portrait, wedding, events)</h3>
          <p>
            Pixieset, Pic-Time and ShootProof are built for clients who browse, favorite and order prints, and all three
            have free tiers. <BlogLink slug="pixieset-pricing">Pixieset lists paid plans</BlogLink> from $10 to $50 a month (
            <Ext href="https://pixieset.com/pricing/">pricing</Ext>), Pic-Time from $8 (
            <Ext href="https://www.pic-time.com/pricing">pricing</Ext>) and ShootProof from $9.99 (
            <Ext href="https://www.shootproof.com/pricing/">pricing</Ext>), checked October 15, 2026.
          </p>
          <p>
            We compare two of them with Dropbox in <BlogLink slug="dropbox-vs-picdrop-vs-pic-time">Dropbox vs Picdrop vs Pic-Time</BlogLink>. If you&apos;re weighing Google&apos;s photo library instead, see <BlogLink slug="dropbox-vs-google-photos-for-photographers">Dropbox vs Google Photos</BlogLink>.
          </p>
          <h3>2. Real estate delivery platforms</h3>
          <p>
            Aryeo and HDPhotoHub are built around listings. Aryeo Lite is free with branded delivery pages and Pro runs
            $49, $99 or $179 a month by annual listing count (
            <Ext href="https://www.aryeo.com/pricing">Aryeo pricing</Ext>). <BlogLink slug="hdphotohub-pricing">HDPhotoHub has no subscription</BlogLink>: $5 per Basic
            Delivery or $10 per Full Delivery with a marketing kit (
            <Ext href="https://hdphotohub.com/learn-paygpricing">HDPhotoHub pricing</Ext>), both checked December 3,
            2026. Listing photographers should read our comparison of{" "}
            <BlogLink slug="best-real-estate-photography-delivery-software">real estate photo delivery software</BlogLink>,
            and if you&apos;re leaving HDPhotoHub, the roundup of{" "}
            <BlogLink slug="best-hdphotohub-alternatives">HDPhotoHub alternatives</BlogLink>.
          </p>
          <h3>3. All-in-one client portals</h3>
          <p>
            The third kind treats delivery as one stage of a job that also holds the estimate, the shoot time, the
            messages and the payment. ShootPortal is our product here. Each project holds photos in folders, video,
            tours, 3D embeds and documents. Clients download photos full-size or <BlogLink slug="mls-photo-size-requirements">MLS size</BlogLink> (2048px), singly or as a ZIP,
            approve or request changes on each item, and pay through your own Stripe, with an optional setting that holds
            downloads until the final payment.{" "}
            {ctx.studioMonthly ? (
              <>
                It&apos;s {ctx.studioMonthly}/month
                {ctx.studioAnnual && ctx.studioAnnual !== ctx.studioMonthly ? <> or {ctx.studioAnnual}/month billed annually</> : null},
                with no per-listing fees and 0% of client payments.
              </>
            ) : (
              <>
                It&apos;s one flat plan with no per-listing fees; see <SiteLink href="/pricing">pricing</SiteLink>.
              </>
            )}
          </p>
          <Figure caption="Real ShootPortal screens: your branding settings, and the finished gallery your client sees under that brand instead of a generic Drive folder.">
            <TwoSidedScreens business="branding" client="portal-gallery" />
          </Figure>
          <p>
            For a wider roundup across galleries, review tools and portals, see the{" "}
            <BlogLink slug="best-photo-video-delivery-platforms">best photo and video delivery platforms</BlogLink> or our
            comparison of <BlogLink slug="best-photography-client-portals">photography client portals</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "feature-comparison",
      title: "Feature comparison: Drive, Dropbox and dedicated delivery",
      tocLabel: "Feature table",
      body: () => (
        <>
          <p>
            &quot;Dedicated&quot; describes the category, so read it as &quot;commonly available&quot;. The last column
            is our own product.
          </p>
          <ComparisonTable
            caption="Google Drive, Dropbox and dedicated photo delivery software compared"
            columns={["", "Google Drive", "Dropbox", "Dedicated delivery software", "ShootPortal (ours)"]}
            highlightColumn={4}
            rows={[
              ["Storage cost per TB", <Yes key="a">Low</Yes>, <Yes key="b">Low</Yes>, "Usually higher", "Flat plan; not priced as storage"],
              ["Archive and backup", <Yes key="c">Excellent</Yes>, <Yes key="d">Excellent</Yes>, <No key="e">Not the purpose</No>, <No key="e2">Keep Drive or Dropbox for this</No>],
              ["Your branding", <No key="f" />, "Higher plans; limited", <Yes key="g">Logo, colors, often a domain</Yes>, <Yes key="g2">Portal, emails, checkout, own domain</Yes>],
              ["Web and print sizes", <No key="h">Export each yourself</No>, <No key="i">Export each yourself</No>, <Yes key="j">Common</Yes>, <Yes key="j2">Full-size or MLS (2048px), single or ZIP</Yes>],
              ["Approvals", <No key="k" />, <No key="l" />, <Yes key="m">Favorites or approvals</Yes>, <Yes key="m2">Favorites, plus approve or request changes</Yes>],
              ["Payment tied to downloads", <No key="n" />, <No key="o" />, "Many platforms", <Yes key="o2">Optional, per project</Yes>],
              ["Video review", "Files only", "Replay add-on", "Varies", <Yes key="q3">Time-stamped comments and versions, included</Yes>],
              ["Client account needed", "Google account helps", "No", "Varies", <No key="r2">Never; the emailed link signs them in</No>],
              ["Photo editing", <No key="p3" />, <No key="p4" />, "Rare", <Yes key="p5">RAW (embedded image) and HDR merge</Yes>],
              ["Feeds your own website", <No key="u1" />, <No key="u2" />, "Rare", <Yes key="u3">Portfolio and town pages from delivered work you publish</Yes>],
              ["Print store", <No key="p" />, <No key="q" />, "Gallery platforms", <No key="q2">No; paid project delivery instead</No>],
            ]}
            note="Category-level comparison from Google and Dropbox documentation and vendor pages, checked October 15, 2026. Features vary by product and plan."
          />
          <p>
            Drive and Dropbox win the first two rows, which is why they make a great archive. Everything below is the
            client experience, and that&apos;s where a delivery tool earns its place.
          </p>
        </>
      ),
    },
    {
      id: "client-experience",
      title: "What clients notice when you stop sending Drive links",
      tocLabel: "Client experience",
      body: () => (
        <>
          <p>
            Clients rarely complain about a Drive link. They just don&apos;t remember it, or you. The delivery is the
            most visible moment of the job, and a generic folder spends it on someone else&apos;s brand.
          </p>
          <h3>Downloads that fit how they work</h3>
          <p>
            A folder of 60 full-size JPEGs asks the client to select all, wait for a ZIP, then guess which size goes
            where. A delivery page offers web and full-size, single images or the whole set, and works on a phone. For
            listing work, our guide on{" "}
            <BlogLink slug="how-to-deliver-real-estate-photos">how to deliver real estate photos to clients</BlogLink>{" "}
            covers a folder and naming structure that works in any tool.
          </p>
          <h3>No accounts, no &quot;request access&quot;</h3>
          <p>
            In ShootPortal, clients never create an account or a password. The link in each project email opens their
            project in your branded <SiteLink href="/photography-client-portal">client portal for photographers</SiteLink>,
            already signed in. For anyone else, such as a co-listing agent, send a
            view-only link or an email invite with an expiry date.
          </p>
          <h3>Video feedback without a Replay add-on</h3>
          <p>
            Drive and Dropbox hold the file, but feedback on a cut happens in email unless you add Replay. Our guide to the{" "}
            <BlogLink slug="best-video-review-approval-software">best video review software</BlogLink> compares Replay with
            the alternatives, and file size math is in{" "}
            <BlogLink slug="how-to-send-large-video-files-to-clients">how to send large video files to clients</BlogLink>.
          </p>
          <Figure caption="Real ShootPortal screen: video review with time-stamped client comments, replies and Resolve buttons on version 2.">
            <AppScreen view="video-review" />
          </Figure>
          <ProductCallout title="Fix a photo without the export round-trip">
            <p>
              A late &quot;can you brighten the kitchen?&quot; in a Drive workflow means edit, export, re-upload,
              re-share. ShootPortal&apos;s built-in editor changes the delivered photo in the browser and saves it back to
              the project. It opens 38 RAW formats by editing the full-size JPEG stored in the file (the RAW
              original is kept) and merges 2 to 9 brackets into HDR.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "delivery-to-growth",
      title: "A shared folder can't market you. Delivery software can.",
      tocLabel: "Delivery to growth",
      body: () => (
        <>
          <p>
            Here&apos;s the cost nobody puts in the Drive vs Dropbox table. Every job you deliver through a folder is
            finished work that never reaches your website. Meanwhile your portfolio shows the same photos from two years
            ago, and the next client who searches for a photographer in your town finds someone else.
          </p>
          <p>When delivery lives in the same place as your website, the work flows back out:</p>
          <ul>
            <li>
              <strong>Portfolio in one click.</strong> Delivered projects show up as suggestions. Pick the frames and one
              click publishes them to your <BlogLink slug="real-estate-photography-portfolio">portfolio</BlogLink> and the page for that town. Addresses and client names are never
              shown.
            </li>
            <li>
              <strong>A page for every town you serve.</strong> Pick towns by ZIP and radius or by name, and ShootPortal
              publishes a page for each, with only the services you sell, your local work, your testimonials and Book a Shoot.
            </li>
            <li>
              <strong>A real website, not a link in your bio.</strong> Your{" "}
              <SiteLink href="/real-estate-photography-website">business website</SiteLink> comes in six designs, on your
              own domain, live as soon as setup finishes. Sitemaps and structured data are handled, and the SEO &amp;
              Visibility dashboard shows index status and Search Console data once you connect it.
            </li>
            <li>
              <strong>Listing marketing you can sell.</strong> For real estate jobs, a <BlogLink slug="how-to-sell-property-websites-to-agents">property website</BlogLink> and Social Media
              Kit are built from the delivery. Include them or sell them to the agent (defaults $49 and $29).
            </li>
          </ul>
          <Figure caption="Real ShootPortal screens: delivered projects suggested for your portfolio, and the business website they publish to.">
            <TwoSidedScreens business="portfolio-suggested" client="business-website" clientLabel="What the public sees" />
          </Figure>
          <p>
            None of this guarantees rankings. It gives search engines fresh, local, specific pages to show, which a Drive
            folder never will. More on how it works in{" "}
            <SiteLink href="/local-seo-for-photographers">local SEO for photographers</SiteLink>.
          </p>
        </>
      ),
    },
    {
      id: "switch-in-an-afternoon",
      title: "How to move delivery out of Google Drive in an afternoon",
      tocLabel: "Switching plan",
      body: (ctx) => (
        <>
          <p>You don&apos;t migrate your archive. You just stop delivering from it. Here&apos;s the plan I&apos;d follow:</p>
          <Steps
            items={[
              { title: "Keep Drive or Dropbox exactly as it is", body: "It stays your RAW and master archive. Nothing moves." },
              { title: "Run the guided setup", body: "Add your logo and color, start from a service template and connect Stripe. Your business website goes live at your ShootPortal address." },
              { title: "Deliver one real job", body: "Create a project, upload the finals, and choose whether downloads wait for payment." },
              { title: "Open it as your client would", body: "On your phone, the way your client will: approve, look at the payment step, download the MLS size and the ZIP." },
              { title: "Publish the best frames", body: "Accept the portfolio suggestion and add your towns, so the work lands on your site." },
              { title: "Send new jobs through it from now on", body: "Old Drive links keep working for old jobs. No client has to learn anything; they click a link, as before." },
            ]}
          />
          <h3>Is it worth paying for when Drive is $9.99?</h3>
          <p>
            Comparing a storage plan with delivery software isn&apos;t apples to apples, because you keep the storage
            plan either way. The fair comparison is against the stack around the folder: an{" "}
            <BlogLink slug="best-photography-invoicing-software">invoicing app for photographers</BlogLink>, a website
            builder, a scheduling tool, a Replay add-on, and your hours spent resending links and chasing payments.{" "}
            {ctx.studioMonthly ? (
              <>ShootPortal covers all of that for {ctx.studioMonthly}/month, with no per-listing fees and 0% of client payments.</>
            ) : (
              <>ShootPortal covers all of that on one plan, with no per-listing fees and 0% of client payments.</>
            )}
          </p>
          <InlineCta
            trialDays={ctx.trialDays}
            title="Keep Drive for backups. Give clients something better than a folder."
            body="Send your next job through a ShootPortal project: your logo, full-size and MLS downloads, time-stamped video feedback, and downloads that open once the client pays the balance."
          />
        </>
      ),
    },
    {
      id: "recommendations",
      title: "Recommendations by business type",
      tocLabel: "Recommendations",
      body: (ctx) => (
        <>
          <p>
            The pattern that works: storage stays cheap and generic, and the client handoff moves to a platform built for
            it. For real estate, drone and video businesses, that&apos;s ShootPortal.
          </p>
          <BestFitPanel
            heading="When it's time to move delivery out of Drive or Dropbox"
            fits={[
              { who: "You deliver every week", why: "Clients find every past job behind one link instead of digging through their inbox." },
              { who: "You've delivered before getting paid", why: "Clients see the work while downloads wait for the final payment. No folder permissions to flip back." },
              { who: "Your clients need two sizes", why: "Full-size and MLS sizes come from one upload." },
              { who: "Your website is out of date", why: "Delivered work you choose to publish appears in your portfolio and on town pages." },
            ]}
          />
          <PickGrid
            items={[
              { who: "Real estate, weekly volume", pick: "ShootPortal + cloud archive", why: "MLS sizes, payment before download, and a property website you can sell." },
              { who: "Drone, video or mixed media", pick: "ShootPortal + cloud archive", why: "Video review, tours, 3D embeds and payment on one project." },
              { who: "Just starting out", pick: "ShootPortal from the first job", why: "A website, town pages, a request form and branded delivery on one plan." },
              { who: "Portrait, wedding or events", pick: "A gallery platform + cloud backup", why: "Galleries are built around print sales." },
            ]}
          />
          <AllInOnePlatform />
          <p>
            See how projects, delivery and payment fit together on{" "}
            <SiteLink href="/how-it-works">how ShootPortal works</SiteLink>, or the{" "}
            <SiteLink href="/photo-video-delivery-software">photo and video delivery</SiteLink> page.
          </p>
          <BlogReview excerpt="delivery" />
          <TrialCard
            trialDays={ctx.trialDays}
            title="Keep your Drive. Upgrade the handoff."
            body={
              <>
                Leave your archive where it is and send your next delivery through ShootPortal: your logo, full-size and
                MLS downloads, video feedback, approvals and payment in one place, and the best frames on your own website
                afterward.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best Google Drive alternative for photographers?",
      answerText:
        "Dedicated delivery software, used alongside Drive as your archive. For real estate photographers, drone pilots and videographers, ShootPortal: branded delivery with full-size and MLS downloads, time-stamped video review, downloads that can wait for payment and no client accounts, plus your website and town pages fed by delivered work. Portrait and wedding photographers who sell prints often use Pixieset, Pic-Time or ShootProof.",
      answer: (
        <p>
          Dedicated delivery software, used alongside Drive as your archive. For real estate photographers, drone pilots
          and videographers, ShootPortal: branded delivery with full-size and MLS downloads, time-stamped video review,
          downloads that can wait for payment and no client accounts, plus your website and town pages fed by delivered
          work. Portrait and wedding photographers who sell prints often use Pixieset, Pic-Time or ShootProof.
        </p>
      ),
    },
    {
      question: "Is Dropbox good for photographers?",
      answerText:
        "Yes for storage, desktop sync and sending large files to an editor, but not on its own as a client delivery tool. Dropbox Plus lists 2 TB for $9.99 a month billed yearly and Transfer on Plus sends up to 50 GB, but link expiry and branded sharing aren't on Plus, and nothing ties a download to a payment or records a client's approval.",
      answer: (
        <p>
          Yes for storage, desktop sync and sending large files to an editor, but not on its own as a client delivery
          tool. Dropbox Plus lists 2 TB for $9.99 a month billed yearly and Transfer on Plus sends up to 50 GB, but link expiry and
          branded sharing aren&apos;t on Plus, and nothing ties a download to a payment or records a client&apos;s
          approval.
        </p>
      ),
    },
    {
      question: "Is Google Drive or Dropbox better for photographers?",
      answerText:
        "For storage they're comparable: both list 2 TB for $9.99 a month on personal plans. Dropbox's higher plans add password links, link expiry and branding; Drive lets personal accounts block downloads but limits access expiry to work or school accounts. Neither ties delivery to payment or collects approvals.",
      answer: (
        <p>
          For storage they&apos;re comparable: both list 2 TB for $9.99 a month on personal plans. Dropbox&apos;s higher
          plans add password links, link expiry and branding; Drive lets personal accounts block downloads but limits
          access expiry to work or school accounts. Neither ties delivery to payment or collects approvals.
        </p>
      ),
    },
    {
      question: "Can I make Google Drive links expire?",
      answerText:
        "Only on eligible work or school accounts. Google's help center says access expiration dates aren't available on personal accounts. Personal accounts can still stop viewers from downloading, printing or copying.",
      answer: (
        <p>
          Only on eligible work or school accounts. Google&apos;s help center says access expiration dates aren&apos;t
          available on personal accounts. Personal accounts can still stop viewers from downloading, printing or copying.
        </p>
      ),
    },
    {
      question: "Does Dropbox Plus include password-protected or expiring links?",
      answerText:
        "Dropbox's help center says link expiration isn't available on Basic or Plus, and branded sharing isn't available on Plus. Password protection is listed on Standard and Advanced. Some help pages use older plan names, so verify on your account.",
      answer: (
        <p>
          Dropbox&apos;s help center says link expiration isn&apos;t available on Basic or Plus, and branded sharing
          isn&apos;t available on Plus. Password protection is listed on Standard and Advanced. Some help pages use older
          plan names, so verify on your account.
        </p>
      ),
    },
    {
      question: "Should I stop using Google Drive if I switch to delivery software?",
      answerText:
        "Usually not. Cloud storage is cheap and reliable for archiving originals and masters. Keep Drive or Dropbox as the archive and use delivery software for the client-facing handoff. Old Drive links keep working for old jobs.",
      answer: (
        <p>
          Usually not. Cloud storage is cheap and reliable for archiving originals and masters. Keep Drive or Dropbox as
          the archive and use delivery software for the client-facing handoff. Old Drive links keep working for old
          jobs.
        </p>
      ),
    },
    {
      question: "Do clients need an account to get their photos from ShootPortal?",
      answerText:
        "No. Clients never create an account or a password. The link in each project email opens their project in your branded portal, already signed in, where they approve, pay, download and comment on videos. Payment links work without a login too.",
      answer: (
        <p>
          No. Clients never create an account or a password. The link in each project email opens their project in your
          branded portal, already signed in, where they approve, pay, download and comment on videos. Payment links work
          without a login too.
        </p>
      ),
    },
    {
      question: "Do I need Dropbox Replay to get video feedback from clients?",
      answerText:
        "Not if you deliver through ShootPortal. Clients pin comments to a timestamp and, optionally, a spot on the frame, you reply and resolve them, and new cuts become numbered versions, on the same project as the invoice and downloads. It's included in the plan rather than a per-user add-on.",
      answer: (
        <p>
          Not if you deliver through ShootPortal. Clients pin comments to a timestamp and, optionally, a spot on the frame,
          you reply and resolve them, and new cuts become numbered versions, on the same project as the invoice and downloads.
          It&apos;s included in the plan rather than a per-user add-on.
        </p>
      ),
    },
  ],
  related: ["best-photo-video-delivery-platforms", "how-to-deliver-real-estate-photos", "best-real-estate-photography-delivery-software"],
  cta: {
    title: "Still sending Google Drive links?",
    body: "Keep your cloud storage for backups. Give clients one branded link to approve, pay and download, with no account, and let your best delivered work land on your own website.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how delivery works",
  },
};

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
import { DeliveryPathDiagram } from "@/components/blog/diagrams";
import { BestFitPanel, ProductCallout } from "@/components/blog/conversion-parts";
import { TwoSidedScreens } from "@/components/blog/app-screen";

export const article: BlogArticle = {
  slug: "dropbox-vs-picdrop-vs-pic-time",
  title: "Dropbox vs Picdrop vs Pic-Time: Which Is Best for Delivering Photos to Clients?",
  seoTitle: "Dropbox vs Picdrop vs Pic-Time for Photo Delivery (2027)",
  description:
    "Pic-Time adds proofing and print sales with a free plan; Picdrop adds proofing and live galleries; Dropbox only stores files. Compare downloads and prices.",
  excerpt:
    "Dropbox stores files, Picdrop is a proofing and delivery gallery, and Pic-Time is a gallery with a print and download store. We compare galleries, favorites, downloads, payments, branding and official prices, and add ShootPortal as a fourth option for real estate and commercial delivery.",
  category: "media-delivery",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  disclosure: true,
  primaryKeyword: "dropbox vs picdrop",
  secondaryKeywords: [
    "dropbox vs picdrop for photo delivery",
    "online photo gallery vs dropbox",
    "picdrop vs pic-time",
    "pic-time vs dropbox",
    "picdrop alternative",
    "pic-time alternative",
    "client gallery for photographers",
    "best way to deliver photos to clients",
  ],
  readingMinutes: 13,
  cover: {
    variant: "versus",
    tint: "rose",
    label: "3 Tools Compared",
    alt: "Illustration comparing a file folder with two client photo gallery layouts",
  },
  quickAnswer: {
    heading: "Quick answer",
    points: [
      <>
        <strong>Dropbox</strong> is storage. It shares folders, but has no favorites, proofing, store or payment step.
      </>,
      <>
        <strong>Picdrop</strong> is the proofing pick: color markers, likes, voting, drawing on images and live updates,
        with plans priced in euros.
      </>,
      <>
        <strong>Pic-Time</strong> is the sales pick for portrait and wedding work: a free plan, a print store with 30+
        labs, and paid downloads.
      </>,
      <>
        <strong>ShootPortal (our product)</strong> fits real estate and commercial delivery: MLS and full-size downloads,
        approvals, and downloads that unlock once the balance is paid. No print sales.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Dropbox vs Picdrop</strong> is really storage vs a client gallery: Dropbox shares a folder of files,
        while Picdrop and Pic-Time show your photos in a branded gallery where clients pick favorites and download. For
        portrait, wedding and event work, Picdrop is better for proofing selections and Pic-Time is better for selling
        prints and downloads.
      </p>
      <p>
        Dropbox still earns its place as the archive behind both. And if your clients are real estate agents or
        commercial brands, a gallery built around print sales is not quite the right tool either, so we include
        ShootPortal, our product, as a fourth option for that work and say plainly what it doesn&apos;t do.
      </p>
      <p>
        Prices and features below come from each official site, checked December 16, 2026. If you are weighing Dropbox
        against Google&apos;s photo library instead, see our{" "}
        <BlogLink slug="dropbox-vs-google-photos-for-photographers">Dropbox vs Google Photos</BlogLink> comparison.
      </p>
    </>
  ),
  sections: [
    {
      id: "difference",
      title: "Dropbox vs Picdrop vs Pic-Time: what is the difference?",
      tocLabel: "The difference",
      body: () => (
        <>
          <p>
            The three tools start from different jobs, and that explains nearly every difference below.
          </p>
          <ul>
            <li>
              <strong>Dropbox</strong> stores and syncs files. Sharing a folder is a side feature: the client sees
              Dropbox&apos;s file browser and a download button.
            </li>
            <li>
              <strong>Picdrop</strong> is a gallery built for selection and feedback. Clients mark, like and vote on
              images, and changes show up live while you both look at the gallery.
            </li>
            <li>
              <strong>Pic-Time</strong> is a gallery built for presentation and sales. Its plans bundle a print store,
              slideshows, sales automations and paid downloads.
            </li>
          </ul>
          <ComparisonTable
            caption="Dropbox vs Picdrop vs Pic-Time vs ShootPortal at a glance"
            columns={["", "Dropbox", "Picdrop", "Pic-Time", "ShootPortal"]}
            highlightColumn={4}
            rows={[
              ["Built for", "File storage", "Proofing and delivery", "Galleries and print sales", "Real estate and commercial delivery"],
              ["Free plan", "2 GB", "3 galleries, 1 GB", "10 GB, then 3 GB after 3 months", "Free trial, no free plan"],
              ["Favorites / proofing", <No key="d1" />, <Yes key="p1">Color markers, likes, voting</Yes>, <Yes key="t1">Selections and album proofing (Professional+)</Yes>, <Yes key="s1">Hearts, approve or flag each deliverable</Yes>],
              ["Password on galleries", "Essentials, Standard and up", <Yes key="p2" />, "Private galleries, access by user type", "No passwords; per-client sign-in link"],
              ["Print store", <No key="d2" />, <No key="p3">Not listed</No>, <Yes key="t2">30+ labs</Yes>, <No key="s2" />],
              ["Paid downloads", <No key="d3" />, <No key="p4">Not listed</No>, <Yes key="t3">Per image, package or full gallery</Yes>, <Yes key="s3">Unlock once the balance is paid</Yes>],
              ["Video review", "Replay add-on", "Video playback; conversion hours by plan", "Video storage by plan", <Yes key="s4">Time-stamped comments, versions</Yes>],
            ]}
            note="Sources linked in each section. Picdrop's pages don't list a print store or paid downloads; we mark features only where the vendor documents them. Checked December 16, 2026."
          />
        </>
      ),
    },
    {
      id: "gallery-vs-dropbox",
      title: "Online photo gallery vs Dropbox: why not just send a folder?",
      tocLabel: "Gallery vs Dropbox",
      body: () => (
        <>
          <p>
            A Dropbox folder works. The client gets the files, and you already pay for the storage. What a folder
            can&apos;t do is everything between &quot;here are your photos&quot; and &quot;thanks, paid&quot;:
          </p>
          <ul>
            <li>
              <strong>Presentation.</strong> A folder lists file names. A gallery shows the work large, in order, with
              your logo, which is the version of you the client forwards to friends or colleagues.
            </li>
            <li>
              <strong>Selection.</strong> Portrait and wedding clients need to choose favorites for retouching or an
              album. In a folder, that means a list of file numbers in an email.
            </li>
            <li>
              <strong>Control.</strong> On Dropbox, link passwords, expiration and blocking downloads are listed for
              Essentials, Standard, Advanced and higher plans, not Plus (
              <Ext href="https://help.dropbox.com/share/set-link-permissions">Dropbox link settings</Ext>).
            </li>
            <li>
              <strong>Payment.</strong> A folder has no idea whether the client paid. Galleries and portals can sell
              downloads or hold them until the invoice clears.
            </li>
          </ul>
          <p>
            Dropbox&apos;s strengths are storage and sync: any file type, kept exactly as uploaded, synced between
            computers. Most photographers who move delivery to a gallery keep Dropbox as the archive. For a deeper look
            at storage tools themselves, see{" "}
            <BlogLink slug="google-drive-vs-dropbox-photo-delivery">Google Drive vs Dropbox for photographers</BlogLink>.
          </p>
          <Figure caption="Conceptual diagram: a delivery path where the client previews the work, pays, and then downloads.">
            <DeliveryPathDiagram />
          </Figure>
        </>
      ),
    },
    {
      id: "pricing",
      title: "How much do Dropbox, Picdrop and Pic-Time cost?",
      tocLabel: "Prices",
      body: (ctx) => (
        <>
          <p>
            Each tool prices a different thing: Dropbox sells storage, Picdrop sells storage plus team and video
            features, and Pic-Time sells storage plus design and store features.
          </p>
          <ComparisonTable
            caption="Entry prices from official pages, December 16, 2026"
            columns={["Tool", "Free", "Entry paid plan", "Higher plans", "Trial"]}
            rows={[
              ["Dropbox", "Basic, 2 GB", "Plus, 2 TB, one person: $9.99/mo list (promotion shown at $7.99)", "Standard from 3 TB, $15/user/mo list; Advanced from 15 TB", "Not stated"],
              ["Picdrop", "3 galleries, 1 GB", "Pro, 500 GB, unlimited galleries: from €14.99/mo net", "Advanced 1 TB from €39.99; Business 3 TB from €99.99", "14 days of Advanced, no card"],
              ["Pic-Time", "10 GB photos (3 GB after 3 months), 1 GB video", "Beginner, 20 GB: $8/mo, or $7/mo billed annually", "Professional 100 GB $25/mo; Advanced unlimited photos $50/mo", "30 days of Advanced, no card"],
              ["ShootPortal (our product)", "None", ctx.studioMonthly ? `${ctx.studioMonthly}/mo, one plan with every feature` : "One plan with every feature", "None", ctx.trialDays > 0 ? `${ctx.trialDays} days, no card` : "Free trial, no card"],
            ]}
            note="Dropbox showed promotional prices; list prices are the struck-through figures. Picdrop lists net prices in euros and says annual billing saves 16%. Pic-Time Professional and Advanced are $21 and $42 a month billed annually."
          />
          <p>
            Sources: <Ext href="https://www.dropbox.com/plans">Dropbox plans</Ext>,{" "}
            <Ext href="https://www.picdrop.com/web/pricing">Picdrop pricing</Ext> and{" "}
            <Ext href="https://www.pic-time.com/pricing">Pic-Time pricing</Ext>. Picdrop changed its plans for new
            customers on May 12, 2026, retiring Lite and making Pro the entry paid plan (
            <Ext href="https://www.picdrop.com/web/articles/an-update-to-picdrop-plans-and-pricing">Picdrop announcement</Ext>
            ), and its pricing page doesn&apos;t clearly label which figure is monthly and which annual, so confirm in
            the account before you budget.
          </p>
        </>
      ),
    },
    {
      id: "proofing",
      title: "Which is best for client galleries, favorites and proofing?",
      tocLabel: "Galleries and proofing",
      body: () => (
        <>
          <h3>Picdrop: proofing first</h3>
          <p>
            Picdrop&apos;s features page lists color markers and likes for client proofing, likes and voting for teams,
            and &quot;Scribbles&quot; to draw feedback directly on an image. New uploads, color marks and comments appear
            live on the client&apos;s screen, which suits a commercial shoot where an art director is watching remotely (
            <Ext href="https://www.picdrop.com/web/features">Picdrop features</Ext>). Its pricing page lists a
            collaboration mode for proofing and a presentation mode for delivery from Pro, plus Live Push for direct
            camera uploads and exports of selections to Lightroom and Capture One.
          </p>
          <h3>Pic-Time: presentation and selection</h3>
          <p>
            Pic-Time galleries use a storytelling grid, with photos and clips side by side. Client selections, album
            proofing and guest pre-registration are listed on Professional and Advanced; the free and Beginner plans
            don&apos;t list them. Higher plans add slideshows, a music library on Advanced and smart search for clients.
          </p>
          <h3>Dropbox: no proofing</h3>
          <p>
            A Dropbox link shows files. There are no favorites or selections, so clients send you file names by email.
          </p>
          <h3>ShootPortal: approve or flag each deliverable</h3>
          <p>
            Real estate and commercial clients rarely pick favorites from 200 frames; they check the set and ask for
            fixes. In ShootPortal, clients can heart favorite photos, and they approve or reject each photo or
            deliverable with written feedback. Video gets time-stamped comments that can mark a point on the frame. There is no drawing
            on photos.
          </p>
        </>
      ),
    },
    {
      id: "downloads",
      title: "How do client downloads work in Dropbox, Picdrop and Pic-Time?",
      tocLabel: "Downloads",
      body: () => (
        <>
          <ul>
            <li>
              <strong>Dropbox:</strong> clients download single files or the whole folder. Blocking downloads needs
              Essentials, Standard or higher.
            </li>
            <li>
              <strong>Picdrop:</strong> single files and ZIPs on every plan, with the option to let clients download
              only single images or their selections, and password-protected galleries.
            </li>
            <li>
              <strong>Pic-Time:</strong> download permissions by user type (clients, guests and vendors), hidden photos,
              and private or public galleries on every plan.
            </li>
            <li>
              <strong>ShootPortal:</strong> full-size, MLS-size (2048px) or a ZIP of the set (files over 400 MB download individually), from a branded portal
              the client opens without an account. Share links for a photo or folder can carry an expiry date.
            </li>
          </ul>
          <p>
            The <BlogLink slug="mls-photo-size-requirements">MLS-size option</BlogLink> matters for listing work. Agents upload to an MLS with its own size rules, and a ready
            2048px set saves them resizing, while the full-size files go to print and the brokerage.
          </p>
        </>
      ),
    },
    {
      id: "payments",
      title: "Can clients pay to download in Picdrop, Pic-Time or Dropbox?",
      tocLabel: "Payments",
      body: () => (
        <>
          <p>
            This is where the tools split most.
          </p>
          <h3>Pic-Time sells prints and downloads</h3>
          <p>
            Every Pic-Time plan, including Free, lists a print store with more than 30 labs, online payments and
            automatic fulfillment. Its help center describes selling high-resolution downloads per image, in packages or
            through volume pricing with a full-gallery price cap (
            <Ext href="https://help.pic-time.com/en/articles/7904535-how-do-i-sell-high-resolution-downloads-through-my-gallery-and-shop">
              Pic-Time help
            </Ext>
            ). On Professional and Advanced, Pic-Time takes no commission on payments you collect yourself; its pricing
            page doesn&apos;t list commission rates for the lower plans, so ask before you rely on store income.
          </p>
          <h3>Picdrop and Dropbox don&apos;t sell</h3>
          <p>
            Picdrop&apos;s pricing and features pages don&apos;t list a print store, paid downloads or client payments.
            Dropbox has none either. With both, you invoice separately and trust the client to pay after downloading.
          </p>
          <h3>Pay-to-download for service work</h3>
          <p>
            Real estate and commercial work is usually priced per shoot, not per print. What helps there is{" "}
            <SiteLink href="/glossary#pay-to-download">pay-to-download delivery</SiteLink>: the client sees everything
            right away, and downloads unlock when the invoice is paid. Our guide to{" "}
            <BlogLink slug="get-paid-before-delivering-real-estate-photos">getting paid before you deliver</BlogLink>{" "}
            walks through the setup and how to explain it to agents.
          </p>
        </>
      ),
    },
    {
      id: "branding",
      title: "Which looks most professional to clients?",
      tocLabel: "Branding",
      body: () => (
        <>
          <ul>
            <li>
              <strong>Dropbox</strong> lists branded sharing on Standard and Advanced. On Plus, clients see Dropbox.
            </li>
            <li>
              <strong>Picdrop</strong> lists your own branding from Pro. Its pages don&apos;t mention custom domains.
            </li>
            <li>
              <strong>Pic-Time</strong> lists logo and <BlogLink slug="how-to-watermark-photos-for-clients">watermarks</BlogLink> from Beginner, and a custom domain from Professional.
            </li>
            <li>
              <strong>ShootPortal</strong> puts your logo and colors on the portal, invoices and emails, with your own
              domain and, optionally, email sent from your own domain.
            </li>
          </ul>
          <p>
            I started ShootPortal partly because delivering listing photos from a <BlogLink slug="google-drive-alternative-for-photographers">shared Google Drive folder</BlogLink> looked
            unprofessional next to the quality of the photos. A branded gallery or portal fixes that, whichever you pick.
          </p>
        </>
      ),
    },
    {
      id: "video",
      title: "What about video?",
      body: () => (
        <>
          <p>
            Picdrop plays video in galleries and includes conversion time by plan: 1 hour on Pro, 2 on Advanced and 4 on
            Business, per its pricing page. Pic-Time includes video storage on every plan (1 GB free, 5 GB Beginner, 30
            GB Professional, 60 GB Advanced) and sells extra video storage. Dropbox stores any video file and sells
            Replay as an add-on for time-stamped review (
            <Ext href="https://www.dropbox.com/replay">Dropbox Replay</Ext>).
          </p>
          <p>
            If clients need to comment on a cut before you deliver it, a gallery isn&apos;t enough. Our guide on{" "}
            <BlogLink slug="how-to-share-videos-with-clients">how to share videos with clients</BlogLink> covers review
            links, versions and approvals.
          </p>
        </>
      ),
    },
    {
      id: "shootportal",
      title: "A fourth option for real estate and commercial delivery",
      tocLabel: "ShootPortal",
      body: () => (
        <>
          <p>
            ShootPortal is our product, so weigh this section accordingly. It isn&apos;t a gallery platform. It runs the
            whole job for real estate, drone and video businesses, from the booking request and estimate to scheduling,
            delivery and payment, and delivery is one part of that.
          </p>
          <ProductCallout title="Send your next listing gallery with downloads that unlock once the balance is paid">
            <p>
              Upload the finals to the project, and the client opens a <BlogLink slug="how-to-create-photography-client-portal">branded portal</BlogLink> with no account. They approve or
              flag each deliverable, comment on video at the exact second, pay by card or wallet through your Stripe
              account (ShootPortal takes 0%; Stripe&apos;s fees apply), and download full-size, MLS-size or a ZIP.
            </p>
          </ProductCallout>
          <Figure caption="Real ShootPortal screens (demo data): the project's media tab (left) and the client's portal with media ready and a Pay Now button (right).">
            <TwoSidedScreens business="project-media" client="phone-portal-pay" />
          </Figure>
          <BestFitPanel
            heading="Where ShootPortal fits, and where it doesn't"
            fits={[
              { who: "Real estate photographers", why: "MLS and full-size downloads, approvals and payment for every listing." },
              { who: "Drone and video businesses", why: "Video review with time-stamped comments and versions, on the same project as the invoice." },
              { who: "Commercial shooters with repeat clients", why: "Branded portal, no client accounts, and downloads tied to payment." },
            ]}
            notFor={[
              "Portrait, wedding and event photographers who sell prints: there is no print store. Pic-Time is the better choice.",
              "Live proofing sessions with an art director drawing on images: Picdrop does this, ShootPortal doesn't.",
            ]}
          />
          <p>
            For the wider field, including Pixieset, ShootProof and Aryeo, see our roundup of the{" "}
            <BlogLink slug="best-photo-video-delivery-platforms">best photo and video delivery platforms</BlogLink>, or
            read how <SiteLink href="/photo-video-delivery-software">photo and video delivery software</SiteLink> works
            in ShootPortal.
          </p>
        </>
      ),
    },
    {
      id: "switching",
      title: "How do you move client delivery off Dropbox?",
      tocLabel: "Switching from Dropbox",
      body: () => (
        <>
          <p>
            Switching delivery tools doesn&apos;t mean moving your archive. Most photographers change only the last step,
            the link the client receives, and leave everything else where it is.
          </p>
          <Steps
            items={[
              {
                title: "Leave Dropbox as it is",
                body: "RAW files, masters and catalogs stay in your folders. Old client links keep working for old jobs.",
              },
              {
                title: "Set up branding once",
                body: "Add your logo, colors and, where the plan allows, your own domain, so every gallery looks like your business from day one.",
              },
              {
                title: "Decide what clients may download",
                body: "Full gallery, selections only, a web size and a full size, or nothing until payment. Write it down so every job is set up the same way.",
              },
              {
                title: "Deliver one real job",
                body: "Upload the finals from that job, send the link, and open it on your phone the way your client will.",
              },
              {
                title: "Tell repeat clients what changed",
                body: "One line is enough: \"Your photos now arrive in a gallery where you can pick favorites and download everything at once.\"",
              },
            ]}
          />
          <p>
            Pick the tool by the step that costs you the most time today. If it is collecting selections, Picdrop. If it
            is selling prints and extra images, Pic-Time. If it is chasing payment after the files are already out, a
            portal that holds downloads until the invoice is paid.
          </p>
        </>
      ),
    },
    {
      id: "which-to-choose",
      title: "Dropbox vs Picdrop vs Pic-Time: which should you choose?",
      tocLabel: "Which to choose",
      body: () => (
        <>
          <PickGrid
            items={[
              {
                who: "Commercial and fashion shoots with remote clients",
                pick: "Picdrop",
                why: "Live galleries, color markers, voting and drawing on images make selection fast.",
              },
              {
                who: "Portrait, family and wedding photographers",
                pick: "Pic-Time",
                why: "Storytelling galleries, a print store with 30+ labs and paid downloads, with a free plan to start.",
              },
              {
                who: "Archiving RAW files and masters",
                pick: "Dropbox",
                why: "Stores any file as-is and syncs it. Use it behind whichever delivery tool you choose.",
              },
              {
                who: "Real estate, drone and commercial video",
                pick: "ShootPortal",
                why: "MLS and full-size downloads, approvals, video review and downloads that unlock when paid.",
              },
            ]}
          />
          <Callout tone="tip" title="Test with one real job">
            <p>
              All three gallery-style tools offer a free plan or a free trial. Deliver one real job through your top
              pick and open it on your phone the way your client will, before you move everything.
            </p>
          </Callout>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is Picdrop better than Dropbox for photo delivery?",
      answerText:
        "For client-facing delivery, yes. Picdrop shows photos in a gallery with proofing tools such as color markers, likes and voting, password protection and selection-only downloads. Dropbox is better as storage: it keeps any file type as uploaded and syncs between computers.",
      answer: (
        <p>
          For client-facing delivery, yes. Picdrop shows photos in a gallery with proofing tools such as color markers,
          likes and voting, password protection and selection-only downloads. Dropbox is better as storage: it keeps any
          file type as uploaded and syncs between computers.
        </p>
      ),
    },
    {
      question: "What is the difference between Picdrop and Pic-Time?",
      answerText:
        "Picdrop focuses on proofing and collaboration: live galleries, color markers, voting and drawing on images. Pic-Time focuses on presentation and sales: storytelling galleries, a print store with more than 30 labs and paid high-resolution downloads. Pic-Time has a free plan; Picdrop's free plan allows 3 galleries.",
      answer: (
        <p>
          Picdrop focuses on proofing and collaboration: live galleries, color markers, voting and drawing on images.
          Pic-Time focuses on presentation and sales: storytelling galleries, a print store with more than 30 labs and
          paid high-resolution downloads. Pic-Time has a free plan; Picdrop&apos;s free plan allows 3 galleries.
        </p>
      ),
    },
    {
      question: "Does Pic-Time have a free plan?",
      answerText:
        "Yes. Pic-Time's free plan includes unlimited galleries, 10 GB of photo storage that drops to 3 GB after 3 months, 1 GB of video and the print store. Paid plans start with Beginner at $8 a month, or $7 billed annually.",
      answer: (
        <p>
          Yes. Pic-Time&apos;s free plan includes unlimited galleries, 10 GB of photo storage that drops to 3 GB after 3
          months, 1 GB of video and the print store. Paid plans start with Beginner at $8 a month, or $7 billed
          annually.
        </p>
      ),
    },
    {
      question: "Is Picdrop free?",
      answerText:
        "Picdrop has a free plan with 3 galleries and 1 GB of storage. Paid plans start with Pro, listed from 14.99 euros a month net when we checked, with 500 GB and unlimited galleries, and a 14-day free trial of the Advanced plan needs no card.",
      answer: (
        <p>
          Picdrop has a free plan with 3 galleries and 1 GB of storage. Paid plans start with Pro, listed from 14.99 euros
          a month net when we checked, with 500 GB and unlimited galleries, and a 14-day free trial of the Advanced plan
          needs no card.
        </p>
      ),
    },
    {
      question: "Can I sell prints with ShootPortal?",
      answerText:
        "No. ShootPortal has no print store. It is built for delivering listing and commercial media: clients approve, pay and download full-size, MLS-size or ZIP files, and downloads can unlock once the balance is paid. Pic-Time is the better choice for print sales.",
      answer: (
        <p>
          No. ShootPortal has no print store. It is built for delivering listing and commercial media: clients approve,
          pay and download full-size, MLS-size or ZIP files, and downloads can unlock once the balance is paid. Pic-Time
          is the better choice for print sales.
        </p>
      ),
    },
    {
      question: "Should I keep Dropbox if I switch to a gallery platform?",
      answerText:
        "Usually yes. Keep Dropbox, or a local drive with a cloud copy, as the archive for RAW files, edited masters and catalogs, and use the gallery or portal only for the client-facing handoff.",
      answer: (
        <p>
          Usually yes. Keep Dropbox, or a local drive with a cloud copy, as the archive for RAW files, edited masters and
          catalogs, and use the gallery or portal only for the client-facing handoff.
        </p>
      ),
    },
  ],
  related: ["best-photo-video-delivery-platforms", "dropbox-vs-google-photos-for-photographers", "google-drive-vs-dropbox-photo-delivery"],
  cta: {
    title: "Deliver your next listing with downloads that unlock when it's paid",
    body: "One branded link where clients approve, pay and download MLS-size or full-size files, with no account to create.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how delivery works",
  },
};

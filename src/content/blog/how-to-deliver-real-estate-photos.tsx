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
  Steps,
  Yes,
  SiteLink,
} from "@/components/blog/article-parts";
import { DeliveryPathDiagram } from "@/components/blog/diagrams";
import { ChecklistCard, DocumentCard } from "@/components/blog/business-diagrams";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { AllInOnePlatform, AppScreen, PhoneScreen, TwoSidedScreens } from "@/components/blog/app-screen";

export const article: BlogArticle = {
  slug: "how-to-deliver-real-estate-photos",
  title: "How to Deliver Real Estate Photos to Clients: A Step-by-Step Guide",
  seoTitle: "How to Deliver Real Estate Photos to Clients (Step by Step)",
  description:
    "How to deliver real estate photos to clients step by step: folders, file names, MLS sizes, video and tours, getting paid first, plus an email to copy.",
  excerpt:
    "A repeatable process for handing listing photos, video and tours to agents: how to organize and name files, which sizes to include, how to get paid before the download, and what to do with the photos after delivery.",
  category: "media-delivery",
  authorId: "jackson-bridges",
  publishedAt: "2026-10-15",
  updatedAt: "2026-12-16",
  primaryKeyword: "how to deliver real estate photos to clients",
  secondaryKeywords: [
    "deliver real estate photos to realtors",
    "real estate photo delivery",
    "MLS photo size",
    "real estate photo file naming",
    "send listing photos to agent",
    "real estate photo delivery email template",
    "property website for listings",
    "real estate photography portfolio",
  ],
  readingMinutes: 14,
  cover: {
    variant: "delivery",
    tint: "teal",
    label: "How-To Guide",
    alt: "Illustration of listing photos moving from a camera to an agent's delivery page",
  },
  quickAnswer: {
    heading: "The short answer",
    points: [
      <>
        <strong>Send one link per property</strong>, not email attachments. Photos, video, tour and floor plan for a
        listing belong behind a single link the agent can find again.
      </>,
      <>
        <strong>Include two sizes of every photo:</strong> an MLS-ready size and the full-size original, named so the
        agent can tell them apart.
      </>,
      <>
        <strong>Name files by address, order and room</strong>, such as 123-Main-St_01_front-exterior.jpg, so the MLS
        order survives the download.
      </>,
      <>
        <strong>Let agents preview, then download after payment</strong>, and say so in writing before the shoot.
      </>,
      <>
        <strong>Don&apos;t stop at the download.</strong> Offer a property website and social posts, and put your best
        frames on your own website. ShootPortal (our product) does all of this from one project per property.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>How to deliver real estate photos to clients</strong> comes down to one rule: the agent should get
        everything for a listing from one link, on their phone, in the right sizes, without asking you a single
        question. The shoot is the part agents watch you do. The delivery is the part they remember, usually while
        standing in another listing trying to get the MLS live before noon.
      </p>
      <p>
        I&apos;m Jackson, a real estate and drone photographer on the Gulf Coast. I delivered my first listings as a
        zipped Google Drive folder of DSC files and an invoice in a separate email. This guide is the process I wish I
        had started with: methods, folders, naming, sizes, video and tours, access, revisions, payment, turnaround, an
        email template, and what to do with the photos after the agent has them.
      </p>
      <p>
        It&apos;s a process guide, not a software roundup. If you&apos;re comparing tools, see the{" "}
        <BlogLink slug="best-real-estate-photography-delivery-software">best real estate photography delivery software</BlogLink>.
        Throughout, I&apos;ll show how ShootPortal handles each step, since that&apos;s what I use.
      </p>
    </>
  ),
  sections: [
    {
      id: "steps-overview",
      title: "How to deliver real estate photos in 8 steps",
      tocLabel: "The 8 steps",
      body: () => (
        <>
          <p>
            Work from a <SiteLink href="/resources/real-estate-photography-shot-list">real estate photography shot list</SiteLink> so no room gets missed before you deliver.
          </p>
          <p>Here is the whole process at a glance. Each step gets its own section below.</p>
          <Steps
            items={[
              { title: "Pick one delivery method for every listing", body: "A branded delivery page or client portal beats attachments, shared folders and expiring transfers." },
              { title: "Organize by property, then by type", body: "One home per address, with photos, video, aerials and floor plans separated." },
              { title: "Name files so agents can read them", body: "Address, two-digit order number, room label." },
              { title: "Include MLS and full-size versions", body: "Check your local MLS rules; deliver both sizes of every photo." },
              { title: "Put video, tours and floor plans on the same page", body: "One link per property, today and three months from now." },
              { title: "Set access and payment rules", body: "Who can view, who can download, and whether downloads wait for payment." },
              { title: "Send a clear delivery email", body: "What's ready, where it is, how to request a change, what's owed." },
              { title: "Use the photos again after delivery", body: "Offer a property website and social posts, and add your best frames to your portfolio." },
            ]}
          />
        </>
      ),
    },
    {
      id: "delivery-methods",
      title: "What is the best way to send listing photos to an agent?",
      tocLabel: "Delivery methods",
      body: () => (
        <>
          <p>
            For listing work specifically, compare <BlogLink slug="best-real-estate-photography-delivery-software">real estate photo delivery software</BlogLink> side by side.
          </p>
          <p>Almost every photographer moves through the same five methods. Here is where each one breaks.</p>
          <h3>1. Email attachments</h3>
          <p>
            Fine for one or two previews, not for a full set. Google says personal Gmail accounts can send attachments
            up to 25 MB and swaps larger files for a Drive link (
            <Ext href="https://support.google.com/mail/answer/6584">Gmail attachment limits</Ext>). A full-size listing
            set is far past that, and the photos end up buried in an inbox thread.
          </p>
          <h3>2. Shared Google Drive or Dropbox folders</h3>
          <p>
            Where most of us start: cheap, familiar, and agents know how to open a link. The problems come with volume.
            Every folder looks the same, nothing carries your brand, payment happens elsewhere, and you have to remember
            who has access to what. The trade-offs are broken down in{" "}
            <BlogLink slug="google-drive-vs-dropbox-photo-delivery">Google Drive vs Dropbox for photographers</BlogLink>.
          </p>
          <p>
            Ready to move off Drive? Here is a <BlogLink slug="google-drive-alternative-for-photographers">Google Drive alternative for photographers</BlogLink>.
          </p>
          <h3>3. File transfer services</h3>
          <p>
            <BlogLink slug="wetransfer-alternatives-for-photographers">WeTransfer and Dropbox Transfer</BlogLink> suit one-time handoffs, such as raw video to an editor. For agents the
            expiring link is the problem: Dropbox says transfers on Basic, Family and Plus expire after seven days (
            <Ext href="https://help.dropbox.com/share/dropbox-transfer">Dropbox Transfer</Ext>). Agents come back weeks
            later when a price drops or a listing relists.
          </p>
          <h3>4. Client gallery platforms</h3>
          <p>
            Pixieset, Pic-Time and ShootProof look polished but were built for wedding and portrait clients who browse
            and order prints. Property-based organization, video and tours next to photos, and MLS sizes are secondary.
            See the{" "}
            <BlogLink slug="best-photo-video-delivery-platforms">photo and video delivery platform guide</BlogLink>.
          </p>
          <h3>5. Branded delivery pages and client portals</h3>
          <p>
            Dedicated delivery software gives each listing its own page or project with every media type, both sizes and
            often payment. The agent gets one link per property, and you get a record of what was delivered and whether
            it is paid.
          </p>
          <ComparisonTable
            caption="Traditional file sharing versus dedicated delivery for real estate photos"
            columns={["", "Email / shared folders / transfers", "Dedicated delivery page or portal"]}
            highlightColumn={2}
            rows={[
              ["Setup cost", "Low; tools you already have", "Subscription or per-listing fee"],
              ["Your branding", <No key="a">Provider&apos;s interface</No>, <Yes key="b">Your logo and colors</Yes>],
              ["MLS and full-size", <No key="c">You export and upload both</No>, <Yes key="d">Often generated for you</Yes>],
              ["Video and tours with photos", <No key="e">Separate links</No>, <Yes key="f">Same page</Yes>],
              ["Link lifespan", "Transfers expire; folders depend on your storage", "Tied to the listing record"],
              ["Payment tied to download", <No key="g" />, <Yes key="h">On many platforms</Yes>],
              ["Revision requests", "Email or text threads", "Attached to the delivery"],
            ]}
            note="General comparison of categories. Features vary by product."
          />
        </>
      ),
    },
    {
      id: "organize-files",
      title: "How should you organize and name real estate photos?",
      tocLabel: "Folders and naming",
      body: () => (
        <>
          <p>
            Good organization is invisible to the agent, which is the point. Settle these conventions once, write them
            down, and use them on every job.
          </p>
          <h3>Folder structure: one property, one home</h3>
          <p>Organize by address first, because that&apos;s how agents think. A structure that works for most listings:</p>
          <ul>
            <li>
              <strong>123-Main-St-Springfield</strong> (top level, address first so it sorts well)
            </li>
            <li>
              <strong>01-Photos-MLS</strong>: resized for the listing upload
            </li>
            <li>
              <strong>02-Photos-Full-Size</strong>: for print, brochures and signs
            </li>
            <li>
              <strong>03-Video</strong>: the listing film plus vertical social cuts
            </li>
            <li>
              <strong>04-Aerials</strong>: drone stills kept separate so agents find them fast
            </li>
            <li>
              <strong>05-Floor-Plans-and-Tours</strong>: PDFs, plus tour links in a short text file
            </li>
          </ul>
          <h3>File names agents can read</h3>
          <p>
            Rename on export with a pattern like <em>123-Main-St_01_front-exterior.jpg</em>. The address keeps files
            identifiable once they mix with other listings. The two-digit number keeps your order when the agent uploads,
            so the hero exterior stays first. The room label helps an agent find &quot;the kitchen shot&quot; for a
            social post without opening every file.
          </p>
          <h3>What size should real estate photos be for the MLS?</h3>
          <p>
            Agents need two versions of each photo: a smaller one that <BlogLink slug="mls-photo-size-requirements">meets MLS limits</BlogLink> and uploads fast, and the
            full-size original for print.
          </p>
          <Callout tone="warning" title="MLS rules vary by MLS">
            <p>
              There is no national MLS photo spec. Maximum dimensions, file size, photo count and <BlogLink slug="mls-photo-rules">rules on branding or
              text in images</BlogLink> differ from one MLS to the next. Check the rules for every MLS your agents list in and build
              your export presets around them.
            </p>
          </Callout>
          <p>
            If your delivery tool makes the smaller size for you, that&apos;s one less export. In ShootPortal, agents
            download each photo as the full-size original or MLS size (2048 pixels on the long edge), singly or as a ZIP,
            from one upload. Confirm 2048px works for your local MLS before relying on it.
          </p>
        </>
      ),
    },
    {
      id: "photos-video-tours",
      title: "How do you deliver photos, video and tours together?",
      tocLabel: "Photos, video, tours",
      body: () => (
        <>
          <p>
            A premium listing might include MLS and full-size photos, a branded and an unbranded video, drone stills, a
            3D tour and a floor plan. If each arrives by a different link, the agent loses one and you get the &quot;can
            you resend the tour?&quot; text.
          </p>
          <ul>
            <li>
              <strong>Video:</strong> deliver the downloadable file, not only a streaming link. Agents upload video
              natively to social. A hosted embed is a nice extra, not the only copy.
            </li>
            <li>
              <strong>3D and <BlogLink slug="how-to-make-virtual-tour">360 tours</BlogLink>:</strong> these live on the tour provider (Matterport, Kuula, CloudPano). Put the
              embed on the same page as the photos. If the MLS needs an unbranded tour link, check what your provider
              offers, or see{" "}
              <BlogLink slug="matterport-vs-zillow-3d-home-vs-iguide">Matterport vs Zillow 3D Home vs iGUIDE</BlogLink>.
            </li>
            <li>
              <strong><BlogLink slug="how-to-make-floor-plans-real-estate">Floor plans</BlogLink> and documents:</strong> PDFs belong with the listing, clearly labeled.
            </li>
          </ul>
          <p>
            Rule of thumb: <strong>one link per property</strong>. If large video files are the pain point, see{" "}
            <BlogLink slug="how-to-send-large-video-files-to-clients">how to send large video files to clients</BlogLink>.
          </p>
          <Figure caption="Real ShootPortal screen: what the agent sees on a phone when a listing is finished. One link per property, with Download All.">
            <PhoneScreen view="phone-portal-finished" />
          </Figure>
        </>
      ),
    },
    {
      id: "download-access",
      title: "Who should be able to view and download the photos?",
      tocLabel: "Access",
      body: () => (
        <>
          <p>
            Listing photos get passed around: to an assistant, a transaction coordinator, the stager, the seller,
            sometimes the brokerage marketing team. Plan for it instead of fighting it.
          </p>
          <h3>Don&apos;t make anyone create an account</h3>
          <p>
            The agent who ordered and pays should be able to see every listing you&apos;ve shot for them, but they
            shouldn&apos;t need a username and password to do it. Everyone else just needs a link.
          </p>
          <h3>Use link settings on purpose</h3>
          <ul>
            <li>
              <strong>View-only links</strong> are easiest to forward; anyone with the link can see the media.
            </li>
            <li>
              <strong>Email invites with an expiry date</strong> suit giving a specific person access for a while.
            </li>
            <li>
              <strong>Download permissions</strong> matter when payment is outstanding. Viewing and downloading
              don&apos;t have to open at the same time.
            </li>
          </ul>
          <ProductCallout title="No accounts for the agent, a link for the assistant">
            <p>
              In ShootPortal, clients never create an account or a password. The link in each project email opens their
              project in your branded portal, already signed in, with every property you&apos;ve shot for them. When the
              agent says &quot;send it to my assistant too,&quot; send a view-only link or an email invite (one-time or
              reusable, with an expiry date) from the same project. No second upload, no extra folder to keep in sync.
            </p>
          </ProductCallout>
          <h3>Say how long media stays available</h3>
          <p>
            Tell agents how long you host delivered media, and keep your own archive regardless. Listings relist, and a
            clear answer makes you look organized, plus it&apos;s a natural moment to offer a reshoot when the season or
            staging has changed.
          </p>
        </>
      ),
    },
    {
      id: "revisions",
      title: "How do you handle revision requests from agents?",
      tocLabel: "Revisions",
      body: () => (
        <>
          <p>
            A lamp left on, a <BlogLink slug="sky-replacement-real-estate">sky that needs replacing</BlogLink>, a photo the seller wants removed: revisions are normal. They turn
            into a problem when they arrive as scattered texts with no record of what changed.
          </p>
          <ul>
            <li>
              <strong>Define what&apos;s included.</strong> Editing corrections are part of the job. Reshooting a room
              after the stager arrives is new work. Put it in your service terms.
            </li>
            <li>
              <strong>Ask for feedback per photo.</strong> &quot;The kitchen looks off&quot; isn&apos;t actionable.
              Ask for the file number or a note on the image.
            </li>
            <li>
              <strong>Replace, don&apos;t add.</strong> Swap the fixed image into the delivery so the agent never
              uploads the old one.
            </li>
            <li>
              <strong>Close the loop.</strong> Tell the agent when the fix is up, and keep the request and response
              together.
            </li>
          </ul>
          <p>
            In ShootPortal, agents approve or request changes on each deliverable with a written note. Video gets
            comments pinned to a timestamp, optionally marked at a spot on the frame, with numbered versions, so you
            never guess which part of the film they mean.
          </p>
          <Figure caption="Real ShootPortal screen: the built-in photo editor on an interior listing photo. Saving updates the agent's gallery and downloads.">
            <AppScreen view="photo-editor" />
          </Figure>
          <p>
            The built-in editor means a &quot;kitchen looks dark&quot; note doesn&apos;t require a trip back to your
            desktop editor. Adjust it in the browser and save it back to the project. It opens 38 RAW formats by
            editing the full-size image stored in the file (the RAW original is kept), merges 2 to 9 brackets into HDR,
            and keeps the original plus your five most recent edits.
          </p>
        </>
      ),
    },
    {
      id: "payment-and-delivery",
      title: "Should agents pay before they can download?",
      tocLabel: "Payment",
      body: (ctx) => (
        <>
          <p>
            Most of us have delivered a full listing and then chased the invoice for two weeks. The fix is one written
            rule about how delivery and payment relate, applied to every client. Common policies, most to least
            protective:
          </p>
          <ol>
            <li>
              <strong>Pay before download.</strong> The agent previews everything; downloads open after payment. They
              can see the work is done, and you aren&apos;t handing over unpaid files.
            </li>
            <li>
              <strong>Deposit up front, balance before download.</strong> Good for larger video or aerial packages.
            </li>
            <li>
              <strong>Deliver, then invoice on terms.</strong> Common with long-time agents and brokerages. It works, but
              collections are on you.
            </li>
          </ol>
          <Figure caption="Conceptual diagram: clients review media before downloads open after payment.">
            <DeliveryPathDiagram showPaywall />
          </Figure>
          <p>
            Pay-before-download works best when it&apos;s automatic, so nobody has an awkward conversation. ShootPortal
            has an optional &quot;Unlock downloads after delivery&quot; setting, and a Stripe payment that clears the
            balance can move the project to Delivered on its own. Agents pay from a link with no login by
            card, Apple Pay, Google Pay or optional ACH, straight to your Stripe, and ShootPortal takes 0%. Policy
            wording is in{" "}
            <BlogLink slug="get-paid-before-delivering-real-estate-photos">how to get paid before delivering real estate photos</BlogLink>.
          </p>
          <InlineCta
            trialDays={ctx.trialDays}
            title="One link per listing, paid before it downloads"
            body="Upload once, let agents preview and comment, and have full-size and MLS downloads open on their own when the balance is paid."
          />
        </>
      ),
    },
    {
      id: "turnaround",
      title: "How fast should you deliver real estate photos?",
      tocLabel: "Turnaround",
      body: () => (
        <>
          <p>
            Many photographers in many markets deliver next business day, and some offer same-day for a fee. Whatever
            you pick, reliability matters more than raw speed: agents plan listing launches around your delivery, and a
            consistent next-morning beats sometimes-same-day, sometimes-three-days. See the{" "}
            <BlogLink slug="fastest-way-to-deliver-real-estate-photos">fastest way to deliver real estate photos</BlogLink>.
          </p>
          <ul>
            <li>
              <strong>Publish your standard turnaround</strong> on your services page, and say what changes it
              (twilights, video, heavy edits, weekends).
            </li>
            <li>
              <strong>Sell rush delivery as a <BlogLink slug="how-to-upsell-real-estate-agents">paid add-on</BlogLink></strong> instead of quietly rushing for whoever asks loudest.
            </li>
            <li>
              <strong>Automate the &quot;it&apos;s ready&quot; email</strong> so the agent never has to ask.
            </li>
            <li>
              <strong>Track shot-but-not-delivered jobs.</strong> A pipeline view (shot, editing, in review, delivered)
              shows which jobs are at risk before they&apos;re late.
            </li>
          </ul>
          <p>
            What&apos;s worth automating is covered in{" "}
            <BlogLink slug="real-estate-photography-automation">real estate photography automation</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "client-experience",
      title: "What should a real estate photo delivery email say?",
      tocLabel: "Delivery email",
      body: () => (
        <>
          <p>
            Write the delivery email once and reuse it. It should say what&apos;s ready, where it is, how to ask for a
            change and what&apos;s owed. Copy this and adjust it:
          </p>
          <Figure caption="Delivery email template. Replace the bracketed fields with your own details.">
            <DocumentCard eyebrow="Email template" title="Your photos for [Property address] are ready">
              <p>Hi [Agent first name],</p>
              <p>
                The media for <strong>[Property address]</strong> is ready. Everything for this listing is in one place:
                [Delivery link]
              </p>
              <ul>
                <li>MLS-size photos, ready to upload</li>
                <li>Full-size photos for print and signs</li>
                <li>[Listing video / drone stills / 3D tour / floor plan]</li>
              </ul>
              <p>
                Need a change? Leave a note on the photo and I&apos;ll turn it around by [time]. [If unpaid: Downloads
                open as soon as the balance of [amount] is paid at the same link.]
              </p>
              <p>
                Good luck with the listing,
                <br />
                [Your name], [Business name]
              </p>
            </DocumentCard>
          </Figure>
          <p>
            In ShootPortal this email is one of the automatic, branded templates. It goes out when you deliver, carries
            your logo, and its link opens the project already signed in. You can edit the wording or turn it off, and
            when your own action sends it, you see a preview and choose whether it goes out.
          </p>
          <Figure caption="Real ShootPortal screen: the automated client emails, with the branded message sent at each project step.">
            <AppScreen view="automated-emails" />
          </Figure>
          <p>A few details that separate a professional delivery from a shared folder:</p>
          <ul>
            <li>
              <strong>Your brand, not the file host&apos;s.</strong> Logo, colors and ideally your own domain.
            </li>
            <li>
              <strong>Mobile first.</strong> Open every delivery on a phone before the agent does.
            </li>
            <li>
              <strong>Hero image first.</strong> Order photos the way you&apos;d want them on the MLS.
            </li>
            <li>
              <strong>One place for history.</strong> An agent who can see every listing you&apos;ve shot for them keeps
              booking you. More in{" "}
              <BlogLink slug="how-to-create-photography-client-portal">how to create a photography client portal</BlogLink>.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "after-delivery",
      title: "What to do with listing photos after you deliver them",
      tocLabel: "After delivery",
      body: () => (
        <>
          <p>
            Delivery is where most photographers stop. It&apos;s also the cheapest moment to sell something else and to
            market yourself, because the work is already done.
          </p>
          <h3>Offer the listing marketing the agent needs next</h3>
          <p>
            The moment the agent has your photos, they need a page to share, a Just Listed post, Stories and a flyer for
            the open house. Most build them in Canva at night. ShootPortal builds them from the same project:
          </p>
          <ul>
            <li>
              <strong>A property website</strong> in one of six designs (Modern, Luxury, Coastal, Architectural,
              Showcase, Editorial) with the photos, video and tour, status labels from Coming Soon to Sold, a view count in
              the editor, and an unbranded switch for MLS use.
            </li>
            <li>
              <strong>A Social Media Kit:</strong> 5 posts, 3 Stories, a carousel of up to 10 slides and a print flyer
              with a QR code, downloaded as a ZIP.
            </li>
            <li>
              <strong>Include it or sell it.</strong> Include each one, sell it as a paid add-on (defaults $49 and $29) or
              don&apos;t offer it. Once you show the kit to clients, the agent sees the offer in their portal and pays by
              card or on the invoice, to your Stripe.
            </li>
          </ul>
          <Figure caption="Real ShootPortal screens: the Social Media Kit made from the delivered listing, and the property website buyers see on a phone.">
            <TwoSidedScreens business="social-kit" client="phone-property-website" clientLabel="What buyers see" />
          </Figure>
          <p>
            Pricing and the pitch are covered in{" "}
            <BlogLink slug="how-to-sell-property-websites-to-agents">how to sell property websites to agents</BlogLink>,
            and the six designs are on the <SiteLink href="/property-websites">property websites</SiteLink> page.
          </p>
          <h3>Put your best frames to work for you</h3>
          <p>
            Your newest listing photos are your best advertising, yet most photographers&apos; websites show work from two
            years ago. In ShootPortal, delivered projects show up as portfolio suggestions. Pick the frames and one click
            publishes them to your <BlogLink slug="real-estate-photography-portfolio">portfolio</BlogLink> and the service area page for that town. Addresses and client names are
            never shown.
          </p>
          <Figure caption="Real ShootPortal screens: delivered projects suggested for your portfolio, and the town page they feed on a phone.">
            <TwoSidedScreens business="portfolio-suggested" client="phone-site-city" />
          </Figure>
          <p>
            That matters because agents search by town. A page for each place you serve, with fresh local work and a
            Book a Shoot button, gives search engines something specific to show. It doesn&apos;t guarantee rankings, but
            it keeps your site current without a weekend of uploads. See{" "}
            <SiteLink href="/local-seo-for-photographers">local SEO for photographers</SiteLink> for how the pages are
            built.
          </p>
        </>
      ),
    },
    {
      id: "one-link-per-property-in-shootportal",
      title: "How the whole handoff works in ShootPortal",
      tocLabel: "In ShootPortal",
      body: (ctx) => (
        <>
          <p>
            Delivery headaches are usually workflow headaches. The payment lives in one app, the revision note in a
            text, the shoot date in your calendar, the photos in a Drive folder. Here&apos;s how one listing at 123 Main
            St runs when everything sits on one project.
          </p>
          <ol>
            <li>
              <strong>The agent finds you and requests the shoot.</strong> From your{" "}
              <SiteLink href="/real-estate-photography-website">website</SiteLink> or a town page, they fill in Book a
              Shoot and see an instant estimate, including the travel fee by driving distance.
            </li>
            <li>
              <strong>The time gets set your way.</strong> Confirm it yourself, offer up to three checked times, or let
              the agent pick an open slot with Instant Booking. That last option is optional; it accounts for your hours,
              buffers, existing shoots, Google or Outlook busy times and estimated drive time between shoots.
            </li>
            <li>
              <strong>Everything for the listing goes in one project.</strong> Photos in folders, the video, the tour
              embed and the floor plan. Uploads are resumable.
            </li>
            <li>
              <strong>The agent picks the size.</strong> Full-size or MLS (2048px), single or ZIP, from one upload.
            </li>
            <li>
              <strong>Feedback stays on the item.</strong> Approvals, change requests and time-stamped video comments.
            </li>
            <li>
              <strong>Payment can gate downloads.</strong> Preview now, download once the project is delivered, which a
              payment that clears the balance can trigger on its own.
            </li>
            <li>
              <strong>You sell the marketing and grow your site.</strong> Property website and Social Media Kit offered on
              delivery; best frames to your portfolio and town page.
            </li>
          </ol>
          <h3>What&apos;s automatic and what&apos;s still on you</h3>
          <ul>
            <li>
              <strong>Automatic:</strong> the MLS size, ZIPs, the download lock (when on), branded delivery and payment
              emails, reminders, receipts and moving a paid project to Delivered.
            </li>
            <li>
              <strong>Your call:</strong> culling and your main edit, checking your MLS&apos;s photo rules, uploading the
              finals, and deciding when a revision counts as new work.
            </li>
          </ul>
          <AllInOnePlatform intro="Delivery is one step. The same plan runs your website and town pages, booking, estimates, the calendar, editing, video review, payments, and the property websites and social kits you sell to agents." />
          <TrialCard
            trialDays={ctx.trialDays}
            title="Deliver your next listing from one branded link"
            body={
              <>
                Create a project for a property you&apos;ve already shot, upload the set, and open it on your phone the way
                an agent would. Then build the property website from the same photos and publish your favorite frames to
                your portfolio.
              </>
            }
            secondaryHref="/how-it-works"
            secondaryLabel="See the delivery flow"
          />
          <p>
            More on the delivery side at{" "}
            <SiteLink href="/photo-video-delivery-software">photo and video delivery software</SiteLink>, or compare
            options in{" "}
            <BlogLink slug="shootportal-vs-aryeo-vs-hdphotohub">ShootPortal vs Aryeo vs HDPhotoHub</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "delivery-checklist",
      title: "Real estate photo delivery checklist",
      tocLabel: "Checklist",
      body: () => (
        <>
          <p>Run through this on every listing until it&apos;s habit. Bookmark it.</p>
          <ChecklistCard
            groups={[
              {
                title: "Before you upload",
                items: [
                  "Cull and edit; check verticals, windows and anything the seller asked you to avoid",
                  "Export with your naming pattern, in MLS order",
                  "Confirm the MLS size meets your local rules",
                  "Export video and check it plays on a phone",
                ],
              },
              {
                title: "Delivery",
                items: [
                  "Upload everything to one place per property; add the tour and floor plan",
                  "Set access and the payment rule for this client",
                  "Open the delivery on your phone before the agent does",
                  "Send the delivery email from your template",
                ],
              },
              {
                title: "After delivery",
                items: [
                  "Offer the property website and social kit, included or paid",
                  "Log revisions on the delivery; replace files, don't add duplicates",
                  "Publish your best frames to your portfolio and town page",
                ],
              },
            ]}
          />
          <KeyTakeaways
            items={[
              <>Email attachments and expiring transfers don&apos;t suit media agents come back to.</>,
              <>Organize by address, then type and size, with file names an agent can read.</>,
              <>Check each MLS&apos;s photo rules; one size doesn&apos;t fit every market.</>,
              <>One link per property for photos, video, tours and floor plans.</>,
              <>Pick a payment rule and let software enforce it.</>,
              <>After delivery, sell the listing marketing and refresh your own portfolio.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best way to deliver real estate photos to clients?",
      answerText:
        "Deliver everything for a listing (MLS-size and full-size photos, video, tours and floor plans) from one link per property in a branded delivery page or client portal. ShootPortal does this with both sizes from one upload, time-stamped video comments, downloads that can wait for payment, and no account for the agent. Shared Google Drive or Dropbox folders work at low volume but don't tie delivery to payment or carry your brand.",
      answer: (
        <p>
          Deliver everything for a listing (MLS-size and full-size photos, video, tours and floor plans) from one link
          per property in a branded delivery page or client portal. ShootPortal does this with both sizes from one upload,
          time-stamped video comments, downloads that can wait for payment, and no account for the agent. Shared Google
          Drive or Dropbox folders work at low volume but don&apos;t tie delivery to payment or carry your brand.
        </p>
      ),
    },
    {
      question: "What size should real estate photos be for the MLS?",
      answerText:
        "It depends on the MLS. Each one sets its own limits on dimensions, file size and photo count, so check your local MLS's rules and set export presets to match. For reference, ShootPortal's MLS download resizes photos to 2048 pixels on the long edge.",
      answer: (
        <p>
          It depends on the MLS. Each one sets its own limits on dimensions, file size and photo count, so check your
          local MLS&apos;s rules and set export presets to match. For reference, ShootPortal&apos;s MLS download resizes
          photos to 2048 pixels on the long edge.
        </p>
      ),
    },
    {
      question: "Can I email real estate photos to an agent?",
      answerText:
        "Only a few at a time. Google says personal Gmail accounts can send attachments up to 25 MB and converts larger files into a Google Drive link. A full listing set is better delivered through one link per property.",
      answer: (
        <p>
          Only a few at a time. Google says personal Gmail accounts can send attachments up to 25 MB and converts larger
          files into a Google Drive link. A full listing set is better delivered through one link per property.
        </p>
      ),
    },
    {
      question: "How should I name real estate photo files?",
      answerText:
        "Use the property address, a two-digit sequence number and a short room label, for example 123-Main-St_01_front-exterior.jpg. The address keeps files identifiable after download and the number preserves your MLS order.",
      answer: (
        <p>
          Use the property address, a two-digit sequence number and a short room label, for example{" "}
          <em>123-Main-St_01_front-exterior.jpg</em>. The address keeps files identifiable after download and the number
          preserves your MLS order.
        </p>
      ),
    },
    {
      question: "Should I make agents pay before they can download photos?",
      answerText:
        "Many photographers let agents preview everything and open downloads only after payment. It cuts collections work without slowing the agent down, especially when the download opens automatically the moment they pay. Agents on monthly terms can be exempted per job.",
      answer: (
        <p>
          Many photographers let agents preview everything and open downloads only after payment. It cuts collections
          work without slowing the agent down, especially when the download opens automatically the moment they pay.
          Agents on monthly terms can be exempted per job. See{" "}
          <BlogLink slug="get-paid-before-delivering-real-estate-photos">getting paid before delivery</BlogLink>.
        </p>
      ),
    },
    {
      question: "Do agents need an account to download the photos?",
      answerText:
        "Not with ShootPortal. Clients never create an account or a password. The link in each project email opens their project in your branded portal, already signed in, where they approve, pay, download and comment on videos. For an assistant or co-listing agent, send a view-only link or an email invite with an expiry date.",
      answer: (
        <p>
          Not with ShootPortal. Clients never create an account or a password. The link in each project email opens
          their project in your branded portal, already signed in, where they approve, pay, download and comment on
          videos. For an assistant or co-listing agent, send a view-only link or an email invite with an expiry date.
        </p>
      ),
    },
    {
      question: "Can I deliver a property website with the listing photos?",
      answerText:
        "Yes. ShootPortal builds a property website from the delivered photos in six designs (Modern, Luxury, Coastal, Architectural, Showcase, Editorial), with an unbranded switch for MLS use, plus a Social Media Kit of 5 posts, 3 Stories, a carousel and a print flyer with a QR code. Include them or sell them to the agent; the defaults are $49 and $29.",
      answer: (
        <p>
          Yes. ShootPortal builds a property website from the delivered photos in six designs (Modern, Luxury, Coastal,
          Architectural, Showcase, Editorial), with an unbranded switch for MLS use, plus a Social Media Kit of 5 posts, 3
          Stories, a carousel and a print flyer with a QR code. Include them or sell them to the agent; the defaults are
          $49 and $29.
        </p>
      ),
    },
  ],
  related: ["best-real-estate-photography-delivery-software", "google-drive-vs-dropbox-photo-delivery", "get-paid-before-delivering-real-estate-photos"],
  cta: {
    title: "Give every listing one link the agent can't lose",
    body: "One branded project per property: full-size and MLS downloads, video review, tours, downloads that can wait for payment, a property website you can sell, and your best frames on your own town pages.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how delivery works",
  },
};

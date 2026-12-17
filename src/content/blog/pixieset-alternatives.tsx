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

const PIXIESET = "https://pixieset.com/pricing/";
const PIXIESET_SM = "https://pixieset.com/pricing-studio-manager/";
const PICTIME = "https://pic-time.com/pricing";
const SHOOTPROOF = "https://www.shootproof.com/pricing/";
const SMUGMUG = "https://www.smugmug.com/plans";
const ZENFOLIO = "https://zenfolio.com/plans-pricing/";
const CLOUDSPOT = "https://cloudspot.io/pricing";

export const article: BlogArticle = {
  slug: "pixieset-alternatives",
  title: "6 Pixieset Alternatives for Client Galleries in 2027",
  seoTitle: "Pixieset Alternatives (2027): 6 Gallery Platforms Compared",
  description:
    "Pixieset's paid gallery plans run $8 to $40 a month billed annually. Compare 6 Pixieset alternatives on storage, video limits, print sales and fees.",
  excerpt:
    "Who should stay on Pixieset, who should switch, and six Pixieset alternatives compared on storage, video limits, print sales, fees and what each one is built for.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "pixieset alternatives",
  secondaryKeywords: [
    "pixieset alternative",
    "pixieset vs pic-time",
    "pixieset vs shootproof",
    "pixieset pricing",
    "client gallery software",
    "photo gallery for real estate photographers",
    "pixieset competitors",
    "online photo delivery for photographers",
  ],
  readingMinutes: 12,
  cover: { variant: "delivery", tint: "emerald", label: "Gallery Platforms", alt: "Illustration of a photo gallery being delivered to a client on an emerald background" },
  disclosure: true,
  quickAnswer: {
    heading: "The short answer",
    points: [
      <>
        <strong>Selling prints from portrait or wedding galleries?</strong> Stay with a gallery platform. Pic-Time and
        ShootProof are the closest Pixieset alternatives, and ShootProof takes 0% commission on every plan.
      </>,
      <>
        <strong>Want unlimited photo storage?</strong> SmugMug lists unlimited photo storage on every plan, and Pixieset
        Ultimate and ShootProof Premium do too.
      </>,
      <>
        <strong>Delivering a lot of video?</strong> Compare video limits first: Pixieset counts hours of video, Pic-Time
        sells video storage add-ons.
      </>,
      <>
        <strong>Delivering listing or commercial work?</strong> ShootPortal (our product) delivers photos, video and
        tours with MLS-size downloads and payment on the same link. It has no print store.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The best <strong>pixieset alternatives</strong> are Pic-Time and ShootProof for portrait and wedding galleries
        with print sales, SmugMug for unlimited storage and a portfolio, Zenfolio and CloudSpot for low-cost galleries
        with a store, and ShootPortal for real estate and commercial delivery. Which one fits depends on whether your
        clients buy prints or just download files.
      </p>
      <p>
        I&apos;m Jackson, a real estate and drone photographer on the Gulf Coast of Alabama. I started ShootPortal
        partly because a <BlogLink slug="google-drive-alternative-for-photographers">shared Google Drive folder</BlogLink> looked unprofessional to agents, so I have a stake in this
        comparison and say so here. Every competitor fact comes from its own pricing page, checked December 16, 2026
        and linked.
      </p>
    </>
  ),
  sections: [
    {
      id: "why-switch",
      title: "Why do photographers look for Pixieset alternatives?",
      tocLabel: "Why people switch",
      body: () => (
        <>
          <p>Pixieset is popular for good reasons. These are the limits that send people looking.</p>
          <h3>1. Video is counted in hours</h3>
          <p>
            Client Gallery plans include 30 minutes of video on Basic, 1 hour on Plus, 2 hours of 4K on Pro and 5 hours
            on Ultimate, with more at $5 a month per hour (<Ext href={PIXIESET}>Pixieset pricing</Ext>). If you <BlogLink slug="how-to-share-videos-with-clients">deliver
            a film with every job</BlogLink>, that fills quickly.
          </p>
          <h3>2. The business tools are separate products</h3>
          <p>
            Galleries, Studio Manager (booking, contracts, invoices) and Website are <BlogLink slug="pixieset-pricing">priced separately</BlogLink>, or bundled in a
            Suite from $28 a month (<Ext href={PIXIESET_SM}>Studio Manager pricing</Ext>).
          </p>
          <h3>3. The free plan takes a commission</h3>
          <p>
            Free accounts pay 15% on store sales. Every paid plan is commission-free, so this only matters while
            you&apos;re starting out.
          </p>
          <h3>4. Built for sessions, not listings</h3>
          <p>
            Pixieset shines when a family or couple browses, favorites and buys. A real estate agent wants <BlogLink slug="mls-photo-size-requirements">MLS-size</BlogLink>
            files tomorrow morning, and you want the invoice <BlogLink slug="get-paid-before-delivering-real-estate-photos">paid before they download</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "stay",
      title: "Who should stay with Pixieset?",
      tocLabel: "Who should stay",
      body: () => (
        <>
          <ul>
            <li>
              <strong>Portrait and wedding photographers who sell prints.</strong> The store and mobile gallery app come
              with every Client Gallery plan.
            </li>
            <li>
              <strong>Anyone who wants a free start.</strong> The free plan has 3GB and a store, with a 15% commission.
            </li>
            <li>
              <strong>Photographers who want one company for everything.</strong> The Suite covers galleries, Studio
              Manager, a website, the store and the mobile app.
            </li>
            <li>
              <strong>RAW delivery.</strong> Pro adds RAW photo support, and Ultimate includes RAW storage up to 1,000GB.
            </li>
          </ul>
          <Callout tone="note" title="The simple rule">
            <p>
              If your galleries earn money after the shoot through prints and albums, stay on a gallery platform. If the
              job is paid before or at delivery and the client just needs the files, you have more options.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "pixieset-pricing",
      title: "How much does Pixieset cost?",
      tocLabel: "Pixieset pricing",
      body: () => (
        <>
          <ComparisonTable
            caption="Pixieset Client Gallery plans, checked December 16, 2026"
            columns={["Plan", "Billed annually", "Billed monthly", "Photo storage", "Video"]}
            rows={[
              ["Free", "$0", "$0", "3GB", "None listed"],
              ["Basic", "$8/mo", "$10/mo", "10GB", "30 minutes"],
              ["Plus", "$16/mo", "$20/mo", "100GB", "1 hour"],
              ["Pro", "$24/mo", "$30/mo", "1TB", "2 hours, 4K"],
              ["Ultimate", "$40/mo", "$50/mo", "Unlimited", "5 hours"],
            ]}
            note={
              <>
                From <Ext href={PIXIESET}>Pixieset pricing</Ext>. Studio Manager is separate: free, Plus $12/mo or Pro
                $18/mo billed annually, and the Suite starts at $28/mo.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "at-a-glance",
      title: "Pixieset alternatives at a glance",
      tocLabel: "Comparison table",
      body: () => (
        <>
          <p>&quot;Not stated&quot; means the vendor&apos;s pricing page doesn&apos;t say.</p>
          <ComparisonTable
            caption="Pixieset alternatives compared"
            columns={["Platform", "Paid plans from", "Free plan", "Commission", "Print store", "Best for"]}
            rows={[
              ["Pixieset (baseline)", "$8/mo annual", "Yes, 3GB", "15% on Free; 0% paid", "Yes", "Portrait and wedding sales"],
              ["ShootPortal", "One flat plan", "Free trial", "0% of client payments", "No", "Listing and commercial delivery"],
              ["Pic-Time", "$7/mo annual", "Yes, 10GB then 3GB", "On markup; none on self-collected (Pro, Advanced)", "Yes, 30+ labs", "Sales automation"],
              ["ShootProof", "$8.33/mo annual", "Yes, 100 photos", "0% on every plan", "Yes", "Contracts and galleries together"],
              ["SmugMug", "$20/mo annual", "Not listed", "Not stated", "Portfolio and Pro plans", "Unlimited storage and portfolios"],
              ["Zenfolio", "$9/mo monthly", "Yes, 1GB", "Not stated", "Yes, integrated labs", "Sports, school and events"],
              ["CloudSpot", "See pricing page", "Yes, 5GB", "15% on Free and Entry; 0% full suite", "Yes", "Galleries plus studio tools"],
            ]}
            note={<>Checked on each vendor&apos;s official pricing page on December 16, 2026. Links are in each profile below.</>}
          />
        </>
      ),
    },
    {
      id: "alternatives",
      title: "The 6 best Pixieset alternatives",
      tocLabel: "The 6 alternatives",
      body: (ctx) => (
        <>
          <p>
            ShootPortal is first because it&apos;s ours, but it only replaces Pixieset for one kind of business: the
            ones whose clients don&apos;t buy prints. For print sales, skip to Pic-Time and ShootProof.
          </p>

          <ToolCard
            rank={1}
            id="alt-shootportal"
            name="ShootPortal"
            url="/"
            isShootPortal
            tagline="Delivery, payment and video review for real estate, drone and commercial work"
            pricing={
              ctx.studioMonthly ? (
                <>
                  {ctx.studioMonthly}/month{ctx.studioAnnual ? <> or {ctx.studioAnnual}/month billed annually</> : null}
                  , one plan with every feature. 0% of client payments (Stripe&apos;s standard fees apply).{" "}
                  {ctx.trialDays > 0 ? <>{ctx.trialDays}-day free trial, no card.</> : null}
                </>
              ) : (
                <>
                  One flat plan. See <SiteLink href="/pricing">current pricing</SiteLink>.
                </>
              )
            }
            bestFor="Photographers and videographers delivering listing, aerial or commercial work to repeat clients."
            pros={[
              "Full-size, MLS-size (2048px) and ZIP downloads from a branded portal",
              "Downloads can stay locked until the client pays",
              "Video with time-stamped review comments, public video pages and an embeddable player",
              "Matterport, Kuula and CloudPano tours and 3D embeds on the same project",
            ]}
            cons={["No print store or print sales", "No contract templates (it e-signs PDFs you upload)", "Not built for session galleries that clients browse and buy from"]}
          >
            <p>
              Each job is a project. You upload photos, video and tours, and the client opens their project from the
              email link without an account. They review, pay by card or wallet through your Stripe, and download the
              size they need. Booking, invoices and property websites live in the same plan, so there&apos;s no second
              product to buy.
            </p>
            <Figure caption="Left: a project's media on your side. Right: the client's finished project on a phone, with Download All.">
              <TwoSidedScreens business="project-media" client="phone-portal-finished" />
            </Figure>
          </ToolCard>

          <ToolCard
            rank={2}
            id="alt-pictime"
            name="Pic-Time"
            url={PICTIME}
            tagline="Gallery and print sales platform with sales automation"
            pricing={
              <>
                Free; Beginner $7, Professional $21, Advanced $42 a month billed annually ($8, $25, $50 monthly). Video
                storage add-ons from $10/month. <Ext href={PICTIME}>Official pricing</Ext>
              </>
            }
            bestFor="Wedding and portrait photographers who want galleries to keep selling."
            pros={["30+ print labs with automatic fulfillment", "Sales automations, coupons and gift cards on every plan", "Integrations with HoneyBook, Studio Ninja, Iris Works and others"]}
            cons={["Free storage drops to 3GB after 3 months", "Commission percentages on Pic-Time-collected payments aren't listed"]}
          >
            <p>
              The closest like-for-like swap. Our <BlogLink slug="dropbox-vs-picdrop-vs-pic-time">Dropbox vs PicDrop vs Pic-Time</BlogLink>{" "}
              comparison covers how it stacks up against simpler delivery.
            </p>
          </ToolCard>

          <ToolCard
            rank={3}
            id="alt-shootproof"
            name="ShootProof"
            url={SHOOTPROOF}
            tagline="Galleries, print sales, contracts and invoices"
            pricing={
              <>
                Free (100 photos); Starter $8.33, Standard $16.67, Professional $26.67, Premium $50 a month billed
                annually ($9.99 to $60 monthly). <Ext href={SHOOTPROOF}>Official pricing</Ext>
              </>
            }
            bestFor="Session photographers who want contracts and galleries from one company."
            pros={["0% commission on every plan", "Unlimited galleries, video up to 4K on paid plans", "E-sign contracts and invoices on paid plans"]}
            cons={["Online client booking is a $6.99/month add-on", "Video storage is capped below Premium"]}
          />

          <ToolCard
            rank={4}
            id="alt-smugmug"
            name="SmugMug"
            url={SMUGMUG}
            tagline="Unlimited photo storage, portfolios and sales"
            pricing={
              <>
                Direct $20, Portfolio $23.50, Pro $37 a month billed annually. RAW storage from $10/month.{" "}
                <Ext href={SMUGMUG}>Official plans</Ext>
              </>
            }
            bestFor="Photographers who want a portfolio and an archive as much as client galleries."
            pros={["Unlimited photo storage on every plan", "Print and download sales with fulfillment on Portfolio and Pro", "Custom pricelists, coupons and client favoriting on Pro"]}
            cons={["The Direct plan can't sell", "Monthly billing prices not shown on the plans page"]}
          />

          <ToolCard
            rank={5}
            id="alt-zenfolio"
            name="Zenfolio"
            url={ZENFOLIO}
            tagline="Galleries, website and store, strong for volume work"
            pricing={
              <>
                Basic $9, Professional $23, Advanced $40 a month on monthly billing; annual prices were discounted when we
                checked. Booking and scheduling is a $10/month add-on below Advanced. <Ext href={ZENFOLIO}>Official pricing</Ext>
              </>
            }
            bestFor="Sports, school and event photographers."
            pros={["Integrated lab fulfillment (Miller's, Mpix, Bay Photo and others)", "Volume Wizard and QR code workflows", "Paid access before clients view a gallery"]}
            cons={["Studio management listed as coming soon", "Free plan has 1GB"]}
          />

          <ToolCard
            rank={6}
            id="alt-cloudspot"
            name="CloudSpot"
            url={CLOUDSPOT}
            tagline="Galleries with a studio manager in the full-suite plans"
            pricing={
              <>
                Free (5GB, up to 3 galleries) and paid plans; the page showed conflicting introductory prices, so check
                it directly. <Ext href={CLOUDSPOT}>Official pricing</Ext>
              </>
            }
            bestFor="Photographers who want galleries plus contracts and invoices at a low price."
            pros={["Commission-free store on full-suite plans", "Studio Manager with contracts, questionnaires and invoicing on Lite and up", "Mobile gallery apps"]}
            cons={["15% commission on Free and Entry", "Invoicing and online payments are US-only, with a 2.5% processing fee"]}
          />

          <InlineCta
            trialDays={ctx.trialDays}
            title="Deliver your next listing with a download that unlocks when they pay"
            body="Photos, video and tours on one branded link, MLS-size and full-size downloads, and payment straight to your Stripe."
          />
        </>
      ),
    },
    {
      id: "pixieset-vs-shootproof",
      title: "Pixieset vs ShootProof vs Pic-Time: which gallery platform is cheapest?",
      tocLabel: "Pixieset vs ShootProof vs Pic-Time",
      body: () => (
        <>
          <p>
            For most session photographers the real choice is between these three. Here they are at roughly the same
            storage, on annual billing:
          </p>
          <ComparisonTable
            caption="Comparable tiers, billed annually"
            columns={["Storage need", "Pixieset", "ShootProof", "Pic-Time"]}
            rows={[
              ["About 100GB of photos", "Plus, $16/mo (100GB, 1 hour video)", "Standard, $16.67/mo (100GB)", "Professional, $21/mo (100GB, 30GB video)"],
              ["About 1TB of photos", "Pro, $24/mo (1TB, 2 hours 4K video)", "Professional, $26.67/mo (1,000GB + 50GB video)", "Advanced, $42/mo (unlimited, 60GB video)"],
              ["Unlimited photos", "Ultimate, $40/mo (5 hours video)", "Premium, $50/mo (150GB video)", "Advanced, $42/mo"],
            ]}
            note={
              <>
                From <Ext href={PIXIESET}>Pixieset</Ext>, <Ext href={SHOOTPROOF}>ShootProof</Ext> and{" "}
                <Ext href={PICTIME}>Pic-Time</Ext> pricing pages, December 16, 2026. Pic-Time&apos;s unlimited photo
                storage is subject to its terms.
              </>
            }
          />
          <p>
            On price alone they&apos;re close. The differences are elsewhere: ShootProof adds contracts and invoices to
            its paid gallery plans, Pic-Time leans hardest into automated sales, and Pixieset has the simplest path to a
            website and booking through its Suite. Pick the one whose extras you&apos;ll actually use.
          </p>
        </>
      ),
    },
    {
      id: "listing-delivery",
      title: "What should real estate and commercial photographers use instead of Pixieset?",
      tocLabel: "For listing work",
      body: () => (
        <>
          <p>
            Gallery platforms are designed around a buyer browsing and ordering. Listing and commercial clients
            don&apos;t buy prints; they need the right files fast and a clear way to pay. That changes what matters:
          </p>
          <ul>
            <li>
              <strong>MLS-size and full-size downloads</strong> from the same gallery, so the agent doesn&apos;t resize.
            </li>
            <li>
              <strong>Payment before download.</strong> Our glossary explains{" "}
              <SiteLink href="/glossary#pay-to-download">pay-to-download</SiteLink>, and ShootPortal can hold downloads
              until the project reaches Delivered.
            </li>
            <li>
              <strong>Video and tours with the photos.</strong> A listing film, a Matterport tour and 30 photos belong
              on one page, not three links.
            </li>
            <li>
              <strong>Repeat clients.</strong> The same agent books every week; their projects, balances and messages
              should sit on one record.
            </li>
          </ul>
          <p>
            The <SiteLink href="/photo-video-delivery-software">photo and video delivery software</SiteLink> page shows
            ShootPortal&apos;s side of this, and our roundup of the{" "}
            <BlogLink slug="best-photo-video-delivery-platforms">best photo and video delivery platforms</BlogLink>{" "}
            compares more tools for this kind of work. If you deliver a lot of video, the{" "}
            <BlogLink slug="frame-io-alternatives">Frame.io alternatives</BlogLink> guide covers client review. For a
            feature-by-feature table, see <SiteLink href="/compare/pixieset">ShootPortal vs Pixieset</SiteLink>.
          </p>
          <ProductCallout title="Send a gallery that unlocks when the invoice is paid">
            <p>
              Upload the listing photos and film, and the agent reviews, pays and downloads MLS or full-size files from
              one link.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "print-sales",
      title: "Can you sell prints without Pixieset?",
      tocLabel: "Print sales",
      body: () => (
        <>
          <p>
            Yes: Pic-Time, ShootProof, SmugMug (Portfolio and Pro), Zenfolio and CloudSpot all sell prints with lab
            fulfillment. ShootPortal does not; it has no print store or online shop. If prints are a real part of your
            income, choose a gallery platform for delivery and keep your other tools around it. Our guide to{" "}
            <BlogLink slug="photography-sales-software">photography sales software</BlogLink> covers how photographers
            sell more per client, from print stores to add-ons sold with the delivery.
          </p>
        </>
      ),
    },
    {
      id: "which-fits",
      title: "Which Pixieset alternative fits your business?",
      tocLabel: "Which one fits",
      body: () => (
        <>
          <PickGrid
            items={[
              { who: "Weddings and portraits with print sales", pick: "Pic-Time", why: "Sales automations and 30+ print labs." },
              { who: "You want 0% commission everywhere", pick: "ShootProof", why: "No commission on any plan, including Free." },
              { who: "You want unlimited photo storage", pick: "SmugMug", why: "Unlimited photo storage on every plan." },
              { who: "Sports, school or events", pick: "Zenfolio", why: "Volume Wizard and QR code workflows." },
              { who: "Galleries plus contracts on a budget", pick: "CloudSpot", why: "Studio Manager on its full-suite plans." },
              { who: "Listing, aerial or commercial work", pick: "ShootPortal", why: "MLS-size downloads, payment-gated delivery, video and tours on one link." },
            ]}
          />
          <BestFitPanel
            heading="ShootPortal is the better Pixieset alternative if:"
            fits={[
              { who: "Clients pay for the job, not prints", why: "Downloads can wait for payment, and 0% of payments goes to us." },
              { who: "You deliver video every time", why: "Video delivery, time-stamped review comments and public video pages are included." },
              { who: "Agents need MLS sizes", why: "Full-size, MLS-size (2048px) and ZIP downloads." },
              { who: "You want booking too", why: "Booking, invoices and property websites are in the same plan." },
            ]}
            notFor={["Portrait, wedding and event photographers who earn on prints and albums.", "Anyone who needs a proofing workflow where clients order prints or albums from their picks."]}
          />
        </>
      ),
    },
    {
      id: "switch",
      title: "How do you move galleries off Pixieset?",
      tocLabel: "How to switch",
      body: (ctx) => (
        <>
          <Steps
            items={[
              { title: "Keep old galleries live", body: "Clients reopen galleries months later. Downgrade rather than delete while old links still matter." },
              { title: "Download your originals", body: "Make sure every delivered gallery exists in your own archive before you change plans." },
              { title: "Set up new delivery for new jobs only", body: "Moving old galleries rarely pays off. Start new clients on the new platform." },
              { title: "Recreate your price list or packages", body: "On a gallery platform, rebuild print prices. On ShootPortal, set up services and turn on payment before download." },
              { title: "Update links in your emails and website", body: "Replace gallery links in templates and on your site the same day." },
            ]}
          />
          <p>
            Weighing Pixieset Studio Manager against a CRM at the same time? See{" "}
            <BlogLink slug="honeybook-alternatives">HoneyBook alternatives</BlogLink>.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Deliver your next listing through ShootPortal"
            body={<>Upload one real job, send the client link, and let them pay and download MLS or full-size files.</>}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best alternative to Pixieset?",
      answerText:
        "For portrait and wedding photographers who sell prints, Pic-Time or ShootProof. For unlimited photo storage, SmugMug. For real estate, drone and commercial delivery, ShootPortal, which has MLS-size downloads and payment before download but no print store.",
      answer: (
        <p>
          For portrait and wedding photographers who sell prints, Pic-Time or ShootProof. For unlimited photo storage,
          SmugMug. For real estate, drone and commercial delivery, ShootPortal, which has MLS-size downloads and payment
          before download but no print store.
        </p>
      ),
    },
    {
      question: "Is Pic-Time better than Pixieset?",
      answerText:
        "For sales, often yes: Pic-Time lists sales automations, coupons and gift cards on every plan and 30+ print labs. Pixieset is simpler and bundles booking, a website and galleries in its Suite. Pic-Time's paid plans start at $7 a month billed annually, Pixieset's at $8.",
      answer: (
        <p>
          For sales, often yes: Pic-Time lists sales automations, coupons and gift cards on every plan and 30+ print
          labs. Pixieset is simpler and bundles booking, a website and galleries in its Suite. Pic-Time&apos;s paid plans
          start at $7 a month billed annually, Pixieset&apos;s at $8.
        </p>
      ),
    },
    {
      question: "Does Pixieset take a commission?",
      answerText:
        "Only on the free plan, which pays 15% on store sales. Pixieset says there are no commission fees on upgraded accounts.",
      answer: (
        <p>
          Only on the free plan, which pays 15% on store sales. Pixieset says there are no commission fees on upgraded
          accounts (<Ext href={PIXIESET}>Pixieset pricing</Ext>).
        </p>
      ),
    },
    {
      question: "Is Pixieset good for real estate photography?",
      answerText:
        "It works for delivery, but it's built for session clients who browse and buy prints. Real estate agents need MLS-size files, video and tours together and a clear way to pay. ShootPortal is built for that, with payment-gated downloads and MLS-size (2048px) files.",
      answer: (
        <p>
          It works for delivery, but it&apos;s built for session clients who browse and buy prints. Real estate agents
          need MLS-size files, video and tours together and a clear way to pay. ShootPortal is built for that, with
          payment-gated downloads and MLS-size (2048px) files.
        </p>
      ),
    },
    {
      question: "Which Pixieset alternative is best for video delivery?",
      answerText:
        "Check how each one counts video. Pixieset includes 30 minutes to 5 hours by plan, Pic-Time includes 5GB to 60GB with storage add-ons from $10 a month, and ShootProof includes video up to 4K on paid plans with 50GB on Professional and 150GB on Premium. ShootPortal delivers video with time-stamped client review comments, public video pages and an embeddable player on the same project as the photos.",
      answer: (
        <p>
          Check how each one counts video. Pixieset includes 30 minutes to 5 hours by plan, Pic-Time includes 5GB to
          60GB with storage add-ons from $10 a month, and ShootProof includes video up to 4K on paid plans with 50GB on
          Professional and 150GB on Premium. ShootPortal delivers video with time-stamped client review comments, public video
          pages and an embeddable player on the same project as the photos.
        </p>
      ),
    },
    {
      question: "Can I sell prints with ShootPortal?",
      answerText:
        "No. ShootPortal has no print store or online shop. It sells the job itself, plus add-ons like property websites and social media kits for listings. If print sales matter to you, use a gallery platform such as Pic-Time or ShootProof.",
      answer: (
        <p>
          No. ShootPortal has no print store or online shop. It sells the job itself, plus add-ons like property
          websites and social media kits for listings. If print sales matter to you, use a gallery platform such as
          Pic-Time or ShootProof.
        </p>
      ),
    },
  ],
  related: ["best-photo-video-delivery-platforms", "dropbox-vs-picdrop-vs-pic-time", "photography-sales-software"],
  cta: {
    title: "Deliver listings, not print orders",
    body: "Photos, video and tours on one branded link, MLS-size and full-size downloads, and payment straight to your Stripe before the files open.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

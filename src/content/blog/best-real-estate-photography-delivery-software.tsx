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
import { DeliveryPathDiagram } from "@/components/blog/diagrams";
import { BestFitPanel, BlogReview, ProductCallout, TrialCard, WorkflowCoverageMap } from "@/components/blog/conversion-parts";
import { AllInOnePlatform, AppScreen, TwoSidedScreens } from "@/components/blog/app-screen";

export const article: BlogArticle = {
  slug: "best-real-estate-photography-delivery-software",
  title: "Real Estate Photo Delivery Software in 2027: The 10 Best Platforms Compared",
  seoTitle: "Real Estate Photo Delivery Software: 10 Best for 2027",
  description:
    "Real estate photo delivery software should hand agents full-size and MLS-size (2048px) downloads on a phone, paid first if you want. Compare 10 platforms.",
  excerpt:
    "ShootPortal, Aryeo, HDPhotoHub, Tonomo, Spiro, Rela, Tourbuzz, RTV, Fotello and Pixieset compared on the listing hand-off: MLS sizes, getting paid before the download, per-listing fees, and what the delivery turns into afterward.",
  category: "media-delivery",
  authorId: "jackson-bridges",
  publishedAt: "2026-10-15",
  updatedAt: "2026-12-16",
  factsVerifiedAt: "2026-10-15",
  primaryKeyword: "real estate photo delivery software",
  secondaryKeywords: [
    "best real estate photography delivery software",
    "real estate photo delivery",
    "real estate photo and media delivery platform",
    "real estate photo delivery platform",
    "listing media delivery",
    "MLS photo delivery",
    "pay to download real estate photography",
    "property website for listings",
    "real estate social media kit",
    "Aryeo vs HDPhotoHub delivery",
    "real estate photography website",
    "service area pages",
  ],
  readingMinutes: 16,
  cover: {
    variant: "delivery",
    label: "2027 Comparison",
    alt: "Illustration of listing photos moving from a camera into a branded download page",
  },
  disclosure: true,
  quickAnswer: {
    heading: "Quick answer",
    points: [
      <>
        <strong>Best overall for listing delivery: ShootPortal</strong> (our product). Full-size and MLS-size (2048px)
        downloads, video, tours and floor plans on one branded project, downloads that can stay locked until the agent
        pays, and no per-listing fees.
      </>,
      <>
        <strong>Best for selling more per listing:</strong> ShootPortal again. It builds a property website and Social
        Media Kit from the delivered photos, and you include them free or sell them to the agent, paid to your own
        Stripe.
      </>,
      <>
        <strong>Best if your agents need Zillow Showcase:</strong> Aryeo, the platform that delivers media for Showcase
        listings.
      </>,
      <>
        <strong>Pay-per-delivery options:</strong> HDPhotoHub ($5 to $10 per delivery) and Spiro ($5 per listing) cost
        less in slow months and more in busy ones.
      </>,
      <>
        <strong>Judge every platform on the agent&apos;s phone</strong>, not your desktop. That is where the delivery
        gets opened.
      </>,
    ],
  },
  intro: (ctx) => (
    <>
      <p>
        <strong>Real estate photo delivery software</strong> hands agents a branded link with full-size and MLS-size
        photos, video and tours, and the best platforms get the right files into the MLS in under a minute from a phone.
        For most solo shooters and small teams we recommend ShootPortal (our product): 2048px MLS and full-size downloads,
        optional pay-before-download and no per-listing fees.
      </p>
      <p>
        Agents never see your bracketing or the hour you spent on a window pull. They see a link, usually between
        showings, and they judge the shoot by how fast it works.
      </p>
      <p>
        I&apos;m Jackson, a real estate and drone photographer on the Gulf Coast. I started out delivering listings
        through shared Google Drive folders, then chasing invoices by text, then rebuilding the same <BlogLink slug="photographer-marketing-flyer-templates">Canva flyer</BlogLink> for
        agents who asked. ShootPortal (our product, disclosed above) grew out of fixing that, so it&apos;s listed first.
        The other nine are reviewed on the same criteria with prices from their own pages.
      </p>
      <p>
        One thing this guide weighs that most comparisons skip: what the delivery turns into afterward. A good platform
        should help you get paid before the download, sell the agent the listing marketing, and put your best delivered
        work on your own website and town pages so the next agent finds you.{" "}
        {ctx.studioMonthly ? <>ShootPortal does all of that on one {ctx.studioMonthly}/month plan. </> : null}
        If you want the step-by-step process instead of a tool comparison, read{" "}
        <BlogLink slug="how-to-deliver-real-estate-photos">how to deliver real estate photos to clients</BlogLink>.
      </p>
      <p>
        This is one of five delivery guides on this site. The others: our wider{" "}
        <BlogLink slug="best-photo-video-delivery-platforms">photo and video delivery platforms</BlogLink> comparison
        (for portrait, event and commercial work too),{" "}
        <BlogLink slug="google-drive-vs-dropbox-photo-delivery">Google Drive vs Dropbox for photographers</BlogLink> (if
        you deliver from cloud folders today), the delivery how-to above, and our{" "}
        <SiteLink href="/photo-video-delivery-software">photo and video delivery software</SiteLink> page, which shows
        ShootPortal&apos;s delivery screens.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-agents-need",
      title: "What should real estate photography delivery software do?",
      tocLabel: "What it should do",
      body: () => (
        <>
          <p>
            A listing delivery is not a wedding gallery. Nobody is browsing for prints. The agent has a short list of
            jobs to do with your files, and good delivery software answers each one before they ask.
          </p>
          <h3>1. Can I upload these straight to the MLS?</h3>
          <p>
            Every MLS sets its own <BlogLink slug="mls-photo-size-requirements">photo limits</BlogLink>, and agents won&apos;t resize forty photos on a laptop. Look for two
            clearly labeled downloads per photo: the full-size original and an MLS-ready size, singly or as a ZIP.
          </p>
          <h3>2. Where&apos;s the video, and which one do I post?</h3>
          <p>
            Listing video goes to the MLS (often as an unbranded link), to social (as a file uploaded natively) and to a
            property page. The delivery needs both a playable page and the downloadable file.
          </p>
          <h3>3. Are the tour and floor plan in the same place?</h3>
          <p>
            <BlogLink slug="how-to-make-virtual-tour">Matterport, Kuula and similar tours</BlogLink> live on their own platforms. If the tour link arrives in a separate
            email from the photos, someone loses it. Good software puts the embed on the same page.
          </p>
          <h3>4. Does it work on my phone?</h3>
          <p>
            Agents open deliveries on phones, often on cellular data. Thumbnails should load fast and Download All
            should work without pinching and zooming.
          </p>
          <h3>5. Do I need yet another login?</h3>
          <p>
            Agents already juggle the MLS, their brokerage CRM and every vendor portal. The best setups need no
            account at all for the agent, while still keeping every past listing in one place for them.
          </p>
          <h3>6. Is my invoice paid before the files leave?</h3>
          <p>
            This is your question, not theirs, and it matters as much as the other five. A platform that ties the
            download to payment ends most collections work.
          </p>
          <ProductCallout title="All six on one project page">
            <p>
              ShootPortal gives every photo a full-size and an MLS (2048px) download, single or ZIP, puts the video and
              tour embed beside them, and opens cleanly on a phone. Agents never create an account: the link in each
              project email opens their project in your branded portal, already signed in, with every past listing you
              shot for them. Downloads can stay locked until they pay.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "delivery-features",
      title: "Which delivery features actually matter?",
      tocLabel: "Features that matter",
      body: () => (
        <>
          <p>
            Every platform below can put photos on a page. These are the details that separate them once you deliver
            several listings a day.
          </p>
          <h3>MLS sizing and download options</h3>
          <p>
            Automatic MLS resizing saves you a second export on every job. Check whether agents can grab one image, a
            ZIP of everything, or both, and whether photos can be grouped (exterior, interior, aerial, twilight).
          </p>
          <h3>Editing before (and after) delivery</h3>
          <p>
            Most delivery tools assume the edit happened elsewhere, so a late &quot;the kitchen looks dark&quot; means
            export, re-upload, resend. A built-in editor lets you fix it on the delivered photo. ShootPortal&apos;s
            editor opens 38 RAW formats by editing the full-size image the camera stores in the file (the RAW
            original is kept) and merges 2 to 9 bracketed shots into HDR.
          </p>
          <h3>Video, tours and 3D</h3>
          <p>
            Ask whether you can upload a large video directly or have to host it elsewhere and paste a link, and
            whether the agent can comment on a specific moment. Tours and 3D models should embed beside the photos. If
            video is a big part of your work, our{" "}
            <BlogLink slug="best-photo-video-delivery-platforms">photo and video delivery platform guide</BlogLink>{" "}
            goes deeper on review rounds and large files.
          </p>
          <h3>Getting paid before the download</h3>
          <p>
            &quot;Pay to download&quot; (also called pay-to-unlock) lets agents preview everything while downloads wait
            for payment. It is the single biggest collections fix in this category. Check that you can switch it off
            per job for agents on account.
          </p>
          <h3>Pricing model</h3>
          <p>
            Per-delivery pricing looks cheap in a slow month. A flat plan gets cheaper per listing as you grow. Do the
            math on a busy month, not a quiet one (there&apos;s a break-even example further down).
          </p>
          <h3>What the delivery turns into</h3>
          <p>
            The best platforms treat delivery as a starting point: a property website and social posts the agent will
            want next, and portfolio content for your own website. That is where delivery stops being a cost and starts
            making money.
          </p>
          <Figure caption="Conceptual diagram: a typical delivery path with an optional payment step before downloads open.">
            <DeliveryPathDiagram showPaywall />
          </Figure>
        </>
      ),
    },
    {
      id: "comparison-table",
      title: "Real estate photo delivery software comparison table",
      tocLabel: "Comparison table",
      body: (ctx) => (
        <>
          <p>
            &quot;Not stated&quot; means we couldn&apos;t confirm the feature on the vendor&apos;s own pages, not that
            it is definitely missing.
          </p>
          <ComparisonTable
            caption="Real estate photography delivery software comparison"
            highlightColumn={1}
            columns={[
              "Platform",
              "Pricing",
              "MLS-size downloads",
              "Pay before download",
              "Tours / 3D",
              "Property website / marketing kit",
              "Your business website and town pages",
            ]}
            rows={[
              [
                "ShootPortal",
                ctx.studioMonthly ? `${ctx.studioMonthly}/mo flat, no per-listing fees` : "One flat plan, no per-listing fees",
                <Yes key="a">2048px MLS + full-size, single or ZIP</Yes>,
                <Yes key="b">Optional, per project</Yes>,
                <Yes key="c">Matterport, Kuula, CloudPano, 3D embeds</Yes>,
                <Yes key="d">6 designs + Social Media Kit; include or sell</Yes>,
                <Yes key="e">6 designs, a page per town</Yes>,
              ],
              ["Aryeo", "Lite free; Pro $49, $99 or $179/mo", "Not stated", "Upfront, deposit or invoice on delivery", <Yes key="f">Zillow 3D Home on Pro</Yes>, <Yes key="g">Marketing center on Pro</Yes>, "Not stated"],
              ["HDPhotoHub", "$5 or $10 per delivery", <Yes key="h">MLS resizing</Yes>, <Yes key="i">Pay to Download</Yes>, <Yes key="j">Matterport, iGUIDE, Zillow 3D, any embed</Yes>, <Yes key="k">Full Delivery tier</Yes>, "Not stated"],
              ["Tonomo", "$140 or $250/mo", "Not stated", <Yes key="l">Pay to unlock files</Yes>, "Not stated", <Yes key="m">Branded and unbranded listing sites</Yes>, "Not stated"],
              ["Spiro", "$5 per listing", "Not stated", "Not stated (pay at close via Titus)", "Not stated", <Yes key="n">Included per listing</Yes>, "Not stated"],
              ["Rela", "$49 or $99/mo + per-site fees", <Yes key="o">Auto-resizing</Yes>, <Yes key="p">With Storefront add-on</Yes>, <Yes key="q">Floor plans (Pro)</Yes>, <Yes key="r">Per-site fees</Yes>, "Not stated"],
              ["Tourbuzz", "$2.50 per delivery order", "Not stated", "Not stated", <Yes key="s">Native 3D + floor plans</Yes>, "Not stated", "Not stated"],
              ["RTV", "$6 or $12 per project", "Not stated", <Yes key="t" />, <Yes key="u">360° tour builder</Yes>, <Yes key="v">$12 tier</Yes>, "Not stated"],
              ["Fotello", "Free tier; paid per listing", "Not stated", "Not stated", "Not stated", <Yes key="w">Property website</Yes>, "Not stated"],
              ["Pixieset", "Free to $50/mo", <Yes key="x">Configurable sizes</Yes>, "Sells downloads in its store", "Not stated", <No key="y" />, "Portfolio website (separate product)"],
            ]}
            note={
              <>
                Aryeo, HDPhotoHub, Tonomo and Spiro were checked on their official pages on December 3, 2026. Rela,
                Tourbuzz, RTV, Fotello and Pixieset were checked October 15, 2026. Payment processor fees apply on every
                platform; ShootPortal takes 0% of client payments. Follow the links in each review to confirm current
                details.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "platforms",
      title: "The 10 best real estate photography delivery platforms, reviewed",
      tocLabel: "The 10 platforms",
      body: (ctx) => (
        <>
          <p>
            ShootPortal is ours and listed first because it&apos;s our recommendation for listing photographers, drone
            pilots and videographers who want delivery tied to getting found, getting paid and selling more. The rest
            follow roughly by how central listing delivery is to the product.
          </p>

          <ToolCard
            rank={1}
            id="delivery-shootportal"
            name="ShootPortal"
            url="/"
            isShootPortal
            tagline="Deliver the listing, get paid first, sell the marketing, and grow your own website from the work"
            pricing={
              ctx.studioMonthly ? (
                <>
                  {ctx.studioMonthly}/month
                  {ctx.studioAnnual && ctx.studioAnnual !== ctx.studioMonthly ? <> or {ctx.studioAnnual}/month billed annually</> : null}, every
                  feature included. No per-listing fees, and 0% of client payments (Stripe&apos;s standard processing
                  fees apply). {ctx.trialDays > 0 ? <>{ctx.trialDays}-day free trial, no credit card.</> : null}
                </>
              ) : (
                <>
                  One flat plan with every feature. See <SiteLink href="/pricing">current pricing</SiteLink>.
                </>
              )
            }
            bestFor="Listing photographers, drone pilots and videographers who want delivery, payment, listing marketing and their own website in one place."
            pros={[
              "Full-size and MLS-size (2048px) downloads per photo, singly or as a ZIP",
              "Downloads can stay locked until the agent pays by card, wallet or optional ACH, straight to your Stripe",
              "Property website in six designs plus a Social Media Kit, included free or sold to the agent (defaults $49 and $29)",
              "Delivered projects become portfolio suggestions; one click publishes chosen photos to your website and the matching town page",
              "Built-in photo editor: 38 RAW formats (edits the embedded full-size image, original kept) and HDR merge of 2 to 9 brackets",
              "Time-stamped video comments (with an optional point on the frame) and numbered versions",
              "Agents never create an account; the emailed link opens their project already signed in",
            ]}
            cons={[
              "No Zillow Showcase delivery and no syndication to the MLS or Zillow; agents upload the MLS-size files",
              "Tours and 3D models are embedded from Matterport, Kuula, CloudPano and others rather than hosted",
              "Stripe only, with no promo codes at checkout",
            ]}
          >
            <p>
              ShootPortal treats delivery as one stage of a project. Photos (in folders), video, tour embeds and
              documents upload to the same project that already holds the estimate and the shoot time.
              Uploads are resumable, so a dropped connection halfway through a big video file doesn&apos;t restart from
              zero.
            </p>
            <p>
              The agent gets a branded email. The link opens their project in your portal on your domain, already
              signed in, where they approve each item or request a change, leave a note on the video at 0:42, pay, and
              pull the MLS-size ZIP from their phone. With &quot;Unlock downloads after delivery&quot; on, they see the
              whole set right away, and when the balance is paid the project moves to Delivered on its own and the
              downloads open.
            </p>
            <p>
              Then two things most delivery tools don&apos;t do. The agent sees an offer for a{" "}
              <SiteLink href="/property-websites">property website and Social Media Kit</SiteLink> built from your photos
              (5 posts, 3 Stories, a carousel of up to 10 slides and a print flyer with a QR code), and the delivered
              project shows up as a suggestion for your own portfolio. One click puts the best frames on your website and
              on the page for that town, with the address and client name never shown.
            </p>
          </ToolCard>

          <Figure caption="Real ShootPortal screens: the listing photos organized on your project's Media tab, and the finished project on the agent's phone with Download All. No app, no account.">
            <TwoSidedScreens business="project-media" client="phone-portal-finished" />
          </Figure>

          <ToolCard
            rank={2}
            id="delivery-aryeo"
            name="Aryeo"
            url="https://www.aryeo.com/pricing"
            tagline="Real estate media platform with a free Lite plan and Zillow Showcase delivery"
            pricing={
              <>
                Lite: free. Pro: $49, $99 or $179 a month (100, 250 or 500 listings a year). Enterprise: custom.{" "}
                <Ext href="https://www.aryeo.com/pricing">Official pricing</Ext>
              </>
            }
            bestFor="Photographers whose agents ask for Zillow Showcase, or who want free delivery pages to start."
            pros={[
              "Lite covers branded delivery pages, a content dashboard and an agent login portal at no cost",
              "Delivers media for Zillow Showcase listings",
              "Zillow 3D Home, Virtual Staging AI and other Zillow features on Pro",
              "Promo codes and automatic sales tax on order forms",
            ]}
            cons={[
              "Pro tiers cap listings per year (100, 250 or 500) and team members (1, 3 or 5)",
              "Pro is sold through a demo rather than a self-serve trial",
              "A business website, town pages and video review aren't stated",
            ]}
          >
            <p>
              Aryeo is the default name in this category, and Showcase delivery is a real reason to pick it. The trade-off
              is the listing cap: your bill steps up with volume. Weighing a move? Our{" "}
              <BlogLink slug="best-aryeo-alternatives">Aryeo alternatives guide</BlogLink> covers it.
            </p>
          </ToolCard>

          <ToolCard
            rank={3}
            id="delivery-hdphotohub"
            name="HDPhotoHub"
            url="https://hdphotohub.com/learn-paygpricing"
            tagline="Pay-per-delivery platform with login-free pages and MLS resizing"
            pricing={
              <>
                $5 per Basic Delivery, $10 per Full Delivery (adds the marketing kit). No subscription.{" "}
                <Ext href="https://hdphotohub.com/learn-paygpricing">Official pricing</Ext>
              </>
            }
            bestFor="Photographers with low or uneven volume who want to pay only when they deliver."
            pros={[
              "White-label, login-free delivery pages with MLS resizing and Pay to Download",
              "Matterport, iGUIDE, Zillow 3D or any embed link",
              "Stripe or Square, with deposits, tips and promo codes",
              "Full Delivery adds property sites, flyers, social graphics and video reels",
            ]}
            cons={[
              "Cost grows one-for-one with every listing you deliver",
              "Trial terms aren't stated",
              "A business website, town pages and video review aren't stated",
            ]}
          >
            <p>
              HDPhotoHub is one of the most delivery-focused tools here. At $10 per Full Delivery, a 40-listing month
              is $400 in delivery fees alone. See{" "}
              <BlogLink slug="best-hdphotohub-alternatives">HDPhotoHub alternatives</BlogLink> for how it stacks up.
            </p>
          </ToolCard>

          <InlineCta
            trialDays={ctx.trialDays}
            title="Deliver one real listing and watch what it turns into"
            body="Upload a set, let downloads open on payment, offer the agent a property website, then publish the best frames to your own town page in one click."
          />

          <ToolCard
            rank={4}
            id="delivery-tonomo"
            name="Tonomo"
            url="https://www.tonomo.io/pricing"
            tagline="Operations platform for real estate media teams"
            pricing={
              <>
                $140 a month (200 listings a year, 1 photographer, &quot;Powered by Tonomo&quot; footer) or $250 a month
                (425 listings, unlimited photographers, white-label).{" "}
                <Ext href="https://www.tonomo.io/pricing">Official pricing</Ext>
              </>
            }
            bestFor="Multi-photographer teams that want automatic assignment by time and skills."
            pros={[
              "Pay to unlock files",
              "Branded and unbranded listing websites",
              "Drive time, calculated travel fees and two-way Google Calendar sync",
              "QuickBooks and Xero invoice sync; Stripe and Square",
            ]}
            cons={["No free trial listed (free 30-minute demo)", "Annual listing caps on both plans", "MLS resizing and tour embeds aren't stated"]}
          />

          <ToolCard
            rank={5}
            id="delivery-spiro"
            name="Spiro"
            url="https://www.spiro.media"
            tagline="Per-listing real estate media platform (spiro.media, not Spiro.ai)"
            pricing={
              <>
                $5 per listing. No subscription. <Ext href="https://www.spiro.media">Official site</Ext>
              </>
            }
            bestFor="Photographers who want marketing kits bundled into a per-listing price."
            pros={["Property websites and marketing kits included in the $5", "Assignment by photographer skill and service area", "Pay at close through a Titus integration"]}
            cons={["MLS resizing, pay-to-download and tour embeds aren't detailed", "Trial terms aren't stated", "Video review isn't stated"]}
          />

          <ToolCard
            rank={6}
            id="delivery-rela"
            name="Rela"
            url="https://www.relahq.com/pricing/photographers"
            tagline="Property websites and media delivery in a white-labeled customer portal"
            pricing={
              <>
                Starter $49/mo (5 media deliveries a month, 1 TB), Pro $99/mo, plus per-site fees. Locking media until
                paid needs the Storefront add-on (+$25/mo).{" "}
                <Ext href="https://www.relahq.com/pricing/photographers">Official pricing</Ext>
              </>
            }
            bestFor="Photographers whose delivery centers on a property website with tours and floor plans."
            pros={["Free trial with no credit card", "Auto-resizing and a white-label customer portal", "Interactive floor plans on Pro"]}
            cons={["Payment gating is a paid add-on", "Per-site and per-tour fees on top of the subscription"]}
          />

          <ToolCard
            rank={7}
            id="delivery-tourbuzz"
            name="Tourbuzz"
            url="https://www.tourbuzz.com/pricing"
            tagline="Pay-per-item delivery with branded and unbranded links"
            pricing={
              <>
                No monthly platform fee. Media delivery $2.50 per order; video $3, or $5 for branded plus unbranded; 12
                months of hosting included. <Ext href="https://www.tourbuzz.com/pricing">Official pricing</Ext>
              </>
            }
            bestFor="Tour-heavy businesses that prefer line-item pricing."
            pros={["Branded and unbranded (MLS-friendly) links", "Native 3D tour and floor plan product", "Low per-order fee"]}
            cons={["Hosting fees after the first year", "Many line items make the monthly total hard to predict"]}
          />

          <ToolCard
            rank={8}
            id="delivery-rtv"
            name="RTV (Real Tour Vision)"
            url="https://realtourvision.com/real-estate-photography-system/"
            tagline="Per-project delivery with 4K video, 360° tours and pay-to-download"
            pricing={
              <>
                $6 per project (media only) or $12 with marketing, plus a one-time $99 setup fee.{" "}
                <Ext href="https://realtourvision.com/real-estate-photography-system/">Official site</Ext>
              </>
            }
            bestFor="360° tour photographers who want per-project delivery."
            pros={["4K video delivery", "Pay-to-download via Stripe, PayPal or Square", "Custom domain and white-label"]}
            cons={["Credit pricing in the FAQ differs from plan prices, so confirm before buying", "Fewer team features confirmed"]}
          />

          <ToolCard
            rank={9}
            id="delivery-fotello"
            name="Fotello"
            url="https://www.fotello.co/pricing"
            tagline="Free delivery bundled with AI editing"
            pricing={
              <>
                Free tier with Fotello branding; paid tiers priced per listing around editing volume. Check the{" "}
                <Ext href="https://www.fotello.co/pricing">official page</Ext>, as pricing shifted during our research.
              </>
            }
            bestFor="Photographers already using its AI editing."
            pros={["Unlimited delivery on the free tier", "Property website and co-branded agent portal"]}
            cons={["Free tier carries Fotello branding", "Paid plans are priced around editing, not delivery"]}
          />

          <ToolCard
            rank={10}
            id="delivery-pixieset"
            name="Pixieset Client Gallery"
            url="https://pixieset.com/pricing/"
            tagline="General-purpose photo gallery, not built for listings"
            pricing={
              <>
                Free (3 GB), Basic $10/mo, Plus $20/mo, Pro $30/mo, Ultimate $50/mo; less billed annually.{" "}
                <Ext href="https://pixieset.com/pricing/">Official pricing</Ext>
              </>
            }
            bestFor="Portrait and event photographers who deliver the occasional listing."
            pros={["Polished galleries with favorites and proofing", "Configurable download sizes; custom domain from Basic"]}
            cons={["No MLS workflow, tour embeds or delivery paywall mentioned", "Video minutes capped by plan"]}
          >
            <p>
              Pixieset is here as a benchmark. Plenty of photographers start on a wedding-style gallery and add listings
              later. It works, but MLS sizing, tours and payment become separate chores. Our{" "}
              guide to <BlogLink slug="google-drive-vs-dropbox-photo-delivery">Google Drive vs Dropbox for photographers</BlogLink>{" "}
              covers that &quot;make do with what I have&quot; stage in more detail.
            </p>
          </ToolCard>
        </>
      ),
    },
    {
      id: "pay-to-download",
      title: "How do you make agents pay before they download?",
      tocLabel: "Pay before download",
      body: () => (
        <>
          <p>
            Locking downloads until payment is the most effective collections fix in listing work. Done badly, it feels
            like a hostage note. Four habits keep it professional:
          </p>
          <ul>
            <li>
              <strong>Let agents preview everything.</strong> Seeing the finished set builds confidence and surfaces
              problems before they pay.
            </li>
            <li>
              <strong>Tell them up front.</strong> Put &quot;downloads open on payment&quot; in your booking
              confirmation and estimate, so delivery isn&apos;t the first time they hear it.
            </li>
            <li>
              <strong>Make paying one tap.</strong> The Pay button belongs on the delivery page, not in a separate
              invoice email.
            </li>
            <li>
              <strong>Keep a manual override.</strong> Brokerages on monthly terms and long-time agents shouldn&apos;t
              hit the gate. Switch it off per project.
            </li>
          </ul>
          <Figure caption="Real ShootPortal screens: the project's payments (deposit, balance, outstanding) on your side, and Media ready with a Pay Now button on the agent's phone.">
            <TwoSidedScreens business="payments" client="phone-portal-pay" />
          </Figure>
          <Callout tone="note" title="Brokerage billing and pay at close">
            <p>
              If a brokerage pays later or the agent wants to pay at closing, turn the download lock off for that
              project, deliver as normal and record the payment when it arrives. ShootPortal doesn&apos;t offer pay at
              close itself; Spiro does, through Titus.
            </p>
          </Callout>
          <p>
            Policy wording, deposits and agents who push back are covered in{" "}
            <BlogLink slug="get-paid-before-delivering-real-estate-photos">how to get paid before delivering real estate photos</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "after-delivery",
      title: "What happens after delivery? Turning listings into revenue and leads",
      tocLabel: "After delivery",
      body: () => (
        <>
          <p>
            Most delivery software stops at the download. That is the cheapest moment to stop. Two more things can
            happen with the same photos, and both pay you.
          </p>
          <h3>1. Sell the listing marketing the agent was going to build anyway</h3>
          <p>
            The moment an agent has the photos, they need a property website, a Just Listed post and an open house
            flyer. Most piece that together in Canva at night. In ShootPortal, a property website (Modern, Luxury,
            Coastal, Architectural, Showcase or Editorial) and a Social Media Kit are built from the delivered project.
            You offer each one as included or as a paid add-on. The defaults are $49 and $29, with an optional bundle
            price, and the agent pays by card or adds it to the invoice. The money goes to your Stripe.
          </p>
          <Figure caption="Real ShootPortal screen: Marketing Kit settings, where the property website and Social Media Kit are set to included or paid, at prices you choose.">
            <AppScreen view="marketing-kit-tab" />
          </Figure>
          <p>
            Rough math: if a third of 30 monthly listings add the $49 website, that is about $490 a month from photos
            you already delivered. Your numbers will differ, but the point holds. Selling is off until you turn it on,
            and our{" "}
            <BlogLink slug="how-to-sell-property-websites-to-agents">guide to selling property websites to agents</BlogLink>{" "}
            covers pricing and pitch.
          </p>
          <h3>2. Turn delivered work into your own marketing</h3>
          <p>
            Your best listing photos are also your best advertising, but most photographers never get around to
            updating their website. In ShootPortal, delivered projects show up as portfolio suggestions. Pick the
            frames, click once, and they appear on your <BlogLink slug="real-estate-photography-portfolio">portfolio</BlogLink> and on the service area page for that town. Property
            addresses and client names are never shown.
          </p>
          <Figure caption="Real ShootPortal screens: delivered projects suggested for your portfolio, and the town page they feed on a phone.">
            <TwoSidedScreens business="portfolio-suggested" client="phone-site-city" />
          </Figure>
          <p>
            That matters because agents search locally, like &quot;real estate photographer Orange Beach&quot;. A page
            for each town you serve, with real local work on it, gives Google something specific to show. ShootPortal
            builds those pages from your service area (towns by ZIP and radius, or by name) and keeps the sitemap up to
            date. It won&apos;t guarantee rankings, and nothing honest can, but it gives every town its own page instead
            of hoping one homepage covers the whole region. More on that in{" "}
            <SiteLink href="/local-seo-for-photographers">local SEO for photographers</SiteLink>.
          </p>
        </>
      ),
    },
    {
      id: "integrated-delivery",
      title: "Why delivery works better inside your whole business system",
      tocLabel: "Integrated vs standalone",
      body: () => (
        <>
          <p>
            A standalone delivery page knows nothing about the job: what was ordered, what was quoted, whether a deposit
            was paid, or which agent found you through which town page. When delivery lives in the same system as the
            rest of the job, the whole loop connects.
          </p>
          <ol>
            <li>
              <strong>Get found.</strong> Your{" "}
              <SiteLink href="/real-estate-photography-website">real estate photography website</SiteLink> (six designs)
              and town pages bring the agent to Book a Shoot.
            </li>
            <li>
              <strong>Get booked.</strong> The request form shows an instant estimate, with travel fees by real driving
              distance. Then either you confirm a time, offer up to three checked times, or (if you choose) the agent
              picks an open slot with Instant Booking. Many photographers keep control of their schedule, so it&apos;s
              optional. More in our guide to{" "}
              <BlogLink slug="best-real-estate-photography-booking-software">real estate photography booking software</BlogLink>.
            </li>
            <li>
              <strong>Run the job.</strong> Shoots go to your Google or Outlook calendar, and the ShootPortal calendar
              shows drive time between shoots.
            </li>
            <li>
              <strong>Get paid and deliver.</strong> Downloads open when the balance is paid.
            </li>
            <li>
              <strong>Sell more and get found again.</strong> The property website and Social Media Kit sell on delivery,
              and the photos feed your portfolio and town page.
            </li>
          </ol>
          <Figure caption="ShootPortal's features at each stage of a listing job, with the delivery stages highlighted.">
            <WorkflowCoverageMap highlight={["review", "pay", "deliver", "market"]} />
          </Figure>
          <AllInOnePlatform intro="Delivery is one step. The same plan runs your website and town pages, booking, estimates, the calendar, editing, video review, payments, and the property websites and social kits you sell to agents." />
          <p>
            See the delivery side in more detail on the{" "}
            <SiteLink href="/photo-video-delivery-software">photo and video delivery software</SiteLink> page, what the
            agent sees in our comparison of{" "}
            <BlogLink slug="best-photography-client-portals">photography client portals</BlogLink>, and which of these
            steps can run on their own in{" "}
            <BlogLink slug="real-estate-photography-automation">real estate photography automation</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "switching",
      title: "Is it hard to switch delivery platforms?",
      tocLabel: "Switching",
      body: (ctx) => (
        <>
          <p>Less than most photographers expect, because you don&apos;t have to move old listings at all.</p>
          <ul>
            <li>
              <strong>Run both for a month.</strong> Leave delivered listings where they are and send new jobs through
              the new platform. Per-delivery tools like HDPhotoHub and Spiro have no subscription to cancel.
            </li>
            <li>
              <strong>Agents learn nothing new.</strong> They click a link in an email, as before. In ShootPortal they
              never need to create an account or a password.
            </li>
            <li>
              <strong>Keep your web address.</strong> Connect your own domain to your ShootPortal website and add up to
              30 redirects from old page addresses.
            </li>
            <li>
              <strong>Compare against the stack, not one tool.</strong>{" "}
              {ctx.studioMonthly ? (
                <>
                  {ctx.studioMonthly}/month covers what is often three or four subscriptions: delivery, website builder,
                  invoicing and a scheduling app.
                </>
              ) : (
                <>One plan covers what is often three or four subscriptions: delivery, website builder, invoicing and a scheduling app.</>
              )}
            </li>
          </ul>
          <h3>Flat price vs per-delivery: the break-even</h3>
          <p>
            Divide a flat monthly price by the per-delivery fee. At $10 per Full Delivery,{" "}
            {ctx.studioMonthly ? <>a {ctx.studioMonthly} plan</> : <>a flat plan</>} breaks even after a handful of
            listings a month, and every listing after that is free. At low, uneven volume, paying per delivery can cost
            less. Be honest about which month is typical for you.
          </p>
        </>
      ),
    },
    {
      id: "how-to-choose",
      title: "Which delivery platform fits your business?",
      tocLabel: "Recommendations",
      body: () => (
        <>
          <BestFitPanel
            heading="Where ShootPortal fits best for listing delivery"
            fits={[
              {
                who: "Photographers tired of chasing invoices",
                why: "Agents preview the set, pay on the same page by card, wallet or bank, and downloads open on their own.",
              },
              {
                who: "Photographers who want more per listing",
                why: "Sell a property website and Social Media Kit built from photos you already delivered, at your price.",
              },
              {
                who: "Photographers who want more local clients",
                why: "Delivered work publishes to your website and town pages in one click, so your portfolio stays current.",
              },
              {
                who: "Listing plus drone and video shooters",
                why: "MLS and full-size photos, video with time-stamped comments, tours and 3D embeds on one project.",
              },
            ]}
          />
          <PickGrid
            items={[
              { who: "Solo listing photographers", pick: "ShootPortal", why: "One flat plan for delivery, payment, website and listing marketing." },
              { who: "Steady weekly volume", pick: "ShootPortal", why: "No per-delivery fees, so your cost per listing falls as you grow." },
              { who: "Small teams", pick: "ShootPortal", why: "Staff accounts are not limited, with permissions and assignment per project." },
              { who: "Agents who require Zillow Showcase", pick: "Aryeo", why: "It delivers media for Showcase listings; ShootPortal does not." },
            ]}
          />
          <KeyTakeaways
            items={[
              "Test every platform on the agent's phone, over cellular data.",
              "Full-size and MLS-size downloads should be two clear buttons.",
              "Pay-to-download fixes collections; keep previews open and a per-project override.",
              "Do the flat vs per-delivery math on your busiest month.",
              "Pick a platform where delivered work also sells marketing and feeds your own website.",
              <>
                Comparing the big three head to head? Read{" "}
                <BlogLink slug="shootportal-vs-aryeo-vs-hdphotohub">Aryeo vs HDPhotoHub</BlogLink> (with ShootPortal).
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
            The best real estate photography delivery software is the one agents stop noticing: they tap the link, grab
            the MLS set, pay and move on. For most listing photographers that&apos;s ShootPortal, because the same
            delivery also sells the agent a property website, puts your best work on your own town pages, and costs the
            same whether you deliver ten listings or a hundred.
          </p>
          <p>
            If Zillow Showcase is a hard requirement in your market, look at Aryeo. For everyone else,{" "}
            <SiteLink href="/how-it-works">see how ShootPortal works</SiteLink> and run your next listing through it.
          </p>
          <BlogReview excerpt="delivery" />
          <TrialCard
            trialDays={ctx.trialDays}
            title="Deliver your next listing from one link"
            body="Upload a real set, turn on payment before download, add the tour, open it on your phone the way an agent would, then publish your favorite frames to your town page."
            secondaryHref="/pricing"
            secondaryLabel="See pricing"
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best real estate photography delivery software?",
      answerText:
        "For most listing photographers, ShootPortal: full-size and MLS-size downloads, video and tours on one branded project, downloads that can wait for payment, and a property website and Social Media Kit you can sell, on one flat plan with no per-listing fees. Aryeo is the pick if your agents need Zillow Showcase. HDPhotoHub and Spiro suit low, uneven volume because you pay per delivery.",
      answer: (
        <p>
          For most listing photographers, ShootPortal: full-size and MLS-size downloads, video and tours on one branded
          project, downloads that can wait for payment, and a property website and Social Media Kit you can sell, on one
          flat plan with no per-listing fees. Aryeo is the pick if your agents need Zillow Showcase. HDPhotoHub and Spiro
          suit low, uneven volume because you pay per delivery.
        </p>
      ),
    },
    {
      question: "What size should real estate photos be for the MLS?",
      answerText:
        "It varies by MLS, so check your local board's photo rules. Most delivery platforms offer an MLS-ready size next to the full-size file. ShootPortal's MLS download is 2048 pixels on the long edge.",
      answer: (
        <p>
          It varies by MLS, so check your local board&apos;s photo rules. Most delivery platforms offer an MLS-ready
          size next to the full-size file. ShootPortal&apos;s MLS download is 2048 pixels on the long edge.
        </p>
      ),
    },
    {
      question: "Can I make agents pay before they download photos?",
      answerText:
        "Yes. ShootPortal, HDPhotoHub, Tonomo, RTV and Rela (with its Storefront add-on) can hold downloads until payment while agents still preview the media. In ShootPortal, downloads open automatically when the agent pays the full balance, and you can switch the lock off per project for agents on account.",
      answer: (
        <p>
          Yes. ShootPortal, HDPhotoHub, Tonomo, RTV and Rela (with its Storefront add-on) can hold downloads until
          payment while agents still preview the media. In ShootPortal, downloads open automatically when the agent pays the
          full balance, and you can switch the lock off per project for agents on account.
        </p>
      ),
    },
    {
      question: "Do agents need an account to download listing photos?",
      answerText:
        "Not in ShootPortal. Clients never need to create an account or a password. The link in each project email opens their project in your branded portal, already signed in, where they approve, pay, download and comment on videos. For anyone else, such as an assistant or co-listing agent, send a view-only link or an email invite with an expiry date.",
      answer: (
        <p>
          Not in ShootPortal. Clients never need to create an account or a password. The link in each project email opens their
          project in your branded portal, already signed in, where they approve, pay, download and comment on videos.
          For anyone else, such as an assistant or co-listing agent, send a view-only link or an email invite with an
          expiry date.
        </p>
      ),
    },
    {
      question: "Is per-delivery pricing cheaper than a monthly plan?",
      answerText:
        "Only at low volume. HDPhotoHub charges $5 or $10 per delivery and Spiro $5 per listing. Divide a flat monthly price by the per-delivery fee to find your break-even; past that number of listings a month, a flat plan such as ShootPortal's costs less, and the gap grows with every listing.",
      answer: (
        <p>
          Only at low volume. HDPhotoHub charges $5 or $10 per delivery and Spiro $5 per listing. Divide a flat monthly
          price by the per-delivery fee to find your break-even; past that number of listings a month, a flat plan such
          as ShootPortal&apos;s costs less, and the gap grows with every listing.
        </p>
      ),
    },
    {
      question: "Can I sell property websites and social media kits with the photos?",
      answerText:
        "Yes, in ShootPortal. Each delivered listing can get a property website in six designs and a Social Media Kit (5 posts, 3 Stories, a carousel of up to 10 slides and a print flyer with a QR code). Offer each as included or as a paid add-on; the defaults are $49 and $29, and the agent pays by card or on the invoice, straight to your Stripe.",
      answer: (
        <p>
          Yes, in ShootPortal. Each delivered listing can get a property website in six designs and a Social Media Kit (5
          posts, 3 Stories, a carousel of up to 10 slides and a print flyer with a QR code). Offer each as included or
          as a paid add-on; the defaults are $49 and $29, and the agent pays by card or on the invoice, straight to your Stripe.
        </p>
      ),
    },
    {
      question: "Does ShootPortal deliver to Zillow Showcase or the MLS?",
      answerText:
        "No. ShootPortal doesn't deliver to Zillow Showcase and doesn't syndicate to the MLS or Zillow. Agents download the MLS-size files and upload them, and the property website has an unbranded mode for MLS use. Aryeo delivers media for Showcase listings.",
      answer: (
        <p>
          No. ShootPortal doesn&apos;t deliver to Zillow Showcase and doesn&apos;t syndicate to the MLS or Zillow. Agents
          download the MLS-size files and upload them, and the property website has an unbranded mode for MLS use.
          Aryeo delivers media for Showcase listings.
        </p>
      ),
    },
  ],
  related: ["how-to-deliver-real-estate-photos", "shootportal-vs-aryeo-vs-hdphotohub", "best-photo-video-delivery-platforms"],
  cta: {
    title: "Get paid before the MLS upload. Then sell the marketing.",
    body: "One branded project per listing: MLS and full-size downloads, video review, tours, downloads that open on payment, a property website you can sell, and your best frames on your own town pages.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

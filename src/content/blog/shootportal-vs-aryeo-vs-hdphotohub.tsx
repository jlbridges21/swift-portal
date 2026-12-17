import type { BlogArticle, BlogRenderContext } from "@/lib/blog/types";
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
  Yes,
} from "@/components/blog/article-parts";
import { BookingFlowDiagram } from "@/components/blog/diagrams";
import { BestFitPanel, BlogReview, ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { ProductPreview } from "@/components/blog/product-preview";
import { AllInOnePlatform, AppScreen, TwoSidedScreens } from "@/components/blog/app-screen";

/** Parses "$59" to 59 so the annual-cost row tracks live pricing. Null when unavailable. */
function monthlyPrice(ctx: BlogRenderContext): number | null {
  if (!ctx.studioMonthly) return null;
  const n = Number(ctx.studioMonthly.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : null;
}

const usd = (n: number) => `$${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

export const article: BlogArticle = {
  slug: "shootportal-vs-aryeo-vs-hdphotohub",
  title: "Aryeo vs HDPhotoHub vs ShootPortal: Which Is Best for Real Estate Photographers?",
  seoTitle: "Aryeo vs HDPhotoHub: Pricing and Features (+ ShootPortal)",
  description:
    "Aryeo Pro costs $49 to $179 a month with listing caps; HDPhotoHub charges $5 or $10 per delivery. See both priced at 100 to 500 listings, next to ShootPortal.",
  excerpt:
    "Three platforms, three pricing models. Aryeo, HDPhotoHub and ShootPortal compared on price, getting found, booking and drive time, delivery, video review and listing marketing, including where each one wins.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2026-10-15",
  updatedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-03",
  primaryKeyword: "Aryeo vs HDPhotoHub",
  secondaryKeywords: [
    "HDPhotoHub vs Aryeo",
    "ShootPortal vs Aryeo",
    "ShootPortal vs HDPhotoHub",
    "real estate photography software comparison",
    "Aryeo pricing",
    "HDPhotoHub pricing",
    "real estate photography website",
    "online booking for photographers",
    "property website for listings",
  ],
  readingMinutes: 17,
  cover: { variant: "versus", label: "Head to Head", alt: "Illustration of three software panels facing off on a dark indigo background" },
  disclosure: true,
  quickAnswer: {
    heading: "The short answer",
    points: [
      <>
        <strong>Aryeo vs HDPhotoHub comes down to how you want to pay.</strong> Aryeo is free on Lite, then $49 to $179
        a month with listing and seat caps, and it delivers for Zillow Showcase. HDPhotoHub has no subscription: $5 or
        $10 per delivery, with an unlimited team.
      </>,
      <>
        <strong>ShootPortal</strong> (our product) is our pick of the three. One flat price with no listing caps, and
        it&apos;s the only one that states a business website, a page for each town you serve and an SEO dashboard.
      </>,
      <>
        <strong>Booking on your terms.</strong> ShootPortal&apos;s Instant Booking is optional and allows for real drive
        time between shoots; travel fees are by driving distance. HDPhotoHub&apos;s scheduling also weighs drive time;
        Aryeo doesn&apos;t state it.
      </>,
      <>
        <strong>On cost:</strong> per-delivery pricing is cheapest at low volume. A flat plan pulls ahead as you grow,
        and further when it replaces your website builder and video review tool.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Aryeo vs HDPhotoHub</strong> comes down to how you want to pay: Aryeo has a free Lite plan and Pro tiers
        at $49 to $179 a month with listing and team caps, plus Zillow Showcase delivery, while HDPhotoHub has no
        subscription and charges $5 or $10 per delivery with an unlimited team. ShootPortal, our product, is a third
        option at one flat price that also runs your website, booking and video review.
      </p>
      <p>
        Put side by side, they are three different ideas of what the software is for. Aryeo is a listing storefront
        with deep Zillow ties. HDPhotoHub is a pay-as-you-go listing platform with marketing built in. ShootPortal runs the whole business,
        from the website and town pages that bring agents in, to the property website you sell them after delivery.
      </p>
      <p>
        I&apos;m Jackson, a real estate and drone photographer on the Gulf Coast, and I make ShootPortal, so I&apos;ve
        tried to be specific. This comparison goes dimension by dimension: pricing, getting found, booking and drive
        time, clients, delivery and payments, video review, marketing, team and branding. Competitor facts come from
        Aryeo&apos;s and HDPhotoHub&apos;s official pages, checked December 3, 2026. &quot;Not stated&quot; means the
        vendor doesn&apos;t say, not that the feature is missing.
      </p>
    </>
  ),
  sections: [
    {
      id: "at-a-glance",
      title: "Aryeo, HDPhotoHub and ShootPortal at a glance",
      tocLabel: "At a glance",
      body: () => (
        <>
          <h3>Aryeo: the Zillow-connected storefront</h3>
          <p>
            Aryeo has a free Lite plan for delivery pages and an agent login, and paid Pro tiers for scheduling,
            invoicing and marketing. It connects to Zillow, including delivery for Zillow Showcase listings, and lists
            Zillow 3D Home and Virtual Staging AI on Pro.
          </p>
          <h3>HDPhotoHub: pay per delivery, marketing kit optional</h3>
          <p>
            HDPhotoHub has no subscription. You <BlogLink slug="hdphotohub-pricing">pay per delivery</BlogLink>, and the Full Delivery tier adds property sites,
            flyers, social graphics, reels and a weekly traffic report. Teams are unlimited at no extra cost.
          </p>
          <h3>ShootPortal: the whole business, one flat plan</h3>
          <p>
            Agents find you on your website or your page for their town and request a shoot. They see an instant
            estimate with a travel fee by driving distance, and, if you allow it, pick an open time that already accounts
            for the drive between shoots. After the shoot you polish finals in the built-in editor, collect time-stamped video
            feedback, get paid into your own Stripe and deliver. Then ShootPortal builds a property website
            and social kit for the listing, which you include or sell.
          </p>
        </>
      ),
    },
    {
      id: "aryeo-pricing",
      title: "Aryeo pricing",
      tocLabel: "Aryeo pricing",
      body: () => (
        <>
          <p>
            <BlogLink slug="aryeo-pricing">Aryeo prices by tier</BlogLink>, and each Pro tier caps listings per year and team members. From{" "}
            <Ext href="https://www.aryeo.com/pricing">Aryeo&apos;s official pricing page</Ext>:
          </p>
          <ComparisonTable
            caption="Aryeo pricing, from its official pricing page"
            columns={["Plan", "Price", "Listings per year", "Team members"]}
            rows={[
              ["Lite", "Free (delivery pages and an agent login)", "Not stated", "Not stated"],
              ["Pro", "$49/month", "100", "1"],
              ["Pro", "$99/month", "250", "3"],
              ["Pro", "$179/month", "500", "5"],
              ["Enterprise", "Custom", "Custom", "Custom"],
            ]}
            note="Checked December 3, 2026. Pro is sold through a demo. Payment processing fees are separate."
          />
          <p>
            Scheduling, invoicing and the marketing center sit on Pro, along with Zillow features such as Zillow 3D Home
            and Virtual Staging AI. Aryeo also lists the Aryeo Go app on Pro and a branded app as a $179/month add-on.
            If you outgrow a tier&apos;s listing or seat cap, the next tier is the next price.
          </p>
        </>
      ),
    },
    {
      id: "hdphotohub-pricing",
      title: "HDPhotoHub pricing",
      tocLabel: "HDPhotoHub pricing",
      body: () => (
        <>
          <p>
            HDPhotoHub has no subscription. Its{" "}
            <Ext href="https://hdphotohub.com/learn-paygpricing">pay-as-you-go pricing page</Ext> lists two prices, in USD:
          </p>
          <ComparisonTable
            caption="HDPhotoHub pricing, from its official pay-as-you-go page"
            columns={["Tier", "Price", "Notes"]}
            rows={[
              ["Basic Delivery", "$5 per delivery", "The delivery itself; see HDPhotoHub's page for what each tier includes"],
              ["Full Delivery", "$10 per delivery", "Adds property sites, flyers, social graphics, reels and a weekly traffic report"],
            ]}
            note="Checked December 3, 2026. Payment processing fees from Stripe or Square are separate."
          />
          <p>
            Team members are unlimited at no extra cost. You can open a free account (trial terms aren&apos;t stated),
            and the white-label app&apos;s fee isn&apos;t stated on the pages we checked. Your monthly bill is simply
            your delivery count times $5 or $10. For more platforms priced against it, see our list of{" "}
            <BlogLink slug="best-hdphotohub-alternatives">HDPhotoHub alternatives</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "pricing",
      title: "Aryeo vs HDPhotoHub pricing at 100 to 500 listings, with ShootPortal",
      tocLabel: "Cost by volume",
      body: (ctx) => {
        const price = monthlyPrice(ctx);
        const spAnnual = price ? usd(price * 12) : "See pricing";
        return (
          <>
            <p>The three pricing models behave very differently as you grow. In short:</p>
            <ul>
              <li>
                <strong>Aryeo:</strong> Lite free; Pro $49, $99 or $179 a month for 100, 250 or 500 listings a year.
              </li>
              <li>
                <strong>HDPhotoHub:</strong> $5 per Basic Delivery or $10 per Full Delivery, no subscription.
              </li>
              <li>
                <strong>ShootPortal</strong>:{" "}
                {ctx.studioMonthly ? (
                  <>
                    {ctx.studioMonthly}/month{ctx.studioAnnual ? <> or {ctx.studioAnnual}/month billed annually</> : null},
                    one plan with every feature, no listing caps or per-delivery fees, and 0% taken from client payments
                  </>
                ) : (
                  <>
                    one flat monthly plan with every feature, no listing caps or per-delivery fees (see{" "}
                    <SiteLink href="/pricing">current pricing</SiteLink>)
                  </>
                )}
                .{ctx.trialDays > 0 ? <> {ctx.trialDays}-day free trial, no credit card.</> : null}
              </li>
            </ul>
            <p>A year of platform fees at three volumes:</p>
            <ComparisonTable
              caption="Illustrative annual platform cost by listings delivered per year"
              columns={["Listings per year", "Aryeo Pro (lowest tier that fits)", "HDPhotoHub Basic", "HDPhotoHub Full", "ShootPortal (monthly billing)"]}
              highlightColumn={4}
              rows={[
                ["100", "$588 ($49 tier)", "$500", "$1,000", spAnnual],
                ["250", "$1,188 ($99 tier)", "$1,250", "$2,500", spAnnual],
                ["500", "$2,148 ($179 tier)", "$2,500", "$5,000", spAnnual],
              ]}
              note={
                <>
                  Simple arithmetic from published prices, for illustration only. Excludes payment processing fees and
                  Aryeo&apos;s free Lite plan (delivery only). Aryeo tiers also limit team members, so a team may need a
                  higher tier than volume alone suggests. The closest like-for-like match is HDPhotoHub Full against
                  ShootPortal, since both include property sites and flyers.
                </>
              }
            />
            <p>
              Head to head, Aryeo and HDPhotoHub Basic cost about the same up to 250 listings a year, and Aryeo pulls
              ahead at 500 if you fit the seat limit. HDPhotoHub wins when volume is low or uneven. A flat plan wins the
              more you deliver, and the gap widens when it replaces a website builder and a review tool like Dropbox
              Replay or Frame.io. For a monthly break-even formula, see our{" "}
              <BlogLink slug="best-hdphotohub-alternatives">HDPhotoHub alternatives guide</BlogLink>.
            </p>
          </>
        );
      },
    },
    {
      id: "feature-table",
      title: "Aryeo vs HDPhotoHub vs ShootPortal: feature comparison table",
      tocLabel: "Feature table",
      body: (ctx) => (
        <>
          <p>
            The full side-by-side. ShootPortal is highlighted because it&apos;s ours. Every competitor cell comes from
            the vendor&apos;s own pages.
          </p>
          <ComparisonTable
            caption="ShootPortal vs Aryeo vs HDPhotoHub feature comparison, checked December 3, 2026"
            columns={["Feature", "ShootPortal", "Aryeo", "HDPhotoHub"]}
            highlightColumn={1}
            rows={[
              ["Pricing model", "Flat monthly, every feature, 0% of client payments", "Free Lite; Pro $49, $99 or $179/mo", "$5 or $10 per delivery, no subscription"],
              ["Listing limits", "None", "100, 250 or 500 a year by Pro tier", "None (pay per delivery)"],
              [
                "Free option / trial",
                ctx.trialDays > 0 ? `${ctx.trialDays}-day free trial, no card` : "Free trial, no card",
                <Yes key="r2a">Free Lite plan; Pro via demo</Yes>,
                "Free account; trial terms not stated",
              ],
              ["Business website", <Yes key="w">Six designs, own domain, up to 30 redirects</Yes>, "Not stated", "Not stated"],
              ["Service area / city pages", <Yes key="c">Up to 1,000 town pages, highway map</Yes>, "Not stated", "Not stated"],
              ["SEO dashboard", <Yes key="s">Index status, Google Search Console data</Yes>, "Not stated", "Not stated"],
              ["How jobs come in", "Book a Shoot form with an instant estimate", "Online order forms with a product catalog", "Shopping cart with add-on suggestions"],
              [
                "Instant Booking with drive time",
                <Yes key="b">Optional; open times allow for real drive time, buffers and calendar busy times; or offer up to 3 times</Yes>,
                "Advanced scheduling on Pro; drive time not stated",
                "Scheduling weighs drive time, duration and traffic; client self-booking not stated",
              ],
              ["Travel fees by driving distance", <Yes key="t">Per mile with free miles, or tiers; maximum fee</Yes>, "Not stated", "Not stated"],
              ["Calendar sync", "Shoots sent to Google Calendar or Outlook / Microsoft 365; their busy times block booking", "Not stated", "Not stated"],
              ["Estimates clients approve online", <Yes key="e">With versions, a valid-until date and PDF</Yes>, "Not stated", "Not stated"],
              ["Payments", "Stripe to your own account: card, wallet, optional ACH", "Upfront, deposit or invoice on delivery; promo codes; automatic sales tax", "Stripe or Square; deposits, sales tax, tips, promo codes"],
              ["Pay to download", <Yes key="p">Optional</Yes>, "Not stated", <Yes key="p2">Pay to Download</Yes>],
              ["Delivery", "Branded portal; full-size, MLS (2048px) and ZIP downloads", "Branded delivery pages, content dashboard, agent login portal", "White-label, login-free page; MLS resizing"],
              ["Client account needed", <No key="ca">Never; links open the project signed in</No>, "Agent login portal", "Login-free delivery page"],
              ["3D tours", "Matterport, Kuula, CloudPano, 3D model embeds", "Not stated", "Matterport, iGUIDE, Zillow 3D or any embed link"],
              ["Video review with comments", <Yes key="v">Time-stamped comments with an optional frame point, numbered versions</Yes>, "Not stated", "Not stated"],
              ["Built-in photo editor", <Yes key="ed">38 RAW formats, HDR merge</Yes>, "Not stated", "Not stated"],
              ["Property websites and marketing", <Yes key="m">Six designs plus Social Media Kit</Yes>, "Marketing center on Pro", "Full Delivery: property sites, flyers, social graphics, reels, traffic report"],
              ["Sell marketing to agents", <Yes key="m2">Included, paid or not offered; money goes to you</Yes>, "Not stated", "Not stated"],
              ["Zillow Showcase delivery", <No key="z1" />, <Yes key="z2" />, "Not stated"],
              ["Team members", "Not limited; more than two dozen permissions", "1, 3 or 5 by Pro tier", "Unlimited, no extra cost"],
              ["Mobile app", "Installable web app under your business name", "Aryeo Go app on Pro; branded app add-on $179/mo", "White-label app (fee not stated)"],
            ]}
            note={
              <>
                Competitor details from <Ext href="https://www.aryeo.com/pricing">Aryeo pricing</Ext>,{" "}
                <Ext href="https://www.aryeo.com/products/orders">Aryeo orders</Ext>,{" "}
                <Ext href="https://hdphotohub.com/learn-paygpricing">HDPhotoHub pricing</Ext> and the{" "}
                <Ext href="https://hdphotohub.com">HDPhotoHub home page</Ext>, checked December 3, 2026. &quot;Not
                stated&quot; means we couldn&apos;t confirm it on those pages.
              </>
            }
          />
          <InlineCta
            trialDays={ctx.trialDays}
            title="One platform for every row in that table"
            body="Website and town pages, optional Instant Booking with real drive time, estimates, editing, video review, payments, delivery and listing marketing you can sell, at one flat price."
          />
        </>
      ),
    },
    {
      id: "getting-found",
      title: "Which one helps agents find you on Google?",
      tocLabel: "Getting found",
      body: () => (
        <>
          <p>
            Aryeo and HDPhotoHub are built for agents who already know you. Neither states a business website, town
            pages or SEO tools on its official pages, so most users pay for <BlogLink slug="best-website-builder-for-real-estate-photographers">Squarespace or Wix</BlogLink> on the side. ShootPortal
            treats getting found as part of the job:
          </p>
          <ul>
            <li>
              <strong>Business website.</strong> Six designs (Modern, Luxury, Cinematic, Studio, Architectural, Minimal),
              with Home, Portfolio, Services, About, FAQ, Service Areas, Contact and Book a Shoot. Live at your
              ShootPortal address right after setup, then on your own domain with up to 30 redirects from an old site.
            </li>
            <li>
              <strong>A page for each town.</strong> Pick towns by ZIP code and a 10 to 100 mile radius, or by name, from
              U.S. Census data, up to 1,000. Copy comes from a written template library (no AI) and names only the
              services you sell, with local portfolio work, your testimonials, an FAQ and Book a Shoot. Your Service Areas
              page can show a map of your area with highway numbers.
            </li>
            <li>
              <strong>Technical SEO and the dashboard.</strong> Sitemap, social share images and structured data for your
              business, services and FAQs. Bing and other IndexNow engines are notified within about 10 minutes of a change,
              and Google gets the sitemap resubmitted once Search Console is connected. The SEO &amp; Visibility dashboard lists every page with its index status and shows
              Google Search Console clicks, impressions, positions and top searches once connected.
            </li>
          </ul>
          <Figure caption="Left: every published page in SEO & Visibility, including each town page. Right: one town page as an agent sees it on her phone.">
            <TwoSidedScreens business="seo-pages" client="phone-site-city" />
          </Figure>
          <p>
            No tool can promise rankings. This gives Google a clear page for each town you serve and shows you which
            searches find you. More on the{" "}
            <SiteLink href="/local-seo-for-photographers">local SEO tools</SiteLink> page and in our{" "}
            <BlogLink slug="local-seo-for-real-estate-photographers">local SEO guide</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "booking-and-scheduling",
      title: "Booking, drive time and travel fees compared",
      tocLabel: "Booking & drive time",
      body: () => (
        <>
          <h3>Aryeo and HDPhotoHub: the agent orders</h3>
          <p>
            Both are built for agents ordering standard packages. Aryeo&apos;s{" "}
            <Ext href="https://www.aryeo.com/products/orders">order forms</Ext> use a product catalog with upfront,
            deposit or invoice-on-delivery payment, with advanced scheduling on Pro. HDPhotoHub&apos;s shopping cart
            suggests add-ons, and its scheduling weighs drive time, duration and traffic. Neither states how travel fees
            are calculated.
          </p>
          <h3>ShootPortal: the agent requests, and books only if you want</h3>
          <p>
            The agent clicks Book a Shoot on your website or town page, picks services and enters the address, with no
            account. They see a preliminary estimate right away, including a travel fee by driving distance from your
            business address (per mile after free miles, or distance tiers, with a maximum fee (trips over it are quoted by hand); far-out addresses can require a
            quote). The request creates the client and the project.
          </p>
          <p>Then you choose how the time gets set:</p>
          <ul>
            <li>
              <strong>Instant Booking on (optional or required).</strong> The agent picks an open time that already
              accounts for your working hours, service lengths, buffers, existing shoots, Google and Outlook busy times
              and the real drive time between shoots. The time is held for 10 minutes while they finish, so two agents
              can&apos;t take the same slot.
            </li>
            <li>
              <strong>Instant Booking off.</strong> You offer up to three checked times, or propose one and the agent
              accepts or suggests another. Many photographers prefer this to keep control of their day.
            </li>
          </ul>
          <Figure caption="Left: your service catalog with starting prices. Right: the Book a Shoot form agents fill in on their phone, which turns your catalog into an instant estimate.">
            <TwoSidedScreens business="services" client="phone-request-form" clientLabel="What the agent sees" />
          </Figure>
          <Figure caption="Instant Booking: after the estimate, the client picks an open time that already allows for drive time.">
            <AppScreen view="booking-times" />
          </Figure>
          <Figure caption="Conceptual diagram: ShootPortal's request-to-schedule flow.">
            <BookingFlowDiagram />
          </Figure>
          <p>
            Shoots are written to the Google or Outlook calendar you connect, and the ShootPortal calendar shows drive
            time between shoots. Owners can override a conflict, with the reason logged. Our{" "}
            guide to <BlogLink slug="best-real-estate-photography-booking-software">real estate photography booking software</BlogLink> compares more
            approaches, and <SiteLink href="/photography-booking-software">photography booking software</SiteLink> shows
            the setup. What happens after the booking (reminders, deposits, receipts, unlocking downloads) is covered in{" "}
            <BlogLink slug="real-estate-photography-automation">real estate photography automation</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "clients-and-projects",
      title: "Client management and project tracking",
      tocLabel: "Clients & projects",
      body: () => (
        <>
          <ul>
            <li>
              <strong>Aryeo</strong> gives agents a login portal with their media, and you a content dashboard. How deep
              its client records go isn&apos;t spelled out on the pages we checked.
            </li>
            <li>
              <strong>HDPhotoHub</strong> focuses on ordering, delivery and payment; its client records aren&apos;t
              detailed on the pages we checked.
            </li>
            <li>
              <strong>ShootPortal</strong> keeps every agent and client with their projects, balances and activity in one
              record, and moves every job through eight stages from New Request to Delivered, with stage names clients
              understand. Messages sit in one thread per client, each message optionally tagged to a project.
            </li>
          </ul>
          <p>
            Real estate runs on repeat business: the same agent books again next week, the same house comes back when it
            relists, and every delivery waits on a payment. When the agent&apos;s history, the payment and the files are
            on one record, the tenth booking takes less work than the first.
          </p>
          <Figure caption="ShootPortal's project pipeline with jobs moving from request to delivered (sample data).">
            <ProductPreview view="projects" />
          </Figure>
          <ProductCallout title="The follow-ups run themselves">
            <p>
              Client emails, payment links on approval, deposits, receipts and a follow-up reminder after 24 hours, 3
              days or 7 days happen on their own, and a fully paid job moves to Delivered. Emails your own changes
              trigger are shown to you to confirm before they send.
            </p>
          </ProductCallout>
          <p>
            Our guide to the <BlogLink slug="best-photography-crm-software">best CRM for real estate photographers</BlogLink> goes further on
            client records.
          </p>
        </>
      ),
    },
    {
      id: "delivery-payments-review",
      title: "Delivery, payments and video review",
      tocLabel: "Delivery & payments",
      body: (ctx) => (
        <>
          <h3>Delivery</h3>
          <p>
            HDPhotoHub offers a white-label, login-free delivery page with MLS resizing and Matterport, iGUIDE, Zillow 3D
            or any embed link. Aryeo offers branded delivery pages, a content dashboard and an agent login portal, and is
            the route to Showcase. ShootPortal delivers through a branded portal with full-size, MLS (2048px) and ZIP
            downloads, Matterport, Kuula and CloudPano tours and 3D model embeds, and share links with an expiry date for
            people like a co-listing agent. Agents never create an account: the link in each email opens their project,
            already signed in. For seven more platforms, see our guide to{" "}
            <BlogLink slug="best-real-estate-photography-delivery-software">real estate photo delivery software</BlogLink>,
            and for the agent&apos;s side, our comparison of{" "}
            <BlogLink slug="best-photography-client-portals">photography client portals</BlogLink>.
          </p>
          <h3>Payments</h3>
          <p>
            HDPhotoHub supports Pay to Download, <BlogLink slug="stripe-vs-square-vs-paypal-for-photographers">Stripe or Square</BlogLink>, deposits, sales tax, tips and promo codes. Aryeo
            supports upfront payment, deposits, invoice on delivery, promo codes and automatic sales tax. ShootPortal
            pays you through Stripe into your own account and takes 0%. Agents pay by card, wallet or optional ACH from a
            link that needs no login, and downloads can wait until the balance is paid.
          </p>
          <h3>Video review</h3>
          <p>
            This is ShootPortal&apos;s clearest functional advantage. Clients leave time-stamped comments, optionally pinned
            to a spot on the frame, you reply, resolve them and post numbered versions, and the client approves or
            requests changes on each deliverable, on the same project as the invoice. Neither Aryeo nor HDPhotoHub states video review with comments on its official pages.
          </p>
          <Figure caption="Left: a listing film on version 2 with the agent's time-stamped comments and your replies. Right: the agent's phone, pinning a note to the exact moment.">
            <TwoSidedScreens business="video-review" client="phone-video-review" />
          </Figure>
          <Callout tone="tip" title="Even quick listing reels benefit">
            <p>
              A one-pass listing reel still gets a &quot;can we swap the opening shot?&quot; now and then. When that
              comment lands at the exact moment in the video instead of in a text thread, the fix takes minutes. See our{" "}
              roundup of the <BlogLink slug="best-video-review-approval-software">best video review software</BlogLink>.
            </p>
          </Callout>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Test the request-to-delivery flow yourself"
            body={
              <>
                Request a shoot from your own website on your phone, check the travel fee and the open times, upload a
                listing video, leave a time-stamped comment as your client would, post version 2 and request the
                balance.
              </>
            }
            secondaryHref="/#product-demo"
            secondaryLabel="Watch the demo"
          />
        </>
      ),
    },
    {
      id: "marketing-team-branding",
      title: "Marketing, Showcase, team and branding",
      tocLabel: "Marketing, team & branding",
      body: () => (
        <>
          <h3>Property websites and listing marketing</h3>
          <p>
            HDPhotoHub&apos;s Full Delivery bundles property sites, flyers, social graphics, reels and a weekly traffic
            report for $10 per delivery, a cost you carry on every listing. Aryeo Pro lists a marketing center.
            ShootPortal builds a <SiteLink href="/property-websites">property website</SiteLink> for each delivered
            listing in six designs (Modern, Luxury, Coastal, Architectural, Showcase, Editorial), with an unbranded
            switch for MLS use and a view count in the editor, plus a Social Media Kit: 5 posts, 3 Stories, a carousel of up to 10 slides
            and a print flyer with a QR code.
          </p>
          <p>
            The difference is who pays. In ShootPortal you set each product to Included, <BlogLink slug="how-to-sell-property-websites-to-agents">Paid add-on</BlogLink> or not offered
            (defaults $49 and $29, your price), the agent buys it on delivery by card or on the invoice, and the money goes to you. One
            honest gap: ShootPortal&apos;s kit has no video reels.
          </p>
          <Figure caption="A ShootPortal property website for one listing, built from the delivered photos.">
            <AppScreen view="property-website" />
          </Figure>
          <h3>Zillow Showcase</h3>
          <p>
            Aryeo is the only one of the three that delivers media for <BlogLink slug="zillow-showcase-for-photographers">Zillow Showcase</BlogLink> listings. If your agents ask for
            Showcase often, weigh that directly.
          </p>
          <h3>Team</h3>
          <p>
            HDPhotoHub includes unlimited team members, and ShootPortal <BlogLink slug="manage-multiple-photographers-one-account">staff accounts</BlogLink> are not limited, with more than two dozen
            permissions and presets. Aryeo Pro includes 1, 3 or 5 team members by tier. ShootPortal also offers each
            photographer a profile and availability, and booking offers the best combined times across the team.
          </p>
          <h3>Branding</h3>
          <p>
            Aryeo offers branded delivery pages, the Aryeo Go app on Pro and a branded app add-on at $179 a month.
            HDPhotoHub offers a <BlogLink slug="white-label-photo-delivery">white-label delivery page</BlogLink> and a white-label app. ShootPortal puts your logo and colors on
            the website, portal, property sites, invoices and emails, with your own domains and email sent under your business name (or from your own domain once verified),
            and your client portal installs to a phone&apos;s Home Screen under your business name.
          </p>
        </>
      ),
    },
    {
      id: "strengths-and-limitations",
      title: "Strengths and limitations of each platform",
      tocLabel: "Strengths & limitations",
      body: () => (
        <>
          <h3>Aryeo</h3>
          <ul>
            <li><strong>Strengths:</strong> Zillow Showcase delivery, a free Lite plan, Zillow integrations, promo codes and automatic sales tax.</li>
            <li>
              <strong>Limitations:</strong> annual listing and seat caps by tier, Pro sold through a demo, and no business
              website, town pages or video review stated. More in our{" "}
              <BlogLink slug="best-aryeo-alternatives">Aryeo alternatives guide</BlogLink>.
            </li>
          </ul>
          <h3>HDPhotoHub</h3>
          <ul>
            <li>
              <strong>Strengths:</strong> no subscription, unlimited team, drive-time scheduling, Pay to Download, Stripe
              or Square, tips and promo codes, and reels in Full Delivery.
            </li>
            <li>
              <strong>Limitations:</strong> cost grows one for one with volume, Full Delivery doubles the price, and no
              business website, town pages or video review stated.
            </li>
          </ul>
          <h3>ShootPortal</h3>
          <ul>
            <li>
              <strong>Strengths:</strong> the widest coverage of the three: website and town pages, SEO dashboard,
              optional Instant Booking with real drive time, mileage-based travel fees, estimates, photo editor, video
              review, payments to your own Stripe, and property websites you can sell, at one flat price.
            </li>
            <li>
              <strong>Trade-offs:</strong> no Zillow Showcase delivery or MLS syndication, no contract templates (it e-signs your own PDFs),
              Stripe only (no Square, tips or promo codes), and no video reels in the social kit.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "verdict",
      title: "Aryeo vs HDPhotoHub vs ShootPortal: which should you choose?",
      tocLabel: "Verdict",
      body: (ctx) => (
        <>
          <p>
            Between Aryeo and HDPhotoHub alone, the choice is mostly about Showcase and how you like to pay. For most real
            estate photographers, drone pilots and videographers, ShootPortal is the stronger choice of the three: it does
            what both do for delivery and payments, and adds the website, town pages, drive-time booking, editing, video
            review and sellable marketing that both leave to other tools.
          </p>
          <PickGrid
            items={[
              {
                who: "You want more agents to find you",
                pick: "ShootPortal",
                why: "A business website, a page for every town you serve and Search Console data, in the plan.",
              },
              {
                who: "You want one platform, not five",
                pick: "ShootPortal",
                why: "Website, booking, estimates, editing, video review, payments, delivery and listing marketing on one plan.",
              },
              {
                who: "You cover a wide area",
                pick: "ShootPortal",
                why: "Optional Instant Booking that allows for real drive time, and travel fees by driving distance.",
              },
              {
                who: "You sell property sites and flyers",
                pick: "ShootPortal",
                why: "Agents buy the property website and social kit at your price, instead of you paying $10 per delivery.",
              },
              {
                who: "High, steady volume",
                pick: "ShootPortal",
                why: "One flat price, no caps, so the cost per job keeps falling.",
              },
              {
                who: "A growing team",
                pick: "ShootPortal",
                why: "Staff accounts are not limited, with permission presets and team scheduling.",
              },
            ]}
          />
          <BestFitPanel
            heading="Choose ShootPortal over Aryeo and HDPhotoHub if you are:"
            fits={[
              {
                who: "A solo shooter who wants to grow locally",
                why: "Your website and town pages bring in new agents, and every page has Book a Shoot.",
              },
              {
                who: "Protective of your schedule",
                why: "Keep Instant Booking off and offer times, or let agents book times that already fit your route.",
              },
              {
                who: "Ready to sell listing marketing",
                why: "Property websites and social kits per listing, priced by you and paid to your Stripe.",
              },
              {
                who: "Running real video revision rounds",
                why: "Time-stamped comments (optionally pinned to the frame) and numbered versions, on the same project as payment.",
              },
            ]}
          />
          <AllInOnePlatform
            title="Everything Aryeo and HDPhotoHub split across tools, in one platform"
            intro="One ShootPortal plan covers your website, town pages, booking with drive time, editing, video review, payments, delivery and listing marketing."
          />
          <BlogReview excerpt="pricing" />
          <TrialCard
            trialDays={ctx.trialDays}
            title="Put one real listing through ShootPortal"
            body={
              <>
                Publish your website and town pages, take a request with an instant estimate, set the shoot time your way,
                deliver, get paid, then offer the agent a property website. Compare that with your current setup.
              </>
            }
            secondaryHref="/pricing"
            secondaryLabel="See pricing"
          />
          <p>
            For the wider field, read the{" "}
            <BlogLink slug="best-real-estate-photography-software">best real estate photography software</BlogLink>{" "}
            roundup, or see each step of a listing job on the{" "}
            <SiteLink href="/real-estate-photography-software">real estate photography software</SiteLink> page.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is Aryeo or HDPhotoHub better?",
      answerText:
        "Aryeo suits photographers whose agents need Zillow Showcase or who want a free delivery plan. HDPhotoHub suits photographers who want no subscription and an unlimited team. If you want more than either offers, ShootPortal adds a business website, town pages, an SEO dashboard, optional Instant Booking with real drive time, video review and property websites you can sell, at one flat price.",
      answer: (
        <p>
          Aryeo suits photographers whose agents need Zillow Showcase or who want a free delivery plan. HDPhotoHub suits
          photographers who want no subscription and an unlimited team. If you want more than either offers, ShootPortal
          adds a business website, town pages, an SEO dashboard, optional Instant Booking with real drive time, video
          review and property websites you can sell, at one flat price.
        </p>
      ),
    },
    {
      question: "Which is cheaper, Aryeo or HDPhotoHub?",
      answerText:
        "At 100 listings a year, HDPhotoHub Basic costs about $500 versus $588 for Aryeo's $49 tier. At 250 listings they're close ($1,250 vs $1,188). At 500, Aryeo's $179 tier is $2,148 against $2,500 for HDPhotoHub Basic. Aryeo Lite is free if you only need delivery, and Aryeo tiers also limit team members.",
      answer: (
        <p>
          At 100 listings a year, HDPhotoHub Basic costs about $500 versus $588 for Aryeo&apos;s $49 tier. At 250
          listings they&apos;re close ($1,250 vs $1,188). At 500, Aryeo&apos;s $179 tier is $2,148 against $2,500 for
          HDPhotoHub Basic. Aryeo Lite is free if you only need delivery, and Aryeo tiers also limit team members.
        </p>
      ),
    },
    {
      question: "Do Aryeo or HDPhotoHub include a website and city pages?",
      answerText:
        "Neither states a business website or city pages on its official pages. ShootPortal includes a business website in six designs and a service area page for each town you serve, up to 1,000, plus an SEO & Visibility dashboard with Google Search Console data.",
      answer: (
        <p>
          Neither states a business website or city pages on its official pages. ShootPortal includes a business website
          in six designs and a service area page for each town you serve, up to 1,000, plus an SEO &amp; Visibility
          dashboard with Google Search Console data.
        </p>
      ),
    },
    {
      question: "Can agents book a time slot themselves in ShootPortal?",
      answerText:
        "Yes, if you turn on Instant Booking, which can be off, optional or required. Agents pick an open time that ShootPortal has checked against your working hours, service lengths, buffers, existing shoots, Google and Outlook busy times and real drive time between shoots. Or turn it off and offer up to three checked times instead.",
      answer: (
        <p>
          Yes, if you turn on Instant Booking, which can be off, optional or required. Agents pick an open time that
          ShootPortal has checked against your working hours, service lengths, buffers, existing shoots, Google and
          Outlook busy times and real drive time between shoots. Or turn it off and offer up to three checked times
          instead.
        </p>
      ),
    },
    {
      question: "Which platform has property websites and a marketing kit?",
      answerText:
        "HDPhotoHub includes property sites, flyers, social graphics and reels in its $10 Full Delivery. Aryeo Pro lists a marketing center. ShootPortal includes a property website in six designs and a Social Media Kit for every listing in its flat plan, and lets you include them free or sell them to agents.",
      answer: (
        <p>
          HDPhotoHub includes property sites, flyers, social graphics and reels in its $10 Full Delivery. Aryeo Pro
          lists a marketing center. ShootPortal includes a property website in six designs and a Social Media Kit for
          every listing in its flat plan, and lets you include them free or sell them to agents.
        </p>
      ),
    },
    {
      question: "Does ShootPortal support Zillow Showcase?",
      answerText:
        "No. Aryeo delivers media for Zillow Showcase listings and ShootPortal does not. ShootPortal delivers full-size and MLS-size files and builds its own property websites, with an unbranded mode for MLS use.",
      answer: (
        <p>
          No. Aryeo delivers media for Zillow Showcase listings and ShootPortal does not. ShootPortal delivers full-size
          and MLS-size files and builds its own property websites, with an unbranded mode for MLS use.
        </p>
      ),
    },
    {
      question: "Which platform is best for a team of photographers?",
      answerText:
        "HDPhotoHub includes unlimited team members and ShootPortal staff accounts are not limited; Aryeo Pro includes 1, 3 or 5 team members by tier. ShootPortal adds more than two dozen permissions with presets, a profile and availability for each photographer, and booking that offers the best combined times across the team.",
      answer: (
        <p>
          HDPhotoHub includes unlimited team members and ShootPortal staff accounts are not limited; Aryeo Pro includes
          1, 3 or 5 team members by tier. ShootPortal adds more than two dozen permissions with presets, a profile and availability
          for each photographer, and booking that offers the best combined times across the team.
        </p>
      ),
    },
  ],
  related: ["best-aryeo-alternatives", "best-hdphotohub-alternatives", "best-real-estate-photography-software"],
  cta: {
    title: "Get everything Aryeo and HDPhotoHub split up, in one place.",
    body: "Your website and town pages, optional Instant Booking with real drive time, estimates, video review, payments, downloads and property websites agents can buy, on one flat price under your brand.",
    secondaryHref: "/#product-demo",
    secondaryLabel: "Watch the demo",
  },
};

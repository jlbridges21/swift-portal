import { FreeResourceCallout } from "@/components/blog/free-resource-callout";
import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  InlineCta,
  KeyTakeaways,
  SiteLink,
} from "@/components/blog/article-parts";
import { SampleEstimate, ServiceMenu } from "@/components/blog/business-diagrams";
import { ProductPreview } from "@/components/blog/product-preview";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { AllInOnePlatform, AppScreen, PhoneScreen, ScreenTrio, TwoSidedScreens } from "@/components/blog/app-screen";

const THUMBTACK_RE = "https://www.thumbtack.com/p/real-estate-photography-prices";
const THUMBTACK_PHOTO = "https://www.thumbtack.com/p/photographer-prices";
const HOMEGUIDE_SELL = "https://homeguide.com/costs/cost-to-sell-a-house";
const NAR_HOMEJAB =
  "https://www.nar.realtor/magazine/real-estate-news/technology/real-estate-pros-up-spending-on-photos-videos";
const HOMEJAB_2025 = "https://homejab.com/top-real-estate-photography-services-of-2025/";
const PFRE_COMMERCIAL = "https://photographyforrealestate.net/commercial-real-estate-photography-pricing/";
const PFRE_VIDEO = "https://photographyforrealestate.net/what-can-you-charge-for-real-estate-video/";

export const article: BlogArticle = {
  slug: "real-estate-photography-pricing-guide",
  title: "Real Estate Photography Pricing: What to Charge for Photos, Video, Drone, Travel and Add-Ons",
  seoTitle: "Real Estate Photography Pricing: Rates, Packages, Add-Ons",
  description:
    "Real estate photography pricing with sourced rates, square-footage tiers, package examples, travel fees by driving distance, and add-ons agents will buy.",
  excerpt:
    "What agents actually pay, how to tier packages by square footage, how to charge travel by driving distance, and how to add revenue per listing with property websites and a Social Media Kit, with sources and worked examples.",
  category: "pricing-payments",
  authorId: "jackson-bridges",
  publishedAt: "2026-10-15",
  updatedAt: "2026-12-16",
  factsVerifiedAt: "2026-10-15",
  primaryKeyword: "real estate photography pricing",
  secondaryKeywords: [
    "real estate photography rates",
    "how much to charge for real estate photography",
    "real estate photography packages",
    "real estate photography price list",
    "travel fee calculator by mileage",
    "photography travel fee",
    "real estate photography add-ons",
    "property website for listings",
    "real estate social media kit",
  ],
  readingMinutes: 14,
  cover: {
    variant: "pricetag",
    tint: "indigo",
    label: "Pricing Guide",
    alt: "Illustration of a price tag beside a house on an indigo background",
  },
  quickAnswer: {
    heading: "How much do real estate photographers charge?",
    points: [
      <>
        <strong>Most published figures fall between about $150 and $310 per listing shoot.</strong> Thumbtack&apos;s
        2025 guides report $286 to $305 on average, HomeGuide (2024) says $150 to $300, and older HomeJab data
        (2017 to 2021) averaged $229. Your market, home sizes and costs decide the final number.
      </>,
      <>
        <strong>Tier base packages by square footage</strong> so a small condo and a large home don&apos;t cost the
        same, and tie a photo count to each tier.
      </>,
      <>
        <strong>Sell three packages plus add-ons:</strong> drone, video, 3D tours, twilight and floor plans are where
        the margin is.
      </>,
      <>
        <strong>Charge travel by driving distance</strong> beyond a free zone, per mile or by distance tiers, with a
        limit where you quote by hand.
      </>,
      <>
        <strong>Add listing marketing:</strong> a property website and a Social Media Kit built from photos you already
        delivered. In ShootPortal (our product) you include them free or sell them (defaults $49 and $29).
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Real estate photography pricing</strong> has a twist other niches don&apos;t: your client is a repeat
        buyer who orders the same thing dozens of times a year and remembers exactly what they paid last time. That
        makes agents price-sensitive, but also loyal once a photographer is reliable, fast and easy to book. Your
        pricing has to work for both sides of that.
      </p>
      <p>
        I&apos;m Jackson, a real estate and drone photographer on the Gulf Coast. This guide collects the published
        rate data that exists (with sources and dates), then shows how to structure packages by square footage or photo
        count, price drone, video and 3D add-ons, charge travel fairly by driving distance, and check that every package
        is profitable once editing and driving are counted. If drone work is your main business, the companion{" "}
        <BlogLink slug="drone-photography-pricing-guide">drone photography pricing guide</BlogLink> covers commercial,
        inspection and mapping rates.
      </p>
      <p>
        It also covers the add-on most pricing guides miss: listing marketing. Agents already pay for property
        websites, Just Listed posts and flyers somewhere. You can build those from the photos you delivered and sell
        them on the same invoice, which raises your average order without another shoot.
      </p>
      <Callout tone="note" title="About the numbers">
        <p>
          Market figures link to their source with the publisher and date. Thumbtack and HomeGuide are consumer cost
          guides. HomeJab is a photography marketplace reporting its own orders. PFRE is an industry blog whose figures
          are the author&apos;s examples. Example package prices in this article are illustrative, not market rates.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "what-agents-pay",
      title: "How much does real estate photography cost? Published averages",
      tocLabel: "Published averages",
      body: () => (
        <>
          <p>
            No current national survey of real estate photography prices turned up in our research. What exists is a
            few consumer guides and some marketplace data, collected below with their dates.
          </p>
          <ComparisonTable
            caption="Published real estate photography price data by source"
            columns={["Measure", "Figure", "Source, date and type"]}
            rows={[
              [
                "Average shoot total",
                "$305 (typical $236 to $394)",
                <span key="r1">
                  <Ext href={THUMBTACK_PHOTO}>Thumbtack photography prices</Ext>, 2025 edition. Consumer guide.
                </span>,
              ],
              [
                "Average total, 1 property",
                "$286",
                <span key="r2">
                  <Ext href={THUMBTACK_RE}>Thumbtack real estate photography</Ext>, 2025 edition. Consumer guide.
                </span>,
              ],
              [
                "Hourly rate",
                "Avg. $150/hr (typical $123 to $272/hr)",
                <span key="r3">
                  <Ext href={THUMBTACK_RE}>Thumbtack real estate photography</Ext>, 2025 edition. Consumer guide.
                </span>,
              ],
              [
                "Typical cost to a FSBO seller",
                "$150 to $300",
                <span key="r4">
                  <Ext href={HOMEGUIDE_SELL}>HomeGuide cost-to-sell guide</Ext>, Mar. 15, 2024. Consumer guide.
                </span>,
              ],
              [
                "Average order value",
                "$229 national; $279 in the West",
                <span key="r5">
                  HomeJab analysis of 43,000+ orders from 2017 to 2021, reported by <Ext href={NAR_HOMEJAB}>NAR</Ext>{" "}
                  (Mar. 21, 2022). Marketplace data; dated.
                </span>,
              ],
              [
                "Commercial real estate",
                "About $250 to $15,000+",
                <span key="r6">
                  <Ext href={PFRE_COMMERCIAL}>PFRE</Ext>, Oct. 3, 2021. Industry blog, author examples; dated.
                </span>,
              ],
            ]}
            note="Checked October 15, 2026. Thumbtack page titles say 2025. HomeJab's figures predate 2022. None of these is a survey of your local market."
          />
          <p>
            These figures measure different things: Thumbtack&apos;s marketplace customers, HomeGuide&apos;s
            for-sale-by-owner sellers, and one company&apos;s orders that ended in 2021. Together they suggest a basic
            residential listing shoot commonly sells in the low-to-mid hundreds of dollars. Thumbtack also notes that a
            long residential shoot of about five hours might run $500 to $600, a reminder that time on site drives price
            as much as anything.
          </p>
        </>
      ),
    },
    {
      id: "pricing-structures",
      title: "How should you structure real estate photography prices?",
      tocLabel: "Pricing structures",
      body: () => (
        <>
          <ComparisonTable
            caption="Real estate photography pricing structures compared"
            columns={["Structure", "How it works", "Works well when", "Watch out for"]}
            rows={[
              ["Flat rate per shoot", "One price per listing", "Homes in your market are similar in size", "Losing money on large homes"],
              ["Square-footage tiers", "Price bands by home size", "Home sizes vary (most markets)", "Too many tiers; keep bands wide"],
              ["Photo count", "A set number of images", "Agents want a simple menu", "Agents choosing the smallest set"],
              ["Packages", "Photos plus popular add-ons", "You sell drone, video or twilight", "Bundles that hide a thin margin"],
            ]}
          />
          <h3>Square-footage tiers</h3>
          <p>
            The size of the home drives shoot time, photo count and editing time, so tiers make the price follow the
            work. Thumbtack&apos;s guide shows one pro using under 1,000 sq ft for $200, 1,000 to 1,999 sq ft for $250 and
            2,000+ sq ft for $350. That is one photographer&apos;s structure, not a benchmark. Keep tiers few and bands
            wide enough that agents can work out the price without measuring, and add a &quot;custom quote above X sq
            ft&quot; rule for very large homes.
          </p>
          <h3>Photo count</h3>
          <p>
            The same Thumbtack page shows one pro charging $130 for 13 photos, $165 for 25 and $195 for 40. Photo-count
            pricing is transparent but invites arguments over which rooms make the cut. It works best combined with
            square footage, where each tier includes <BlogLink slug="how-many-photos-for-real-estate-listing">a set number of photos</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "packages-and-addons",
      title: "How to build good, better, best packages and price add-ons",
      tocLabel: "Packages and add-ons",
      body: () => (
        <>
          <p>
            Three <BlogLink slug="photography-packages">photography packages</BlogLink> is a familiar structure for a reason. The entry package serves agents watching every dollar,
            the top one anchors the high end, and most clients land in the middle. Build them around what agents order,
            then make every other service an add-on.
          </p>
          <h3>What agents are ordering</h3>
          <p>
            HomeJab&apos;s <Ext href={HOMEJAB_2025}>2025 service report</Ext> (Oct. 20, 2025), based on its own order
            data, gives a rare look at the add-on mix: video walkthroughs nearly 17% of orders on average in 2025 (over
            20% by late 2025), aerial 13 to 16%, 3D tours nearly 12% by early 2025, virtual twilight over 7% by September
            2025, and floor plans 2 to 5%. That is one marketplace, not the industry, but it suggests video and aerial
            belong in your middle and top packages.
          </p>
          <Figure caption="Example good, better, best menu with add-ons. Illustrative numbers, not market rates.">
            <ServiceMenu
              packages={[
                {
                  name: "Essentials",
                  price: "From $195",
                  blurb: "Smaller listings and budget-conscious agents.",
                  includes: ["Up to 25 edited photos", "Priced by square footage tier", "Next-day delivery", "MLS and full-size files"],
                },
                {
                  name: "Listing Plus",
                  price: "From $345",
                  blurb: "The everyday package most agents should choose.",
                  includes: ["Up to 35 edited photos", "Drone stills (5)", "Short vertical video clip", "Social Media Kit included"],
                  highlight: true,
                },
                {
                  name: "Signature",
                  price: "From $595",
                  blurb: "Premium and luxury listings.",
                  includes: ["Up to 50 edited photos", "Drone stills and aerial video", "Cinematic walkthrough video", "Property website and Social Media Kit"],
                },
              ]}
              addons={[
                { name: "Drone stills (5)", price: "$95" },
                { name: "Aerial video clip", price: "$150" },
                { name: "3D tour", price: "Quoted by sq ft" },
                { name: "Floor plan", price: "Quoted by sq ft" },
                { name: "Virtual twilight (per image)", price: "$35" },
                { name: "On-site twilight shoot", price: "$225" },
                { name: "Property website", price: "$49" },
                { name: "Social Media Kit", price: "$29" },
                { name: "Rush delivery", price: "$50" },
                { name: "Travel beyond 25 miles", price: "By driving distance" },
              ]}
            />
          </Figure>
          <h3>Drone add-ons</h3>
          <p>
            Drone stills are the easiest add-on to sell on homes with land, views or a notable neighborhood. Thumbtack
            lists individual pros charging $200 for eight retouched drone shots, $249 for unlimited aerials and $150 for
            an aerial and exterior add-on. Because you&apos;re already on site, the real cost is flight and editing time
            plus equipment and insurance overhead. Price to cover those with margin, not to <BlogLink slug="compete-with-cheap-real-estate-photographers">match the cheapest listing
            you can find</BlogLink>.
          </p>
          <p>
            See <BlogLink slug="real-estate-drone-photography-pricing">real estate drone photography pricing</BlogLink> for add-on menus and aerial video rates.
          </p>
          <h3>Video add-ons</h3>
          <p>
            Video takes far more time than stills, mostly in editing. PFRE&apos;s{" "}
            <Ext href={PFRE_VIDEO}>2022 video pricing article</Ext> cites $100 to $200 per hour for a videographer and
            $65 to $175 per hour for editing. <BlogLink slug="how-much-to-charge-for-real-estate-video">Price listing video by the finished product</BlogLink> (a short social clip versus a
            full walkthrough) and state how many revision rounds are included. Revisions are where video margin
            disappears: in ShootPortal, agents leave comments at the exact moment (optionally pinned to a spot on the frame),
            you reply and resolve each one, and new versions and the agent&apos;s approval sit on the same project, so a vague text never turns into a free re-edit.
          </p>
          <h3>360 and 3D tours</h3>
          <p>
            There&apos;s no consumer-guide price for residential 3D tours. PFRE&apos;s 2021 commercial article lists
            Matterport from $150 base plus more by square footage, and 360 panoramas from $149, both dated commercial
            examples. Build <BlogLink slug="how-to-make-virtual-tour">residential tour</BlogLink> prices from capture time, hosting or processing cost and margin, scaled by
            square footage.
          </p>
          <p>
            Choosing a platform first? <BlogLink slug="matterport-vs-zillow-3d-home-vs-iguide">Compare Matterport, Zillow 3D Home and iGUIDE</BlogLink>.
          </p>
          <h3>Twilight, floor plans and virtual staging</h3>
          <p>We couldn&apos;t find a consumer guide that publishes these, so price them from your own costs:</p>
          <ul>
            <li>
              <strong>On-site twilight:</strong> usually a second visit or a long wait at dusk, plus blending. Price it
              as its own short shoot (travel, time on site, editing), not a small add-on.
            </li>
            <li>
              <strong>Virtual twilight and staging:</strong> your vendor&apos;s per-image cost (or your editing time)
              plus handling and margin. Check your MLS&apos;s rules on labeling virtually staged images.
            </li>
            <li>
              <strong><BlogLink slug="how-to-make-floor-plans-real-estate">Floor plans</BlogLink>:</strong> measuring time on site, drafting or vendor cost and margin, scaled by
              square footage.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "listing-marketing-addon",
      title: "How to price property websites and social media kits as add-ons",
      tocLabel: "Listing marketing add-ons",
      body: (ctx) => (
        <>
          <p>
            Agents spend time or money on every listing turning your photos into marketing: a single-property website,
            Just Listed and Open House posts, Stories and a printed flyer. If you deliver those with the photos,
            you&apos;re selling something the agent already needs, built from work you&apos;ve already done.
          </p>
          <p>
            See <BlogLink slug="virtual-staging-for-real-estate-photographers">virtual staging for photographers</BlogLink> for vendor costs and MLS disclosure rules.
          </p>
          <p>
            See the <BlogLink slug="twilight-real-estate-photography">twilight real estate photography</BlogLink> guide for timing and prep.
          </p>
          <h3>What you can sell</h3>
          <ul>
            <li>
              <strong>Property website:</strong> built from the project&apos;s photos, video and tours, in one of six
              designs (Modern, Luxury, Coastal, Architectural, Showcase or Editorial), with 9 sections you can reorder,
              status labels from Coming Soon to Sold, a view count in the editor and an unbranded switch for MLS use. It
              lives at its own link on your portal, or on your own listing domain, such as
              listings.yourbusiness.com/27-harbor-light-lane. Buyers contact the agent through phone
              and email links.
            </li>
            <li>
              <strong>Social Media Kit:</strong> 5 posts, 3 Stories, a carousel of up to 10 slides and a print flyer
              with a QR code, made from the listing and downloaded as a ZIP.
            </li>
          </ul>
          <Figure caption="Real ShootPortal screens: a Just Listed post, a print flyer with a QR code and a property website, all generated from the delivered listing photos.">
            <ScreenTrio views={["social-kit", "listing-flyer", "property-website"]} />
          </Figure>
          <h3>Three ways to price listing marketing</h3>
          <ComparisonTable
            caption="Pricing strategies for property websites and social media kits"
            columns={["Strategy", "How it works", "Best for"]}
            rows={[
              ["Sell as add-ons", "Offer each on every delivery at a set price", "Raising average order on every listing"],
              ["Include in top package", "Free in Signature, paid on the others", "Making the top package the obvious choice"],
              ["Bundle price", "Website and kit together for less than both", "Agents who want everything with one click"],
              ["Include free for everyone", "A reason to book you over a cheaper shooter", "Winning new agents in a crowded market"],
            ]}
          />
          <p>
            Because the kit is generated from photos you already edited, your cost is a few minutes of review, so almost
            all of the price is margin. Agents also reuse it: their headshot, brokerage logo and colors are saved and
            applied on the next listing.
          </p>
          <ProductCallout title="Set prices once, and the offer appears on every delivery">
            <p>
              In ShootPortal, set each product to Included, Paid add-on or not offered. The defaults are $49 for the property website
              and $29 for the Social Media Kit; change them, add a bundle price, or override per project. The agent sees
              the offer on delivery and pays by card or adds it to the invoice, and the money goes to your own Stripe
              account. Selling is off until you turn it on, and a refund takes the site offline. See the{" "}
              <SiteLink href="/property-websites">property websites</SiteLink> page, or read{" "}
              <BlogLink slug="how-to-sell-property-websites-to-agents">how to sell property websites to agents</BlogLink>.
            </p>
          </ProductCallout>
          <Figure caption="Real ShootPortal screen: Marketing Kit settings, where you set the property website and Social Media Kit to included, paid or not offered, at prices you choose.">
            <AppScreen view="marketing-kit-tab" />
          </Figure>
          <InlineCta
            trialDays={ctx.trialDays}
            title="Earn more per listing without another shoot"
            body="Turn on the Marketing Kit, set your prices, and offer every agent a property website and social posts built from the photos you just delivered."
          />
        </>
      ),
    },
    {
      id: "travel-fees",
      title: "How to charge travel fees for real estate photography",
      tocLabel: "Travel fees",
      body: () => (
        <>
          <p>
            Agents expect one package price in your core area. Beyond it, a travel fee keeps a 50-mile drive from eating
            the margin on an entry package. The fair, explainable way to charge it is by driving distance: the miles you
            actually drive, not a ZIP code or a straight line on a map.
          </p>
          <h3>Two models that work</h3>
          <ComparisonTable
            caption="Travel fee models with example numbers (illustrative, set your own)"
            columns={["Model", "Example rule", "A home 40 driving miles away"]}
            rows={[
              ["Distance tiers", "0 to 25 mi free; 25 to 50 mi $40; 50 to 75 mi $75; 75+ mi quote", "$40"],
              ["Per mile after free miles (one way)", "25 free miles, then $1.50 per mile", "15 billable miles = $22.50"],
              ["Per mile, round trip", "25 free miles, then $1.50 per mile both ways", "30 billable miles = $45"],
            ]}
            note="Example rates only. Base yours on vehicle cost per mile plus the value of your time on the road."
          />
          <p>
            Try your own numbers in the free <SiteLink href="/tools/photography-travel-fee-calculator">photography travel fee calculator</SiteLink>.
          </p>
          <p>
            For reference, PFRE&apos;s 2021 commercial article used a $1.50-per-mile example. Your own number should
            come from your vehicle cost per mile and what an hour of driving costs you in shoots you can&apos;t take. A
            two-hour round trip on a one-hour shoot is a three-hour job.
          </p>
          <h3>Set a limit and a service area</h3>
          <ul>
            <li>
              <strong>A maximum fee.</strong> If a trip would cost more than your maximum, quote travel by hand instead
              of sending a surprising number. Tools that add travel to the quote for you are compared in{" "}
              <BlogLink slug="photography-estimate-software">photography estimate software</BlogLink>.
            </li>
            <li>
              <strong>A service area.</strong> Addresses outside it can require a custom quote, so a 90-mile luxury job
              becomes a conversation, not an automatic fee.
            </li>
            <li>
              <strong>The right starting point.</strong> With a team, measure from where the assigned photographer
              starts, not only your office.
            </li>
          </ul>
          <Figure caption="Real ShootPortal screen: right after requesting a shoot, the agent sees the instant estimate with the travel fee already added, then can book a time or request without scheduling.">
            <PhoneScreen view="phone-booking-estimate" />
          </Figure>
          <p>
            In ShootPortal, travel is priced from the real driving distance to the property: per mile with free miles
            (one way or round trip) or by distance tiers, with an optional maximum. The fee is measured from your
            business address, and you can require a quote for addresses outside your service area. The fee appears on
            the agent&apos;s instant estimate, so you never waive one because you didn&apos;t want to look it up. The
            same drive times feed scheduling: if you turn on Instant Booking (it&apos;s optional), open times already
            allow for <BlogLink slug="scheduling-app-drive-time-real-estate-photographers">real drive time between shoots</BlogLink>. See{" "}
            <SiteLink href="/photography-booking-software">photography booking software</SiteLink> for how it works.
          </p>
        </>
      ),
    },
    {
      id: "luxury-commercial",
      title: "Pricing luxury listings and commercial real estate",
      tocLabel: "Luxury and commercial",
      body: () => (
        <>
          <h3>Luxury properties</h3>
          <p>
            There&apos;s no published benchmark for luxury listing photography, and the work varies too much for one
            figure to mean anything. <BlogLink slug="luxury-real-estate-photography">Luxury jobs</BlogLink> take more time on site, more images, more detailed editing, often
            twilight and aerial, sometimes more than one visit. Quote them as custom projects: estimate the hours, add
            the add-ons, and price above your standard tiers.
          </p>
          <h3>Commercial real estate</h3>
          <p>
            PFRE&apos;s <Ext href={PFRE_COMMERCIAL}>commercial pricing article</Ext> (Oct. 3, 2021) gives example hourly
            rates of about $85 to $120 at the low end and $165 to $200 at the high end, with package examples around
            $1,500 for a small retail property, $2,500 for a mid-rise office and $4,000+ for multi-building properties.
            Thumbtack&apos;s photography page adds that a <BlogLink slug="commercial-real-estate-photography">commercial job</BlogLink> with multiple structures may exceed $2,000.
            Commercial clients expect clear usage rights and longer lead times. Treat those as dated examples and quote
            per project.
          </p>
        </>
      ),
    },
    {
      id: "package-profitability",
      title: "How to check if your real estate photography packages are profitable",
      tocLabel: "Package profitability",
      body: () => (
        <>
          <p>
            A package can be popular and still lose money. For each package, add up the time it really takes and what
            that time costs, then compare with the price.
          </p>
          <ol>
            <li>
              <strong>Total the hours:</strong> driving, on site, culling and editing, uploading and delivery, and admin
              such as booking and invoicing.
            </li>
            <li>
              <strong>Multiply by your hourly value:</strong> the <BlogLink slug="how-much-do-real-estate-photographers-make">income you need</BlogLink> plus overhead, divided by billable
              hours.
            </li>
            <li>
              <strong>Add direct costs:</strong> outsourced editing, tour hosting, floor plan drafting, vehicle cost and a
              share of equipment, insurance and software.
            </li>
            <li>
              <strong>Compare with the price:</strong> <SiteLink href="/tools/photography-profit-calculator">if the margin is thin</SiteLink>, raise the price, include less, or move a
              time-heavy item into an add-on.
            </li>
          </ol>
          <p>
            The drone pricing guide includes an{" "}
            <BlogLink slug="drone-photography-pricing-guide">interactive cost-plus worksheet</BlogLink> that works for
            listing packages too. Your entry package is the one most likely to fail this test; that&apos;s fine if
            it&apos;s a deliberate on-ramp, not if it&apos;s what most agents buy.
          </p>
          <h3>Editing: in-house or outsourced?</h3>
          <p>
            Editing is often the biggest cost in a listing package. In-house costs your time; outsourcing costs money
            per image or set but makes turnaround predictable. Get <BlogLink slug="outsourcing-real-estate-photo-editing">current quotes</BlogLink> for your typical shoot and compare
            them with your in-house time cost. If you edit in-house, ShootPortal&apos;s photo editor opens 38 RAW
            formats by editing the full-size image stored in the file (the RAW original is kept), merges 2 to 9
            brackets into HDR, copies adjustments across a batch and saves straight to the project, with no export and
            re-upload.
          </p>
          <p>
            One more line belongs in the math: admin. Answering the &quot;how much for a 3,200 sq ft with drone?&quot;
            text, working out travel, sending a payment link and re-sending downloads can add up to a real slice of an
            entry package. Cutting that time is often easier than <SiteLink href="/resources/photography-price-increase-letter">winning a price increase</SiteLink>.
          </p>
          <FreeResourceCallout tool="real-estate-pricing" note="Check the profit on your packages and add-ons with your own numbers, then download a price list by square footage." />
        </>
      ),
    },
    {
      id: "service-menu-and-estimates",
      title: "Publishing your price list and sending professional estimates",
      tocLabel: "Price list and estimates",
      body: (ctx) => (
        <>
          <p>
            A clear service menu does half your selling. Agents should see what each package includes, what it starts
            at and which add-ons exist without emailing you. For custom work, send a formal estimate that lists each
            item, the travel fee and how long the price is valid. To start from a finished layout, use the free{" "}
            <SiteLink href="/resources/real-estate-photography-pricing-template">real estate photography pricing template</SiteLink>, which
            includes three example price sheets.
          </p>
          <Figure caption="A sample listing estimate with a square-footage package, add-ons and a travel fee by driving distance. Illustrative numbers, not market rates.">
            <SampleEstimate
              title="412 Riverbend Ln: 3,100 sq ft listing"
              client="Maya Ortiz, listing agent"
              lines={[
                { label: "Listing Plus package", detail: "3,000 to 3,999 sq ft tier, up to 35 photos", amount: 395 },
                { label: "Virtual twilight", detail: "2 images", amount: 70 },
                { label: "Property website", detail: "Luxury design, agent branding", amount: 49 },
                { label: "Travel fee (38 miles)", detail: "25 to 50 mile tier, driving distance", amount: 40 },
              ]}
            />
          </Figure>
          <h3>A price list is not a quoting system</h3>
          <p>
            Agents compare every invoice with the last one, so consistency is part of the price: the same tier for the
            same square footage, the same travel fee for the same town, and add-ons that never slip off the bill. The
            usual leaks are small and constant: a waived travel fee, a twilight image promised by text and never
            invoiced, a gallery sent before the balance is paid.
          </p>
          <ProductCallout title="Your package menu becomes the form agents order from">
            <p>
              In ShootPortal, each service has a description, a &quot;starting at&quot; label, an includes list and line
              items. Your services appear on your business website, and Book a Shoot opens your request form with
              address lookup. When an agent picks a package and enters the address, they see a preliminary estimate
              with the travel fee from driving distance. No back-and-forth texts, and no account for the agent to
              create.
            </p>
            <p>
              For custom jobs, send an estimate with versions, a valid-until date and a PDF. The agent approves online, the
              <BlogLink slug="collect-deposits-online-photographers">deposit can be collected on approval</BlogLink>, and downloads can stay locked until the balance is paid. Payments go
              to your own Stripe account, and ShootPortal takes 0% of them.
            </p>
          </ProductCallout>
          <Figure caption="Real ShootPortal screens: your service catalog with starting prices (left), and the instant estimate the agent sees right after requesting a shoot (right).">
            <TwoSidedScreens business="services" client="portal-estimate" />
          </Figure>
          <p>
            The same platform runs the rest of the business: a{" "}
            <SiteLink href="/real-estate-photography-website">real estate photography website</SiteLink> in one of six
            designs with a page for every town you serve, optional Instant Booking, a calendar with drive time that sends
            shoots to Google Calendar or Outlook, the photo editor, video review, branded delivery and the listing marketing
            above. Compare platforms in our guide to{" "}
            <BlogLink slug="best-real-estate-photography-software">real estate photography software</BlogLink>, or see
            how to collect payment in{" "}
            <BlogLink slug="get-paid-before-delivering-real-estate-photos">getting paid before delivering photos</BlogLink>.
          </p>
          <AllInOnePlatform intro="Your price list is only the start. One subscription runs the website agents find you on, the request form with travel fees, scheduling, editing, video review, payments, delivery and the listing marketing you sell as an add-on." />
          <TrialCard
            trialDays={ctx.trialDays}
            title="Put your price list to work: instant estimates and a new add-on line"
            body={
              <>
                Start from a service template, swap in your tiers and add-ons, set your travel rule by driving distance,
                turn on the Marketing Kit at your prices, and request a test shoot from your own form to see exactly what
                an agent sees.
                {ctx.studioMonthly ? <> One plan with every feature, {ctx.studioMonthly}/month.</> : null}
              </>
            }
            secondaryHref="/pricing"
            secondaryLabel="See pricing"
          />
          <FreeResourceCallout resource="real-estate-photography-pricing-sheet" />
        </>
      ),
    },
    {
      id: "raising-prices",
      title: "When and how to raise your real estate photography prices",
      tocLabel: "Raising prices",
      body: () => (
        <>
          <p>
            It&apos;s easy to wait too long, because agents are repeat clients and the conversation feels personal.
            Signals it&apos;s time: your calendar is regularly full, your cost-plus floor has risen above your entry
            package, or agents book without asking about price.
          </p>
          <ul>
            <li>
              <strong>Give notice.</strong> Announce new rates ahead of time and honor existing quotes and bookings.
            </li>
            <li>
              <strong>Raise packages, not the relationship.</strong> Adjusting tiers or moving an item into an add-on
              often lands better than a flat increase.
            </li>
            <li>
              <strong>Add value as you raise.</strong> Including a property website in the middle package makes a
              higher price easier to accept.
            </li>
            <li>
              <strong>Know your best clients.</strong> Look at revenue per agent before offering anyone volume pricing.
            </li>
          </ul>
          <Figure caption="Real ShootPortal screen: a client list with lifetime revenue per client, useful when deciding who gets volume pricing (sample client data).">
            <ProductPreview view="clients" />
          </Figure>
          <p>
            Still in your first year? The guide to{" "}
            <BlogLink slug="how-to-start-real-estate-photography-business">starting a real estate photography business</BlogLink>{" "}
            covers launch prices without anchoring yourself too low, and{" "}
            <BlogLink slug="real-estate-photography-automation">real estate photography automation</BlogLink> shows how
            to cut the admin hours that drag down your margin.
          </p>
          <KeyTakeaways
            items={[
              <>Published averages sit roughly between $150 and $310 per shoot; check your local market.</>,
              <>Tier base packages by square footage and tie a photo count to each tier.</>,
              <>Build three packages around what agents order most: video, aerial and 3D.</>,
              <>Charge travel by driving distance beyond a free zone, with a maximum or quote rule for far jobs.</>,
              <>Sell a property website and Social Media Kit as high-margin add-ons, or include them to win agents.</>,
              <>Test every package against cost-plus, and raise prices with notice when the numbers say so.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How much do real estate photographers charge per listing?",
      answerText:
        "Published averages fall in the low-to-mid hundreds of dollars. Thumbtack's 2025 guides report about $286 to $305 on average, HomeGuide (2024) says $150 to $300, and HomeJab's 2017 to 2021 order data averaged $229. Your price depends on your market, home sizes, add-ons and costs.",
      answer: (
        <p>
          Published averages fall in the low-to-mid hundreds of dollars. Thumbtack&apos;s 2025 guides report about $286
          to $305 on average, HomeGuide (2024) says $150 to $300, and HomeJab&apos;s 2017 to 2021 order data averaged
          $229. Your price depends on your market, home sizes, add-ons and costs.
        </p>
      ),
    },
    {
      question: "Should I price real estate photography by square footage?",
      answerText:
        "Square-footage tiers are a common and fair structure because home size drives shoot and editing time. Keep the tiers few and wide, tie a photo count to each tier, and add a custom-quote rule for very large homes.",
      answer: (
        <p>
          Square-footage tiers are a common and fair structure because home size drives shoot and editing time. Keep the
          tiers few and wide, tie a photo count to each tier, and add a custom-quote rule for very large homes.
        </p>
      ),
    },
    {
      question: "How much should a real estate photographer charge for travel?",
      answerText:
        "Charge by driving distance beyond a free zone. Common models are distance tiers (for example free up to 25 miles, then a flat fee per band) or a per-mile rate after a set number of free miles, one way or round trip. Base the rate on vehicle cost and your time, set a maximum, and quote far-away jobs by hand.",
      answer: (
        <p>
          Charge by driving distance beyond a free zone. Common models are distance tiers (for example free up to 25
          miles, then a flat fee per band) or a per-mile rate after a set number of free miles, one way or round trip.
          Base the rate on vehicle cost and your time, set a maximum, and quote far-away jobs by hand.
        </p>
      ),
    },
    {
      question: "What add-ons do real estate agents order most?",
      answerText:
        "In HomeJab's 2025 order data, video walkthroughs were nearly 17% of orders (over 20% by late 2025), aerial 13 to 16%, 3D tours nearly 12% by early 2025, virtual twilight over 7% by September 2025 and floor plans 2 to 5%. That's one marketplace's data, not the whole industry.",
      answer: (
        <p>
          In HomeJab&apos;s 2025 order data, video walkthroughs were nearly 17% of orders (over 20% by late 2025), aerial
          13 to 16%, 3D tours nearly 12% by early 2025, virtual twilight over 7% by September 2025 and floor plans 2 to
          5%. That&apos;s one marketplace&apos;s data, not the whole industry.
        </p>
      ),
    },
    {
      question: "How much should I charge for a property website or social media kit?",
      answerText:
        "Because they're built from photos you already delivered, almost all of the price is margin. In ShootPortal the defaults are $49 for a property website and $29 for the Social Media Kit, and you can change them, set a bundle price, override per project, or include them free in a top package to win agents.",
      answer: (
        <p>
          Because they&apos;re built from photos you already delivered, almost all of the price is margin. In
          ShootPortal the defaults are $49 for a property website and $29 for the Social Media Kit, and you can change
          them, set a bundle price, override per project, or include them free in a top package to win agents.
        </p>
      ),
    },
    {
      question: "How much should I charge for twilight photos or floor plans?",
      answerText:
        "No consumer cost guide publishes reliable prices for these. Price them from your costs: time on site, travel, editing or vendor fees, and margin. Treat on-site twilight as its own short shoot rather than a small add-on.",
      answer: (
        <p>
          No consumer cost guide publishes reliable prices for these. Price them from your costs: time on site, travel,
          editing or vendor fees, and margin. Treat on-site twilight as its own short shoot rather than a small add-on.
        </p>
      ),
    },
    {
      question: "How do I give agents an instant real estate photography quote?",
      answerText:
        "Publish your packages and add-ons as a service catalog and let agents order from a request form. In ShootPortal, the agent sees a preliminary estimate as soon as they submit, built from your prices with a travel fee from driving distance, and never has to create an account. You send the official estimate for approval when the job needs one.",
      answer: (
        <p>
          Publish your packages and add-ons as a service catalog and let agents order from a request form. In
          ShootPortal, the agent sees a preliminary estimate as soon as they submit, built from your prices with a
          travel fee from driving distance, and never has to create an account. You send the official estimate for
          approval when the job needs one.
        </p>
      ),
    },
  ],
  related: [
    "how-to-sell-property-websites-to-agents",
    "drone-photography-pricing-guide",
    "how-to-start-real-estate-photography-business",
  ],
  cta: {
    title: "Quote every listing the same way, and earn more on each one.",
    body: "Publish your packages, give agents an instant estimate with travel by driving distance, collect the deposit on approval, and sell a property website and Social Media Kit on the same invoice.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

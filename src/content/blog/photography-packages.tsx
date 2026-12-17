import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  KeyTakeaways,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { ChecklistCard } from "@/components/blog/business-diagrams";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { TwoSidedScreens } from "@/components/blog/app-screen";

const THUMBTACK_PHOTO = "https://www.thumbtack.com/p/photographer-prices";
const HOMEJAB_2025 = "https://homejab.com/top-real-estate-photography-services-of-2025/";
const DECOY_STUDY = "https://doi.org/10.1086/208899";
const COMPROMISE_STUDY = "https://doi.org/10.1177/002224379202900301";

export const article: BlogArticle = {
  slug: "photography-packages",
  title: "Photography Packages for Real Estate: How to Build Tiers Agents Actually Buy",
  seoTitle: "Photography Packages: How to Build Tiers Agents Buy",
  description:
    "The best photography packages for real estate are three tiers by home size plus add-ons; a basic shoot averages $305 on Thumbtack. See an example table.",
  excerpt:
    "How to design real estate photography packages: what goes in each tier, how to price them by home size, which services to keep as add-ons, how anchoring and the middle option shape what agents pick, and how to name and present packages so agents order without a phone call.",
  category: "pricing-payments",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "photography packages",
  secondaryKeywords: [
    "real estate photography packages",
    "photography package ideas",
    "photography package pricing",
    "good better best pricing photography",
    "photography packages and add-ons",
    "how to create photography packages",
    "photography package names",
  ],
  readingMinutes: 8,
  cover: {
    variant: "layers",
    tint: "indigo",
    label: "Pricing Guide",
    alt: "Illustration of stacked layers representing package tiers on an indigo background",
  },
  quickAnswer: {
    heading: "How should you build real estate photography packages?",
    points: [
      <>
        <strong>Offer three tiers</strong> (good, better, best) and design the middle one as the package most agents
        should buy.
      </>,
      <>
        <strong>Price each tier by home size</strong> so a condo and a large home don&apos;t cost the same.
      </>,
      <>
        <strong>Keep the rest as add-ons:</strong> drone, twilight, video, floor plans, 3D tours, a property website,
        rush delivery and travel.
      </>,
      <>
        <strong>Name packages by outcome and show what&apos;s included</strong>, with a &quot;starting at&quot; price,
        on your website and order form.
      </>,
      <>
        <strong>Anchor with the national data:</strong> Thumbtack&apos;s average for a basic real estate shoot is $305
        ($236 to $394).
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The photography packages that work best for real estate are three tiers (good, better, best), each priced by
        home size, with everything else sold as add-ons. Agents pick a tier in seconds, the middle tier carries your
        most popular services, and add-ons such as drone, twilight and a property website (<BlogLink slug="how-to-upsell-real-estate-agents">real estate photography upsells</BlogLink>) raise the order without
        complicating the menu.
      </p>
      <p>
        This guide is about the design of the menu: what goes in each tier, how to scale prices by square footage,
        which services to leave as add-ons, how anchoring shapes what agents choose, and how to name and present packages
        so agents can order without calling you. For the market rates themselves, see the{" "}
        <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink>.
      </p>
      <Callout tone="note" title="About the numbers">
        <p>
          Market figures link to their sources, checked December 16, 2026. Package names, contents and prices in the
          tables are illustrative examples, not market rates. Price from your own costs and local market.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "what-goes-in",
      title: "What should a real estate photography package include?",
      tocLabel: "What to include",
      body: () => (
        <>
          <p>
            Agents compare packages on a few specific points. Spell out every one of them in each tier, so nobody has to
            ask and nothing is assumed:
          </p>
          <Figure caption="Checklist: the terms every package description should state.">
            <ChecklistCard
              groups={[
                {
                  title: "Deliverables",
                  items: [
                    "Number of edited photos (or a range by home size)",
                    "Exterior and interior coverage, and whether community amenities are included",
                    "File versions: MLS-sized and full resolution, branded and unbranded",
                  ],
                },
                {
                  title: "Terms",
                  items: [
                    "Turnaround time, such as next business day",
                    "Editing level: color correction, window pulls, sky replacement",
                    "Home size the price covers, and what happens above it",
                    "Travel area included before a travel fee applies",
                  ],
                },
              ]}
            />
          </Figure>
          <p>
            Thumbtack&apos;s <Ext href={THUMBTACK_PHOTO}>photographer price table</Ext> notes that time on site, editing
            quality, property size and the need for aerial photos all move the price of a real estate shoot. Those are
            the same variables your tiers should separate.
          </p>
        </>
      ),
    },
    {
      id: "good-better-best",
      title: "How do you structure good, better, best photography packages?",
      tocLabel: "Good, better, best",
      body: () => (
        <>
          <p>
            Three tiers is a familiar pattern, and consumer research suggests why the middle one sells. In a 1992 study
            in the Journal of Marketing Research, Simonson and Tversky described{" "}
            <Ext href={COMPROMISE_STUDY}>extremeness aversion</Ext>: an option tends to gain share when it sits between
            two others rather than at an end of the range. A 1982 Journal of Consumer Research study by Huber, Payne and
            Puto found that <Ext href={DECOY_STUDY}>adding an asymmetrically dominated option</Ext> (one that is clearly
            worse than another option in the set) can increase the share of the option that beats it. Neither study was
            about photography, so treat them as reasons to test a structure, not guarantees.
          </p>
          <p>Applied to a listing menu:</p>
          <ul>
            <li>
              <strong>Entry tier (good):</strong> photos only. It serves price-sensitive agents and small listings, and
              makes the middle tier look like the sensible step up.
            </li>
            <li>
              <strong>Middle tier (better):</strong> the package you want most agents to buy. Put your most-ordered
              add-on in it, usually drone stills or a <BlogLink slug="how-much-to-charge-for-real-estate-video">short video clip</BlogLink>, and price it so the upgrade from the entry tier
              costs less than buying that add-on alone.
            </li>
            <li>
              <strong>Top tier (best):</strong> the anchor for premium listings. It makes the middle tier&apos;s price
              look reasonable, and some agents will buy it for their best listings.
            </li>
          </ul>
          <p>
            HomeJab&apos;s <Ext href={HOMEJAB_2025}>2025 service report</Ext>, based on its own national order data,
            gives one view of what agents add: video walkthroughs nearly 17% of orders on average in 2025, aerial 13 to
            16%, <BlogLink slug="how-to-make-virtual-tour">3D tours</BlogLink> nearly 12% by early 2025, virtual twilight over 7% by September 2025, and floor plans 2 to 5%.
            It&apos;s one marketplace, but it suggests video and aerial earn a place in the middle and top tiers, while
            floor plans fit better as an add-on.
          </p>
        </>
      ),
    },
    {
      id: "example-table",
      title: "What does an example real estate photography package menu look like?",
      tocLabel: "Example package table",
      body: () => (
        <>
          <p>
            The table below shows the structure, not the prices to charge. Each tier has a clear job, and the middle one
            includes the service agents most often add.
          </p>
          <ComparisonTable
            caption="Illustrative package menu (example contents and prices, not market rates)"
            columns={["", "Listing Essentials", "Listing Feature", "Listing Showcase"]}
            rows={[
              ["Best for", "Condos, rentals, budget listings", "Most listings", "Premium and luxury listings"],
              ["Edited photos", "Up to 25", "Up to 35", "Up to 50"],
              ["Drone", "Add-on", "5 aerial stills", "Aerial stills and an aerial video clip"],
              ["Video", "Add-on", "Short vertical clip for social", "Walkthrough video"],
              ["Twilight", "Add-on", "Add-on", "2 virtual twilight images"],
              ["Property website", "Add-on", "Add-on", "Included"],
              ["Turnaround", "Next business day", "Next business day", "Next business day"],
              ["Under 2,000 sq ft", "$200", "$350", "$600"],
              ["2,000 to 3,499 sq ft", "$250", "$400", "$675"],
              ["3,500 sq ft and up", "$325", "$475", "Quoted"],
            ]}
            note="Example only. For reference, Thumbtack lists the national average for a real estate and architectural photography job at $305, typically $236 to $394 (checked December 16, 2026); that's for a basic shoot, comparable to an entry tier."
          />
          <h3>Pricing tiers by home size</h3>
          <p>
            Bigger homes take longer to shoot and edit, so price bands by square footage protect your margin. Keep the
            bands wide (three or four is plenty) and quote the very large homes by hand. Increase each band by a
            consistent step, and check that the step covers the extra time. The free{" "}
            <SiteLink href="/resources/real-estate-photography-pricing-template">real estate photography pricing template</SiteLink>{" "}
            lays this out as a price sheet by home size, with three example sheets you can edit.
          </p>
          <h3>Naming packages</h3>
          <p>
            Names should tell an agent which listing each tier is for. &quot;Listing Essentials, Feature and
            Showcase&quot; or &quot;Condo, Home and Estate&quot; do that; &quot;Bronze, Silver and Gold&quot; or
            &quot;Package A&quot; don&apos;t. Keep the same names everywhere: website, order form, estimate and invoice.
          </p>
        </>
      ),
    },
    {
      id: "add-ons",
      title: "Which services should be add-ons instead of packages?",
      tocLabel: "Add-ons",
      body: () => (
        <>
          <p>
            An add-on is anything most agents don&apos;t need on most listings, or anything whose cost varies too much to
            fit a flat tier. Common ones:
          </p>
          <ComparisonTable
            caption="Common real estate photography add-ons and how to price them"
            columns={["Add-on", "Why it's an add-on", "Pricing approach"]}
            rows={[
              ["Drone stills or video", "Needed on homes with land, water or views; not every condo", "Flat fee; include in middle and top tiers"],
              ["On-site twilight", "A second visit or a long wait at dusk, plus blending", "Price as its own short shoot"],
              ["Virtual twilight", "Per-image editing cost", "Per image"],
              ["Listing video", "Large editing time; formats vary", "By finished product (social clip vs walkthrough)"],
              ["Floor plans and 3D tours", "Time and cost scale with square footage", "By home size"],
              ["Property website and social posts", "Built from photos already edited", "Flat fee, or included in the top tier"],
              ["Rush delivery", "Pushes other work back", "Flat fee"],
              ["Travel beyond your core area", "Drive time and miles", "By driving distance, per mile or in tiers"],
            ]}
          />
          <p>
            Twilight is the add-on most worth pricing carefully, because the time cost is easy to underestimate; the{" "}
            <BlogLink slug="twilight-real-estate-photography">twilight real estate photography</BlogLink> guide covers
            timing and prep. Listing marketing is the opposite: your cost is a few minutes once the photos are edited.
            See <BlogLink slug="how-to-sell-property-websites-to-agents">how to sell property websites to agents</BlogLink>{" "}
            for pricing and pitch.
          </p>
        </>
      ),
    },
    {
      id: "presenting",
      title: "How should you present photography packages on your website?",
      tocLabel: "Presenting packages",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Show all three tiers side by side",
                body: <>Same order every time, entry on the left, with the middle tier visually marked as the one most agents pick.</>,
              },
              {
                title: "Lead with a starting price",
                body: <>&quot;From $350&quot; for the smallest size band, with the bands listed underneath. Hidden prices make agents call someone else.</>,
              },
              {
                title: "List what's included as bullets",
                body: <>Photo count, drone, video, turnaround. Agents scan; they don&apos;t read paragraphs.</>,
              },
              {
                title: "Put add-ons in one short list below",
                body: <>Each with a price or a clear rule (per image, by home size, by distance).</>,
              },
              {
                title: "Make ordering one step from the menu",
                body: <>A Book a Shoot button next to the packages, leading to a form that uses the same names and prices.</>,
              },
            ]}
          />
          <p>
            For custom jobs that don&apos;t fit a tier, send a written quote with the same names and line items. The free{" "}
            <SiteLink href="/tools/photography-quote-builder">photography quote builder</SiteLink> makes a branded PDF
            with optional add-ons, a <BlogLink slug="photography-deposit-and-cancellation-policy">deposit and terms</BlogLink>.
          </p>
          <ProductCallout title="Agents pick a package and add-ons, and see the estimate right away">
            <p>
              In ShootPortal, each package and each add-on is a service in your catalog, with a description, a
              &quot;starting at&quot; label, an includes list and line items. Your services appear on your business
              website, and Book a Shoot opens your request form. An agent can pick several services, enter the address
              and see one combined preliminary estimate from your prices, including the travel fee by driving distance.
            </p>
            <p>
              The property website and Social Media Kit can be offered as included or paid add-ons, set per project,
              with an optional bundle price, so you can include them in your top tier and sell them on the others. See{" "}
              <SiteLink href="/photography-booking-software">photography booking software</SiteLink>.
            </p>
          </ProductCallout>
          <Figure caption="Real ShootPortal screens from the Coastal Light Media demo account: the service catalog with starting prices (left) and the instant estimate an agent sees on a phone right after requesting a shoot (right).">
            <TwoSidedScreens business="services" client="phone-booking-estimate" />
          </Figure>
        </>
      ),
    },
    {
      id: "mistakes",
      title: "What are the most common photography package mistakes?",
      tocLabel: "Common mistakes",
      body: () => (
        <>
          <ul>
            <li>
              <strong>Too many tiers.</strong> Five packages times four size bands is twenty prices. Agents stall, and
              you lose the effect of a clear middle option.
            </li>
            <li>
              <strong>One price for every home.</strong> A flat rate loses money on large homes.
            </li>
            <li>
              <strong>A middle tier that saves nothing.</strong> If the middle tier costs the same as entry plus the
              add-on, there&apos;s no reason to choose it.
            </li>
            <li>
              <strong>Add-ons that never get billed.</strong> A twilight image promised by text and forgotten on the
              invoice is free work. Put every add-on on the order form and the estimate.
            </li>
            <li>
              <strong>Never revisiting prices.</strong> Review the menu at least once a year against your costs and what
              agents actually order.
            </li>
          </ul>
          <KeyTakeaways
            items={[
              <>Three tiers, priced by home size, with the middle tier built to be the obvious choice.</>,
              <>Keep variable or occasional services as add-ons with a clear pricing rule.</>,
              <>Name tiers by listing type and use the same names on the site, form, estimate and invoice.</>,
              <>Use national data ($305 average basic shoot on Thumbtack) as a reference, then price from your costs.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How many photography packages should I offer?",
      answerText:
        "Three is the usual choice: an entry tier, a middle tier you want most clients to buy, and a premium tier that anchors the top. Research on consumer choice (Simonson and Tversky, 1992) found that options tend to gain share when they sit between two others, which is one reason the middle tier sells.",
      answer: (
        <p>
          Three is the usual choice: an entry tier, a middle tier you want most clients to buy, and a premium tier that
          anchors the top. Research on consumer choice (<Ext href={COMPROMISE_STUDY}>Simonson and Tversky, 1992</Ext>)
          found that options tend to gain share when they sit between two others, which is one reason the middle tier
          sells.
        </p>
      ),
    },
    {
      question: "Should I show prices for my photography packages on my website?",
      answerText:
        "For real estate work, yes. Agents order often and compare quickly, so a starting price for each tier, with size bands and an add-on list, lets them book without calling. Quote only unusual jobs by hand.",
      answer: (
        <p>
          For real estate work, yes. Agents order often and compare quickly, so a starting price for each tier, with size
          bands and an add-on list, lets them book without calling. Quote only unusual jobs by hand.
        </p>
      ),
    },
    {
      question: "How much should a basic real estate photography package cost?",
      answerText:
        "Thumbtack's national price table lists real estate and architectural photography at an average of $305 a job, typically $236 to $394. Use that as a reference for a basic photo-only tier, then set your own price from your costs, local market and home sizes.",
      answer: (
        <p>
          <Ext href={THUMBTACK_PHOTO}>Thumbtack&apos;s national price table</Ext> lists real estate and architectural
          photography at an average of $305 a job, typically $236 to $394. Use that as a reference for a basic photo-only
          tier, then set your own price from your costs, local market and home sizes.
        </p>
      ),
    },
    {
      question: "Should drone be included in a package or sold as an add-on?",
      answerText:
        "Both. Offer drone as an add-on on the entry tier and include it in the middle and top tiers. HomeJab's 2025 order data put aerial at 13 to 16% of its orders, so many agents want it, but not every condo needs it.",
      answer: (
        <p>
          Both. Offer drone as an add-on on the entry tier and include it in the middle and top tiers.{" "}
          <Ext href={HOMEJAB_2025}>HomeJab&apos;s 2025 order data</Ext> put aerial at 13 to 16% of its orders, so many
          agents want it, but not every condo needs it.
        </p>
      ),
    },
    {
      question: "What should I name my photography packages?",
      answerText:
        "Name them by the listing they suit, such as Condo, Home and Estate, or Essentials, Feature and Showcase. Generic names like Bronze, Silver and Gold don't tell an agent which to pick. Use the same names on your website, order form, estimates and invoices.",
      answer: (
        <p>
          Name them by the listing they suit, such as Condo, Home and Estate, or Essentials, Feature and Showcase.
          Generic names like Bronze, Silver and Gold don&apos;t tell an agent which to pick. Use the same names on your
          website, order form, estimates and invoices.
        </p>
      ),
    },
  ],
  related: [
    "real-estate-photography-pricing-guide",
    "how-to-sell-property-websites-to-agents",
    "how-much-do-real-estate-photographers-make",
  ],
  cta: {
    title: "Turn your package menu into an order form",
    body: "List each package and add-on once, and agents see an instant estimate with travel by driving distance, pick a time if you allow it, and pay the deposit online when they approve the quote.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

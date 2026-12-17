import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, ComparisonTable, Ext, Figure, SiteLink, Steps } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

const ROUTES_COMPUTE = "https://developers.google.com/maps/documentation/routes/compute_route_directions";
const ROUTES_TRAFFIC = "https://developers.google.com/maps/documentation/routes/config_trade_offs";
const IRS_MILEAGE = "https://www.irs.gov/tax-professionals/standard-mileage-rates";

export const article: BlogArticle = {
  slug: "travel-fee-based-on-drive-time",
  title: "Travel fee based on drive time: is there an app that prices the real route, not ZIP codes?",
  seoTitle: "Travel fee based on drive time: is there an app for it?",
  description:
    "Yes. Route APIs such as Google Routes return the real driving distance and time to an address, not a ZIP circle. See how to price travel from the real route.",
  excerpt:
    "ZIP-code travel zones overcharge some clients and undercharge others. Apps that use a routing API measure the real drive to the property and add the travel fee to the quote automatically. Here is how that works, what to set, and how ShootPortal does it.",
  category: "answers",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-08",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "travel fee based on drive time",
  secondaryKeywords: [
    "travel fee by driving distance",
    "photography travel fee app",
    "automatic travel fee calculator",
    "travel fee not zip code",
    "real estate photographer travel fee",
    "drone pilot travel fee",
    "mileage fee on quote",
  ],
  readingMinutes: 4,
  cover: {
    variant: "pricetag",
    tint: "amber",
    label: "Quick Answer",
    alt: "Illustration of a price tag on an amber background",
  },
  quickAnswer: {
    heading: "Can an app charge travel from the real drive instead of ZIP codes?",
    points: [
      <>
        <strong>Yes.</strong> Booking tools that call a routing API measure the actual road route from your base to the
        property.
      </>,
      <>
        <strong>Most price on road miles, not minutes,</strong> because minutes change with traffic and miles don&apos;t.
        Road miles still follow the real drive.
      </>,
      <>
        <strong>Set free miles, then a per-mile rate or distance tiers,</strong> plus a maximum above which you quote by
        hand.
      </>,
      <>
        <strong>In ShootPortal</strong> the fee is added to the client&apos;s instant estimate from Google Routes driving
        miles the moment they request a shoot.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Yes: you can charge a <strong>travel fee based on drive time</strong> and real driving distance instead of ZIP
        codes. Booking apps that use a routing API, such as Google&apos;s Routes API, measure the actual road route from
        your base to the property and add the fee to the quote automatically.
      </p>
      <p>
        ZIP zones are the shortcut most photographers start with, and they are unfair in both directions. One rural ZIP
        can hold both a short drive and a long one, and a property across a bay can be close in a straight line but far
        by road. Pricing the real route fixes both. Here is how it works and what to set.
      </p>
    </>
  ),
  sections: [
    {
      id: "how-it-works",
      title: "How does an app measure the real drive?",
      tocLabel: "How it works",
      body: () => (
        <>
          <p>
            The app sends your starting address and the property address to a routing service. Google&apos;s Routes API{" "}
            <Ext href={ROUTES_COMPUTE}>returns the route&apos;s distanceMeters and duration</Ext>, the same numbers a
            maps app shows you. The tool converts that into a fee with your rules and puts it on the quote as its own
            line, so the client sees exactly what they are paying for.
          </p>
          <p>
            Drive time in minutes is a moving target. Google offers traffic-aware and traffic-unaware routing, and{" "}
            <Ext href={ROUTES_TRAFFIC}>TRAFFIC_UNAWARE routes are calculated without accounting for current traffic</Ext>.
            A fee priced on minutes would change depending on when the client asked. That is why most tools, ours
            included, price on the road miles of the route and use minutes for scheduling.
          </p>
          <ComparisonTable
            caption="Three ways to charge for travel"
            columns={["Method", "How it decides the fee", "Weak spot"]}
            rows={[
              ["ZIP code zones", "Which ZIP the property is in", "Ignores bridges, water and one-way roads"],
              ["Straight-line radius", "Miles as the crow flies", "Undercharges anything across a river or bay"],
              ["Real route (routing API)", "Road miles of the actual drive", "Needs software, or a maps lookup per quote"],
            ]}
          />
        </>
      ),
    },
    {
      id: "setup",
      title: "How do I set a travel fee based on the real drive?",
      tocLabel: "Setting it up",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Pick your starting point",
                body: <p>Usually your business address. Every fee is measured from there, one way.</p>,
              },
              {
                title: "Choose free miles",
                body: <p>Cover your core market at no charge so local agents never see a travel line.</p>,
              },
              {
                title: "Choose per mile or tiers",
                body: (
                  <p>
                    Per mile is precise. Tiers (for example 15 to 30 miles, then 30 and up) are easier to explain on your
                    price list.
                  </p>
                ),
              },
              {
                title: "Set a maximum",
                body: <p>Past it, quote the trip by hand: an overnight or a ferry needs a person, not a formula.</p>,
              },
            ]}
          />
          <p>
            To price the miles, start from your real cost. The IRS business standard mileage rate is{" "}
            <Ext href={IRS_MILEAGE}>72.5 cents a mile for January to June 2026 and 76 cents from July 1</Ext>, a useful
            floor for what driving costs you before you count your time. Run your own numbers in the{" "}
            <SiteLink href="/tools/photography-travel-fee-calculator">photography travel fee calculator</SiteLink>, and
            see where travel fits in a price list in our{" "}
            <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "shootportal",
      title: "How does ShootPortal calculate travel fees?",
      tocLabel: "In ShootPortal",
      body: (ctx) => (
        <>
          <p>
            A free instant quote on my website is what set my Gulf Coast business apart, and an instant quote is only
            honest if travel is already on it. ShootPortal handles that on the request form. When an agent
            requests a shoot, ShootPortal asks Google Routes for the one-way driving miles from your business address to
            the property, applies your rule, and adds a line such as &quot;Travel Fee (34 miles)&quot; to the instant
            estimate the client sees right away.
          </p>
          <ul>
            <li>Models: no fee, per mile (with free miles and an optional round trip), or up to 12 distance tiers.</li>
            <li>A maximum fee: above it, no fee is added and you get a prompt to quote travel manually.</li>
            <li>
              An optional service radius: outside it, you can require a custom quote, take the request only, or allow it
              with the travel fee.
            </li>
            <li>The miles are measured once at request time and saved on the project, so the quote never shifts.</li>
          </ul>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: the instant estimate a client sees right after requesting a shoot.">
            <AppScreen view="portal-estimate" />
          </Figure>
          <p>
            Two limits to know. The fee is always measured from the business address, not from each photographer&apos;s
            home. And it prices miles, not minutes: drive time is used for{" "}
            <BlogLink slug="scheduling-app-drive-time-real-estate-photographers">scheduling around drive time</BlogLink>,
            where Instant Booking only offers times you can reach. Clients request without creating an account; see{" "}
            <BlogLink slug="clients-book-online-without-account">booking a shoot online without an account</BlogLink>.
          </p>
          <ProductCallout
            title="Quote every shoot with travel priced from the real drive"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              Set free miles and your rate once. Every request then gets an instant estimate with the travel line already
              on it. Details are on the <SiteLink href="/photography-booking-software">booking software page</SiteLink>.
            </p>
          </ProductCallout>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Should I charge travel one way or round trip?",
      answerText:
        "Either works if you say which. Per-mile round trip is common because you drive home too. In ShootPortal, per-mile pricing has a round-trip switch, and the miles are always measured one way.",
      answer: (
        <p>
          Either works if you say which. Per-mile round trip is common because you drive home too. In ShootPortal,
          per-mile pricing has a round-trip switch, and the miles are always measured one way.
        </p>
      ),
    },
    {
      question: "Does the travel fee include live traffic?",
      answerText:
        "No. ShootPortal measures driving miles with Google Routes without live traffic, so the fee doesn't change with the time of day. Traffic is handled on the schedule side with a safety margin you set.",
      answer: (
        <p>
          No. ShootPortal measures driving miles with Google Routes without live traffic, so the fee doesn&apos;t change
          with the time of day. Traffic is handled on the schedule side with a safety margin you set.
        </p>
      ),
    },
    {
      question: "Can I charge by minutes instead of miles?",
      answerText:
        "Not directly in ShootPortal, which prices travel on driving miles. If you think in minutes, set your distance tiers to match the drives you know, for example the miles that equal about 30 and 60 minutes in your area.",
      answer: (
        <p>
          Not directly in ShootPortal, which prices travel on driving miles. If you think in minutes, set your distance
          tiers to match the drives you know, for example the miles that equal about 30 and 60 minutes in your area.
        </p>
      ),
    },
    {
      question: "Does it work outside the U.S.?",
      answerText:
        "Address lookup on the ShootPortal request form covers U.S. addresses only, so travel fees are built for U.S. businesses.",
      answer: (
        <p>
          Address lookup on the ShootPortal request form covers U.S. addresses only, so travel fees are built for U.S.
          businesses.
        </p>
      ),
    },
  ],
  related: [
    "scheduling-app-drive-time-real-estate-photographers",
    "real-estate-photography-pricing-guide",
    "clients-book-online-without-account",
  ],
  cta: {
    title: "Put the real drive on every quote",
    body: "Instant estimates with travel priced from Google Routes driving miles, free miles and a maximum you control, on a request form clients fill in without an account.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, PickGrid, SiteLink, Steps } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

const PX_GALLERY = "https://pixieset.com/pricing/";
const PX_SUITE = "https://pixieset.com/pricing-suite/";
const PX_STUDIO = "https://pixieset.com/pricing-studio-manager/";
const PX_WEBSITE = "https://pixieset.com/pricing-website/";

const faq = (question: string, text: string) => ({ question, answerText: text, answer: <p>{text}</p> });

export const article: BlogArticle = {
  slug: "pixieset-pricing",
  title: "Pixieset pricing: Client Gallery, Studio Manager and Suite compared",
  seoTitle: "Pixieset pricing 2027: Client Gallery, Suite and add-ons",
  description:
    "Pixieset Client Gallery is free or $8 to $40 a month billed yearly, and the Suite is $28 to $55. Compare every plan, add-on and when the bundle saves money.",
  excerpt:
    "Every Pixieset plan in one place: Client Gallery, Website, Studio Manager and the Suite bundle, with monthly and annual prices from Pixieset's own pricing pages, the add-ons, the 15% commission on the free plan, and the math on when the Suite is cheaper than buying apps one by one.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-02",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "pixieset pricing",
  secondaryKeywords: [
    "pixieset plans",
    "pixieset suite pricing",
    "pixieset studio manager pricing",
    "pixieset client gallery pricing",
    "pixieset website pricing",
    "how much is pixieset",
    "pixieset free plan",
    "pixieset commission",
  ],
  readingMinutes: 8,
  cover: {
    variant: "layers",
    tint: "rose",
    label: "Pricing",
    alt: "Illustration of stacked plan cards for galleries, website and studio manager with price tags",
  },
  quickAnswer: {
    heading: "Pixieset pricing at a glance",
    points: [
      <>
        <strong>Client Gallery:</strong> Free, then $8, $16, $24 or $40 a month billed annually ($10, $20, $30 or $50
        monthly). Storage runs from 3 GB to unlimited.
      </>,
      <>
        <strong>Website and Studio Manager:</strong> each Free, $12 or $18 a month billed annually ($15 or $24 monthly).
      </>,
      <>
        <strong>Suite (all apps):</strong> $28, $38 or $55 a month billed annually ($35, $50 or $65 monthly).
      </>,
      <>
        <strong>Commission:</strong> 15% on store sales on the free plan, none on any paid plan.
      </>,
      <>
        <strong>Rule of thumb:</strong> if you want paid tiers of all three apps, the Suite costs less than buying them
        separately at every level.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Pixieset pricing</strong> starts free: Client Gallery, Website and Studio Manager each have a free plan,
        and paid Client Gallery plans run $8 to $40 a month billed annually. The Pixieset Suite bundles all three for
        $28 to $55 a month billed annually, which is cheaper than paying for the apps one at a time.
      </p>
      <p>
        Every price below comes from Pixieset&apos;s own pricing pages for{" "}
        <Ext href={PX_GALLERY}>Client Gallery</Ext>, <Ext href={PX_WEBSITE}>Website</Ext>,{" "}
        <Ext href={PX_STUDIO}>Studio Manager</Ext> and the <Ext href={PX_SUITE}>Suite</Ext>, checked on 16 December
        2026. Prices are in US dollars and can change, so confirm on those pages before you buy.
      </p>
    </>
  ),
  sections: [
    {
      id: "client-gallery-pricing",
      title: "How much does Pixieset Client Gallery cost?",
      tocLabel: "Client Gallery",
      body: () => (
        <>
          <p>
            Client Gallery is the product most photographers mean when they say Pixieset: branded online galleries with
            a built-in print and product store. There are five plans, and the main differences are storage, video
            minutes and email campaigns.
          </p>
          <ComparisonTable
            caption="Pixieset Client Gallery plans, checked 16 December 2026"
            columns={["Plan", "Billed annually", "Billed monthly", "Photo storage", "Video", "Store commission"]}
            rows={[
              ["Free", "$0", "$0", "3 GB", "Not listed", "15%"],
              ["Basic", "$8/mo", "$10/mo", "10 GB", "30 min (HD)", "0%"],
              ["Plus", "$16/mo", "$20/mo", "100 GB", "1 hour (HD)", "0%"],
              ["Pro", "$24/mo", "$30/mo", "1 TB", "2 hours (4K)", "0%"],
              ["Ultimate", "$40/mo", "$50/mo", "Unlimited", "5 hours (4K)", "0%"],
            ]}
            note={<>Source: <Ext href={PX_GALLERY}>Pixieset Client Gallery pricing</Ext>.</>}
          />
          <p>
            The free plan includes unlimited galleries, the store with automatic fulfillment, coupons and gift cards, and
            up to 3 mobile gallery apps. Paid plans add a custom domain, your own logo and branding, Pixieset branding
            removed, full-resolution downloads, unlimited mobile apps and monthly email campaigns (100 on Basic, 500 on
            Plus, 5,000 on Pro and 10,000 on Ultimate). Pro adds RAW photo support and bulk sharing of collections;
            Ultimate caps RAW uploads at 1,000 GB.
          </p>
          <Callout tone="warning" title="The free plan's real cost is commission">
            <p>
              Free accounts pay a 15% commission on store sales; upgraded accounts pay none. If you sell $500 of prints
              a year on the free plan, that is $75 in commission, close to the $96 a year Basic costs billed annually.
            </p>
          </Callout>
          <h3>Client Gallery add-ons</h3>
          <ul>
            <li>Photo Editor: $12 a month.</li>
            <li><BlogLink slug="how-to-share-videos-with-clients">Extra video</BlogLink>: $5 a month per additional hour.</li>
            <li>Extra RAW storage: $15 a month per additional 1,000 GB, on Ultimate plans.</li>
            <li>Extra email: $10 a month per additional 5,000 emails.</li>
          </ul>
        </>
      ),
    },
    {
      id: "website-and-studio-manager-pricing",
      title: "How much do Pixieset Website and Studio Manager cost?",
      tocLabel: "Website and Studio Manager",
      body: () => (
        <>
          <p>
            Website is Pixieset&apos;s portfolio site builder. Studio Manager is its client management app: invoices,
            contracts with e-signatures, quotes, questionnaires, session types and booking. Both use the same three
            tiers and the same prices.
          </p>
          <ComparisonTable
            caption="Pixieset Website and Studio Manager plans, checked 16 December 2026"
            columns={["Plan", "Billed annually", "Billed monthly", "Website limits", "Studio Manager limits"]}
            rows={[
              ["Free", "$0", "$0", "15 pages, 100 photos, 5 blog posts", "Unlimited invoices; 3 contracts; 3 quotes or questionnaires; 1 session type"],
              ["Plus", "$12/mo", "$15/mo", "Unlimited pages, photos and posts; custom domain", "Unlimited contracts, quotes and questionnaires; 3 session types"],
              ["Pro", "$18/mo", "$24/mo", "Custom code, advanced fonts, URL redirects, AI copywriting", "Unlimited session types; booking reminders; retainers and tips at booking"],
            ]}
            note={
              <>
                Sources: <Ext href={PX_WEBSITE}>Website pricing</Ext> and <Ext href={PX_STUDIO}>Studio Manager pricing</Ext>.
              </>
            }
          />
          <p>
            For Studio Manager, the free plan covers basic booking and scheduling. Plus adds a booking and scheduling
            site, intake forms, waitlists, payment and document reminders, tips on invoices and your own branding. Pro
            adds booking reminders, retainer and tip collection during booking, manual booking approval and unlimited
            session types. If booking is the main reason you want Studio Manager, note that reminders for booked
            sessions are a Pro feature.
          </p>
        </>
      ),
    },
    {
      id: "suite-pricing",
      title: "How much is the Pixieset Suite?",
      tocLabel: "Suite pricing",
      body: () => (
        <>
          <p>
            The Suite bundles Client Gallery, Website, Studio Manager, the store and the mobile gallery app in one
            subscription.
          </p>
          <ComparisonTable
            caption="Pixieset Suite plans, checked 16 December 2026"
            columns={["Plan", "Billed annually", "Billed monthly", "Photo storage", "Email campaigns a month"]}
            rows={[
              ["Starter", "$28/mo", "$35/mo", "100 GB", "500"],
              ["Pro", "$38/mo", "$50/mo", "2,000 GB", "5,000"],
              ["Ultimate", "$55/mo", "$65/mo", "Unlimited", "10,000"],
            ]}
            note={<>Source: <Ext href={PX_SUITE}>Pixieset Suite pricing</Ext>.</>}
          />
          <p>
            Starter includes 1 hour of HD video storage and 3 active session types. Pro adds RAW photo support, bulk
            sharing, website custom code and URL redirects, booking reminders, retainers during booking and unlimited
            session types. Ultimate adds unlimited photo storage and 10,000 emails a month, with RAW uploads capped at
            1,000 GB. The Suite page doesn&apos;t list video allowances for Pro or Ultimate, so check before you upload
            a lot of video; extra video is $5 a month per hour.
          </p>
        </>
      ),
    },
    {
      id: "is-the-suite-worth-it",
      title: "Is the Pixieset Suite cheaper than buying apps separately?",
      tocLabel: "Suite vs separate",
      body: () => (
        <>
          <p>
            Yes, if you want paid tiers of all three apps. Here is the same level of each app bought separately
            against the matching Suite, billed annually.
          </p>
          <ComparisonTable
            caption="Pixieset apps bought separately vs the Suite, per month billed annually"
            columns={["Level", "Gallery + Website + Studio Manager", "Separate total", "Suite", "Suite saves"]}
            rows={[
              ["Starter level", "Plus $16 + Plus $12 + Plus $12", "$40", "Starter $28", "$12/mo ($144/yr)"],
              ["Pro level", "Pro $24 + Pro $18 + Pro $18", "$60", "Pro $38", "$22/mo ($264/yr)"],
              ["Ultimate level", "Ultimate $40 + Pro $18 + Pro $18", "$76", "Ultimate $55", "$21/mo ($252/yr)"],
            ]}
            note="Prices from Pixieset's four pricing pages. Totals and savings are our arithmetic."
          />
          <p>
            On monthly billing the gap is wider: $50 separately against $35 for Starter, $78 against $50 for Pro, and
            $98 against $65 for Ultimate. The Suite only stops making sense if you need just one or two apps. A
            photographer who only delivers galleries and books clients elsewhere pays less on a single Client Gallery
            plan.
          </p>
          <h3>Monthly or annual billing?</h3>
          <p>
            Annual billing saves about 15% to 25% depending on the plan (our math from the listed prices). Pixieset says subscriptions are paid
            monthly or yearly, you can switch or cancel any time, and plan changes are prorated. If you&apos;re trying
            Pixieset for the first time, start on the free plan or one month, then move to annual once you know which
            tier you use.
          </p>
        </>
      ),
    },
    {
      id: "yearly-cost",
      title: "What does Pixieset cost per year?",
      tocLabel: "Yearly cost",
      body: () => (
        <>
          <p>
            Monthly prices are easy to underestimate. Here is what common Pixieset setups cost over 12 months, on
            annual and monthly billing, before any add-ons.
          </p>
          <ComparisonTable
            caption="Pixieset yearly cost for common setups, before add-ons"
            columns={["Setup", "Billed annually", "Billed monthly for 12 months"]}
            rows={[
              ["Client Gallery Basic", "$96", "$120"],
              ["Client Gallery Plus", "$192", "$240"],
              ["Client Gallery Pro", "$288", "$360"],
              ["Client Gallery Ultimate", "$480", "$600"],
              ["Suite Starter", "$336", "$420"],
              ["Suite Pro", "$456", "$600"],
              ["Suite Ultimate", "$660", "$780"],
              ["Suite Pro + Photo Editor", "$456 + $144", "$600 + $144"],
            ]}
            note="Monthly prices from Pixieset's pricing pages multiplied by 12. The Photo Editor add-on is listed at $12 a month."
          />
          <p>
            Two things push the real number up. The first is video: if you deliver more video than your plan
            includes, each extra hour is $5 a month, every month, for as long as it stays in your account. The second
            is overlap. If you already pay for a <BlogLink slug="best-website-builder-for-real-estate-photographers">website builder</BlogLink> or a booking tool, the Suite may duplicate them, and
            a single Client Gallery plan is the cheaper choice.
          </p>
          <p>
            Payment processing is separate from the subscription. Studio Manager takes card payments online, and the
            processor&apos;s fees come out of each payment, so factor them in the same way you would with any
            invoicing tool. Our guide to{" "}
            <BlogLink slug="stripe-vs-square-vs-paypal-for-photographers">Stripe, Square and PayPal for photographers</BlogLink>{" "}
            compares processor fees.
          </p>
        </>
      ),
    },
    {
      id: "which-plan",
      title: "Which Pixieset plan should you choose?",
      tocLabel: "Which plan",
      body: () => (
        <>
          <PickGrid
            items={[
              {
                who: "Trying it out",
                pick: "Free",
                why: "Unlimited galleries and the store, at the cost of 3 GB, Pixieset branding and 15% commission on sales.",
              },
              {
                who: "Galleries only, light volume",
                pick: "Client Gallery Basic or Plus",
                why: "Your branding, full-resolution downloads and no commission, with 10 GB or 100 GB of storage.",
              },
              {
                who: "Portrait or wedding business",
                pick: "Suite Starter or Pro",
                why: "Galleries, site, contracts, questionnaires and booking in one bill. Pro if you need booking reminders and retainers.",
              },
              {
                who: "High-volume or RAW delivery",
                pick: "Client Gallery Pro or Ultimate",
                why: "1 TB or unlimited storage, 4K video and RAW support.",
              },
            ]}
          />
          <Steps
            items={[
              {
                title: "Total last year's delivered gigabytes",
                body: "Storage is the main difference between gallery tiers. Add your video hours too, since video minutes are capped by plan.",
              },
              {
                title: "Decide whether you sell prints",
                body: "If store sales matter, avoid the free plan's 15% commission as soon as sales justify a paid plan.",
              },
              {
                title: "List the apps you would actually use",
                body: "One app: buy it alone. All three at paid tiers: the Suite is cheaper.",
              },
              {
                title: "Check the booking features you need",
                body: "Booking reminders, retainers at booking and unlimited session types sit on Studio Manager Pro or Suite Pro.",
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "pixieset-for-real-estate",
      title: "Is Pixieset priced right for real estate photographers?",
      tocLabel: "For real estate work",
      body: () => (
        <>
          <p>
            Pixieset is built around session photography: galleries that sell prints, contracts and questionnaires,
            booking by session type. Its pricing pages don&apos;t mention <BlogLink slug="mls-photo-size-requirements">MLS-size downloads</BlogLink>, travel fees by distance or
            property websites, which are the daily needs of listing work. Agents rarely buy prints, so the store and its
            commission rules matter less than how fast an agent gets MLS-ready files and how you get paid.
          </p>
          <p>
            You can still deliver listing photos through Pixieset galleries and resize files yourself with a tool like
            our free <SiteLink href="/tools/mls-photo-resizer">MLS photo resizer</SiteLink>. If you&apos;re comparing
            gallery tools, our roundups of{" "}
            <BlogLink slug="best-photo-video-delivery-platforms">photo and video delivery platforms</BlogLink> and{" "}
            <BlogLink slug="pixieset-alternatives">Pixieset alternatives</BlogLink> cover the options, and the{" "}
            <BlogLink slug="photography-sales-software">photography sales software</BlogLink> guide covers print-selling
            tools if prints are your income.
          </p>
          <ProductCallout title="Deliver listing photos in MLS size and full size, unlocked when the agent pays">
            <p>
              ShootPortal (our product) delivers through a branded portal with full-size, MLS-size (2048px) and ZIP
              downloads that can stay locked until the project is paid, with travel fees priced from real driving
              miles. It has no print store, so keep Pixieset for clients who buy prints. See the{" "}
              <SiteLink href="/compare/pixieset">ShootPortal vs Pixieset comparison</SiteLink> or the{" "}
              <SiteLink href="/photo-video-delivery-software">photo and video delivery software</SiteLink> page.
            </p>
          </ProductCallout>
        </>
      ),
    },
  ],
  faqs: [
    faq(
      "Is Pixieset free?",
      "Yes, each Pixieset app has a free plan with no credit card required. Free Client Gallery includes 3 GB of storage and unlimited galleries, but Pixieset takes a 15% commission on store sales until you upgrade.",
    ),
    faq(
      "How much is the Pixieset Suite?",
      "The Suite is $28, $38 or $55 a month billed annually for Starter, Pro and Ultimate, or $35, $50 and $65 billed monthly, per Pixieset's Suite pricing page.",
    ),
    faq(
      "Does Pixieset take a commission on sales?",
      "Only on the free plan. Pixieset's FAQ says free accounts pay a 15% commission on store sales and upgraded accounts pay no commission.",
    ),
    faq(
      "How much is Pixieset Studio Manager?",
      "Studio Manager is free, $12 a month (Plus) or $18 a month (Pro) billed annually, or $15 and $24 billed monthly. The free plan allows 3 contracts, 3 quotes or questionnaires and 1 session type.",
    ),
    faq(
      "Can I cancel or change my Pixieset plan any time?",
      "Pixieset says subscriptions are paid monthly or yearly and can be switched or cancelled at any time, with plan changes prorated.",
    ),
  ],
  related: ["pixieset-alternatives", "best-photo-video-delivery-platforms", "photography-sales-software"],
  cta: {
    title: "Deliver listing photos that unlock when the agent pays",
    body: "Full-size, MLS-size and ZIP downloads in a branded portal, with booking, travel fees by driving distance and payment on the same project. ShootPortal takes 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

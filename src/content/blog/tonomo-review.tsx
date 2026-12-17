import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  InlineCta,
  KeyTakeaways,
  PickGrid,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { TrialCard } from "@/components/blog/conversion-parts";

const TONOMO_PRICING = "https://www.tonomo.io/pricing";
const TONOMO_FEATURES = "https://www.tonomo.io/features";
const TONOMO_SCHEDULING = "https://www.tonomo.io/features/scheduling";
const TONOMO_DELIVERY = "https://www.tonomo.io/features/media-delivery";
const TONOMO_HOME = "https://www.tonomo.io";

const faq = (question: string, text: string) => ({ question, answerText: text, answer: <p>{text}</p> });

export const article: BlogArticle = {
  slug: "tonomo-review",
  title: "Tonomo review and pricing for real estate photographers",
  seoTitle: "Tonomo review (2027): pricing, listing caps and features",
  description:
    "Tonomo costs $140 a month for 200 listings a year or $250 for 425, per its pricing page. See what each plan includes, where it wins and who should pick it.",
  excerpt:
    "An honest Tonomo review for real estate photographers and media teams: the two plans and their listing caps, what booking, scheduling, delivery and payments actually include, where Tonomo is stronger than the alternatives, and when a flat-price tool fits better.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-26",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "tonomo",
  secondaryKeywords: [
    "tonomo pricing",
    "tonomo review",
    "tonomo real estate photography",
    "tonomo alternatives",
    "tonomo vs aryeo",
    "tonomo listing limit",
    "real estate media booking software",
  ],
  readingMinutes: 12,
  cover: {
    variant: "versus",
    tint: "indigo",
    label: "Review",
    alt: "Illustration of two software plans side by side with price tags and a listing counter",
  },
  disclosure: true,
  quickAnswer: {
    heading: "Tonomo in one minute",
    points: [
      <>
        <strong>Price:</strong> $140 a month for 200 listings a year and 1 photographer, or $250 a month for 425
        listings a year and unlimited photographers. Month to month, every feature on both plans.
      </>,
      <>
        <strong>Best at:</strong> dispatch for media teams. Auto-assignment by skills, service area and workload, travel
        time with live traffic, two-way Google Calendar sync and square-footage pricing.
      </>,
      <>
        <strong>Also strong:</strong> pay-to-unlock delivery, property websites with lead forms, QuickBooks and Xero,
        Stripe, Square and pay at close through Titus.
      </>,
      <>
        <strong>Weak spots:</strong> annual listing caps, a demo instead of a free trial, and no business website or
        video comment review listed on its pages.
      </>,
      <>
        <strong>Pick something else if</strong> you&apos;re solo or small and want a flat price with no listing cap and
        a website that brings in bookings.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Tonomo</strong> is a booking, dispatch and delivery platform for real estate media companies, and it
        costs $140 a month for up to 200 listings a year with one photographer, or $250 a month for up to 425 listings
        with unlimited photographers. It is strongest for teams that need shoots assigned automatically by skill,
        location and workload, and weakest for solo shooters who would rather not count listings.
      </p>
      <p>
        This review is built from Tonomo&apos;s own{" "}
        <Ext href={TONOMO_PRICING}>pricing page</Ext> and <Ext href={TONOMO_FEATURES}>feature pages</Ext>, checked on
        16 December 2026. We have not run a paid Tonomo account, so anything its pages don&apos;t state, we say is not
        stated rather than guess. ShootPortal is our product and competes with Tonomo, which is why this post carries a
        disclosure and names what Tonomo does better.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-is-tonomo",
      title: "What is Tonomo and who is it for?",
      tocLabel: "What Tonomo is",
      body: () => (
        <>
          <p>
            Tonomo is operations software for businesses that shoot real estate photos, video, drone, floor plans and
            tours for agents. Agents order through a branded booking page, Tonomo picks a time and a photographer, the
            team shoots and edits, and the agent pays to unlock the finished media.
          </p>
          <p>
            Its feature list leans hard toward teams. The scheduling page talks about service areas per photographer,
            skills such as drone certification, priority, balancing workload across the team and capping daily travel.
            The analytics include contractor reporting, mileage reporting and an order heatmap. If you run <BlogLink slug="manage-multiple-photographers-one-account">three or
            more photographers</BlogLink> across a metro area, that is the problem Tonomo was built for.
          </p>
          <p>
            A solo shooter can use it too, and the $140 plan is sized for one photographer. The question for a solo
            business is whether you need dispatch at all, or mostly need a way to get booked, deliver and get paid.
            Our roundup of{" "}
            <BlogLink slug="best-real-estate-photography-software">real estate photography software</BlogLink> covers
            the wider field if you&apos;re still deciding what kind of tool you need.
          </p>
        </>
      ),
    },
    {
      id: "tonomo-pricing",
      title: "How much does Tonomo cost?",
      tocLabel: "Tonomo pricing",
      body: () => (
        <>
          <p>
            Tonomo has two plans, both month to month with every feature included. The difference is how many listings
            and photographers each covers, the branding, and the support tier.
          </p>
          <ComparisonTable
            caption="Tonomo plans, from tonomo.io/pricing, checked 16 December 2026"
            columns={["", "$140 plan", "$250 plan"]}
            rows={[
              ["Monthly price", "$140 a month", "$250 a month"],
              ["Listings included", "200 a year", "425 a year"],
              ["Photographers", "1", "Unlimited"],
              ["Branding", "Powered by Tonomo footer", "Fully white-labeled"],
              ["Support", "Standard", "Priority"],
              ["Setup", "Personalized setup included", "Personalized setup included"],
              ["Contract", "Month to month, cancel any time", "Month to month, cancel any time"],
              ["Trial", "Free personalized demo; no free trial listed", "Free personalized demo; no free trial listed"],
            ]}
            note={
              <>
                Source: <Ext href={TONOMO_PRICING}>Tonomo pricing</Ext>. The page does not state a fee for listings over
                the cap, so ask about overages in the demo.
              </>
            }
          />
          <h3>What Tonomo costs per listing</h3>
          <p>
            If you use every listing in the cap, the $140 plan works out to $1,680 a year for 200 listings, or $8.40 a
            listing. The $250 plan is $3,000 a year for 425 listings, or about $7.06 a listing. Use fewer listings and
            the cost per listing rises: a solo shooter doing 100 listings a year on the $140 plan pays $16.80 a listing.
          </p>
          <p>
            Those numbers are the software only. Card processing through <BlogLink slug="stripe-vs-square-vs-paypal-for-photographers">Stripe or Square</BlogLink> is charged by the processor,
            and any add-on services you connect, such as AI editing or floor plans, are billed by those vendors. To see
            what your own jobs should cost before software, run them through our{" "}
            <SiteLink href="/tools/real-estate-photography-pricing-calculator">
              real estate photography pricing calculator
            </SiteLink>
            .
          </p>
          <Callout tone="note" title="What counts as a listing?">
            <p>
              Tonomo&apos;s pricing page gives the caps as annual listings but does not define a listing or say what
              happens at 201. If you reshoot the same property or deliver a separate drone-only order, ask whether that
              counts as a second listing before you commit.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "booking-and-scheduling",
      title: "How does Tonomo booking and scheduling work?",
      tocLabel: "Booking and scheduling",
      body: () => (
        <>
          <p>
            Booking and scheduling are where Tonomo is most developed. According to its{" "}
            <Ext href={TONOMO_SCHEDULING}>scheduling page</Ext> and <Ext href={TONOMO_FEATURES}>feature list</Ext>:
          </p>
          <ul>
            <li>
              <strong>Branded booking flows with upsells</strong>, white-labeled ordering pages you can embed on your
              own site, and personalized pricing for brokerages.
            </li>
            <li>
              <strong>Pricing by square footage</strong>, with appointment lengths set automatically from the services
              ordered and the property size.
            </li>
            <li>
              <strong>Auto-assignment</strong> by time, skills, service areas and priority, with workload balanced across
              the team, plus sending 2 or more photographers to one shoot.
            </li>
            <li>
              <strong>Travel time with real-time traffic</strong>, suggested times near existing bookings, a cap on
              daily travel, weekend fees, and calculated travel time and fees.
            </li>
            <li>
              <strong>Two-way Google Calendar sync</strong>, conflict detection, booking windows per photographer and
              holiday schedules, plus <BlogLink slug="twilight-real-estate-photography">twilight scheduling</BlogLink>.
            </li>
          </ul>
          <p>
            That is a serious dispatch engine. Two items stand out against most alternatives: live-traffic travel time
            and two-way calendar sync. Most booking tools for photographers, including ours, estimate drive time without
            live traffic and push shoots to Google one way.
          </p>
          <p>
            Tonomo&apos;s pages don&apos;t explain how travel fees are calculated (per mile, by zone or by drive time),
            so ask for a demo using a real address at the edge of your area. For the general method, see our guide to{" "}
            <BlogLink slug="scheduling-app-drive-time-real-estate-photographers">
              scheduling apps that account for drive time
            </BlogLink>
            .
          </p>
        </>
      ),
    },
    {
      id: "delivery-and-payments",
      title: "What do Tonomo delivery and payments include?",
      tocLabel: "Delivery and payments",
      body: () => (
        <>
          <p>
            Tonomo&apos;s <Ext href={TONOMO_DELIVERY}>media delivery page</Ext> lists pay-to-unlock downloads (clients
            can view the project but only download after paying), automatic watermarking of unpaid work, automatic
            reminders and a balance dashboard. Media is hosted on Tonomo&apos;s servers, or you can connect a Dropbox
            folder and deliver from it in one click. Delivery goes out by email, text or the client portal, and the
            feature list includes MLS-size downloads.
          </p>
          <p>
            Every order also gets an automatically generated, branded <BlogLink slug="how-to-sell-property-websites-to-agents">property website</BlogLink> with a photo gallery, embedded
            tours and video, and lead capture forms. A Marketing Center adds social graphics, flyers, brochures and
            AI-written listing copy that agents can edit.
          </p>
          <p>
            On payments, the <Ext href={TONOMO_HOME}>home page</Ext> lists Stripe, Square, and Titus, which lets agents
            pay at closing while you are paid on schedule. Invoices and payments sync with <BlogLink slug="quickbooks-for-photographers">QuickBooks</BlogLink> and Xero, and
            there are integrations with HubSpot, Zapier, Dropbox, AutoHDR, Esoft and CubiCasa. Agents also get a
            white-labeled mobile app to order, pay and download without an account.
          </p>
          <p>
            Collecting payment before release is the single habit that fixes most late-paying agents, whatever tool you
            use. Our guide to{" "}
            <BlogLink slug="get-paid-before-delivering-real-estate-photos">
              getting paid before you deliver real estate photos
            </BlogLink>{" "}
            explains the setup.
          </p>
        </>
      ),
    },
    {
      id: "is-tonomo-worth-it",
      title: "Is Tonomo worth the price for your volume?",
      tocLabel: "Is it worth it?",
      body: () => (
        <>
          <p>
            Whether Tonomo is worth it depends almost entirely on how many listings you shoot and how many people shoot
            them. The table below spreads each plan&apos;s yearly cost across a few realistic volumes. It uses only the
            plan prices on Tonomo&apos;s pricing page; processing fees and connected services are extra.
          </p>
          <ComparisonTable
            caption="Tonomo software cost per listing at different yearly volumes"
            columns={["Listings a year", "Plan that fits", "Yearly cost", "Cost per listing"]}
            rows={[
              ["60 (solo, part time)", "$140 plan", "$1,680", "$28.00"],
              ["120 (solo, steady)", "$140 plan", "$1,680", "$14.00"],
              ["200 (solo, at the cap)", "$140 plan", "$1,680", "$8.40"],
              ["200 with a second shooter", "$250 plan", "$3,000", "$15.00"],
              ["425 (team, at the cap)", "$250 plan", "$3,000", "$7.06"],
            ]}
            note={<>Plan prices from <Ext href={TONOMO_PRICING}>Tonomo pricing</Ext>. Division is ours.</>}
          />
          <p>
            Two patterns show up. First, Tonomo gets cheap per listing only near the top of each cap, so it suits a
            business that is already busy. Second, the second photographer is the expensive step: hiring one person
            moves you from $140 to $250 a month even if your listing count barely changes.
          </p>
          <p>
            Set that against what a listing earns you. At a busy team&apos;s volume, $7 to $15 of software per
            listing is a small share of each job, and time saved on dispatch is worth more than the fee. If you are
            early and shooting 5 listings a month, $28 a listing is a heavy cost on every job. Our{" "}
            <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink> shows
            typical package prices to compare against.
          </p>
        </>
      ),
    },
    {
      id: "pros-and-cons",
      title: "What are Tonomo's pros and cons?",
      tocLabel: "Pros and cons",
      body: () => (
        <>
          <KeyTakeaways
            title="Where Tonomo is strong"
            items={[
              "Dispatch for teams: skills, service areas, priority and workload balancing in one assignment engine.",
              "Travel time with live traffic and a cap on daily travel per photographer.",
              "Two-way Google Calendar sync, so personal events and changes flow both ways.",
              "Square-footage pricing and brokerage pricing on the order page.",
              "Accounting sync with QuickBooks and Xero, plus Stripe, Square and pay at close through Titus.",
              "Property websites with lead capture forms, and a white-labeled agent app.",
              "Personalized setup on both plans.",
            ]}
          />
          <KeyTakeaways
            title="Where Tonomo is weaker"
            items={[
              "Annual listing caps (200 or 425), with no overage price on the pricing page.",
              "One photographer on the $140 plan; a second shooter means the $250 plan.",
              "Powered by Tonomo footer unless you pay for the $250 plan.",
              "A demo, not a free trial, so you can't test it on a real job before paying.",
              "No business website, local town pages or time-stamped video comment review listed on its pages.",
            ]}
          />
          <p>
            None of the weak spots are deal-breakers for a team doing 300 or more listings a year. They matter most to a
            solo shooter or a two-person business, where the cap and the jump to $250 for a second photographer are a
            large share of the bill.
          </p>
        </>
      ),
    },
    {
      id: "tonomo-vs-shootportal",
      title: "How does Tonomo compare with ShootPortal?",
      tocLabel: "Tonomo vs ShootPortal",
      body: (ctx) => (
        <>
          <p>
            ShootPortal is our product, so read this section with that in mind. Both tools run a real estate media job
            from order to paid delivery. They differ in price model, in how deep the dispatch goes, and in what sits
            around the job.
          </p>
          <ComparisonTable
            caption="Tonomo vs ShootPortal, from each product's official pages, checked 16 December 2026"
            columns={["", "Tonomo", "ShootPortal"]}
            highlightColumn={2}
            rows={[
              [
                "Price",
                "$140 or $250 a month",
                ctx.studioMonthly ? `${ctx.studioMonthly} a month, one plan` : "One flat monthly plan",
              ],
              ["Listing limit", "200 or 425 a year", "None"],
              ["Photographers", "1, or unlimited on $250", "Staff accounts free and unlimited"],
              ["Trial", "Free demo; no trial listed", ctx.trialDays > 0 ? `${ctx.trialDays}-day free trial, no card` : "Free trial, no card"],
              ["Drive time", "Live traffic", "Google route data without live traffic, plus a safety margin you set"],
              ["Google Calendar", "Two-way sync", "Shoots pushed one way; your Google events block booking"],
              ["Pricing by square footage", "Yes", "No"],
              ["Team assignment", "Skills, service area, priority, workload", "Drive distance, workload and service fit"],
              ["Travel fees", "Calculated (method not stated)", "Per mile or distance tiers from real driving miles"],
              ["Payments", "Stripe, Square, pay at close via Titus", "Stripe: card, Apple Pay, Google Pay, ACH; 0% taken"],
              ["Accounting", "QuickBooks and Xero sync", "No sync; CSV exports for team pay"],
              ["Property websites", "Every order, with lead forms", "6 designs, no lead form; sell to agents as an add-on"],
              ["Business website and town pages", "Not stated", "Website in 6 designs plus up to 1,000 town pages"],
              ["Video review", "Not stated", "Time-stamped comments, versions, approve or reject"],
              ["Text messages", "Delivery by text; SMS templates", "No SMS; email and in-app only"],
              ["Mobile", "White-labeled agent app", "Portal installs to the Home Screen from the browser"],
            ]}
            note={
              <>
                Tonomo facts from its <Ext href={TONOMO_PRICING}>pricing</Ext>,{" "}
                <Ext href={TONOMO_FEATURES}>features</Ext> and <Ext href={TONOMO_SCHEDULING}>scheduling</Ext> pages.
                Full side-by-side on our <SiteLink href="/compare/tonomo">ShootPortal vs Tonomo</SiteLink> page.
              </>
            }
          />
          <p>
            The honest summary: Tonomo goes deeper on dispatch, calendar sync, accounting and payment options.
            ShootPortal costs less, has no listing cap, lets you try it on a real job first, and adds the parts a
            smaller business needs to get booked in the first place: a business website, a page for each town you
            serve, and a client video review flow. When agents pick a time, the shoot goes to the best-fit photographer
            by drive distance, workload and the services each person is set up for, which our{" "}
            <SiteLink href="/team-scheduling-and-pay">team scheduling and pay</SiteLink> page covers in detail.
          </p>
          <InlineCta
            title="Book, deliver and get paid without counting listings"
            body={
              <>
                Clients request a shoot, pick a time that already accounts for your drive, and pay to unlock MLS-size and
                full-size downloads.{" "}
                {ctx.studioMonthly ? <>{ctx.studioMonthly} a month, no listing cap.</> : <>One flat plan, no listing cap.</>}
              </>
            }
            trialDays={ctx.trialDays}
          />
        </>
      ),
    },
    {
      id: "who-should-choose-tonomo",
      title: "Who should choose Tonomo, and who shouldn't?",
      tocLabel: "Who it fits",
      body: () => (
        <>
          <PickGrid
            items={[
              {
                who: "Media teams with 3 or more shooters",
                pick: "Tonomo",
                why: "Skills, service areas, priority and workload balancing are the core of the product, and the $250 plan covers unlimited photographers.",
              },
              {
                who: "Teams that live in QuickBooks or Xero",
                pick: "Tonomo",
                why: "Invoice and payment sync saves re-keying every order into your books.",
              },
              {
                who: "Solo shooters and small teams",
                pick: "A flat-price tool",
                why: "No listing cap, no jump in price for a second shooter, and a website that brings in the bookings.",
              },
              {
                who: "Photographers who also shoot video for agents",
                pick: "A tool with video review",
                why: "Time-stamped client comments and versions save the email chains that video revisions create.",
              },
            ]}
          />
          <p>
            If you are weighing Tonomo against the bigger names, our comparison of{" "}
            <BlogLink slug="best-aryeo-alternatives">Aryeo alternatives</BlogLink> covers Aryeo, HDPhotoHub and others,
            and the <BlogLink slug="spiro-review">Spiro photography software review</BlogLink> looks at the per-listing
            option.
          </p>
        </>
      ),
    },
    {
      id: "how-to-evaluate",
      title: "How do you evaluate Tonomo in a demo?",
      tocLabel: "Evaluating in a demo",
      body: () => (
        <>
          <p>
            Because there is no self-serve trial, the demo is your only test before paying. Bring real data and ask the
            questions the pricing page doesn&apos;t answer.
          </p>
          <Steps
            items={[
              {
                title: "Count your listings honestly",
                body: "Pull last year's jobs and count distinct properties. Add your growth target. If you land near 200, ask what happens at 201 and whether reshoots or drone-only orders count.",
              },
              {
                title: "Book a real address at the edge of your area",
                body: "Watch how the travel fee is calculated and what time slots appear next to an existing shoot across town.",
              },
              {
                title: "Assign a shoot that needs a drone pilot",
                body: "Confirm the skill filter, service area and workload balancing behave the way your team actually works.",
              },
              {
                title: "Run a delivery end to end",
                body: "Upload a set, check the MLS-size download, the watermark before payment and the unlock after payment.",
              },
              {
                title: "Check the agent's view on a phone",
                body: "Order, pay and download as an agent would. Most of your clients will never open a desktop.",
              },
              {
                title: "Price the full year",
                body: "Add the plan, processing fees and any connected editing or floor plan services, then divide by your listings.",
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "switching-from-tonomo",
      title: "How do you switch from Tonomo to another tool?",
      tocLabel: "Switching",
      body: (ctx) => (
        <>
          <p>
            Tonomo is month to month, so switching is mostly about timing. Let jobs already in production finish where
            they started, and point new orders at the new tool.
          </p>
          <Steps
            items={[
              {
                title: "Export clients and past payments",
                body: "Pull your agent list and payment history. In ShootPortal you import clients by CSV and past payments from a Stripe export or any CSV with date and amount columns.",
              },
              {
                title: "Rebuild services and travel fees",
                body: "Set up each service, its length and price, and a travel fee per mile or by distance tiers measured by real driving miles.",
              },
              {
                title: "Add your team",
                body: "Give each photographer a profile, base address, working hours and the services they shoot, so booking offers times that fit everyone.",
              },
              {
                title: "Swap the booking link",
                body: "Replace the Tonomo order link on your website and email signature with your new Book a Shoot page, then cancel once the last old job is paid.",
              },
            ]}
          />
          <TrialCard
            trialDays={ctx.trialDays}
            title="Run your next listing on a flat price before you cancel anything"
            body={
              <>
                Set up services and travel fees, book a real shoot, deliver MLS-size and full-size files, and see the
                payment land in your own Stripe account. No listing cap, and no card to start.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    faq(
      "How much does Tonomo cost?",
      "Tonomo's pricing page lists two plans: $140 a month for 200 listings a year and 1 photographer, and $250 a month for 425 listings a year and unlimited photographers. Both include every feature and are month to month.",
    ),
    faq(
      "Does Tonomo have a free trial?",
      "Tonomo's pricing page offers a free personalized demo. It does not list a free trial, so you can't run a real job on it before paying.",
    ),
    faq(
      "What happens if I go over Tonomo's listing limit?",
      "The pricing page gives the caps as 200 and 425 annual listings but doesn't state an overage fee or what counts as a listing. Ask in the demo before you commit, especially if you're close to the cap.",
    ),
    faq(
      "Does Tonomo sync with QuickBooks?",
      "Yes. Tonomo lists QuickBooks and Xero among its integrations, syncing invoices and payments. ShootPortal does not sync with accounting software; it exports team pay as CSV for QuickBooks and Gusto.",
    ),
    faq(
      "Is Tonomo good for solo real estate photographers?",
      "It works, and the $140 plan is sized for one photographer. Its strongest features are team dispatch tools, though, so a solo shooter mainly pays for booking, delivery and payment. Compare the cost per listing against a flat-price tool with no cap.",
    ),
    faq(
      "Is there a cheaper alternative to Tonomo?",
      "Spiro charges $5 per completed job with no subscription, and ShootPortal is one flat monthly plan with no listing cap. Which is cheaper depends on how many listings you shoot each month.",
    ),
  ],
  related: ["spiro-review", "best-aryeo-alternatives", "best-real-estate-photography-booking-software"],
  cta: {
    title: "Book, deliver and get paid with no listing cap",
    body: "Clients request a shoot and pick a time that fits your drive, you deliver MLS-size and full-size files, and downloads unlock when they pay. One flat plan, 0% of your payments.",
    secondaryHref: "/pricing",
    secondaryLabel: "See pricing",
  },
};

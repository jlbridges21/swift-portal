import type { BlogArticle, BlogRenderContext } from "@/lib/blog/types";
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

const SPIRO_HOME = "https://www.spiro.media";
const SPIRO_FEES = "https://support.spiro.media/en/articles/9149789-spiro-usage-fees";
const SPIRO_PAYMENTS = "https://support.spiro.media/en/articles/12832267-quick-reference-payments-invoice-credits";
const SPIRO_DROPBOX = "https://support.spiro.media/en/articles/12580782-dropbox-one-stop-shop";
const SPIRO_SCHEDULING = "https://support.spiro.media/en/articles/12803351-quick-reference-orders-scheduling";
const SPIRO_NOTIFICATIONS = "https://support.spiro.media/en/articles/12841549-quick-reference-integrations-notifications";

const faq = (question: string, text: string) => ({ question, answerText: text, answer: <p>{text}</p> });

/** Jobs per month at which $5 per job equals the flat plan price, when the price is known. */
function breakEven(ctx: BlogRenderContext): number | null {
  const n = Number((ctx.studioMonthly ?? "").replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) && n > 0 ? Math.ceil(n / 5) : null;
}

export const article: BlogArticle = {
  slug: "spiro-review",
  title: "Spiro photography software review (real estate media)",
  seoTitle: "Spiro photography software review: $5 per listing",
  description:
    "Spiro charges a flat $5 per completed job with no subscription, per its help center. See what that buys, where it falls short and when a flat plan costs less.",
  excerpt:
    "A fair review of Spiro (spiro.media) for real estate photographers: how the $5 per completed job fee works, what ordering, scheduling, delivery and payments include, where Spiro beats subscription tools, its limits, and the volume where a flat monthly plan costs less.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-27",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "spiro photography software",
  secondaryKeywords: [
    "spiro real estate photography",
    "spiro.media review",
    "spiro pricing",
    "spiro $5 per listing",
    "spiro media software",
    "spiro alternatives",
    "pay per listing real estate photography software",
  ],
  readingMinutes: 12,
  cover: {
    variant: "pricetag",
    tint: "teal",
    label: "Review",
    alt: "Illustration of a price tag reading per listing next to a stack of property cards",
  },
  disclosure: true,
  quickAnswer: {
    heading: "Spiro in one minute",
    points: [
      <>
        <strong>Price:</strong> $5 per completed job, billed monthly, with no subscription and no credits to pre-buy.
        Deleted or duplicate listings still count.
      </>,
      <>
        <strong>Includes:</strong> ordering and booking, custom order pages, a CRM, scheduling and photographer
        assignment, production tasks, delivery, property websites, marketing kits and invoicing.
      </>,
      <>
        <strong>Best for:</strong> low or uneven volume, teams that already live in Dropbox, and agents who want to pay
        at closing.
      </>,
      <>
        <strong>Limits:</strong> no native mobile app or QuickBooks and Xero sync by Spiro&apos;s own comparison, and
        pay before download is not available for company accounts.
      </>,
      <>
        <strong>Not the same as Spiro.ai</strong>, an unrelated sales CRM.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Spiro photography software</strong> (spiro.media) is a real estate media platform that charges a flat $5
        per completed job with no monthly subscription. It covers ordering, scheduling, editing workflow, delivery,
        property websites and invoicing, which makes it one of the cheapest ways to start running listing jobs through
        real software.
      </p>
      <p>
        This review uses Spiro&apos;s <Ext href={SPIRO_HOME}>home page</Ext> and its public help center, checked on 16
        December 2026. We haven&apos;t run a paid Spiro account, so where Spiro&apos;s pages don&apos;t say something,
        we say so. ShootPortal is our product and an alternative to Spiro, so this post carries a disclosure and names
        where Spiro is the better choice.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-is-spiro",
      title: "What is Spiro photography software?",
      tocLabel: "What Spiro is",
      body: () => (
        <>
          <p>
            Spiro is business software for <BlogLink slug="start-real-estate-media-company">real estate media companies</BlogLink>, from solo photographers to multi-shooter
            firms. Its founders say they built it to run their own real estate media company over 23 years, and that
            they still run that business on it. The workflow it describes has six steps: the client orders, the shoot
            is scheduled, the photographer works the job from a photographer portal, editing and production are
            tracked, media is delivered, and you get paid.
          </p>
          <p>
            Search for Spiro and you will also find Spiro.ai, a sales CRM for manufacturers and distributors. The two
            are unrelated. Everything in this review refers to Spiro at spiro.media.
          </p>
          <p>
            If you&apos;re still working out which kind of tool you need, start with our overview of{" "}
            <BlogLink slug="best-real-estate-photography-software">real estate photography software</BlogLink>, then
            come back to the per-listing question.
          </p>
        </>
      ),
    },
    {
      id: "spiro-pricing",
      title: "How much does Spiro cost?",
      tocLabel: "Spiro pricing",
      body: (ctx) => {
        const be = breakEven(ctx);
        return (
          <>
            <p>
              Spiro&apos;s home page prices everything at $5 per listing, with no subscription and no hidden fees. Its
              help article on <Ext href={SPIRO_FEES}>usage fees</Ext> fills in how that fee is counted:
            </p>
            <ul>
              <li>It is a flat $5 per completed job.</li>
              <li>A job counts when it is marked as photographed in the field, or when you create a standalone delivery page.</li>
              <li>Usage is totaled at the end of each month, invoiced on the 7th of the next month, and due by the 15th.</li>
              <li>You don&apos;t need to pre-buy credits.</li>
              <li>Deleted or duplicate listings still count as a charge.</li>
            </ul>
            <p>
              Spiro&apos;s <Ext href={SPIRO_PAYMENTS}>payments help page</Ext> adds a referral credit: a photographer
              you refer starts with $30 of free system credit, and you earn a credit worth 10% of what they pay for
              usage. Card processing is separate and charged by your payment processor.
            </p>
            <ComparisonTable
              caption="Spiro usage cost by monthly job volume, at $5 per completed job"
              columns={["Completed jobs a month", "Spiro a month", "Spiro a year"]}
              rows={[
                ["5", "$25", "$300"],
                ["10", "$50", "$600"],
                ["20", "$100", "$1,200"],
                ["40", "$200", "$2,400"],
                ["80", "$400", "$4,800"],
              ]}
              note={
                <>
                  $5 per completed job from <Ext href={SPIRO_FEES}>Spiro&apos;s usage fees article</Ext>. Processing
                  fees not included.
                </>
              }
            />
            <p>
              The appeal is obvious in a slow month: no jobs, no bill. The cost grows in a straight line with your
              volume, though, so a busy month is also your most expensive software month.{" "}
              {be ? (
                <>
                  Against a flat plan at {ctx.studioMonthly} a month, the two cost the same at about {be} completed jobs
                  a month; above that, the flat plan is cheaper.
                </>
              ) : (
                <>Divide any flat monthly plan&apos;s price by $5 to find the job count where the two cost the same.</>
              )}
            </p>
          </>
        );
      },
    },
    {
      id: "spiro-cost-over-a-year",
      title: "What does Spiro cost over a real year?",
      tocLabel: "Cost over a year",
      body: (ctx) => {
        const be = breakEven(ctx);
        return (
          <>
            <p>
              Real estate work is seasonal almost everywhere, so a single monthly figure hides how per-job pricing
              behaves. The example below is a made-up but typical pattern for a solo shooter: quiet winter months, a
              spring rush and a steady summer. It is an illustration, not data from Spiro.
            </p>
            <ComparisonTable
              caption="Example: a solo shooter's year on Spiro at $5 per completed job"
              columns={["Season", "Months", "Jobs a month", "Spiro that season"]}
              rows={[
                ["Winter", "Dec to Feb", "6", "$90"],
                ["Spring rush", "Mar to May", "25", "$375"],
                ["Summer", "Jun to Aug", "18", "$270"],
                ["Fall", "Sep to Nov", "12", "$180"],
                ["Year", "12 months", "183 jobs", "$915"],
              ]}
              note="Illustrative volumes. The $5 fee is from Spiro's usage fees article; the totals are our arithmetic."
            />
            <p>
              In this example Spiro averages about $76 a month, but the bill swings from $30 in January to $125 in
              April. That swing is the real trade-off. Per-job pricing protects you in slow months, which matters most
              when you&apos;re new and cash is tight. A flat plan protects you in busy months, which matters more once
              you have steady agents.
            </p>
            <p>
              For a sense of scale at the low end: I run Swift Aerial Media on the Gulf Coast of Alabama and have shot
              about 20 real estate jobs. At $5 each, that whole run would have cost about $100 on Spiro, which is hard
              to beat while you&apos;re <BlogLink slug="how-to-get-real-estate-photography-clients">finding your first agents</BlogLink>.{" "}
              {be ? (
                <>
                  Once you are consistently past about {be} completed jobs a month, a flat plan at {ctx.studioMonthly}{" "}
                  costs less every month after that.
                </>
              ) : (
                <>Once your monthly job count passes a flat plan&apos;s price divided by $5, the flat plan costs less.</>
              )}
            </p>
            <p>
              Whatever model you choose, price your shoots so software is a small share of each job. Our{" "}
              <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink>{" "}
              covers what to charge.
            </p>
          </>
        );
      },
    },
    {
      id: "ordering-and-scheduling",
      title: "How do ordering and scheduling work in Spiro?",
      tocLabel: "Ordering and scheduling",
      body: () => (
        <>
          <p>
            Agents order from your custom order page, choosing services, packages, upgrades and add-ons, then enter the
            property details and pick a time. Spiro&apos;s comparison table lists <BlogLink slug="scheduling-app-drive-time-real-estate-photographers">automated scheduling</BlogLink>, assignment by
            photographer skill and service area, and browser-based mobile ordering with no app to install.
          </p>
          <p>
            Its <Ext href={SPIRO_SCHEDULING}>orders and scheduling quick reference</Ext> shows how availability is set:
            working days and hours per photographer, rest minutes between appointments, and the start-time increments
            clients see. One detail matters for anyone who drives a lot: a photographer&apos;s day starts when they
            leave home, and the end of day is when they get back, including travel. Time off is managed through the
            Google Calendar integration, and clients or staff can reschedule from the order page.
          </p>
          <p>
            Spiro&apos;s pages we checked don&apos;t describe how travel fees are calculated, so test an address at the
            edge of your area before relying on it. If drive time between back-to-back shoots is your daily headache,
            our guide to{" "}
            <BlogLink slug="schedule-back-to-back-real-estate-shoots">scheduling back-to-back real estate shoots</BlogLink>{" "}
            explains what to look for, and the{" "}
            <SiteLink href="/tools/photography-travel-fee-calculator">photography travel fee calculator</SiteLink> helps
            you set the fee itself.
          </p>
          <p>
            For team communication, the <Ext href={SPIRO_NOTIFICATIONS}>integrations and notifications reference</Ext>{" "}
            lists Slack reminders (day-before job counts, running-late messages and same-day changes) and photographer
            SMS alerts for same-day additions, cancellations and schedule reminders.
          </p>
        </>
      ),
    },
    {
      id: "delivery-and-payments",
      title: "What do Spiro delivery and payments include?",
      tocLabel: "Delivery and payments",
      body: () => (
        <>
          <h3>Delivery runs through Dropbox</h3>
          <p>
            Spiro&apos;s <Ext href={SPIRO_DROPBOX}>Dropbox guide</Ext> describes the main path for finished media:
            Spiro creates a Dropbox folder per job, watches it, and imports finished files into the property website
            editor when Dropbox reports a change. Imports stop once the order is delivered unless you turn on
            after-delivery imports. You can also upload files by hand in the editor, and Spiro has a Vimeo integration
            for video. If your editors already work in <BlogLink slug="dropbox-vs-picdrop-vs-pic-time">Dropbox</BlogLink>, this fits neatly. If you don&apos;t use Dropbox, budget
            for a plan; Spiro&apos;s help center has an article on the recommended Dropbox subscription level.
          </p>
          <h3>Property websites and marketing kits</h3>
          <p>
            Each delivered listing can have a property website, and marketing kits are included in the $5. That is a
            real value: in many tools, listing sites are a separate tier or a paid add-on.
          </p>
          <h3>Invoices and pay at close</h3>
          <p>
            Payments go through a processor such as <BlogLink slug="stripe-vs-square-vs-paypal-for-photographers">Stripe or Square</BlogLink>, according to the{" "}
            <Ext href={SPIRO_PAYMENTS}>payments reference</Ext>. Some specifics worth knowing:
          </p>
          <ul>
            <li>With pay before download on, the invoice goes out when the listing is delivered.</li>
            <li>Pay before download can&apos;t be set up for company accounts.</li>
            <li>Every invoice is tied to an order; there are no standalone invoices.</li>
            <li>Invoices can&apos;t be voided or deleted; you bring the total to $0 instead.</li>
            <li>Venmo, PayPal and similar payments are taken outside Spiro and marked paid.</li>
            <li>Spiro sends one automatic text reminder for unpaid invoices.</li>
          </ul>
          <p>
            Spiro&apos;s home page also promotes brokerage billing and Pay at Close, so agents can pay when the listing
            sells. For the case for collecting before you release files, see our guide to{" "}
            <BlogLink slug="get-paid-before-delivering-real-estate-photos">
              getting paid before delivering real estate photos
            </BlogLink>
            .
          </p>
        </>
      ),
    },
    {
      id: "pros-and-cons",
      title: "What are Spiro's pros and cons?",
      tocLabel: "Pros and cons",
      body: () => (
        <>
          <KeyTakeaways
            title="Where Spiro is strong"
            items={[
              "No subscription: a slow month costs little, and a month with no completed jobs costs nothing.",
              "Property websites and marketing kits included in the per-job price.",
              "Built by people who run a real estate media company on it.",
              "Pay at Close and brokerage billing for agents who want to pay at closing.",
              "Assignment by skill and service area, a photographer portal and production tasks for teams.",
              "White labeling included, by Spiro's own comparison table.",
            ]}
          />
          <KeyTakeaways
            title="Where Spiro is weaker"
            items={[
              "Cost rises with every job, so busy months are your most expensive months.",
              "Deleted and duplicate listings still count as charges.",
              "No native mobile app and no QuickBooks or Xero sync, per Spiro's own comparison table.",
              "Media intake leans on Dropbox, which is another subscription if you don't already pay for it.",
              "Pay before download isn't available for company accounts.",
              "No business website, town pages or time-stamped video comment review described on its pages.",
            ]}
          />
        </>
      ),
    },
    {
      id: "spiro-vs-shootportal",
      title: "How does Spiro compare with ShootPortal?",
      tocLabel: "Spiro vs ShootPortal",
      body: (ctx) => (
        <>
          <p>
            ShootPortal is our product, so weigh this section accordingly. Both run a listing from order to paid
            delivery. The main differences are the price model, where files live, and what surrounds the job.
          </p>
          <ComparisonTable
            caption="Spiro vs ShootPortal, from each product's official pages, checked 16 December 2026"
            columns={["", "Spiro", "ShootPortal"]}
            highlightColumn={2}
            rows={[
              ["Price", "$5 per completed job, billed monthly", ctx.studioMonthly ? `${ctx.studioMonthly} a month for any number of jobs` : "One flat monthly plan"],
              ["Try it", "Start free; terms not stated", ctx.trialDays > 0 ? `${ctx.trialDays}-day free trial, no card` : "Free trial, no card"],
              ["Media storage", "Dropbox folders imported into Spiro; manual upload too", "Upload straight to the project, up to 5 GB a file"],
              ["Downloads", "Delivery pages; pay before download", "Full size, MLS size (2048px) and ZIP; locked until paid if you choose"],
              ["Scheduling", "Automated, by skill and service area", "Clients pick times that account for drive time between shoots"],
              ["Travel fees", "Not described on the pages checked", "Per mile or distance tiers from real driving miles"],
              ["Payments", "Stripe or Square; Pay at Close", "Stripe: card, Apple Pay, Google Pay, ACH; 0% taken; no pay at close"],
              ["Property websites", "Included with marketing kits", "6 designs plus a social kit; include free or sell to agents"],
              ["Business website and town pages", "Not described", "Website in 6 designs plus up to 1,000 town pages"],
              ["Video review", "Vimeo integration; comments not described", "Time-stamped comments, versions, approve or reject"],
              ["Text messages", "Photographer SMS; one unpaid-invoice text", "No SMS; email and in-app only"],
              ["Accounting sync", "None, per Spiro's comparison table", "None; team pay CSV exports"],
            ]}
            note={
              <>
                Spiro facts from its <Ext href={SPIRO_HOME}>home page</Ext> and help center. Full side-by-side on our{" "}
                <SiteLink href="/compare/spiro">ShootPortal vs Spiro</SiteLink> page.
              </>
            }
          />
          <p>
            Where Spiro wins: you pay nothing in an empty month, pay at close is built in, and marketing kits come with
            every job. Where ShootPortal wins: the price stays flat as you grow, files upload directly to the project
            without a Dropbox plan, clients comment on video at exact timestamps, and your business website and town
            pages bring in the requests. ShootPortal also lets you sell each property website and social kit to the
            agent at your own price; our guide to{" "}
            <BlogLink slug="how-to-sell-property-websites-to-agents">selling property websites to agents</BlogLink>{" "}
            shows how photographers package them.
          </p>
          <InlineCta
            title="Keep your software bill flat in your busiest month"
            body={
              <>
                Book, deliver MLS-size and full-size files, and unlock downloads when the agent pays, for any number of
                listings.{" "}
                {ctx.studioMonthly ? <>{ctx.studioMonthly} a month.</> : <>One flat monthly plan.</>}
              </>
            }
            trialDays={ctx.trialDays}
          />
        </>
      ),
    },
    {
      id: "who-should-use-spiro",
      title: "Who should use Spiro, and who shouldn't?",
      tocLabel: "Who it fits",
      body: () => (
        <>
          <PickGrid
            items={[
              {
                who: "Brand new or part-time shooters",
                pick: "Spiro",
                why: "At a handful of jobs a month, $5 each is cheap, and a dead month costs nothing.",
              },
              {
                who: "Teams whose editors work in Dropbox",
                pick: "Spiro",
                why: "Per-job Dropbox folders and automatic imports match how those teams already move files.",
              },
              {
                who: "Markets where agents expect pay at close",
                pick: "Spiro",
                why: "Pay at Close and brokerage billing are part of the product.",
              },
              {
                who: "Steady volume, solo or small team",
                pick: "A flat-price tool",
                why: "Once you pass the break-even job count, every extra listing costs nothing in software.",
              },
              {
                who: "Photographers who shoot listing video",
                pick: "A tool with video review",
                why: "Time-stamped client comments and numbered versions replace revision emails.",
              },
              {
                who: "Businesses that need more agent leads",
                pick: "A tool with a website and town pages",
                why: "Your booking page sits inside a site built to show up for the towns you serve.",
              },
            ]}
          />
          <p>
            Comparing Spiro with a subscription tool built for teams? Read our{" "}
            <BlogLink slug="tonomo-review">Tonomo review and pricing breakdown</BlogLink> next.
          </p>
        </>
      ),
    },
    {
      id: "how-to-test-spiro",
      title: "How should you test Spiro before committing?",
      tocLabel: "Testing Spiro",
      body: () => (
        <>
          <p>
            Spiro offers a free start and a demo. Use your first real job to answer the questions that matter for your
            business, not a sample listing.
          </p>
          <Steps
            items={[
              {
                title: "Count completed jobs, not properties",
                body: "Spiro bills per completed job, so add up every shoot you marked done last year, including reshoots and add-on visits, and multiply by $5.",
              },
              {
                title: "Order as an agent from a phone",
                body: "Pick services, add-ons and a time on your custom order page the way a busy agent would.",
              },
              {
                title: "Run the Dropbox path end to end",
                body: "Drop edited files in the job folder, confirm they import, then deliver and check what the agent sees.",
              },
              {
                title: "Test payment on an individual and a company account",
                body: "Pay before download works for individual agents but not company accounts, so check how your brokerage clients will pay.",
              },
              {
                title: "Price a busy month",
                body: "Take your best month's job count, multiply by $5, and compare it with a flat plan. That is the month that decides which model is cheaper.",
              },
            ]}
          />
          <Callout tone="note" title="Switching later is low risk">
            <p>
              With no subscription, you can deliver new listings in another tool while older ones stay on Spiro. Just
              remember that any job you complete in Spiro during the overlap is billed.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "switching-from-spiro",
      title: "How do you move from Spiro to a flat-price tool?",
      tocLabel: "Switching",
      body: (ctx) => (
        <>
          <Steps
            items={[
              {
                title: "Export your agents and payment history",
                body: "In ShootPortal you import clients by CSV and past payments from a Stripe export or any CSV with date and amount columns, matched to clients by email.",
              },
              {
                title: "Rebuild services and travel fees",
                body: "Recreate each package and add-on, its length and price, and set travel per mile or by distance tiers.",
              },
              {
                title: "Publish your website and booking page",
                body: "Setup builds a business website with a Book a Shoot page; add the towns you serve to get a page for each.",
              },
              {
                title: "Point new orders to the new page",
                body: "Swap the order link on your site and email signature, and let in-progress Spiro jobs finish there.",
              },
            ]}
          />
          <TrialCard
            trialDays={ctx.trialDays}
            title="Deliver your next listing on a flat price"
            body={
              <>
                Upload straight to the project, send MLS-size and full-size downloads, and let them unlock when the
                agent pays through your own Stripe account. No per-job fee and no card to start.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    faq(
      "How much does Spiro cost?",
      "Spiro charges a flat $5 per completed job with no subscription. Usage is totaled monthly, invoiced on the 7th of the next month and due by the 15th. Card processing fees are separate.",
    ),
    faq(
      "Is Spiro the same as Spiro.ai?",
      "No. Spiro at spiro.media is real estate media software. Spiro.ai is an unrelated sales CRM.",
    ),
    faq(
      "Does Spiro charge for deleted or duplicate listings?",
      "Yes. Spiro's usage fees article says deleted or duplicate listings are still counted as a valid charge, so clean up test jobs before you mark them complete.",
    ),
    faq(
      "Do I need Dropbox to use Spiro?",
      "Spiro's Dropbox guide describes Dropbox folders as the main way finished media gets into Spiro, with manual uploads in the property website editor as another option. Most teams using Spiro run a Dropbox plan alongside it.",
    ),
    faq(
      "Does Spiro work with QuickBooks?",
      "Spiro's own comparison table does not mark QuickBooks or Xero sync for Spiro. ShootPortal doesn't sync with accounting software either; if you need that, Tonomo lists QuickBooks and Xero.",
    ),
    faq(
      "When is a flat monthly plan cheaper than Spiro?",
      "Divide the flat plan's monthly price by $5. Above that many completed jobs a month, the flat plan costs less, and every extra job is free in software terms.",
    ),
  ],
  related: ["tonomo-review", "best-aryeo-alternatives", "best-hdphotohub-alternatives"],
  cta: {
    title: "One flat price, however many listings you deliver",
    body: "Clients request and book, you deliver MLS-size and full-size files from the project, and downloads unlock when they pay. No per-job fee, and 0% of your payments.",
    secondaryHref: "/pricing",
    secondaryLabel: "See pricing",
  },
};

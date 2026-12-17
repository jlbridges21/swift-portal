import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  KeyTakeaways,
  No,
  SiteLink,
  Steps,
  Yes,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { ProductPreview } from "@/components/blog/product-preview";

const HUBSPOT = "https://www.hubspot.com/products/crm";
const BIGIN = "https://www.bigin.com/pricing.html";
const ZOHO = "https://www.zoho.com/crm/zohocrm-pricing.html";
const PIXIESET_SM = "https://pixieset.com/pricing-studio-manager/";
const PIXIESET_GALLERY = "https://pixieset.com/pricing/";
const HATS = "https://17hats.com/pricing";
const BLOOM = "https://bloom.io/pricing";
const HONEYBOOK = "https://www.honeybook.com/pricing";
const DUBSADO = "https://www.dubsado.com/pricing";
const STRIPE = "https://stripe.com/pricing";

export const article: BlogArticle = {
  slug: "free-crm-for-photographers",
  title: "Free CRM for photographers: what free plans include and when to pay",
  seoTitle: "Free CRM for photographers (2027): 5 free plans compared",
  description:
    "HubSpot's free CRM allows 2 users and 1,000 contacts; Pixieset's free plan caps you at 3 contracts. Compare 5 free CRMs and see when paying saves you time.",
  excerpt:
    "A free CRM for photographers can hold your contacts and a few invoices, but every free plan caps something: users, records, contracts or invoices. We compare five free plans with limits checked on each vendor's site, show what they leave out for real estate, drone and video work, and explain when a paid all-in-one starts paying for itself.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-06",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "free crm for photographers",
  secondaryKeywords: [
    "free photography crm",
    "free crm for photographers 2027",
    "best free crm for photographers",
    "free client management software for photographers",
    "pixieset studio manager free plan",
    "hubspot free crm for photographers",
    "17hats free plan",
    "free crm for real estate photographers",
  ],
  readingMinutes: 12,
  cover: {
    variant: "crm",
    tint: "teal",
    label: "Free Plans Compared",
    alt: "Illustration of a client record card linked to projects, notes and payments on a teal background",
  },
  disclosure: true,
  quickAnswer: {
    heading: "Is there a good free CRM for photographers?",
    points: [
      <>
        <strong>Best free photographer-specific plan:</strong> Pixieset Studio Manager Free (unlimited invoices, but 3
        contracts, 3 quotes or questionnaires and 1 active session type).
      </>,
      <>
        <strong>Best free general CRM:</strong> HubSpot (up to 2 users and 1,000 contacts, no expiry), though it thinks
        in sales deals, not shoots.
      </>,
      <>
        <strong>Other free plans:</strong> 17hats Free CRM (4 invoices per quarter), Bigin by Zoho (1 user, 500
        records) and Zoho CRM Free (3 users).
      </>,
      <>
        <strong>When to pay:</strong> once you&apos;re copying data between your CRM, gallery, calendar and payment app
        every week, an all-in-one (ShootPortal, our product, or HoneyBook for session work) usually costs less than the
        hours.
      </>,
    ],
  },
  intro: (ctx) => (
    <>
      <p>
        The best <strong>free CRM for photographers</strong> is Pixieset Studio Manager&apos;s free plan if you shoot
        sessions, and HubSpot&apos;s free CRM if you only need contacts and a sales pipeline. Every free plan caps
        something, though: users, records, contracts or invoices, and none of them delivers files, prices travel or
        schedules around drive time.
      </p>
      <p>
        I run real estate and drone work on the Gulf Coast of Alabama, and I started with free tools too. They hold up
        until the week you have five listings in flight and the client list, gallery links and payment status live in
        three different apps. Below are five free plans with their limits checked on each vendor&apos;s official page,
        what they leave out, and how to tell when paying is cheaper than your time
        {ctx.trialDays > 0 ? <>, including how to test an all-in-one with a {ctx.trialDays}-day free trial</> : null}.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-free-crm-includes",
      title: "What does a free CRM for photographers actually include?",
      tocLabel: "What free plans include",
      body: () => (
        <>
          <p>
            Free CRMs fall into three groups, and the group matters more than the brand.
          </p>
          <h3>Free tiers of general sales CRMs</h3>
          <p>
            HubSpot, Bigin and Zoho CRM give you contacts, companies, a deal pipeline and email logging for free. They
            are built for sales teams, so a &quot;deal&quot; stands in for a shoot, and there is no place for a property
            address history, a gallery or a shot list. They are good at remembering people and weak at running jobs.
          </p>
          <h3>Freemium plans from photography software</h3>
          <p>
            Pixieset Studio Manager and 17hats offer free plans built for photographers: client records, invoices and,
            for Pixieset, contracts and booking. The catch is a hard cap on the thing you use most (contracts for
            Pixieset, invoices for 17hats), designed to move you to a paid plan as you get busier.
          </p>
          <h3>Spreadsheets and note apps</h3>
          <p>
            Google Sheets or a notes app costs nothing and has no caps. It also does nothing on its own: no reminders,
            no payment status, no link between a client and the files you sent them. A spreadsheet is a fine CRM for your
            first ten clients and a poor one for your fiftieth.
          </p>
          <p>
            If you are not sure what a CRM should track for your kind of work, our list of{" "}
            <BlogLink slug="photography-crm-features">photography CRM features that matter</BlogLink> is a good
            checklist to hold each free plan against, and the{" "}
            <SiteLink href="/glossary#crm">CRM glossary entry</SiteLink> covers the basics.
          </p>
        </>
      ),
    },
    {
      id: "free-crm-comparison",
      title: "Free CRM plans for photographers compared",
      tocLabel: "Free plans compared",
      body: () => (
        <>
          <p>
            Limits below are copied from each vendor&apos;s official pricing page on December 16, 2026. &quot;Not
            stated&quot; means the page doesn&apos;t say, not that the feature is missing.
          </p>
          <ComparisonTable
            caption="Free CRM plans for photographers, with limits from each vendor's pricing page"
            columns={["Free plan", "Users", "Records or contacts", "Main cap", "Invoices and payments", "Built for photographers"]}
            rows={[
              ["HubSpot Free CRM", "Up to 2", "1,000 contacts", "Contacts and users", "Quotes and payment links listed", <No key="h">General sales</No>],
              ["Pixieset Studio Manager Free", "Not stated", "Not stated", "3 contracts, 3 quotes or questionnaires, 1 active session type", <Yes key="p">Unlimited invoices, online payments</Yes>, <Yes key="p2" />],
              ["17hats Free CRM", "Not stated", "Unlimited contacts and projects", "4 invoices per quarter", <Yes key="t">4 per quarter</Yes>, <Yes key="t2" />],
              ["Bigin by Zoho Free", "1", "500 records", "1 pipeline, 3 automations, 1 booking page", "Not stated", <No key="b">General small business</No>],
              ["Zoho CRM Free Edition", "Up to 3", "Not stated", "10 custom email templates, 10 data exports", "Not stated", <No key="z">General sales</No>],
            ]}
            note={
              <>
                Sources: <Ext href={HUBSPOT}>HubSpot</Ext>, <Ext href={PIXIESET_SM}>Pixieset Studio Manager</Ext>,{" "}
                <Ext href={HATS}>17hats</Ext>, <Ext href={BIGIN}>Bigin</Ext> and <Ext href={ZOHO}>Zoho CRM</Ext> pricing
                pages, checked December 16, 2026. Card processing fees still apply wherever you take payments online.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "free-plans-reviewed",
      title: "The five free CRMs, plan by plan",
      tocLabel: "Each free plan",
      body: () => (
        <>
          <h3>Pixieset Studio Manager Free</h3>
          <p>
            The most complete free plan for photographers. <Ext href={PIXIESET_SM}>Pixieset&apos;s pricing page</Ext>{" "}
            lists unlimited invoices, online payments and basic booking on Free, with 3 contracts, 3 quotes or
            questionnaires and 1 active session type. Paid plans start at Plus, $12 a month billed annually or $15
            monthly. Galleries are a separate product: the free Client Gallery plan includes 3 GB of storage and charges a
            15% commission on store sales, per <Ext href={PIXIESET_GALLERY}>Pixieset&apos;s gallery pricing</Ext>. Our{" "}
            <BlogLink slug="pixieset-pricing">Pixieset pricing breakdown</BlogLink> covers the paid tiers.
          </p>
          <p>
            <strong>Good for:</strong> portrait and family photographers with one main session type.{" "}
            <strong>Catch:</strong> three contracts go quickly, and one session type doesn&apos;t fit a business that
            sells photos, drone, video and twilight as separate services.
          </p>
          <h3>HubSpot Free CRM</h3>
          <p>
            <Ext href={HUBSPOT}>HubSpot&apos;s free CRM</Ext> covers up to 2 users and 1,000 contacts with no expiry, and
            lists a form builder, meeting scheduler, quotes and payment links among its free tools. It is a strong contact
            database with email tracking.
          </p>
          <p>
            <strong>Good for:</strong> photographers who sell to companies (brokerages, builders, marketing teams) and
            want a clean sales pipeline. <strong>Catch:</strong> nothing in it knows about shoots, addresses, galleries or
            drive time, so it becomes one more app beside the ones that do the work.
          </p>
          <h3>17hats Free CRM</h3>
          <p>
            <Ext href={HATS}>17hats</Ext> lists a Free CRM plan with unlimited contacts and projects, email templates, a
            sales tax report and four invoices per quarter. The paid plan is $60 a month or $600 a year.
          </p>
          <p>
            <strong>Good for:</strong> keeping a client list while you invoice from somewhere else.{" "}
            <strong>Catch:</strong> four invoices a quarter is about one shoot a month. A real estate photographer with
            steady agents passes that in the first week.
          </p>
          <h3>Bigin by Zoho Free</h3>
          <p>
            <Ext href={BIGIN}>Bigin&apos;s free plan</Ext> is for one user with 500 records across contacts, companies,
            pipelines, activities, products and notes, one pipeline, three automations and one booking page. Paid plans
            start at $7 per user a month billed yearly.
          </p>
          <p>
            <strong>Good for:</strong> a solo operator who wants a simple pipeline and a booking page.{" "}
            <strong>Catch:</strong> 500 records sounds like a lot until you count that every note and activity uses one.
          </p>
          <h3>Zoho CRM Free Edition</h3>
          <p>
            <Ext href={ZOHO}>Zoho CRM&apos;s Free Edition</Ext> is free permanently for up to three users, with limits such
            as 10 custom email templates and 10 data exports. Like HubSpot, it is a sales CRM with photography bolted on by
            you.
          </p>
          <Callout tone="note" title="What about Bloom, HoneyBook and Dubsado?">
            <p>
              None of them has a free plan right now. <Ext href={BLOOM}>Bloom</Ext> offers a 7-day trial (its Starter
              plan allows 3 active projects), <Ext href={HONEYBOOK}>HoneyBook</Ext> a 30-day trial with no card and{" "}
              <Ext href={DUBSADO}>Dubsado</Ext> a 21-day trial of its Premier plan with no card. Our{" "}
              <BlogLink slug="honeybook-pricing">HoneyBook pricing guide</BlogLink> has the details.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "what-free-crms-leave-out",
      title: "What free CRMs leave out for real estate, drone and video work",
      tocLabel: "What free plans leave out",
      body: () => (
        <>
          <p>
            Free plans are designed around session photographers or sales teams. Listing, aerial and video work has a
            different shape: the same agent books again and again, every job happens at an address you drive to, and the
            files have to arrive fast and only after payment. Here is what you end up adding on top of any free CRM.
          </p>
          <ComparisonTable
            caption="Jobs a real estate, drone or video business needs, and whether free CRMs cover them"
            columns={["Job", "Typical free CRM", "What you add"]}
            rows={[
              ["Client and contact list", <Yes key="1" />, "Nothing"],
              ["Quote with a travel fee for the drive", <No key="2" />, "A spreadsheet or calculator"],
              ["Scheduling that knows the drive between shoots", <No key="3" />, "A calendar app plus mental math"],
              ["Photo and video delivery", <No key="4">Separate gallery plan</No>, "Pixieset Gallery, Dropbox or Google Drive"],
              ["Holding downloads until the invoice is paid", <No key="5" />, "A gallery with a paywall, or trust"],
              ["Video feedback at a timestamp", <No key="6" />, "Email threads or a review tool"],
              ["History of every job at a property address", <No key="7" />, "Searching old emails"],
            ]}
            note="Typical behavior of the free plans above, based on their pricing pages. A paid tier of the same tool may add some of these."
          />
          <p>
            Each gap is small on its own. Together they add a gallery subscription, a scheduling app, a payment app and a
            lot of copying. That is the real cost of a free CRM: the hours you spend keeping four apps in agreement.
          </p>
          <p>
            Payments cost the same either way. Online card payments through <Ext href={STRIPE}>Stripe</Ext> run 2.9% plus
            30 cents per domestic card transaction, and ACH Direct Debit 0.8% capped at $5, whether the link came from a
            free CRM or a paid one. Our{" "}
            <SiteLink href="/tools/credit-card-fee-calculator">credit card fee calculator</SiteLink> shows what that comes
            to on a typical shoot.
          </p>
        </>
      ),
    },
    {
      id: "when-to-pay",
      title: "When should a photographer stop using a free CRM?",
      tocLabel: "When to pay",
      body: () => (
        <>
          <p>
            Free is the right price while the CRM is just a list. Paying makes sense when the list starts costing you
            time or money. These are the signals.
          </p>
          <KeyTakeaways
            title="Signs you have outgrown a free CRM"
            items={[
              <>You hit the cap (contracts, invoices or records) more than once a month and start working around it.</>,
              <>You copy the same client and address into a calendar, a gallery and an invoice for every job.</>,
              <>An agent asks what you charged for a house last year and you have to search your email to answer.</>,
              <>You deliver photos before payment because chasing the invoice from another app is a hassle.</>,
              <>You pay for two or three separate tools whose combined price is more than one all-in-one plan.</>,
              <>You want clients to book and pay without calling you, and your free plan can&apos;t do it.</>,
            ]}
          />
          <p>
            A simple test: write down every app you touch for one listing, from the agent&apos;s first message to the
            final download, and what each costs per month. If the total of the paid ones is close to an all-in-one plan,
            or the copying takes more than an hour a week, the free CRM isn&apos;t free anymore. Our{" "}
            <BlogLink slug="best-photography-crm-software">comparison of paid CRMs for real estate photographers</BlogLink>{" "}
            is the next step from here.
          </p>
        </>
      ),
    },
    {
      id: "paid-all-in-one-vs-free",
      title: "Free CRM vs. a paid all-in-one: what you get for the money",
      tocLabel: "Free vs. paid all-in-one",
      body: (ctx) => (
        <>
          <p>
            Disclosure: ShootPortal is our product. It has no free plan; it has one paid plan
            {ctx.studioMonthly ? <> at {ctx.studioMonthly} a month</> : null} with every feature
            {ctx.trialDays > 0 ? <>, and a {ctx.trialDays}-day free trial with no credit card</> : null}. Here is how it
            compares with the best free option for photographers.
          </p>
          <ComparisonTable
            caption="Pixieset Studio Manager Free vs. ShootPortal for a real estate, drone or video business"
            columns={["", "Pixieset Studio Manager Free", "ShootPortal (our product)"]}
            highlightColumn={2}
            rows={[
              ["Price", "$0", ctx.studioMonthly ? `${ctx.studioMonthly}/mo, one plan` : "One flat plan"],
              ["Contracts", "3 contracts on Free", <Yes key="c">E-sign your own PDF; no contract templates</Yes>],
              ["Services", "1 active session type", <Yes key="s">Your full service catalog</Yes>],
              ["Travel fee from real drive time", <No key="t1">Not stated</No>, <Yes key="t2">Per mile or distance tiers, from Google driving miles</Yes>],
              ["Delivery", "Separate Client Gallery plan (3 GB free)", <Yes key="d">Photos, video, tours and 3D on the same project</Yes>],
              ["Downloads unlock after payment", <No key="u1">Not stated on Free</No>, <Yes key="u2">Optional setting</Yes>],
              ["Video review with timestamps", <No key="v1">Not stated</No>, <Yes key="v2" />],
              ["Website with a booking form", "Separate Pixieset Website product", <Yes key="w">Included, feeds the CRM</Yes>],
              ["Questionnaires", <Yes key="q1">3 on Free</Yes>, <No key="q2">Not included</No>],
            ]}
            note={
              <>
                Pixieset details from its <Ext href={PIXIESET_SM}>Studio Manager</Ext> and{" "}
                <Ext href={PIXIESET_GALLERY}>Client Gallery</Ext> pricing pages, December 16, 2026.
              </>
            }
          />
          <p>
            Where Pixieset and other session-focused tools do better: they include questionnaires and, on paid plans,
            contract templates. ShootPortal has neither; you upload your own PDF contract and the client e-signs it from a
            link. It also doesn&apos;t send text messages, sync with QuickBooks or Xero, or calculate sales tax. If those
            are central to how you work, weigh them before switching.
          </p>
          <Figure caption="Real ShootPortal screen: the client list, with project counts, portal status and balance per client (sample client data).">
            <ProductPreview view="clients" />
          </Figure>
        </>
      ),
    },
    {
      id: "test-before-paying",
      title: "How to test a paid CRM before you commit",
      tocLabel: "How to test a paid CRM",
      body: (ctx) => (
        <>
          <p>
            A trial only answers the question if you run real work through it. Pick one repeat client and one upcoming
            job, and do this in the first few days.
          </p>
          <Steps
            items={[
              {
                title: "Import your client list",
                body: "Export contacts from your free CRM or spreadsheet as a CSV. ShootPortal imports up to 500 clients per file, skips duplicate emails and sends no invites until you choose to.",
              },
              {
                title: "Add your services and travel fee",
                body: "Enter your packages and add-ons, then pick a travel fee model: per mile after free miles, or distance tiers, measured from real driving miles to the property.",
              },
              {
                title: "Send a real request through your booking form",
                body: "Submit a Book a Shoot request as if you were the agent. The client record and project are created for you, with an instant estimate that includes the travel line.",
              },
              {
                title: "Send the proposal and collect a deposit",
                body: "Send the official proposal. When the client approves it, the deposit or full invoice is created automatically and the client pays by card (or bank transfer, if you turn it on) through your own Stripe account.",
              },
              {
                title: "Deliver and see what the client sees",
                body: "Upload the photos, turn on Unlock downloads after delivery, and open the client link on your phone. Previews show right away; full-resolution downloads open when the project is delivered.",
              },
            ]}
          />
          <ProductCallout title="Run one listing from request to paid download in one place">
            <p>
              In ShootPortal the agent&apos;s request becomes the client record, the project, the estimate with travel,
              the invoice and the delivery, all on one page. Clients never create an account; the link in each email signs
              them in. ShootPortal takes 0% of client payments; Stripe&apos;s fees apply.
              {ctx.trialDays > 0 ? <> Try it free for {ctx.trialDays} days, no card needed.</> : null}
            </p>
          </ProductCallout>
          <p>
            For a closer look at client records and property history, see the{" "}
            <SiteLink href="/real-estate-photography-crm">CRM for real estate photographers</SiteLink> page.
          </p>
        </>
      ),
    },
    {
      id: "leaving-a-free-crm",
      title: "How do you move off a free CRM without losing clients?",
      tocLabel: "Moving off a free CRM",
      body: () => (
        <>
          <p>
            The data in a free CRM is yours, but exports differ by plan, and some free tiers limit how often you can
            export (Zoho CRM&apos;s Free Edition lists 10 data exports, for example). Plan the move before you need it.
          </p>
          <ul>
            <li>
              <strong>Contacts first.</strong> Export name, email, phone, company and any notes as a CSV. Email is the
              field that matters most, because most tools match returning clients by email.
            </li>
            <li>
              <strong>Payment history second.</strong> Export past invoices or payments with the date, amount and client
              email. In ShootPortal you can import past payments from a Stripe export or any CSV with date and amount
              columns, and they are matched to existing clients by email, so import clients first.
            </li>
            <li>
              <strong>Signed contracts and files last.</strong> Download signed PDFs and anything clients still need. Free
              plans rarely carry these over to another tool.
            </li>
            <li>
              <strong>Overlap for one cycle.</strong> Let open jobs finish in the old tool, send every new request to the
              new one, and cancel only when the last old invoice is paid.
            </li>
          </ul>
          <p>
            Do it in a slow month if you can. A move done between busy seasons costs an evening; one done in the middle
            of spring listings costs a week of double entry.
          </p>
        </>
      ),
    },
    {
      id: "recommendation",
      title: "Which free CRM should you start with?",
      tocLabel: "Our recommendation",
      body: () => (
        <>
          <p>
            Shoot mostly portraits or families with one main session type? Start with Pixieset Studio Manager Free.
            Selling to brokerages and builders and mostly need a pipeline? HubSpot&apos;s free CRM. Need only a contact
            list while you invoice elsewhere? 17hats Free or a spreadsheet.
          </p>
          <p>
            If you shoot listings, drone or video for repeat clients, a free CRM will cover the contact list and little
            else. Use it while you are small, and move to one system when the copying starts to cost you shoots. Our guide
            to <BlogLink slug="real-estate-photography-client-management">managing real estate photography clients</BlogLink>{" "}
            covers the habits that make any CRM work, and{" "}
            <BlogLink slug="ai-crm-for-photographers">what an AI CRM for photographers really does</BlogLink> explains
            the newer AI features you will see advertised.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best free CRM for photographers?",
      answerText:
        "Pixieset Studio Manager's free plan is the most complete free CRM built for photographers: unlimited invoices, online payments and basic booking, with 3 contracts, 3 quotes or questionnaires and 1 active session type. HubSpot's free CRM is the best general option, with up to 2 users and 1,000 contacts.",
      answer: (
        <p>
          Pixieset Studio Manager&apos;s free plan is the most complete free CRM built for photographers: unlimited
          invoices, online payments and basic booking, with 3 contracts, 3 quotes or questionnaires and 1 active session
          type. HubSpot&apos;s free CRM is the best general option, with up to 2 users and 1,000 contacts.
        </p>
      ),
    },
    {
      question: "Does HoneyBook have a free plan?",
      answerText:
        "No. HoneyBook lists no free plan. It offers a 30-day free trial with no credit card, after which you pick a paid plan. Dubsado and Bloom also have trials (21 days and 7 days) rather than free plans.",
      answer: (
        <p>
          No. HoneyBook lists no free plan. It offers a 30-day free trial with no credit card, after which you pick a
          paid plan. Dubsado and Bloom also have trials (21 days and 7 days) rather than free plans.
        </p>
      ),
    },
    {
      question: "Is HubSpot's free CRM good for photographers?",
      answerText:
        "It is a good free contact database with a sales pipeline, up to 2 users and 1,000 contacts. It is not built for shoots: there is no gallery delivery, no property address history and no scheduling around drive time, so you still need other apps to do the work.",
      answer: (
        <p>
          It is a good free contact database with a sales pipeline, up to 2 users and 1,000 contacts. It is not built for
          shoots: there is no gallery delivery, no property address history and no scheduling around drive time, so you
          still need other apps to do the work.
        </p>
      ),
    },
    {
      question: "Does ShootPortal have a free plan?",
      answerText:
        "No. ShootPortal has one paid plan with every feature and a free trial with no credit card. It takes 0% of client payments; Stripe's standard processing fees apply.",
      answer: (
        <p>
          No. ShootPortal has one paid plan with every feature and a free trial with no credit card. It takes 0% of client
          payments; Stripe&apos;s standard processing fees apply.
        </p>
      ),
    },
    {
      question: "Can I use Google Sheets as a CRM for my photography business?",
      answerText:
        "Yes, for your first few clients. A spreadsheet holds names, emails and what you charged, but it doesn't remind you of anything, track payment status or connect a client to the files you delivered. Most photographers move off it once they have several repeat clients.",
      answer: (
        <p>
          Yes, for your first few clients. A spreadsheet holds names, emails and what you charged, but it doesn&apos;t
          remind you of anything, track payment status or connect a client to the files you delivered. Most photographers
          move off it once they have several repeat clients.
        </p>
      ),
    },
  ],
  related: ["best-photography-crm-software", "photography-crm-features", "pixieset-pricing"],
  cta: {
    title: "Run your next listing from request to paid download in one place",
    body: "The agent's request creates the client and project, the estimate adds travel from real drive time, and downloads unlock when the job is delivered. Clients never need an account.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

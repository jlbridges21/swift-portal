import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  KeyTakeaways,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

const QBO_PRICING = "https://quickbooks.intuit.com/pricing/";
const QBO_MILEAGE =
  "https://quickbooks.intuit.com/learn-support/en-us/help-article/track-mileage/automatically-track-mileage-quickbooks-online/L2qPCRGgI_US_en_US";
const IRS_SCHED_C = "https://www.irs.gov/pub/irs-pdf/f1040sc.pdf";
const IRS_MILEAGE = "https://www.irs.gov/tax-professionals/standard-mileage-rates";
const IRS_1099 =
  "https://www.irs.gov/businesses/small-businesses-self-employed/am-i-required-to-file-a-form-1099-or-other-information-return";
const IRS_DE_MINIMIS = "https://www.irs.gov/businesses/small-businesses-self-employed/tangible-property-final-regulations";
const STRIPE_PRICING = "https://stripe.com/pricing";

export const article: BlogArticle = {
  slug: "quickbooks-for-photographers",
  title: "QuickBooks for photographers: setup, categories and what to keep elsewhere",
  seoTitle: "QuickBooks for photographers: setup and categories",
  description:
    "QuickBooks Online paid plans start at $38 a month list price, and most photographers need only Simple Start. See the setup steps and Schedule C category map.",
  excerpt:
    "A practical QuickBooks Online setup for photographers, drone pilots and videographers: which plan to pick from the official pricing page, the steps to set it up, a category map to the 2026 Schedule C, how to record Stripe payouts, gear, mileage and contractors, and which jobs to keep in your photography software instead.",
  category: "pricing-payments",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-04",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "quickbooks for photographers",
  secondaryKeywords: [
    "quickbooks online for photographers",
    "quickbooks chart of accounts photography",
    "photography expense categories",
    "quickbooks setup photography business",
    "best quickbooks plan for photographers",
    "bookkeeping for photographers",
    "quickbooks categories for photographers",
  ],
  readingMinutes: 9,
  cover: {
    variant: "layers",
    tint: "amber",
    label: "Setup Guide",
    alt: "Illustration of stacked layers on an amber background",
  },
  quickAnswer: {
    heading: "How should photographers set up QuickBooks?",
    points: [
      <>
        <strong>Pick Simple Start</strong> ($38 a month list price) if you work alone; Essentials ($85) adds users and bill
        pay; Plus ($140) adds classes and project profitability.
      </>,
      <>
        <strong>Connect your business bank and card,</strong> then map categories to Schedule C lines so tax time is a
        report, not a project.
      </>,
      <>
        <strong>Record Stripe payouts at the gross amount</strong> with processing fees as an expense, so revenue
        isn&apos;t understated.
      </>,
      <>
        <strong>Keep bookings, quotes, galleries and client messages</strong> in photography software; QuickBooks is for
        the books.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        QuickBooks for photographers works best as the books only: income, expenses, mileage, gear and tax reports, with
        bookings and delivery handled elsewhere. Most solo photographers need only QuickBooks Online Simple Start, listed
        at $38 a month on Intuit&apos;s pricing page, set up with Schedule C categories and a connected business bank
        account.
      </p>
      <p>
        This guide is the setup, not a software comparison (for that, see{" "}
        <BlogLink slug="photography-accounting-software">photography accounting software</BlogLink>). It covers which
        plan to pick, a step-by-step setup, a category map for photography expenses, how to handle Stripe payouts, gear,
        mileage and contractors, and what to keep out of QuickBooks.
      </p>
      <Callout tone="note" title="Not tax advice">
        <p>
          Prices are from Intuit and tax figures from IRS.gov as of December 16, 2026. Tax rules change and depend on your
          situation, so confirm categories and elections with a tax professional.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "which-plan",
      title: "Which QuickBooks plan do photographers need?",
      tocLabel: "Which plan",
      body: () => (
        <>
          <ComparisonTable
            caption="QuickBooks Online plans for a photography business"
            columns={["Plan", "List price a month", "Users", "What it adds for photographers"]}
            rows={[
              ["Free", "$0", "1, no accountant access", "Track income and expenses, 2 invoices a month, 1 bank connection"],
              ["Simple Start", "$38", "1, plus 2 accountants", "Full bookkeeping, reports, invoicing, bill pay by ACH"],
              ["Essentials", "$85", "3, plus 2 accountants", "Employee time on invoices, enhanced reports"],
              ["Plus", "$140", "5, plus 2 accountants", "Project profitability, classes and locations (40), budgets"],
              ["Advanced", "$340", "25, plus 3 accountants", "Approval workflows, batch invoices, 1099 e-filing with Bill Pay Elite"],
            ]}
            note={
              <>
                Source: <Ext href={QBO_PRICING}>QuickBooks pricing page</Ext>, checked December 16, 2026. Paid plans
                showed 50% off for 3 months at the time; list prices are shown.
              </>
            }
          />
          <ul>
            <li>
              <strong>Solo photographer or pilot:</strong> Simple Start. The Free plan&apos;s 1 bank connection and 2
              invoices a month run out quickly, and it has no accountant access.
            </li>
            <li>
              <strong>A partner or bookkeeper also logs in:</strong> Essentials, for the extra users.
            </li>
            <li>
              <strong>Several service lines or a team:</strong> Plus lets you tag income and costs by class (for example
              real estate, drone, video) and see profit per line.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "setup-steps",
      title: "How do you set up QuickBooks for a photography business?",
      tocLabel: "Setup steps",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Open a separate business bank account and card",
                body: <>Mixing personal and business spending is the main reason bookkeeping gets messy. Connect only business accounts.</>,
              },
              {
                title: "Enter business details",
                body: <>Legal name, entity type and tax form. A single-member LLC or sole proprietor usually files Schedule C; see <BlogLink slug="llc-for-photographers">LLC for photographers</BlogLink>.</>,
              },
              {
                title: "Connect bank, card and payment processor feeds",
                body: <>Bank feeds pull transactions in daily so you categorize instead of type.</>,
              },
              {
                title: "Trim the chart of accounts",
                body: <>Keep the categories in the map below and rename them so they match Schedule C lines.</>,
              },
              {
                title: "Add your services as products",
                body: <>Real estate photos, drone, video, twilight and so on, each mapped to an income account, so reports show revenue by service.</>,
              },
              {
                title: "Set up bank rules",
                body: <>Auto-categorize repeat charges like software subscriptions, fuel and insurance.</>,
              },
              {
                title: "Invite your accountant",
                body: <>Paid plans include accountant access. Ask them to review the first month of categories.</>,
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "categories",
      title: "What expense categories should photographers use in QuickBooks?",
      tocLabel: "Category map",
      body: () => (
        <>
          <p>
            Map categories to the lines on the <Ext href={IRS_SCHED_C}>2026 Schedule C</Ext> and your year-end report
            lines up with the tax form. Here&apos;s a practical map for photography, drone and video businesses:
          </p>
          <ComparisonTable
            caption="Photography expenses mapped to 2026 Schedule C lines"
            columns={["What you buy", "QuickBooks category", "Schedule C line"]}
            rows={[
              ["Website, ads, business cards, portfolio prints", "Advertising", "Line 8"],
              ["Driving to shoots (mileage or actual costs)", "Car and truck expenses", "Line 9"],
              ["Card and payment processing fees", "Commissions and fees", "Line 10"],
              ["Second shooters, editors, freelance pilots", "Contract labor", "Line 11"],
              ["Cameras, drones, lenses, computers kept as assets", "Depreciation and section 179", "Line 13"],
              ["Liability, equipment and drone insurance", "Insurance (other than health)", "Line 15"],
              ["Accountant, attorney", "Legal and professional services", "Line 17"],
              ["Software subscriptions, editing apps, cloud storage", "Office expense", "Line 18"],
              ["Gear and vehicle rentals", "Rent or lease: vehicles, machinery, equipment", "Line 20a"],
              ["Camera and drone repairs", "Repairs and maintenance", "Line 21"],
              ["Batteries, memory cards, small accessories", "Supplies", "Line 22"],
              ["Business licenses, drone registration, Part 107 test", "Taxes and licenses", "Line 23"],
              ["Overnight travel for out-of-town jobs", "Travel", "Line 24a"],
              ["Phone and internet (business share)", "Utilities", "Line 25"],
              ["Anything else, such as education", "Other expenses", "Line 27b"],
            ]}
            note="Schedule C line numbers from the 2026 form on IRS.gov. Where an expense goes can depend on your situation; confirm with your tax professional."
          />
          <p>
            For what you can deduct in the first place, see{" "}
            <BlogLink slug="photography-business-tax-deductions">photography business tax deductions</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "stripe-gear-mileage",
      title: "How should photographers record payouts, gear and mileage?",
      tocLabel: "Payouts, gear and mileage",
      body: () => (
        <>
          <h3>Stripe and other processor payouts</h3>
          <p>
            Processors deposit the amount after fees. <BlogLink slug="stripe-vs-square-vs-paypal-for-photographers">Stripe&apos;s standard rate</BlogLink> for domestic cards is{" "}
            <Ext href={STRIPE_PRICING}>2.9% + 30¢</Ext> per successful transaction, so a $500 shoot paid by card arrives
            as $485.20. If you categorize the deposit as $485.20 of income, revenue is understated and the fee disappears.
            Record $500 of income and $14.80 of fees (line 10), either with a processor integration from the QuickBooks
            app store or by splitting the deposit. Payouts that bundle several clients need the processor&apos;s payout
            report to split.
          </p>
          <h3>Cameras, drones and computers</h3>
          <p>
            Small items can often be expensed. The IRS <Ext href={IRS_DE_MINIMIS}>de minimis safe harbor</Ext> lets
            businesses without audited financial statements deduct up to $2,500 per invoice or item, if you attach the
            election statement to your return each year. Larger purchases, such as a cinema camera or a high-end drone,
            are generally depreciated or expensed under section 179; ask your accountant which to use. Keep a simple gear
            list with purchase dates and prices either way.
          </p>
          <h3>Mileage</h3>
          <p>
            Driving is often a photographer&apos;s biggest expense. For 2026 the IRS{" "}
            <Ext href={IRS_MILEAGE}>business standard mileage rate</Ext> is 72.5 cents a mile from January 1 to June 30 and
            76 cents a mile from July 1 to December 31. QuickBooks can{" "}
            <Ext href={QBO_MILEAGE}>track mileage automatically</Ext> in its mobile app (only admin users can track by
            default, and the feature is limited on the Free plan). Log every shoot&apos;s trip, not just long ones.
          </p>
          <h3>Contractors and 1099s</h3>
          <p>
            Collect a <SiteLink href="/glossary#w-9">W-9</SiteLink> before you <BlogLink slug="how-much-to-pay-second-shooter">pay a second shooter or editor</BlogLink>. The IRS{" "}
            <Ext href={IRS_1099}>1099-NEC threshold</Ext> is $600 for payments made before 2026 and $2,000 for payments
            made in 2026. Tag contractor payments as contract labor so the year-end totals are ready.
          </p>
          <h3>Sales tax</h3>
          <p>
            Whether photography is taxable depends on your state and what you deliver. QuickBooks can track sales tax, but
            the rules come first: see <BlogLink slug="sales-tax-photography-services">sales tax on photography services</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "keep-elsewhere",
      title: "What should photographers keep out of QuickBooks?",
      tocLabel: "What to keep elsewhere",
      body: () => (
        <>
          <p>
            QuickBooks is accounting software. It can send invoices, but it doesn&apos;t <BlogLink slug="scheduling-app-drive-time-real-estate-photographers">book shoots around drive time</BlogLink>,
            deliver galleries or collect video feedback. Running a shoot from QuickBooks means juggling three or four other
            tools anyway. A cleaner split:
          </p>
          <ComparisonTable
            caption="What goes where"
            columns={["Job", "Keep in QuickBooks", "Keep in photography software"]}
            rows={[
              ["Bookings, calendar, drive time", "No", "Yes"],
              ["Quotes, proposals, deposits", "Optional", "Yes, tied to the shoot"],
              ["Client invoices and online payment", "Either", "Yes, if delivery unlocks on payment"],
              ["Galleries, video review, delivery", "No", "Yes"],
              ["Expenses, mileage, gear, bank feeds", "Yes", "No"],
              ["Profit and loss, tax reports, 1099s", "Yes", "No"],
            ]}
          />
          <ProductCallout title="Track revenue by client and service, then hand the books to QuickBooks">
            <p>
              ShootPortal handles the job side: proposals, deposits and invoices through your own Stripe account,
              revenue by client and by service, and a CSV import of past payments so your history starts complete. It
              has no QuickBooks sync, no expense tracking and no sales tax lines, so keep QuickBooks for the books. If
              you pay a team, <SiteLink href="/team-scheduling-and-pay">team pay</SiteLink> exports CSVs laid out for
              QuickBooks bills (contractors) and time (employees), plus Gusto hours; it doesn&apos;t move money or file
              taxes.
            </p>
          </ProductCallout>
          <p>
            If you invoice from your photography software, record those payments in QuickBooks through the bank and
            processor feeds, not by re-creating each invoice. Use the free{" "}
            <SiteLink href="/resources/photography-invoice-template">photography invoice template</SiteLink> if you
            need a standalone invoice in the meantime.
          </p>
        </>
      ),
    },
    {
      id: "monthly-routine",
      title: "What's a simple monthly QuickBooks routine for photographers?",
      tocLabel: "Monthly routine",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Weekly: categorize the bank feed",
                body: <>Fifteen minutes a week beats a weekend in April. Approve bank rule matches and fix the rest.</>,
              },
              {
                title: "Weekly: snap receipts",
                body: <>Photograph receipts for gear and travel and attach them to the transaction.</>,
              },
              {
                title: "Monthly: reconcile bank and card",
                body: <>Match QuickBooks to your statements so nothing is missing or doubled.</>,
              },
              {
                title: "Monthly: compare revenue with your job software",
                body: <>Revenue in QuickBooks should match what clients paid in your booking or invoicing system.</>,
              },
              {
                title: "Quarterly: set aside and pay estimated taxes",
                body: <>Run a profit and loss report and talk to your accountant about estimated payments.</>,
              },
            ]}
          />
          <KeyTakeaways
            items={[
              <>Simple Start ($38 list) suits most solo photographers; Plus ($140) adds classes for multiple service lines.</>,
              <>Map categories to 2026 Schedule C lines so tax reports come straight out.</>,
              <>Record card payments at the gross amount, with processing fees as an expense.</>,
              <>2026 mileage is 72.5 cents a mile through June and 76 cents from July.</>,
              <>Keep bookings, quotes and delivery in photography software; keep the books in QuickBooks.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is QuickBooks good for photographers?",
      answerText:
        "Yes, for the books. QuickBooks Online handles income, expenses, mileage, bank feeds and tax reports, and most accountants know it. It isn't built to book shoots, deliver galleries or collect client feedback, so pair it with photography software.",
      answer: (
        <p>
          Yes, for the books. QuickBooks Online handles income, expenses, mileage, bank feeds and tax reports, and most
          accountants know it. It isn&apos;t built to book shoots, deliver galleries or collect client feedback, so pair it
          with photography software.
        </p>
      ),
    },
    {
      question: "Which QuickBooks plan is best for a photographer?",
      answerText:
        "Simple Start, listed at $38 a month, suits most solo photographers. Choose Essentials ($85) if another person needs to log in, and Plus ($140) if you want to track profit by service line or project with classes.",
      answer: (
        <p>
          Simple Start, listed at $38 a month on the <Ext href={QBO_PRICING}>QuickBooks pricing page</Ext>, suits most
          solo photographers. Choose Essentials ($85) if another person needs to log in, and Plus ($140) if you want to
          track profit by service line or project with classes.
        </p>
      ),
    },
    {
      question: "Is the free QuickBooks plan enough for a photography business?",
      answerText:
        "Only for a very small side business. The Free plan allows 1 user, 2 invoices a month and 1 bank connection, with no accountant access, and mileage tracking is limited on it.",
      answer: (
        <p>
          Only for a very small side business. The Free plan allows 1 user, 2 invoices a month and 1 bank connection, with
          no accountant access, and mileage tracking is limited on it.
        </p>
      ),
    },
    {
      question: "How do I categorize camera gear in QuickBooks?",
      answerText:
        "Small items can often be expensed as supplies under the IRS de minimis safe harbor, up to $2,500 per item or invoice if you make the yearly election. Larger gear is usually recorded as a fixed asset and depreciated or expensed under section 179. Ask your accountant which method to use.",
      answer: (
        <p>
          Small items can often be expensed as supplies under the IRS <Ext href={IRS_DE_MINIMIS}>de minimis safe
          harbor</Ext>, up to $2,500 per item or invoice if you make the yearly election. Larger gear is usually recorded as
          a fixed asset and depreciated or expensed under section 179. Ask your accountant which method to use.
        </p>
      ),
    },
    {
      question: "Does ShootPortal sync with QuickBooks?",
      answerText:
        "No. ShootPortal has no QuickBooks or Xero sync. It tracks revenue and payments by client and service, imports past payments from CSV, and exports team pay as CSVs laid out for QuickBooks bills and time and for Gusto hours.",
      answer: (
        <p>
          No. ShootPortal has no QuickBooks or Xero sync. It tracks revenue and payments by client and service, imports past
          payments from CSV, and exports team pay as CSVs laid out for QuickBooks bills and time and for Gusto hours. See
          the <SiteLink href="/photography-business-analytics">business analytics</SiteLink> page.
        </p>
      ),
    },
  ],
  related: ["photography-accounting-software", "photography-business-tax-deductions", "sales-tax-photography-services"],
  cta: {
    title: "Run the shoots here, keep the books in QuickBooks.",
    body: "Proposals, deposits and invoices through your own Stripe account, revenue by client and service, and team pay exports for QuickBooks and Gusto.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

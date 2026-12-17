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
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { ProductPreview } from "@/components/blog/product-preview";

const QBO_PRICING = "https://quickbooks.intuit.com/pricing/";
const XERO_PRICING = "https://www.xero.com/us/pricing-plans/";
const WAVE_PRICING = "https://www.waveapps.com/pricing";
const FB_PRICING = "https://www.freshbooks.com/pricing";
const HATS_PRICING = "https://17hats.com/pricing";
const DUB_PRICING = "https://www.dubsado.com/pricing";
const HB_PRICING = "https://www.honeybook.com/pricing";
const IRS_MILEAGE = "https://www.irs.gov/tax-professionals/standard-mileage-rates";
const IRS_P946 = "https://www.irs.gov/publications/p946";
const IRS_DE_MINIMIS = "https://www.irs.gov/businesses/small-businesses-self-employed/tangible-property-final-regulations";
const IRS_1099 = "https://www.irs.gov/businesses/small-businesses-self-employed/am-i-required-to-file-a-form-1099-or-other-information-return";
const IRS_SCHEDULE_C = "https://www.irs.gov/pub/irs-pdf/i1040sc.pdf";
const IRS_W9 = "https://www.irs.gov/forms-pubs/about-form-w-9";

export const article: BlogArticle = {
  slug: "photography-accounting-software",
  title: "Photography Accounting Software: QuickBooks, Xero, Wave and FreshBooks Compared",
  seoTitle: "Photography Accounting Software: 4 Options Compared",
  description:
    "QuickBooks, Xero, Wave and FreshBooks keep the books; photography software runs jobs and payments. Compare official prices and what photographers must track.",
  excerpt:
    "Photography accounting software keeps your books: income, expenses, mileage, equipment and tax reports. We compare QuickBooks Online, Xero, Wave and FreshBooks from their official pricing pages, cover what photographers need to track (with IRS sources), and explain where job software like ShootPortal fits next to your accounting, not instead of it.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "photography accounting software",
  secondaryKeywords: [
    "accounting software for photographers",
    "accounting software for photography business",
    "best accounting software for photographers",
    "bookkeeping for photographers",
    "quickbooks for photographers",
    "photography business expenses tracking",
    "mileage tracking for photographers",
  ],
  readingMinutes: 12,
  cover: {
    variant: "invoice",
    tint: "emerald",
    label: "Books vs. Jobs",
    alt: "Illustration of an invoice document and ledger on an emerald background",
  },
  disclosure: true,
  quickAnswer: {
    heading: "Quick answer",
    points: [
      <>
        <strong>Best overall:</strong> QuickBooks Online, because most accountants know it. Paid plans start at
        Simple Start, $38/month at list price.
      </>,
      <>
        <strong>Best on a tight budget:</strong> Wave, with a free Starter plan for invoices and bookkeeping, or Pro at
        $19/month for bank imports and receipts.
      </>,
      <>
        <strong>Also strong:</strong> Xero (<BlogLink slug="sales-tax-photography-services">sales tax</BlogLink>, W-9 and 1099 on every plan) and FreshBooks (mileage tracking on
        every plan).
      </>,
      <>
        <strong>Photography CRMs aren&apos;t accounting:</strong> ShootPortal, <BlogLink slug="honeybook-pricing">HoneyBook</BlogLink> and Dubsado run quotes, jobs
        and payments. Keep accounting software for expenses, depreciation and taxes.
      </>,
    ],
  },
  intro: (ctx) => (
    <>
      <p>
        <strong>Photography accounting software</strong> records what your business earns and spends, matches it to
        your bank account, and produces the reports you or your accountant need at tax time. For most photographers
        that means <BlogLink slug="quickbooks-for-photographers">QuickBooks Online</BlogLink>, Xero, Wave or FreshBooks, used next to a photography CRM that runs bookings,
        quotes and client payments.
      </p>
      <p>
        No photography-specific tool we found replaces real accounting, and that includes ours: ShootPortal handles
        estimates, invoices, payments and revenue tracking, but it doesn&apos;t track expenses, depreciation or taxes.
        This guide compares the four main accounting tools from their official pricing pages (checked December 16,
        2026), lists what a photography business needs to track with links to the IRS, and shows how to split the work
        between your job software and your books.
        {ctx.trialDays > 0 ? <> ShootPortal is our product, with a {ctx.trialDays}-day free trial.</> : null}
      </p>
      <Callout tone="warning" title="Not tax advice">
        <p>
          This is general information for US photographers, current as of December 2026. Tax rules change and depend on
          your situation. Check the linked IRS pages and talk to a tax professional before you file.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "accounting-vs-crm",
      title: "What is the difference between accounting software and photography software?",
      tocLabel: "Accounting vs. job software",
      body: () => (
        <>
          <p>
            Photography software (a CRM or studio management tool) runs the job: the inquiry, quote, booking, delivery
            and the client&apos;s payment. Accounting software runs the books: every dollar in and out of the business,
            categorized for taxes. Some tools overlap on invoices, which is where people get confused.
          </p>
          <ComparisonTable
            caption="Which tool should handle each job"
            columns={["Job", "Photography software", "Accounting software"]}
            rows={[
              ["Quotes and estimates", <Yes key="1a" />, "Basic"],
              ["Booking and scheduling", <Yes key="2a" />, <No key="2b" />],
              ["Client invoices and payment links", <Yes key="3a" />, <Yes key="3b" />],
              ["Photo and video delivery", <Yes key="4a" />, <No key="4b" />],
              ["Revenue by client and project", <Yes key="5a" />, "With setup (customers, classes or projects)"],
              ["Expenses and receipts", <No key="6a" />, <Yes key="6b" />],
              ["Bank reconciliation", <No key="7a" />, <Yes key="7b" />],
              ["Profit and loss, balance sheet", <No key="8a" />, <Yes key="8b" />],
              ["Mileage, equipment and tax reports", <No key="9a" />, <Yes key="9b">Varies by plan</Yes>],
            ]}
            note="General split. Some photography tools include light bookkeeping (17hats, Dubsado Premier); see below."
          />
          <p>
            The practical setup is both: job software where clients pay, and accounting software that imports your
            bank and payment-processor deposits. If you&apos;re still choosing how clients pay, see our{" "}
            <BlogLink slug="best-photography-invoicing-software">invoicing app for photographers</BlogLink> comparison.
          </p>
        </>
      ),
    },
    {
      id: "what-to-track",
      title: "What does a photography business need to track for taxes?",
      tocLabel: "What to track",
      body: () => (
        <>
          <p>
            Whatever software you choose, these are the records that matter for a photography or drone business filing
            as a sole proprietor or single-member LLC on Schedule C (see the{" "}
            <Ext href={IRS_SCHEDULE_C}>IRS Schedule C instructions</Ext>).
          </p>
          <h3>Mileage</h3>
          <p>
            Location photographers drive a lot, and those miles are often the biggest deduction they forget to log. The
            IRS business standard mileage rate for 2026 was 72.5 cents per mile from January 1 to June 30 and 76 cents
            per mile from July 1 to December 31, per the{" "}
            <Ext href={IRS_MILEAGE}>IRS standard mileage rates page</Ext>. You can use the standard rate or actual
            vehicle costs; either way, keep a log of the date, destination, purpose and miles for each trip. A shoot
            calendar with addresses helps rebuild that log.
          </p>
          <h3>Cameras, drones, lenses and computers</h3>
          <p>
            Equipment that lasts more than a year is generally depreciated, though there are elections to deduct it
            sooner. The IRS lets businesses without audited financial statements use a de minimis safe harbor to deduct
            items up to $2,500 per invoice or item (<Ext href={IRS_DE_MINIMIS}>IRS tangible property regulations</Ext>).
            For bigger purchases, <Ext href={IRS_P946}>IRS Publication 946</Ext> explains depreciation, the special
            depreciation allowance and the Section 179 deduction, which it lists at a maximum of $2,560,000 for tax years
            beginning in 2026. Track each item&apos;s cost, purchase date and the date you started using it.
          </p>
          <h3>Contractors and 1099s</h3>
          <p>
            If you pay second shooters, editors or drone pilots who aren&apos;t employees, you may need to file Form
            1099-NEC. For payments made in 2026, the IRS reporting threshold is $2,000, up from $600 for 2025 payments,
            per the <Ext href={IRS_1099}>IRS page on 1099 filing</Ext>. Collect a{" "}
            <Ext href={IRS_W9}>Form W-9</Ext> <BlogLink slug="photographer-contractor-agreement">from each contractor</BlogLink> before you pay them. Brokerages and commercial
            clients will ask you for yours too; see the glossary entry on{" "}
            <SiteLink href="/glossary#w-9">the W-9</SiteLink>.
          </p>
          <h3>Sales tax</h3>
          <p>
            Whether photography services, prints or digital files are taxable is set by each state, and the rules
            differ. Check your state revenue department&apos;s guidance or ask your accountant, then pick software that
            can add tax if you need it.
          </p>
          <h3>Everything else</h3>
          <ul>
            <li>Software subscriptions (see <BlogLink slug="photography-business-tax-deductions">photography business tax deductions</BlogLink>), insurance, Part 107 and training costs, and editing outsourcing</li>
            <li>Payment processing fees, recorded separately from the gross payment</li>
            <li>Refunds and chargebacks</li>
            <li>A separate business bank account (see <BlogLink slug="llc-for-photographers">LLC for photographers</BlogLink>), so the books aren&apos;t a sorting exercise</li>
          </ul>
        </>
      ),
    },
    {
      id: "comparison",
      title: "Photography accounting software compared",
      tocLabel: "Comparison table",
      body: () => (
        <>
          <p>
            Regular list prices from each official pricing page on December 16, 2026. All four advertise introductory
            discounts that change often, so check the page before you buy.
          </p>
          <ComparisonTable
            caption="Accounting software for photographers (official pricing pages, December 16, 2026)"
            columns={["Software", "Price (regular, monthly)", "Estimates & invoices", "Mileage", "Receipts & bank import", "1099 / sales tax", "Payroll"]}
            rows={[
              [
                "QuickBooks Online",
                "Free plan; Simple Start $38, Essentials $85, Plus $140, Advanced $340",
                <Yes key="q1">Free plan: 2 invoices/mo</Yes>,
                "Not listed on pricing page",
                <Yes key="q3">Bank connection on every plan</Yes>,
                "1099 e-filing free on Advanced; sales tax tools on Plus",
                "Add-on",
              ],
              [
                "Xero",
                "Early $27, Growing $59, Established $97",
                <Yes key="x1">Early: 20 invoices</Yes>,
                <Yes key="x2">Established only</Yes>,
                <Yes key="x3">Bank reconciliation on every plan</Yes>,
                <Yes key="x4">Sales tax, W-9 and 1099 on every plan</Yes>,
                "Gusto add-on, $36 + $6/person",
              ],
              [
                "Wave",
                "Starter free; Pro $19 or $190/yr",
                <Yes key="w1">Unlimited, free</Yes>,
                "Not listed",
                <Yes key="w3">Pro (receipts add-on on Starter)</Yes>,
                "Not listed",
                "Add-on",
              ],
              [
                "FreshBooks",
                "Lite $23, Plus $43, Premium $70",
                <Yes key="f1">Proposals from Plus</Yes>,
                <Yes key="f2">Every plan</Yes>,
                <Yes key="f3">Expenses on every plan</Yes>,
                "Sales tax report; 1099 not listed",
                "Not listed",
              ],
            ]}
            note={
              <>
                Sources: <Ext href={QBO_PRICING}>QuickBooks</Ext>, <Ext href={XERO_PRICING}>Xero</Ext>,{" "}
                <Ext href={WAVE_PRICING}>Wave</Ext>, <Ext href={FB_PRICING}>FreshBooks</Ext>. FreshBooks Lite allows 5
                billable clients and Plus 50, which matters if you work with many agents. &quot;Not listed&quot; means
                the pricing page didn&apos;t mention it.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "tools-reviewed",
      title: "Which accounting software is best for photographers?",
      tocLabel: "The 4 tools reviewed",
      body: () => (
        <>
          <h3>QuickBooks Online: the default your accountant knows</h3>
          <p>
            QuickBooks has a free plan (1 user, 2 invoices a month, 1 bank connection) and paid plans from Simple Start
            at $38/month to Advanced at $340/month, per its <Ext href={QBO_PRICING}>pricing page</Ext>. Paid plans add
            AI categorization, bill pay and reports; Essentials adds quarterly tax estimates and more users; Plus adds
            project profitability; Advanced includes free 1099 e-filing. It shows a 30-day free trial. Choose it if you
            want the widest accountant support or plan to hire employees.
          </p>
          <h3>Xero: tax forms on every plan</h3>
          <p>
            Xero&apos;s US plans are Early ($27/month, 20 invoices and 5 bills), Growing ($59) and Established ($97),
            per its <Ext href={XERO_PRICING}>pricing page</Ext>. Sales tax, W-9 and 1099 tools are on every plan;
            expense and mileage claims and project tracking are on Established. Payroll is through Gusto as an add-on.
            Early&apos;s invoice cap is tight for a busy real estate photographer, so budget for Growing.
          </p>
          <h3>Wave: free bookkeeping to start</h3>
          <p>
            Wave&apos;s Starter plan is free with unlimited estimates, invoices and bookkeeping records; Pro is
            $19/month or $190/year and adds automatic bank imports, unlimited receipt capture and late-payment
            reminders, per its <Ext href={WAVE_PRICING}>pricing page</Ext>. Card payments through Wave cost 2.9% +
            $0.60 per transaction on Starter. A good first set of books for a new photography or drone business.
          </p>
          <h3>FreshBooks: built for invoicing service businesses</h3>
          <p>
            FreshBooks lists mileage tracking and expenses on every plan, proposals from Plus, accountant access from
            Plus and project profitability on Premium, per its <Ext href={FB_PRICING}>pricing page</Ext>. The catch for
            photographers with many repeat clients is the client cap: Lite allows 5 billable clients and Plus 50. It
            offers a 30-day free trial.
          </p>
          <h3>What about photography CRMs with bookkeeping?</h3>
          <p>
            A few photography tools add light bookkeeping or an accounting connection. 17hats lists transaction
            categorization, profit and loss and sales tax reports, plus a QuickBooks Online integration (
            <Ext href={HATS_PRICING}>17hats pricing</Ext>). Dubsado Premier includes a QuickBooks Online connection and
            bookkeeping tools (<Ext href={DUB_PRICING}>Dubsado pricing</Ext>), and HoneyBook lists QuickBooks Online on
            its Essentials and Premium plans (<Ext href={HB_PRICING}>HoneyBook pricing</Ext>). Useful, but none of
            these replaces depreciation schedules, payroll or a balance sheet.
          </p>
        </>
      ),
    },
    {
      id: "where-shootportal-fits",
      title: "Where does ShootPortal fit next to your accounting software?",
      tocLabel: "Where ShootPortal fits",
      body: (ctx) => (
        <>
          <p>
            ShootPortal is not accounting software, and it says so on its feature list: keep QuickBooks or Xero for the
            books. What it does is everything up to the money arriving, and a clear view of revenue once it does.
          </p>
          <ul>
            <li>
              <strong>Estimates and invoices:</strong> proposals with versions and valid-until dates, and an invoice editor
              that starts from the approved line items. See our guide to{" "}
              <BlogLink slug="photography-estimate-software">photography estimate software</BlogLink>.
            </li>
            <li>
              <strong>Payments:</strong> card, wallet or optional ACH through your own <BlogLink slug="stripe-vs-square-vs-paypal-for-photographers">Stripe account</BlogLink>, with deposits,
              balances and PDF receipts. ShootPortal takes 0%; Stripe&apos;s processing fees apply. Cash and checks can
              be marked as paid.
            </li>
            <li>
              <strong>Revenue analytics:</strong> revenue, projects and clients with change against the prior period,
              counted from payments received or invoices issued, and revenue charts by day, week and month.
            </li>
            <li>
              <strong>Past payments:</strong> import a Stripe export or a spreadsheet CSV (from Square, PayPal,
              QuickBooks or your own records) so your revenue history starts complete.
            </li>
            <li>
              <strong>Team pay exports:</strong> pay plans by the hour, shoot, service, percent, drive time or mileage,
              with CSV exports laid out for QuickBooks (bills for contractors, time for employees) and Gusto hours.
            </li>
            <li>
              <strong>W-9:</strong> generate your W-9 and send it to clients through an encrypted link.
            </li>
          </ul>
          <Figure caption="Real ShootPortal screen: the Command Center with revenue, projects by stage, upcoming shoots and recent messages (demo business).">
            <ProductPreview view="studio" />
          </Figure>
          <p>
            There&apos;s no direct QuickBooks or Xero sync, no expense tracking and no tax line on invoices. Because
            client payments land in your Stripe account, your accounting software picks them up from the Stripe payouts
            in your bank feed. The <SiteLink href="/photography-business-analytics">photography business analytics</SiteLink>{" "}
            page shows the revenue dashboard, and the{" "}
            <SiteLink href="/photography-invoicing-software">photography invoicing software</SiteLink> page shows how
            payments work.
          </p>
          <ProductCallout title="See what every client has paid, without opening your books">
            <p>
              Import your past payments, send your next proposal, and watch revenue by client and month fill in on its
              own.{ctx.studioMonthly ? <> One plan at {ctx.studioMonthly}/month, 0% of client payments.</> : null}
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "record-client-payments",
      title: "How do you record client payments and processing fees?",
      tocLabel: "Recording payments",
      body: () => (
        <>
          <p>
            This is where photographers&apos; books most often go wrong. A client pays a $500 invoice by card, the
            processor keeps its fee, and a smaller amount lands in your bank, often bundled with other payments in a
            single payout. If you record only the deposit, you understate income and miss a deductible expense.
          </p>
          <p>The clean way to record it:</p>
          <ul>
            <li>
              <strong>Income at the gross amount.</strong> The full $500 the client paid is revenue.
            </li>
            <li>
              <strong>The fee as an expense.</strong> Record the processor&apos;s fee as merchant or bank fees.
            </li>
            <li>
              <strong>The payout as a transfer.</strong> Match the net deposit in your bank feed to the payments it
              contains, so the books balance.
            </li>
          </ul>
          <p>
            Your processor&apos;s payout report lists which payments and fees make up each deposit. Many accounting
            tools can import those reports or connect to the processor directly; check your software&apos;s app
            directory for Stripe, Square or PayPal before you start matching by hand.
          </p>
          <h3>Deposits, refunds and cash</h3>
          <p>
            A deposit taken months before the shoot is still money received; how and when to report it depends on your
            accounting method (under the cash method, income generally counts when you receive it; <Ext href="https://www.irs.gov/publications/p538">IRS
            Publication 538</Ext> explains the methods). Refunds reduce
            income and should be recorded, not just reversed in the CRM. Cash and check payments need to reach the
            books too, because they never pass through a processor that reports them.
          </p>
          <p>
            Keeping a job-level record of every payment makes reconciliation faster: when a payout doesn&apos;t match,
            you can look up which client paid what and when. That record is what photography software is good at, and
            it&apos;s why the two tools work best side by side.
          </p>
          <p>
            One more habit that pays off: name payments consistently. If every payment description includes the client
            and the property address or project name, both your bank feed and your accountant can trace a deposit back
            to the job in seconds, and year-end questions about a single payment stop turning into an afternoon of
            searching email.
          </p>
        </>
      ),
    },
    {
      id: "set-up",
      title: "How do you set up accounting for a photography business?",
      tocLabel: "Set it up",
      body: (ctx) => (
        <>
          <Steps
            items={[
              { title: "Open a business bank account and card", body: "Run every business payment and purchase through it, nothing personal." },
              { title: "Pick accounting software and connect the bank", body: "Wave if you're starting out, QuickBooks or Xero if you have an accountant who prefers one." },
              { title: "Set up categories that match Schedule C", body: "Equipment, software, insurance, vehicle, contract labor, processing fees and so on." },
              { title: "Run client payments through your job software", body: "Quotes, deposits and balances live with the project; the deposits flow into your bank feed." },
              { title: "Log mileage every week", body: "Use your shoot calendar's addresses to fill in the log before you forget." },
              { title: "Reconcile monthly", body: "Match payouts and expenses, attach receipts, and flag equipment purchases for depreciation." },
              { title: "Hand your accountant clean reports", body: "Profit and loss, equipment list, mileage log and contractor payments with W-9s on file." },
            ]}
          />
          <p>
            Separately, the AI tools in accounting software are getting more capable than those in photography CRMs; our
            look at the <BlogLink slug="ai-crm-for-photographers">AI CRM for photographers</BlogLink> question covers
            what AI does on the client side.
          </p>
          <KeyTakeaways
            items={[
              <>Use accounting software for the books and photography software for jobs and payments.</>,
              <>QuickBooks Online is the safe default; Wave is the low-cost start; Xero and FreshBooks are strong alternatives.</>,
              <>Log mileage: the 2026 IRS business rate was 72.5 cents (Jan to Jun) and 76 cents (Jul to Dec) per mile.</>,
              <>Collect W-9s from contractors; the 1099-NEC threshold is $2,000 for 2026 payments.</>,
              <>ShootPortal tracks revenue and payments, exports team pay for QuickBooks and Gusto, and leaves accounting to your accounting software.</>,
            ]}
          />
          <TrialCard
            trialDays={ctx.trialDays}
            title="Get every job paid, then let your books catch up"
            body={
              <>
                Send a proposal with a deposit, collect the balance through your own Stripe account, and see revenue by
                client and month without a spreadsheet.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best accounting software for photographers?",
      answerText:
        "QuickBooks Online is the safest choice for most photographers because most accountants use it; paid plans start at Simple Start, $38 a month at list price. Wave is the best low-cost start with a free plan. Xero includes sales tax, W-9 and 1099 tools on every plan, and FreshBooks includes mileage tracking on every plan.",
      answer: (
        <p>
          QuickBooks Online is the safest choice for most photographers because most accountants use it; paid plans
          start at Simple Start, $38 a month at list price. Wave is the best low-cost start with a free plan. Xero
          includes sales tax, W-9 and 1099 tools on every plan, and FreshBooks includes mileage tracking on every plan.
        </p>
      ),
    },
    {
      question: "Is there free accounting software for photographers?",
      answerText:
        "Yes. Wave's Starter plan is free with unlimited estimates, invoices and bookkeeping records, and QuickBooks Online has a free plan limited to 1 user, 2 invoices a month and 1 bank connection. Both charge card processing fees when clients pay online.",
      answer: (
        <p>
          Yes. Wave&apos;s Starter plan is free with unlimited estimates, invoices and bookkeeping records, and
          QuickBooks Online has a free plan limited to 1 user, 2 invoices a month and 1 bank connection. Both charge
          card processing fees when clients pay online.
        </p>
      ),
    },
    {
      question: "Can HoneyBook or ShootPortal replace QuickBooks?",
      answerText:
        "No. Photography CRMs handle quotes, bookings and client payments, and some connect to QuickBooks, but they don't do full accounting such as expenses, depreciation and tax reports. ShootPortal tracks revenue and payments and exports team pay for QuickBooks and Gusto; keep QuickBooks or Xero for the books.",
      answer: (
        <p>
          No. Photography CRMs handle quotes, bookings and client payments, and some connect to QuickBooks, but they
          don&apos;t do full accounting such as expenses, depreciation and tax reports. ShootPortal tracks revenue and
          payments and exports team pay for QuickBooks and Gusto; keep QuickBooks or Xero for the books.
        </p>
      ),
    },
    {
      question: "How do photographers deduct camera and drone equipment?",
      answerText:
        "Equipment is generally depreciated, but businesses without audited financial statements can use the IRS de minimis safe harbor to deduct items up to $2,500 per invoice or item, and larger purchases may qualify for Section 179 or special depreciation. IRS Publication 946 explains the rules. This isn't tax advice; ask a tax professional.",
      answer: (
        <p>
          Equipment is generally depreciated, but businesses without audited financial statements can use the IRS de
          minimis safe harbor to deduct items up to $2,500 per invoice or item, and larger purchases may qualify for
          Section 179 or special depreciation. <Ext href={IRS_P946}>IRS Publication 946</Ext> explains the rules. This
          isn&apos;t tax advice; ask a tax professional.
        </p>
      ),
    },
    {
      question: "Do I need to send 1099s to second shooters?",
      answerText:
        "If they're contractors, not employees, and you paid them $2,000 or more in 2026, you generally need to file Form 1099-NEC, per the IRS. Collect a W-9 before you pay them. Rules depend on how you paid and who they are, so check the IRS page or ask your accountant.",
      answer: (
        <p>
          If they&apos;re contractors, not employees, and you paid them $2,000 or more in 2026, you generally need to
          file Form 1099-NEC, per the <Ext href={IRS_1099}>IRS</Ext>. Collect a W-9 before you pay them. Rules depend
          on how you paid and who they are, so check the IRS page or ask your accountant.
        </p>
      ),
    },
  ],
  related: ["best-photography-invoicing-software", "photography-estimate-software", "get-paid-before-delivering-real-estate-photos"],
  cta: {
    title: "Get paid per job, track revenue per client",
    body: "Proposals, deposits and balances through your own Stripe account, revenue by client and month, and team pay exports for QuickBooks and Gusto. One plan, 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

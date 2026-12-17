import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  KeyTakeaways,
  SiteLink,
} from "@/components/blog/article-parts";
import { CostBreakdown } from "@/components/blog/business-diagrams";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

const BLS_OOH = "https://www.bls.gov/ooh/media-and-communication/photographers.htm";
const BLS_OOH_PAY = "https://www.bls.gov/ooh/media-and-communication/photographers.htm#tab-5";
const THUMBTACK_PHOTO = "https://www.thumbtack.com/p/photographer-prices";
const IRS_SE_TAX =
  "https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes";
const IRS_MILEAGE = "https://www.irs.gov/tax-professionals/standard-mileage-rates";
const IRS_ESTIMATED = "https://www.irs.gov/businesses/small-businesses-self-employed/estimated-taxes";
const STRIPE_PRICING = "https://stripe.com/pricing";

export const article: BlogArticle = {
  slug: "how-much-do-real-estate-photographers-make",
  title: "How Much Do Real Estate Photographers Make? Wages, Job Prices and the Math",
  seoTitle: "How Much Do Real Estate Photographers Make? (2026 Data)",
  description:
    "BLS puts the median photographer wage at $44,660 (May 2025), but most are self-employed. See per-job prices, a worked revenue example and the real costs.",
  excerpt:
    "There's no official salary figure for real estate photographers. This guide uses what does exist: BLS wage data for photographers (and what it leaves out), national per-job prices for real estate shoots, a transparent example of yearly revenue, and the costs and taxes that come out of it.",
  category: "pricing-payments",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "how much do real estate photographers make",
  secondaryKeywords: [
    "real estate photographer salary",
    "real estate photographer income",
    "how much do real estate photographers make a year",
    "real estate photographer pay per shoot",
    "photographer median wage",
    "is real estate photography profitable",
    "real estate photography business income",
  ],
  readingMinutes: 8,
  cover: {
    variant: "pricetag",
    tint: "emerald",
    label: "Pricing & Money",
    alt: "Illustration of a price tag on an emerald background",
  },
  quickAnswer: {
    heading: "How much do real estate photographers make?",
    points: [
      <>
        <strong>No official figure exists for real estate photographers.</strong> The BLS median for all photographers
        was $44,660 a year in May 2025, and it excludes the self-employed.
      </>,
      <>
        <strong>About two-thirds (67%) of photographers are self-employed</strong>, per the BLS, so most real estate
        photographers earn what their business clears.
      </>,
      <>
        <strong>A typical real estate shoot sells for about $305</strong> on Thumbtack&apos;s national price table
        (range $236 to $394, about $150 an hour).
      </>,
      <>
        <strong>Revenue is jobs per week times average job price times working weeks</strong>; profit is that minus
        gear, software, insurance, driving, payment fees and self-employment tax.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        How much do real estate photographers make? There is no official salary figure for the niche: the closest
        source, the Bureau of Labor Statistics, reports a median wage of $44,660 a year (May 2025) for all photographers
        on payroll. Most real estate photographers are self-employed, so what they make is set by how many shoots they
        book, what each one sells for and what their costs are.
      </p>
      <p>
        This guide puts those pieces together from public sources: what the BLS data says and leaves out, what a real
        estate shoot sells for nationally, a transparent example of yearly revenue, and the costs and taxes that come
        out of it. You can swap in your own numbers at every step.
      </p>
      <Callout tone="note" title="How to read the numbers">
        <p>
          Wage data is from the BLS Occupational Outlook Handbook (page modified November 30, 2026). Job prices are from
          Thumbtack&apos;s photographer price table (updated October 28, 2026). Both checked December 16, 2026. Figures
          marked as examples are illustrations, not predictions of what you will earn. Nothing here is tax advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "bls-data",
      title: "What does the BLS say photographers earn?",
      tocLabel: "BLS wage data",
      body: () => (
        <>
          <p>
            The BLS tracks photographers as one occupation; it doesn&apos;t break out real estate. Its{" "}
            <Ext href={BLS_OOH}>Occupational Outlook Handbook</Ext> profile is the most reliable public starting point.
          </p>
          <ComparisonTable
            caption="BLS data for photographers (all specialties)"
            columns={["Measure", "Figure", "Period"]}
            rows={[
              ["Median annual wage", "$44,660", "May 2025"],
              ["Median hourly wage", "$21.47", "May 2025"],
              ["Lowest 10% earned less than", "$14.82 an hour", "May 2025"],
              ["Highest 10% earned more than", "$44.14 an hour", "May 2025"],
              ["Median hourly wage, photographic services industry", "$18.84", "May 2025"],
              ["Jobs held", "About 145,000", "2025"],
              ["Self-employed share", "67%", "2025"],
              ["Projected employment change", "Decline of 1%", "2025 to 2035"],
            ]}
            note="Source: BLS Occupational Outlook Handbook, Photographers (Summary and Pay tabs), checked December 16, 2026."
          />
          <h3>What the BLS numbers leave out</h3>
          <p>
            The <Ext href={BLS_OOH_PAY}>Pay tab</Ext> notes that its wage figures don&apos;t include self-employed
            workers. With 67% of photographers self-employed, the median describes the minority on someone&apos;s
            payroll: studio staff, newspaper and publishing photographers, employees of photography companies. It
            isn&apos;t a measure of what an independent real estate photographer clears. The handbook also says
            part-time work is common and schedules vary, which drags any per-person average down.
          </p>
          <p>
            So for a self-employed shooter, the useful question isn&apos;t &quot;what&apos;s the salary?&quot; but
            &quot;what does a job sell for, how many can I do, and what does each one cost me?&quot;
          </p>
        </>
      ),
    },
    {
      id: "per-job",
      title: "How much do real estate photographers charge per shoot?",
      tocLabel: "Price per shoot",
      body: () => (
        <>
          <p>
            Thumbtack&apos;s <Ext href={THUMBTACK_PHOTO}>photographer price table</Ext> lists real estate and
            architectural photography at a national average of $305 a job, with a typical range of $236 to $394, and an
            average hourly rate of $150 (typical $123 to $272). Thumbtack adds that a long residential shoot of about
            five hours might run $500 to $600, while a commercial job with several buildings can pass $2,000.
          </p>
          <p>
            Those are consumer prices from one marketplace, not a survey of your town, and they cover the basic shoot.
            Drone, video, twilight, floor plans and listing marketing are sold on top and change the average order a
            lot. The <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink>{" "}
            collects every published rate with dates, and the free{" "}
            <SiteLink href="/tools/real-estate-photography-pricing-calculator">real estate photography pricing calculator</SiteLink>{" "}
            turns your costs into package prices by home size.
          </p>
        </>
      ),
    },
    {
      id: "revenue-math",
      title: "How much revenue can a real estate photographer bring in a year?",
      tocLabel: "Yearly revenue example",
      body: () => (
        <>
          <p>The formula is simple:</p>
          <p>
            <strong>Yearly revenue = jobs per week × average price per job × working weeks</strong>
          </p>
          <p>
            The table runs it at three volumes, using Thumbtack&apos;s $305 national average and 48 working weeks (four
            weeks off for holidays, illness and slow stretches). It is an example of the arithmetic, not a forecast.
          </p>
          <ComparisonTable
            caption="Example: yearly revenue at $305 per job and 48 working weeks"
            columns={["Scenario", "Jobs per week", "Jobs per year", "Revenue before costs"]}
            rows={[
              ["Part-time or first year", "3", "144", "$43,920"],
              ["Established solo", "6", "288", "$87,840"],
              ["Busy solo, or solo plus help", "10", "480", "$146,400"],
            ]}
            note="Illustrative only. $305 is Thumbtack's national average for real estate and architectural photography (checked December 16, 2026). Your volume, prices and season will differ."
          />
          <h3>What limits the number of jobs</h3>
          <p>
            Each listing costs more than the time on site. Add the drive there and back, editing, uploading and
            delivery, and the admin of booking and invoicing. Time your own jobs end to end for a few weeks: if one
            takes four hours, for example, ten a week is a full working week before marketing and bookkeeping. Volume also follows listing season, so a strong
            spring often has to carry a slow winter.
          </p>
          <p>
            That&apos;s why per-job revenue matters as much as volume. Raising the average order with add-ons, a travel
            fee beyond your core area and well-built{" "}
            <BlogLink slug="photography-packages">photography packages</BlogLink> moves yearly revenue without adding
            shoots.
          </p>
        </>
      ),
    },
    {
      id: "costs",
      title: "What costs come out of a real estate photographer's revenue?",
      tocLabel: "Costs and taxes",
      body: () => (
        <>
          <p>
            Revenue isn&apos;t income. A self-employed photographer pays for everything an employer would normally
            cover. The main categories:
          </p>
          <ul>
            <li>
              <strong>Gear and replacement:</strong> camera bodies, an ultra-wide lens, tripod, flashes, and a drone if
              you sell aerials. Budget for replacing them, not just buying them once.
            </li>
            <li>
              <strong>Software:</strong> editing, file delivery, booking, invoicing and a website. Many photographers pay
              for several separate subscriptions.
            </li>
            <li>
              <strong><BlogLink slug="photography-business-insurance">Insurance</BlogLink>:</strong> general liability and equipment coverage, plus drone liability for aerial
              work. Get quotes for your own situation; prices vary widely.
            </li>
            <li>
              <strong>Vehicle:</strong> real estate work is driving work. The IRS{" "}
              <Ext href={IRS_MILEAGE}>standard mileage rate</Ext> for business use is 72.5 cents a mile for January to
              June 2026 and 76 cents from July 1, 2026, a useful yardstick for what each mile really costs.
            </li>
            <li>
              <strong>Payment fees:</strong> card processing on Stripe&apos;s{" "}
              <Ext href={STRIPE_PRICING}>standard pricing</Ext> is 2.9% + 30¢ per successful US card charge.
            </li>
            <li>
              <strong><BlogLink slug="photography-business-tax-deductions">Self-employment tax</BlogLink>:</strong> 15.3% (12.4% Social Security and 2.9% Medicare) on net earnings
              from self-employment, according to the <Ext href={IRS_SE_TAX}>IRS</Ext>, on top of income tax. The IRS
              also expects <Ext href={IRS_ESTIMATED}>estimated tax payments</Ext> during the year if you expect to owe
              $1,000 or more.
            </li>
          </ul>
          <Figure caption="Example: where a $305 job's price goes before fixed costs and taxes. Card fee from Stripe's standard rate; driving at the IRS rate of 72.5 cents a mile for a 30-mile round trip. Illustrative, not typical.">
            <CostBreakdown
              totalLabel="Example job price"
              items={[
                { label: "Card processing fee", amount: 9, note: "2.9% + 30¢ on $305 is $9.15" },
                { label: "Driving, 30 miles round trip", amount: 22, note: "At the IRS rate, $21.75" },
                { label: "Left for gear, software, insurance, taxes and your pay", amount: 274 },
              ]}
            />
          </Figure>
          <p>
            Per job, the variable costs look small. The fixed costs (gear, software, insurance) and taxes are what
            separate revenue from take-home pay, and they don&apos;t shrink in a slow month. Track them for a full year
            before deciding whether your prices work. Because tax rules depend on your situation, talk to a tax
            professional before relying on any of these figures.
          </p>
        </>
      ),
    },
    {
      id: "earn-more",
      title: "How do real estate photographers increase what they make?",
      tocLabel: "Earning more",
      body: () => (
        <>
          <p>The levers are the parts of the formula: price, volume and cost per job.</p>
          <ul>
            <li>
              <strong>Raise the average order.</strong> Packages with drone, video or twilight in the middle tier, and
              <BlogLink slug="how-to-upsell-real-estate-agents">add-ons</BlogLink> such as property websites and social posts, earn more per drive.
            </li>
            <li>
              <strong>Charge travel by distance.</strong> A fee beyond a free zone keeps long drives from eating the
              margin on small jobs.
            </li>
            <li>
              <strong>Keep repeat agents.</strong> An agent who lists every month is worth far more than a one-off seller.
              The guide on <BlogLink slug="how-to-get-real-estate-photography-clients">getting real estate photography clients</BlogLink> covers how to win them.
            </li>
            <li>
              <strong>Cut <BlogLink slug="real-estate-photography-automation">unpaid admin time</BlogLink>.</strong> Quoting by text, chasing invoices and re-sending download links
              are hours you can&apos;t bill.
            </li>
            <li>
              <strong>Know your numbers.</strong> Revenue by month and by service shows which work pays and when the
              slow season hits.
            </li>
          </ul>
          <ProductCallout title="See what your business really brings in, by month and by service">
            <p>
              ShootPortal&apos;s analytics show revenue against the prior period, counted from payments received or
              invoices issued, revenue charts by day, week or month, projects by service and your pipeline from new
              request to awaiting payment. You can import past payments from a Stripe or spreadsheet CSV (Square,
              PayPal, QuickBooks) so last year counts too. It isn&apos;t full accounting: keep <BlogLink slug="photography-accounting-software">QuickBooks or Xero</BlogLink> for
              the books. See <SiteLink href="/photography-business-analytics">photography business analytics</SiteLink>.
            </p>
          </ProductCallout>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: a project's payments tab with total billed, paid, outstanding balance, and the deposit and balance payments.">
            <AppScreen view="payments" />
          </Figure>
          <KeyTakeaways
            items={[
              <>BLS median for all photographers: $44,660 (May 2025), excluding the self-employed.</>,
              <>67% of photographers are self-employed; their income is jobs × price − costs.</>,
              <>A real estate shoot averages about $305 nationally on Thumbtack ($236 to $394).</>,
              <>Plan for gear, software, insurance, mileage, card fees and 15.3% self-employment tax.</>,
            ]}
          />
          <p>
            Starting from zero? <BlogLink slug="how-to-start-real-estate-photography-business">How to start a real estate photography business</BlogLink>{" "}
            covers gear, insurance, pricing and first clients in order.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the average salary of a real estate photographer?",
      answerText:
        "There isn't an official one. The BLS reports a median of $44,660 a year (May 2025) for all photographers, but that figure excludes the self-employed, who are 67% of photographers. Most real estate photographers are self-employed, so their income depends on jobs booked, price per job and costs.",
      answer: (
        <p>
          There isn&apos;t an official one. The <Ext href={BLS_OOH}>BLS</Ext> reports a median of $44,660 a year (May
          2025) for all photographers, but that figure excludes the self-employed, who are 67% of photographers. Most real
          estate photographers are self-employed, so their income depends on jobs booked, price per job and costs.
        </p>
      ),
    },
    {
      question: "How much do real estate photographers make per shoot?",
      answerText:
        "Thumbtack's national price table lists real estate and architectural photography at an average of $305 a job, typically $236 to $394, or about $150 an hour. That's the price to the client, before the photographer's costs and taxes.",
      answer: (
        <p>
          <Ext href={THUMBTACK_PHOTO}>Thumbtack&apos;s national price table</Ext> lists real estate and architectural
          photography at an average of $305 a job, typically $236 to $394, or about $150 an hour. That&apos;s the price to
          the client, before the photographer&apos;s costs and taxes.
        </p>
      ),
    },
    {
      question: "Can real estate photography be a full-time job?",
      answerText:
        "It can, but the BLS notes part-time work is common among photographers and schedules vary. Whether it supports you full-time depends on local listing volume, your prices, how many agents book you repeatedly and your costs. Work the revenue formula with your own numbers before you quit a job.",
      answer: (
        <p>
          It can, but the <Ext href={BLS_OOH}>BLS</Ext> notes part-time work is common among photographers and schedules
          vary. Whether it supports you full-time depends on local listing volume, your prices, how many agents book you
          repeatedly and your costs. Work the revenue formula with your own numbers before you quit a job.
        </p>
      ),
    },
    {
      question: "Do self-employed photographers pay extra tax?",
      answerText:
        "They pay self-employment tax of 15.3% (12.4% Social Security and 2.9% Medicare) on net earnings from self-employment, on top of income tax, according to the IRS. Self-employment tax applies once net earnings reach $400, and estimated tax payments are generally required if you expect to owe $1,000 or more. Check with a tax professional.",
      answer: (
        <p>
          They pay self-employment tax of 15.3% (12.4% Social Security and 2.9% Medicare) on net earnings from
          self-employment, on top of income tax, according to the <Ext href={IRS_SE_TAX}>IRS</Ext>. Self-employment tax
          applies once net earnings reach $400, and <Ext href={IRS_ESTIMATED}>estimated tax payments</Ext> are generally
          required if you expect to owe $1,000 or more. Check with a tax professional.
        </p>
      ),
    },
    {
      question: "Is the photographer job market growing?",
      answerText:
        "Not overall. The BLS projects employment of photographers to decline 1% from 2025 to 2035. Real estate work follows the housing market and listing volume in your area, which national projections don't capture.",
      answer: (
        <p>
          Not overall. The <Ext href={BLS_OOH}>BLS</Ext> projects employment of photographers to decline 1% from 2025 to
          2035. Real estate work follows the housing market and listing volume in your area, which national projections
          don&apos;t capture.
        </p>
      ),
    },
  ],
  related: [
    "real-estate-photography-pricing-guide",
    "how-to-start-real-estate-photography-business",
    "photography-packages",
  ],
  cta: {
    title: "Turn more of each job into take-home pay",
    body: "Quote every shoot from your price list with travel included, collect deposits online, deliver photos that unlock once the balance is paid, and see revenue by month and service.",
    secondaryHref: "/pricing",
    secondaryLabel: "See pricing",
  },
};

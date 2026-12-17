import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, KeyTakeaways, SiteLink, Steps } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

// Official IRS sources (checked December 16, 2026).
const IRS_MILEAGE = "https://www.irs.gov/tax-professionals/standard-mileage-rates";
const IRS_TC510 = "https://www.irs.gov/taxtopics/tc510";
const IRS_P946 = "https://www.irs.gov/publications/p946";
const IRS_DE_MINIMIS =
  "https://www.irs.gov/businesses/small-businesses-self-employed/tangible-property-final-regulations";
const IRS_HOME_OFFICE =
  "https://www.irs.gov/businesses/small-businesses-self-employed/simplified-option-for-home-office-deduction";
const IRS_P587 = "https://www.irs.gov/publications/p587";
const IRS_P463 = "https://www.irs.gov/publications/p463";
const IRS_TC511 = "https://www.irs.gov/taxtopics/tc511";
const IRS_P970 = "https://www.irs.gov/publications/p970";
const IRS_P334 = "https://www.irs.gov/publications/p334";
const IRS_1099 =
  "https://www.irs.gov/businesses/small-businesses-self-employed/am-i-required-to-file-a-form-1099-or-other-information-return";
const IRS_1099K = "https://www.irs.gov/businesses/understanding-your-form-1099-k";
const IRS_SE_TAX =
  "https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes";
const IRS_ESTIMATED = "https://www.irs.gov/businesses/small-businesses-self-employed/estimated-taxes";
const IRS_P505 = "https://www.irs.gov/publications/p505";
const IRS_QBI = "https://www.irs.gov/newsroom/qualified-business-income-deduction";
const IRS_RECORDS =
  "https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records";
const FAA_TEST_COST = "https://www.faa.gov/faq/how-much-does-it-cost-get-remote-pilot-certificate";

export const article: BlogArticle = {
  slug: "photography-business-tax-deductions",
  title: "Photography Business Tax Deductions: Gear, Mileage, Home Office and What the IRS Allows",
  seoTitle: "Photography Business Tax Deductions: 2026 Checklist",
  description:
    "The IRS business mileage rate is 76 cents a mile from July 1, 2026. See gear, home office, software and 1099 rules for photographers, each linked to IRS.gov.",
  excerpt:
    "A plain-English checklist of photography business tax deductions for US sole proprietors and single-member LLCs: cameras and drones (de minimis, Section 179, depreciation), mileage at the 2026 IRS rates, the simplified home office method, software, insurance, Part 107 costs, travel, phone, contractors and 1099-NEC, plus self-employment tax, quarterly estimates and record keeping. Every rule links to IRS.gov.",
  category: "pricing-payments",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "photography business tax deductions",
  secondaryKeywords: [
    "tax deductions for photographers",
    "photographer tax write offs",
    "can photographers write off camera equipment",
    "photography business expenses",
    "drone business tax deductions",
    "self employed photographer taxes",
    "section 179 camera equipment",
    "home office deduction photographer",
  ],
  readingMinutes: 10,
  cover: {
    variant: "checklist",
    tint: "amber",
    label: "Tax Checklist",
    alt: "Illustration of a checklist on an amber background",
  },
  quickAnswer: {
    heading: "What can a photography business deduct?",
    points: [
      <>
        <strong>Gear:</strong> cameras, lenses, drones and computers, either expensed (de minimis safe harbor up to
        $2,500 per item or invoice, or Section 179) or depreciated.
      </>,
      <>
        <strong>Driving:</strong> 72.5 cents a mile for January to June 2026 and 76 cents from July 1, or actual vehicle
        costs, per the IRS.
      </>,
      <>
        <strong>Running costs:</strong> software, insurance, the business share of phone and internet, a home office
        ($5 per square foot up to 300 square feet with the simplified method), travel and contractors.
      </>,
      <>
        <strong>Don&apos;t forget the taxes you owe:</strong> 15.3% self-employment tax and quarterly estimated payments
        if you expect to owe $1,000 or more.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Photography business tax deductions</strong> are the ordinary and necessary costs of running your
        business that you subtract from income before tax: cameras and drones, mileage to shoots, editing software,
        insurance, a home office, travel and the people you pay. For a sole proprietor or single-member LLC, they go on
        Schedule C and reduce both income tax and self-employment tax.
      </p>
      <p>
        Below is a checklist for real estate photographers, drone pilots and videographers, with each rule linked to the
        IRS page it comes from (checked December 16, 2026), followed by the taxes you&apos;ll owe and the records that
        back up every deduction.
      </p>
      <Callout tone="warning" title="Not tax advice">
        <p>
          This is general information for US businesses for tax year 2026. Rules change, and how they apply depends on
          your situation and your state. Read the linked IRS pages and confirm with a CPA or enrolled agent before you
          file.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "gear",
      title: "Can photographers write off cameras, lenses and drones?",
      tocLabel: "Cameras and drones",
      body: () => (
        <>
          <p>
            Yes, but usually not all as an ordinary expense in one go. Equipment that lasts more than a year is a capital
            asset, and you recover its cost in one of three ways:
          </p>
          <ComparisonTable
            caption="Three ways to deduct photography equipment (tax year 2026)"
            columns={["Method", "How it works", "Good fit for", "Source"]}
            rows={[
              [
                "De minimis safe harbor",
                "Elect to expense items up to $2,500 per invoice or item (no audited financial statements needed)",
                "Lenses, lights, batteries, ND filters, a spare controller",
                <Ext key="d" href={IRS_DE_MINIMIS}>IRS tangible property regulations</Ext>,
              ],
              [
                "Section 179",
                "Elect to deduct the cost of qualifying property in the year you place it in service; the 2026 maximum is $2,560,000, limited by your business income",
                "A camera body, drone or editing computer over $2,500",
                <Ext key="s" href={IRS_P946}>IRS Publication 946</Ext>,
              ],
              [
                "Depreciation (MACRS), with any special allowance",
                "Spread the cost over the asset's recovery period; Publication 946 says the 100% special depreciation allowance was reinstated for qualified property acquired and placed in service after January 19, 2025",
                "When you'd rather spread deductions across years",
                <Ext key="m" href={IRS_P946}>IRS Publication 946</Ext>,
              ],
            ]}
            note="Figures from the IRS pages linked, checked December 16, 2026. Which method is best depends on your income this year versus later years; ask your tax preparer."
          />
          <p>
            Three practical points. First, you deduct only the business-use share of gear you also use personally.
            Second, if you deduct the full cost now and later sell the camera or drone, part of the sale price may be
            taxable. Third, keep each receipt with the date you started using the item, because that date decides the
            tax year.
          </p>
        </>
      ),
    },
    {
      id: "vehicle",
      title: "Should you use the standard mileage rate or actual car expenses?",
      tocLabel: "Mileage and vehicle",
      body: () => (
        <>
          <p>
            For location photographers, driving is often the largest deduction. The IRS gives two methods (
            <Ext href={IRS_TC510}>Topic 510</Ext>):
          </p>
          <ul>
            <li>
              <strong>Standard mileage rate:</strong> for 2026 the business rate was 72.5 cents a mile from January 1 to
              June 30 and 76 cents a mile from July 1 to December 31, per the{" "}
              <Ext href={IRS_MILEAGE}>IRS standard mileage rates page</Ext>. Parking and tolls for business trips are
              deductible on top.
            </li>
            <li>
              <strong>Actual expenses:</strong> the business share of gas, insurance, repairs, registration and
              depreciation or lease payments, based on business miles divided by total miles.
            </li>
          </ul>
          <p>
            The rule people miss: to use the standard rate on a car you own, you must choose it in the first year the car
            is used in your business. Leased cars that start on the standard rate stay on it for the whole lease.
          </p>
          <p>
            Which trips count? <Ext href={IRS_P463}>Publication 463</Ext> treats driving from home to a regular place
            of work as commuting, which isn&apos;t deductible. But if your home is your principal place of business,
            trips from home to a shoot location in the same business are deductible. Log the date, address, purpose
            and miles for every trip; a shoot calendar with addresses makes this easy to rebuild.
          </p>
        </>
      ),
    },
    {
      id: "home-office",
      title: "Can you deduct a home office for editing?",
      tocLabel: "Home office",
      body: () => (
        <>
          <p>
            If part of your home is used regularly and exclusively for business, such as a room where you edit and
            store gear, you can deduct it. The IRS{" "}
            <Ext href={IRS_HOME_OFFICE}>simplified option</Ext> is $5 per square foot, up to 300 square feet, so a
            maximum of $1,500 a year, with no depreciation to track. The regular method uses your actual home costs
            times the business percentage of the home, which can be larger but needs more records.
          </p>
          <p>
            &quot;Exclusively&quot; matters: a desk in the corner of the family room generally doesn&apos;t qualify.{" "}
            <Ext href={IRS_P587}>Publication 587</Ext> covers the tests and the regular method.
          </p>
        </>
      ),
    },
    {
      id: "running-costs",
      title: "What other photography business expenses are deductible?",
      tocLabel: "Other expenses",
      body: (ctx) => (
        <>
          <p>
            <Ext href={IRS_P334}>Publication 334</Ext> (the IRS tax guide for small business) covers the general rule:
            an expense must be ordinary and necessary for your trade. For a photography or drone business, that
            typically includes:
          </p>
          <ul>
            <li>
              <strong>Software subscriptions:</strong> editing apps, cloud storage, your website, <BlogLink slug="best-photography-crm-software">your CRM</BlogLink> or studio
              software and accounting software.
            </li>
            <li>
              <strong>Insurance:</strong> general liability, equipment, drone liability and hull, and professional
              liability premiums. See our guide to{" "}
              <BlogLink slug="photography-business-insurance">photography business insurance</BlogLink>.
            </li>
            <li>
              <strong>Phone and internet:</strong> the business-use share. Publication 587 notes the basic charge for
              the first landline into your home is a personal expense; a second line used only for business is
              deductible.
            </li>
            <li>
              <strong>Payment processing fees:</strong> record the full client payment as income and the processor&apos;s
              fee as an expense. Our{" "}
              <BlogLink slug="stripe-vs-square-vs-paypal-for-photographers">Stripe vs Square for photographers</BlogLink>{" "}
              comparison lists each processor&apos;s published rates.
            </li>
            <li>
              <strong>Outsourced editing, virtual staging and floor plans</strong> you pay vendors for.
            </li>
            <li>
              <strong>Marketing:</strong> <BlogLink slug="facebook-ads-real-estate-photographers">ads, printed materials</BlogLink>, your domain and directory listings.
            </li>
          </ul>
          <h3>Education and the Part 107 test</h3>
          <p>
            The FAA&apos;s <Ext href={FAA_TEST_COST}>cost FAQ</Ext> says testing centers charge about $175 for the Part
            107 knowledge test. Under the IRS rules for work-related education in{" "}
            <Ext href={IRS_P970}>Publication 970</Ext>, education is deductible when it maintains or improves skills in
            your current business, but not when it qualifies you for a new trade or business. A working real estate
            photographer adding drone work and a brand-new pilot may be treated differently, so ask your preparer how
            the test fee and study courses apply to you.
          </p>
          <h3>Travel away from home</h3>
          <p>
            Travel is deductible when the work takes you away from your tax home overnight, per{" "}
            <Ext href={IRS_TC511}>IRS Topic 511</Ext>: airfare or driving, lodging and, generally, 50% of business meals.
            A destination shoot qualifies; a day trip across town is mileage, not travel.
          </p>
          <ProductCallout title="See revenue by client and month next to your mileage log">
            <p>
              ShootPortal records every shoot address on its calendar and tracks revenue from the payments clients
              make. It doesn&apos;t track expenses, so keep your accounting software for those.
              {ctx.trialDays > 0 ? <> Try it free for {ctx.trialDays} days.</> : null}
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "contractors",
      title: "Do you need to send 1099s to second shooters and editors?",
      tocLabel: "Contractors and 1099s",
      body: () => (
        <>
          <p>
            Payments to second shooters, editors and other drone pilots who aren&apos;t employees are deductible. If
            you <BlogLink slug="photographer-contractor-agreement">pay a contractor</BlogLink> enough in the year, you may also need to file Form 1099-NEC. For payments made in 2026,
            the IRS reporting threshold is $2,000 (it was $600 for payments made before 2026), per the{" "}
            <Ext href={IRS_1099}>IRS page on filing 1099s</Ext>.
          </p>
          <p>
            Ask each contractor for a W-9 before you pay them, and keep yours ready for clients who ask; the glossary
            explains <SiteLink href="/glossary#w-9">what a W-9 is and who asks for it</SiteLink>. For what to pay, see{" "}
            <BlogLink slug="how-much-to-pay-second-shooter">how much to pay a second shooter</BlogLink>.
          </p>
          <p>
            The other direction matters too. Card processors and payment apps report what they pay you on Form 1099-K.
            The IRS <Ext href={IRS_1099K}>Form 1099-K page</Ext> says payment apps must send one above $20,000 in more
            than 200 transactions, while card processors send one regardless of amount. Either way, you report all
            income, with or without a form.
          </p>
        </>
      ),
    },
    {
      id: "taxes-owed",
      title: "How much tax does a self-employed photographer pay?",
      tocLabel: "SE tax and estimates",
      body: () => (
        <>
          <p>Deductions lower your bill; they don&apos;t remove it. Three items to plan for:</p>
          <ul>
            <li>
              <strong>Self-employment tax:</strong> 15.3% (12.4% Social Security and 2.9% Medicare) on net earnings, due
              once net earnings reach $400. For 2026 the Social Security part applies to the first $184,500 of combined
              wages and self-employment earnings, and you deduct the employer-equivalent half when figuring adjusted
              gross income (<Ext href={IRS_SE_TAX}>IRS self-employment tax page</Ext>).
            </li>
            <li>
              <strong>Income tax</strong> on your profit, possibly reduced by the{" "}
              <Ext href={IRS_QBI}>qualified business income deduction</Ext> of up to 20% for eligible sole
              proprietors, partnerships and S corporation owners, subject to income limits.
            </li>
            <li>
              <strong>Quarterly estimated payments</strong> if you expect to owe $1,000 or more when you file (
              <Ext href={IRS_ESTIMATED}>IRS estimated taxes</Ext>). For tax year 2026 the due dates in{" "}
              <Ext href={IRS_P505}>Publication 505</Ext> are April 15, June 15 and September 15, 2026, and January 15,
              2027.
            </li>
          </ul>
          <p>
            The IRS says you generally avoid the underpayment penalty if you pay at least 90% of this year&apos;s tax or
            100% of last year&apos;s (higher-income taxpayers have a special rule). Many photographers move a fixed
            share of every client payment into a separate tax savings account so the quarterly payment is already
            there.
          </p>
        </>
      ),
    },
    {
      id: "records",
      title: "What records should a photographer keep, and for how long?",
      tocLabel: "Record keeping",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Open a separate business bank account",
                body: "Every deduction is easier to prove when business money never mixes with personal spending. It also matters if you form an LLC.",
              },
              {
                title: "Save receipts the day you buy",
                body: "Gear receipts with purchase and in-service dates, software invoices, insurance declarations and contractor W-9s.",
              },
              {
                title: "Log every business trip",
                body: "Date, destination, purpose and miles. Reconstructing a year of shoots in April is painful.",
              },
              {
                title: "Record client payments at the gross amount",
                body: "Income is what the client paid; the processor's fee is a separate expense. Match payouts to invoices monthly.",
              },
              {
                title: "Keep records for at least 3 years",
                body: (
                  <>
                    The IRS general rule is 3 years from filing, longer in some cases, and records for property such as
                    cameras and drones until the period runs out for the year you dispose of them (
                    <Ext href={IRS_RECORDS}>how long to keep records</Ext>).
                  </>
                ),
              },
            ]}
          />
          <p>
            Accounting software makes this routine; our comparison of{" "}
            <BlogLink slug="photography-accounting-software">photography accounting software</BlogLink> covers
            QuickBooks, Xero, Wave and FreshBooks. On the income side,{" "}
            <SiteLink href="/photography-business-analytics">photography business analytics</SiteLink> in ShootPortal
            shows revenue by client and month from the payments you receive.
          </p>
          <KeyTakeaways
            items={[
              "Expense small gear under the $2,500 de minimis safe harbor; use Section 179 or depreciation for bigger purchases.",
              "Pick a vehicle method in the car's first business year and log every trip.",
              "Exclusive-use home offices qualify; the simplified method is $5 per square foot up to 300 square feet.",
              "Set aside money for 15.3% self-employment tax and pay quarterly if you'll owe $1,000 or more.",
            ]}
          />
          <p>
            Thinking about forming an LLC for tax reasons? Read{" "}
            <BlogLink slug="llc-for-photographers">LLC for photographers</BlogLink> first: a single-member LLC is taxed
            like a sole proprietorship unless you elect otherwise.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Can I write off my camera if I also use it for personal photos?",
      answerText:
        "Only the business-use share. If you use a camera 80% for paid work and 20% personally, deduct 80% of its cost. Keep notes or a shoot log that supports the percentage, and check IRS Publication 946 for the rules on property used partly for business.",
      answer: (
        <p>
          Only the business-use share. If you use a camera 80% for paid work and 20% personally, deduct 80% of its cost.
          Keep notes or a shoot log that supports the percentage, and check{" "}
          <Ext href={IRS_P946}>IRS Publication 946</Ext> for the rules on property used partly for business.
        </p>
      ),
    },
    {
      question: "What is the IRS mileage rate for 2026?",
      answerText:
        "For business driving, 72.5 cents a mile from January 1 to June 30, 2026 and 76 cents a mile from July 1 to December 31, 2026, per the IRS standard mileage rates page. Log the miles driven in each half of the year separately.",
      answer: (
        <p>
          For business driving, 72.5 cents a mile from January 1 to June 30, 2026 and 76 cents a mile from July 1 to
          December 31, 2026, per the <Ext href={IRS_MILEAGE}>IRS standard mileage rates page</Ext>. Log the miles driven
          in each half of the year separately.
        </p>
      ),
    },
    {
      question: "Is the Part 107 test fee tax deductible?",
      answerText:
        "It can be. IRS Publication 970 allows education that maintains or improves skills in your current business, but not education that qualifies you for a new trade or business. Whether the about $175 test fee counts depends on your situation, so confirm with your tax preparer.",
      answer: (
        <p>
          It can be. <Ext href={IRS_P970}>IRS Publication 970</Ext> allows education that maintains or improves skills
          in your current business, but not education that qualifies you for a new trade or business. Whether the about
          $175 test fee counts depends on your situation, so confirm with your tax preparer.
        </p>
      ),
    },
    {
      question: "Do I need to send a 1099 to my second shooter?",
      answerText:
        "If they're a contractor and you paid them $2,000 or more for work in 2026, you generally file Form 1099-NEC, per the IRS. The threshold was $600 for payments made before 2026. Collect a W-9 before the first payment.",
      answer: (
        <p>
          If they&apos;re a contractor and you paid them $2,000 or more for work in 2026, you generally file Form
          1099-NEC, per the <Ext href={IRS_1099}>IRS</Ext>. The threshold was $600 for payments made before 2026.
          Collect a W-9 before the first payment.
        </p>
      ),
    },
    {
      question: "Do photographers have to pay quarterly taxes?",
      answerText:
        "If you expect to owe $1,000 or more when you file, the IRS generally expects quarterly estimated payments. For tax year 2026 they're due April 15, June 15 and September 15, 2026, and January 15, 2027.",
      answer: (
        <p>
          If you expect to owe $1,000 or more when you file, the IRS generally expects quarterly estimated payments. For
          tax year 2026 they&apos;re due April 15, June 15 and September 15, 2026, and January 15, 2027 (
          <Ext href={IRS_P505}>Publication 505</Ext>).
        </p>
      ),
    },
  ],
  related: ["photography-accounting-software", "llc-for-photographers", "photography-business-insurance"],
  cta: {
    title: "Keep a clean record of every shoot and payment.",
    body: "Every shoot address on one calendar, every client payment through your own Stripe account, and revenue by client and month ready when your accountant asks. ShootPortal takes 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

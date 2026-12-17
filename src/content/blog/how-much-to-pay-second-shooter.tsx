import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, SiteLink, Steps } from "@/components/blog/article-parts";
import { ChecklistCard } from "@/components/blog/business-diagrams";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";

// Sources checked December 16, 2026 (BLS figures as published on the OOH page, modified November 30, 2026).
const BLS_OOH = "https://www.bls.gov/ooh/media-and-communication/photographers.htm";
const THUMBTACK_PHOTO = "https://www.thumbtack.com/p/photographer-prices";
const IRS_CONTRACTOR = "https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee";
const IRS_1099 = "https://www.irs.gov/businesses/small-businesses-self-employed/am-i-required-to-file-a-form-1099-or-other-information-return";
const IRS_W9 = "https://www.irs.gov/forms-pubs/about-form-w-9";
const IRS_MILEAGE = "https://www.irs.gov/tax-professionals/standard-mileage-rates";
const COPYRIGHT_CIRC1 = "https://www.copyright.gov/circs/circ01.pdf";

export const article: BlogArticle = {
  slug: "how-much-to-pay-second-shooter",
  title: "How Much to Pay a Second Shooter: Pay Models, Rates and Paperwork",
  seoTitle: "How Much to Pay a Second Shooter: Rates and Pay Models",
  description:
    "The BLS median for employed photographers is $21.47 an hour, but most second shooters are paid per job or a percent. Compare 4 pay models and the paperwork.",
  excerpt:
    "There is no official rate for second shooters, so this guide uses what is published (BLS wage data and what clients pay per shoot), compares per-job, hourly, per-photo and percentage pay, shows how to work out a rate that keeps your margin, and covers contractor status, W-9s, 1099s and what to put in writing.",
  category: "pricing-payments",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "how much to pay a second shooter",
  secondaryKeywords: [
    "second shooter pay rate",
    "how much to pay a second photographer",
    "second shooter rates",
    "paying contract photographers",
    "real estate photographer pay per shoot",
    "photographer contractor vs employee",
    "second shooter 1099",
    "percentage pay for photographers",
  ],
  readingMinutes: 7,
  cover: {
    variant: "crm",
    tint: "teal",
    label: "Pricing Guide",
    alt: "Illustration of a team member record card on a teal background",
  },
  quickAnswer: {
    heading: "How much should you pay a second shooter?",
    points: [
      <>
        <strong>No official rate exists.</strong> The BLS median for employed photographers is $21.47 an hour (May
        2025), and it leaves out the self-employed.
      </>,
      <>
        <strong>Start from the job price:</strong> Thumbtack lists real estate photography at an average of $305 a job,
        so pay has to fit inside what the client pays.
      </>,
      <>
        <strong>Pick one pay model:</strong> per job, per hour, per photo or a percentage of the job, and add drive time
        or mileage if the travel is long.
      </>,
      <>
        <strong>Decide contractor or employee</strong> by the IRS control tests, not by what you call them.
      </>,
      <>
        <strong>Put it in writing:</strong> rate, what&apos;s included, editing, file handoff, usage and when you pay.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>How much to pay a second shooter</strong> has no official answer: the closest public figure is the BLS
        median of $21.47 an hour for employed photographers (May 2025), and most second shooters are freelancers paid
        per job or as a percentage of the job price. Set the rate so it fits inside what the client pays you, with room
        left for editing, travel, software and profit.
      </p>
      <p>
        In real estate, drone and video work, a &quot;second shooter&quot; usually means a photographer you send to
        shoots under your brand, or a helper on a large job. This guide covers the published numbers, four pay models,
        a worked example, contractor or employee status, the tax forms and what to put in writing. It&apos;s general
        information, not tax or legal advice.
      </p>
    </>
  ),
  sections: [
    {
      id: "published-rates",
      title: "Is there a standard rate for second shooters?",
      tocLabel: "Published rates",
      body: () => (
        <>
          <p>
            No public survey tracks second-shooter pay. Two sources give useful bounds: what employed photographers earn,
            and what clients pay for the job you&apos;re handing off.
          </p>
          <ComparisonTable
            caption="Public reference points for setting second-shooter pay"
            columns={["Figure", "Value", "Source"]}
            rows={[
              ["Median hourly wage, all photographers", "$21.47 (May 2025)", <Ext key="b1" href={BLS_OOH}>BLS Occupational Outlook Handbook</Ext>],
              ["Median annual wage, all photographers", "$44,660 (May 2025)", <Ext key="b2" href={BLS_OOH}>BLS Occupational Outlook Handbook</Ext>],
              ["Real estate and architectural shoot, client price", "Average $305 a job ($236 to $394)", <Ext key="t1" href={THUMBTACK_PHOTO}>Thumbtack, updated Oct. 28, 2026</Ext>],
              ["Real estate and architectural, client hourly price", "Average $150 an hour", <Ext key="t2" href={THUMBTACK_PHOTO}>Thumbtack, updated Oct. 28, 2026</Ext>],
            ]}
            note="BLS wage figures cover employees only and exclude the self-employed; Thumbtack figures are what customers pay a business, not what a business pays its shooters. Checked December 16, 2026."
          />
          <p>
            The BLS figure is a wage floor for employees, not a freelance rate: a contractor pays their own
            self-employment tax, gear and insurance, so they&apos;ll ask for more per hour. The Thumbtack figure is the
            ceiling: whatever you pay comes out of roughly that job price. For a fuller look at what the business side
            earns, see <BlogLink slug="how-much-do-real-estate-photographers-make">how much real estate photographers make</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "pay-models",
      title: "Should you pay per job, per hour, per photo or a percentage?",
      tocLabel: "Pay models",
      body: () => (
        <>
          <ComparisonTable
            caption="Four ways to pay a second shooter"
            columns={["Model", "How it works", "Good for", "Watch out for"]}
            rows={[
              [
                "Per job (flat)",
                "A set amount per shoot, often by package or home size",
                "Standard listing shoots; easy to budget",
                "Large or slow jobs feel underpaid unless the rate scales with size",
              ],
              [
                "Per hour",
                "Paid for time on site, sometimes with a minimum",
                "Helpers, events, jobs with unpredictable length",
                "You carry the risk of a slow shooter; agree how time is recorded",
              ],
              [
                "Per photo or per deliverable",
                "Paid per delivered image, clip or floor plan",
                "Editing-heavy or add-on work",
                "Encourages volume over selection; define what counts",
              ],
              [
                "Percentage of the job",
                "A share of what the client pays for that shoot",
                "Growing teams; pay rises with your prices",
                "Discounts and travel fees: say whether they count",
              ],
            ]}
          />
          <p>
            Whatever the base, decide travel separately. Long drives can pay a set amount per mile, an hourly rate for
            drive time, or pass through the travel fee the client paid. Some businesses use the{" "}
            <Ext href={IRS_MILEAGE}>IRS standard mileage rate</Ext> as a benchmark for mileage reimbursement.
          </p>
        </>
      ),
    },
    {
      id: "work-out-rate",
      title: "How do you work out a rate you can afford?",
      tocLabel: "Working out the rate",
      body: () => (
        <>
          <p>Work backward from the job, not forward from what another business pays:</p>
          <Steps
            items={[
              {
                title: "Take the client price for the job type",
                body: "Use your own package price, without travel fees or tax.",
              },
              {
                title: "Subtract the work you still do",
                body: "Editing (yours or outsourced), booking, client messages, delivery and payment processing.",
              },
              {
                title: "Subtract your overhead and profit",
                body: "Software, insurance, marketing and the profit the job must leave. What remains is the most you can pay.",
              },
              {
                title: "Compare with the shooter's time",
                body: "Divide that amount by the hours on site and driving. If it's below what a good shooter will accept, raise the package price instead of cutting pay.",
              },
            ]}
          />
          <p>
            An illustrative example: a $300 listing shoot, $45 of <BlogLink slug="outsourcing-real-estate-photo-editing">outsourced editing</BlogLink>, about $15 in card fees and admin,
            and a target of <SiteLink href="/tools/photography-profit-calculator">$90 for overhead and profit</SiteLink> leaves $150 for the shooter. If the shoot and drive take 2.5
            hours, that is $60 an hour. These numbers are assumptions to show the method, not market rates. The same
            math works for video: the{" "}
            <BlogLink slug="how-much-to-charge-for-real-estate-video">how much to charge for real estate video</BlogLink>{" "}
            guide shows how to count editing hours.
          </p>
        </>
      ),
    },
    {
      id: "contractor-or-employee",
      title: "Is a second shooter a contractor or an employee?",
      tocLabel: "Contractor or employee",
      body: () => (
        <>
          <p>
            It depends on the relationship, not the label. The{" "}
            <Ext href={IRS_CONTRACTOR}>IRS says</Ext> all evidence of control and independence has to be weighed, grouped
            into three categories:
          </p>
          <ul>
            <li>
              <strong>Behavioral:</strong> do you control, or have the right to control, what the shooter does and how
              they do it?
            </li>
            <li>
              <strong>Financial:</strong> do you control the business side, such as how they&apos;re paid, whether
              expenses are reimbursed and who supplies the gear?
            </li>
            <li>
              <strong>Type of relationship:</strong> is there a written contract or employee-style benefits, is the work
              ongoing, and is it central to your business?
            </li>
          </ul>
          <p>
            No single factor decides it. If you set a shooter&apos;s schedule, train them in your style and supply the
            camera, that points toward employee. If they run their own business, use their own gear and take work from
            others, that points toward contractor. If it&apos;s unclear, the IRS lets a business or worker file Form
            SS-8 for a determination, which it says can take at least six months.
          </p>
          <Callout tone="warning" title="Not tax or legal advice">
            States apply their own tests for unemployment insurance and wage laws, and some are stricter than the IRS.
            Talk to an accountant or employment lawyer in your state before you <BlogLink slug="hire-train-real-estate-photographers">bring on regular help</BlogLink>.
          </Callout>
        </>
      ),
    },
    {
      id: "paperwork",
      title: "What paperwork do you need: W-9 and 1099?",
      tocLabel: "W-9 and 1099",
      body: () => (
        <>
          <p>
            For a contractor, collect a <SiteLink href="/glossary#w-9">W-9</SiteLink> before the first payment. The{" "}
            <Ext href={IRS_W9}>W-9</Ext> gives you their legal name and taxpayer ID for year-end reporting. Then check
            whether you need to file a Form 1099-NEC: the{" "}
            <Ext href={IRS_1099}>IRS page on 1099 requirements</Ext> says the reporting threshold is $600 for payments
            made before 2026 and $2,000 for payments made in 2026, with the figure adjusted for inflation after that.
            Employees go through payroll with a W-4 and W-2 instead.
          </p>
          <p>
            Put the terms in a <BlogLink slug="photographer-contractor-agreement">short written agreement</BlogLink>. Use this checklist:
          </p>
          <ChecklistCard
            groups={[
              {
                title: "Pay",
                items: [
                  "Base rate and pay model",
                  "Travel: per mile, drive time or none",
                  "Late-cancel pay if a shoot is called off",
                  "When you pay (each job, weekly or per pay period) and how",
                ],
              },
              {
                title: "Work",
                items: [
                  "Shot list and style standards",
                  "Who edits, and the file handoff deadline",
                  "Gear they supply and insurance they carry",
                  "Part 107 certificate for any drone work",
                ],
              },
              {
                title: "Files and clients",
                items: [
                  "Who owns the copyright and what they can show in a portfolio",
                  "No direct dealing with your clients for a set period",
                  "How client info is kept private",
                ],
              },
              {
                title: "Status",
                items: [
                  "Contractor or employee, and why",
                  "W-9 on file before the first payment",
                  "How either side ends the arrangement",
                ],
              },
            ]}
          />
          <p>
            Copyright needs its own line. An employee&apos;s photos taken as part of their regular duties are a work
            made for hire owned by the employer, but a contractor usually <BlogLink slug="real-estate-photo-copyright">owns the copyright</BlogLink> in the photos they take,
            and a transfer generally must be in writing and signed, per the US Copyright Office&apos;s{" "}
            <Ext href={COPYRIGHT_CIRC1}>Copyright Basics</Ext>. The{" "}
            <BlogLink slug="photography-contract-template">photography contract template</BlogLink> explains the
            copyright rules and has sample wording you can adapt for team agreements.
          </p>
        </>
      ),
    },
    {
      id: "tracking-pay",
      title: "How do you track what each shooter is owed?",
      tocLabel: "Tracking pay",
      body: (ctx) => (
        <>
          <p>
            A spreadsheet works for one helper. Past that, mistakes creep in: a missed late cancel, an unpaid long drive,
            a percentage worked out on a discounted price. Keep the shoot, the assigned shooter and the pay rule in one
            place, and approve each pay period before you pay. For the rest of running a team, read{" "}
            <BlogLink slug="manage-multiple-photographers-one-account">how to manage multiple photographers in one account</BlogLink>.
          </p>
          <ProductCallout
            title="Work out each photographer's pay from the shoots they were assigned"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              ShootPortal&apos;s <SiteLink href="/team-scheduling-and-pay">team scheduling and pay</SiteLink> sets pay
              plans by the hour, shoot, service, percent, drive time or mileage, with pay periods, statements, pay stub
              PDFs and CSV exports for <BlogLink slug="quickbooks-for-photographers">QuickBooks</BlogLink> and Gusto. Staff see their own pay.
            </p>
            <p>
              Limits: it covers photographers assigned to shoots (one per shoot), not editors, so pay a ride-along
              helper with a manual adjustment. It doesn&apos;t send money: you pay through your payroll or bank and mark
              the statement paid.
            </p>
          </ProductCallout>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Assign the shoot and have the pay statement ready"
            body={
              <>
                Book shoots to each photographer, let the pay plan count hours, shoots and drive time, and export the
                approved period for your payroll.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is it better to pay a second shooter per job or by the hour?",
      answerText:
        "Per job is easier to budget for standard listing shoots, and hourly suits jobs with unpredictable length. Many businesses pay per job scaled by home size and add drive time or mileage for long trips.",
      answer: (
        <p>
          Per job is easier to budget for standard listing shoots, and hourly suits jobs with unpredictable length. Many
          businesses pay per job scaled by home size and add drive time or mileage for long trips.
        </p>
      ),
    },
    {
      question: "What percentage should a second shooter get?",
      answerText:
        "There is no published standard. Work it out from your own numbers: subtract editing, fees, overhead and profit from the job price, and the share left is the most you can pay. Say whether travel fees and discounts count toward the percentage.",
      answer: (
        <p>
          There is no published standard. Work it out from your own numbers: subtract editing, fees, overhead and profit
          from the job price, and the share left is the most you can pay. Say whether travel fees and discounts count
          toward the percentage.
        </p>
      ),
    },
    {
      question: "Do I need to send a second shooter a 1099?",
      answerText:
        "If they are a contractor and you pay them at or above the IRS threshold in a year, you generally file a Form 1099-NEC. The IRS lists $600 for payments made before 2026 and $2,000 for payments made in 2026. Collect a W-9 before the first payment, and check with an accountant.",
      answer: (
        <p>
          If they are a contractor and you pay them at or above the IRS threshold in a year, you generally file a Form
          1099-NEC. The IRS lists $600 for payments made before 2026 and $2,000 for payments made in 2026. Collect a W-9
          before the first payment, and check with an accountant.
        </p>
      ),
    },
    {
      question: "Who owns the photos a second shooter takes?",
      answerText:
        "A contractor usually owns the copyright in the photos they take, while an employee's photos taken as part of their regular duties belong to the employer as a work made for hire. To own or license a contractor's images, get a signed written agreement. A lawyer can draft wording that fits your setup.",
      answer: (
        <p>
          A contractor usually owns the copyright in the photos they take, while an employee&apos;s photos taken as part
          of their regular duties belong to the employer as a work made for hire. To own or license a contractor&apos;s
          images, get a signed written agreement. A lawyer can draft wording that fits your setup.
        </p>
      ),
    },
    {
      question: "Should I pay a second shooter when a shoot is canceled?",
      answerText:
        "If the cancel is late and they already blocked the time or started driving, paying a set late-cancel amount keeps good shooters. Match it to your own client cancellation fee so the client's fee covers it.",
      answer: (
        <p>
          If the cancel is late and they already blocked the time or started driving, paying a set late-cancel amount
          keeps good shooters. Match it to your own client cancellation fee so the client&apos;s fee covers it.
        </p>
      ),
    },
  ],
  related: [
    "manage-multiple-photographers-one-account",
    "how-much-do-real-estate-photographers-make",
    "photography-contract-template",
  ],
  cta: {
    title: "Run the team and the pay from the same calendar",
    body: "Assign shoots to each photographer, let their pay plan count hours, shoots and drive time, and export each approved pay period for payroll.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

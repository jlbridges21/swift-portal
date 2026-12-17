import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, SiteLink, Steps } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

// Official sources (checked December 16, 2026).
const IRS_LLC = "https://www.irs.gov/businesses/small-businesses-self-employed/limited-liability-company-llc";
const IRS_LLC_CORP =
  "https://www.irs.gov/businesses/small-businesses-self-employed/llc-filing-as-a-corporation-or-partnership";
const IRS_S_CORP = "https://www.irs.gov/businesses/small-businesses-self-employed/s-corporations";
const IRS_S_CORP_COMP =
  "https://www.irs.gov/businesses/small-businesses-self-employed/s-corporation-compensation-and-medical-insurance-issues";
const IRS_EIN = "https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number";
const IRS_SE_TAX =
  "https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes";
const SBA_STRUCTURE = "https://www.sba.gov/business-guide/launch-your-business/choose-business-structure";
const SBA_INSURANCE = "https://www.sba.gov/business-guide/launch-your-business/get-business-insurance";
const FL_FEES = "https://dos.fl.gov/sunbiz/forms/fees/";
const CA_FTB_LLC = "https://www.ftb.ca.gov/file/business/types/limited-liability-company/index.html";
const FINCEN_BOI = "https://www.fincen.gov/boi";

export const article: BlogArticle = {
  slug: "llc-for-photographers",
  title: "LLC for Photographers: Do You Need One, What It Protects and How It's Taxed",
  seoTitle: "LLC for Photographers: Do You Need One? (2026)",
  description:
    "A single-member LLC is taxed like a sole proprietorship unless it elects otherwise, per the IRS. See what an LLC protects, what it costs and when S corp fits.",
  excerpt:
    "Should a photographer form an LLC? What an LLC protects and what it doesn't, how the IRS taxes a single-member LLC, when an S corporation election is worth a look, what formation costs in a few states, plus the EIN, bank account and insurance steps. Sourced from IRS.gov, SBA.gov and state filing offices.",
  category: "pricing-payments",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "llc for photographers",
  secondaryKeywords: [
    "should a photographer have an llc",
    "photography llc",
    "llc vs sole proprietor photographer",
    "s corp for photographers",
    "do i need an llc for my photography business",
    "drone business llc",
    "how to start a photography llc",
  ],
  readingMinutes: 8,
  cover: {
    variant: "layers",
    tint: "indigo",
    label: "Business Setup",
    alt: "Illustration of stacked layers on an indigo background",
  },
  quickAnswer: {
    heading: "Do photographers need an LLC?",
    points: [
      <>
        <strong>Not legally.</strong> You can run a photography business as a sole proprietor; you are one by default
        when you start taking paid work.
      </>,
      <>
        <strong>An LLC separates business debts and lawsuits from your personal assets</strong> in most cases, but it
        doesn&apos;t protect you from your own negligence. You still need insurance.
      </>,
      <>
        <strong>Taxes don&apos;t change by default:</strong> the IRS treats a single-member LLC as a disregarded entity,
        so you still file Schedule C and pay self-employment tax.
      </>,
      <>
        <strong>Costs are set by your state</strong> and can include an annual fee or tax. An S corp election is a
        separate tax decision worth discussing with a CPA once profit is steady.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        An <strong>LLC for photographers</strong> is a state-registered business that keeps the company&apos;s debts
        and legal claims separate from your personal assets, while the IRS taxes a one-owner LLC the same way it taxes a
        sole proprietor unless you elect otherwise. You don&apos;t need one to start, but many photographers form one
        once they have regular clients, expensive gear and contracts to sign.
      </p>
      <p>
        This guide covers what an LLC does and doesn&apos;t protect, how it&apos;s taxed, when an S corporation election
        comes up, what it costs in a few states, and the setup steps that matter more than the paperwork.
      </p>
      <Callout tone="warning" title="Not legal or tax advice">
        <p>
          This is general information for US businesses, checked against IRS.gov, SBA.gov and state filing offices on
          December 16, 2026. Entity rules and fees vary by state and change. Talk to an attorney or CPA in your state
          before you decide.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "compare",
      title: "Sole proprietor vs LLC vs S corp: what's the difference?",
      tocLabel: "Sole prop vs LLC vs S corp",
      body: () => (
        <>
          <p>
            These are two separate choices that often get blended together. The <em>legal structure</em> (sole
            proprietorship or LLC) is set with your state. The <em>tax classification</em> (disregarded entity,
            partnership, C corporation or S corporation) is set with the IRS.
          </p>
          <ComparisonTable
            caption="Business structures for a one-owner photography business"
            columns={["", "Sole proprietor", "Single-member LLC (default)", "LLC taxed as an S corp"]}
            rows={[
              ["Registration", "None needed (a local license or DBA may be)", "File with your state", "State LLC plus IRS Form 2553"],
              ["Personal liability for business debts", "Yes", "Generally no", "Generally no"],
              ["Federal tax return", "Schedule C", "Schedule C (disregarded entity)", "Form 1120-S plus your personal return"],
              ["Self-employment tax", "On all net earnings", "On all net earnings", "Payroll taxes on your salary; distributions are not wages"],
              ["Extra admin", "Lowest", "State annual report or fee", "Payroll, a reasonable salary, separate return"],
            ]}
            note={
              <>
                From the IRS pages on <Ext href={IRS_LLC}>LLCs</Ext> and <Ext href={IRS_S_CORP}>S corporations</Ext>{" "}
                and the <Ext href={SBA_STRUCTURE}>SBA guide to business structures</Ext>, checked December 16, 2026.
              </>
            }
          />
          <p>
            The SBA describes a sole proprietorship as the default when you do business without registering anything
            else, and notes that the owner is personally liable for the business&apos;s debts and obligations. It
            suggests sole proprietorships can suit low-risk businesses and owners testing an idea.
          </p>
        </>
      ),
    },
    {
      id: "liability",
      title: "What does an LLC protect a photographer from, and what doesn't it?",
      tocLabel: "Liability limits",
      body: () => (
        <>
          <p>
            The <Ext href={SBA_STRUCTURE}>SBA</Ext> says an LLC protects you from personal liability &quot;in most
            instances,&quot; so your house, car and savings aren&apos;t at risk if the LLC is sued or goes bankrupt. Its
            insurance guide adds that the protection &quot;has limits.&quot; In practice those limits look like this:
          </p>
          <ul>
            <li>
              <strong>Your own negligence.</strong> If you knock over a client&apos;s vase or crash a drone into a car,
              the claim can reach you personally as the person who did it. Liability insurance, not the LLC, is what
              pays that claim.
            </li>
            <li>
              <strong>Personal guarantees.</strong> Gear financing, leases and business credit cards often ask you to
              sign personally.
            </li>
            <li>
              <strong>Mixing money.</strong> Running personal spending through the business blurs the line the LLC
              depends on, and state courts can look past an LLC that isn&apos;t kept separate. Keep a separate bank
              account and ask a local attorney what your state expects.
            </li>
          </ul>
          <p>
            For a real estate or drone photographer, the most likely claims are property damage on a shoot and disputes
            over deliverables or image use. A clear contract and insurance handle most of that; the LLC is the layer
            behind them. See our guide to{" "}
            <BlogLink slug="photography-business-insurance">photography business insurance</BlogLink> for the
            coverages, and the <BlogLink slug="photography-contract-template">photography contract template</BlogLink>{" "}
            for the terms.
          </p>
        </>
      ),
    },
    {
      id: "taxes",
      title: "How is a photography LLC taxed?",
      tocLabel: "How it's taxed",
      body: () => (
        <>
          <p>
            By default, the <Ext href={IRS_LLC}>IRS</Ext> treats a one-member LLC as a disregarded entity for income
            tax: its income and expenses go on your personal return, usually Schedule C, exactly as if you were a sole
            proprietor. An LLC with two or more members is a partnership by default and files Form 1065. Either can
            file Form 8832 to be taxed as a corporation instead.
          </p>
          <p>
            Two consequences follow. Forming an LLC doesn&apos;t, by itself, lower your taxes. And all of the
            deductions in our guide to{" "}
            <BlogLink slug="photography-business-tax-deductions">photography business tax deductions</BlogLink> work
            the same way whether or not you have an LLC. Self-employment tax of 15.3% still applies to net earnings (
            <Ext href={IRS_SE_TAX}>IRS</Ext>), and the SBA notes that LLC members are considered self-employed.
          </p>
          <h3>When does an S corporation election make sense?</h3>
          <p>
            A qualifying LLC can elect to be taxed as an S corporation by filing Form 2553, then files Form 1120-S, per
            the IRS page on <Ext href={IRS_LLC_CORP}>LLCs filing as a corporation</Ext>. The appeal is that S corp
            profit passes through to you, and only your salary carries payroll taxes.
          </p>
          <p>
            The catch, per the IRS page on{" "}
            <Ext href={IRS_S_CORP_COMP}>S corporation compensation</Ext>: an S corporation must pay a shareholder-employee
            reasonable compensation for their services before taking non-wage distributions. That means running payroll,
            filing a separate return and paying for <BlogLink slug="photography-accounting-software">more bookkeeping</BlogLink>. Whether the savings beat those costs depends on
            your profit, your state and your salary, so get a CPA to run your numbers before you file Form 2553.
          </p>
        </>
      ),
    },
    {
      id: "cost",
      title: "How much does an LLC cost for a photography business?",
      tocLabel: "What it costs",
      body: () => (
        <>
          <p>Your state sets the fees, and some charge every year. Two examples from official state pages:</p>
          <ComparisonTable
            caption="LLC fees in two states (official state pages, December 16, 2026)"
            columns={["State", "To form", "Every year", "Source"]}
            rows={[
              [
                "Florida",
                "$125 required ($100 filing fee plus $25 registered agent fee)",
                "$138.75 annual report; $538.75 if received after May 1",
                <Ext key="fl" href={FL_FEES}>Florida Division of Corporations</Ext>,
              ],
              [
                "California",
                "Secretary of State filing fee (see the state's site)",
                "$800 annual LLC tax to the Franchise Tax Board",
                <Ext key="ca" href={CA_FTB_LLC}>California Franchise Tax Board</Ext>,
              ],
            ]}
            note="Fees change; check your own state's Secretary of State or business filing office before you file. Optional extras like certified copies are not included."
          />
          <p>
            Other common costs are a registered agent service if you don&apos;t want to use your home address, a local
            business license, and an attorney or CPA if you want help with an operating agreement or the S corp
            question. Filing services online add their own fees on top of the state&apos;s.
          </p>
          <p>
            One cost you can cross off: FinCEN&apos;s <Ext href={FINCEN_BOI}>beneficial ownership page</Ext> says US
            companies are now exempt from beneficial ownership information (BOI) reporting, after a final rule made the
            March 2025 exemptions permanent. Older articles telling new LLCs to file a BOI report are out of date.
          </p>
        </>
      ),
    },
    {
      id: "setup",
      title: "How do you set up an LLC for a photography business?",
      tocLabel: "Setup steps",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Check your name and file with your state",
                body: (<>Search your state&apos;s business registry (our <BlogLink slug="photography-business-name-ideas">photography business name ideas</BlogLink> guide shows how to check a name), then file the articles of organization (some states call it a certificate of formation) and pay the fee.</>),
              },
              {
                title: "Write an operating agreement",
                body: "Even a one-owner LLC benefits from a short agreement stating who owns and runs it. It helps show the LLC is separate from you.",
              },
              {
                title: "Get a free EIN from the IRS",
                body: (
                  <>
                    The IRS issues an Employer Identification Number online for free (
                    <Ext href={IRS_EIN}>get an EIN</Ext>). Use it on your W-9 instead of your Social Security number.
                    Beware of sites that charge for this.
                  </>
                ),
              },
              {
                title: "Open a business bank account",
                body: (
                  <>
                    Run every client payment and business expense through it, and point your payment processor&apos;s
                    payouts at this account, not your personal one. If you haven&apos;t picked a processor yet, see{" "}
                    <BlogLink slug="stripe-vs-square-vs-paypal-for-photographers">
                      Stripe vs Square for photographers
                    </BlogLink>
                    .
                  </>
                ),
              },
              {
                title: "Update your contracts, invoices and W-9",
                body: "Put the LLC's legal name on agreements, invoices and your W-9 so clients contract with the company, not with you personally.",
              },
              {
                title: "Buy or update your insurance",
                body: (
                  <>
                    Name the LLC on your policies. The <Ext href={SBA_INSURANCE}>SBA</Ext> points out that a business
                    structure&apos;s protection has limits and that businesses with employees must carry certain
                    coverage.
                  </>
                ),
              },
            ]}
          />
          <ProductCallout title="Put the LLC's name on every quote, invoice and W-9">
            <p>
              ShootPortal sends <BlogLink slug="photography-estimate-software">branded quotes</BlogLink> and invoices under your business name, takes card payments (and ACH, if
              your Stripe account has it turned on) into your own Stripe account, and generates your W-9 to send through an encrypted link.
            </p>
          </ProductCallout>
          <p>
            Starting from scratch? Our guides to{" "}
            <BlogLink slug="how-to-start-real-estate-photography-business">
              starting a real estate photography business
            </BlogLink>{" "}
            and <BlogLink slug="how-to-start-drone-photography-business">starting a drone photography business</BlogLink>{" "}
            walk through the rest of the setup, and the glossary explains{" "}
            <SiteLink href="/glossary#w-9">the W-9 clients will ask for</SiteLink>. The{" "}
            <SiteLink href="/photography-business-management-software">photography business management software</SiteLink>{" "}
            page shows how quotes, bookings and payments run in one place.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Does an LLC lower my taxes as a photographer?",
      answerText:
        "Not by default. The IRS treats a single-member LLC as a disregarded entity, so you report income on Schedule C and pay self-employment tax just like a sole proprietor. Savings only come with an election such as S corporation status, which adds payroll and filing costs.",
      answer: (
        <p>
          Not by default. The <Ext href={IRS_LLC}>IRS</Ext> treats a single-member LLC as a disregarded entity, so you
          report income on Schedule C and pay self-employment tax just like a sole proprietor. Savings only come with an
          election such as S corporation status, which adds payroll and filing costs.
        </p>
      ),
    },
    {
      question: "Do I need an LLC to get insurance or a business bank account?",
      answerText:
        "Generally no. Sole proprietors can buy business insurance and open business accounts, though banks set their own requirements. An LLC changes whose name is on the policy and account, not whether you can get one.",
      answer: (
        <p>
          Generally no. Sole proprietors can buy business insurance and open business accounts, though banks set their
          own requirements. An LLC changes whose name is on the policy and account, not whether you can get one.
        </p>
      ),
    },
    {
      question: "Is an EIN free?",
      answerText:
        "Yes. The IRS issues EINs for free through its online application, and an approved application gets the number immediately. Third-party sites that charge are adding their own fee.",
      answer: (
        <p>
          Yes. The IRS issues EINs for free through its <Ext href={IRS_EIN}>online application</Ext>, and an approved
          application gets the number immediately. Third-party sites that charge are adding their own fee.
        </p>
      ),
    },
    {
      question: "When should a photographer consider an S corp?",
      answerText:
        "When profit is steady enough that payroll tax savings could outweigh the cost of running payroll, paying yourself a reasonable salary as the IRS requires, and filing Form 1120-S. A CPA can run the numbers for your state and income.",
      answer: (
        <p>
          When profit is steady enough that payroll tax savings could outweigh the cost of running payroll, paying
          yourself a reasonable salary as the <Ext href={IRS_S_CORP_COMP}>IRS requires</Ext>, and filing Form 1120-S. A
          CPA can run the numbers for your state and income.
        </p>
      ),
    },
    {
      question: "Does an LLC protect me if my drone damages property?",
      answerText:
        "Not on its own. An LLC shields personal assets from business debts in most cases, but you can still be personally liable for your own negligence. Liability insurance is what pays for damage you cause.",
      answer: (
        <p>
          Not on its own. An LLC shields personal assets from business debts in most cases, but you can still be
          personally liable for your own negligence. Liability insurance is what pays for damage you cause; see{" "}
          <BlogLink slug="drone-insurance-for-business">drone business insurance</BlogLink>.
        </p>
      ),
    },
  ],
  related: ["photography-business-tax-deductions", "photography-business-insurance", "how-to-start-real-estate-photography-business"],
  cta: {
    title: "Run the new business from one place.",
    body: "Send quotes and invoices under your business name, take payments into your own Stripe account, and deliver photos and video from the same project. ShootPortal takes 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

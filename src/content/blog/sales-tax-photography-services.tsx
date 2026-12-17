import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, SiteLink, Steps } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

// Official state sources checked December 16, 2026. Only states verified on an official page are listed.
const AL_RULE = "https://www.revenue.alabama.gov/wp-content/uploads/2022/02/810-6-1-.119-final.pdf";
const CA_CDTFA = "https://www.cdtfa.ca.gov/industry/photography/industry-topics.htm";
const CO_GIL = "https://tax.colorado.gov/sites/default/files/documents/GIL-26-004.pdf";
const FL_RULE = "https://www.flrules.org/gateway/ruleNo.asp?id=12A-1.041";
const MN_GUIDE = "https://www.revenue.state.mn.us/guide/photography-services";
const MO_MATRIX = "https://dor.mo.gov/taxation/business/documents/Photographers.pdf";
const NY_OPINION = "https://www.tax.ny.gov/pubs_and_bulls/advisory_opinions/sales/20-66s.htm";
const TX_SERVICES = "https://comptroller.texas.gov/taxes/publications/96-259.php";
const WA_DIGITAL = "https://dor.wa.gov/education/industry-guides/photography-tax-guide/digital-photographs";
const OR_NO_SALES_TAX = "https://www.oregon.gov/dor/programs/businesses/pages/sales-tax.aspx";

export const article: BlogArticle = {
  slug: "sales-tax-photography-services",
  title: "Is photography taxable? Sales tax on photo and drone services by state",
  seoTitle: "Is Photography Taxable? Sales Tax on Photo and Drone Work",
  description:
    "It depends on the state: Missouri doesn't tax downloaded photos, while Alabama taxes digital photos. See what 10 state tax agencies say, with links.",
  excerpt:
    "Whether photography is taxable depends on your state and on how you deliver: some states tax only prints and drives, others tax digital files and even session fees. This guide shows what ten states' own tax agencies say, with links, and how to set up your invoices.",
  category: "pricing-payments",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-01",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "is photography taxable",
  secondaryKeywords: [
    "sales tax on photography services",
    "do photographers charge sales tax",
    "are digital photos taxable",
    "sales tax on drone services",
    "photography sales tax by state",
    "sitting fee sales tax",
    "real estate photography sales tax",
  ],
  readingMinutes: 7,
  cover: {
    variant: "invoice",
    tint: "teal",
    label: "Guide",
    alt: "Illustration of an invoice on a teal background",
  },
  quickAnswer: {
    heading: "Is photography taxable?",
    points: [
      <>
        <strong>It depends on the state and on delivery.</strong> Most states tax prints, USB drives and discs. States
        split on photos delivered only by download.
      </>,
      <>
        <strong>Download-only is not taxed</strong> in California, Minnesota, Missouri and New York under their
        published guidance, as long as no physical copy is part of the sale.
      </>,
      <>
        <strong>Digital photos are taxed</strong> in Alabama and Washington, and Colorado&apos;s 2026 guidance treats an
        online gallery as a taxable digital good.
      </>,
      <>
        <strong>One print can make the whole job taxable,</strong> session fee included, in states such as California
        and Minnesota.
      </>,
      <>
        <strong>Drone work follows the same rules:</strong> Missouri, for example, lists aerial photo and video on
        storage devices as taxable.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Is photography taxable?</strong> In most states, photos sold as prints, USB drives or discs are subject
        to sales tax, while photos <BlogLink slug="how-to-deliver-real-estate-photos">delivered only electronically</BlogLink> are taxed in some states and not in others. Whether your
        session fee is taxable usually follows the same line: if the sale includes something physical, many states tax
        the whole amount.
      </p>
      <p>
        That makes delivery method the first thing to check, before price or client type. Below is what ten state tax
        agencies say in their own rules, guides and letters, with a link to each. I&apos;ve left out every state I
        couldn&apos;t confirm on an official page, so if yours is missing, go to your state&apos;s department of revenue
        and search for &quot;photography&quot; or &quot;digital products&quot;.
      </p>
      <Callout tone="warning" title="Not tax advice">
        <p>
          Sales tax rules change, local taxes add to state rates, and letter rulings apply to specific facts. This guide
          summarizes official pages as of December 16, 2026. Confirm your situation with your state tax agency or a
          CPA before you change how you bill.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "by-state",
      title: "Is photography taxable in your state? Ten states checked",
      tocLabel: "State-by-state table",
      body: () => (
        <>
          <p>
            Each row summarizes the state&apos;s own guidance. &quot;Electronic only&quot; means the client receives
            files by download, email or online gallery and gets nothing physical.
          </p>
          <ComparisonTable
            caption="Sales tax on photography by state, from official state sources (checked December 16, 2026)"
            columns={["State", "Photos delivered electronically only", "Prints, drives or discs", "Session or sitting fees", "Source"]}
            rows={[
              [
                "Alabama",
                "Taxable: the rule treats a transfer of digital images for a price as a sale of tangible property",
                "Taxable",
                "Exempt if separately stated on the invoice",
                <Ext key="al" href={AL_RULE}>Rule 810-6-1-.119</Ext>,
              ],
              [
                "California",
                "Generally not taxable if no tangible copy is provided",
                "Taxable, and the whole sale becomes taxable",
                "Not taxable on electronic-only jobs; taxable when any physical copy is provided",
                <Ext key="ca" href={CA_CDTFA}>CDTFA tax guide for photography</Ext>,
              ],
              [
                "Colorado",
                "Treated as a taxable digital good, including access through an online gallery",
                "Taxable",
                "Not exempt when the photos are a bargained-for part of the deal",
                <Ext key="co" href={CO_GIL}>GIL 26-004 (June 29, 2026, non-binding)</Ext>,
              ],
              [
                "Florida",
                "Not addressed in the photography rule",
                "Taxable",
                "Taxable when part of a sale of photos; not taxed alone",
                <Ext key="fl" href={FL_RULE}>Rule 12A-1.041</Ext>,
              ],
              [
                "Minnesota",
                "Not taxable if the invoice shows electronic delivery",
                "Taxable; a bundle is taxable unless the tangible part is 10% or less",
                "Not taxable if no tangible photos are bought",
                <Ext key="mn" href={MN_GUIDE}>Photography industry guide</Ext>,
              ],
              [
                "Missouri",
                "Exempt (downloaded photos)",
                "Taxable, including aerial photo and video on storage devices",
                "Taxable when sold with tangible property",
                <Ext key="mo" href={MO_MATRIX}>Photographers tax matrix</Ext>,
              ],
              [
                "New York",
                "Not taxable when delivered solely electronically",
                "Taxable",
                "Related expenses are part of the taxable receipt on tangible sales",
                <Ext key="ny" href={NY_OPINION}>TSB-A-20(66)S</Ext>,
              ],
              [
                "Texas",
                "Ask the Comptroller; the services list doesn't address delivery method",
                "Taxable",
                "Photography and videography are listed as labor that results in a taxable item",
                <Ext key="tx" href={TX_SERVICES}>Publication 96-259</Ext>,
              ],
              [
                "Washington",
                "Taxable (retail sales tax); a business buyer can claim an exemption certificate for business-only use",
                "Taxable",
                "Taxable for portrait and event photographers",
                <Ext key="wa" href={WA_DIGITAL}>DOR photography tax guide</Ext>,
              ],
              [
                "Oregon",
                "No general sales tax",
                "No general sales tax",
                "No general sales tax",
                <Ext key="or" href={OR_NO_SALES_TAX}>Oregon DOR</Ext>,
              ],
            ]}
            note="Summaries of each agency's published guidance. Advisory opinions and information letters apply to specific facts. Local taxes are not covered."
          />
          <h3>What the table means in practice</h3>
          <p>
            In California, Minnesota, Missouri and New York, a photographer who only delivers files by download usually
            has nothing to tax. Add a print, a flash drive, or a canvas, and the picture changes: California&apos;s guide
            says tax is due on the entire charge, session included, once the customer gets a tangible form of the photos,
            even on a flash drive the customer supplied.
          </p>
          <p>
            Alabama goes the other way. Its rule says the form of delivery is &quot;of no consequence&quot;, so digital
            photos are taxable. It also exempts sitting and consultation fees, but only when they are separately stated on
            the invoice. That is a billing-format decision with real money attached.
          </p>
        </>
      ),
    },
    {
      id: "drone-and-real-estate",
      title: "Are drone and real estate photography services taxable?",
      tocLabel: "Drone and real estate work",
      body: () => (
        <>
          <p>
            None of the states above has a separate rule that exempts <BlogLink slug="drone-photography-pricing-guide">drone photography</BlogLink> because it is aerial. The same
            delivery tests apply. Missouri&apos;s matrix is explicit: aerial photography and videography delivered on
            computer disks or storage devices is taxable, and downloaded photos are exempt. Texas lists photography and
            videography together, so drone video sits with photos there.
          </p>
          <p>
            Real estate work adds one wrinkle: the agent or brokerage is a business customer. Some states let business
            buyers claim an exemption with a certificate. Washington, for example, lets a business that uses digital
            photos solely for business purposes give you an exemption certificate instead of paying sales tax, and
            Minnesota requires a completed Form ST3 before you skip tax on an otherwise taxable sale. Keep every
            certificate on file; without it, the tax is your liability.
          </p>
          <p>
            Licensing can also change the answer. Washington and New York both treat some licenses or temporary transfers
            for reproduction differently from outright sales. If your contracts license images rather than sell them, ask
            a CPA how your state treats that wording. Our{" "}
            <BlogLink slug="photography-contract-template">photography contract template</BlogLink> shows how licensing
            clauses are usually written.
          </p>
        </>
      ),
    },
    {
      id: "what-to-do",
      title: "How do you handle sales tax as a photographer?",
      tocLabel: "What to do",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Read your state's own guidance",
                body: "Search your department of revenue site for a photography guide, digital products rules or a services list. Many states publish one; the table above links ten.",
              },
              {
                title: "Decide how you deliver",
                body: "If your state taxes only tangible delivery, make download delivery your default and price prints or drives as a separate, taxable add-on.",
              },
              {
                title: "Format invoices the way the rule expects",
                body: "Minnesota wants the invoice to show electronic delivery. Alabama exempts sitting fees only when they are separately stated. Itemize services, prints and travel on their own lines.",
              },
              {
                title: "Register before you collect",
                body: "If any of your sales are taxable, get a sales tax permit first. Collecting tax without a permit, or not collecting when you should, both create problems at audit time.",
              },
              {
                title: "Collect exemption certificates",
                body: "When a business client claims an exemption, get the state's certificate before you invoice without tax, and file it with the job.",
              },
              {
                title: "Ask about your purchases too",
                body: "Some states tax equipment you use to make electronically delivered photos even when the sale itself is exempt. Missouri's matrix lists cameras and computers as taxable purchases.",
              },
            ]}
          />
          <p>
            Sales tax is separate from income tax. For what you can deduct, see our guide to{" "}
            <BlogLink slug="photography-business-tax-deductions">photography business tax deductions</BlogLink>, and for
            entity choice, <BlogLink slug="llc-for-photographers">whether photographers need an LLC</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "invoicing",
      title: "Can your invoicing software calculate sales tax?",
      tocLabel: "Software and sales tax",
      body: (ctx) => (
        <>
          <p>
            Many accounting apps can apply a tax rate to an invoice, but no software knows whether your state taxes a
            download-only real estate shoot. You set the rule; the software applies it. If your sales are taxable, an
            <BlogLink slug="photography-accounting-software">accounting app</BlogLink> that tracks collected tax separately, such as those in our{" "}
            <BlogLink slug="quickbooks-for-photographers">QuickBooks for photographers</BlogLink> guide, keeps your
            returns simple.
          </p>
          <ProductCallout
            title="Itemized invoices and download delivery, with sales tax kept in your accounting app"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              ShootPortal doesn&apos;t calculate sales tax and has no tax field on invoices. What it does: itemized
              invoices with line items and discounts, deposits on approval, and delivery by download from a branded
              <BlogLink slug="how-to-create-photography-client-portal">client portal</BlogLink>, so photos never have to leave on a drive. If your state taxes your work, add the tax you
              calculate as its own line item and record it in your accounting app, because ShootPortal&apos;s revenue
              dashboard counts it as part of the job total. There is no QuickBooks or Xero sync.
            </p>
          </ProductCallout>
          <p>
            See how <SiteLink href="/photography-invoicing-software">photography invoicing in ShootPortal</SiteLink>{" "}
            works, or start from our free{" "}
            <SiteLink href="/resources/photography-invoice-template">photography invoice template</SiteLink>, which has
            room for a tax line.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do photographers have to charge sales tax?",
      answerText:
        "In many states, yes, on at least some sales. Prints, drives and discs are taxable in most states that have a sales tax. Photos delivered only electronically are not taxed in states such as California, Minnesota, Missouri and New York, but are taxed in Alabama and Washington. Check your own state's tax agency.",
      answer: (
        <p>
          In many states, yes, on at least some sales. Prints, drives and discs are taxable in most states that have a
          sales tax. Photos delivered only electronically are not taxed in states such as California, Minnesota, Missouri
          and New York, but are taxed in Alabama and Washington. Check your own state&apos;s tax agency.
        </p>
      ),
    },
    {
      question: "Are digital photos taxable?",
      answerText:
        "It depends on the state. Alabama's rule treats digital images sold for a price as tangible property, Washington taxes digital photographs, and Colorado's 2026 information letter treats an online gallery as a taxable digital good. California, Minnesota, Missouri and New York don't tax photos delivered solely electronically under their published guidance.",
      answer: (
        <p>
          It depends on the state. Alabama&apos;s rule treats digital images sold for a price as tangible property,
          Washington taxes digital photographs, and Colorado&apos;s 2026 information letter treats an online gallery as a
          taxable digital good. California, Minnesota, Missouri and New York don&apos;t tax photos delivered solely
          electronically under their published guidance.
        </p>
      ),
    },
    {
      question: "Is a session or sitting fee taxable?",
      answerText:
        "Often only when the job includes taxable photos. Florida and Minnesota tax sitting fees as part of a sale of tangible photos but not on their own. California taxes the whole charge once any physical copy is provided. Alabama exempts sitting and consultation fees if they are separately stated on the invoice.",
      answer: (
        <p>
          Often only when the job includes taxable photos. Florida and Minnesota tax sitting fees as part of a sale of
          tangible photos but not on their own. California taxes the whole charge once any physical copy is provided.
          Alabama exempts sitting and consultation fees if they are separately stated on the invoice.
        </p>
      ),
    },
    {
      question: "Do drone pilots charge sales tax?",
      answerText:
        "Drone work generally follows the same rules as other photography in the state. Missouri, for example, lists aerial photography and videography on storage devices as taxable and downloaded photos as exempt. Check whether your state taxes the deliverable, the service or both.",
      answer: (
        <p>
          <BlogLink slug="real-estate-drone-photography-pricing">Drone work</BlogLink> generally follows the same rules as other photography in the state. Missouri, for example, lists
          aerial photography and videography on storage devices as taxable and downloaded photos as exempt. Check
          whether your state taxes the deliverable, the service or both.
        </p>
      ),
    },
    {
      question: "Does ShootPortal add sales tax to invoices?",
      answerText:
        "No. ShootPortal has no sales tax calculation or tax field. If your work is taxable, add the tax you calculate as its own line item and record collected tax in your accounting app.",
      answer: (
        <p>
          No. ShootPortal has no sales tax calculation or tax field. If your work is taxable, add the tax you calculate
          as its own line item and record collected tax in your accounting app.
        </p>
      ),
    },
  ],
  related: ["photography-business-tax-deductions", "llc-for-photographers", "quickbooks-for-photographers"],
  cta: {
    title: "Send itemized invoices and deliver every gallery by download",
    body: "Line-item invoices with deposits on approval, and photos delivered from a branded client portal instead of a drive.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

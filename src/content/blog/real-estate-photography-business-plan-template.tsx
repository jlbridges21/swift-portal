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
import { DocumentCard } from "@/components/blog/business-diagrams";

const SBA_PLAN = "https://www.sba.gov/business-guide/plan-your-business/write-your-business-plan";
const IRS_SE_TAX = "https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes";
const THUMBTACK = "https://www.thumbtack.com/p/real-estate-photography-prices";
const NAR_2024_HIGHLIGHTS =
  "https://www.nar.realtor/sites/default/files/2024-11/2024-profile-of-home-buyers-and-sellers-highlights-11-04-2024_2.pdf";
const BLS = "https://www.bls.gov/ooh/media-and-communication/photographers.htm";

export const article: BlogArticle = {
  slug: "real-estate-photography-business-plan-template",
  title: "Real estate photography business plan template (copy and fill in)",
  seoTitle: "Real Estate Photography Business Plan: Free Template",
  description:
    "The SBA's traditional business plan has eight core sections. Here they are rewritten for real estate photography, with fill-in blocks, a cost table and math.",
  excerpt:
    "A free, copy-and-fill real estate photography business plan: the SBA's sections rewritten for a listing photography business, fill-in blocks for services, target agents, pricing, marketing and operations, a startup cost table, and the revenue math that tells you how many shoots you need.",
  category: "real-estate-photography",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-24",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "real estate photography business plan",
  secondaryKeywords: [
    "real estate photography business plan template",
    "real estate photography business plan pdf",
    "business plan for real estate photography",
    "real estate media company business plan",
    "photography business plan template",
    "real estate photography startup costs",
    "real estate photography business plan example",
  ],
  readingMinutes: 9,
  cover: {
    variant: "roadmap",
    tint: "indigo",
    label: "Template",
    alt: "Illustration of a roadmap with milestones on an indigo background, representing a business plan",
  },
  quickAnswer: {
    heading: "What goes in a real estate photography business plan?",
    points: [
      <>
        <strong>Who you serve:</strong> the agents and brokerages in your area, and how many listings they bring each year.
      </>,
      <>
        <strong>What you sell and for how much:</strong> photo, video, drone and add-on packages, priced from your costs.
      </>,
      <>
        <strong>How you get clients:</strong> agent outreach, your website and Google profile, and referrals.
      </>,
      <>
        <strong>How the job runs:</strong> booking, shooting, editing, delivery and payment, with turnaround times.
      </>,
      <>
        <strong>The numbers:</strong> startup costs, monthly costs, and the shoots per week you need to hit your goal.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        A real estate photography business plan is a short document that answers five questions: which agents you&apos;ll
        serve, what you&apos;ll sell them, what you&apos;ll charge, how you&apos;ll win and run the work, and how many
        shoots you need to cover your costs and pay yourself. The template below follows the U.S. Small Business
        Administration&apos;s plan structure, rewritten for listing photography, with fill-in blocks you can copy into any
        document.
      </p>
      <p>
        There&apos;s no file to download: copy each block into a Google Doc or Word file, replace the brackets, and you have
        a plan. A solo photographer can finish it in an afternoon. If you also fly, the{" "}
        <SiteLink href="/resources/drone-photography-business-plan-template">drone photography business plan template</SiteLink>{" "}
        covers Part 107, insurance and aerial pricing in more depth.
      </p>
      <Callout tone="note" title="Numbers are yours to fill in">
        <p>
          The template uses placeholders, not made-up figures. Where we give a reference number (market prices, tax rates),
          it links to the source, checked December 16, 2026. Not tax or legal advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "what-to-include",
      title: "What should a real estate photography business plan include?",
      tocLabel: "What to include",
      body: () => (
        <>
          <p>
            The SBA&apos;s <Ext href={SBA_PLAN}>guide to writing a business plan</Ext> lists the sections of a traditional
            plan: executive summary, company description, market analysis, organization and management, service or product
            line, marketing and sales, funding request and financial projections. It also offers a shorter lean format. If
            you&apos;re not borrowing money, you can skip the funding request and keep each section to a few lines.
          </p>
          <ComparisonTable
            caption="SBA business plan sections, translated for a real estate photography business"
            columns={["SBA section", "What it means for real estate photography", "Length"]}
            rows={[
              ["Executive summary", "One paragraph: what you shoot, for whom, where, and your 12-month goal", "Write last, 5 lines"],
              ["Company description", "Business name, structure, service area, what makes you different", "Half a page"],
              ["Market analysis", "Agents and listings in your area, competitors and their prices", "Half a page"],
              ["Organization and management", "You, any second shooter or editor, outsourced editing", "A few lines"],
              ["Service line", "Packages, add-ons and prices", "A table"],
              ["Marketing and sales", "How agents find you and why they book again", "Half a page"],
              ["Funding request", "Only if borrowing: amount and use", "Optional"],
              ["Financial projections", "Startup costs, monthly costs, revenue target, break-even", "A table"],
            ]}
            note={
              <>
                Section list from the <Ext href={SBA_PLAN}>SBA</Ext>. The SBA says lenders and investors commonly ask for the
                traditional format, and for a loan you should have five-year financial projections.
              </>
            }
          />
          <p>
            Add one section the SBA list doesn&apos;t name: operations. For a listing photographer, how a job moves from
            booking to paid delivery is the business, so it gets its own block below.
          </p>
        </>
      ),
    },
    {
      id: "template",
      title: "Real estate photography business plan template: section by section",
      tocLabel: "The template",
      body: () => (
        <>
          <p>Copy each block, replace the brackets, and delete any line that doesn&apos;t apply.</p>
          <DocumentCard eyebrow="Section 1" title="Executive summary (write this last)">
            <p>
              [Business name] provides real estate photography[, video and drone photography] for listing agents and
              brokerages in [service area]. We deliver [MLS-ready photos within (number) hours] and make booking easy with
              [online booking and instant quotes]. In the first 12 months, our goal is [number] shoots per week at an average
              order of [$amount], for revenue of [$amount] and [profit or owner pay goal].
            </p>
          </DocumentCard>
          <DocumentCard eyebrow="Section 2" title="Company description">
            <ul>
              <li>Legal name and structure: [sole proprietor / LLC], formed in [state] on [date]</li>
              <li>Service area: [cities or counties], with travel fees beyond [miles or minutes]</li>
              <li>Licenses and insurance: [general liability, equipment, Part 107 certificate if flying drones]</li>
              <li>What makes us different: [one or two specific things agents notice]</li>
            </ul>
          </DocumentCard>
          <p>
            Be specific about the difference. On the Gulf Coast of Alabama, where I run Swift Aerial Media in a beach and
            condo market, the thing agents noticed first wasn&apos;t the camera. It was a free instant quote on my website,
            because most local photographers made agents email and wait for a price. Your difference might be turnaround,
            twilight work, condo experience or Saturday availability. Pick what an agent would actually say about you.
          </p>
          <DocumentCard eyebrow="Section 3" title="Market analysis">
            <ul>
              <li>Active listing agents in my area: [number, from your local board or MLS]</li>
              <li>Listings per year in my area: [number]</li>
              <li>Target clients: [solo agents, teams, brokerages, builders, vacation rental managers]</li>
              <li>Main competitors: [names], typical prices [$range], turnaround [hours]</li>
              <li>Gap I can fill: [faster turnaround, video, drone, better booking, a property type nobody serves well]</li>
            </ul>
          </DocumentCard>
          <p>
            For context on demand: NAR&apos;s <Ext href={NAR_2024_HIGHLIGHTS}>2024 Profile of Home Buyers and Sellers</Ext>{" "}
            found 43% of buyers started by looking at properties online, and the typical seller used an agent. The agents in
            your area are your market, so count them.
          </p>
          <DocumentCard eyebrow="Section 4" title="Services and pricing">
            <ul>
              <li>Core package: [number] edited photos, [turnaround], [$price]</li>
              <li>Larger homes: [square-footage tiers or photo counts], [$price]</li>
              <li>Add-ons: [drone, video, twilight, <BlogLink slug="how-to-make-floor-plans-real-estate">floor plan</BlogLink>, 3D tour, property website], [$price each]</li>
              <li>Travel fee: [$amount] beyond [distance or drive time]</li>
              <li>Payment terms: [paid at booking / before download / within (number) days]</li>
            </ul>
          </DocumentCard>
          <p>
            As a reference point, Thumbtack&apos;s <Ext href={THUMBTACK}>real estate photography cost guide</Ext> puts the
            typical national range at about $185 to $343 (updated October 2026). Your price should come from your costs and
            market, not a national average; the{" "}
            <SiteLink href="/tools/real-estate-photography-pricing-calculator">real estate photography pricing calculator</SiteLink>{" "}
            does that math, and the{" "}
            <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink> explains
            the packages most photographers use.
          </p>
          <DocumentCard eyebrow="Section 5" title="Marketing and sales">
            <ul>
              <li>First 10 clients: [agents I know, brokerage office meetings, <BlogLink slug="cold-email-templates-real-estate-agents">cold emails</BlogLink>, open houses]</li>
              <li>Website and booking: [URL], with prices or an instant quote</li>
              <li><BlogLink slug="google-business-profile-for-photographers">Google Business Profile</BlogLink> and reviews: goal of [number] reviews by [date]</li>
              <li>Repeat business: [turnaround promise, agent portal, referral reward]</li>
              <li>Monthly marketing budget: [$amount]</li>
            </ul>
          </DocumentCard>
          <DocumentCard eyebrow="Section 6" title="Operations">
            <ul>
              <li>Booking: [how agents book, minimum notice, <BlogLink slug="photography-deposit-and-cancellation-policy">cancellation policy</BlogLink>]</li>
              <li>Shoot: [time per home], [shoots per day maximum]</li>
              <li>Editing: [in-house or <BlogLink slug="outsourcing-real-estate-photo-editing">outsourced</BlogLink>], [hours per shoot or cost per photo]</li>
              <li>Delivery: [gallery or <BlogLink slug="best-real-estate-photography-delivery-software">delivery platform</BlogLink>], MLS-size and full-size files, [turnaround]</li>
              <li>Payment: [how agents pay], [when files unlock]</li>
              <li>Licensing: [who may use the photos and for what]</li>
            </ul>
          </DocumentCard>
          <p>
            The licensing line saves arguments later; the guide on{" "}
            <BlogLink slug="real-estate-photo-copyright">who owns real estate photos</BlogLink> explains what to put there.
          </p>
        </>
      ),
    },
    {
      id: "startup-costs",
      title: "What does it cost to start a real estate photography business?",
      tocLabel: "Startup costs",
      body: () => (
        <>
          <p>
            Prices change too fast to print, and most photographers already own some of this. List what you need, price it
            from the seller&apos;s site the week you write the plan, and total it.
          </p>
          <ComparisonTable
            caption="Startup and monthly cost worksheet for a real estate photography business"
            columns={["Item", "One-time or monthly", "Your cost"]}
            rows={[
              ["Camera body and wide-angle lens", "One-time", "[$ ]"],
              ["Tripod, flash or lights, spare batteries and cards", "One-time", "[$ ]"],
              ["Drone and Part 107 test (if offering aerials)", "One-time", "[$ ]"],
              ["Computer and editing software", "One-time / monthly", "[$ ]"],
              ["Business formation and licenses", "One-time", "[$ ]"],
              ["Insurance (liability, equipment, drone)", "Monthly or yearly", "[$ ]"],
              ["Booking, delivery and invoicing software", "Monthly", "[$ ]"],
              ["Website and domain", "Monthly or yearly", "[$ ]"],
              ["Vehicle costs and mileage", "Monthly", "[$ ]"],
              ["Outsourced editing", "Per shoot", "[$ ]"],
              ["Marketing", "Monthly", "[$ ]"],
            ]}
          />
          <p>
            The <BlogLink slug="real-estate-photography-equipment-list">real estate photography equipment list</BlogLink>{" "}
            has the gear checklist, and the guides to{" "}
            <BlogLink slug="llc-for-photographers">forming an LLC</BlogLink> and{" "}
            <BlogLink slug="photography-business-insurance">photography business insurance</BlogLink> cover the paperwork
            lines.
          </p>
        </>
      ),
    },
    {
      id: "financials",
      title: "How many shoots do you need? The financial projection",
      tocLabel: "Financial projection",
      body: () => (
        <>
          <p>
            Keep the projection to one formula you can check every month. Work backward from what you need to earn:
          </p>
          <Steps
            items={[
              {
                title: "Set your owner pay goal for the year",
                body: <>The amount you want to take home before income tax.</>,
              },
              {
                title: "Add self-employment tax",
                body: (
                  <>
                    Sole proprietors and most single-member LLC owners pay self-employment tax of 15.3% (12.4% Social
                    Security, 2.9% Medicare) on net earnings, per the <Ext href={IRS_SE_TAX}>IRS</Ext>. Set aside more for
                    income tax, and ask a tax professional what applies to you.
                  </>
                ),
              },
              {
                title: "Add your yearly costs",
                body: <>Monthly costs from the worksheet times 12, plus one-time costs you&apos;re paying off this year.</>,
              },
              {
                title: "Divide by your average order",
                body: (
                  <>
                    That&apos;s your shoots per year. Divide by your working weeks (say 48) for shoots per week. Use your
                    real average order, including add-ons, not your base package price.
                  </>
                ),
              },
              {
                title: "Sanity-check the result",
                body: (
                  <>
                    Compare shoots per week with your capacity: time on site, drive time and editing. If the number is
                    too high, raise prices, sell more add-ons or cut costs.
                  </>
                ),
              },
            ]}
          />
          <DocumentCard eyebrow="Section 7" title="Financial projections">
            <ul>
              <li>Owner pay goal: [$ ] + tax set-aside: [$ ] + yearly costs: [$ ] = revenue needed: [$ ]</li>
              <li>Average order: [$ ] → shoots needed per year: [number] → per week: [number]</li>
              <li>Break-even: [number] shoots per month to cover costs before owner pay</li>
              <li>Months 1 to 3: [shoots per week]; months 4 to 6: [ ]; months 7 to 12: [ ]</li>
              <li>Funding request (only if borrowing): [$amount] for [use], repaid from [source]</li>
            </ul>
          </DocumentCard>
          <p>
            Plan for a slow start. Most of your first year is winning the agents who will book you every listing, and listing
            volume can be seasonal. For a sense of the wider field, the{" "}
            <Ext href={BLS}>Bureau of Labor Statistics</Ext> reports that 67% of photographers are self-employed, so you&apos;re
            mostly competing with other small businesses, not large studios.
          </p>
          <ProductCallout title="Make the operations section true from day one" href="/how-it-works">
            <p>
              In ShootPortal, agents request a shoot from your website and see an instant estimate with travel priced from
              real drive time, you schedule around your other shoots, and photos go out in a branded gallery with MLS-size
              downloads and online payment. Your plan&apos;s &quot;how the job runs&quot; section becomes one system.
            </p>
          </ProductCallout>
          <p>
            The <SiteLink href="/real-estate-photography-software">real estate photography software</SiteLink> page walks
            through that workflow, and the guide on{" "}
            <BlogLink slug="how-to-start-real-estate-photography-business">how to start a real estate photography business</BlogLink>{" "}
            covers the first 90 days after the plan is written.
          </p>
        </>
      ),
    },
    {
      id: "use-the-plan",
      title: "How do you use the plan once it's written?",
      tocLabel: "Using the plan",
      body: () => (
        <>
          <p>A plan only helps if you check it. Three habits make it useful:</p>
          <ul>
            <li>
              <strong>Monthly:</strong> compare actual shoots and average order with the projection, and note why they
              differ.
            </li>
            <li>
              <strong>Quarterly:</strong> review prices and add-ons. If most agents take the base package only, the add-ons
              may be priced or presented wrong.
            </li>
            <li>
              <strong>Yearly:</strong> rewrite the market analysis. Competitors change, and so do the agents who book most.
            </li>
          </ul>
          <KeyTakeaways
            items={[
              <>Follow the SBA sections, but keep each one short and specific to listing photography.</>,
              <>Your market is the agents in your area. Count them and the listings they bring.</>,
              <>Price from your costs, then check against market ranges like Thumbtack&apos;s $185 to $343.</>,
              <>Work backward from owner pay, tax and costs to the shoots per week you need.</>,
              <>Revisit the numbers monthly; a plan nobody checks is just a document.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do I need a business plan to start real estate photography?",
      answerText:
        "Not legally, but it helps. A short plan forces you to price from your costs and count how many shoots you need. If you're applying for a loan, lenders commonly ask for a traditional plan with financial projections, according to the SBA.",
      answer: (
        <p>
          Not legally, but it helps. A short plan forces you to price from your costs and count how many shoots you need. If
          you&apos;re applying for a loan, lenders commonly ask for a traditional plan with financial projections, according
          to the <Ext href={SBA_PLAN}>SBA</Ext>.
        </p>
      ),
    },
    {
      question: "Is there a downloadable PDF of this template?",
      answerText:
        "No. The template is on this page so you can copy each block into Google Docs or Word and edit it. That keeps it current and saves you from reformatting a PDF.",
      answer: (
        <p>
          No. The template is on this page so you can copy each block into Google Docs or Word and edit it. That keeps it
          current and saves you from reformatting a PDF.
        </p>
      ),
    },
    {
      question: "How long should a real estate photography business plan be?",
      answerText:
        "For a solo photographer who isn't borrowing, two to four pages is plenty: one block per section plus the cost and projection tables. Plans for lenders are longer and usually include five-year projections.",
      answer: (
        <p>
          For a solo photographer who isn&apos;t borrowing, two to four pages is plenty: one block per section plus the cost
          and projection tables. Plans for lenders are longer and usually include five-year projections.
        </p>
      ),
    },
    {
      question: "What should I charge in my business plan?",
      answerText:
        "Price from your costs and the time each shoot takes, then compare with local competitors. Thumbtack puts the typical national range for real estate photography at about $185 to $343 per shoot (updated October 2026).",
      answer: (
        <p>
          Price from your costs and the time each shoot takes, then compare with local competitors. Thumbtack puts the
          typical national range for real estate photography at about $185 to $343 per shoot (
          <Ext href={THUMBTACK}>updated October 2026</Ext>).
        </p>
      ),
    },
    {
      question: "Should my plan include drone and video services?",
      answerText:
        "Include them if you can deliver them now or within the plan year, as add-ons with their own prices and costs. Drone work for clients requires an FAA Part 107 certificate, so put the certificate and insurance in the company description.",
      answer: (
        <p>
          Include them if you can deliver them now or within the plan year, as add-ons with their own prices and costs. Drone
          work for clients requires an FAA Part 107 certificate, so put the certificate and insurance in the company
          description. The <BlogLink slug="how-to-get-part-107-license">Part 107 license guide</BlogLink> covers the steps.
        </p>
      ),
    },
  ],
  related: ["how-to-start-real-estate-photography-business", "real-estate-photography-pricing-guide", "real-estate-photography-equipment-list"],
  cta: {
    title: "Put the plan's operations section into one system.",
    body: "Agents request shoots from your website with an instant estimate, travel is priced from real drive time, and photos go out in a branded gallery with MLS-size downloads and online payment.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

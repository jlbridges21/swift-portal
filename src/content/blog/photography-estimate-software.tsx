import { FreeResourceCallout } from "@/components/blog/free-resource-callout";
import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  InlineCta,
  No,
  SiteLink,
  Steps,
  Yes,
} from "@/components/blog/article-parts";
import { SampleEstimate } from "@/components/blog/business-diagrams";
import { TrialCard } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

const HB_PROPOSALS = "https://www.honeybook.com/product/proposal-software";
const HB_PRICING = "https://www.honeybook.com/pricing";
const DUB_PRICING = "https://www.dubsado.com/pricing";
const SN_PRICING = "https://www.studioninja.co/pricing/";
const SN_QUOTES = "https://help.studioninja.co/en/articles/707361-how-to-create-and-send-your-first-quote-pick-choose-and-fixed-quote";
const SN_QUOTE_INVOICE = "https://help.studioninja.co/en/articles/431400-turning-a-quote-into-an-invoice-automatically";
const QBO_ESTIMATES = "https://quickbooks.intuit.com/learn-support/en-us/help-article/job-estimates/create-send-estimates-quickbooks-online/L0kOXRjoP_US_en_US";
const QBO_CONVERT = "https://quickbooks.intuit.com/learn-support/en-us/help-article/invoicing/convert-estimate-invoice-quickbooks-online/L2dAsWOiq_US_en_US";
const QBO_PRICING = "https://quickbooks.intuit.com/pricing/";
const SQ_PRICING = "https://squareup.com/us/en/invoices/pricing";
const WAVE_PRICING = "https://www.waveapps.com/pricing";

export const article: BlogArticle = {
  slug: "photography-estimate-software",
  title: "Photography Estimate Software: What It Should Do, and 6 Options Compared",
  seoTitle: "Photography Estimate Software: 6 Options Compared",
  description:
    "Good photography estimate software adds travel by distance, sets an expiry and takes a deposit on approval. Compare 6 tools, with prices checked Dec 2026.",
  excerpt:
    "Photography estimate software turns your price list into a quote the client can approve online, then collects the deposit and becomes the invoice. We list what it should do for photographers who travel to shoots, and compare ShootPortal, HoneyBook, Dubsado, Studio Ninja, QuickBooks and Square from their official pages.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  updatedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "photography estimate software",
  secondaryKeywords: [
    "photography quote software",
    "photography estimate template",
    "estimate software for photographers",
    "photography proposal software",
    "quote and invoice software for photographers",
    "travel fee estimate",
    "photography estimate app",
  ],
  readingMinutes: 12,
  cover: {
    variant: "pricetag",
    tint: "indigo",
    label: "6 Tools Compared",
    alt: "Illustration of a price tag attached to a quote document on an indigo background",
  },
  disclosure: true,
  quickAnswer: {
    heading: "Quick answer",
    points: [
      <>
        <strong>What photography estimate software should do:</strong> build quotes from your services, add travel by
        driving distance, set an expiry, keep versions, let the client approve online, take a deposit and turn into
        the invoice.
      </>,
      <>
        <strong>Best for real estate, drone and video work:</strong> ShootPortal (our product). Clients get an instant
        estimate with travel when they request a shoot, and the approved proposal sends its own payment link.
      </>,
      <>
        <strong>Best for session work with contracts:</strong> HoneyBook or Dubsado, where the proposal can include a
        contract template and payment schedule.
      </>,
      <>
        <strong>If you only need estimates and invoices:</strong> QuickBooks Online, Square Invoices or Wave, which
        also handle the books or the card reader.
      </>,
    ],
  },
  intro: (ctx) => (
    <>
      <p>
        <strong>Photography estimate software</strong> builds a price quote from your services, sends it to the client
        to approve online, and turns the approved quote into a deposit and an invoice without retyping. For
        photographers who drive to every shoot, the best tools also add a travel fee from the actual driving distance
        and let clients see a price before they ever email you.
      </p>
      <p>
        That last part is personal. I shoot real estate and drone work on the Gulf Coast of Alabama, and the thing that
        set my business apart early was a free instant quote on my website: agents could see a price without waiting
        for a reply. It&apos;s a big reason ShootPortal exists.
      </p>
      <p>
        Below: what an estimate tool should handle, then six options compared from their official pages (checked
        December 16, 2026), including two general business tools.
        {ctx.trialDays > 0 ? <> ShootPortal is our product and has a {ctx.trialDays}-day free trial.</> : null}
      </p>
    </>
  ),
  sections: [
    {
      id: "what-estimate-software-should-do",
      title: "What should photography estimate software do?",
      tocLabel: "What it should do",
      body: () => (
        <>
          <p>
            A Word template can list prices. Estimate software earns its keep when it does the math, keeps a record of
            what was approved, and moves the client to payment. These are the features that matter, roughly in order of
            how much time they save.
          </p>
          <ComparisonTable
            caption="Photography estimate software checklist"
            columns={["Feature", "Why it matters"]}
            rows={[
              ["Line items from a service catalog", "Pick services instead of typing prices; totals can't be mis-added."],
              ["Packages and add-ons", "Offer a base package plus extras like twilight, video or a floor plan."],
              ["Travel fee by driving distance", "Nearby clients don't subsidize far ones; one package price works across your area."],
              ["Discounts", "Per line or on the whole estimate, shown clearly so the client sees the saving."],
              ["Expiry date", "Your prices and calendar change; an old quote shouldn't bind you forever."],
              ["Versions", "When scope changes, the old version is kept, so there's no argument about which price was approved."],
              ["Online approval", "The client approves from a link on their phone instead of replying \"looks good\" to an email."],
              ["Deposit on approval", "A percent or fixed deposit secures the date and covers travel if they cancel."],
              ["Convert to invoice", "The approved line items become the bill; no retyping."],
              ["PDF copy", "Some clients, especially commercial ones, need a document for purchasing."],
            ]}
          />
          <h3>Estimate, quote, proposal or invoice?</h3>
          <p>
            People use these words loosely. An <strong>estimate</strong> or <strong>quote</strong> is the price for a
            defined job. A <strong>proposal</strong> usually <SiteLink href="/resources/photography-proposal-template">adds scope, terms and sometimes a contract</SiteLink>, and asks for
            approval. An <strong>invoice</strong> is the bill after approval or delivery. Good software lets one become
            the next without copying numbers.
          </p>
          <FreeResourceCallout
            tool="quote-builder"
            note="Not ready for software? Build a branded quote with your services, add-ons, a deposit and a valid-for date in the browser, then download it as a PDF."
          />
        </>
      ),
    },
    {
      id: "comparison",
      title: "Photography estimate software compared",
      tocLabel: "Comparison table",
      body: (ctx) => (
        <>
          <p>
            Six tools photographers commonly use for quotes, checked on each vendor&apos;s official site on December 16,
            2026. &quot;Not stated&quot; means we couldn&apos;t confirm it on their pages.
          </p>
          <ComparisonTable
            caption="Estimate and quote features by tool (official pages, December 16, 2026)"
            columns={["Tool", "Price", "Client approves online", "Client picks options", "Travel by distance", "Deposit on approval", "Becomes the invoice"]}
            rows={[
              [
                "ShootPortal",
                ctx.studioMonthly ? `${ctx.studioMonthly}/mo, every feature` : "One flat plan",
                <Yes key="a1">Approve or request changes</Yes>,
                <Yes key="a2">Services on the request form</Yes>,
                <Yes key="a3">Per mile or distance tiers</Yes>,
                <Yes key="a4">Percent or fixed</Yes>,
                <Yes key="a5">Invoice starts from proposal items</Yes>,
              ],
              [
                "HoneyBook",
                "Three plans; see pricing page",
                <Yes key="b1" />,
                <Yes key="b2">Packages and add-ons</Yes>,
                "Not stated",
                "Not stated on proposal page",
                <Yes key="b5">Contract, invoice, payment in one flow</Yes>,
              ],
              [
                "Dubsado",
                "$35/mo or $335/yr; Premier $55/mo or $525/yr",
                <Yes key="c1">Public proposals on Premier</Yes>,
                "Not stated",
                "Not stated",
                <Yes key="c4">Payment schedules</Yes>,
                <Yes key="c5" />,
              ],
              [
                "Studio Ninja",
                "$16 to $40/mo",
                <Yes key="d1">In the client portal</Yes>,
                <Yes key="d2">Pick &amp; Choose quotes</Yes>,
                "Not stated",
                "Not stated",
                <Yes key="d5">Automatic on accept</Yes>,
              ],
              [
                "QuickBooks Online",
                "Paid plans from $38/mo (promos vary)",
                <Yes key="e1">Review and approve link</Yes>,
                <No key="e2" />,
                <No key="e3" />,
                <Yes key="e4">With QuickBooks Payments</Yes>,
                <Yes key="e5">Convert to invoice</Yes>,
              ],
              [
                "Square Invoices",
                "Free; Plus $49/mo per location",
                <Yes key="f1" />,
                "Not stated",
                <No key="f3" />,
                <Yes key="f4">Deposit then balance</Yes>,
                "Not stated",
              ],
            ]}
            note="Prices are the regular monthly or annual list prices shown on each official page; promotions change often. Travel by distance means the tool calculates a travel fee from the client's address. Links to each source are in the reviews below."
          />
        </>
      ),
    },
    {
      id: "tools-reviewed",
      title: "The 6 estimate tools, reviewed",
      tocLabel: "The 6 tools",
      body: (ctx) => (
        <>
          <h3>1. ShootPortal: estimates for photographers who drive to the shoot</h3>
          <p>
            ShootPortal is our product and our pick for real estate, drone and video businesses. Clients fill in a
            request with address lookup and your service catalog, and see a preliminary estimate right away, including
            a travel fee by driving distance (per mile after free miles, or by distance tiers, with a maximum above
            which you quote by hand). You then send the official estimate or proposal, with versions, a valid-until date, a
            PDF, and discounts per line item or on the whole estimate. The client approves or requests changes online,
            without creating an account.
          </p>
          <p>
            On approval, the payment link goes out on its own, with a deposit as a percent or a fixed amount, or an
            option to pay in full. When it&apos;s time to bill, the invoice editor starts from the proposal&apos;s own
            line items or the remaining balance, so you can add a service and send it without retyping. Clients pay by
            card, wallet or <BlogLink slug="stripe-vs-square-vs-paypal-for-photographers">optional ACH through your own Stripe account</BlogLink>, and ShootPortal takes 0%.
          </p>
          <p>
            The same client record keeps every past project, so when an agent relists a house you shot before, you can
            see what you charged at that address and quote consistently.
          </p>
          <p>
            <strong>Limits:</strong> no tax line on estimates or invoices, no contract templates (you can e-sign your
            own PDF contract), and no accounting. {ctx.studioMonthly ? <>One plan at {ctx.studioMonthly}/month.</> : null}
          </p>
          <Figure caption="Real ShootPortal screen: the Estimates and Proposals tab with a listing package proposal awaiting the client's approval (demo business).">
            <AppScreen view="proposals" />
          </Figure>

          <h3>2. HoneyBook: proposals with contracts and payment in one file</h3>
          <p>
            HoneyBook&apos;s <Ext href={HB_PROPOSALS}>proposal software page</Ext> describes <BlogLink slug="photography-packages">service packages and</BlogLink>
            add-ons the client selects, with the contract and invoice updating to match, and lets you combine the
            proposal, contract and payment into one flow from a single link. Templates are reusable. Its pages
            don&apos;t mention travel fees by distance. HoneyBook has Starter, Essentials and Premium plans and a 30-day
            free trial; the prices on its <Ext href={HB_PRICING}>pricing page</Ext> were shown inconsistently when we
            checked, so confirm there. Best for wedding, portrait and event photographers who need a signed contract
            before the deposit.
          </p>

          <h3>3. Dubsado: proposals, contracts and payment schedules</h3>
          <p>
            Dubsado&apos;s <Ext href={DUB_PRICING}>pricing page</Ext> lists invoicing and payment schedules on both
            plans, with public proposals, workflows, scheduling and a <BlogLink slug="quickbooks-for-photographers">QuickBooks Online connection</BlogLink> on Premier. Starter is
            $35/month or $335/year and Premier $55/month or $525/year, with a 21-day trial of Premier and no card.
            It&apos;s highly customizable, which also means more setup.
          </p>

          <h3>4. Studio Ninja: Pick &amp; Choose quotes</h3>
          <p>
            Studio Ninja offers two quote types: Pick &amp; Choose, where clients select packages and products, and
            Fixed, with a set list (<Ext href={SN_QUOTES}>Studio Ninja help</Ext>). Clients accept in the client portal,
            and the quote can <Ext href={SN_QUOTE_INVOICE}>turn into an invoice automatically</Ext> on acceptance. Plans
            run from $16/month (Starter, 5 active jobs) to $40/month on its{" "}
            <Ext href={SN_PRICING}>pricing page</Ext>, with workflow automation from Pro.
          </p>

          <h3>5. QuickBooks Online: estimates in your accounting software</h3>
          <p>
            QuickBooks emails each estimate with a link to{" "}
            <Ext href={QBO_ESTIMATES}>review and approve it online</Ext>, tracks whether the customer viewed, accepted
            or declined, and lets you <Ext href={QBO_CONVERT}>convert an accepted estimate into an invoice</Ext>. With
            QuickBooks Payments you can request a deposit, and progress invoicing bills part of an estimate. Paid plans
            start at Simple Start, $38/month at list price, on its <Ext href={QBO_PRICING}>pricing page</Ext>. The
            upside: the estimate, invoice and books live in one place. The downside: it knows nothing about shoots,
            galleries or drive time.
          </p>

          <h3>6. Square Invoices: free estimates with card payments</h3>
          <p>
            Square&apos;s free plan includes &quot;estimates and contracts&quot;, and you can request a deposit up front
            with a separate due date for the balance, per the{" "}
            <Ext href={SQ_PRICING}>Square Invoices pricing page</Ext>. Online card payments cost 3.3% + 30¢ on Free and
            2.9% + 30¢ on Plus ($49/month per location). It&apos;s a good fit if you already use a Square reader.
          </p>
          <Callout tone="note" title="Also worth knowing: Wave">
            <p>
              Wave&apos;s free Starter plan includes unlimited estimates, invoices and bookkeeping records, with card
              payments at 2.9% + $0.60 (<Ext href={WAVE_PRICING}>Wave pricing</Ext>). Like QuickBooks, it&apos;s
              accounting software first.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "how-to-build-an-estimate",
      title: "How do you build a photography estimate clients approve?",
      tocLabel: "Build an estimate",
      body: (ctx) => (
        <>
          <p>
            Whatever tool you use, a clear estimate gets approved faster. These steps work for listing, drone and
            commercial jobs.
          </p>
          <Steps
            items={[
              { title: "Start from packages, not hours", body: "Name what the client gets (25 edited photos, a 60-second video) so they compare outcomes, not your time." },
              { title: "Put travel on its own line", body: "Charge by the miles you drive beyond a free zone, with a maximum or a quote-by-hand rule for far sites." },
              { title: "List add-ons separately", body: "Twilight, aerials, floor plans and rush delivery are easier to say yes to as extras." },
              { title: "Set an expiry and the deposit", body: "State how long the price holds and what's due on approval." },
              { title: "Write the scope that protects you", body: "Revision rounds, weather rescheduling, usage rights and what happens if airspace authorization is denied." },
              { title: "Send it as a link they can approve on a phone", body: "Agents approve between showings; a PDF attachment slows them down." },
            ]}
          />
          <p>
            Selling add-ons is its own skill; see <BlogLink slug="photography-sales-software">photography sales software</BlogLink>.
          </p>
          <Figure caption="A sample real estate estimate with package, add-ons, a travel fee by driving distance and a deposit due on approval. Illustrative numbers, not market rates.">
            <SampleEstimate
              title="Listing package: 14 Dune Crest Drive"
              client="Harbor Realty"
              depositPercent={25}
              lines={[
                { label: "Photo package: 30 edited photos", detail: "Interior, exterior, MLS and full-size", amount: 225 },
                { label: "Aerial add-on: 10 drone photos", detail: "Multiple heights, lot lines on request", amount: 125 },
                { label: "Twilight exterior: 5 photos", detail: "Scheduled around sunset", amount: 150 },
                { label: "Travel fee (34 miles)", detail: "25 to 50 mile tier, driving distance", amount: 30 },
              ]}
            />
          </Figure>
          <p>
            For a ready-made layout, use our{" "}
            <SiteLink href="/resources/drone-photography-quote-template">drone photography quote template</SiteLink>, or
            the <SiteLink href="/tools/photography-quote-builder">free photography quote builder</SiteLink> to make one
            in the browser. Setting the numbers themselves is a separate job; our{" "}
            <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink>{" "}
            covers that.
          </p>
          <InlineCta
            trialDays={ctx.trialDays}
            title="Quote your next shoot with travel included"
            body="Clients see an instant estimate with your travel fee by driving distance when they request a shoot, and the approved proposal sends its own deposit link."
          />
        </>
      ),
    },
    {
      id: "estimate-mistakes",
      title: "What estimate mistakes cost photographers money?",
      tocLabel: "Common mistakes",
      body: () => (
        <>
          <p>
            Most lost margin on a quote isn&apos;t a low rate. It&apos;s something left off the page, or a step that
            happens by hand and gets skipped on a busy week. These are the ones good software prevents.
          </p>
          <ul>
            <li>
              <strong>Travel buried in the package.</strong> If one price covers every address, the far jobs quietly
              eat your profit. A distance-based travel line fixes it without raising your base price.
            </li>
            <li>
              <strong>No expiry.</strong> A client approves a quote from last spring after your rates went up, and you
              either honor it or have an awkward conversation.
            </li>
            <li>
              <strong>Editing the old quote in place.</strong> When the scope changes, overwrite the estimate and you
              lose the record of what was agreed. Versions keep both.
            </li>
            <li>
              <strong>Approval by email reply.</strong> &quot;Sounds good&quot; in a thread is hard to find later and
              doesn&apos;t trigger anything. An approve button records the moment and can send the deposit request.
            </li>
            <li>
              <strong>Retyping into an invoice.</strong> Every manual copy is a chance to drop an add-on. The invoice
              should start from the approved line items.
            </li>
            <li>
              <strong>No written scope.</strong> Revision rounds, rescheduling for weather and usage rights belong on
              the estimate or the contract, before the shoot.
            </li>
          </ul>
          <Callout tone="note" title="Sales tax on photography">
            <p>
              <BlogLink slug="sales-tax-photography-services">Whether photography services or digital delivery are taxable</BlogLink> depends on your state, and sometimes on
              what you deliver. ShootPortal has no tax line on estimates or invoices; if you must charge sales tax, a
              tool that calculates it, or your accountant, should handle it. This isn&apos;t tax advice.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "after-approval",
      title: "What should happen after the client approves?",
      tocLabel: "After approval",
      body: () => (
        <>
          <p>
            The estimate is only half the job. The approved price should flow into payment without you copying it
            anywhere. Look for software where approval triggers the deposit request, the balance is billed from the
            same line items, and the client can see what they still owe.
          </p>
          <p>
            In ShootPortal, approval sends the payment link automatically, the project tracks every payment against the
            proposal, and downloads can stay locked until the project is delivered, which paying the full balance does
            automatically. Our{" "}
            <SiteLink href="/photography-invoicing-software">photography invoicing software</SiteLink> page shows that
            flow, and our roundup of the best{" "}
            <BlogLink slug="best-photography-invoicing-software">invoicing app for photographers</BlogLink> compares
            the payment side across tools.
          </p>
          <p>
            If you need the estimate to land in your books too, QuickBooks or Wave do that natively, and ShootPortal
            leaves accounting to them. Our guide to{" "}
            <BlogLink slug="photography-accounting-software">photography accounting software</BlogLink> explains how to
            split the jobs.
          </p>
        </>
      ),
    },
    {
      id: "how-to-choose",
      title: "Which estimate software should you choose?",
      tocLabel: "How to choose",
      body: (ctx) => (
        <>
          <ul>
            <li>
              <strong>You drive to shoots and get repeat clients</strong> (real estate, drone, commercial video): pick a
              tool that calculates travel and lets clients self-quote. ShootPortal is built for this.
            </li>
            <li>
              <strong>Every job needs a signed contract first</strong> (weddings, events): HoneyBook or Dubsado, where
              the proposal and contract template are one document.
            </li>
            <li>
              <strong>You want clients to pick packages but keep things simple:</strong> Studio Ninja&apos;s Pick &amp;
              Choose quotes.
            </li>
            <li>
              <strong>You mainly need clean books:</strong> QuickBooks Online or Wave estimates, then invoice from the
              same place.
            </li>
            <li>
              <strong>You already take cards with Square:</strong> Square Invoices&apos; free estimates.
            </li>
          </ul>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Send an estimate an agent can approve from their phone"
            body={
              <>
                Add your services and travel rules, then request a shoot from your own website and watch the instant
                estimate, proposal and deposit link come together.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best estimate software for photographers?",
      answerText:
        "For real estate, drone and video photographers who travel to shoots, ShootPortal is our pick: clients get an instant estimate with a travel fee by driving distance, and the approved proposal sends its own deposit link. For wedding and portrait work that needs a contract in the proposal, HoneyBook or Dubsado fit better. For estimates tied to your books, QuickBooks Online or Wave.",
      answer: (
        <p>
          For real estate, drone and video photographers who travel to shoots, ShootPortal is our pick: clients get an
          instant estimate with a travel fee by driving distance, and the approved proposal sends its own deposit link.
          For wedding and portrait work that needs a contract in the proposal, HoneyBook or Dubsado fit better. For
          estimates tied to your books, QuickBooks Online or Wave.
        </p>
      ),
    },
    {
      question: "Is there free estimate software for photographers?",
      answerText:
        "Yes. Square's free Invoices plan includes estimates, and Wave's free Starter plan includes unlimited estimates and invoices; both charge card processing fees when clients pay online. Our free photography quote builder makes a branded quote PDF in the browser without an account.",
      answer: (
        <p>
          Yes. Square&apos;s free Invoices plan includes estimates, and Wave&apos;s free Starter plan includes unlimited
          estimates and invoices; both charge card processing fees when clients pay online. Our{" "}
          <SiteLink href="/tools/photography-quote-builder">free photography quote builder</SiteLink> makes a branded
          quote PDF in the browser without an account.
        </p>
      ),
    },
    {
      question: "How do I add a travel fee to a photography estimate?",
      answerText:
        "Put travel on its own line and charge by the miles you drive beyond a free zone, either per mile or by distance tiers, with a maximum above which you quote by hand. ShootPortal calculates this from the driving distance to the client's address; in most other tools you add it as a manual line item.",
      answer: (
        <p>
          Put travel on its own line and charge by the miles you drive beyond a free zone, either per mile or by
          distance tiers, with a maximum above which you quote by hand. ShootPortal calculates this from the driving
          distance to the client&apos;s address; in most other tools you add it as a manual line item.
        </p>
      ),
    },
    {
      question: "Should a photography estimate have an expiry date?",
      answerText:
        "Yes. A stated expiry date tells the client how long the price holds, so an old quote doesn't bind you after your rates or availability change. Pick a window that matches how often your prices and calendar change. ShootPortal shows a valid-until date on proposals, but it doesn't block approval after that date, so send a new version if your prices have changed. The free quote builder adds a valid-for date.",
      answer: (
        <p>
          Yes. A stated expiry date tells the client how long the price holds, so an old quote doesn&apos;t bind you
          after your rates or availability change. Pick a window that matches how often your prices and calendar
          change. ShootPortal shows a valid-until date on proposals, but it doesn&apos;t block approval after that date,
          so send a new version if your prices have changed. The free quote builder adds a valid-for date.
        </p>
      ),
    },
    {
      question: "Can an approved estimate become an invoice automatically?",
      answerText:
        "In many tools, yes. Studio Ninja can generate the invoice when a quote is accepted, QuickBooks converts an accepted estimate into an invoice, and in ShootPortal approval sends the payment link on its own and the invoice editor starts from the proposal's line items.",
      answer: (
        <p>
          In many tools, yes. Studio Ninja can generate the invoice when a quote is accepted, QuickBooks converts an
          accepted estimate into an invoice, and in ShootPortal approval sends the payment link on its own and the
          invoice editor starts from the proposal&apos;s line items.
        </p>
      ),
    },
  ],
  related: ["best-photography-invoicing-software", "real-estate-photography-pricing-guide", "photography-accounting-software"],
  cta: {
    title: "Instant estimates with travel, then the deposit on approval",
    body: "Clients request a shoot and see a price with your travel fee by driving distance. Send the proposal, and approval sends the deposit link. One plan, 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

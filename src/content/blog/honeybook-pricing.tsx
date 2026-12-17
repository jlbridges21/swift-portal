import type { BlogArticle, BlogRenderContext } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  InlineCta,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { AppScreen } from "@/components/blog/app-screen";

const HB_PRICING = "https://www.honeybook.com/pricing";
const HB_PHOTOGRAPHERS = "https://www.honeybook.com/photographers";
const HB_GALLERIES_POST = "https://www.honeybook.com/blog/the-new-honeybook-for-photographers-is-here";
const HB_GALLERIES_HELP = "https://help.honeybook.com/en/articles/15714707-create-and-share-photo-galleries-in-honeybook";
const STRIPE_PRICING = "https://stripe.com/pricing";

/** Parses "$59" to 59 so the cost tables track live pricing. Null when unavailable. */
function monthlyPrice(ctx: BlogRenderContext): number | null {
  if (!ctx.studioMonthly) return null;
  const n = Number(ctx.studioMonthly.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : null;
}

const usd = (n: number) => `$${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

export const article: BlogArticle = {
  slug: "honeybook-pricing",
  title: "HoneyBook pricing for photographers: what each plan includes",
  seoTitle: "HoneyBook pricing for photographers (2027): every plan",
  description:
    "HoneyBook pricing runs $29, $49 or $109 a month billed yearly, plus card fees from 2.7% + 10¢. See what each plan includes for photographers and real cost.",
  excerpt:
    "What HoneyBook costs a photographer: the Starter, Essentials and Premium plans billed yearly or monthly, what each one adds (scheduler, automations, team members, galleries), the payment fees on top, the trial and promotions, and when a real estate or drone business is better served elsewhere.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-25",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "honeybook pricing",
  secondaryKeywords: [
    "honeybook cost",
    "honeybook plans",
    "honeybook starter vs essentials",
    "honeybook premium price",
    "honeybook payment processing fees",
    "honeybook monthly vs annual",
    "honeybook free trial",
    "honeybook pricing for photographers",
  ],
  readingMinutes: 11,
  cover: {
    variant: "pricetag",
    tint: "indigo",
    label: "Pricing Breakdown",
    alt: "Illustration of a price tag over a pricing panel on an indigo background",
  },
  disclosure: true,
  quickAnswer: {
    heading: "HoneyBook pricing in short",
    points: [
      <>
        <strong>Starter $29, Essentials $49, Premium $109 a month</strong> billed yearly. Billed monthly, the list
        prices are $36, $59 and $129.
      </>,
      <>
        <strong>Essentials is the photographer plan for most:</strong> it adds the scheduler, automations, QuickBooks
        Online, up to 2 team members and unlimited gallery storage.
      </>,
      <>
        <strong>Payment fees are extra:</strong> card fees start at 2.7% + 10¢ and ACH bank transfers are 1.5%.
      </>,
      <>
        <strong>30-day free trial, no card,</strong> and a 60-day money-back guarantee. Promotions for photographers
        were running when we checked.
      </>,
      <>
        <strong>Best fit:</strong> session and event photographers who need contracts and questionnaires. Real estate
        and drone businesses may need listing-specific tools it doesn&apos;t offer.
      </>,
    ],
  },
  intro: (ctx) => (
    <>
      <p>
        <strong>HoneyBook pricing</strong> has three plans: Starter at $29 a month, Essentials at $49 and Premium at
        $109, each billed yearly, or $36, $59 and $129 billed monthly. On top of the plan, HoneyBook charges its own
        payment processing fees, starting at 2.7% + 10¢ per card payment and 1.5% for ACH bank transfers.
      </p>
      <p>
        This guide covers what each plan includes for a photographer, the fees on top, the trial and promotions, and
        what a year costs at each level. Every HoneyBook figure comes from its{" "}
        <Ext href={HB_PRICING}>official pricing page</Ext> and photographer pages, checked on December 16, 2026.
      </p>
      <p>
        I&apos;m Jackson, a real estate and drone photographer on the Gulf Coast of Alabama, and I built ShootPortal
        {ctx.studioMonthly ? <>, a flat {ctx.studioMonthly} a month platform for real estate and drone work</> : null}.
        HoneyBook is a strong product for many photographers, so we&apos;ll say clearly where it&apos;s the better
        choice.
      </p>
    </>
  ),
  sections: [
    {
      id: "plans",
      title: "How much does each HoneyBook plan cost?",
      tocLabel: "Plans and prices",
      body: () => (
        <>
          <ComparisonTable
            caption="HoneyBook US plans (checked December 16, 2026)"
            columns={["", "Starter", "Essentials", "Premium"]}
            rows={[
              ["Billed yearly, per month", "$29", "$49", "$109"],
              ["Billed monthly", "$36", "$59", "$129"],
              ["Per year, billed yearly", "$348", "$588", "$1,308"],
              ["Per year, billed monthly", "$432", "$708", "$1,548"],
              ["Team members", "Not listed", "Up to 2", "Unlimited"],
              ["Live lead forms", "Up to 2", "Up to 10", "Unlimited"],
            ]}
            note={
              <>
                From <Ext href={HB_PRICING}>honeybook.com/pricing</Ext>. Yearly totals are 12 times the monthly figure.
                Monthly-billing prices are the full list prices shown on the page next to each annual price.
              </>
            }
          />
          <Callout tone="note" title="Promotions change the numbers">
            <p>
              When we checked, HoneyBook&apos;s pages showed several time-limited offers at once, including a
              photographer flash sale on annual plans and &quot;2 months free on annual plans.&quot; During that sale the
              pricing page showed annual prices as low as $38 a month for Essentials and $83 for Premium. Offers come
              and go, so check the <Ext href={HB_PRICING}>pricing page</Ext> on the day you buy, and ask what the
              price renews at.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "starter",
      title: "What does HoneyBook Starter include?",
      tocLabel: "Starter",
      body: () => (
        <>
          <p>Starter covers the core client workflow:</p>
          <ul>
            <li>Unlimited clients and projects</li>
            <li>Invoices and payments, proposals and contracts</li>
            <li>A calendar and every professional template</li>
            <li>A client portal and basic reports</li>
            <li>Up to 2 live lead forms, and HoneyBook AI</li>
          </ul>
          <p>
            What Starter leaves out is what saves the most time: the scheduler (clients booking themselves),
            automations, and <BlogLink slug="quickbooks-for-photographers">QuickBooks Online</BlogLink>. Your emails, forms and portal also show &quot;Powered by
            HoneyBook&quot; until you move up. For a photographer doing a few sessions a month and sending contracts by
            hand, Starter is enough.
          </p>
        </>
      ),
    },
    {
      id: "essentials",
      title: "What does HoneyBook Essentials add?",
      tocLabel: "Essentials",
      body: () => (
        <>
          <p>Essentials includes everything in Starter, plus:</p>
          <ul>
            <li>The scheduler and automations</li>
            <li>QuickBooks Online integration</li>
            <li>Up to 2 team members and up to 10 live lead forms</li>
            <li>SMS reminders and standard reports</li>
            <li>Removal of the &quot;Powered by HoneyBook&quot; label</li>
          </ul>
          <p>
            This is the plan most working photographers land on. The scheduler and <BlogLink slug="photography-workflow-automation">automations</BlogLink> are what turn
            HoneyBook from a document tool into a workflow, and the jump from Starter is $20 a month billed yearly.
          </p>
        </>
      ),
    },
    {
      id: "premium",
      title: "What does HoneyBook Premium add?",
      tocLabel: "Premium",
      body: () => (
        <>
          <p>
            Premium adds unlimited team members, priority support, multiple companies, advanced reports and unlimited
            live lead forms. The pricing page also says Premium users who process over $500,000 a year may qualify for
            discounted card fees.
          </p>
          <p>
            The main reason a photographer buys Premium is the team. Essentials stops at 2 team members, so a
            studio with an associate shooter, an editor and an assistant has to pay Premium, which is $60 a month
            more than Essentials billed yearly. If you run two brands (for example, weddings and a separate real
            estate business), multiple companies is the other reason.
          </p>
        </>
      ),
    },
    {
      id: "galleries",
      title: "Does HoneyBook pricing include photo galleries?",
      tocLabel: "Galleries",
      body: () => (
        <>
          <p>
            Yes, as of 2026. HoneyBook launched <BlogLink slug="best-photography-client-portals">native client galleries</BlogLink> in July 2026, and its{" "}
            <Ext href={HB_GALLERIES_POST}>announcement</Ext> says galleries come with your plan, with unlimited
            storage on Essentials and up. HoneyBook&apos;s <Ext href={HB_GALLERIES_HELP}>help center</Ext> lists 200 GB
            of storage on Starter, and galleries on Starter and trial accounts carry HoneyBook branding.
          </p>
          <p>
            Per HoneyBook&apos;s <Ext href={HB_PHOTOGRAPHERS}>photographers page</Ext>, galleries support photos and
            videos, watermarks, password protection, expiration dates and unique URLs, and an optional store lets
            clients order prints and downloads fulfilled by a lab.
          </p>
          <Callout tone="tip" title="Watch the trial">
            <p>
              Per the help center, after a trial ends without a subscription you can&apos;t create new galleries, and
              trial galleries are deleted 60 days later. Don&apos;t deliver paid client work from a trial account you
              aren&apos;t sure you&apos;ll keep.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "fees",
      title: "What payment fees does HoneyBook charge?",
      tocLabel: "Payment fees",
      body: () => (
        <>
          <p>
            HoneyBook processes client payments itself and charges its own fees on top of the plan. Its pricing page
            lists:
          </p>
          <ul>
            <li>
              <strong>Card payments:</strong> starting at 2.7% + 10¢ in the fees section and FAQ. The plan comparison
              table on the same page says &quot;starting at 2.9% + 25¢,&quot; so confirm which applies to your account.
            </li>
            <li>
              <strong>ACH bank transfers:</strong> 1.5%.
            </li>
            <li>
              <strong>Instant deposit:</strong> 1% to get funds faster, if eligible.
            </li>
          </ul>
          <p>
            For comparison, Stripe&apos;s <Ext href={STRIPE_PRICING}>standard US pricing</Ext> is 2.9% + 30¢ for
            domestic cards and 0.8% for ACH Direct Debit, capped at $5. Card rates are close. The difference is on
            large bank transfers: on a $2,000 drone mapping invoice paid by ACH, 1.5% is $30, while Stripe&apos;s capped
            rate is $5.
          </p>
          <ComparisonTable
            caption="Illustrative processing on $50,000 a year of client payments (200 payments of $250)"
            columns={["Rate", "Annual processing cost"]}
            rows={[
              ["HoneyBook card, 2.7% + 10¢", "$1,370"],
              ["HoneyBook card, 2.9% + 25¢", "$1,500"],
              ["Stripe standard card, 2.9% + 30¢", "$1,510"],
              ["HoneyBook ACH, 1.5%", "$750"],
              ["Stripe ACH, 0.8% capped at $5 per payment", "$400"],
            ]}
            note="Arithmetic from the published rates, assuming every payment uses the method in that row. Actual rates vary by card type and account."
          />
        </>
      ),
    },
    {
      id: "trial",
      title: "Does HoneyBook have a free trial?",
      tocLabel: "Trial and guarantee",
      body: () => (
        <>
          <p>
            Yes. The pricing page says you can try virtually every feature free for 30 days with no credit card,
            subject to minor eligibility limits. After you subscribe, there&apos;s a 60-day money-back guarantee with a
            full refund, and HoneyBook offers free file setup: send your existing contracts, price lists and
            questionnaires and its team turns them into templates.
          </p>
          <p>
            Use the trial to test your real workflow, not the demo project. Send yourself a proposal, sign the
            contract, pay the deposit with a real card, and see how a gallery delivers. If anything in that loop
            doesn&apos;t fit, you&apos;ll know before you pay.
          </p>
        </>
      ),
    },
    {
      id: "monthly-vs-yearly",
      title: "Should you pay HoneyBook monthly or yearly?",
      tocLabel: "Monthly vs yearly",
      body: () => (
        <>
          <p>
            Yearly billing is cheaper on every plan, but you commit for the year. Here&apos;s what the switch saves at
            list prices, before any promotion:
          </p>
          <ComparisonTable
            caption="HoneyBook yearly vs monthly billing, savings per year"
            columns={["Plan", "Monthly billing, per year", "Yearly billing, per year", "You save"]}
            rows={[
              ["Starter", "$432", "$348", "$84 (about 19%)"],
              ["Essentials", "$708", "$588", "$120 (about 17%)"],
              ["Premium", "$1,548", "$1,308", "$240 (about 16%)"],
            ]}
            note="Arithmetic from HoneyBook's published list prices, December 16, 2026."
          />
          <p>
            A sensible order: run the 30-day trial, pay monthly for a month or two of real client work, then switch to
            yearly once you&apos;re sure. The 60-day money-back guarantee gives you a second safety net after you first
            subscribe. If a promotion on annual plans is running when you&apos;re ready, it can save more than the
            standard yearly discount, but check what the plan renews at after the first year.
          </p>
        </>
      ),
    },
    {
      id: "growth",
      title: "What does HoneyBook cost as your business grows?",
      tocLabel: "Cost as you grow",
      body: () => (
        <>
          <p>
            HoneyBook&apos;s price moves when you add features you need or people who need logins. A common path for a
            photographer looks like this, with processing estimated at the 2.7% + 10¢ starting card rate and an
            average payment of $250:
          </p>
          <ComparisonTable
            caption="An illustrative growth path on HoneyBook (billed yearly)"
            columns={["Stage", "Plan", "Plan per year", "Client payments", "Card processing", "Total"]}
            rows={[
              ["Starting out, solo", "Starter", "$348", "$20,000", "$548", "$896"],
              ["Self-booking and automations", "Essentials", "$588", "$50,000", "$1,370", "$1,958"],
              ["You plus one shooter", "Essentials", "$588", "$90,000", "$2,466", "$3,054"],
              ["Team of three or more", "Premium", "$1,308", "$150,000", "$4,110", "$5,418"],
            ]}
            note="Payment totals are examples, not data. Processing assumes every payment is by card at HoneyBook's starting rate; actual rates vary."
          />
          <p>
            Two things stand out. Processing grows with revenue on any platform, so it soon costs more than the plan.
            And the team jump from Essentials to Premium is the biggest single step. If you&apos;re hiring, read{" "}
            <BlogLink slug="how-much-to-pay-second-shooter">how much to pay a second shooter</BlogLink> and include
            the software change in the math. For collecting deposits online on any platform, see{" "}
            <BlogLink slug="collect-deposits-online-photographers">how photographers collect deposits online</BlogLink>.
          </p>
          <h3>Questions to ask before you buy</h3>
          <ul>
            <li>Which card rate applies to my account: 2.7% + 10¢ or 2.9% + 25¢?</li>
            <li>What does my promotional price renew at after year one?</li>
            <li>Can I pass card fees to clients, and is it allowed in my state?</li>
            <li>How long do delivered galleries stay live if I downgrade or cancel?</li>
          </ul>
        </>
      ),
    },
    {
      id: "real-cost",
      title: "What does HoneyBook really cost a photographer per year?",
      tocLabel: "Real annual cost",
      body: (ctx) => {
        const price = monthlyPrice(ctx);
        const sp = price ? usd(price * 12) : "See current pricing";
        return (
          <>
            <p>
              Add the plan to what you&apos;d still pay for around it. For a solo photographer on Essentials billed
              yearly, HoneyBook is $588 a year before processing. Here&apos;s how that compares with ShootPortal for
              the businesses ShootPortal is built for:
            </p>
            <ComparisonTable
              caption="Annual platform cost: HoneyBook vs ShootPortal (before processing)"
              columns={["Your business", "HoneyBook plan", "HoneyBook per year", "ShootPortal per year"]}
              highlightColumn={3}
              rows={[
                ["Solo, no self-booking", "Starter", "$348", sp],
                ["Solo, with scheduler and automations", "Essentials", "$588", sp],
                ["You plus one shooter", "Essentials", "$588", sp],
                ["You plus two or more", "Premium", "$1,308", sp],
              ]}
              note={
                <>
                  HoneyBook billed yearly, from <Ext href={HB_PRICING}>its pricing page</Ext>, December 16, 2026.
                  ShootPortal at monthly billing, one plan with every feature and free staff accounts
                  {ctx.studioAnnual && ctx.studioAnnual !== ctx.studioMonthly ? <>; billed annually it&apos;s {ctx.studioAnnual} a month</> : null}.
                </>
              }
            />
            <p>
              Price is only half the decision. The bigger question is fit: HoneyBook is built around sessions and
              events, and ShootPortal around listings and aerial jobs. The next two sections cover where each one is
              the better tool.
            </p>
          </>
        );
      },
    },
    {
      id: "honeybook-wins",
      title: "When is HoneyBook worth the price?",
      tocLabel: "Where HoneyBook wins",
      body: () => (
        <>
          <ul>
            <li>
              <strong>Contracts on every job.</strong> HoneyBook has proposals with contracts and a template library.
              ShootPortal has no contract templates; it e-signs a PDF you upload.
            </li>
            <li>
              <strong>Session and event work.</strong> Weddings, portraits and mini sessions, with HoneyBook&apos;s
              mini-session booking and gallery print store.
            </li>
            <li>
              <strong>QuickBooks Online sync and SMS reminders</strong> from Essentials. ShootPortal has neither.
            </li>
            <li>
              <strong>Questionnaires and lead forms.</strong> ShootPortal doesn&apos;t do client questionnaires.
            </li>
            <li>
              <strong>Print sales.</strong> ShootPortal doesn&apos;t sell prints.
            </li>
          </ul>
          <p>
            If that list describes your business, HoneyBook is likely the better buy. Our guide to{" "}
            <BlogLink slug="photography-contract-template">photography contract templates</BlogLink> covers what to
            put in the contract either way.
          </p>
          <h3>Running both is an option</h3>
          <p>
            Some photographers who shoot weddings or portraits and also take real estate or drone work keep HoneyBook
            for the session side and use a listing platform for agents. That costs two subscriptions, so it only makes
            sense when each side brings in enough work to justify its tool. If one side is small, pick the tool that
            fits the bigger side and handle the rest by hand. Premium&apos;s multiple companies feature helps if both
            businesses stay in HoneyBook, but it won&apos;t add listing-specific features like MLS-size downloads.
          </p>
          <p>
            Whichever way you go, count the hours as well as the dollars. A tool that fits your work saves the copying,
            chasing and re-sending that never shows up on a pricing page.
          </p>
        </>
      ),
    },
    {
      id: "real-estate",
      title: "Is HoneyBook a good fit for real estate and drone photographers?",
      tocLabel: "Real estate and drone fit",
      body: (ctx) => (
        <>
          <p>
            It can work, but a listing business runs differently from a wedding business. Agents book often, rarely
            sign a contract per shoot, want MLS-ready files the next morning, and care about what happens to the
            listing after the photos. HoneyBook&apos;s pages don&apos;t state <BlogLink slug="mls-photo-size-requirements">MLS-size downloads</BlogLink>, property websites,
            travel fees by distance or video review with comments.
          </p>
          <p>
            That&apos;s the gap ShootPortal fills. When I started, <BlogLink slug="photography-estimate-software">a free instant quote</BlogLink> on my website set my business
            apart, and sending agents a Google Drive folder looked unprofessional. So ShootPortal is built around both:
          </p>
          <ul>
            <li>
              <strong>A Book a Shoot form with an instant estimate,</strong> including a travel fee from real driving
              distance, on your own business website with a page for each town you serve.
            </li>
            <li>
              <strong>Optional Instant Booking</strong> that only offers times <BlogLink slug="scheduling-app-drive-time-real-estate-photographers">allowing for drive time</BlogLink> between shoots.
            </li>
            <li>
              <strong>Delivery in a branded portal</strong> with full-size, MLS-size (2048px) and ZIP downloads that
              can stay locked until the balance is paid.
            </li>
            <li>
              <strong>Video review</strong> with time-stamped comments and client approval.
            </li>
            <li>
              <strong><BlogLink slug="how-to-sell-property-websites-to-agents">Property websites</BlogLink> and social kits</strong> for each listing, included or sold to the agent.
            </li>
            <li>
              <strong>Payments to your own Stripe account,</strong> with ShootPortal taking 0%, and free staff
              accounts.
            </li>
          </ul>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: the instant preliminary estimate a client sees right after requesting a shoot.">
            <AppScreen view="portal-estimate" />
          </Figure>
          <InlineCta
            title="Quote, book and deliver listing shoots with travel priced from real drive time"
            body="Agents get an instant estimate on your website, pay from a link with no login, and download MLS-ready files from your branded portal."
            trialDays={ctx.trialDays}
          />
          <p>
            The full side-by-side is on our <SiteLink href="/compare/honeybook">ShootPortal vs HoneyBook</SiteLink>{" "}
            page. Try the free <SiteLink href="/tools/photography-quote-builder">photography quote builder</SiteLink> to
            see what an itemized listing quote looks like.
          </p>
        </>
      ),
    },
    {
      id: "choose",
      title: "How do you pick the right HoneyBook plan?",
      tocLabel: "Picking a plan",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Decide if clients book themselves",
                body: <p>If yes, you need the scheduler, which starts on Essentials.</p>,
              },
              {
                title: "Count the people who need logins",
                body: <p>One or two people fit Essentials. Three or more means Premium.</p>,
              },
              {
                title: "Estimate your gallery storage",
                body: <p>Heavy video or high-volume delivery points to Essentials for unlimited storage.</p>,
              },
              {
                title: "Price the fees",
                body: (
                  <p>
                    Multiply last year&apos;s client payments by the card and ACH rates. Large invoices paid by bank
                    transfer cost more at 1.5% than at a capped rate.
                  </p>
                ),
              },
              {
                title: "Buy yearly only after the trial",
                body: <p>Yearly saves about 15 to 20 percent against monthly, and promotions can save more.</p>,
              },
            ]}
          />
          <p>
            Still deciding? Our <BlogLink slug="honeybook-alternatives">HoneyBook alternatives guide</BlogLink> compares
            the main options, and the <BlogLink slug="best-photography-crm-software">best CRM for real estate
            photographers</BlogLink> covers CRMs built for listing work.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How much is HoneyBook per month?",
      answerText:
        "Billed yearly, HoneyBook is $29 a month for Starter, $49 for Essentials and $109 for Premium. Billed monthly, the list prices are $36, $59 and $129. Promotions were running when we checked on December 16, 2026.",
      answer: (
        <p>
          Billed yearly, HoneyBook is $29 a month for Starter, $49 for Essentials and $109 for Premium. Billed monthly,
          the list prices are $36, $59 and $129. Promotions were running when we checked on December 16, 2026.
        </p>
      ),
    },
    {
      question: "Does HoneyBook charge transaction fees?",
      answerText:
        "Yes. HoneyBook processes payments and lists card fees starting at 2.7% + 10¢ (its plan table says 2.9% + 25¢), ACH bank transfers at 1.5%, and an optional 1% fee for instant deposit.",
      answer: (
        <p>
          Yes. HoneyBook processes payments and lists card fees starting at 2.7% + 10¢ (its plan table says 2.9% +
          25¢), ACH bank transfers at 1.5%, and an optional 1% fee for instant deposit.
        </p>
      ),
    },
    {
      question: "How many team members does HoneyBook allow?",
      answerText:
        "Essentials allows up to 2 team members and Premium allows unlimited team members. The pricing page doesn't list team members for Starter.",
      answer: (
        <p>
          Essentials allows up to 2 team members and Premium allows unlimited team members. The pricing page
          doesn&apos;t list team members for Starter.
        </p>
      ),
    },
    {
      question: "Is HoneyBook's free trial really free?",
      answerText:
        "Yes. HoneyBook offers 30 days with virtually every feature and no credit card, subject to minor eligibility limits. After you subscribe, a 60-day money-back guarantee applies.",
      answer: (
        <p>
          Yes. HoneyBook offers 30 days with virtually every feature and no credit card, subject to minor eligibility
          limits. After you subscribe, a 60-day money-back guarantee applies.
        </p>
      ),
    },
    {
      question: "Does HoneyBook include photo galleries?",
      answerText:
        "Yes. HoneyBook added native galleries in July 2026. They come with your plan, with unlimited storage on Essentials and Premium; HoneyBook's help center lists 200 GB on Starter.",
      answer: (
        <p>
          Yes. HoneyBook added native galleries in July 2026. They come with your plan, with unlimited storage on
          Essentials and Premium; HoneyBook&apos;s help center lists 200 GB on Starter.
        </p>
      ),
    },
    {
      question: "Is HoneyBook worth it for real estate photographers?",
      answerText:
        "It can be if you mainly need contracts, invoices and payments. HoneyBook's pages don't state MLS-size downloads, property websites, travel fees by distance or video review with comments, which listing businesses use often. Compare it with a real estate platform before you commit to a yearly plan.",
      answer: (
        <p>
          It can be if you mainly need contracts, invoices and payments. HoneyBook&apos;s pages don&apos;t state
          MLS-size downloads, property websites, travel fees by distance or video review with comments, which listing
          businesses use often. Compare it with a real estate platform before you commit to a yearly plan.
        </p>
      ),
    },
  ],
  related: ["honeybook-alternatives", "best-photography-crm-software", "dubsado-alternatives"],
  cta: {
    title: "Quote, book, deliver and get paid on listing shoots in one place",
    body: "Instant estimates with travel priced from real drive time, MLS-ready downloads, and payments to your own Stripe account with 0% taken by ShootPortal.",
    secondaryHref: "/pricing",
    secondaryLabel: "See pricing",
  },
};

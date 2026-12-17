import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  InlineCta,
  PickGrid,
  SiteLink,
  Steps,
  ToolCard,
} from "@/components/blog/article-parts";
import { BestFitPanel, ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { TwoSidedScreens } from "@/components/blog/app-screen";

const HONEYBOOK = "https://www.honeybook.com/pricing";
const DUBSADO = "https://www.dubsado.com/pricing";
const STUDIO_NINJA = "https://www.studioninja.co/pricing/";
const STUDIO_NINJA_FEATURES = "https://www.studioninja.co/features/";
const SPROUT = "https://getsproutstudio.com/pricing/";
const PIXIESET_SM = "https://pixieset.com/pricing-studio-manager/";
const HATS = "https://www.17hats.com/pricing";
const BLOOM = "https://bloom.io/pricing";
const HB_GALLERIES = "https://www.honeybook.com/blog/the-new-honeybook-for-photographers-is-here";
const PICTIME = "https://pic-time.com/pricing";

export const article: BlogArticle = {
  slug: "honeybook-alternatives",
  title: "7 HoneyBook Alternatives for Photographers in 2027",
  seoTitle: "HoneyBook Alternatives (2027): 7 CRMs for Photographers",
  description:
    "HoneyBook's monthly plans run $36 to $129. Compare 7 HoneyBook alternatives, from Dubsado to Sprout Studio, on price, contracts, galleries and fit.",
  excerpt:
    "Who should stay on HoneyBook, who should switch, and seven HoneyBook alternatives compared on price, contracts, galleries, payments and the kind of photography they suit.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  updatedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "honeybook alternatives",
  secondaryKeywords: [
    "honeybook alternative",
    "honeybook alternative for photographers",
    "sprout studio vs honeybook",
    "honeybook competitors",
    "honeybook pricing",
    "cheaper than honeybook",
    "crm for photographers",
    "honeybook vs dubsado",
  ],
  readingMinutes: 13,
  cover: { variant: "swap", tint: "amber", label: "Switching Guide", alt: "Illustration of two software panels swapping places on an amber background" },
  disclosure: true,
  quickAnswer: {
    heading: "The short answer",
    points: [
      <>
        <strong>Stay on HoneyBook</strong> if your work is contract-first sessions (weddings, portraits, events): its
        contract templates, proposals and lead forms are built for that.
      </>,
      <>
        <strong>Want more control for less?</strong> Dubsado ($335 a year for Starter) or Studio Ninja (from $16 a
        month) cover contracts, questionnaires and workflows.
      </>,
      <>
        <strong>Want galleries in the same tool?</strong> Sprout Studio, Pixieset and Bloom include client galleries;
        HoneyBook connects to Pic-Time instead.
      </>,
      <>
        <strong>Real estate, drone or video work?</strong> ShootPortal (our product) fits better: booking with drive
        time, delivery, payments and property websites on one project. It has no contract templates.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The best <strong>HoneyBook alternatives</strong> for photographers are Dubsado and Studio Ninja for
        contract-first session work, Sprout Studio, Pixieset or Bloom if you want galleries built in, and ShootPortal
        if you shoot listings, aerials or video. HoneyBook is still a strong choice for weddings and portraits, so the
        right answer depends on what your jobs look like.
      </p>
      <p>
        I&apos;m Jackson, a real estate and drone photographer on the Gulf Coast of Alabama, and I built ShootPortal
        because the client tools I tried were made for sessions, not listings. That&apos;s our bias, stated up front.
        Every competitor fact below comes from the vendor&apos;s own pages, checked December 16, 2026 and linked.
      </p>
    </>
  ),
  sections: [
    {
      id: "why-switch",
      title: "Why do photographers look for HoneyBook alternatives?",
      tocLabel: "Why people switch",
      body: () => (
        <>
          <p>These are the reasons that show up on HoneyBook&apos;s own pricing page, plus the one we hear most.</p>
          <h3>1. The useful features sit on the middle plan</h3>
          <p>
            Starter gets contracts, invoices and up to 2 lead forms, but its scheduler is limited to one session type
            and email only. Automations, the <BlogLink slug="quickbooks-for-photographers">QuickBooks Online sync</BlogLink> and team members start on Essentials (
            <Ext href={HONEYBOOK}>HoneyBook pricing</Ext>).
          </p>
          <h3>2. Monthly prices and processing fees</h3>
          <p>
            On monthly billing the plans are $36, $59 and $129. Annual billing is cheaper, but the page showed two sets
            of annual prices on the day we checked (Starter at $29 or $30 a month), so confirm at signup. Card payments
            carry HoneyBook&apos;s own processing fees, which its FAQ says start at 2.7% plus 10 cents.
          </p>
          <h3>3. Galleries are new and photo-first</h3>
          <p>
            HoneyBook added its own photo galleries in July 2026 (<Ext href={HB_GALLERIES}>HoneyBook&apos;s announcement</Ext>),
            so you no longer need a separate gallery tool for photos. Before that it relied on integrations such as{" "}
            <BlogLink slug="dropbox-vs-picdrop-vs-pic-time">Pic-Time</BlogLink>, which still lists HoneyBook as a studio
            management integration (<Ext href={PICTIME}>Pic-Time pricing</Ext>). The galleries are built for photo
            sessions, not listing work: check video delivery and MLS-size downloads before you rely on them.
          </p>
          <h3>4. Built for sessions, not listings</h3>
          <p>
            Real estate and drone work <BlogLink slug="real-estate-photography-client-management">runs on repeat agents</BlogLink>, addresses, travel fees and fast turnaround. A proposal
            and a contract before every listing shoot slows that down.
          </p>
        </>
      ),
    },
    {
      id: "stay",
      title: "Who should stay with HoneyBook?",
      tocLabel: "Who should stay",
      body: () => (
        <>
          <p>HoneyBook does several things better than most tools here, ShootPortal included:</p>
          <ul>
            <li>
              <strong>Contract templates on every plan.</strong> If you write a new contract for every wedding,
              templates save real time. ShootPortal <BlogLink slug="docusign-alternatives-for-photographers">e-signs a PDF you upload</BlogLink> but has no templates.
            </li>
            <li>
              <strong>Proposals and lead forms</strong> built for session clients (2, 10 or unlimited lead forms by plan).
            </li>
            <li>
              <strong>QuickBooks Online sync</strong> from Essentials.
            </li>
            <li>
              <strong>A 30-day free trial with no card</strong>, so you can test it on real inquiries.
            </li>
          </ul>
          <Callout tone="note" title="The simple rule">
            <p>
              If a signed contract comes before every job, stay with HoneyBook or move to Dubsado. If the job is a
              listing, an aerial or a video that ends in a download, look at the tools built for delivery.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "honeybook-pricing",
      title: "How much does HoneyBook cost?",
      tocLabel: "HoneyBook pricing",
      body: () => (
        <>
          <p>
            <BlogLink slug="honeybook-pricing">HoneyBook has three plans</BlogLink>. Here&apos;s what each one adds, from its pricing page on December 16, 2026:
          </p>
          <ComparisonTable
            caption="HoneyBook plans"
            columns={["Plan", "Monthly billing", "Scheduler", "Automations and QuickBooks", "Team members", "Lead forms"]}
            rows={[
              ["Starter", "$36/mo", "1 session type, email only", "No", "Not listed", "Up to 2"],
              ["Essentials", "$59/mo", "Unlimited, email and SMS", "Yes", "Up to 2", "Up to 10"],
              ["Premium", "$129/mo", "Unlimited, email and SMS", "Yes", "Unlimited", "Unlimited"],
            ]}
            note={
              <>
                From <Ext href={HONEYBOOK}>HoneyBook pricing</Ext>. Annual billing is lower; the page showed two sets of
                annual prices when we checked, so confirm at signup. Payment processing fees are extra.
              </>
            }
          />
          <p>
            So the realistic comparison for a working photographer is Essentials, because that&apos;s where the
            scheduler and automations start, with unlimited gallery storage. Add the processing fee on every card payment.
            When you compare the alternatives below, count both: the plan you&apos;d actually need and what each one
            keeps from your payments.
          </p>
        </>
      ),
    },
    {
      id: "at-a-glance",
      title: "HoneyBook alternatives at a glance",
      tocLabel: "Comparison table",
      body: () => (
        <>
          <p>
            &quot;Not stated&quot; means the vendor&apos;s official pages don&apos;t say. Where a page lists two prices
            without labeling the billing term, we show the range.
          </p>
          <ComparisonTable
            caption="HoneyBook alternatives compared"
            columns={["Tool", "Starting price", "Trial", "Contracts", "Galleries", "Best for"]}
            rows={[
              ["HoneyBook (baseline)", "$36/mo monthly; less annually", "30 days, no card", "Templates on every plan", "Built in since July 2026", "Contract-first sessions"],
              ["ShootPortal", "One flat plan", "Free trial, no card", "E-signs your PDFs; no templates", "Built in, with paid unlock", "Real estate, drone and video"],
              ["Dubsado", "$335/yr", "21 days of Premier", "Contracts with e-sign", "Not stated", "Custom forms and workflows"],
              ["Studio Ninja", "$16/mo or $160/yr", "7 days, no card", "Quotes and contracts", "Via ShootProof and others", "Low-cost session CRM"],
              ["Sprout Studio", "Lite $19 to $24/mo", "30 days, no card", "Yes", "Built in, commission-free", "Galleries and sales in one"],
              ["Pixieset Studio Manager", "Free; Plus $12/mo annual", "Free plan", "3 on Free, unlimited paid", "Separate Client Gallery plan", "Pixieset gallery users"],
              ["17hats", "$60/mo or $600/yr", "7 days", "Contracts with e-sign", "Not stated", "Bookkeeping in the CRM"],
              ["Bloom", "Starter $20/mo list", "7 days", "Contract signing", "Built in", "Websites and galleries bundled"],
            ]}
            note={<>Checked on each vendor&apos;s official pricing page on December 16, 2026. Links are in each profile below.</>}
          />
        </>
      ),
    },
    {
      id: "alternatives",
      title: "The 7 best HoneyBook alternatives",
      tocLabel: "The 7 alternatives",
      body: (ctx) => (
        <>
          <p>
            ShootPortal is listed first because it&apos;s ours. It isn&apos;t the right HoneyBook replacement for a
            wedding photographer, and the profiles say who each tool suits.
          </p>

          <ToolCard
            rank={1}
            id="alt-shootportal"
            name="ShootPortal"
            url="/"
            isShootPortal
            tagline="Booking, delivery and payments for real estate, drone and video businesses"
            pricing={
              ctx.studioMonthly ? (
                <>
                  {ctx.studioMonthly}/month{ctx.studioAnnual ? <> or {ctx.studioAnnual}/month billed annually</> : null}
                  , one plan with every feature. 0% of client payments (Stripe&apos;s standard fees apply).{" "}
                  {ctx.trialDays > 0 ? <>{ctx.trialDays}-day free trial, no card.</> : null}
                </>
              ) : (
                <>
                  One flat plan. See <SiteLink href="/pricing">current pricing</SiteLink>.
                </>
              )
            }
            bestFor="Real estate photographers, drone pilots and videographers who deliver files and get paid on every job."
            pros={[
              "Book a Shoot form with an instant estimate and travel fees by driving distance",
              "Optional Instant Booking that allows for drive time between shoots",
              "Delivery with full-size, MLS-size (2048px) and ZIP downloads, optionally unlocked once the balance is paid",
              "Time-stamped video review, property websites, and staff accounts that are not limited",
            ]}
            cons={[
              "No contract templates or builder; you upload a PDF and the client e-signs it",
              "No questionnaires, print sales or QuickBooks invoice sync",
              "Stripe only",
            ]}
          >
            <p>
              Where HoneyBook starts with a proposal, ShootPortal starts with the shoot. An agent requests a job from
              your website and <BlogLink slug="photography-estimate-software">sees an estimate</BlogLink>, you schedule it, then upload photos and video to the project. The agent
              reviews, pays and downloads from one link, with no account. If you need a signed agreement, upload your
              contract PDF to the project&apos;s Files, place the fields, and the client signs from a login-free link.
            </p>
            <Figure caption="Left: a project's payments on your side. Right: the agent's phone with one Pay Now button.">
              <TwoSidedScreens business="payments" client="phone-portal-pay" />
            </Figure>
          </ToolCard>

          <ToolCard
            rank={2}
            id="alt-dubsado"
            name="Dubsado"
            url={DUBSADO}
            tagline="Customizable forms, contracts and automated workflows"
            pricing={
              <>
                Starter $335/year, Premier $525/year. Extra brands $10/month each; 3 extra users free.{" "}
                <Ext href={DUBSADO}>Official pricing</Ext>
              </>
            }
            bestFor="Photographers who want to design every form and automated step."
            pros={["Contracts with e-signatures, questionnaires and a client portal", "Workflows, advanced scheduling and Zapier on Premier", "21-day trial with full Premier access"]}
            cons={["Workflows and the scheduler need Premier", "No galleries or file delivery mentioned", "Setup takes time"]}
          >
            <p>
              The most common HoneyBook swap. Our{" "}
              <BlogLink slug="dubsado-alternatives">Dubsado alternatives guide</BlogLink> covers the reverse move, and{" "}
              <SiteLink href="/compare/dubsado">ShootPortal vs Dubsado</SiteLink> lines the two up feature by feature.
            </p>
          </ToolCard>

          <ToolCard
            rank={3}
            id="alt-studio-ninja"
            name="Studio Ninja"
            url={STUDIO_NINJA}
            tagline="A lower-cost CRM built for photographers and videographers"
            pricing={
              <>
                Starter $16/month (5 active jobs), Pro $27, Master $40 in USD, or $160, $270 and $400 a year.{" "}
                <Ext href={STUDIO_NINJA}>Official pricing</Ext>
              </>
            }
            bestFor="Session photographers who want HoneyBook's job at a lower price."
            pros={["Quotes, contracts, questionnaires and workflow automation", "Stripe payments and Xero or QuickBooks integrations", "Free migration and a 7-day trial with no card"]}
            cons={["Starter caps you at 5 active jobs", "Galleries through integrations such as ShootProof, not built in"]}
          >
            <p>
              Its <Ext href={STUDIO_NINJA_FEATURES}>features page</Ext> lists online booking, branded client portals for
              quotes and contracts, and integrations with Gmail, Google Calendar, Xero, QuickBooks, Stripe and ShootProof.
            </p>
          </ToolCard>

          <ToolCard
            rank={4}
            id="alt-sprout"
            name="Sprout Studio"
            url={SPROUT}
            tagline="CRM, galleries and sales in one, for session photographers"
            pricing={
              <>
                Lite, Basic, Pro and Unlimited; Lite shows $19 and $24 a month without labeling which is annual.{" "}
                <Ext href={SPROUT}>Official pricing</Ext>
              </>
            }
            bestFor="Portrait and wedding photographers who sell from galleries."
            pros={["Commission-free galleries with proofing and sales", "Contracts, invoices and built-in email marketing", "30-day trial with no card"]}
            cons={["Lite limits you to 10 active shoots and galleries", "Its pricing page doesn't label billing terms clearly"]}
          />

          <ToolCard
            rank={5}
            id="alt-pixieset"
            name="Pixieset Studio Manager"
            url={PIXIESET_SM}
            tagline="Booking, contracts and payments next to Pixieset galleries"
            pricing={
              <>
                Free; Plus $12/month annual ($15 monthly); Pro $18/month annual ($24 monthly). The Suite with galleries
                and a website starts at $28/month. <Ext href={PIXIESET_SM}>Official pricing</Ext>
              </>
            }
            bestFor="Photographers who already deliver galleries on Pixieset."
            pros={["A free plan with 3 contracts and 1 session type", "Booking site, mini sessions, Tap to Pay and tips", "Contracts and questionnaires from templates"]}
            cons={["Galleries are a separate plan unless you buy the Suite", "Built around sessions and mini sessions"]}
          >
            <p>
              See <BlogLink slug="pixieset-alternatives">Pixieset alternatives</BlogLink> if galleries are what
              you&apos;re actually trying to replace.
            </p>
          </ToolCard>

          <ToolCard
            rank={6}
            id="alt-17hats"
            name="17hats"
            url={HATS}
            tagline="CRM with bookkeeping built in"
            pricing={
              <>
                $60/month, $600/year or $800 for two years, with a first-year discount running when we checked. A free
                CRM plan allows 4 invoices a quarter. <Ext href={HATS}>Official pricing</Ext>
              </>
            }
            bestFor="Solo businesses that want simple books inside the CRM."
            pros={["Contracts with e-signature, questionnaires and invoices", "Bookkeeping on higher tiers", "7-day trial and a 30-day money-back guarantee"]}
            cons={["Advanced scheduling is an add-on or top tier", "No galleries stated", "Tier-by-tier pricing isn't clear on the page"]}
          />

          <ToolCard
            rank={7}
            id="alt-bloom"
            name="Bloom"
            url={BLOOM}
            tagline="CRM, galleries and a website bundled"
            pricing={
              <>
                Starter $20, Standard $40, Plus $76 a month list price, with a half-price first-year offer when we
                checked. Bloom adds a card processing fee of 1.5% on Starter and 0.5% on Standard.{" "}
                <Ext href={BLOOM}>Official pricing</Ext>
              </>
            }
            bestFor="New photographers who want one cheap bundle."
            pros={["Contract signing, scheduling, invoicing, galleries and websites on every plan", "No commission on sales", "7-day trial"]}
            cons={["Starter allows 3 active projects", "Platform card fees on the two lower plans"]}
          />

          <InlineCta
            trialDays={ctx.trialDays}
            title="Book, deliver and get paid for your next listing in one place"
            body="An instant estimate with travel fees, optional Instant Booking with drive time, then photos, video and payment on one client link."
          />
        </>
      ),
    },
    {
      id: "sprout-vs-honeybook",
      title: "Sprout Studio vs HoneyBook: which is better for photographers?",
      tocLabel: "Sprout Studio vs HoneyBook",
      body: () => (
        <>
          <p>
            It depends on whether you sell from galleries. Sprout Studio puts the CRM, contracts, invoices and
            commission-free galleries with sales in one product. HoneyBook is the more polished CRM and proposal tool,
            but delivery means adding Pic-Time.
          </p>
          <ComparisonTable
            caption="Sprout Studio vs HoneyBook"
            columns={["", "Sprout Studio", "HoneyBook"]}
            rows={[
              ["Galleries and print sales", "Built in, commission-free", "Through Pic-Time"],
              ["Contracts", "Yes", "Templates on every plan"],
              ["Trial", "30 days, no card", "30 days, no card"],
              ["Team members", "Check plan table", "Up to 2 on Essentials; unlimited on Premium"],
              ["Accounting sync", "Not stated", "QuickBooks Online from Essentials"],
            ]}
            note={
              <>
                From <Ext href={SPROUT}>Sprout Studio pricing</Ext> and <Ext href={HONEYBOOK}>HoneyBook pricing</Ext>,
                December 16, 2026.
              </>
            }
          />
          <p>
            For portrait studios that earn on prints and albums, Sprout usually wins. For event and wedding businesses
            that live in proposals, HoneyBook does.
          </p>
        </>
      ),
    },
    {
      id: "listing-work",
      title: "What's the best HoneyBook alternative for real estate and drone work?",
      tocLabel: "For real estate and drone",
      body: () => (
        <>
          <p>
            Every session CRM above assumes one client, one shoot, one contract. Listing and aerial work looks
            different: the same agents book every week, the address matters more than the client, travel costs vary by
            job, and the agent wants MLS-size photos tomorrow. That&apos;s the gap ShootPortal was built for.
          </p>
          <ul>
            <li>
              <strong>Records by agent and address.</strong> The{" "}
              <SiteLink href="/real-estate-photography-crm">CRM for real estate photographers</SiteLink> keeps every
              project, balance and message on the agent&apos;s record.
            </li>
            <li>
              <strong>Pricing that knows the drive.</strong> Travel fees per mile or by distance tier, shown in the
              estimate.
            </li>
            <li>
              <strong>Delivery in the same place.</strong> Photos, video, tours and 3D embeds on the project, with
              downloads that <BlogLink slug="get-paid-before-delivering-real-estate-photos">can wait for payment</BlogLink>.
            </li>
            <li>
              <strong>Paperwork when you need it.</strong> Upload your own agreement and send it for e-signature. If
              you need wording, start from our{" "}
              <BlogLink slug="photography-contract-template">photography contract template</BlogLink>. For intake
              questions, the free <SiteLink href="/resources/photography-client-questionnaire">photography client questionnaire</SiteLink>{" "}
              works as a document or form you send yourself, since ShootPortal has no questionnaires.
            </li>
          </ul>
          <ProductCallout title="Quote, shoot and deliver a listing without a proposal round">
            <p>
              The agent requests a shoot from your website, sees an estimate with the travel fee, and later approves,
              pays and downloads from one link.
            </p>
          </ProductCallout>
          <p>
            For the side-by-side, see <SiteLink href="/compare/honeybook">ShootPortal vs HoneyBook</SiteLink>, and for ten
            CRMs ranked for listing work, our guide to the{" "}
            <BlogLink slug="best-photography-crm-software">best CRM for real estate photographers</BlogLink>. We also
            compare ShootPortal with <SiteLink href="/compare/studio-ninja">Studio Ninja</SiteLink>,{" "}
            <SiteLink href="/compare/sprout-studio">Sprout Studio</SiteLink> and <SiteLink href="/compare/17hats">17hats</SiteLink>.
          </p>
        </>
      ),
    },
    {
      id: "which-fits",
      title: "Which HoneyBook alternative fits your business?",
      tocLabel: "Which one fits",
      body: () => (
        <>
          <PickGrid
            items={[
              { who: "Weddings and events, contract first", pick: "Stay on HoneyBook, or Dubsado", why: "Contract templates and proposals built for session clients." },
              { who: "You want HoneyBook for less", pick: "Studio Ninja", why: "Quotes, contracts and workflows from $16 a month." },
              { who: "You sell prints and albums", pick: "Sprout Studio", why: "Commission-free galleries and sales next to the CRM." },
              { who: "You already use Pixieset galleries", pick: "Pixieset Studio Manager", why: "A free plan, and the Suite bundles everything." },
              { who: "You want simple books too", pick: "17hats", why: "Bookkeeping and invoices inside the CRM." },
              { who: "Listings, aerials or video", pick: "ShootPortal", why: "Booking with drive time, delivery, payments and property websites on one project." },
            ]}
          />
          <BestFitPanel
            heading="ShootPortal is the better HoneyBook alternative if:"
            fits={[
              { who: "You deliver files on every job", why: "Downloads, video review and payment live on the project." },
              { who: "Agents book you weekly", why: "A Book a Shoot form with an instant estimate, and no account for the agent." },
              { who: "Travel costs vary", why: "Fees by driving distance, shown before the agent books." },
              { who: "You're growing a team", why: "Staff accounts are not limited on the one plan." },
            ]}
            notFor={["Wedding and portrait photographers who need contract templates and questionnaires.", "Studios that earn on print sales."]}
          />
        </>
      ),
    },
    {
      id: "switch",
      title: "How do you switch from HoneyBook?",
      tocLabel: "How to switch",
      body: (ctx) => (
        <>
          <Steps
            items={[
              { title: "Export clients and payments", body: "Download your contacts and payment history as CSV files. ShootPortal imports clients from a CSV, and past payments into revenue history." },
              { title: "Save your contracts as PDFs", body: "Keep signed copies for your records. In a contract-template tool you rebuild them; in ShootPortal you upload the PDF and send it for e-signature." },
              { title: "Rebuild services and prices", body: "Recreate packages and add-ons, and set travel fees if your new tool supports them." },
              { title: "Swap the inquiry link", body: "Replace the HoneyBook lead form on your website, email signature and Google profile on the same day." },
              { title: "Finish open projects in HoneyBook", body: "Let active jobs and unpaid invoices close out before you cancel." },
            ]}
          />
          <TrialCard
            trialDays={ctx.trialDays}
            title="Run your next listing through ShootPortal"
            body={<>Publish your Book a Shoot form, take one real request, and deliver, get paid and close it out on one link.</>}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best HoneyBook alternative for photographers?",
      answerText:
        "For wedding and portrait photographers, Dubsado or Studio Ninja, because both handle contracts, questionnaires and workflows. If you want galleries built in, Sprout Studio or Pixieset. For real estate, drone and video businesses, ShootPortal, which puts booking, delivery and payment on one project but has no contract templates.",
      answer: (
        <p>
          For wedding and portrait photographers, Dubsado or Studio Ninja, because both handle contracts, questionnaires
          and workflows. If you want galleries built in, Sprout Studio or Pixieset. For real estate, drone and video
          businesses, ShootPortal, which puts booking, delivery and payment on one project but has no contract
          templates.
        </p>
      ),
    },
    {
      question: "Is there a cheaper alternative to HoneyBook?",
      answerText:
        "Yes. Studio Ninja starts at $16 a month, Pixieset Studio Manager has a free plan and Plus at $12 a month billed annually, and Dubsado Starter is $335 a year. HoneyBook's monthly-billed plans are $36, $59 and $129, per its pricing page on December 16, 2026.",
      answer: (
        <p>
          Yes. Studio Ninja starts at $16 a month, Pixieset Studio Manager has a free plan and Plus at $12 a month billed
          annually, and Dubsado Starter is $335 a year. HoneyBook&apos;s monthly-billed plans are $36, $59 and $129, per
          its <Ext href={HONEYBOOK}>pricing page</Ext> on December 16, 2026.
        </p>
      ),
    },
    {
      question: "Does HoneyBook have photo galleries?",
      answerText:
        "Not natively. HoneyBook connects to Pic-Time for gallery delivery. Sprout Studio, Bloom and ShootPortal include delivery in the same product, and Pixieset sells galleries as a separate plan or in its Suite.",
      answer: (
        <p>
          Not natively. HoneyBook connects to Pic-Time for gallery delivery. Sprout Studio, Bloom and ShootPortal include
          delivery in the same product, and Pixieset sells galleries as a separate plan or in its Suite.
        </p>
      ),
    },
    {
      question: "Does ShootPortal have contracts like HoneyBook?",
      answerText:
        "Partly. ShootPortal e-signs PDFs: upload your contract to a project's Files, place the fields, and the client signs from a login-free link, with a signature certificate saved to Files. It has no contract templates or builder, which HoneyBook does.",
      answer: (
        <p>
          Partly. ShootPortal e-signs PDFs: upload your contract to a project&apos;s Files, place the fields, and the
          client signs from a login-free link, with a signature certificate saved to Files. It has no contract templates
          or builder, which HoneyBook does.
        </p>
      ),
    },
    {
      question: "Is HoneyBook or Dubsado better?",
      answerText:
        "HoneyBook is quicker to set up and includes contract templates and a 30-day trial. Dubsado costs less per year and gives you more control over forms and workflows, but workflows and the scheduler need Premier at $525 a year.",
      answer: (
        <p>
          HoneyBook is quicker to set up and includes contract templates and a 30-day trial. Dubsado costs less per year
          and gives you more control over forms and workflows, but workflows and the scheduler need Premier at $525 a
          year.
        </p>
      ),
    },
  ],
  related: ["dubsado-alternatives", "best-photography-crm-software", "photography-contract-template"],
  cta: {
    title: "Built for listings, not wedding proposals",
    body: "An instant estimate with travel fees, optional Instant Booking with drive time, then delivery, video review and payment on one client link.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

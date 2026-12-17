import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  No,
  SiteLink,
  Steps,
  Yes,
} from "@/components/blog/article-parts";
import { BestFitPanel, ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

const HB_PRICING = "https://www.honeybook.com/pricing";
const HB_AI = "https://www.honeybook.com/ai-information";
const HB_GALLERIES = "https://www.honeybook.com/blog/the-new-honeybook-for-photographers-is-here";
const DB_PRICING = "https://www.dubsado.com/pricing";
const DB_AI = "https://www.dubsado.com/llm-info";
const DB_PROPOSAL = "https://help.dubsado.com/en/articles/14426389-build-a-proposal";

export const article: BlogArticle = {
  slug: "honeybook-vs-dubsado",
  title: "HoneyBook vs Dubsado for photographers (and when neither fits listing work)",
  seoTitle: "HoneyBook vs Dubsado for Photographers (2027)",
  description:
    "HoneyBook lists $36 a month and Dubsado $35 for their starter plans, and both bundle contracts and invoices. Compare features, fees and fit for photographers.",
  excerpt:
    "HoneyBook and Dubsado both run inquiries, contracts, invoices and payments for session photographers. HoneyBook is simpler and now hosts galleries; Dubsado is more configurable and cheaper for small teams. Neither is built around agents, addresses, drive time and listing delivery, so we also cover when a real estate or drone business should pick a third option.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-07",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "honeybook vs dubsado",
  secondaryKeywords: [
    "dubsado vs honeybook",
    "honeybook or dubsado for photographers",
    "honeybook vs dubsado pricing",
    "honeybook vs dubsado for real estate photographers",
    "honeybook dubsado comparison",
    "best crm for photographers honeybook dubsado",
    "honeybook vs dubsado 2027",
  ],
  readingMinutes: 13,
  cover: {
    variant: "versus",
    tint: "rose",
    label: "Comparison",
    alt: "Illustration of two software panels facing each other on a rose background",
  },
  disclosure: true,
  quickAnswer: {
    heading: "HoneyBook vs Dubsado: the short version",
    points: [
      <>
        <strong>Pick HoneyBook</strong> if you want the simpler setup, built-in galleries, SMS reminders and lawyer-drafted
        contract templates.
      </>,
      <>
        <strong>Pick Dubsado</strong> if you want deep workflow control, payment plans, several brands or PayPal and Square,
        and three extra users at no charge.
      </>,
      <>
        <strong>Price:</strong> HoneyBook lists $36, $59 and $129 a month billed monthly; Dubsado lists $35 and $55 a month,
        or $335 and $525 a year.
      </>,
      <>
        <strong>Real estate, drone and listing video work fits neither well:</strong> no travel fees from drive time, no
        drive-time scheduling, no MLS-size delivery or per-listing property websites.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>HoneyBook vs Dubsado</strong> comes down to simplicity against control: HoneyBook is easier to set up and
        now includes client galleries, while Dubsado gives you more detailed workflows, payment plans and multiple brands for
        less money. Both handle the core of a session photography business well: inquiry forms, proposals, contracts,
        invoices and payments.
      </p>
      <p>
        Below, we compare them on price, contracts, scheduling, automations, payments and delivery, with every fact taken
        from their own sites on the date shown above. Then we cover the case both tools were not designed for: real estate,
        drone and listing video work, where the client is a repeat agent, the job is an address and the deliverable is an
        MLS-ready gallery. ShootPortal, our product, is built for that case, so this page carries a disclosure and says
        plainly where HoneyBook and Dubsado are better.
      </p>
    </>
  ),
  sections: [
    {
      id: "price",
      title: "How do HoneyBook and Dubsado compare on price?",
      tocLabel: "Price",
      body: () => (
        <>
          <p>
            Both sell monthly and annual plans with a free trial and no card required. Here is what each lists today:
          </p>
          <ComparisonTable
            caption="HoneyBook and Dubsado plan prices for US accounts"
            columns={["", "HoneyBook", "Dubsado"]}
            rows={[
              ["Entry plan", "Starter: $36/mo monthly, $29/mo billed yearly", "Starter: $35/mo or $335/yr"],
              ["Middle plan", "Essentials: $59/mo monthly, $49/mo billed yearly", "None"],
              ["Top plan", "Premium: $129/mo monthly, $109/mo billed yearly", "Premier: $55/mo or $525/yr"],
              ["Free trial", "30 days, no card", "21 days of Premier, no card"],
              ["Team", "Essentials: up to 2 team members; Premium: unlimited", "3 extra users free, then $25/mo for 4 to 10 users"],
              ["Extra brands", "Multiple companies on Premium", "$10/mo per additional brand"],
            ]}
            note={
              <>
                Sources: <Ext href={HB_PRICING}>HoneyBook pricing</Ext> and <Ext href={HB_AI}>HoneyBook&apos;s AI information page</Ext>;{" "}
                <Ext href={DB_PRICING}>Dubsado pricing</Ext> and <Ext href={DB_AI}>Dubsado&apos;s AI information page</Ext>.
                HoneyBook&apos;s pricing page also showed promotional annual prices below these on the day we checked.
              </>
            }
          />
          <p>
            The feature you need decides the real price. HoneyBook&apos;s scheduler and automations start on Essentials, so
            most working photographers land on the $59 plan or its annual equivalent. Dubsado puts scheduling and automated
            workflows on Premier, so the comparable Dubsado plan is $55 a month. For a solo photographer the two are close; for a
            team of four, Dubsado is cheaper, because HoneyBook&apos;s Essentials stops at two team members and Premium costs
            more than double.
          </p>
          <p>
            Payment processing comes on top of either subscription. HoneyBook runs its own payments: its pricing page says card
            fees start at 2.7% + 10¢ in one section and lists 2.9% + 25¢ in the plan table, with ACH bank transfers at 1.5%, so
            confirm which card rate applies to your account. Dubsado Payments is powered by Stripe, and you can also connect
            PayPal or Square; Dubsado doesn&apos;t publish its processing rates on the pages we checked. Our{" "}
            <BlogLink slug="honeybook-pricing">HoneyBook pricing breakdown</BlogLink> walks through a full year of costs, and
            the free <SiteLink href="/tools/credit-card-fee-calculator">credit card fee calculator</SiteLink> shows what each
            rate takes from a real invoice.
          </p>
        </>
      ),
    },
    {
      id: "features",
      title: "Which features does each one do better?",
      tocLabel: "Features compared",
      body: () => (
        <>
          <p>
            On paper the two cover the same ground. The differences show up in how each one handles the steps a photographer
            repeats every week.
          </p>
          <ComparisonTable
            caption="HoneyBook vs Dubsado features for photographers"
            columns={["Feature", "HoneyBook", "Dubsado"]}
            rows={[
              ["Contracts and e-signatures", <Yes key="c1">Lawyer-drafted templates</Yes>, <Yes key="c2">On every plan</Yes>],
              ["Proposals (choose, sign, pay)", <Yes key="p1">Book, sign and pay in one file</Yes>, <Yes key="p2">Package, contract and invoice in one flow</Yes>],
              ["Scheduler", "Essentials and up (Starter: 1 session type)", "Premier only"],
              ["Automations", "Essentials and up", "Premier only (automated workflows)"],
              ["Payment plans", <Yes key="pp1">Flexible payment options on invoices</Yes>, <Yes key="pp2">Payment plans on invoices</Yes>],
              ["Client galleries", <Yes key="g1">Built in since July 2026</Yes>, <No key="g2">Pair with a gallery service</No>],
              ["SMS reminders", <Yes key="s1">Essentials and up</Yes>, <No key="s2">Not listed</No>],
              ["Accounting", "QuickBooks Online (Essentials and up)", "Bookkeeping integration (Premier)"],
              ["Zapier", <No key="z1">Not listed on pricing</No>, <Yes key="z2">Premier</Yes>],
              ["Mobile app", <Yes key="m1">iOS and Android</Yes>, <Yes key="m2">iOS and Android</Yes>],
            ]}
            note={
              <>
                Sources: <Ext href={HB_PRICING}>HoneyBook pricing</Ext>, <Ext href={HB_GALLERIES}>HoneyBook galleries launch post</Ext>,{" "}
                <Ext href={DB_AI}>Dubsado AI information page</Ext> and <Ext href={DB_PROPOSAL}>Dubsado&apos;s proposal help article</Ext>.
              </>
            }
          />
          <h3>Contracts and proposals</h3>
          <p>
            HoneyBook describes its proposals as a way to let clients book, sign and pay from a single file, and its contract
            gallery includes lawyer-drafted templates, including photography contracts. Dubsado proposals let the client pick a
            package, then sign the attached contract and see the invoice built from their selection, all in one flow. If you
            sell several packages and want the client to choose, Dubsado&apos;s package builder is the more flexible of the two.
            If you want a contract you can send today without writing one, HoneyBook&apos;s templates are the faster start.
          </p>
          <h3>Workflows and automation</h3>
          <p>
            Dubsado&apos;s reputation rests on its workflows: a sequence of emails, forms, invoices and waits that runs per
            project, with fine control over each step. That power comes with setup time, and Dubsado&apos;s own help center
            recommends testing a proposal end to end as a fake client before you send it. HoneyBook&apos;s automations are
            simpler to build and cover the common cases. If you enjoy designing systems, Dubsado will reward you; if you want
            to be live by Friday, HoneyBook is easier.
          </p>
          <h3>Galleries and delivery</h3>
          <p>
            This is HoneyBook&apos;s newest edge. It added built-in client galleries in July 2026, with watermarks, password
            protection, expiry dates and a print store, and unlimited storage on Essentials and up. Dubsado says it does not
            include built-in gallery delivery, so Dubsado photographers pair it with a gallery platform such as Pic-Time,
            Pixieset or ShootProof and pay for that separately.
          </p>
          <h3>Payments</h3>
          <p>
            HoneyBook processes payments itself, so everything lives in one dashboard, but you take its rates. Dubsado gives you
            more choice: Stripe-powered Dubsado Payments with cards, ACH, Klarna, Affirm and Tap to Pay, or your own PayPal or
            Square account. Dubsado also supports surcharging, passing part of the card fee to clients who pay by credit card,
            which you should only switch on after reading{" "}
            <BlogLink slug="pass-credit-card-fees-to-clients">whether you can pass credit card fees to clients</BlogLink> in your
            state.
          </p>
        </>
      ),
    },
    {
      id: "client-experience",
      title: "What will my clients see in HoneyBook vs Dubsado?",
      tocLabel: "Client experience",
      body: () => (
        <>
          <p>
            Your client never sees your settings, only the emails, files and pages you send, so judge both tools from the
            client&apos;s side.
          </p>
          <p>
            <strong>HoneyBook</strong> sends files such as proposals and invoices as links, and its pricing page describes a
            client portal as a dedicated page to access files and project details. On Essentials and up you can remove the
            &quot;Powered by HoneyBook&quot; label from emails, forms and the portal, and use your own subdomain for links.
            Since July 2026 the final gallery can live in the same place, so a couple can go from proposal to photos without a
            second login.
          </p>
          <p>
            <strong>Dubsado</strong> includes client portals on both plans, where clients find their forms, contracts and
            invoices. Because Dubsado forms are built block by block, you control exactly how each page looks and reads, which
            suits photographers with a strong brand. The trade-off is that the final gallery lives on a different platform with
            its own look and link.
          </p>
          <p>
            In both, a client who books once a year will find the experience clear. A client who books every week, like a
            listing agent, feels every extra click, which is why the delivery and repeat-booking steps matter more than the
            first proposal when you choose. If you are moving over from another tool, HoneyBook offers to turn your existing
            files into templates for you, and it also advertises a 60-day money-back guarantee on its{" "}
            <Ext href={HB_PRICING}>pricing page</Ext>. Dubsado&apos;s 21-day trial gives you the full Premier plan to rebuild
            your process before you pay.
          </p>
        </>
      ),
    },
    {
      id: "who-should-pick",
      title: "Who should pick HoneyBook, and who should pick Dubsado?",
      tocLabel: "Who should pick which",
      body: () => (
        <>
          <ComparisonTable
            caption="Which tool fits which photographer"
            columns={["If you are...", "Better pick", "Why"]}
            rows={[
              ["A solo wedding or portrait photographer starting out", "HoneyBook", "Faster setup, contract templates, galleries included"],
              ["A studio with 3 to 5 people", "Dubsado", "Three extra users free; HoneyBook needs Premium past two"],
              ["Running two brands (say, weddings and newborns)", "Dubsado", "$10 a month per extra brand"],
              ["Someone who wants text reminders to clients", "HoneyBook", "SMS reminders on Essentials"],
              ["Someone who lives in Zapier", "Dubsado", "Zapier on Premier"],
              ["A real estate, drone or listing video business", "Neither, see below", "No drive-time pricing, scheduling or listing delivery"],
            ]}
          />
          <p>
            Both are mature tools, and either will run a session business well. Our full lists of{" "}
            <BlogLink slug="honeybook-alternatives">HoneyBook alternatives</BlogLink> and{" "}
            <BlogLink slug="dubsado-alternatives">Dubsado alternatives</BlogLink> cover the other options if neither feels right.
          </p>
        </>
      ),
    },
    {
      id: "listing-work",
      title: "Why don't HoneyBook or Dubsado fit real estate and drone work?",
      tocLabel: "When neither fits",
      body: () => (
        <>
          <p>
            HoneyBook and Dubsado were designed around a session: one client, one event date, one contract, one gallery. Real
            estate and drone work has a different shape, and the gaps show up every day:
          </p>
          <ul>
            <li>
              <strong>The client is a repeat agent, the job is an address.</strong> A busy agent books you again and again. You
              want every property they have sent you, what each one earned and what is still unpaid, on one record.
            </li>
            <li>
              <strong>Price depends on distance.</strong> A listing 45 minutes away should cost more than one across town.
              Neither tool lists travel fees from driving distance on the pages we checked, so you add them by hand. Our guide to{" "}
              <BlogLink slug="travel-fee-based-on-drive-time">travel fees based on drive time</BlogLink> explains why miles on a
              map aren&apos;t enough.
            </li>
            <li>
              <strong>The schedule is a route.</strong> Three or four <SiteLink href="/tools/shoots-per-day-calculator">shoots a day</SiteLink> only work if each slot accounts for the drive
              from the last address. A scheduler that only checks your calendar will happily book two homes 50 minutes apart
              back to back.
            </li>
            <li>
              <strong>Delivery has MLS rules.</strong> Agents need MLS-size photos, full-size files for print, listing video they
              can review and approve, and often a tour link or a property website. A wedding gallery doesn&apos;t cover that.
            </li>
            <li>
              <strong>Agents won&apos;t create accounts.</strong> A busy listing agent wants one link that opens the order, the
              invoice and the photos, with no password.
            </li>
          </ul>
          <p>
            I ran into this myself with my real estate and drone business on the Gulf Coast of Alabama. What set my business
            apart was a free instant quote on my website, and what embarrassed me was sending agents a Google Drive folder. That
            mismatch is why I started building ShootPortal.
          </p>
        </>
      ),
    },
    {
      id: "shootportal",
      title: "How does ShootPortal compare for listing photographers?",
      tocLabel: "ShootPortal compared",
      body: (ctx) => (
        <>
          <p>
            ShootPortal is one plan{ctx.studioMonthly ? <> at {ctx.studioMonthly} a month</> : null} with every feature and
            unlimited staff accounts. Here it is next to the two session tools, on the jobs a listing business does:
          </p>
          <ComparisonTable
            caption="ShootPortal, HoneyBook and Dubsado on real estate and drone jobs"
            columns={["Job", "ShootPortal", "HoneyBook", "Dubsado"]}
            highlightColumn={1}
            rows={[
              ["Instant estimate on your website", <Yes key="a1">From your prices, with travel fee</Yes>, "Lead forms", "Lead forms"],
              ["Travel fee from driving distance", <Yes key="b1">Google route data</Yes>, <No key="b2" />, <No key="b3" />],
              ["Booking that checks drive time", <Yes key="c1">Instant Booking</Yes>, <No key="c2">Calendar availability</No>, <No key="c3">Calendar availability</No>],
              ["Deposit invoice on approval", <Yes key="d1">Automatic</Yes>, <Yes key="d2" />, <Yes key="d3" />],
              ["MLS-size and full-size downloads", <Yes key="e1">2048px and originals, ZIP</Yes>, "Gallery downloads", <No key="e3">Separate tool</No>],
              ["Downloads locked until paid", <Yes key="f1" />, "Not stated", <No key="f3">Separate tool</No>],
              ["Time-stamped video review", <Yes key="g1" />, <No key="g2" />, <No key="g3" />],
              ["Property website per listing", <Yes key="h1">Six designs</Yes>, <No key="h2" />, <No key="h3" />],
              ["Contract templates", <No key="i1">E-sign your own PDFs</No>, <Yes key="i2" />, <Yes key="i3" />],
              ["Questionnaires and forms builder", <No key="j1" />, <Yes key="j2" />, <Yes key="j3" />],
              ["SMS reminders", <No key="k1">Email only</No>, <Yes key="k2" />, <No key="k3" />],
              ["Accounting sync", <No key="l1">CSV exports only</No>, <Yes key="l2">QuickBooks Online</Yes>, <Yes key="l3">Premier</Yes>],
              ["Native mobile app", <No key="m1">Installs from the browser</No>, <Yes key="m2" />, <Yes key="m3" />],
            ]}
            note="HoneyBook and Dubsado columns reflect their own pricing and information pages on 2026-12-16; a dash or No means the feature isn't listed there."
          />
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: the official proposal a client approves in the portal, with line items and deposit terms.">
            <AppScreen view="portal-proposal" />
          </Figure>
          <p>
            In practice the flow looks like this. An agent fills in the Book a Shoot form on your website, address lookup and
            all, and sees a preliminary estimate from your prices with a travel fee from the drive. With Instant Booking on, they
            pick an open time that already allows for your other shoots and the drive between them. You send an official
            proposal, they approve it in the branded portal with no account, and the deposit or full invoice is created right
            then. Payments go to your own Stripe account and ShootPortal takes 0% of them. When you upload the photos, the agent
            downloads MLS-size or full-size files, comments on the listing video at exact timestamps, and can get a property
            website built from the same project.
          </p>
          <ProductCallout
            title="Quote, book and deliver listing shoots from one project, priced from the real drive"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              Your website quotes each address with a travel fee from Google route data, Instant Booking offers only times that
              fit the drive, and delivery unlocks when the invoice is paid. Agents never create an account.
            </p>
          </ProductCallout>
          <BestFitPanel
            heading="When ShootPortal is the better third option"
            fits={[
              { who: "Real estate photographers", why: "Repeat agents, per-address history, MLS-size delivery and property websites." },
              { who: "Drone pilots", why: "Travel priced from the drive and booking that checks drive time between sites." },
              { who: "Listing videographers", why: "Time-stamped client comments, new versions and approval on the same project." },
              { who: "Small teams", why: "Unlimited staff accounts with permissions, on one plan." },
            ]}
            notFor={[
              "You need contract templates or client questionnaires: HoneyBook or Dubsado do this better.",
              "You want SMS reminders or a native phone app.",
              "You need QuickBooks or Xero sync, sales tax lines or currencies other than US dollars.",
            ]}
          />
          <p>
            See <SiteLink href="/compare/honeybook">ShootPortal vs HoneyBook</SiteLink> and{" "}
            <SiteLink href="/compare/dubsado">ShootPortal vs Dubsado</SiteLink> for line-by-line comparisons, or the full{" "}
            <SiteLink href="/photography-business-management-software">photography business management software</SiteLink>{" "}
            page for everything ShootPortal does.
          </p>
        </>
      ),
    },
    {
      id: "how-to-choose",
      title: "How do I choose in one afternoon?",
      tocLabel: "How to choose",
      body: () => (
        <>
          <p>Every option has a free trial with no card, so test them on a real job instead of reading feature lists:</p>
          <Steps
            items={[
              {
                title: "Write down your last five jobs",
                body: (
                  <p>
                    Note the client type, how they found you, how you priced travel, how you delivered and how long payment took.
                    If most are weddings and portraits, start with HoneyBook or Dubsado. If most are listings or aerial jobs, start
                    with a tool built for addresses.
                  </p>
                ),
              },
              {
                title: "Rebuild one job end to end",
                body: (
                  <p>
                    Inquiry, quote, contract or proposal, deposit, scheduling, delivery and final payment. Time how long setup takes
                    and note every step you still do by hand.
                  </p>
                ),
              },
              {
                title: "Be the client",
                body: (
                  <p>
                    Open every client email in a private browser window. Count the clicks, logins and links your client would face.
                    Agents and couples both notice.
                  </p>
                ),
              },
              {
                title: "Price a full year",
                body: (
                  <p>
                    Add the plan you would really need, extra users or brands, a separate gallery or delivery tool, and processing
                    fees on a typical month of invoices.
                  </p>
                ),
              },
              {
                title: "Check the deal-breakers",
                body: (
                  <p>
                    Contract templates, SMS, accounting sync, mobile app, travel pricing, MLS delivery. Cross off any tool missing one
                    you can&apos;t work without.
                  </p>
                ),
              },
            ]}
          />
          <Callout tone="note" title="Prices and features change">
            <p>
              Everything here was checked on the vendors&apos; own pages on 2026-12-16. Promotions in particular come and go, so
              confirm the price on the checkout page before you commit to an annual plan.
            </p>
          </Callout>
          <p>
            For a wider view of the category, our <BlogLink slug="best-photography-crm-software">best CRM for real estate photographers</BlogLink>{" "}
            guide compares ten tools, including both of these.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is HoneyBook or Dubsado cheaper?",
      answerText:
        "For the plan most photographers need, they are close: HoneyBook Essentials lists at $59 a month and Dubsado Premier at $55 a month. Dubsado gets cheaper for teams because it includes three extra users at no charge, while HoneyBook Essentials stops at two team members. Processing fees are extra on both.",
      answer: (
        <p>
          For the plan most photographers need, they are close: HoneyBook Essentials lists at $59 a month and Dubsado Premier at
          $55 a month. Dubsado gets cheaper for teams because it includes three extra users at no charge, while HoneyBook
          Essentials stops at two team members. Processing fees are extra on both.
        </p>
      ),
    },
    {
      question: "Which is easier to learn, HoneyBook or Dubsado?",
      answerText:
        "HoneyBook is generally faster to set up because its templates and automations are simpler. Dubsado's workflows offer more control but take longer to build, and Dubsado's own help center recommends testing proposals as a fake client before sending them.",
      answer: (
        <p>
          HoneyBook is generally faster to set up because its templates and automations are simpler. Dubsado&apos;s workflows
          offer more control but take longer to build, and Dubsado&apos;s own help center recommends testing proposals as a fake
          client before sending them.
        </p>
      ),
    },
    {
      question: "Does Dubsado have photo galleries like HoneyBook?",
      answerText:
        "No. Dubsado says it does not include built-in gallery delivery, so photographers pair it with a gallery platform such as Pic-Time, Pixieset or ShootProof. HoneyBook added built-in galleries in July 2026.",
      answer: (
        <p>
          No. Dubsado says it does not include built-in gallery delivery, so photographers pair it with a gallery platform such
          as Pic-Time, Pixieset or ShootProof. HoneyBook added built-in galleries in July 2026.
        </p>
      ),
    },
    {
      question: "Can real estate photographers use HoneyBook or Dubsado?",
      answerText:
        "Yes, and many do, but you will handle travel fees, drive-time scheduling, MLS-size delivery and video review outside the tool or by hand. If most of your work is listings or drone jobs, a tool built around agents and addresses saves those steps.",
      answer: (
        <p>
          Yes, and many do, but you will handle travel fees, drive-time scheduling, MLS-size delivery and video review outside
          the tool or by hand. If most of your work is listings or drone jobs, a tool built around agents and addresses saves
          those steps.
        </p>
      ),
    },
    {
      question: "Does ShootPortal have contract templates like HoneyBook and Dubsado?",
      answerText:
        "No. ShootPortal lets you upload your own contract as a PDF, place signature and other fields, and send the client a login-free signing link; the signed copy is saved to the project with a signature certificate. It has no contract templates or questionnaires, which HoneyBook and Dubsado both offer.",
      answer: (
        <p>
          No. ShootPortal lets you upload your own contract as a PDF, place signature and other fields, and send the client a
          login-free signing link; the signed copy is saved to the project with a signature certificate. It has no contract
          templates or questionnaires, which HoneyBook and Dubsado both offer.
        </p>
      ),
    },
  ],
  related: ["honeybook-alternatives", "dubsado-alternatives", "best-photography-crm-software"],
  cta: {
    title: "Run listing shoots from quote to paid delivery",
    body: "Instant estimates with travel priced from the real drive, booking that checks drive time, and MLS-ready delivery that unlocks when the agent pays.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

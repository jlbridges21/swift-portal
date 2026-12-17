import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  KeyTakeaways,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

const HB_AI = "https://www.honeybook.com/product/ai";
const HB_RESPONSIBLE = "https://www.honeybook.com/lp/responsible-ai";
const HB_PRICING = "https://www.honeybook.com/pricing";
const DUB_PRICING = "https://www.dubsado.com/pricing";
const DUB_INFO = "https://www.dubsado.com/llm-info";
const DUB_NOTETAKER = "https://help.dubsado.com/en/articles/15453877-notetaker";
const DUB_MCP = "https://help.dubsado.com/en/articles/18440676-connect-dubsado-to-claude-and-chatgpt";
const SN_PRICING = "https://www.studioninja.co/pricing/";
const SN_AFTERSHOOT = "https://www.studioninja.co/aftershoot/";
const HATS_PRICING = "https://17hats.com/pricing";
const PIX_EDITOR = "https://pixieset.com/photo-editor/";
const PIX_SM = "https://pixieset.com/pricing-studio-manager/";
const QBO_PRICING = "https://quickbooks.intuit.com/pricing/";

export const article: BlogArticle = {
  slug: "ai-crm-for-photographers",
  title: "AI CRM for Photographers: What the AI Actually Does, and What Is Just Automation",
  seoTitle: "AI CRM for Photographers: What It Does vs. Automation",
  description:
    "HoneyBook's AI drafts replies, summarizes projects and flags likely bookings; most photography CRMs run on rules. See which tools have AI and what to check.",
  excerpt:
    "Most \"AI\" in photography CRMs today means drafting emails, summarizing meetings and projects, and flagging leads likely to book. The automation that saves photographers the most time still runs on rules. We list which CRMs market AI features, based on their own pages, what to check before you trust one with client data, and where rule-based automation is the better tool.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  updatedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "ai crm for photographers",
  secondaryKeywords: [
    "photography crm with ai",
    "ai for photography business",
    "ai client management for photographers",
    "honeybook ai",
    "dubsado ai",
    "ai email assistant for photographers",
    "photography crm automation",
  ],
  readingMinutes: 12,
  cover: {
    variant: "automation",
    tint: "teal",
    label: "AI vs. Automation",
    alt: "Illustration of connected workflow steps running on their own, on a teal background",
  },
  disclosure: true,
  quickAnswer: {
    heading: "Quick answer",
    points: [
      <>
        <strong>What AI does in photography CRMs today:</strong> drafts email replies, summarizes projects, email threads
        and meetings, flags leads likely to book, and answers questions about your account in a chat.
      </>,
      <>
        <strong>Who markets it:</strong> HoneyBook has the broadest AI feature set on its official pages. Dubsado lists
        AI email-thread summaries, a meeting Notetaker in Labs and a connector for outside AI assistants. Studio Ninja,
        17hats and Pixieset Studio Manager don&apos;t list AI CRM features.
      </>,
      <>
        <strong>What still saves the most time:</strong> rule-based automation. When the client approves, send the
        payment link; when they pay, unlock the downloads. Rules do the same thing every time.
      </>,
      <>
        <strong>Before you turn AI on:</strong> check what client data it reads, whether you approve messages before
        they send, and whether you can switch it off.
      </>,
    ],
  },
  intro: (ctx) => (
    <>
      <p>
        An <strong>AI CRM for photographers</strong> is client management software that uses AI models to write and
        summarize things for you: it drafts email replies, condenses a project or a call into a few lines, and flags
        inquiries likely to book. Most of the time-saving in a photography CRM still comes from rule-based automation,
        such as <BlogLink slug="payment-link-when-quote-approved">sending the payment link</BlogLink> when a proposal is approved, which needs no AI at all.
      </p>
      <p>
        That distinction matters when you&apos;re choosing software, because &quot;AI&quot; is now on many pricing pages
        and it can mean very different things. This guide separates the two, lists which photography CRMs market AI
        features (from their own official pages, checked December 16, 2026), and covers the accuracy and privacy
        questions to ask before an AI tool reads your client inbox.
      </p>
      <p>
        ShootPortal is our product, so this post carries a disclosure. Its automations are rule-based, and we say so
        below.
        {ctx.trialDays > 0 ? <> You can test them yourself with a {ctx.trialDays}-day free trial.</> : null}
      </p>
    </>
  ),
  sections: [
    {
      id: "ai-vs-automation",
      title: "What is the difference between AI and automation in a CRM?",
      tocLabel: "AI vs. automation",
      body: () => (
        <>
          <p>
            Automation follows a rule you set: when X happens, do Y. It does exactly the same thing every time, and you
            can predict its output before it runs. AI (in practice, a large language model or a predictive model)
            produces something new each time: a draft reply, a summary, a score. It can handle messy input, like a
            rambling inquiry email, but its output can be wrong, and you usually need to read it before it reaches a
            client.
          </p>
          <ComparisonTable
            caption="Rule-based automation vs. AI features in a photography CRM"
            columns={["Job", "Rule-based automation", "AI feature", "Which fits better"]}
            rows={[
              ["Send a payment link when a proposal is approved", "Yes, every time", "Not needed", "Automation"],
              ["Remind a client about an unpaid balance", "Yes, on a set schedule", "Can draft a softer wording", "Automation, with your template"],
              ["Unlock downloads when the client pays", "Yes", "Not needed", "Automation"],
              ["Reply to a new inquiry", "A fixed template", "A personalized draft from the inquiry text", "AI draft, read before sending"],
              ["Recap a long email thread or a call", "Not possible", "Summary and next steps", "AI"],
              ["Decide which leads to call first", "Sort by date or budget field", "Predicted likelihood to book", "Either; AI needs lots of history"],
              ["Answer \"what did I charge this agent last time?\"", "Search the client record", "Ask a chat assistant", "Either, if the record is complete"],
            ]}
            note="Our summary of how the two approaches differ. Individual products vary; check each vendor's documentation."
          />
          <p>
            For a booking-and-delivery business, most of the admin is the first kind: the same steps on every job.
            Our guide to{" "}
            <BlogLink slug="real-estate-photography-automation">real estate photography automation</BlogLink> walks
            through which steps to automate first. AI helps most with the second kind: writing, reading and
            summarizing.
          </p>
          <p>
            If you&apos;re new to the term, our glossary entry on{" "}
            <SiteLink href="/glossary#crm">what a CRM is</SiteLink> covers the basics: one record per client with their
            jobs, messages and payments.
          </p>
        </>
      ),
    },
    {
      id: "which-crms-have-ai",
      title: "Which photography CRMs have AI features?",
      tocLabel: "Which CRMs have AI",
      body: () => (
        <>
          <p>
            We checked each vendor&apos;s official pages on December 16, 2026 and list only what they state. &quot;Not
            listed&quot; means we didn&apos;t find an AI CRM feature on their site, not that one can&apos;t exist.
          </p>
          <ComparisonTable
            caption="AI features listed on official pages of photography CRMs (checked December 16, 2026)"
            columns={["CRM", "AI features it lists", "Rule-based automation", "Source"]}
            rows={[
              [
                "HoneyBook",
                "Drafted email replies, project and meeting summaries, meeting notes, predictive lead alerts, a daily priority list, AI chat, lead enrichment, follow-up suggestions",
                "Yes, on Essentials and Premium",
                <Ext key="hb" href={HB_AI}>HoneyBook AI page</Ext>,
              ],
              [
                "Dubsado",
                "AI-generated email thread summaries; Notetaker (recordings, transcripts, summaries) in Labs; a connector for Claude, ChatGPT and other assistants",
                "Workflows on Premier",
                <Ext key="db" href={DUB_INFO}>Dubsado AI information</Ext>,
              ],
              [
                "Studio Ninja",
                "No AI CRM features listed; promotes Aftershoot, a separate AI culling and editing partner",
                "Workflow automation on Pro and Master",
                <Ext key="sn" href={SN_PRICING}>Studio Ninja pricing</Ext>,
              ],
              ["17hats", "Not listed on its pricing page", "Workflows on Premier", <Ext key="17" href={HATS_PRICING}>17hats pricing</Ext>],
              [
                "Pixieset Studio Manager",
                "Not listed for Studio Manager; Pixieset's separate Photo Editor uses AI for culling and editing",
                "Payment and document reminders on Plus",
                <Ext key="px" href={PIX_SM}>Pixieset Studio Manager pricing</Ext>,
              ],
              [
                "ShootPortal (ours)",
                "None",
                "Yes: emails, payment links, deposits, receipts, reminders, Delivered on payment",
                <SiteLink key="sp" href="/real-estate-photography-workflow-software">Workflow software page</SiteLink>,
              ],
            ]}
            note="Plan names and inclusions are from each vendor's pricing page. AI features can be in beta, limited by region or plan, or change quickly; check the linked page before you buy."
          />

          <h3>HoneyBook</h3>
          <p>
            HoneyBook has the broadest AI story of the photography CRMs. Its{" "}
            <Ext href={HB_AI}>AI product page</Ext> lists drafted email replies &quot;based on your tone, industry, and
            context&quot;, meeting notes, project summaries for meeting prep, predictive alerts when a lead is likely to
            book or pick a high-value service, a daily action plan, AI chat, lead enrichment (contact details and social
            links for new leads) and follow-up suggestions. The page says AI availability is limited to the U.S.,
            Canada, the UK and Australia, and doesn&apos;t say which plans include each feature. HoneyBook&apos;s{" "}
            <Ext href={HB_PRICING}>pricing page</Ext> shows <BlogLink slug="honeybook-pricing">AI on every plan</BlogLink>, and advertises a 30-day free trial with no
            card.
          </p>
          <p>
            Its <Ext href={HB_RESPONSIBLE}>responsible AI page</Ext> says the AI won&apos;t take action without you,
            that you can edit or discard outputs, and that AI can be turned off in company settings. HoneyBook is a
            strong pick if you want AI writing help built into a session-style workflow of proposals, contracts and
            payment plans.
          </p>

          <h3>Dubsado</h3>
          <p>
            Dubsado&apos;s <Ext href={DUB_INFO}>official AI information page</Ext> lists AI-generated email thread
            summaries. Its <Ext href={DUB_NOTETAKER}>Notetaker</Ext> joins video calls and produces a recording,
            transcript and an AI summary with suggested next steps; it&apos;s in Labs, so treat it as early. Dubsado
            also documents a way to{" "}
            <Ext href={DUB_MCP}>connect your account to Claude, ChatGPT and other assistants</Ext>, which lets an outside
            AI tool read and act on your Dubsado data. Plans are Starter ($35/month or $335/year) and Premier
            ($55/month or $525/year), with workflows on Premier, per its{" "}
            <Ext href={DUB_PRICING}>pricing page</Ext>.
          </p>

          <h3>Studio Ninja, 17hats and Pixieset</h3>
          <p>
            None of these list AI features for client management on their pricing pages. Studio Ninja&apos;s strength
            is rule-based workflow automation (on Pro at $27/month and Master at $40/month; Starter at $16/month
            doesn&apos;t include it), and it promotes{" "}
            <Ext href={SN_AFTERSHOOT}>Aftershoot</Ext>, a separate AI tool for culling and editing. 17hats lists quote
            templates, invoicing and bookkeeping reports, but no AI. Pixieset puts its AI in a separate{" "}
            <Ext href={PIX_EDITOR}>Photo Editor</Ext> that groups similar shots, flags closed eyes and blur, and learns
            your editing style. That&apos;s <BlogLink slug="ai-real-estate-photo-editing">AI for images</BlogLink>, not for clients.
          </p>
          <Callout tone="note" title="What about your accounting software?">
            <p>
              Accounting tools are adding AI faster than photography CRMs. QuickBooks lists AI categorization and other
              AI features on its paid plans (<Ext href={QBO_PRICING}>QuickBooks pricing</Ext>). Our guide to{" "}
              <BlogLink slug="photography-accounting-software">photography accounting software</BlogLink> covers that
              side.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "where-ai-helps",
      title: "Where does AI actually help a photography business?",
      tocLabel: "Where AI helps",
      body: () => (
        <>
          <p>
            AI is worth having where the input is unstructured text and the output is a draft you&apos;ll read anyway.
            That covers four jobs well.
          </p>
          <ul>
            <li>
              <strong>First replies to new inquiries.</strong> A draft that picks up the date, location and services
              from a long email saves typing, especially for wedding and event inquiries that arrive as paragraphs.
            </li>
            <li>
              <strong>Summaries before a call.</strong> A recap of a 30-message thread is useful before a consult with a
              brokerage or a commercial client.
            </li>
            <li>
              <strong>Meeting notes.</strong> If you run video consults, a transcript and action list beats notes typed
              while you talk.
            </li>
            <li>
              <strong>Lead prioritization at volume.</strong> Predictive scoring needs a lot of past inquiries to learn
              from. If you get a handful of inquiries a week, your own judgment is probably as good.
            </li>
          </ul>
          <p>
            A concrete example: a commercial client sends a long email about a drone shoot for three properties, with
            dates, access notes and a question about <BlogLink slug="real-estate-photo-copyright">usage rights</BlogLink>. An AI draft can pull those details into a tidy
            reply and a checklist. You still decide the price, confirm the dates against your calendar and answer the
            usage question yourself, because those are commitments, not wording.
          </p>
          <h3>Where rules beat AI</h3>
          <p>
            Real estate, drone and video work is mostly repeat business. An agent books, you shoot, they approve and
            pay, and the photos unlock. There&apos;s little to write and nothing to guess: the right behavior is the
            same every time. A payment link that goes out instantly on approval, <BlogLink slug="late-payment-email-templates-photographers">a reminder after 3 days</BlogLink>, and a project
            that moves to Delivered when the payment clears are rules, and rules never hallucinate an amount.
          </p>
          <p>
            Pricing is a rules job too. An estimate should come from your price list and the driving distance, not a
            model&apos;s guess. Our guide to{" "}
            <BlogLink slug="photography-estimate-software">photography estimate software</BlogLink> covers what a quote
            tool should calculate on its own.
          </p>
        </>
      ),
    },
    {
      id: "risks",
      title: "What are the risks of using AI with client data?",
      tocLabel: "Risks",
      body: () => (
        <>
          <p>
            Two risks matter most for a photography business: a confident wrong answer reaching a client, and client
            data going somewhere you didn&apos;t expect.
          </p>
          <h3>Accuracy</h3>
          <p>
            Language models can produce text that sounds right and isn&apos;t: the wrong shoot date, a package you
            don&apos;t sell, or a price from another client&apos;s project. Read every AI draft before it sends, at
            least until you&apos;ve seen how it handles your real inquiries. Never let AI state prices, dates, usage
            rights or cancellation terms without your review.
          </p>
          <h3>Client data and privacy</h3>
          <p>
            An AI feature needs to read your messages, client records and sometimes call recordings to work. Ask where
            that data is processed, whether it is used to train models, and how long it is kept. HoneyBook&apos;s{" "}
            <Ext href={HB_RESPONSIBLE}>responsible AI page</Ext> says it doesn&apos;t use personally identifiable
            information to generate AI outputs and that you can request data removal; it doesn&apos;t say whether
            customer data trains its models. When you connect a CRM to an outside assistant through a connector like
            Dubsado&apos;s, that assistant&apos;s own terms apply to the data it reads.
          </p>
          <p>
            Recording calls has its own rules. Consent requirements for recording vary by state and country, so tell
            clients when a notetaker is on the call. This isn&apos;t legal advice; check the rules where you and your
            clients are.
          </p>
          <h3>Questions to ask before you turn AI on</h3>
          <Steps
            items={[
              { title: "What does it read?", body: "Emails, files, call recordings, payment history? Turn on only the features you need." },
              { title: "Is my client data used for training?", body: "Look for a direct answer in the vendor's AI or privacy page, not a general security statement." },
              { title: "Do I approve before anything sends?", body: "Drafts should wait for you. Automatic AI replies to clients are the riskiest setting." },
              { title: "Can I switch it off per feature?", body: "You may want summaries but not drafted replies." },
              { title: "What happens to recordings and transcripts?", body: "Check how long they're kept and who can see them." },
            ]}
          />
        </>
      ),
    },
    {
      id: "shootportal-ai",
      title: "Does ShootPortal use AI?",
      tocLabel: "Does ShootPortal use AI?",
      body: (ctx) => (
        <>
          <p>
            No. ShootPortal has no AI features in its CRM, emails or pricing. Its automations are rules you turn on:
            client emails at each project step, payment links when a proposal is approved, deposits as a percent or a
            fixed amount, receipts, reminders after 24 hours, 3 days or 7 days, and moving a paid job to Delivered. When
            your own action in the portal triggers a client email, you see a preview and choose whether to send it.
            Even the town pages on your website are written
            from a template library, not by AI.
          </p>
          <Figure caption="Real ShootPortal screen: Workflow Automation settings for payments, proposals, scheduling, deliverables and reminders (demo business).">
            <AppScreen view="automation" />
          </Figure>
          <p>
            For real estate and drone work, that&apos;s a deliberate fit: the client record fills itself in when an
            agent books from your website, estimates come from your prices and the driving distance, and <BlogLink slug="get-paid-before-delivering-real-estate-photos">payment
            unlocks the downloads</BlogLink>. See the{" "}
            <SiteLink href="/real-estate-photography-crm">CRM for real estate photographers</SiteLink> page for how the
            record works, and the{" "}
            <SiteLink href="/real-estate-photography-workflow-software">real estate photography workflow software</SiteLink>{" "}
            page for each automation.
          </p>
          <ProductCallout title="Let the payment link send itself when the agent approves">
            <p>
              Turn on the approval and payment rules once, and every proposal sends its own payment link, collects the
              deposit and unlocks downloads when the balance is paid.
              {ctx.studioMonthly ? <> One plan at {ctx.studioMonthly}/month includes every automation.</> : null}
            </p>
          </ProductCallout>
          <Callout tone="note" title="If AI writing help matters most to you">
            <p>
              HoneyBook is the better fit. ShootPortal won&apos;t draft replies or summarize threads; you write
              messages yourself or use your own <SiteLink href="/resources/photography-email-templates">email templates</SiteLink>.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "how-to-choose",
      title: "How do you choose a photography CRM with AI?",
      tocLabel: "How to choose",
      body: (ctx) => (
        <>
          <p>
            Choose the CRM for the workflow first and the AI second. AI features change every few months; the way a
            CRM handles booking, quotes, payments and delivery is what you live with every day.
          </p>
          <Steps
            items={[
              {
                title: "Count where your admin time goes",
                body: "For a week, note whether it's writing (replies, follow-ups) or repeating steps (sending links, chasing payment, delivering files).",
              },
              {
                title: "Match the tool to that time",
                body: "Writing-heavy session work favors a CRM with AI drafting. Repeat booking-and-delivery work favors strong rule-based automation.",
              },
              {
                title: "Read the vendor's AI and privacy pages",
                body: "Use the five questions above. Skip any AI feature whose data handling you can't find in writing.",
              },
              {
                title: "Test with real inquiries during the trial",
                body: "Paste three real (anonymized) inquiries in and compare the drafts with what you'd send.",
              },
            ]}
          />
          <p>
            For a full side-by-side of CRMs for listing, drone and video work, see our guide to the{" "}
            <BlogLink slug="best-photography-crm-software">best CRM for real estate photographers</BlogLink>.
          </p>
          <KeyTakeaways
            items={[
              <>&quot;AI&quot; in photography CRMs mostly means drafting, summarizing and lead scoring.</>,
              <>HoneyBook lists the most AI features; Dubsado lists summaries, a Notetaker in Labs and an assistant connector.</>,
              <>Rules, not AI, handle payment links, reminders and delivery, and they never invent a price.</>,
              <>Read AI drafts before they reach clients, and check whether client data trains the model.</>,
              <>ShootPortal has no AI features; its automations are rule-based.</>,
            ]}
          />
          <TrialCard
            trialDays={ctx.trialDays}
            title="Run your next listing on rules that never guess"
            body={
              <>
                Send a proposal, let the payment link and deposit go out on approval, and watch the downloads unlock
                when the agent pays.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is there an AI CRM for photographers?",
      answerText:
        "Yes. HoneyBook lists the broadest set of AI features among photography CRMs: drafted replies, project and meeting summaries, predictive lead alerts, AI chat and follow-up suggestions. Dubsado lists AI email-thread summaries, a Notetaker in Labs and a connector for outside AI assistants. Most other photography CRMs rely on rule-based automation.",
      answer: (
        <p>
          Yes. HoneyBook lists the broadest set of AI features among photography CRMs: drafted replies, project and
          meeting summaries, predictive lead alerts, AI chat and follow-up suggestions. Dubsado lists AI email-thread
          summaries, a Notetaker in Labs and a connector for outside AI assistants. Most other photography CRMs rely on
          rule-based automation.
        </p>
      ),
    },
    {
      question: "Does HoneyBook AI send emails without my approval?",
      answerText:
        "HoneyBook's responsible AI page says HoneyBook AI will not take action without you, that you can edit or discard what it produces, and that you can turn AI off in company settings. Check the current settings in your account, because features change.",
      answer: (
        <p>
          HoneyBook&apos;s responsible AI page says HoneyBook AI will not take action without you, that you can edit or
          discard what it produces, and that you can turn AI off in company settings. Check the current settings in
          your account, because features change.
        </p>
      ),
    },
    {
      question: "Does ShootPortal have AI features?",
      answerText:
        "No. ShootPortal's automations are rule-based: client emails, payment links on approval, deposits, receipts, reminders and moving a paid job to Delivered happen on their own, and when your own action triggers a client email you preview it before it sends. It doesn't draft replies or summarize threads.",
      answer: (
        <p>
          No. ShootPortal&apos;s automations are rule-based: client emails, payment links on approval, deposits,
          receipts, reminders and moving a paid job to Delivered happen on their own, and when your own action
          triggers a client email you preview it before it sends. It doesn&apos;t draft replies or summarize threads.
        </p>
      ),
    },
    {
      question: "Is it safe to let AI read my client emails?",
      answerText:
        "It depends on the vendor. Check whether client data is used to train models, where it's processed, how long recordings and transcripts are kept, and whether you approve drafts before they send. If you connect your CRM to an outside AI assistant, that assistant's terms apply to the data it reads.",
      answer: (
        <p>
          It depends on the vendor. Check whether client data is used to train models, where it&apos;s processed, how
          long recordings and transcripts are kept, and whether you approve drafts before they send. If you connect
          your CRM to an outside AI assistant, that assistant&apos;s terms apply to the data it reads.
        </p>
      ),
    },
    {
      question: "Do I need AI in my photography CRM?",
      answerText:
        "Not necessarily. If most of your admin is writing replies to long inquiries, AI drafting helps. If it's repeat steps like sending payment links, chasing balances and delivering files, rule-based automation saves more time and does the same thing every time.",
      answer: (
        <p>
          Not necessarily. If most of your admin is writing replies to long inquiries, AI drafting helps. If it&apos;s
          repeat steps like sending payment links, chasing balances and delivering files, rule-based automation saves
          more time and does the same thing every time.
        </p>
      ),
    },
  ],
  related: ["best-photography-crm-software", "real-estate-photography-automation", "photography-estimate-software"],
  cta: {
    title: "Automations that follow your rules, every job",
    body: "Payment links on approval, deposits, reminders, and downloads that unlock when the client pays. No AI guessing, no per-job fees, and clients never need an account.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

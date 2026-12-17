import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, Figure, SiteLink } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { CrmRecordDiagram } from "@/components/blog/diagrams";
import { AppScreen } from "@/components/blog/app-screen";

const STRIPE_PRICING = "https://stripe.com/pricing";
const CFR_107_12 = "https://www.law.cornell.edu/cfr/text/14/107.12";

export const article: BlogArticle = {
  slug: "photography-crm-features",
  title: "Photography CRM features: 15 things a real estate or drone business needs",
  seoTitle: "Photography CRM features: 15 a real estate business needs",
  description:
    "Stripe charges 2.9% + 30¢ per U.S. card payment, so a photography CRM should collect payment, not just track it. Use this 15-feature checklist to choose.",
  excerpt:
    "Most CRMs were built for wedding and portrait studios: inquiries, contracts and questionnaires. Real estate and drone work runs on repeat agents, addresses, drive time, fast delivery and getting paid before the download. Here are the 15 features that matter, what to test in a trial, and how ShootPortal covers each one, including what it doesn't do.",
  category: "client-management",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-13",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "photography crm features",
  secondaryKeywords: [
    "what to look for in a photography crm",
    "real estate photography crm features",
    "drone business crm",
    "photography crm checklist",
    "crm for real estate photographers",
    "photography client management features",
    "best features in photography crm",
  ],
  readingMinutes: 8,
  cover: {
    variant: "crm",
    tint: "indigo",
    label: "Checklist",
    alt: "Illustration of client contact cards on an indigo background",
  },
  quickAnswer: {
    heading: "Which photography CRM features matter most for listing and drone work?",
    points: [
      <>
        <strong>A client record that holds properties and money:</strong> every address shot, lifetime revenue and the
        open balance.
      </>,
      <>
        <strong>Intake that quotes itself:</strong> a request form with your services, an instant estimate and travel
        priced from the real drive.
      </>,
      <>
        <strong>Scheduling with drive time,</strong> so a booked shoot is a shoot you can reach.
      </>,
      <>
        <strong>Delivery inside the CRM:</strong> a branded portal, review comments, and downloads that unlock when the
        invoice is paid.
      </>,
      <>
        <strong>Team permissions</strong> so photographers and pilots see their jobs, not your money.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The <strong>photography CRM features</strong> a real estate or drone business needs are the ones that run the
        whole job: intake, quoting with travel, scheduling around drive time, delivery, payment and repeat clients. A
        contact list with reminders is not enough when the same agents order every week and each order is a new
        address.
      </p>
      <p>
        Most photography CRMs grew up serving weddings and portraits, where one client books once and signs a long
        contract. Listing work is the opposite: many small, fast, repeat jobs. Use the 15 features below as a
        checklist while you trial tools. For each one we name what to test and how ShootPortal handles it, including the
        places it falls short.
      </p>
    </>
  ),
  sections: [
    {
      id: "why-different",
      title: "Why do real estate and drone businesses need different CRM features?",
      tocLabel: "Why listing work is different",
      body: () => (
        <>
          <p>Three things change the requirements:</p>
          <ul>
            <li>
              <strong>The unit of work is a property, not a person.</strong> An agent may send you 40 addresses a year,
              and you need to find last spring&apos;s shoot at 12 Gulf Shore Drive in seconds.
            </li>
            <li>
              <strong>Speed is the product.</strong> Agents want to book online, get photos fast and pay from a link.
              Every manual handoff costs a day.
            </li>
            <li>
              <strong>Drone work adds rules.</strong> Under federal rules, nobody may fly a small drone commercially
              unless they hold a{" "}
              <Ext href={CFR_107_12}>remote pilot certificate with a small UAS rating</Ext> or fly under the direct
              supervision of someone who does. Your CRM should only assign aerial jobs to people you have qualified for
              them.
            </li>
          </ul>
          <p>
            If you want the product shortlist rather than the feature list, read our{" "}
            <BlogLink slug="best-photography-crm-software">best photography CRM software comparison</BlogLink>. If you
            are not ready to pay for anything, start with{" "}
            <BlogLink slug="free-crm-for-photographers">a free CRM for photographers</BlogLink> and come back to this
            list when you outgrow it.
          </p>
        </>
      ),
    },
    {
      id: "checklist",
      title: "What are the 15 photography CRM features to look for?",
      tocLabel: "The 15 features",
      body: () => (
        <>
          <ComparisonTable
            caption="15 photography CRM features for real estate and drone businesses, and how ShootPortal covers each"
            columns={["#", "Feature", "What to test in a trial", "In ShootPortal"]}
            rows={[
              ["1", "Client record", "Company, notes and where the client came from", "Yes. Company is a text field, not a separate brokerage record"],
              ["2", "Property history", "Every address shot for a client, with dates", "Yes, with project count and revenue per property"],
              ["3", "Money per client", "Lifetime revenue and open balance on the record", "Yes, hidden from staff without money permission"],
              ["4", "Job pipeline", "Clear stages from request to delivered", "8 fixed stages; you can't rename or add stages"],
              ["5", "Request form intake", "A form that creates the client and the job", "Yes, no client account needed"],
              ["6", "Instant estimate with travel", "Prices from your catalog plus a travel line", "Yes, travel from Google Routes driving miles"],
              ["7", "Proposals, deposits, e-sign", "Online approval, deposit, signed agreement", "Yes; e-sign works on PDFs you upload, no contract templates"],
              ["8", "Drive-time scheduling", "Open times that account for the drive between shoots", "Yes, plus Google Calendar and Outlook"],
              ["9", "Client portal", "Clients open their project without a password", "Yes, from a one-click link in each email"],
              ["10", "Delivery and pay-to-unlock", "Previews now, downloads after payment", "Yes, with MLS-size and full-size downloads"],
              ["11", "Review and approval", "Comments per photo and timestamped video comments", "Yes"],
              ["12", "Messages", "One thread per client with history", "Yes, text only, no attachments"],
              ["13", "Automated client emails", "Editable emails at each step", "Yes, 10 editable templates; no SMS"],
              ["14", "Team permissions", "Staff see assigned jobs, not your money", "Yes, unlimited staff accounts"],
              ["15", "Import and reporting", "Bring your client list; see revenue by period", "CSV import up to 500 rows; revenue dashboard"],
            ]}
            note="ShootPortal facts are from the product as of December 2026. Test each row in any tool's free trial with a real job."
          />
          <Figure caption="The layers of a client record for a media business: contact, properties, projects, timeline and money.">
            <CrmRecordDiagram />
          </Figure>
        </>
      ),
    },
    {
      id: "records",
      title: "Which features keep client records useful? (1 to 4)",
      tocLabel: "Records and pipeline",
      body: () => (
        <>
          <p>
            <strong>1. Client record.</strong> Name, email, phone, company and notes are the floor. Add the referral
            source so you know whether your website, a brokerage pitch or another agent sent them. In ShootPortal the
            company is free text on the client, so you can type the brokerage, but there is no separate brokerage record
            that groups agents.
          </p>
          <p>
            <strong>2. Property history.</strong> This is the feature wedding CRMs lack. When an agent relists a home,
            you want the earlier shoot, the services and what they paid. ShootPortal lists each property on the client
            profile with its project count, last project date and revenue. Each property belongs to one client.
          </p>
          <p>
            <strong>3. Money on the record.</strong> Lifetime revenue, the open balance and average project value tell
            you who your best agents are and who owes you. Staff only see these if you give them money permission.
          </p>
          <p>
            <strong>4. Pipeline.</strong> You want to see every job by stage at a glance. ShootPortal uses 8 fixed
            stages, from New Request to Delivered, each with a separate label your client sees (for example
            &quot;Review Your Deliverables&quot;). If you want to design your own stages, tools like HoneyBook and
            Dubsado are more flexible; see <BlogLink slug="honeybook-vs-dubsado">HoneyBook vs Dubsado</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "booking",
      title: "Which features turn an inquiry into a booked shoot? (5 to 8)",
      tocLabel: "Intake to booking",
      body: () => (
        <>
          <p>
            <strong>5. Request form.</strong> The form should create the client and the job in one go, with address
            lookup and your service list. Agents should never need an account to order. A printable fallback helps too:
            our <SiteLink href="/resources/real-estate-photography-order-form">real estate photography order form</SiteLink>{" "}
            lists the fields worth asking for.
          </p>
          <p>
            <strong>6. Instant estimate with travel.</strong> The agent sees a price right away, built from your catalog.
            Travel should come from the real drive, not ZIP codes; see{" "}
            <BlogLink slug="travel-fee-based-on-drive-time">travel fees based on the real drive</BlogLink>.
          </p>
          <p>
            <strong>7. Proposals, deposits and signatures.</strong> Bigger jobs need an official proposal the client
            approves online, with a deposit collected right after approval. Online payments run through a processor:
            Stripe&apos;s standard U.S. rate is <Ext href={STRIPE_PRICING}>2.9% + 30¢ per successful domestic card payment
            and 0.8% for ACH Direct Debit, capped at $5</Ext>. ShootPortal creates the deposit or full invoice
            automatically when the proposal is approved, and can e-sign a PDF you upload with a login-free link. It has
            no contract templates, so bring your own agreement; our{" "}
            <BlogLink slug="photography-contract-template">photography contract template</BlogLink> is a start.
          </p>
          <p>
            <strong>8. Drive-time scheduling.</strong> A calendar that lets an agent book 10 a.m. across town when you
            finish at 9:55 is a liability. ShootPortal&apos;s Instant Booking only offers times that fit your working
            hours, buffers, existing shoots, calendar busy times and the drive from the previous shoot.
          </p>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: open times offered to a client after the instant estimate.">
            <AppScreen view="booking-times" />
          </Figure>
        </>
      ),
    },
    {
      id: "delivery",
      title: "Which features handle delivery and payment? (9 to 13)",
      tocLabel: "Delivery and payment",
      body: () => (
        <>
          <p>
            <strong>9. Client portal.</strong> Each project email should open the client&apos;s project already signed
            in. In ShootPortal that link works for 45 days and opens only that client&apos;s project; a password is
            optional.
          </p>
          <p>
            <strong>10. Delivery and pay-to-unlock.</strong> If the CRM can&apos;t deliver, you are back to Dropbox
            links and chasing invoices. ShootPortal shows previews right away and can hold full-resolution downloads
            until the project is delivered, which happens automatically when the balance is paid online. Agents choose
            MLS-size (fit in 2048 px) or full-size files. The full method is in{" "}
            <BlogLink slug="get-paid-before-delivering-real-estate-photos">getting paid before you deliver</BlogLink>.
          </p>
          <p>
            <strong>11. Review and approval.</strong> Clients comment on each photo, approve or reject it, and leave
            timestamped comments on video, so revisions don&apos;t live in text messages.
          </p>
          <p>
            <strong>12. Messages.</strong> One thread per client keeps the history in one place. ShootPortal messages
            can be tagged to a project but are text only, with no file attachments.
          </p>
          <p>
            <strong>13. Automated client emails.</strong> ShootPortal has 10 editable email templates, from the request
            confirmation to &quot;deliverables ready&quot; and the payment receipt. Emails triggered by your own actions
            show a preview first. There is no SMS. For wording, borrow from our{" "}
            <SiteLink href="/resources/photography-email-templates">photography email templates</SiteLink>.
          </p>
          <ProductCallout title="Run every agent, address and invoice from one client record">
            <p>
              ShootPortal&apos;s client CRM holds each agent&apos;s properties, projects, balance and messages, and the
              same record drives booking, delivery and payment. See the{" "}
              <SiteLink href="/real-estate-photography-crm">CRM for real estate photographers</SiteLink>.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "team",
      title: "Which features matter once you add a team? (14 and 15)",
      tocLabel: "Team and reporting",
      body: (ctx) => (
        <>
          <p>
            <strong>14. Team permissions.</strong> A second shooter or pilot should see their assigned shoots and upload
            media, and nothing about your prices or payouts. ShootPortal has more than two dozen staff permissions and
            presets, and staff accounts are not limited on the one plan
            {ctx.studioMonthly ? <> ({ctx.studioMonthly} a month)</> : null}. You can set service qualifications per
            team member, so Instant Booking only assigns drone jobs to your certified pilots. More in{" "}
            <BlogLink slug="manage-multiple-photographers-one-account">managing several photographers under one
            account</BlogLink>.
          </p>
          <p>
            <strong>15. Import and reporting.</strong> Switching is painless only if your list comes with you.
            ShootPortal imports up to 500 clients per CSV file without sending any invites, and can import past payments
            from a CSV so your revenue history starts on day one. The dashboard shows revenue by day, week or month and
            projects by service.
          </p>
          <Callout tone="note" title="What ShootPortal doesn't do">
            <p>
              No custom pipeline stages, client questionnaires or custom form fields; no SMS; no QuickBooks or Xero sync
              (keep your accounting app); no contract templates; no flight logging for drone work; no native phone app
              (the portal installs from the browser). If one of these is a must-have, weigh it before you switch.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "how-to-test",
      title: "How do I test a photography CRM before I commit?",
      tocLabel: "Testing in a trial",
      body: () => (
        <>
          <p>
            Run one real job end to end during the trial. Submit a request as an agent from your phone, approve the
            estimate, book a time, upload a few photos, comment on one, pay the invoice with a test card and download
            the files. Count how many times you had to copy something by hand. Every copy is a step that will be
            skipped on a busy Friday.
          </p>
          <p>
            Then check the three costs that don&apos;t show on the pricing page: card fees (compare them in the{" "}
            <SiteLink href="/tools/credit-card-fee-calculator">credit card fee calculator</SiteLink>), per-seat charges
            as you add staff, and the other tools you would still pay for, such as a gallery host or a booking app.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the most important CRM feature for a real estate photographer?",
      answerText:
        "Property history tied to the client. Agents relist, reorder and send colleagues, and you need every address, service and payment for that agent in one place. Most wedding-focused CRMs track people and events, not addresses.",
      answer: (
        <p>
          Property history tied to the client. Agents relist, reorder and send colleagues, and you need every address,
          service and payment for that agent in one place. Most wedding-focused CRMs track people and events, not
          addresses.
        </p>
      ),
    },
    {
      question: "Do I need a CRM with a built-in client portal?",
      answerText:
        "If you deliver media, yes. A portal where the client approves, pays and downloads in one place removes the separate gallery tool and the payment chase. A CRM without delivery leaves you sending links from another app.",
      answer: (
        <p>
          If you deliver media, yes. A portal where the client approves, pays and downloads in one place removes the
          separate gallery tool and the payment chase. A CRM without delivery leaves you sending links from another app.
        </p>
      ),
    },
    {
      question: "Can a photography CRM handle drone jobs?",
      answerText:
        "It can handle the business side: quoting, travel, scheduling, delivery and payment, and assigning jobs only to qualified pilots. It won't replace your flight tools. ShootPortal doesn't log flights or check airspace, so keep a LAANC app and a flight log alongside it.",
      answer: (
        <p>
          It can handle the business side: quoting, travel, scheduling, delivery and payment, and assigning jobs only to
          qualified pilots. It won&apos;t replace your flight tools. ShootPortal doesn&apos;t log flights or check
          airspace, so keep a <BlogLink slug="best-laanc-apps">LAANC app</BlogLink> and a flight log alongside it.
        </p>
      ),
    },
    {
      question: "Does ShootPortal sync with QuickBooks?",
      answerText:
        "No. ShootPortal has no QuickBooks or Xero sync for client invoices. Team pay can export CSV files for QuickBooks and Gusto, and you can keep your books in your accounting app.",
      answer: (
        <p>
          No. ShootPortal has no QuickBooks or Xero sync for client invoices. Team pay can export CSV files for
          QuickBooks and Gusto, and you can keep your books in your accounting app.
        </p>
      ),
    },
    {
      question: "Can I customize the pipeline stages?",
      answerText:
        "Not in ShootPortal. It uses 8 fixed stages from New Request to Delivered, each with a client-friendly label, and you can switch the automations on each stage on or off. If custom stages are essential, look at more general CRMs.",
      answer: (
        <p>
          Not in ShootPortal. It uses 8 fixed stages from New Request to Delivered, each with a client-friendly label,
          and you can switch the automations on each stage on or off. If custom stages are essential, look at more
          general CRMs.
        </p>
      ),
    },
  ],
  related: ["best-photography-crm-software", "free-crm-for-photographers", "real-estate-photography-client-management"],
  cta: {
    title: "Try a CRM built around listings, not weddings",
    body: "Client records with property history, instant estimates with travel, drive-time booking, and delivery that unlocks when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

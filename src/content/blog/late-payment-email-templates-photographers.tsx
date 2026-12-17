import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, Figure, SiteLink } from "@/components/blog/article-parts";
import { DocumentCard, PaymentFlowDiagram } from "@/components/blog/business-diagrams";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";

// Official sources checked December 16, 2026.
const FTC_DEBT_FAQ = "https://consumer.ftc.gov/articles/debt-collection-faqs";
const STRIPE_INVOICE_EMAILS = "https://docs.stripe.com/invoicing/send-email";

export const article: BlogArticle = {
  slug: "late-payment-email-templates-photographers",
  title: "The Late Payment Email Template Photographers Can Copy: 5 Emails From Reminder to Final Notice",
  seoTitle: "Late Payment Email Template Photographers Can Copy (5)",
  description:
    "Five copy-paste emails: a friendly reminder, due today, 7 days overdue, final notice and after delivery. Plus when to send each, late fee wording and a fix.",
  excerpt:
    "Five copy-paste late payment emails for photographers, from a friendly reminder to a final notice and a follow-up after files are delivered, with when to send each, how to word a late fee, and how to stop chasing payments by getting paid before download.",
  category: "pricing-payments",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  updatedAt: "2026-12-16",
  primaryKeyword: "late payment email template photographer",
  secondaryKeywords: [
    "overdue invoice email photographer",
    "payment reminder email for photography clients",
    "final notice payment email",
    "late fee wording photography invoice",
    "how to ask a client for payment politely",
    "unpaid invoice email template",
    "real estate photographer payment reminder",
  ],
  readingMinutes: 6,
  cover: {
    variant: "invoice",
    tint: "rose",
    label: "Templates",
    alt: "Illustration of an invoice with a payment due on a rose background",
  },
  quickAnswer: {
    heading: "What should a late payment email to a client say?",
    points: [
      <>
        <strong>The facts:</strong> invoice number, amount, the job (address and date) and the due date.
      </>,
      <>
        <strong>One way to pay:</strong> a payment link that works without logging in.
      </>,
      <>
        <strong>A friendly start:</strong> assume it was missed, and get firmer at 7 days and at the final notice.
      </>,
      <>
        <strong>Consequences you already agreed:</strong> a late fee or paused service only if your terms say so.
      </>,
      <>
        <strong>Prevention:</strong> unlock full-size downloads when the invoice is paid, and you rarely need these.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        A good late payment email names the invoice, the amount, the job and the due date, then gives one link to pay.
        Below is the <strong>late payment email template photographers</strong> can copy in five versions, from a
        friendly reminder before the due date to a final notice, plus one for <BlogLink slug="realtor-wont-pay-photographer">clients who already have their files</BlogLink>.
      </p>
      <p>
        Most late payments are forgotten, not refused, so start polite and get firmer on a schedule. Each email is short
        enough to read on a phone between showings. Replace the brackets with your details, and check late fee rules in
        your state before you add one.
      </p>
    </>
  ),
  sections: [
    {
      id: "when-to-send",
      title: "When should you send each payment reminder?",
      tocLabel: "When to send",
      body: () => (
        <>
          <ComparisonTable
            caption="A late payment email schedule for photographers"
            columns={["Email", "When", "Tone"]}
            rows={[
              ["1. Friendly reminder", "2 to 3 days before the due date", "Helpful"],
              ["2. Due today", "On the due date", "Matter-of-fact"],
              ["3. Overdue", "7 days after the due date", "Direct"],
              ["4. Final notice", "14 to 30 days after the due date", "Firm, with a deadline"],
              ["5. After delivery", "When files were delivered before payment", "Direct, about the license"],
            ]}
          />
          <p>
            If you invoice agents on <SiteLink href="/glossary#net-30">net 30</SiteLink> terms, the schedule runs from
            the end of those 30 days. Phone or text after email 3; a two-minute call often settles what three emails
            didn&apos;t.
          </p>
        </>
      ),
    },
    {
      id: "templates",
      title: "What are the 5 late payment emails?",
      tocLabel: "The 5 emails",
      body: () => (
        <>
          <DocumentCard eyebrow="Email 1: friendly reminder" title="Subject: Invoice [number] for [address] is due [date]">
            <p>Hi [name],</p>
            <p>
              A quick reminder that invoice [number] for the [address] shoot on [date] is due on [due date]. The total is
              [amount]. You can pay by card or bank here: [payment link].
            </p>
            <p>Thanks again for the booking. Let me know if you need anything else for the listing.</p>
            <p>[Your name]</p>
          </DocumentCard>
          <DocumentCard eyebrow="Email 2: due today" title="Subject: Invoice [number] is due today">
            <p>Hi [name],</p>
            <p>
              Invoice [number] for [address] ([amount]) is due today. Here&apos;s the payment link: [payment link]. It
              takes about a minute and you don&apos;t need an account.
            </p>
            <p>If it has already gone out, thank you, and please ignore this.</p>
            <p>[Your name]</p>
          </DocumentCard>
          <DocumentCard eyebrow="Email 3: 7 days overdue" title="Subject: Invoice [number] is 7 days past due">
            <p>Hi [name],</p>
            <p>
              Invoice [number] for [address] was due on [due date] and is now 7 days past due. The balance is [amount],
              and you can pay here: [payment link].
            </p>
            <p>
              If something is wrong with the invoice or the files, reply and tell me, and I&apos;ll sort it out today. If
              your office pays through someone else, send me their email and I&apos;ll send it to them.
            </p>
            <p>[Your name]</p>
          </DocumentCard>
          <DocumentCard eyebrow="Email 4: final notice" title="Subject: Final notice: invoice [number], due by [date]">
            <p>Hi [name],</p>
            <p>
              Invoice [number] for [address] is now [number] days past due, and I haven&apos;t been able to reach you
              about it. Please pay the balance of [amount] by [date, about 7 days out]: [payment link].
            </p>
            <p>
              As set out in our agreement, [a late fee of (amount) applies from (date) / new bookings are paused until
              the account is current]. I&apos;d rather sort this out directly, so please call me at [phone] if there&apos;s a
              problem.
            </p>
            <p>[Your name]</p>
          </DocumentCard>
          <DocumentCard eyebrow="Email 5: after delivery" title="Subject: Balance for [address] photos">
            <p>Hi [name],</p>
            <p>
              The photos for [address] were delivered on [date], and invoice [number] ([amount]) is still open. Under our
              agreement, the license to use the photos for the listing starts when the invoice is paid in full.
            </p>
            <p>Please pay here so the listing photos are fully licensed: [payment link].</p>
            <p>[Your name]</p>
          </DocumentCard>
          <p>
            Email 5 only works if your agreement ties the usage license to payment. Sample wording for that is in the{" "}
            <BlogLink slug="photography-contract-template">photography contract template</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "late-fees",
      title: "How do you word a late fee on a photography invoice?",
      tocLabel: "Late fee wording",
      body: () => (
        <>
          <p>
            A late fee only works if the client agreed to it before the work, on the quote, invoice terms or contract.
            Adding one in a reminder email for the first time rarely holds up and usually costs you the client. Sample
            wording:
          </p>
          <DocumentCard eyebrow="Sample invoice terms" title="Late payment">
            <p>
              Payment is due [on receipt / within (number) days]. Balances unpaid [number] days after the due date incur
              a late fee of [flat amount or percent per month], where permitted by law.
            </p>
          </DocumentCard>
          <Callout tone="warning" title="Check your state's rules">
            States limit how much interest and how large a late fee you can charge, and the rules can differ for
            consumers (homeowners) and businesses (agents and brokerages). Check with a lawyer or your state&apos;s
            consumer protection office before you set a figure. This is not legal advice.
          </Callout>
          <p>
            If an invoice stays unpaid, know which rules apply before you escalate. The FTC notes that the federal Fair
            Debt Collection Practices Act covers household debts and that{" "}
            <Ext href={FTC_DEBT_FAQ}>business debts aren&apos;t covered by the FDCPA</Ext>; state laws can still apply.
            Small claims court is another route for small balances; the limits and steps vary by state.
          </p>
        </>
      ),
    },
    {
      id: "stop-chasing",
      title: "How do you stop needing late payment emails?",
      tocLabel: "Stop chasing payments",
      body: (ctx) => (
        <>
          <p>
            Change when you deliver, not how you ask (this is <BlogLink slug="real-estate-photography-automation">real estate photography automation</BlogLink> at its simplest). If the full-size files unlock when the invoice is paid, the client
            can preview the photos, and paying is the step that gets them the downloads. Late payment emails become rare
            because the client wants something only payment gives. The full method is in{" "}
            <BlogLink slug="get-paid-before-delivering-real-estate-photos">how to get paid before delivering real estate photos</BlogLink>,
            and the term is defined under <SiteLink href="/glossary#pay-to-download">pay-to-download</SiteLink>.
          </p>
          <Figure caption="How pay-to-download works: the client previews the media, pays the balance, and full-size downloads unlock.">
            <PaymentFlowDiagram />
          </Figure>
          <p>Three other habits cut late payments:</p>
          <ul>
            <li>
              <strong>Take a deposit</strong> for new clients and big jobs; the{" "}
              <BlogLink slug="photography-deposit-and-cancellation-policy">photography deposit policy</BlogLink> guide
              has wording.
            </li>
            <li>
              <strong>Send the payment link with the delivery,</strong> not days later in a separate invoice.
            </li>
            <li>
              <strong>Automate the first reminder,</strong> so you only write the firm ones yourself. <BlogLink slug="stripe-vs-square-vs-paypal-for-photographers">Stripe Invoicing</BlogLink>,
              for example, can <Ext href={STRIPE_INVOICE_EMAILS}>email reminders for unpaid invoices</Ext>.
            </li>
          </ul>
          <ProductCallout
            title="Deliver the gallery, and let payment unlock the downloads"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              In ShootPortal, full-size, MLS-size and ZIP downloads can stay locked until the project is delivered,
              which paying the full balance does automatically. Clients pay from a link that needs no login, by card,
              wallet or optional ACH through Stripe to your own account. If a project waits in the awaiting-payment
              stage, one automatic payment reminder goes out after 24 hours, 3 days or 7 days (you choose, or turn it
              off). Emails triggered by your own actions show you a preview to confirm before they go to the client.
            </p>
          </ProductCallout>
          <p>
            Comparing tools? See our guide to the{" "}
            <BlogLink slug="best-photography-invoicing-software">invoicing app for photographers</BlogLink>.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Send a gallery that unlocks when the invoice is paid"
            body={
              <>
                Deliver photos and video with a login-free pay link, let the reminder go out on its own, and stop
                writing overdue emails.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How do you politely ask a client for payment?",
      answerText:
        "Keep it short and factual: name the invoice, the job, the amount and the due date, include one payment link, and assume it was missed. Offer to fix any problem with the invoice or files. Save firmer wording for 7 days overdue.",
      answer: (
        <p>
          Keep it short and factual: name the invoice, the job, the amount and the due date, include one payment link,
          and assume it was missed. Offer to fix any problem with the invoice or files. Save firmer wording for 7 days
          overdue.
        </p>
      ),
    },
    {
      question: "How many payment reminders should I send before a final notice?",
      answerText:
        "Three is common: a friendly reminder before the due date, one on the due date and one at 7 days overdue, with a phone call or text after the third. Send the final notice about 14 to 30 days after the due date.",
      answer: (
        <p>
          Three is common: a friendly reminder before the due date, one on the due date and one at 7 days overdue, with a
          phone call or text after the third. Send the final notice about 14 to 30 days after the due date.
        </p>
      ),
    },
    {
      question: "Can I charge a late fee on a photography invoice?",
      answerText:
        "Usually, if the client agreed to it before the work and the amount is within your state's limits. Put the fee in your quote, contract or invoice terms, and check your state's rules before setting a figure.",
      answer: (
        <p>
          Usually, if the client agreed to it before the work and the amount is within your state&apos;s limits. Put the
          fee in your quote, contract or invoice terms, and check your state&apos;s rules before setting a figure.
        </p>
      ),
    },
    {
      question: "Can I take down photos an agent hasn't paid for?",
      answerText:
        "Only if your agreement ties the usage license to payment, and even then contact the agent first. Talk to a lawyer before sending takedown requests, since the right step depends on your contract and where the photos are posted.",
      answer: (
        <p>
          Only if your agreement ties the usage license to payment, and even then contact the agent first. Talk to a
          lawyer before sending takedown requests, since the right step depends on your contract and where the photos
          are posted.
        </p>
      ),
    },
    {
      question: "Does ShootPortal send payment reminders automatically?",
      answerText:
        "Yes, one per project. When a project has been waiting for its final payment for 24 hours, 3 days or 7 days, whichever you choose, ShootPortal sends the client a payment reminder, or you can turn it off. It doesn't repeat and doesn't cover deposits, so send the firmer emails yourself. The client pays from a link without logging in, and downloads can unlock once the full balance is paid.",
      answer: (
        <p>
          Yes, one per project. When a project has been waiting for its final payment for 24 hours, 3 days or 7 days,
          whichever you choose, ShootPortal sends the client a payment reminder, or you can turn it off. It doesn&apos;t
          repeat and doesn&apos;t cover deposits, so send the firmer emails yourself. The client pays from a link without
          logging in, and downloads can unlock once the full balance is paid.
        </p>
      ),
    },
  ],
  related: [
    "get-paid-before-delivering-real-estate-photos",
    "best-photography-invoicing-software",
    "photography-deposit-and-cancellation-policy",
  ],
  cta: {
    title: "Send a gallery that unlocks when the invoice is paid",
    body: "Deliver photos and video with a login-free pay link, let the payment reminder go out on its own, and unlock downloads the moment the balance is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

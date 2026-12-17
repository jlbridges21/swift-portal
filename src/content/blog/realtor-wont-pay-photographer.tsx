import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

const COPYRIGHT_FAQ = "https://www.copyright.gov/help/faq/faq-general.html";
const SECTION_512 = "https://www.copyright.gov/512/";
const SECTION_412 = "https://www.law.cornell.edu/uscode/text/17/412";
const GRPPH = "https://copyright.gov/eco/help/group/grpph.html";
const FEES = "https://www.copyright.gov/about/fees.html";
const CCB_FAQ = "https://ccb.gov/faq/";
const CCB_ABOUT = "https://www.ccb.gov/about/";
const CA_SMALL_CLAIMS = "https://selfhelp.courts.ca.gov/small-claims-california";

export const article: BlogArticle = {
  slug: "realtor-wont-pay-photographer",
  title: "Realtor won't pay photographer? What to do, step by step",
  seoTitle: "Realtor won't pay photographer? 6 steps to get paid",
  description:
    "Escalate in writing, then the brokerage and small claims. The Copyright Claims Board caps claims at $30,000. See the steps, a final notice and prevention.",
  excerpt:
    "When a realtor won't pay the photographer, escalate in writing on a schedule, involve the brokerage, then use small claims or copyright tools if they keep using your photos. Here are the steps, a copyable final notice, the copyright basics from the Copyright Office, and how to make sure it never happens again.",
  category: "pricing-payments",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "realtor won't pay photographer",
  secondaryKeywords: [
    "real estate agent won't pay photographer",
    "client won't pay photographer",
    "unpaid real estate photography invoice",
    "dmca takedown real estate photos",
    "small claims court photographer",
    "copyright claims board photographer",
    "get paid real estate photography",
  ],
  readingMinutes: 9,
  cover: {
    variant: "invoice",
    tint: "rose",
    label: "Getting Paid",
    alt: "Illustration of an invoice with a payment status on a rose background",
  },
  quickAnswer: {
    heading: "What should you do when a realtor won't pay?",
    points: [
      <>
        <strong>Escalate in writing:</strong> a friendly reminder, a second reminder with a call, then a final notice
        with a date.
      </>,
      <>
        <strong>Contact the brokerage</strong> if the agent goes quiet; many brokerages want vendor disputes settled.
      </>,
      <>
        <strong>Use small claims</strong> for the unpaid invoice. Limits and rules vary by state.
      </>,
      <>
        <strong>If they use the photos unpaid,</strong> check what license your terms grant; a DMCA notice or a
        Copyright Claims Board case may apply.
      </>,
      <>
        <strong>Prevent it:</strong> take a deposit and hold full-size downloads until the invoice is paid.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        If a <strong>realtor won&apos;t pay photographer</strong> invoices, escalate in writing on a fixed schedule:
        reminder, second reminder, final notice with a deadline, then the brokerage, then small claims court. If the
        agent is using your photos without paying, copyright gives you extra options, such as a DMCA takedown notice,
        depending on the license your terms grant.
      </p>
      <p>
        Most unpaid invoices are forgetfulness, not fraud, so start polite and get firmer on a schedule. This guide
        covers each step, a final notice you can copy, the copyright basics as the U.S. Copyright Office explains them,
        and how to set up delivery so it doesn&apos;t happen again.
      </p>
      <Callout tone="warning" title="Not legal advice">
        <p>
          This is general information, not legal advice. Laws and court rules change and vary by state. For anything
          beyond a simple unpaid invoice, talk to a lawyer licensed in your state and check the official pages linked
          below.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "why-realtors-dont-pay",
      title: "Why do realtors not pay photographers?",
      tocLabel: "Why agents don't pay",
      body: () => (
        <>
          <p>Knowing the reason tells you which tone to use. The common ones:</p>
          <ul>
            <li>
              <strong>They forgot.</strong> The invoice landed in a busy inbox the day the listing went live.
            </li>
            <li>
              <strong>They expect to pay at closing.</strong> Some agents assume vendors wait for the commission. If you
              didn&apos;t agree to that, say so early.
            </li>
            <li>
              <strong>The listing fell through</strong> and they feel they shouldn&apos;t pay for photos of a house
              that didn&apos;t sell.
            </li>
            <li>
              <strong>A dispute they haven&apos;t raised:</strong> a missing room, a late delivery, a photo they
              didn&apos;t like.
            </li>
            <li>
              <strong>Cash flow,</strong> or, rarely, an agent who never intended to pay.
            </li>
          </ul>
          <p>
            Only the last one needs a hard line from day one. The rest usually resolve with a clear reminder and a fix.
          </p>
        </>
      ),
    },
    {
      id: "escalation-steps",
      title: "Step by step: how to get paid by a realtor",
      tocLabel: "Escalation steps",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Day 0: send the invoice with a due date and a pay link",
                body: "Every invoice should name the property, the services, the amount, the due date and a link they can pay from on their phone.",
              },
              {
                title: "Day 3 to 7 after the due date: a friendly reminder",
                body: "Short and polite: the invoice, the amount and the link again. Assume they forgot.",
              },
              {
                title: "Day 14: a second reminder and a phone call",
                body: "Ask directly whether anything was wrong with the shoot. If there was, fix it or offer a fair adjustment in writing.",
              },
              {
                title: "Day 21: a final notice with a deadline",
                body: "State the amount, the date it was due, a payment deadline and what you will do next. Keep it factual.",
              },
              {
                title: "Day 30: contact the managing broker",
                body: "Send the broker the invoice, the agent's approval of the job and the delivery date. Brokerages often prefer to settle vendor disputes quietly.",
              },
              {
                title: "Day 45 and later: small claims or a collections agency",
                body: "Small claims suits most photography invoices. A collections agency keeps a share of what it recovers, so ask their rate first.",
              },
            ]}
          />
          <p>Here is a final notice you can copy and adapt:</p>
          <blockquote>
            <p>
              Hi [Name], invoice [number] for photography at [address], [amount], was due on [date]. I&apos;ve sent
              reminders on [dates] and haven&apos;t heard back. Please pay by [date, 7 days out] using this link: [link].
              If there is a problem with the work, reply and I&apos;ll make it right. If I don&apos;t hear from you by
              then, I&apos;ll contact [brokerage] and file in small claims court. Thank you, [Your name]
            </p>
          </blockquote>
          <p>
            For gentler first and second reminders, use our{" "}
            <BlogLink slug="late-payment-email-templates-photographers">late payment email templates</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "copyright-options",
      title: "Can you make a realtor take down photos they didn't pay for?",
      tocLabel: "Copyright and DMCA",
      body: () => (
        <>
          <p>
            Possibly, depending on your terms. According to the{" "}
            <Ext href={COPYRIGHT_FAQ}>U.S. Copyright Office</Ext>, a work is protected by copyright the moment it is
            created and fixed in a tangible form, so as the photographer you usually own the photos unless you signed
            that away. What the agent gets is a license to use them. If your terms say the license starts when the invoice
            is paid, using the photos unpaid may be outside the license. If your terms say nothing, the question is murkier,
            and a lawyer should look at it. Our guide to{" "}
            <BlogLink slug="real-estate-photo-copyright">who owns real estate photos</BlogLink> covers licensing in
            detail.
          </p>
          <h3>DMCA takedown notices</h3>
          <p>
            Section 512 of the Copyright Act lets you ask a website (an MLS, a listing portal or a web host) to remove
            infringing material. The <Ext href={SECTION_512}>Copyright Office&apos;s Section 512 page</Ext> lists what a
            notice must include: your signature, the work, where the infringing copy is, your contact details, a
            good-faith statement that the use isn&apos;t authorized, and a statement under penalty of perjury that the
            notice is accurate. The other side can file a counter-notice, after which the site may restore the material
            in 10 to 14 business days unless you file a court action. Because of the perjury statement, send one only when
            you are confident the use is unlicensed.
          </p>
          <p>
            A takedown is leverage, not payment. It also hurts the seller, who did nothing wrong, so most photographers
            use it only after the steps above fail.
          </p>
          <h3>Registration, the Copyright Claims Board and court</h3>
          <ComparisonTable
            caption="Copyright options for unpaid real estate photos"
            columns={["Option", "What it needs", "Limits and costs", "Official source"]}
            rows={[
              [
                "Federal lawsuit",
                "Registration of a U.S. work before you sue",
                "Statutory damages and attorney's fees only if registered before the infringement began or within 3 months of publication",
                <Ext key="a" href={SECTION_412}>17 U.S.C. § 412</Ext>,
              ],
              [
                "Group registration of published photos",
                "Same author, published in the same calendar year",
                "Up to 750 photos per application; $55 fee",
                <Ext key="b" href={GRPPH}>Copyright Office (GRPPH)</Ext>,
              ],
              [
                "Copyright Claims Board",
                "A registration, or an application filed before or with the claim",
                "Up to $30,000 total, $15,000 per work in statutory damages; respondent can opt out; $100 filing fee in two payments ($40 and $60)",
                <Ext key="c" href={CCB_FAQ}>CCB FAQ</Ext>,
              ],
            ]}
            note={
              <>
                Checked December 16, 2026 on the <Ext href={FEES}>Copyright Office fee schedule</Ext>, the{" "}
                <Ext href={CCB_ABOUT}>CCB about page</Ext> and the pages linked in the table.
              </>
            }
          />
          <p>
            The practical takeaway: if you shoot listings regularly, registering your published photos in groups keeps
            your options open. Without registration, your realistic route for an unpaid invoice is small claims.
          </p>
        </>
      ),
    },
    {
      id: "small-claims",
      title: "How does small claims court work for an unpaid photography invoice?",
      tocLabel: "Small claims court",
      body: () => (
        <>
          <p>
            Small claims handles contract disputes such as an unpaid invoice, usually without lawyers and for a modest
            filing fee. Dollar limits and rules vary by state. In California, for example, the{" "}
            <Ext href={CA_SMALL_CLAIMS}>state courts&apos; self-help page</Ext> says individuals can generally sue for up
            to $12,500, businesses up to $6,250, and parties can&apos;t have a lawyer represent them in court. Check your
            own state court&apos;s website for its limit, fees and forms.
          </p>
          <p>What to bring:</p>
          <ul>
            <li>The approved quote or proposal, with the date the agent approved it</li>
            <li>The invoice and every reminder, with dates</li>
            <li>Proof of delivery: the date the photos were available and, if you have it, that they were downloaded</li>
            <li>Evidence the photos were used, such as screenshots of the live listing</li>
            <li>Any signed terms that cover payment and usage</li>
          </ul>
          <p>
            This is where a system that records every step helps: an approved proposal, a sent invoice and a delivery date
            are much stronger evidence than a text thread.
          </p>
        </>
      ),
    },
    {
      id: "prevent-unpaid-invoices",
      title: "How to stop realtors from not paying in the first place",
      tocLabel: "Prevention",
      body: (ctx) => (
        <>
          <p>
            The strongest protection is simple: agents get previews right away, and full-size downloads only after they
            pay. Add a deposit for new clients and written terms, and unpaid invoices become rare. Our guide to{" "}
            <BlogLink slug="get-paid-before-delivering-real-estate-photos">getting paid before you deliver real estate photos</BlogLink>{" "}
            walks through the options, and the{" "}
            <BlogLink slug="photography-deposit-and-cancellation-policy">deposit and cancellation policy guide</BlogLink>{" "}
            has wording for your terms.
          </p>
          <p>Here is how that works in ShootPortal:</p>
          <ul>
            <li>
              <strong>A record of approval.</strong> The agent approves your proposal from a link, and the approved proposal stays on the
              project, with its PDF archived when it was sent.
            </li>
            <li>
              <strong>Deposit on approval.</strong> Set a deposit as a percent or fixed amount, and the deposit invoice is
              created automatically when the proposal is approved.
            </li>
            <li>
              <strong>Downloads unlock when the project is delivered.</strong> With Unlock downloads after delivery on, the
              agent sees full previews but can&apos;t download full-resolution files until the project is delivered. A card
              payment that clears the balance moves it to Delivered automatically if payment automation is on.
            </li>
            <li>
              <strong>Terms they sign.</strong> Upload your terms as a PDF to the project&apos;s Files, place the
              signature fields, and the agent signs from a link with no account. The signed copy, with a signature
              certificate page, is saved back to Files.
            </li>
            <li>
              <strong>A pay link that works on a phone.</strong> Each invoice has a login-free pay page, and the agent pays
              by card through your own Stripe account. ShootPortal takes 0% of the payment.
            </li>
          </ul>
          <Figure caption="Real ShootPortal screen: the client portal with media ready, a Pay Now button and deliverables to approve (sample data).">
            <AppScreen view="portal-pay" />
          </Figure>
          <ProductCallout title="Deliver previews now and unlock downloads when the invoice is paid">
            <p>
              Agents see the photos right away, pay from the same link, and the full-size files open as soon as the
              balance clears. No more delivering on trust and chasing afterward.
              {ctx.trialDays > 0 ? <> Try it free for {ctx.trialDays} days, no card needed.</> : null}
            </p>
          </ProductCallout>
          <p>
            See the <SiteLink href="/photography-invoicing-software">photography invoicing software</SiteLink> page for
            how deposits and pay links work, or start from our free{" "}
            <SiteLink href="/resources/photography-invoice-template">photography invoice template</SiteLink> if you
            invoice by hand.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Can I take my photos off the MLS if the agent doesn't pay?",
      answerText:
        "Possibly. You usually own the copyright, and the agent has a license under your terms. If the license depends on payment, you can send a DMCA takedown notice to the site hosting the photos. The notice includes a statement under penalty of perjury, so check your terms first and consider a lawyer.",
      answer: (
        <p>
          Possibly. You usually own the copyright, and the agent has a license under your terms. If the license depends on
          payment, you can send a DMCA takedown notice to the site hosting the photos. The notice includes a statement
          under penalty of perjury, so check your terms first and consider a lawyer.
        </p>
      ),
    },
    {
      question: "Should I contact the agent's broker about an unpaid invoice?",
      answerText:
        "Yes, after your reminders and a final notice go unanswered. Send the broker the invoice, the agent's approval and the delivery date, and keep it factual. Brokers often help settle vendor disputes to protect the brokerage's reputation.",
      answer: (
        <p>
          Yes, after your reminders and a final notice go unanswered. Send the broker the invoice, the agent&apos;s
          approval and the delivery date, and keep it factual. Brokers often help settle vendor disputes to protect the
          brokerage&apos;s reputation.
        </p>
      ),
    },
    {
      question: "Do I need to register my photos to use the Copyright Claims Board?",
      answerText:
        "You need a registration or at least a submitted application, filed before or with your claim. Claims are capped at $30,000 in total, statutory damages at $15,000 per work, and the respondent can opt out of the process.",
      answer: (
        <p>
          You need a registration or at least a submitted application, filed before or with your claim. Claims are capped
          at $30,000 in total, statutory damages at $15,000 per work, and the respondent can opt out of the process.
        </p>
      ),
    },
    {
      question: "Can I charge a late fee on a real estate photography invoice?",
      answerText:
        "Only if your agreed terms say so, and state laws limit late fees and interest. Put any late fee in your written terms before the shoot, not on a reminder after the fact.",
      answer: (
        <p>
          Only if your agreed terms say so, and state laws limit late fees and interest. Put any late fee in your written
          terms before the shoot, not on a reminder after the fact.
        </p>
      ),
    },
    {
      question: "What is the best way to avoid unpaid real estate photography invoices?",
      answerText:
        "Hold full-size downloads until the invoice is paid, take a deposit from new clients, and have written terms that cover payment and usage. Show previews right away so the agent can check the work, and let them pay by card from the same link.",
      answer: (
        <p>
          Hold full-size downloads until the invoice is paid, take a deposit from new clients, and have written terms that
          cover payment and usage. Show previews right away so the agent can check the work, and let them pay by card from
          the same link.
        </p>
      ),
    },
  ],
  related: ["get-paid-before-delivering-real-estate-photos", "late-payment-email-templates-photographers", "real-estate-photo-copyright"],
  cta: {
    title: "Send your next gallery with downloads that unlock when they pay",
    body: "Previews right away, a login-free pay link, and full-size files that open once the balance clears. Approvals, invoices and delivery dates are recorded on every project.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

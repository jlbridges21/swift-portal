import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, SiteLink, Steps } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

const IRS_W9 = "https://www.irs.gov/forms-pubs/about-form-w-9";
const IRS_FW9 = "https://www.irs.gov/pub/irs-pdf/fw9.pdf";
const IRS_1099 = "https://www.irs.gov/instructions/i1099mec";
const IRS_EIN = "https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number";

export const article: BlogArticle = {
  slug: "send-w9-to-brokerage",
  title: "How to send W-9 to brokerage clients securely",
  seoTitle: "Send W-9 to Brokerage Clients Securely (Not by Email)",
  description:
    "Your W-9 carries your SSN or EIN, so never email it as an attachment. Use a vendor portal or a one-time link that expires. See the safe options compared.",
  excerpt:
    "A brokerage asks for your W-9 before it pays you. The form carries your Social Security or employer number, so how you send it matters more than the form itself. Here are the safe ways to send it, what to check first, and how ShootPortal sends it as a one-time link.",
  category: "answers",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-22",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "send w-9 to brokerage",
  secondaryKeywords: [
    "how to send w-9 securely",
    "brokerage asking for w-9",
    "is it safe to email a w-9",
    "w-9 for real estate photographer",
    "secure way to send w-9",
    "w-9 encrypted link",
  ],
  readingMinutes: 4,
  cover: {
    variant: "folders",
    tint: "indigo",
    label: "Quick Answer",
    alt: "Illustration of a locked document folder on an indigo background",
  },
  quickAnswer: {
    heading: "How do I send my W-9 to a brokerage?",
    points: [
      <>
        <strong>Fill in the current IRS form</strong> (Rev. March 2024) and send it to the brokerage, never to the IRS.
      </>,
      <>
        <strong>Don&apos;t email it as an attachment.</strong> It sits in two inboxes forever with your tax ID on it.
      </>,
      <>
        <strong>Use their vendor portal or a one-time link that expires,</strong> and confirm the request is real first.
      </>,
      <>
        <strong>Use an EIN instead of your SSN.</strong> The IRS issues one free, online, in minutes.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The safe way to <strong>send W-9 to brokerage</strong> accounting teams is through their own vendor portal or a
        one-time download link that expires, not as an email attachment. The form carries your Social Security number or EIN,
        and an attachment stays in both inboxes, and every forward, for good.
      </p>
      <p>
        Brokerages ask for a W-9 before they pay a photographer because the IRS says the form is how you{" "}
        <Ext href={IRS_W9}>provide your correct taxpayer identification number</Ext> to a payer who may have to file an
        information return. This isn&apos;t tax advice; check your situation with an accountant.
      </p>
    </>
  ),
  sections: [
    {
      id: "why",
      title: "Why does a brokerage need my W-9?",
      tocLabel: "Why they ask",
      body: () => (
        <>
          <p>
            A business that pays you $2,000 or more in nonemployee compensation in 2026 generally files Form 1099-NEC, per the
            IRS <Ext href={IRS_1099}>instructions for Forms 1099-MISC and 1099-NEC</Ext>. That threshold was $600 before 2026.
            Two details matter to photographers: payments to corporations are generally exempt, and payments made by card or
            through a payment network are reported on Form 1099-K by the processor instead. Many brokerages still collect a W-9
            from every vendor so their records are complete.
          </p>
          <p>
            The form itself says <Ext href={IRS_FW9}>do not send it to the IRS</Ext>. It goes only to the requester.
          </p>
        </>
      ),
    },
    {
      id: "options",
      title: "What is the safest way to send it?",
      tocLabel: "Safe ways compared",
      body: () => (
        <>
          <ComparisonTable
            caption="Ways to send a W-9, from safest to riskiest"
            columns={["Method", "Risk", "When to use it"]}
            rows={[
              ["Brokerage's vendor or AP portal", "Low", "Whenever they have one"],
              ["One-time link that expires", "Low", "Most small brokerages and teams"],
              ["Hand delivery or mail", "Low to medium", "Local office, no portal"],
              ["Encrypted PDF, password by phone", "Medium", "If they insist on email"],
              ["Plain email attachment", "High", "Avoid"],
            ]}
          />
          <p>Before you send it, run this check:</p>
          <ul>
            <li>Confirm the request by calling the office at a number you already know, not one in the email.</li>
            <li>Use the current form from IRS.gov. The <Ext href={IRS_W9}>About Form W-9</Ext> page lists the March 2024 revision.</li>
            <li>
              Use an EIN if you have one. The IRS says you <Ext href={IRS_EIN}>never have to pay a fee for an EIN</Ext>, and the
              online application issues it immediately. Our <BlogLink slug="llc-for-photographers">LLC guide for photographers</BlogLink>{" "}
              covers when an LLC changes the line 3 classification.
            </li>
            <li>Match line 1 and line 2 to how the brokerage will pay you, so the 1099 matches your return.</li>
          </ul>
          <Callout tone="warning" title="Watch for phishing">
            <p>
              The W-9 instructions warn about emails that imitate real businesses to collect personal information. A
              &quot;new vendor form&quot; request from an agent you&apos;ve never worked with deserves a phone call.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "shootportal",
      title: "How do I send my W-9 from ShootPortal?",
      tocLabel: "In ShootPortal",
      body: (ctx) => (
        <>
          <p>
            ShootPortal fills in your own W-9 on the official IRS form and sends it as an encrypted link. It doesn&apos;t
            collect W-9s from other people, such as contractors you pay.
          </p>
          <Steps
            items={[
              {
                title: "Add your tax information once",
                body: (
                  <p>
                    In Settings, <strong>Tax information</strong>, fill in lines 1 to 7: name, business name, federal tax
                    classification, exemptions and address. A live preview of the form sits beside it.
                  </p>
                ),
              },
              {
                title: "Generate and choose the signature",
                body: (
                  <p>
                    Click <strong>Generate W-9</strong>, choose SSN or EIN and type the number. It is used only to fill the PDF
                    and is never saved. Place a typed name and date after confirming the Part II certification, or leave the
                    line blank to sign by hand.
                  </p>
                ),
              },
              {
                title: "Email the link",
                body: (
                  <p>
                    Pick the client, or use <strong>Send W-9</strong> on the client&apos;s profile. The email holds a link, not
                    the PDF. The link works once, expires in 7 days and needs no portal sign-in.
                  </p>
                ),
              },
              {
                title: "Check the history",
                body: (
                  <p>
                    W-9 history shows who was sent a link, whether they downloaded it and whether it expired. You can revoke a
                    link at any time.
                  </p>
                ),
              },
            ]}
          />
          <p>
            Only the account owner can generate or send it; staff can&apos;t. Anyone holding the link can download the file
            once, so send it to the brokerage&apos;s accounting address you confirmed. Prefer a file? The Download button gives
            you the PDF for their portal.
          </p>
          <ProductCallout
            title="Send your W-9 to a brokerage as a one-time link that expires in 7 days"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              Your tax ID is typed when you send and never stored, the link works once, and the history shows when it was
              downloaded.
            </p>
          </ProductCallout>
          <p>
            Brokerage clients come with their own paperwork; see <BlogLink slug="how-to-pitch-real-estate-brokerages">how to
            pitch real estate brokerages</BlogLink>, the <SiteLink href="/glossary#w-9">W-9 glossary entry</SiteLink>, and the{" "}
            <SiteLink href="/real-estate-photography-crm">client CRM</SiteLink> where each agent&apos;s record lives.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is it safe to email a W-9?",
      answerText:
        "Not as a plain attachment. Email is kept in several places and easy to forward. Use the brokerage's vendor portal, a one-time link that expires, or an encrypted PDF with the password shared by phone.",
      answer: (
        <p>
          Not as a plain attachment. Email is kept in several places and easy to forward. Use the brokerage&apos;s
          vendor portal, a one-time link that expires, or an encrypted PDF with the password shared by phone.
        </p>
      ),
    },
    {
      question: "Should I put my SSN or an EIN on the W-9?",
      answerText:
        "A sole proprietor can use either, but an EIN keeps your Social Security number off vendor paperwork. The IRS issues EINs free online. Follow the W-9 instructions for which number matches your business type.",
      answer: (
        <p>
          A sole proprietor can use either, but an EIN keeps your Social Security number off vendor paperwork. The IRS issues
          EINs free online. Follow the <Ext href={IRS_FW9}>W-9 instructions</Ext> for which number matches your business type.
        </p>
      ),
    },
    {
      question: "Do I send my W-9 to the IRS?",
      answerText: "No. The form says not to send it to the IRS. It goes only to the business that asked for it.",
      answer: <p>No. The form says not to send it to the IRS. It goes only to the business that asked for it.</p>,
    },
    {
      question: "Does ShootPortal collect W-9s from my photographers?",
      answerText:
        "No. ShootPortal generates and sends your own business's W-9 to clients. Collect W-9s from contractors you pay with your payroll or accounting tool.",
      answer: (
        <p>
          No. ShootPortal generates and sends your own business&apos;s W-9 to clients. Collect W-9s from contractors you pay
          with your payroll or accounting tool; see <BlogLink slug="photographer-contractor-agreement">the photographer
          contractor agreement</BlogLink> for the rest of that paperwork.
        </p>
      ),
    },
  ],
  related: ["how-to-pitch-real-estate-brokerages", "llc-for-photographers", "photography-business-tax-deductions"],
  cta: {
    title: "Handle brokerage paperwork without emailing your tax ID",
    body: "Send your W-9 as a one-time link, invoice agents per listing, and keep every brokerage client's history in one record.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

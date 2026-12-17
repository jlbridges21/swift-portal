import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, ComparisonTable, Ext, Figure, SiteLink } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { TwoSidedScreens } from "@/components/blog/app-screen";
import { CLIENT_ACCESS_ANSWER } from "@/lib/product-facts";

const BAYMARD_ABANDON = "https://baymard.com/lists/cart-abandonment-rate";
const BAYMARD_DELAYED = "https://baymard.com/blog/delayed-account-creation";

export const article: BlogArticle = {
  slug: "clients-book-online-without-account",
  title: "Can clients book online without an account? How it works for real estate shoots",
  seoTitle: "Can Clients Book Online Without an Account? Yes, Here's How",
  description:
    "Yes: in Baymard's research 18% of shoppers who quit a checkout did so because it wanted an account. See how agents book a shoot with a form and a link.",
  excerpt:
    "Yes. A client can request and book a real estate shoot with a short form and an emailed link, no account or password. Here is what the form needs, why forced sign-ups cost you bookings, and how the no-login flow works from request to delivery.",
  category: "answers",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-14",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "clients book online without an account",
  secondaryKeywords: [
    "booking without client login",
    "online booking no account required",
    "real estate photography booking form",
    "let agents book a shoot online",
    "client self scheduling without login",
    "guest booking for photographers",
  ],
  readingMinutes: 4,
  cover: {
    variant: "calendar",
    tint: "emerald",
    label: "Quick Answer",
    alt: "Illustration of a booking calendar on an emerald background",
  },
  quickAnswer: {
    heading: "Can clients book a shoot without creating an account?",
    points: [
      <>
        <strong>Yes.</strong> A booking form needs a name, email, property address and the services; nothing more.
      </>,
      <>
        <strong>Identify clients by email,</strong> not by login. A repeat agent&apos;s email matches their existing
        record.
      </>,
      <>
        <strong>Send links, not passwords:</strong> the confirmation, schedule and payment links open the right page on
        their own.
      </>,
      <>
        <strong>Offer a password later,</strong> for the few clients who want one.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Yes. Your clients book online without an account when the booking form asks only for contact details, the
        property address and the services, and every later step arrives as a link in their email. That is how most real
        estate photographers should set it up, because a busy listing agent will skip a sign-up screen and call someone
        else.
      </p>
      <p>
        Online shops learned this years ago. In Baymard Institute&apos;s checkout research,{" "}
        <Ext href={BAYMARD_ABANDON}>18% of shoppers who abandoned an order</Ext> (setting aside those just browsing)
        said the site wanted them to create an account. Here is what to ask instead, and how the no-login flow works.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-to-ask",
      title: "What does a no-account booking form need?",
      tocLabel: "What the form needs",
      body: () => (
        <>
          <p>Ask only for what you need to quote, schedule and invoice the shoot:</p>
          <ComparisonTable
            caption="A no-login booking flow, step by step"
            columns={["Step", "What the client gives or does", "Login needed?"]}
            rows={[
              ["Request", "Name, email, phone, property address, services, preferred date, notes", "No"],
              ["Estimate", "Sees a price right away, including travel", "No"],
              ["Pick a time", "Chooses an open slot from the confirmation page or an emailed link", "No"],
              ["Approve and pay", "Opens the link in the project email", "No"],
              ["Download", "Opens the same link once photos are delivered", "No"],
            ]}
          />
          <p>
            The email address does the job a username would. It matches a repeat agent to their existing record, so their
            history, properties and payments stay in one place. Baymard&apos;s advice for online stores is to{" "}
            <Ext href={BAYMARD_DELAYED}>save account creation for the end</Ext> of checkout, and the same applies to you:
            let a client set a password after they have booked and been delivered, if they ever want one. For the fields to
            include on paper or online, see our{" "}
            <SiteLink href="/resources/real-estate-photography-order-form">real estate photography order form</SiteLink>.
          </p>
        </>
      ),
    },
    {
      id: "in-shootportal",
      title: "How does booking without an account work in ShootPortal?",
      tocLabel: "In ShootPortal",
      body: (ctx) => (
        <>
          <p>
            The Book a Shoot form lives on your ShootPortal website and portal address. It asks for first and last name,
            email, phone, company, the property address (with address suggestions as they type), the services, a
            preferred date and notes. No account is created and no password is asked for.
          </p>
          <p>
            When the agent submits, ShootPortal creates the client (or matches the existing one by email) and a new
            project, emails them a confirmation, and shows an instant estimate built from your service prices, with a
            travel fee from the real driving distance. If you turn on Instant Booking, the next screen offers open times
            that already allow for your hours, buffers, other shoots and drive time between them. You choose whether
            picking a time is optional or required. A schedule link sent by email lets them book later, still without a
            login.
          </p>
          <Figure caption="Real ShootPortal screens from the Coastal Light Media demo account: the request form the agent fills in (left) and the instant estimate they see right after on a phone (right).">
            <TwoSidedScreens
              business="request-form"
              businessLabel="The Book a Shoot form"
              client="phone-booking-estimate"
              clientLabel="What the agent sees next"
            />
          </Figure>
          <p>
            After that, every step is a link. As the product puts it: {CLIENT_ACCESS_ANSWER} The link in each project
            email works for 45 days, and clients can reschedule or cancel themselves within the notice you set.
          </p>
          <ProductCallout
            title="Let agents request, price and book a shoot without a login"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              Your Book a Shoot form creates the client and the project, shows an instant estimate with travel priced from
              real drive time, and can offer open times straight away. Approval, payment and downloads all open from the
              email link.
            </p>
          </ProductCallout>
          <p>
            Two limits to know: the form has no custom questions (no square footage or lockbox field), so agents put
            access details in the notes, and Instant Booking is off until you switch it on. See{" "}
            <SiteLink href="/photography-booking-software">photography booking software</SiteLink> for the full feature
            list, and our guide to{" "}
            <BlogLink slug="set-up-booking-system-real-estate-photography">setting up a booking system</BlogLink> for
            the order to do it in.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How do I stop spam or duplicate bookings without a login?",
      answerText:
        "Require an email and a real street address, and review new requests before you confirm a time if you get spam. ShootPortal also blocks the same form being submitted twice, and a repeat client's email matches their existing record instead of creating a duplicate.",
      answer: (
        <p>
          Require an email and a real street address, and review new requests before you confirm a time if you get spam.
          ShootPortal also blocks the same form being submitted twice, and a repeat client&apos;s email matches their
          existing record instead of creating a duplicate.
        </p>
      ),
    },
    {
      question: "Can a repeat agent get back to an earlier shoot without an account?",
      answerText:
        "Yes. The link in that project's emails opens it already signed in for 45 days, so they can download files again or check what they paid. Agents who want to sign in at any time can set a password later.",
      answer: (
        <p>
          Yes. The link in that project&apos;s emails opens it already signed in for 45 days, so they can download files
          again or check what they paid. Agents who want to sign in at any time can set a password later.
        </p>
      ),
    },
    {
      question: "Can clients pick a time slot without logging in?",
      answerText:
        "Yes, if you turn on Instant Booking. After the request, the client picks an open time on the confirmation page or from an emailed schedule link, which works for 90 days. If nothing suits them, the request still reaches you.",
      answer: (
        <p>
          Yes, if you turn on Instant Booking. After the request, the client picks an open time on the confirmation page
          or from an emailed <BlogLink slug="booking-link-with-available-times">schedule link</BlogLink>, which works for
          90 days. If nothing suits them, the request still reaches you.
        </p>
      ),
    },
    {
      question: "Do clients need an account to pay?",
      answerText:
        "No. ShootPortal payment links open a pay page without a login, and clients pay by card, or by bank transfer if your Stripe account supports it. The money goes to your own Stripe account.",
      answer: (
        <p>
          No. ShootPortal payment links open a pay page without a login, and clients pay by card, or by bank transfer if
          your Stripe account supports it. The money goes to your own Stripe account. See{" "}
          <BlogLink slug="get-paid-before-delivering-real-estate-photos">getting paid before you deliver</BlogLink>.
        </p>
      ),
    },
  ],
  related: ["set-up-booking-system-real-estate-photography", "booking-link-with-available-times", "travel-fee-based-on-drive-time"],
  cta: {
    title: "Let agents book a shoot without a password",
    body: "A short request form, an instant estimate with travel, open times around your drive time, and links that open approval, payment and downloads.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

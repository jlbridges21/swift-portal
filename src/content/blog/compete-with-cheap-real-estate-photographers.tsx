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

const STRIPE = "https://stripe.com/pricing";
const GOOGLE_REVIEWS = "https://support.google.com/business/answer/3474122?hl=en";

export const article: BlogArticle = {
  slug: "compete-with-cheap-real-estate-photographers",
  title: "How to compete with cheap real estate photographers (and stop racing to $99)",
  seoTitle: "How to compete with cheap real estate photographers",
  description:
    "Stripe takes $3.17 of a $99 card payment before gas or editing. Compete on speed and process instead: instant quotes, online booking and paid delivery.",
  excerpt:
    "You don't beat a $99 real estate photographer by charging $95. You win the agents who value their time with a faster, easier, more professional process: an instant quote, booking without phone tag, reliable reminders and branded delivery that unlocks when they pay. Here is the math on cheap pricing and the process that justifies yours.",
  category: "getting-clients",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-11",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "compete with cheap real estate photographers",
  secondaryKeywords: [
    "competing with cheap photographers",
    "$99 real estate photography",
    "real estate photographers undercutting prices",
    "how to justify real estate photography prices",
    "stand out as a real estate photographer",
    "real estate photography competition",
    "lowball real estate photographers",
  ],
  readingMinutes: 8,
  cover: {
    variant: "pricetag",
    tint: "amber",
    label: "Pricing Strategy",
    alt: "Illustration of a price tag on an amber background",
  },
  quickAnswer: {
    heading: "How do you compete with $99 real estate photographers?",
    points: [
      <>
        <strong>Don&apos;t match the price.</strong> A $99 shoot rarely covers drive time, editing and fees once you do
        the math.
      </>,
      <>
        <strong>Compete on the process:</strong> an instant quote on your website, booking without phone tag, reminders
        and a fast, branded delivery.
      </>,
      <>
        <strong>Make paying and downloading easy:</strong> one link, no account, files unlock when the invoice is paid.
      </>,
      <>
        <strong>Offer a smaller package, not a discount,</strong> and sell extras like a property website to the agents
        who want more.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The way to <strong>compete with cheap real estate photographers</strong> is to stop competing on price and win
        on experience and speed: answer with a price instantly, let agents book without a phone call, show up when you
        said you would and deliver fast in a way that looks professional. Agents who value their time and their brand
        will pay more for that, and the agents who only want the lowest number were never your best clients.
      </p>
      <p>
        I learned this on the Gulf Coast of Alabama, where the beach and condo market has no shortage of people with a
        camera. Clients complimented my process more than my photos. The free instant quote on my website set me apart
        before I took a single picture, and switching from Google Drive links to a proper delivery page made the same
        photos look like a more expensive service.
      </p>
    </>
  ),
  sections: [
    {
      id: "can-you-afford-99",
      title: "Can you afford to shoot real estate for $99?",
      tocLabel: "The $99 math",
      body: () => (
        <>
          <p>
            Before you consider matching a low price, run the numbers for one shoot. The example below uses round,
            plausible figures; put in your own.
          </p>
          <ComparisonTable
            caption="What is left of a $99 real estate shoot, example figures"
            columns={["Item", "Example", "Notes"]}
            rows={[
              ["Price", "$99.00", "What the agent pays"],
              ["Card processing", "−$3.17", "2.9% + 30¢ on a domestic card at Stripe's standard rate"],
              ["Time on site", "1 hour", "A small home, interiors, exteriors and a few drone shots"],
              ["Driving, round trip", "1 hour", "Two 30-minute drives"],
              ["Editing and upload", "1.5 hours", "Bracket merging, corrections, culling"],
              ["Admin", "0.5 hour", "Scheduling texts, invoice, delivery link"],
              ["Total time", "4 hours", "About $24 an hour before gas, insurance, gear and taxes"],
            ]}
            note={
              <>
                Card fee from <Ext href={STRIPE}>Stripe&apos;s pricing page</Ext> (2.9% + 30¢ per successful domestic
                card transaction), checked December 16, 2026. Time figures are an example, not survey data.
              </>
            }
          />
          <p>
            Four hours for about $96 is roughly $24 an hour before gas, insurance, drone and camera wear, software and
            self-employment tax. That is why many $99 shooters either cut the editing, stop answering messages or leave
            the business within a season. Use the{" "}
            <SiteLink href="/tools/photographer-hourly-rate-calculator">photographer hourly rate calculator</SiteLink> to
            find the rate you actually need, and our{" "}
            <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink> for
            what packages usually include at each level.
          </p>
        </>
      ),
    },
    {
      id: "what-agents-pay-for",
      title: "What do agents pay more for if not the photos?",
      tocLabel: "What agents pay for",
      body: () => (
        <>
          <p>
            Most agents can&apos;t tell a $99 photo from a $250 photo on a phone screen at a glance. They can tell the
            difference between a photographer who answers in an hour and one who answers tomorrow, and between a link
            that opens a clean gallery and a folder full of files named DSC_4471. What they pay for is lower risk and less
            work:
          </p>
          <ul>
            <li>
              <strong>A price right away.</strong> An agent who just took a listing wants to know the cost now, not after
              a phone call.
            </li>
            <li>
              <strong>A time without back-and-forth.</strong> Three texts to settle on Tuesday at 2 is three texts too
              many.
            </li>
            <li>
              <strong>Reliability.</strong> A reminder before the shoot, arriving on time and photos when promised.
            </li>
            <li>
              <strong>A delivery they are proud to forward</strong> to a seller, with MLS-size and print-size downloads.
            </li>
            <li>
              <strong>Simple payment</strong> by card from the same link.
            </li>
          </ul>
          <p>
            Our guide on <BlogLink slug="what-agents-look-for-in-a-photographer">what agents look for in a photographer</BlogLink>{" "}
            goes deeper. None of this costs much to deliver once it is systemized, and it is exactly where cheap
            competitors cut corners.
          </p>
        </>
      ),
    },
    {
      id: "how-to-win",
      title: "How to win against cheap photographers, step by step",
      tocLabel: "Six ways to win",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Put an instant quote on your website",
                body: "Let agents pick services and enter the address, and show the price on the spot, including any travel fee. It answers the first question before a competitor replies to their text.",
              },
              {
                title: "Let agents book a real time online",
                body: "Show open times that already account for your other shoots and the drive between them, so nothing you offer is impossible to keep.",
              },
              {
                title: "Confirm and remind automatically",
                body: "Send a confirmation when the shoot is booked and a reminder before it, so the house is ready and the seller isn't surprised.",
              },
              {
                title: "Deliver fast, on a page with your brand",
                body: "Replace cloud-folder links with a gallery that carries your logo and colors, with MLS-size and full-size downloads.",
              },
              {
                title: "Make paying the same step as downloading",
                body: "Send one link where the agent pays by card and downloads. You stop chasing invoices and they stop hunting for files.",
              },
              {
                title: "Ask for reviews the right way",
                body: "Send your Google review link or a QR code after a delivered job. Google allows asking but prohibits offering anything in exchange for reviews.",
              },
            ]}
          />
          <p>
            On reviews, Google&apos;s <Ext href={GOOGLE_REVIEWS}>Business Profile help page</Ext> says you can ask
            customers to use a link or scan a QR code, and that incentives for reviews are strictly prohibited. Our free{" "}
            <SiteLink href="/tools/google-review-qr-code-generator">Google review QR code generator</SiteLink> makes the
            code, and our guide to{" "}
            <BlogLink slug="how-to-get-reviews-from-real-estate-agents">getting reviews from real estate agents</BlogLink>{" "}
            has the wording.
          </p>
        </>
      ),
    },
    {
      id: "shootportal-process",
      title: "How to set up a premium booking-to-delivery process in ShootPortal",
      tocLabel: "Doing it in ShootPortal",
      body: (ctx) => (
        <>
          <p>
            This is the process I built ShootPortal to run, because doing it by hand is what makes the premium experience
            hard to keep up. Here is what each step looks like for you and for the agent.
          </p>
          <ul>
            <li>
              <strong>Instant estimate.</strong> The agent fills in the Book a Shoot form on your website or a town page,
              picks services and enters the address. The estimate is built from your own service prices, and a travel fee
              line is added from the real driving miles to the property if you set one.
            </li>
            <li>
              <strong>Instant Booking.</strong> If you turn it on (optional or required), the agent picks an open time
              right after the request. Times respect your working hours, minimum notice, buffers, maximum shoots per day
              and the drive from your previous shoot.
            </li>
            <li>
              <strong>Reminders.</strong> A shoot reminder goes to the client, and to you or the assigned photographer, 2,
              12, 24 or 48 hours before the shoot.
            </li>
            <li>
              <strong>Branded delivery.</strong> The client portal uses your logo, colors and portal name, and can run on
              your own domain. Agents open it from the email link without creating an account and download MLS-size or
              full-size photos.
            </li>
            <li>
              <strong>Paid before download.</strong> With Unlock downloads after delivery on, previews show right away and
              full-resolution downloads open when the project is delivered, which happens automatically when a card
              payment clears the balance (if payment automation is on).
            </li>
          </ul>
          <Figure caption="Real ShootPortal screen: right after requesting a shoot, the client sees the instant estimate and picks an open time that already accounts for drive time (sample data).">
            <AppScreen view="booking-times" />
          </Figure>
          <ProductCallout title="Give agents an instant quote and a bookable time before the $99 shooter answers their text">
            <p>
              Your website and Book a Shoot form, travel priced from real drive time, Instant Booking and branded,
              pay-to-download delivery are all in one plan
              {ctx.studioMonthly ? <> at {ctx.studioMonthly} a month</> : null}, with 0% taken from client payments.
            </p>
          </ProductCallout>
          <Callout tone="note" title="What ShootPortal won't do for you">
            <p>
              It doesn&apos;t edit photos for you with AI, create floor plans or 3D tours, or send text messages. Delivery
              speed still depends on your editing; ShootPortal removes the admin around it.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "talk-about-price",
      title: "What to say when an agent mentions a cheaper photographer",
      tocLabel: "What to say about price",
      body: () => (
        <>
          <p>
            Don&apos;t argue about the other photographer. Talk about what the agent gets and what it saves them. A few
            lines that work in a text or email:
          </p>
          <ul>
            <li>
              &quot;Totally fair to compare. With me you get the price and a time on my website in under a minute, a
              reminder before the shoot and photos on a branded page with MLS-size downloads.&quot;
            </li>
            <li>
              &quot;If budget is tight on this one, my Essentials package covers the MLS photos without the extras. Want
              me to send that instead?&quot;
            </li>
            <li>
              &quot;Happy to do a first shoot so you can see the process. If it doesn&apos;t save you time, no hard
              feelings.&quot;
            </li>
          </ul>
          <p>
            The second line matters most. A smaller package with fewer photos and no drone protects your rate better than
            a discount, because the price per deliverable stays the same. Our{" "}
            <BlogLink slug="photography-packages">photography packages guide</BlogLink> shows how to build that tier.
          </p>
        </>
      ),
    },
    {
      id: "grow-the-ticket",
      title: "How to earn more per agent instead of charging less",
      tocLabel: "Earn more per agent",
      body: () => (
        <>
          <p>
            Cheap photographers compete for the first shoot. You can compete for the relationship: the agent who books
            twenty listings a year is worth far more than one bargain shoot. Two levers help.
          </p>
          <p>
            <strong>Add-ons that save the agent work.</strong> Twilight, drone, video and a single-property website or
            social graphics for the listing. In ShootPortal, the Marketing Kit builds a property website and social media
            posts from the delivered photos, and you can include them in a package or sell them as paid add-ons. Our guide
            on <BlogLink slug="how-to-upsell-real-estate-agents">upselling real estate agents</BlogLink> covers what sells.
          </p>
          <p>
            <strong>Remembering everything.</strong> When an agent relists a house you shot last year, knowing what you
            shot and charged there makes you the easy choice. ShootPortal keeps property history on each client record for
            that reason. For finding those agents in the first place, see{" "}
            <BlogLink slug="how-to-get-real-estate-photography-clients">how to get real estate photography clients</BlogLink>{" "}
            and the <SiteLink href="/photography-booking-software">photography booking software</SiteLink> page for the
            booking side.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Should I lower my prices to compete with cheap real estate photographers?",
      answerText:
        "Usually not. A $99 shoot rarely covers driving, editing, fees and gear once you count every hour. Offer a smaller package with fewer deliverables instead of a discount, and compete on speed, reliability and an easier booking and delivery process.",
      answer: (
        <p>
          Usually not. A $99 shoot rarely covers driving, editing, fees and gear once you count every hour. Offer a smaller
          package with fewer deliverables instead of a discount, and compete on speed, reliability and an easier booking
          and delivery process.
        </p>
      ),
    },
    {
      question: "Why do agents hire $99 photographers?",
      answerText:
        "Mostly for lower-priced listings where the agent's commission is small, or because they haven't seen what a better process saves them. Those agents may never be your best clients, and that's fine: focus on agents who list often and care about speed and presentation.",
      answer: (
        <p>
          Mostly for lower-priced listings where the <BlogLink slug="nar-settlement-real-estate-photographers">agent&apos;s commission is small</BlogLink>, or because they haven&apos;t seen
          what a better process saves them. Those agents may never be your best clients, and that&apos;s fine: focus on
          agents who list often and care about speed and presentation.
        </p>
      ),
    },
    {
      question: "How can a new real estate photographer stand out?",
      answerText:
        "Make the experience easy before your portfolio is big: an instant quote on your website, online booking, a reminder before every shoot, fast delivery on a branded page and simple payment. Then ask every happy agent for a Google review through your review link.",
      answer: (
        <p>
          Make the experience easy before your portfolio is big: an instant quote on your website, online booking, a
          reminder before every shoot, fast delivery on a branded page and simple payment. Then ask every happy agent for
          a Google review through your review link.
        </p>
      ),
    },
    {
      question: "Is it OK to offer a discount for a Google review?",
      answerText:
        "No. Google's Business Profile rules prohibit offering incentives such as discounts in exchange for reviews. You can ask customers to leave a review through your review link or a QR code.",
      answer: (
        <p>
          No. Google&apos;s Business Profile rules prohibit offering incentives such as discounts in exchange for reviews.
          You can ask customers to leave a review through your review link or a QR code.
        </p>
      ),
    },
    {
      question: "Can clients book and pay without creating an account in ShootPortal?",
      answerText:
        "Yes. The Book a Shoot form needs no account, and the link in each project email signs the client in without a password. They can approve the proposal, pay by card and download from that link.",
      answer: (
        <p>
          Yes. The Book a Shoot form needs no account, and the link in each project email signs the client in without a
          password. They can approve the proposal, pay by card and download from that link.
        </p>
      ),
    },
  ],
  related: ["what-agents-look-for-in-a-photographer", "real-estate-photography-pricing-guide", "how-to-upsell-real-estate-agents"],
  cta: {
    title: "Win on process: instant quotes, online booking and paid delivery",
    body: "Agents get a price and a bookable time from your website, a reminder before the shoot and a branded page where they pay and download. You get the admin off your plate.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

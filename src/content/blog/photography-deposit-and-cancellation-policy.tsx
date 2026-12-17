import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, SiteLink } from "@/components/blog/article-parts";
import { DocumentCard } from "@/components/blog/business-diagrams";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";

// Official sources checked December 16, 2026.
const STRIPE_PRICING = "https://stripe.com/pricing";
const STRIPE_REFUNDS = "https://docs.stripe.com/refunds";
const ECFR_107_51 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.51";
const FAA_TFR = "https://www.faa.gov/uas/getting_started/temporary_flight_restrictions";

export const article: BlogArticle = {
  slug: "photography-deposit-and-cancellation-policy",
  title: "Photography Deposit Policy and Cancellation Policy: Amounts, Weather Rules and Sample Wording",
  seoTitle: "Photography Deposit Policy: Amounts, Refunds, Sample Text",
  description:
    "Stripe keeps its processing fee when you refund a deposit, so refund terms cost you. Choose a deposit size, weather and late-cancel rules, and copy a sample.",
  excerpt:
    "How to write a photography deposit policy and cancellation policy for real estate and drone work: deposit size options, refundable and non-refundable wording, weather reschedules for drone flights, late cancellation fees, no-shows, and a sample policy to adapt and have a lawyer review.",
  category: "pricing-payments",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "photography deposit policy",
  secondaryKeywords: [
    "photography cancellation policy",
    "non-refundable deposit photography",
    "photography deposit amount",
    "photography late cancellation fee",
    "drone weather reschedule policy",
    "photography no-show fee",
    "photography reschedule policy",
    "booking deposit wording",
  ],
  readingMinutes: 7,
  cover: {
    variant: "invoice",
    tint: "amber",
    label: "Policy Guide",
    alt: "Illustration of an invoice with a payment due on an amber background",
  },
  quickAnswer: {
    heading: "What should a photography deposit policy say?",
    points: [
      <>
        <strong>The amount:</strong> a flat fee, a percent of the total or full prepayment, by job type.
      </>,
      <>
        <strong>Whether it&apos;s refundable,</strong> and that it&apos;s applied to the final bill.
      </>,
      <>
        <strong>Weather rules:</strong> drone flights the pilot cancels for weather or airspace reschedule at no charge.
      </>,
      <>
        <strong>Late cancels and no-shows:</strong> a notice period, then a fee or a forfeited deposit.
      </>,
      <>
        <strong>Where it&apos;s agreed:</strong> on the quote or contract the client accepts, before you hold the date.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        A <strong>photography deposit policy</strong> states how much the client pays to hold a date, whether that
        money is refundable, and what happens if they cancel, reschedule or don&apos;t show. For real estate and drone
        work, it also needs a weather rule, because some flights can&apos;t legally happen on the booked day.
      </p>
      <p>
        Refunds aren&apos;t free for you either: Stripe says the processing fees on the original payment aren&apos;t
        returned when you refund. This guide covers deposit sizes, refund wording, weather, late cancels and no-shows,
        then gives sample policy text. Consumer and contract law vary by state, so treat the samples as a starting
        point, not legal advice.
      </p>
    </>
  ),
  sections: [
    {
      id: "deposit-size",
      title: "How much deposit should a photographer take?",
      tocLabel: "Deposit size",
      body: () => (
        <>
          <p>
            There is no published standard, so size the deposit to cover what you lose if the client cancels late: the
            time slot you can&apos;t resell, any prep and travel, and payment fees. The options:
          </p>
          <ComparisonTable
            caption="Deposit options for real estate, drone and video work"
            columns={["Option", "How it works", "Good for"]}
            rows={[
              ["Flat amount", "A set figure per job, such as one fee for every shoot", "Standard listing shoots with similar prices"],
              ["Percent of the total", "A share of the quote, applied to the balance", "Larger or custom jobs where totals vary"],
              ["Full prepayment", "The whole fee before the shoot", "New clients, rush jobs, one-off commercial work"],
              ["No deposit", "Pay on delivery or before download", "Repeat agents with a good payment record"],
            ]}
          />
          <p>
            Many photographers mix them: no deposit for regular agents, a deposit for new clients, and a larger one for
            video, twilight and weekend dates that are hard to rebook. Card fees apply to deposits too: Stripe lists{" "}
            <Ext href={STRIPE_PRICING}>2.9% + 30¢ per successful US card charge</Ext>. To set up the payment side, read
            how to <BlogLink slug="collect-deposits-online-photographers">collect deposits online</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "refundable",
      title: "Should a photography deposit be refundable or non-refundable?",
      tocLabel: "Refundable or not",
      body: () => (
        <>
          <p>
            The words matter. A <SiteLink href="/glossary#deposit">deposit</SiteLink> is usually applied to the final bill
            and may be refundable under stated conditions. A <SiteLink href="/glossary#retainer">retainer</SiteLink> is
            often described as payment for reserving your time. Pick one term and define it in the policy, instead of
            relying on the label.
          </p>
          <ul>
            <li>
              <strong>Refundable until a cutoff:</strong> fully refunded if canceled at least [number] hours before the
              shoot, kept after that. Clear and easy to accept.
            </li>
            <li>
              <strong>Non-refundable, transferable:</strong> not refunded, but moved once to a new date within [number]
              days. Clients take this better than a flat no-refund rule.
            </li>
            <li>
              <strong>Non-refundable:</strong> kept on any client cancellation. Simple, but whether it holds up depends
              on your state&apos;s law and how the client agreed to it.
            </li>
          </ul>
          <p>
            Whichever you choose, say you&apos;ll refund in full if <em>you</em> cancel. And remember refunds cost money:{" "}
            <Ext href={STRIPE_REFUNDS}>Stripe&apos;s refund docs</Ext> say the original processing fees aren&apos;t
            returned, which is one reason many photographers prefer moving a deposit to a new date over refunding it.
          </p>
          <Callout tone="warning" title="Not legal advice">
            Consumer protection and contract rules on deposits and cancellation fees vary by state, and homeowner clients
            may be treated differently from agents and businesses. Have a lawyer review your policy.
          </Callout>
        </>
      ),
    },
    {
      id: "weather",
      title: "How should weather and reschedules work for drone shoots?",
      tocLabel: "Weather and drones",
      body: () => (
        <>
          <p>
            A <BlogLink slug="drone-rain-cold-weather">drone pilot can&apos;t always fly</BlogLink> on the booked day, and the client shouldn&apos;t pay for that. Under{" "}
            <Ext href={ECFR_107_51}>14 CFR 107.51</Ext>, Part 107 flights need at least 3 statute miles of visibility and
            must stay at least 500 feet below clouds. Wind beyond your aircraft&apos;s limits, rain and{" "}
            <Ext href={FAA_TFR}>temporary flight restrictions</Ext> can also ground a flight.
          </p>
          <p>Write the weather rule so nobody argues on the morning of the shoot:</p>
          <ul>
            <li>
              <strong>The pilot decides.</strong> The remote pilot in command calls the flight, and that call is final.
            </li>
            <li>
              <strong>Pilot weather calls are free.</strong> The drone portion moves to the next open date at no charge,
              and the deposit carries over.
            </li>
            <li>
              <strong>Split the job if needed.</strong> Shoot interiors as booked and return for aerials, with or
              without a second trip fee (say which).
            </li>
            <li>
              <strong>Cosmetic weather is different.</strong> If the client wants <BlogLink slug="sky-replacement-real-estate">blue skies</BlogLink> for photos that could
              legally be taken, a client-requested move follows the normal reschedule rules.
            </li>
          </ul>
          <p>
            Where afternoon storms are common in summer, such as along the Gulf Coast, offering a morning backup slot
            up front saves a round of messages.
          </p>
        </>
      ),
    },
    {
      id: "late-cancel",
      title: "What late cancellation and no-show fees are fair?",
      tocLabel: "Late cancels and no-shows",
      body: () => (
        <>
          <p>
            Tie fees to notice, because short notice is what costs you the slot. Here is an example ladder. The cutoffs
            and amounts are illustrative; set your own.
          </p>
          <ComparisonTable
            caption="Example cancellation ladder (illustrative, adjust to your market)"
            columns={["When the client cancels", "Example rule"]}
            rows={[
              ["More than 48 hours before", "Free reschedule; deposit refunded or carried over"],
              ["24 to 48 hours before", "Deposit carried over once; a second move forfeits it"],
              ["Less than 24 hours before", "Deposit kept, or a set late-cancel fee if you take no deposit"],
              ["No-show or no access on arrival", "Deposit kept plus a trip fee; waiting time limited to [number] minutes"],
              ["Photographer cancels", "Full refund, or the client's choice of a new date"],
            ]}
          />
          <p>
            Define &quot;no access&quot;: a locked lockbox, an occupied home that isn&apos;t ready, or nobody answering
            within a stated wait. If you pay a{" "}
            <BlogLink slug="how-much-to-pay-second-shooter">second shooter</BlogLink> a late-cancel amount, make your
            client fee at least cover it.
          </p>
        </>
      ),
    },
    {
      id: "sample-policy",
      title: "Sample photography deposit and cancellation policy",
      tocLabel: "Sample policy",
      body: () => (
        <>
          <DocumentCard eyebrow="Sample policy: have a lawyer review" title="Deposit, cancellation and weather policy">
            <p>
              <strong>Deposit.</strong> A deposit of [amount or percent of the total] is due when you approve the quote.
              Your date is held once the deposit is paid. The deposit is applied to your final invoice.
            </p>
            <p>
              <strong>Rescheduling.</strong> You may reschedule once at no charge with at least [48] hours&apos; notice.
              Your deposit carries over to the new date if it is within [60] days.
            </p>
            <p>
              <strong>Cancellation.</strong> With at least [48] hours&apos; notice, your deposit is [refunded / carried
              over]. With less notice, the deposit is kept to cover the reserved time.
            </p>
            <p>
              <strong>No access.</strong> If the property is not accessible or ready within [15] minutes of the
              scheduled time, the appointment counts as a late cancellation and a trip fee of [amount] applies.
            </p>
            <p>
              <strong>Weather and drone flights.</strong> The remote pilot decides whether a flight is legal and safe. If
              weather, airspace or a flight restriction prevents a flight, the drone portion is rescheduled at no
              charge.
            </p>
            <p>
              <strong>If we cancel.</strong> If we must cancel, you can choose a full refund or a new date.
            </p>
          </DocumentCard>
          <p>
            Put this text in your agreement, not only on your website. The{" "}
            <BlogLink slug="photography-contract-template">photography contract template</BlogLink> shows where it fits
            alongside payment, usage and drone clauses.
          </p>
        </>
      ),
    },
    {
      id: "get-agreed",
      title: "How do you get clients to agree to your deposit policy?",
      tocLabel: "Getting it agreed",
      body: (ctx) => (
        <>
          <p>
            Show the policy at the moment of commitment: on the quote, next to the deposit amount, and in the agreement
            the client signs. A policy the client never saw is hard to enforce and harder to explain. Mention the key
            points again in the booking confirmation so nobody is surprised.
          </p>
          <ProductCallout
            title="Take the deposit the moment the client approves the quote"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              In ShootPortal you set a deposit as a percent or a fixed amount, and approving the proposal opens checkout
              for it straight away, paid by card, wallet or optional ACH through <BlogLink slug="stripe-vs-square-vs-paypal-for-photographers">Stripe to your own account</BlogLink>. To get a
              signed policy, upload your PDF agreement to the project&apos;s Files and the client signs from a
              login-free link. There are no contract templates, so you bring the PDF.
            </p>
          </ProductCallout>
          <p>
            For balances and receipts, see <SiteLink href="/photography-invoicing-software">photography invoicing software</SiteLink>.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Take the deposit as soon as the quote is approved"
            body={
              <>
                Send a proposal with your deposit terms, take the deposit on approval, and keep the signed policy in the
                project&apos;s Files.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is a non-refundable photography deposit legal?",
      answerText:
        "Often, but it depends on your state's law, who the client is and how the terms were agreed. A clear policy the client accepted before paying is easier to defend. Have a lawyer in your state review the wording.",
      answer: (
        <p>
          Often, but it depends on your state&apos;s law, who the client is and how the terms were agreed. A clear policy
          the client accepted before paying is easier to defend. Have a lawyer in your state review the wording.
        </p>
      ),
    },
    {
      question: "Should real estate agents pay a deposit?",
      answerText:
        "It depends on the agent. Many photographers skip deposits for repeat agents who pay on time and require one for new clients, video, twilight and weekend dates. Say which jobs need one on your price list.",
      answer: (
        <p>
          It depends on the agent. Many photographers skip deposits for repeat agents who pay on time and require one for
          new clients, video, twilight and weekend dates. Say which jobs need one on your price list.
        </p>
      ),
    },
    {
      question: "What happens to the deposit if a drone shoot is rained out?",
      answerText:
        "Under a fair policy it carries over. If the pilot cancels the flight for weather, airspace or a flight restriction, the drone portion is rescheduled at no charge and the deposit moves to the new date.",
      answer: (
        <p>
          Under a fair policy it carries over. If the pilot cancels the flight for weather, airspace or a flight
          restriction, the drone portion is rescheduled at no charge and the deposit moves to the new date.
        </p>
      ),
    },
    {
      question: "What is the difference between a deposit and a retainer?",
      answerText:
        "A deposit is usually part payment applied to the final bill and may be refundable under stated conditions. A retainer is often described as a fee for reserving your time. Define whichever term you use in your policy.",
      answer: (
        <p>
          A deposit is usually part payment applied to the final bill and may be refundable under stated conditions. A
          retainer is often described as a fee for reserving your time. Define whichever term you use in your policy.
        </p>
      ),
    },
    {
      question: "Do I lose the card fee if I refund a deposit?",
      answerText:
        "With Stripe, yes. Stripe's refund documentation says the processing fees from the original payment aren't returned. Moving the deposit to a new date avoids that cost.",
      answer: (
        <p>
          With Stripe, yes. Stripe&apos;s refund documentation says the processing fees from the original payment
          aren&apos;t returned. Moving the deposit to a new date avoids that cost.
        </p>
      ),
    },
  ],
  related: [
    "collect-deposits-online-photographers",
    "photography-contract-template",
    "late-payment-email-templates-photographers",
  ],
  cta: {
    title: "Take the deposit as soon as the quote is approved",
    body: "Send a proposal with your deposit terms, take the deposit when the client approves, and keep the signed policy in the project's Files.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

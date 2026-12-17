import { FreeResourceCallout } from "@/components/blog/free-resource-callout";
import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  InlineCta,
  KeyTakeaways,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { DocumentCard, PaymentFlowDiagram, SampleEstimate } from "@/components/blog/business-diagrams";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { AllInOnePlatform, AppScreen, PhoneScreen, ScreenTrio, TwoSidedScreens } from "@/components/blog/app-screen";

export const article: BlogArticle = {
  slug: "get-paid-before-delivering-real-estate-photos",
  title: "Photography Payment Before Delivery: How to Get Paid Before You Send Real Estate Photos",
  seoTitle: "Photography Payment Before Delivery: Policy + Templates",
  description:
    "Set up photography payment before delivery: deposits, travel fees, preview-then-unlock downloads and no-login pay links, plus a policy and email to copy.",
  excerpt:
    "Late payments usually come from unclear terms, not bad clients. Here's how to price the job upfront, take a deposit, let agents preview, and unlock downloads the moment they pay, without straining the relationship.",
  category: "pricing-payments",
  authorId: "jackson-bridges",
  publishedAt: "2026-10-15",
  updatedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-03",
  primaryKeyword: "photography payment before delivery",
  secondaryKeywords: [
    "real estate photography payment policy",
    "pay to download photos",
    "real estate photographer deposit",
    "lock photo downloads until paid",
    "real estate photography payment link",
    "travel fee calculator by mileage",
    "get paid faster photography",
    "sell property websites to agents",
  ],
  readingMinutes: 12,
  cover: {
    variant: "invoice",
    tint: "indigo",
    label: "Payments Guide",
    alt: "Illustration of an invoice with a paid checkmark on an indigo background",
  },
  disclosure: true,
  quickAnswer: {
    heading: "The short answer",
    points: [
      <>
        <strong>Agree on payment before the shoot.</strong> Put a short payment policy on every estimate: when the
        deposit is due, when the balance is due, and when files unlock.
      </>,
      <>
        <strong>Quote the full price upfront,</strong> including the travel fee by driving distance, so the invoice never
        surprises the agent.
      </>,
      <>
        <strong>Let agents preview, then unlock downloads on payment.</strong> They see every photo right away; full-size
        and MLS files open the moment the balance is paid.
      </>,
      <>
        <strong>Make paying a one-minute job:</strong> a pay link that opens without a login, with card, Apple Pay, Google
        Pay or bank transfer.
      </>,
      <>
        <strong>Let software enforce it.</strong> ShootPortal (our product) takes the deposit when the agent approves
        the proposal, sends the pay link, and unlocks downloads when the balance clears. It takes 0% of your payments.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Photography payment before delivery</strong> means the client pays the balance before they can download
        the final files. It is the single policy that ends most collection problems for real estate photographers. The
        photos still go up on time, the agent can still see them, but the full-size downloads wait for the payment.
      </p>
      <p>
        I shoot real estate and drone work on the Gulf Coast, and the &quot;delivered, not paid&quot; folder is something
        most of us have had. Nobody meant to stiff anyone. The invoice just sank in an agent&apos;s inbox once they already
        had the files. Chasing a <BlogLink slug="realtor-wont-pay-photographer">few dozen small balances</BlogLink> every month is unpaid work, and it turns friendly clients into
        awkward conversations.
      </p>
      <p>
        This guide covers why payments run late, the payment models you can choose from, how to quote travel so the total
        never surprises anyone, a policy and an agent email you can adapt, and how to set it up in ShootPortal so the agent
        previews, pays and downloads in one branded place. It ends with the part most photographers skip: earning more on
        the same invoice.
      </p>
      <Callout tone="note" title="Not legal advice">
        <p>
          This is general business guidance. Payment terms, deposits and withholding deliverables are governed by your
          agreements and local law. Have an attorney review your policy before you rely on it.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "why-late-payments",
      title: "Why do real estate photographers get paid late?",
      tocLabel: "Why payments run late",
      body: () => (
        <>
          <p><BlogLink slug="late-payment-email-templates-photographers">Late payment</BlogLink> is rarely bad intent. It comes from a few structural problems you can fix:</p>
          <ul>
            <li>
              <strong>Delivery comes first, invoice second.</strong> Once the agent has the files, the urgency is gone.
              Your invoice competes with everything else in their week.
            </li>
            <li>
              <strong>No policy was ever stated.</strong> If timing wasn&apos;t agreed upfront, every agent falls back on
              whatever their last photographer did.
            </li>
            <li>
              <strong>The total changed.</strong> A travel fee or add-on that shows up for the first time on the invoice
              invites a &quot;wait, what&apos;s this?&quot; email, and a delay.
            </li>
            <li>
              <strong>Agents expect to pay at closing.</strong> Many are <BlogLink slug="nar-settlement-real-estate-photographers">paid from commission</BlogLink>, so paying vendors then feels
              natural. It leaves you financing their listing for weeks or months, with the risk that it expires.
            </li>
            <li>
              <strong>Paying is inconvenient.</strong> A PDF with bank details is easy to postpone. A link that opens a
              card payment on a phone isn&apos;t.
            </li>
            <li>
              <strong>Nobody knows who pays.</strong> Agent, team lead, brokerage or seller? If nobody knows, nobody pays.
            </li>
          </ul>
          <p>
            Every fix below addresses one of these: agree terms early, price the whole job upfront, make paying easy, and
            tie payment to the moment the client wants something from you.
          </p>
        </>
      ),
    },
    {
      id: "payment-approaches",
      title: "Payment before delivery vs. other payment models",
      tocLabel: "Payment models compared",
      body: () => (
        <>
          <p>
            There&apos;s no single right model. Each trades cash-flow safety for convenience differently, and many
            businesses use two: a stricter model for new clients and a looser one for long-standing agents.
          </p>
          <ComparisonTable
            caption="Real estate photography payment models: pros and cons"
            columns={["Model", "How it works", "Pros", "Cons"]}
            rows={[
              [
                "Pay in full upfront",
                "Agent pays when approving the estimate",
                "No collection risk; simplest to run",
                "Friction for new agents; refunds for cancellations or weather",
              ],
              [
                "Deposit + balance",
                "Deposit on approval, balance before download",
                "Secures the date; covers travel and prep",
                "Two payments to track; deposit terms must be clear",
              ],
              [
                "Pay before download",
                "Agent previews the media; downloads unlock once paid",
                "Agent sees the work first; payment happens when they want the files",
                "Needs software that ties payment to downloads",
              ],
              [
                "Net terms",
                "Invoice on delivery, due in a set number of days",
                "Familiar to brokerages and commercial clients",
                "You carry the risk and do the chasing",
              ],
              [
                "Pay at closing",
                "Collected when the property closes, through a third-party service",
                "Matches how many agents are paid",
                "Long wait for cash; listings that don't sell complicate collection",
              ],
            ]}
            note="Editorial comparison. Which model suits you depends on your market, client mix and agreements."
          />
          <p>
            The strongest combination for most real estate work is a <strong>deposit for new clients and larger jobs</strong>
            , plus <strong>pay before download</strong> for everyone. The deposit protects the date; the download lock
            protects the files.
          </p>
          <h3>What about pay at closing?</h3>
          <p>
            Agents ask for it because that&apos;s when they&apos;re paid. Some real estate media platforms offer it through
            third-party services; Spiro, for example, documents a{" "}
            <Ext href="https://knowledge.gotitus.com/email-your-agent-network-spiro">pay-at-close option through Titus</Ext>
            . If you go that route, read the service&apos;s terms on fees and on what happens when a listing doesn&apos;t
            close. For most photographers, pay before download is the better default: the agent gets instant previews and
            pays from a phone in the minute they want the files, and you&apos;re paid this week instead of at closing.
          </p>
        </>
      ),
    },
    {
      id: "price-it-upfront",
      title: "Quote the whole price upfront, travel fee included",
      tocLabel: "Price it upfront",
      body: () => (
        <>
          <p>
            The easiest invoice to collect is one the agent already agreed to. That means the number they see when they
            book is the number they pay, including travel. Travel is where most surprise totals come from, so price it the
            way you actually drive: by <strong>driving distance</strong>, not by ZIP code or straight-line radius. A ZIP
            code can be 5 miles across or 40, and two homes the same distance apart on a map can be very different drives
            when there&apos;s a bay or a bridge in the way.
          </p>
          <h3>Two simple ways to set a travel fee</h3>
          <ul>
            <li>
              <strong>Per mile with free miles.</strong> For example: the first 20 miles are free, then $1.50 per mile
              (one way). A home 38 driving miles away is 18 billable miles, so the fee is $27.
            </li>
            <li>
              <strong>Distance tiers.</strong> For example: up to 25 miles free, 26 to 50 miles $40, 51 to 75 miles $75.
              Easier to explain to agents, and easy to print on your services page.
            </li>
          </ul>
          <p>
            Add a cap if you want one, and decide what happens past it. Beyond your normal area, many photographers quote
            the job by hand instead of applying a formula. The numbers above are illustrations; set yours from your real
            cost per mile and the time you lose on the road. Our{" "}
            <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink> covers
            packages and add-ons in depth.
          </p>
          <Figure caption="Illustrative estimate with example prices. The travel line comes from the driving distance to the property, so the agent sees it before approving.">
            <SampleEstimate
              title="Signature package · 27 Harbor Light Lane"
              client="Example agent"
              lines={[
                { label: "Signature: photos + aerials", amount: 325 },
                { label: "Twilight exterior", amount: 75 },
                { label: "Travel fee", detail: "38 driving miles, first 20 free, $1.50/mile", amount: 27 },
              ]}
              depositPercent={25}
            />
          </Figure>
          <ProductCallout title="An instant estimate with the travel fee already on it">
            <p>
              In ShootPortal, the agent fills in your branded Book a Shoot form with address lookup and your service
              catalog, and sees a preliminary estimate from your prices right away, including a travel fee from the real
              driving distance. You choose per mile with free miles, or distance tiers, with a maximum fee (trips over it are quoted by hand), and addresses
              outside your area can require a quote. If you turn on Instant Booking, the agent can pick an open time next;
              it stays optional, so you can keep scheduling every shoot yourself.
            </p>
          </ProductCallout>
          <Figure caption="Real ShootPortal screen: right after requesting a shoot, the agent sees the instant estimate, then chooses to book a time now or request without scheduling.">
            <PhoneScreen view="phone-booking-estimate" />
          </Figure>
          <p>
            More on the booking side, including how open times account for drive time between your shoots, is on our{" "}
            <SiteLink href="/photography-booking-software">photography booking software</SiteLink> page.
          </p>
        </>
      ),
    },
    {
      id: "payment-policy",
      title: "Write a payment policy clients can read in 30 seconds",
      tocLabel: "Payment policy template",
      body: () => (
        <>
          <p>
            A good policy is short, specific and visible: on your website, on every estimate, and in your booking
            confirmation. It answers five questions: when do I pay, how do I pay, what does travel cost, what if I cancel,
            and when do I get my files. Start from this example.
          </p>
          <Figure caption="Example payment policy for illustration only. Adapt it with your attorney and to your local laws before using it.">
            <DocumentCard eyebrow="Example policy (adapt with your attorney)" title="Payment & Delivery Policy">
              <p>
                <strong>Booking.</strong> Shoots are confirmed once the estimate is approved. New clients pay a deposit of
                [X%] at approval; this secures the date and covers scheduling and travel.
              </p>
              <p>
                <strong>Travel.</strong> Homes more than [X] driving miles from [base town] include a travel fee, shown on
                your estimate before you approve it.
              </p>
              <p>
                <strong>Balance.</strong> The remaining balance is requested when your media is ready. Pay online by card,
                Apple Pay, Google Pay or bank transfer from the payment link. No account needed.
              </p>
              <p>
                <strong>Delivery.</strong> You can preview all media as soon as it&apos;s uploaded. Full-size and MLS-size
                downloads unlock once the balance is paid.
              </p>
              <p>
                <strong>Rescheduling and cancellations.</strong> Weather reschedules are free. Cancellations with less than
                [X hours] notice forfeit the deposit.
              </p>
              <p>
                <strong>Revisions.</strong> Edits within the agreed scope are included. Reshoots or extra services are
                quoted separately.
              </p>
              <p>
                <strong>Usage.</strong> Your license to use the media to market the listing begins once payment is
                complete, as described in our terms.
              </p>
            </DocumentCard>
          </Figure>
          <Callout tone="warning" title="Check the details locally">
            <p>
              Rules on deposits, non-refundable fees and licensing vary by jurisdiction. The bracketed values are
              placeholders, not recommendations.
            </p>
          </Callout>
          <FreeResourceCallout resource="photography-invoice" />
        </>
      ),
    },
    {
      id: "deposits-full-partial",
      title: "How much deposit should a real estate photographer charge?",
      tocLabel: "Deposits",
      body: () => (
        <>
          <p>
            For the mechanics, see how photographers <BlogLink slug="collect-deposits-online-photographers">collect deposits online</BlogLink>.
          </p>
          <p>
            There&apos;s no industry standard number. Deposits are your best tool against <BlogLink slug="photography-deposit-and-cancellation-policy">no-shows and last-minute
            cancellations</BlogLink>, but they add friction, so use them where they matter most:
          </p>
          <ul>
            <li>
              <strong>New clients.</strong> You don&apos;t have a payment history with them yet.
            </li>
            <li>
              <strong>Large or custom jobs.</strong> <BlogLink slug="luxury-real-estate-photography">Luxury listings</BlogLink>, twilights, video and drone work where you commit a big
              block of time.
            </li>
            <li>
              <strong>Long drives.</strong> If travel is a real part of the cost, a deposit covers it whether or not the
              shoot happens.
            </li>
            <li>
              <strong>Hard-to-reschedule slots.</strong> Peak-season mornings and golden-hour times you&apos;ll turn other
              work away for.
            </li>
          </ul>
          <h3>Percentage or fixed amount?</h3>
          <p>
            A percentage scales with the job and feels fair on big quotes. A fixed amount is easier to explain on small
            standard packages. A simple rule of thumb: make the deposit at least cover your travel and the value of the
            slot you&apos;re holding. Either way, state it on the estimate so it&apos;s agreed before approval.
          </p>
          <h3>When to skip the deposit</h3>
          <p>
            On small standard packages for agents with a good record, a deposit can be more admin than it&apos;s worth. Pay
            before download alone is often enough. Choose exceptions on purpose, per client, instead of drifting into them.
          </p>
          <FreeResourceCallout tool="real-estate-pricing" note="Set package prices for every home size first, then decide where a deposit makes sense." />
        </>
      ),
    },
    {
      id: "delivery-policy",
      title: "Preview first, download after payment",
      tocLabel: "Preview, then unlock",
      body: (ctx) => (
        <>
          <p>
            The most agent-friendly way to get paid before delivery is to separate <em>seeing</em> the media from{" "}
            <em>downloading</em> it. The agent confirms the shoot went well and plans the listing; you&apos;re paid before
            the full files leave your hands. There are two common versions:
          </p>
          <ul>
            <li>
              <strong><BlogLink slug="how-to-watermark-photos-for-clients">Watermarked</BlogLink> or low-resolution proofs.</strong> You send a proof set, then the full files after
              payment. Works with any tool, but it means two uploads, and watermarks annoy agents who want to show the
              seller.
            </li>
            <li>
              <strong>Locked downloads.</strong> You upload the finals once to a portal where the client can view
              everything, and downloads stay locked until the balance is paid. One upload, and unlocking is automatic.
            </li>
          </ul>
          <Figure caption="Conceptual diagram: estimate, deposit, preview, balance and download unlock as one connected sequence.">
            <PaymentFlowDiagram withDeposit />
          </Figure>
          <p>
            Locked downloads only work if paying is genuinely easy: a card payment from a phone, in the same place the agent
            is already looking at their photos. For the rest of the delivery setup (file sizes, naming, MLS versions), see{" "}
            <BlogLink slug="how-to-deliver-real-estate-photos">how to deliver real estate photos</BlogLink>.
          </p>
          <Figure caption="Real ShootPortal screens: your project's payments tab with the deposit, balance and what's outstanding (left), and the agent's portal with the media ready and a Pay Now button (right). Both sides see the same status.">
            <TwoSidedScreens business="payments" client="portal-pay" />
          </Figure>
          <InlineCta
            trialDays={ctx.trialDays}
            title="Stop sending files before the money lands"
            body="Upload once, let agents preview everything, and have downloads unlock on their own when the balance is paid. No Stripe-watching, no folder links, no awkward follow-ups."
          />
        </>
      ),
    },
    {
      id: "communicating-the-policy",
      title: "How to explain payment before delivery to agents",
      tocLabel: "Explaining it to agents",
      body: () => (
        <>
          <p>
            Changing terms with agents you already work with is the part most photographers dread. In practice, a clear,
            friendly note that leads with what&apos;s better for <em>them</em> goes a long way. Give notice, say when it
            starts, and keep existing bookings on the old terms.
          </p>
          <Figure caption="Example announcement email for illustration. Adjust the tone and details to your business.">
            <DocumentCard eyebrow="Example email" title="Subject: A faster way to get your listing media">
              <p>Hi [Agent name],</p>
              <p>
                Thanks for trusting me with your listings this year. Starting [date], every shoot gets its own online
                page where you can see your photos the moment they&apos;re ready, ask for changes in one place, and download
                MLS and full-size files right after paying online. There&apos;s no account to create: the link in my email
                opens your project directly.
              </p>
              <p>
                What changes: you&apos;ll get a payment link when your media is ready, and downloads unlock as soon as
                it&apos;s paid. New bookings include a small deposit at approval. Shoots already booked stay exactly as we
                agreed.
              </p>
              <p>If you need billing set up differently for your team or brokerage, just reply. Happy to talk it through.</p>
              <p>[Your name]</p>
            </DocumentCard>
          </Figure>
          <h3>Handling pushback</h3>
          <ul>
            <li>
              <strong>&quot;My last photographer let me pay at closing.&quot;</strong> Acknowledge it honestly, then say what
              you offer instead: previews right away, payment from a phone, files the same minute.
            </li>
            <li>
              <strong>&quot;My brokerage pays.&quot;</strong> Ask who should get the payment link and send it there. A pay
              link anyone can open makes this easy.
            </li>
            <li>
              <strong>&quot;I need the photos tonight.&quot;</strong> Great: the preview is already up, and paying takes a
              minute. The faster they pay, the faster they download.
            </li>
          </ul>
          <Figure caption="Real ShootPortal screen: what the agent sees on their phone when the media is ready. One Pay Now button, no app to install and no account to create.">
            <PhoneScreen view="phone-portal-pay" />
          </Figure>
        </>
      ),
    },
    {
      id: "existing-agreements",
      title: "Respect existing agreements, and get advice",
      tocLabel: "Existing agreements",
      body: () => (
        <>
          <p>
            A new policy applies to new work. If you&apos;ve agreed to different terms with an agent, a brokerage or a
            commercial client, honor them until they end or both sides agree to change them.
          </p>
          <ul>
            <li>
              <strong>Don&apos;t withhold work contracted on other terms.</strong> Holding files on a job you agreed to
              invoice later damages trust and may breach your agreement.
            </li>
            <li>
              <strong>Grandfather existing bookings,</strong> as in the example email above.
            </li>
            <li>
              <strong>Put <BlogLink slug="real-estate-photo-copyright">licensing terms</BlogLink> in writing.</strong> Many photographers tie the usage license to payment. Whether
              that&apos;s enforceable depends on your agreement and jurisdiction.
            </li>
            <li>
              <strong>Talk to an attorney</strong> before relying on non-refundable deposits, late fees or withholding
              deliverables.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "payment-software",
      title: "What software ties payment to delivery?",
      tocLabel: "Payment software",
      body: () => (
        <>
          <p>
            The policy only works if your tools enforce it without extra steps. When comparing software, look for deposits
            on approval, card payments from a link with no login, automatic receipts and reminders, and, most important, a
            connection between payment status and download access.
          </p>
          <p>
            Several real estate platforms connect the two. HDPhotoHub has{" "}
            <Ext href="https://hdphotohub.com">Pay to Download</Ext> on a per-delivery price, Tonomo lists pay to unlock
            files, and Aryeo&apos;s <Ext href="https://www.aryeo.com/products/orders">order forms</Ext> take payment upfront,
            as a deposit or on delivery. General <BlogLink slug="honeybook-pricing">client tools such as HoneyBook</BlogLink> and Dubsado handle invoices and payment
            schedules well but don&apos;t deliver photo galleries themselves, so the link between &quot;paid&quot; and
            &quot;downloaded&quot; becomes manual. Our comparisons of the best{" "}
            <BlogLink slug="best-photography-invoicing-software">invoicing app for photographers</BlogLink> and of{" "}
            <BlogLink slug="best-real-estate-photography-delivery-software">real estate photo delivery software</BlogLink>{" "}
            cover the options in detail.
          </p>
          <h3>Why the manual version leaks money</h3>
          <p>
            You can run this by hand: send a payment link, watch Stripe, then share the Dropbox folder once the money lands.
            It works until the payment arrives while you&apos;re flying the next listing, the agent texts asking where the
            photos are, and you send the folder &quot;just this once.&quot; The gap isn&apos;t discipline. Your payment tool
            and your delivery tool don&apos;t know about each other, so you are the connection between them.
          </p>
          <p>
            A connected setup puts the estimate, the deposit, the media, the balance and the download access on the same
            project. Payment status isn&apos;t something you check and act on; it&apos;s a field on the job that the
            delivery reads.
          </p>
        </>
      ),
    },
    {
      id: "shootportal-payment-flow",
      title: "How the payment-before-delivery flow runs in ShootPortal",
      tocLabel: "ShootPortal payment flow",
      body: () => (
        <>
          <p>
            Here&apos;s a listing shoot in ShootPortal (our product) with a 25% deposit and downloads locked until the
            balance is paid. The percentage is an example; use whatever your policy says.
          </p>
          <Steps
            items={[
              {
                title: "The agent requests the shoot and sees the price",
                body: "Your Book a Shoot form shows an instant estimate from your service catalog, with the travel fee by driving distance. No account or password needed.",
              },
              {
                title: "The agent approves the proposal and pays the deposit",
                body: "Send the official proposal (versions, a valid-until date and a PDF). When the agent clicks Approve Proposal, the deposit payment is created on the spot: a percentage, a fixed amount, or the full total if you let them pay in full.",
              },
              {
                title: "Payment goes straight to your Stripe",
                body: "Card, Apple Pay, Google Pay or optional ACH bank transfer, paid to your own Stripe account with an emailed receipt. You can pass the card fee to the client, up to 3%.",
              },
              {
                title: "You shoot, edit and upload to the same project",
                body: "Touch up photos in the built-in editor and save them back. The agent can view every photo, video and tour, and comment on videos, right away.",
              },
              {
                title: "The balance request goes out with a Pay Now button",
                body: "If it's still unpaid, one reminder follows after 24 hours, 3 days or 7 days, whichever you choose. When your own action triggers a client email, you preview it and choose whether to send it.",
              },
              {
                title: "Downloads unlock and the job closes itself",
                body: "With downloads set to unlock after payment, full-size, MLS-size (2048px) and ZIP downloads open once the balance is paid, and the project can move to Delivered on its own.",
              },
            ]}
          />
          <ComparisonTable
            caption="What ShootPortal handles automatically versus what stays with you"
            columns={["Step", "Automatic (if turned on)", "Your call"]}
            rows={[
              ["Price", "Instant estimate with travel fee by driving distance", "Your prices, travel model, cap and service area"],
              ["Deposit", "Payment created when the proposal is approved", "Percent, fixed amount or none; whether clients may pay in full"],
              ["Collecting payment", "No-login pay link, card, wallet or ACH, payout to your Stripe, receipt", "Whether to offer ACH and pass the card fee through"],
              ["Follow-up", "One payment reminder after 24 hours, 3 days or 7 days", "A personal call on anything long overdue"],
              ["Off-platform payments", "Recorded on the project and client record", "Marking a check or cash payment as paid"],
              ["Download access", "Downloads unlock after the final payment", "Lock as a business default or per project"],
              ["Project status", "Moves to Delivered once paid", "Nothing"],
            ]}
            note="Based on ShootPortal's payment and workflow settings. ShootPortal takes 0% of payments; Stripe's standard processing fees apply."
          />
          <Figure caption="Real ShootPortal screen: payment settings for cards and bank transfers (ACH), the optional card fee, and unlocking downloads once the project is delivered.">
            <AppScreen view="payment-settings" />
          </Figure>
          <h3>What the lock does, and doesn&apos;t do</h3>
          <p>
            The lock controls whether the client can download files before the final payment. Viewing stays open by design,
            so the agent can check the work and show the seller. It works best with the written policy: the policy sets the
            expectation, and the lock makes it the path of least resistance.
          </p>
          <p>
            The full payment side (proposals, deposits, payment requests and receipts) is on our{" "}
            <SiteLink href="/photography-invoicing-software">photography invoicing software</SiteLink> page.
          </p>
        </>
      ),
    },
    {
      id: "sell-more-on-the-invoice",
      title: "Earn more per listing: add-ons on the same invoice",
      tocLabel: "Add-on revenue",
      body: () => (
        <>
          <p>
            Getting paid on time is half of cash flow. The other half is earning more from shoots you&apos;ve already done.
            The moment of delivery is the best time to offer more, because the agent is looking at great photos and
            thinking about marketing the listing.
          </p>
          <p>
            In ShootPortal, every delivered listing can become a <strong>property website</strong> in one of six designs
            (Modern, Luxury, Coastal, Architectural, Showcase and Editorial), built from the project&apos;s photos, video
            and tours, plus a <strong>Social Media Kit</strong>: 5 posts, 3 Stories, a carousel of up to 10 slides and a
            print flyer with a QR code. You set each one as included, paid or not offered. The defaults are $49 for the website and
            $29 for the kit, and you can change them or set a bundle price.
          </p>
          <ul>
            <li>Once you show the kit to clients, the agent sees the offer in their portal and pays by card, or adds it to the invoice.</li>
            <li>The money goes to your Stripe, like every other payment. ShootPortal takes 0%.</li>
            <li>Selling is off until you turn it on, and a refund takes the site offline.</li>
          </ul>
          <Figure caption="Real ShootPortal screens: a single-property website, a Social Media Kit post and a print flyer, all built from the delivered listing.">
            <ScreenTrio views={["property-website", "social-kit", "listing-flyer"]} />
          </Figure>
          <p>
            Even a few add-on sales a month can cover your software. How to pitch them without sounding salesy is covered in{" "}
            <BlogLink slug="how-to-sell-property-websites-to-agents">how to sell property websites to agents</BlogLink>, and
            the designs are on our <SiteLink href="/property-websites">property websites</SiteLink> page.
          </p>
        </>
      ),
    },
    {
      id: "one-platform",
      title: "Payments are one step in the whole job",
      tocLabel: "The whole platform",
      body: (ctx) => (
        <>
          <p>
            Payment problems often start well before the invoice: a request by text with no price, a shoot scheduled by
            phone, files sent from a separate app. ShootPortal runs the whole job in one place. You get found through your
            business website (six designs, on your own domain) and a page for each town you serve. Clients request a shoot
            and see the price, including travel. You <BlogLink slug="scheduling-app-drive-time-real-estate-photographers">schedule with real drive time</BlogLink> between shoots on a calendar that sends
            shoots to Google Calendar or Outlook, deliver in a branded portal, get paid before the download, and sell the add-ons.
          </p>
          <AllInOnePlatform intro="One subscription runs your website, city pages, booking, proposals, scheduling, editing, video review, delivery, payments and listing marketing, with no per-project fees and no cut of your payments." />
          <p>
            {ctx.studioMonthly ? (
              <>
                ShootPortal is {ctx.studioMonthly} a month
                {ctx.studioAnnual && ctx.studioAnnual !== ctx.studioMonthly ? <> ({ctx.studioAnnual} a month billed annually)</> : null}{" "}
                for every feature, with 0% taken from client payments. Stripe&apos;s standard processing fees apply.
              </>
            ) : (
              <>
                See <SiteLink href="/pricing">current pricing</SiteLink>. ShootPortal takes 0% of client payments;
                Stripe&apos;s standard processing fees apply.
              </>
            )}{" "}
            Switching is light: run new jobs in ShootPortal while old ones finish where they are.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Get paid before every delivery, without asking twice"
            body={
              <>
                Connect Stripe during setup, set your deposit and travel fee, turn on the download lock, and send one real
                listing through it. Open the portal as your agent would: preview, tap Pay Now, download. You keep every
                dollar minus Stripe&apos;s fee.
              </>
            }
            secondaryHref="/how-it-works"
            secondaryLabel="See the payment flow"
          />
        </>
      ),
    },
    {
      id: "conclusion",
      title: "The bottom line",
      body: () => (
        <>
          <p>
            Getting paid before delivery isn&apos;t about distrust. It&apos;s about agreeing terms early, showing the full
            price upfront, making payment easy, and connecting it to the moment the client wants their files. Do that and
            most of the chasing stops. See <SiteLink href="/how-it-works">how ShootPortal works</SiteLink> end to end.
          </p>
          <KeyTakeaways
            items={[
              "Late payments mostly come from delivering first, surprise totals and no stated policy.",
              "Quote the full price upfront, with travel priced by driving distance.",
              "Use a deposit for new clients and larger jobs; use pay before download for everyone.",
              "Make paying easy: a no-login pay link with card, wallet and bank options.",
              "Offer property websites and social kits at delivery to earn more per listing.",
              "Honor existing agreements and have an attorney review your policy.",
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is it okay to require payment before delivering real estate photos?",
      answerText:
        "Yes, as long as the terms are agreed before the shoot and stated on your estimate or agreement. Let the agent preview the photos, then unlock downloads on payment. Don't change terms on work already booked under a different agreement, and have an attorney review your policy. This is not legal advice.",
      answer: (
        <p>
          Yes, as long as the terms are agreed before the shoot and stated on your estimate or agreement. Let the agent
          preview the photos, then unlock downloads on payment. Don&apos;t change terms on work already booked under a
          different agreement, and have an attorney review your policy. This isn&apos;t legal advice.
        </p>
      ),
    },
    {
      question: "Should I watermark previews or lock downloads?",
      answerText:
        "Locked downloads are usually smoother: you upload once, the agent can view everything, and full files unlock when the balance is paid. Watermarked previews work without special software but need two uploads and can annoy agents who want to show the seller.",
      answer: (
        <p>
          Locked downloads are usually smoother: you upload once, the agent can view everything, and full files unlock when
          the balance is paid. Watermarked previews work without special software but need two uploads and can annoy agents
          who want to show the seller.
        </p>
      ),
    },
    {
      question: "How much deposit should a real estate photographer charge?",
      answerText:
        "There's no standard figure. Choose a percentage or fixed amount that at least covers your travel and the value of the slot you're holding, apply it to new clients and larger jobs, and state it on the estimate. Check local rules on non-refundable deposits.",
      answer: (
        <p>
          There&apos;s no standard figure. Choose a percentage or fixed amount that at least covers your travel and the
          value of the slot you&apos;re holding, apply it to new clients and larger jobs, and state it on the estimate.
          Check local rules on non-refundable deposits.
        </p>
      ),
    },
    {
      question: "How should I charge travel fees for real estate photography?",
      answerText:
        "Charge by driving distance, not ZIP code: either per mile after a number of free miles, or by distance tiers, with a maximum fee (trips over it are quoted by hand). Show the fee on the estimate before the agent approves it. ShootPortal adds the travel fee to the instant estimate from the real driving distance, and addresses outside your area can require a quote.",
      answer: (
        <p>
          Charge by driving distance, not ZIP code: either per mile after a number of free miles, or by distance tiers,
          with a maximum fee (trips over it are quoted by hand). Show the fee on the estimate before the agent approves it. ShootPortal adds the travel fee
          to the instant estimate from the real driving distance, and addresses outside your area can require a quote.
        </p>
      ),
    },
    {
      question: "What if an agent insists on paying at closing?",
      answerText:
        "Explain the trade-off and what you offer instead: instant previews, a pay link that works from a phone without logging in, and downloads the moment it's paid. Pay-at-closing services exist, but you wait weeks or months for the money. For a valuable client, an exception you choose deliberately is better than a default you drift into.",
      answer: (
        <p>
          Explain the trade-off and what you offer instead: instant previews, a pay link that works from a phone without
          logging in, and downloads the moment it&apos;s paid. Pay-at-closing services exist, but you wait weeks or months
          for the money. For a valuable client, an exception you choose deliberately is better than a default you drift
          into.
        </p>
      ),
    },
    {
      question: "Can ShootPortal lock downloads until a client pays?",
      answerText:
        "Yes. With downloads set to unlock after payment, clients can view and review their media while full-size, MLS-size and ZIP downloads stay locked until the final payment. You can set it as a business default or per project, and downloads unlock automatically when the final payment clears.",
      answer: (
        <p>
          Yes. With downloads set to unlock after payment, clients can view and review their media while full-size,
          MLS-size and ZIP downloads stay locked until the final payment. You can set it as a business default or per
          project, and downloads unlock automatically when the final payment clears.
        </p>
      ),
    },
    {
      question: "Do agents need an account to pay a real estate photography invoice?",
      answerText:
        "Not in ShootPortal. Clients never create an account or a password. The link in each project email opens their project already signed in, and payment links work without a login. Agents pay by card, Apple Pay, Google Pay, or ACH bank transfer if your Stripe account supports it and you turn it on, and a receipt is emailed automatically. ShootPortal takes 0% of the payment.",
      answer: (
        <p>
          Not in ShootPortal. Clients never create an account or a password. The link in each project email opens their
          project already signed in, and payment links work without a login. Agents pay by card, Apple Pay, Google Pay, or
          ACH bank transfer if your Stripe account supports it and you turn it on, and a receipt is emailed automatically. ShootPortal takes 0% of the
          payment.
        </p>
      ),
    },
    {
      question: "Can I sell property websites on the same invoice?",
      answerText:
        "Yes. In ShootPortal you can set the property website and Social Media Kit as included, paid or not offered (defaults $49 and $29, which you can change). Once you show the kit to clients, the agent sees the offer in their portal and pays by card or adds it to the invoice, and the money goes to your Stripe account.",
      answer: (
        <p>
          Yes. In ShootPortal you can set the property website and Social Media Kit as included, paid or not offered (defaults $49
          and $29, which you can change). Once you show the kit to clients, the agent sees the offer in their portal and pays by card or adds it to the invoice,
          and the money goes to your Stripe account.
        </p>
      ),
    },
  ],
  related: ["best-photography-invoicing-software", "real-estate-photography-pricing-guide", "how-to-sell-property-websites-to-agents"],
  cta: {
    title: "Get paid before the files leave your hands",
    body: "Instant estimates with travel fees by driving distance, deposits on approval, no-login pay links, downloads that unlock on payment, and add-ons agents can buy at delivery. ShootPortal takes 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how payments work",
  },
};

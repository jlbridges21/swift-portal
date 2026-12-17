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

const MP_PLANS = "https://matterport.com/plans";
const MP_PRO3 = "https://matterport.com/pro3";
const MP_PRO3_PLUS = "https://matterport.com/store/product/pro3-plus-package";
const MP_ARCHIVE = "https://support.matterport.com/s/article/What-is-an-Active-or-Archived-Space?language=en_US";
const MP_ZILLOW = "https://matterport.com/blog/matterport-calls-on-zillow-to-lift-its-ban-on-matterport-tours";
const RISMEDIA_ZILLOW = "https://www.rismedia.com/2025/10/20/zillow-removes-matterport-escalating-dispute-costar/";

export const article: BlogArticle = {
  slug: "matterport-pricing",
  title: "Matterport pricing explained: plans, cameras and per-space costs",
  seoTitle: "Matterport pricing (2027): plans, Pro3 and per-tour costs",
  description:
    "Matterport pricing starts with a free 1-space plan; a Pro3 is $1,995 plus a 50-space plan at $245 a month. See the per-tour math and what to charge agents.",
  excerpt:
    "What Matterport actually costs a real estate photographer: the Free, Professional and Enterprise plans, the Pro3 package and its 24-month term, floor plan and reactivation fees, and a worked example that turns the monthly bill into a cost per tour you can price.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-26",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "matterport pricing",
  secondaryKeywords: [
    "matterport cost",
    "matterport subscription cost",
    "matterport pro3 price",
    "matterport professional plan price",
    "matterport active spaces",
    "matterport floor plan cost",
    "how much does matterport cost per tour",
    "matterport plans for real estate photographers",
  ],
  readingMinutes: 9,
  cover: {
    variant: "pricetag",
    tint: "teal",
    label: "Pricing Breakdown",
    alt: "Illustration of a price tag over a pricing panel on a teal background",
  },
  quickAnswer: {
    heading: "Matterport pricing in short",
    points: [
      <>
        <strong>Free plan:</strong> 1 active space and 2 users, enough to try a phone or 360 camera capture.
      </>,
      <>
        <strong>Professional:</strong> 10 to 500 active spaces and 10 users, priced by the number of spaces you pick at
        checkout, billed monthly or yearly (yearly carries a 12-month commitment).
      </>,
      <>
        <strong>Pro3 Plus Package:</strong> the Pro3 camera for $1,995 plus a Professional plan with 50 spaces at $245 a
        month, on a 24-month term with no early termination.
      </>,
      <>
        <strong>Add-ons cost extra:</strong> schematic floor plans are $14.99 ($19.99 for 24-hour, $39.99 for 6-hour),
        MatterPak files $59 on Professional, and extra reactivations $20 each.
      </>,
      <>
        <strong>Your real cost per tour</strong> depends on how long agents keep tours live, because Matterport bills
        for active spaces, not for scans.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Matterport pricing</strong> has three parts: a subscription priced by how many tours (active spaces)
        you keep live, the camera you capture with, and per-tour add-ons like floor plans. The free plan covers one
        active space, Professional covers 10 to 500, and the Pro3 Plus Package pairs a $1,995 camera with a 50-space
        plan at $245 a month for 24 months.
      </p>
      <p>
        This guide breaks down each plan, what the add-ons cost, how active spaces change your bill, and how to turn
        all of it into a cost per listing you can price into an agent package. Every price comes from
        Matterport&apos;s own pages, checked on December 16, 2026. Where Matterport doesn&apos;t print a number on
        the page, we say so instead of guessing.
      </p>
    </>
  ),
  sections: [
    {
      id: "plans",
      title: "What does each Matterport plan cost?",
      tocLabel: "Plans and prices",
      body: () => (
        <>
          <p>
            Matterport&apos;s <Ext href={MP_PLANS}>plans page</Ext> lists three plans today: Free, Professional and
            Enterprise. Older Starter and Business plans are gone, and anyone still on a Classic plan is on separate
            legacy terms.
          </p>
          <ComparisonTable
            caption="Matterport plans for real estate photographers (checked December 16, 2026)"
            columns={["", "Free", "Professional", "Enterprise"]}
            rows={[
              ["Price", "$0", "Set by the space count you choose at checkout; not printed on the plans page", "Custom quote"],
              ["Active spaces", "1", "10 to 500", "Custom"],
              ["Users", "2", "10", "Custom"],
              ["Cloud storage", "Not stated", "100 GB", "5 TB"],
              ["Included reactivations of archived spaces", "None (Free can archive but not reactivate)", "2 per month", "Starts at 10 per month"],
              ["Billing", "None", "Monthly, or yearly with a 12-month commitment", "Contract"],
              ["Exports (floor plan, CAD, BIM, E57, OBJ)", "No", "Yes, extra charges apply", "Yes"],
            ]}
            note={
              <>
                From <Ext href={MP_PLANS}>matterport.com/plans</Ext>. Upgrades apply immediately; downgrades take effect at
                the end of the term, and Matterport says it gives no refunds for downgrades or cancellations.
              </>
            }
          />
          <h3>Why the Professional price isn&apos;t a single number</h3>
          <p>
            Professional is a ladder. You pick an active-space tier between 10 and 500, and the price follows that
            choice in Matterport&apos;s configurator. The plans page itself doesn&apos;t print the per-tier prices, so
            open the <Ext href={MP_PLANS}>plans page</Ext> and set the selector to the number of spaces you actually
            need before you budget. Third-party sites quote older tiers that no longer match, so trust the
            configurator over a blog post, this one included.
          </p>
          <p>
            The one Professional price Matterport does publish is the 50-space tier inside the Pro3 bundle: $245 a
            month. That makes it the most useful anchor for a working real estate photographer.
          </p>
        </>
      ),
    },
    {
      id: "cameras",
      title: "How much does a Matterport camera cost?",
      tocLabel: "Camera costs",
      body: () => (
        <>
          <p>
            You don&apos;t have to buy a Matterport camera to use Matterport. The plans page lists support for the Pro2
            and Pro3, 360 cameras, iOS and Android phones, and the Leica BLK360 G1, with an unlimited number of
            cameras per account. Many photographers start with a 360 camera they already own and only move to the
            Pro3 when the work justifies it. If you&apos;re choosing one, see our guide to the{" "}
            <BlogLink slug="best-360-camera-real-estate">best 360 camera for real estate</BlogLink>.
          </p>
          <h3>The Pro3 Plus Package</h3>
          <p>
            The <Ext href={MP_PRO3_PLUS}>Pro3 Plus Package</Ext> is how Matterport sells its lidar camera online: the
            Pro3 for $1,995 plus a Professional subscription with at least 50 spaces at $245 a month. The terms matter
            more than the sticker:
          </p>
          <ul>
            <li>A 24-month commitment is required, and early termination isn&apos;t allowed.</li>
            <li>You can upgrade any time, but you can only downgrade or cancel after the 24 months.</li>
            <li>After 24 months, the subscription renews on a 12-month term.</li>
            <li>The Free plan won&apos;t work with a Pro3, and Pro3 cameras can&apos;t move to Classic plans.</li>
            <li>Hardware comes with 30-day returns, and online orders are limited to one camera.</li>
          </ul>
          <p>
            The <Ext href={MP_PRO3}>Pro3 page</Ext> lists accuracy of plus or minus 20 mm at 10 m and under 20 seconds
            per scan, which is why it holds up in large homes, bright rooms and exteriors where phones and 360 cameras
            struggle.
          </p>
          <h3>What the Pro3 commits you to</h3>
          <p>
            Simple arithmetic from those published numbers: $1,995 for the camera plus 24 payments of $245 is{" "}
            <strong>$7,875 over the first two years</strong>, before tax, floor plans or extra reactivations. Spread
            across 24 months, that&apos;s about $328 a month. That&apos;s the figure your tour add-on has to cover.
          </p>
        </>
      ),
    },
    {
      id: "add-ons",
      title: "What do Matterport add-ons cost?",
      tocLabel: "Add-on fees",
      body: () => (
        <>
          <p>
            Most of the per-listing cost sits in add-ons. These are the published prices on the{" "}
            <Ext href={MP_PLANS}>plans page</Ext>:
          </p>
          <ComparisonTable
            caption="Matterport add-on prices (USD, checked December 16, 2026)"
            columns={["Add-on", "Price", "What it is"]}
            rows={[
              ["Schematic floor plan", "$14.99", "2D floor plan drawn from the tour, standard turnaround"],
              ["Schematic floor plan, Fast", "$19.99", "Same plan in 24 hours"],
              ["Schematic floor plan, Express", "$39.99", "Same plan in 6 hours"],
              ["MatterPak technical files", "$59 on Professional ($49 on Enterprise)", "Point cloud, OBJ and reflected ceiling plan files"],
              ["Extra reactivation of an archived space", "$20 each", "Beyond the 2 included each month on Professional"],
              ["Sketch for Cotality Claims Estimate", "From $30", "Insurance claims sketches, not usually needed for listings"],
              ["E57, CAD, BIM, TruePlan for Xactimate", "Price not shown", "Technical exports that need a Pro-grade camera"],
            ]}
            note="Matterport notes that prices may vary by the size of the space and that volume pricing is available."
          />
          <p>
            For listing work, the <BlogLink slug="how-to-make-floor-plans-real-estate">floor plan</BlogLink> is the add-on that matters. Agents ask for it often, and at $14.99 it is
            easy to resell. If an agent wants it the same day, the 6-hour option costs $25 more than standard, so price
            rush floor plans separately rather than absorbing it.
          </p>
        </>
      ),
    },
    {
      id: "active-spaces",
      title: "How do active spaces affect your Matterport bill?",
      tocLabel: "Active spaces",
      body: () => (
        <>
          <p>
            Matterport doesn&apos;t charge per scan or per upload. It charges for how many tours are live at once. Its{" "}
            <Ext href={MP_ARCHIVE}>support article on archiving</Ext> sets the rules:
          </p>
          <ul>
            <li>An active space is a tour you can view, edit, publish and share. It counts toward your limit.</li>
            <li>An archived space can&apos;t be viewed or shared, and it doesn&apos;t count. Paid plans can archive without limit.</li>
            <li>Reactivating an archived space counts against the limit again, and costs a reactivation.</li>
            <li>Very large spaces (over 200 scan points) count as more than one active space.</li>
            <li>If you&apos;re at the limit, new uploads wait in a pending state until you archive a tour or upgrade.</li>
          </ul>
          <p>
            So the number you need is roughly <strong>new tours per month times the months each tour stays live</strong>.
            Shoot 12 tours a month and keep each live for 3 months, and you need about 36 active spaces. Keep them live
            for 6 months, and you need 72, which no longer fits the 50-space tier.
          </p>
          <Callout tone="tip" title="Write the tour life into your terms">
            <p>
              Agents rarely think about when a tour comes down. Put a hosting period in your <BlogLink slug="photography-packages">photography package</BlogLink> (for example, live
              until 30 days after closing, or 6 months, whichever comes first) and offer an extension as a paid add-on.
              That keeps your active-space count, and your bill, predictable.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "per-tour-cost",
      title: "How much does a Matterport tour cost per listing?",
      tocLabel: "Cost per tour",
      body: () => (
        <>
          <p>
            Here is the math for a photographer on the Pro3 Plus Package. It uses only Matterport&apos;s published
            prices and assumes every tour gets a standard schematic floor plan.
          </p>
          <ComparisonTable
            caption="Illustrative Matterport cost per tour on the Pro3 Plus Package (50 spaces)"
            columns={["New tours per month", "Months each tour stays live", "Active spaces needed", "Subscription per tour", "Camera per tour (over 24 months)", "Floor plan", "Total per tour"]}
            rows={[
              ["5", "3", "15", "$49.00", "$16.63", "$14.99", "$80.62"],
              ["10", "3", "30", "$24.50", "$8.31", "$14.99", "$47.80"],
              ["16", "3", "48", "$15.31", "$5.20", "$14.99", "$35.50"],
              ["16", "6", "96 (over the 50-space tier)", "Needs a larger tier", "$5.20", "$14.99", "Check the configurator"],
            ]}
            note="Subscription per tour is $245 divided by new tours per month. Camera per tour is $1,995 divided by 24 months, then by tours per month. Before tax, travel and your time on site."
          />
          <p>
            Two things jump out. First, volume is everything: the same subscription costs $49 a tour at 5 tours a month
            and about $15 at 16. Second, the floor plan is a fixed cost on every tour, so it never gets cheaper with
            volume. If you&apos;re only doing a handful of tours a month, compare a per-project platform before you sign
            a 24-month term; our{" "}
            <BlogLink slug="matterport-alternatives">Matterport alternatives guide</BlogLink> covers the options.
          </p>
        </>
      ),
    },
    {
      id: "what-to-charge",
      title: "What should you charge agents for a Matterport tour?",
      tocLabel: "What to charge",
      body: () => (
        <>
          <p>
            Your price has to cover the platform cost per tour, the extra time on site, and the time you spend
            uploading, checking and delivering the tour. Work it out once and reuse it:
          </p>
          <Steps
            items={[
              {
                title: "Find your platform cost per tour",
                body: <p>Use the table above with your own volume and tour life. Add the floor plan if you include it.</p>,
              },
              {
                title: "Add your time",
                body: (
                  <p>
                    Time the extra scanning on a typical home (see <BlogLink slug="how-long-real-estate-photo-shoot">how long a real estate shoot takes</BlogLink>), plus upload and delivery, and multiply by the hourly rate
                    you want. Scanning adds real time on site, so don&apos;t give it away.
                  </p>
                ),
              },
              {
                title: "Set an add-on price and a bundle price",
                body: (
                  <p>
                    Sell the tour on its own, and in a bundle with photos and a floor plan at a small discount. The{" "}
                    <SiteLink href="/tools/real-estate-photography-pricing-calculator">real estate photography pricing calculator</SiteLink>{" "}
                    helps you test packages against your costs.
                  </p>
                ),
              },
              {
                title: "Price rush and extensions separately",
                body: <p>Charge for 6-hour floor plans and for keeping a tour live past your hosting period.</p>,
              },
            ]}
          />
          <p>
            For more on building packages agents say yes to, see{" "}
            <BlogLink slug="how-to-upsell-real-estate-agents">how to upsell real estate agents</BlogLink> and our{" "}
            <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "zillow",
      title: "Can Matterport tours go on Zillow?",
      tocLabel: "Zillow and the MLS",
      body: () => (
        <>
          <p>
            Not right now, and that affects what a tour is worth to some agents. Zillow removed Matterport tours from
            its listings in October 2025, citing restrictions from Matterport&apos;s owner, CoStar, which CoStar
            disputed, as <Ext href={RISMEDIA_ZILLOW}>RISMedia reported</Ext>. In a{" "}
            <Ext href={MP_ZILLOW}>May 2026 statement</Ext>, Matterport said Zillow still refuses to let customers post
            Matterport tours there. We found nothing newer showing a change as of December 16, 2026.
          </p>
          <p>
            Matterport tours still work on the MLS (use the unbranded link), on websites and social media, and the
            plans page lists publishing to Homes.com, Apartments.com and LoopNet. If your agents care most about the
            Zillow listing, read our{" "}
            <BlogLink slug="matterport-vs-zillow-3d-home-vs-iguide">Matterport vs Zillow 3D Home vs iGUIDE comparison</BlogLink>{" "}
            before you commit to a 24-month plan.
          </p>
        </>
      ),
    },
    {
      id: "delivering",
      title: "Where should the Matterport tour live once it's paid for?",
      tocLabel: "Delivering the tour",
      body: (ctx) => (
        <>
          <p>
            A <BlogLink slug="how-to-make-virtual-tour">virtual tour</BlogLink> earns more when buyers actually see it. Beyond the MLS, the best place is a property website for the
            listing, next to the photos and video, where a link from social media or a sign rider lands. Learn the term
            in our glossary entry on the <SiteLink href="/glossary#3d-tour">3D tour</SiteLink>.
          </p>
          <p>
            ShootPortal doesn&apos;t capture tours or draw floor plans; Matterport does that part. What it does is
            deliver the tour with the rest of the listing: paste the Matterport link into the project and it plays
            inline in your branded client portal. Each delivered listing can also become a{" "}
            <SiteLink href="/property-websites">property website</SiteLink> in one of six designs with the tour on it,
            and one switch makes the site unbranded for the MLS.
          </p>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: a single-property website in the Showcase design.">
            <AppScreen view="property-website" />
          </Figure>
          <ProductCallout
            title="Sell the tour and a property website as one add-on"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              Deliver the Matterport tour with the photos in your branded portal, then publish a property website from
              the same project. Include the site in the package or sell it to the agent at your price, paid to your own
              Stripe account.
            </p>
          </ProductCallout>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is Matterport free?",
      answerText:
        "Matterport has a Free plan with 1 active space and 2 users. It's enough to try capturing with a phone or 360 camera, but it can't reactivate archived spaces and doesn't work with the Pro3 camera. Paid work needs Professional.",
      answer: (
        <p>
          Matterport has a Free plan with 1 active space and 2 users. It&apos;s enough to try capturing with a phone or
          360 camera, but it can&apos;t reactivate archived spaces and doesn&apos;t work with the Pro3 camera. Paid work
          needs Professional.
        </p>
      ),
    },
    {
      question: "How much is a Matterport Pro3?",
      answerText:
        "Matterport sells the Pro3 for $1,995 in the Pro3 Plus Package, which also requires a Professional plan with at least 50 spaces at $245 a month on a 24-month term. That's $7,875 over two years before tax and add-ons.",
      answer: (
        <p>
          Matterport sells the Pro3 for $1,995 in the Pro3 Plus Package, which also requires a Professional plan with
          at least 50 spaces at $245 a month on a 24-month term. That&apos;s $7,875 over two years before tax and
          add-ons.
        </p>
      ),
    },
    {
      question: "How much does a Matterport floor plan cost?",
      answerText:
        "A schematic floor plan is $14.99 with standard turnaround, $19.99 for 24-hour delivery and $39.99 for 6-hour delivery, per Matterport's plans page. Prices may vary by the size of the space.",
      answer: (
        <p>
          A schematic floor plan is $14.99 with standard turnaround, $19.99 for 24-hour delivery and $39.99 for 6-hour
          delivery, per Matterport&apos;s plans page. Prices may vary by the size of the space.
        </p>
      ),
    },
    {
      question: "What happens when I hit my Matterport active space limit?",
      answerText:
        "New uploads go into a pending state until you archive a live tour or upgrade your plan. Archived spaces don't count toward the limit, but reactivating one counts again and uses a reactivation (2 included per month on Professional, then $20 each).",
      answer: (
        <p>
          New uploads go into a pending state until you archive a live tour or upgrade your plan. Archived spaces
          don&apos;t count toward the limit, but reactivating one counts again and uses a reactivation (2 included per
          month on Professional, then $20 each).
        </p>
      ),
    },
    {
      question: "Can I cancel a Matterport subscription early?",
      answerText:
        "Not on the Pro3 Plus Package: it has a 24-month commitment with no early termination. Yearly Professional plans carry a 12-month commitment, and Matterport says it gives no refunds for downgrades or cancellations.",
      answer: (
        <p>
          Not on the Pro3 Plus Package: it has a 24-month commitment with no early termination. Yearly Professional
          plans carry a 12-month commitment, and Matterport says it gives no refunds for downgrades or cancellations.
        </p>
      ),
    },
  ],
  related: ["matterport-alternatives", "matterport-vs-zillow-3d-home-vs-iguide", "how-to-upsell-real-estate-agents"],
  cta: {
    title: "Deliver the Matterport tour on a property website you can sell",
    body: "Paste the tour link into the project, deliver it with the photos in your branded portal, and publish a property website for the listing. Clients never need an account.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

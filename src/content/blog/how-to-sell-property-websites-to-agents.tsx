import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Figure,
  KeyTakeaways,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { DocumentCard } from "@/components/blog/business-diagrams";
import { BestFitPanel, ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { AppScreen, TwoSidedScreens } from "@/components/blog/app-screen";

export const article: BlogArticle = {
  slug: "how-to-sell-property-websites-to-agents",
  title: "How to Sell Property Websites to Agents: Pricing, Pitch, and Delivery",
  seoTitle: "How to Sell Property Websites to Agents",
  description:
    "How to sell property websites to agents: pricing as included, add-on, or bundle, a simple pitch, what agents get, MLS-safe versions, and what to avoid.",
  excerpt:
    "A practical guide to selling single property websites, social posts, and a QR flyer to the agents you already shoot for: how to price them, how to pitch them, and how to deliver them without extra work.",
  category: "pricing-payments",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-03",
  updatedAt: "2026-12-03",
  primaryKeyword: "how to sell property websites to agents",
  secondaryKeywords: [
    "single property website",
    "property website pricing",
    "real estate photography add-ons",
    "listing marketing kit",
    "real estate social media kit",
    "MLS-safe property website",
    "sell add-ons to real estate agents",
  ],
  readingMinutes: 10,
  cover: {
    variant: "pricetag",
    tint: "emerald",
    label: "Add-on Sales",
    alt: "Illustration of a price tag attached to a listing website on an emerald background",
  },
  quickAnswer: {
    heading: "The short answer",
    points: [
      <>
        <strong>Sell the outcome, not the web page.</strong> Agents buy a property website because it helps them
        impress their seller and gives them one link to share. Lead with that.
      </>,
      <>
        <strong>Pick one pricing approach and keep it simple:</strong> include it in your top package, sell it as a
        paid add-on, or bundle the website with social posts and a flyer for one price.
      </>,
      <>
        <strong>Pitch at delivery.</strong> The moment the agent sees their finished photos is when a ready-made
        website built from those photos is easiest to say yes to.
      </>,
      <>
        <strong>Offer an unbranded, MLS-safe version</strong> so agents can use the link where their MLS limits
        branding.
      </>,
      <>
        <strong>Be honest about what it does.</strong> Don&apos;t promise faster sales or leads you can&apos;t
        measure.
      </>,
    ],
  },
  intro: (ctx) => (
    <>
      <p>
        Most real estate photographers already have everything a property website needs: the photos, the video, the
        floor plan, the tour, and the address. The agent paid for the shoot. A single property website turns that same
        media into one more thing the agent can use, and one more thing you can charge for.
      </p>
      <p>
        This guide covers <strong>how to sell property websites to agents</strong>: what agents actually get, three
        ways to price it, how to pitch it without sounding salesy, how to deliver it, and what to avoid. The last
        section shows how it works in ShootPortal, our product, where{" "}
        <SiteLink href="/property-websites">property websites</SiteLink> are part of the one plan
        {ctx.studioMonthly ? <> ({ctx.studioMonthly} a month)</> : null}.
      </p>
      <p>
        If you&apos;re still building your core price list, start with our{" "}
        <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink> and
        come back to add-ons once your packages are set.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-agents-get",
      title: "What agents get with a property website package",
      tocLabel: "What agents get",
      body: () => (
        <>
          <p>
            Before you price anything, be clear about what the agent receives. A typical listing marketing package has
            three parts.
          </p>
          <h3>A single property website</h3>
          <p>
            One page for one home, at its own link. It usually shows the photos first, then the price, beds, baths,
            square footage, a description, video, floor plans, a virtual tour, open house times, and the agent&apos;s
            contact details. The agent shares the link in emails, texts, social posts, and their listing
            presentation.
          </p>
          <h3>A social media kit</h3>
          <p>
            Ready-to-post graphics made from your photos: Just Listed, Open House, and Just Sold posts, plus Stories
            and a carousel. Most agents post listings on social media anyway. A kit saves them from making it
            themselves in a design app.
          </p>
          <h3>A print flyer with a QR code</h3>
          <p>
            A letter-size flyer for the open house or the counter at the brokerage. The QR code sends anyone holding it
            to the property website, so print and online point to the same place.
          </p>
          <p>
            Why does the agent care? Their real client is the seller. A seller who sees a polished website and posts
            for their home feels like the agent is working hard for them. That matters to the agent when the next
            seller asks who to list with.
          </p>
          <Figure caption="Real ShootPortal screens: the property website editor on your side, and the finished listing site on a buyer's phone, built from the photos you delivered.">
            <TwoSidedScreens business="property-website-editor" client="phone-property-website" />
          </Figure>
        </>
      ),
    },
    {
      id: "pricing",
      title: "How to price property websites: included, add-on, or bundle",
      tocLabel: "Pricing approaches",
      body: () => (
        <>
          <p>
            There&apos;s no single right price. Your market, your agents, and your packages all matter. What matters
            more is picking an approach that&apos;s easy to explain in one sentence.
          </p>
          <h3>1. Included in a package</h3>
          <p>
            Put the property website (and maybe the social kit) inside your top package. The agent doesn&apos;t make a
            separate decision. This works well when you want your premium package to feel clearly better than the
            basic one, and it gives you a reason to raise that package&apos;s price.
          </p>
          <h3>2. Paid add-on</h3>
          <p>
            Sell it separately, after or alongside the shoot. Agents who want it buy it. Agents who don&apos;t, skip
            it. This is the easiest approach to start with because nothing about your current packages changes.
          </p>
          <h3>3. Bundle</h3>
          <p>
            Sell the website, social kit, and flyer together for one price that&apos;s a little less than buying each
            one. Bundles are simple to pitch (&quot;the full marketing kit&quot;) and usually raise the average sale.
          </p>
          <ComparisonTable
            caption="Three ways to price property websites for agents"
            columns={["Approach", "Best when", "Watch out for"]}
            rows={[
              ["Included in a package", "You want a clear premium tier, or you're rewarding top agents", "Giving away work agents would have paid for"],
              ["Paid add-on", "You're starting out and want to test demand", "Agents forgetting it exists if you never mention it"],
              ["Bundle", "Agents like one simple marketing price", "Bundles that are so cheap the parts look worthless"],
            ]}
          />
          <Callout tone="tip" title="Mix approaches by agent">
            <p>
              Many photographers include the website for their highest-volume agents and sell it to everyone else.
              That keeps your best accounts happy without giving the add-on away to every client.
            </p>
          </Callout>
          <p>
            Whatever you choose, write the price down where agents can see it: on your services page, on the estimate,
            and on the delivery. A price agents only hear about when they ask is a price most agents never hear.
          </p>
        </>
      ),
    },
    {
      id: "pitch",
      title: "How to pitch property websites to agents",
      tocLabel: "How to pitch",
      body: () => (
        <>
          <p>
            The best pitch is a finished example. Agents don&apos;t want to imagine a website. They want to see their
            listing on one.
          </p>
          <h3>Show it with their own photos</h3>
          <p>
            If your tools allow it, let the agent preview the website built from the shoot you just delivered. A real
            preview of their own listing sells better than any sample.
          </p>
          <h3>Time it with delivery</h3>
          <p>
            The agent is most engaged when the photos arrive. They&apos;re about to launch the listing and already
            thinking about marketing. Mention the website in the delivery message, not in a separate sales email a
            week later.
          </p>
          <h3>Talk about the seller</h3>
          <p>
            &quot;Here&apos;s something you can send your seller tonight&quot; lands better than a list of features.
            Agents win listings by showing sellers how they market homes.
          </p>
          <Figure caption="Example delivery note with a property website offer. Adapt the wording and price to your own business.">
            <DocumentCard eyebrow="Example delivery note" title="Subject: Your photos for 27 Harbor Light Lane are ready">
              <p>Hi Jordan,</p>
              <p>Your photos and video for Harbor Light Lane are ready to download in MLS size and full resolution.</p>
              <p>
                I&apos;ve also built a property website from these photos, plus Just Listed posts and a flyer with a QR
                code. You can preview it on your delivery page. If you want it, it&apos;s [price], and it can go live
                today.
              </p>
              <p>
                Thanks,
                <br />
                Alex
              </p>
            </DocumentCard>
          </Figure>
          <h3>Keep claims honest</h3>
          <p>
            Don&apos;t say a property website will sell the home faster or bring in buyers. You can&apos;t prove it,
            and agents have heard it before. Say what it does: one polished link with every photo, the video, and the
            details, plus graphics that are ready to post.
          </p>
        </>
      ),
    },
    {
      id: "delivery",
      title: "Delivering property websites without extra work",
      tocLabel: "Delivery",
      body: () => (
        <>
          <p>
            A property website only makes sense as an add-on if it takes you minutes, not an hour. Build your process
            around reuse.
          </p>
          <ul>
            <li>
              <strong>Start from the delivered media.</strong> The photos, video, floor plan, and tour are already
              approved. Don&apos;t upload them twice.
            </li>
            <li>
              <strong>Save each agent&apos;s branding once.</strong> Headshot, brokerage logo, and colors should carry
              to every listing for that agent.
            </li>
            <li>
              <strong>Use a clean address.</strong> A link like listings.yourbusiness.com/27-harbor-light-lane looks
              more professional than a long random URL.
            </li>
            <li>
              <strong>Keep it current.</strong> Update the status label (Coming Soon, For Sale, Pending, Sold) so the
              link stays useful for the whole listing.
            </li>
            <li>
              <strong>Share view counts.</strong> Agents like showing sellers how many people opened the listing
              site.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "mls-safe",
      title: "MLS-safe and unbranded versions",
      tocLabel: "MLS-safe versions",
      body: () => (
        <>
          <p>
            Many MLSs limit agent branding on links placed in the listing, such as virtual tour links. The rules vary
            by MLS, so ask your agents or check your local MLS rules before you promise anything.
          </p>
          <p>
            The practical answer is two versions of the same website: a branded one the agent shares on social media
            and in emails, and an unbranded one with the agent and brokerage details hidden for the MLS. Both should
            come from the same page, so updating one keeps the other current.
          </p>
          <p>
            Remember that the website doesn&apos;t replace MLS photos. Agents still need MLS-size files for the
            listing itself. Our guide on{" "}
            <BlogLink slug="how-to-deliver-real-estate-photos">how to deliver real estate photos</BlogLink> covers
            sizes and delivery.
          </p>
        </>
      ),
    },
    {
      id: "what-to-avoid",
      title: "What to avoid when selling property websites",
      tocLabel: "What to avoid",
      body: () => (
        <>
          <ul>
            <li>
              <strong>Promising results.</strong> No &quot;sells homes faster&quot; or &quot;more showings.&quot; Stick
              to what the product does.
            </li>
            <li>
              <strong>Promising lead capture you don&apos;t offer.</strong> Some agents expect a website to collect
              buyer leads in a form. ShootPortal property websites don&apos;t have lead-capture forms. Visitors contact
              the agent through phone and email links on the page. Say so up front.
            </li>
            <li>
              <strong>Surprise charges.</strong> If the website costs extra, show the price before the agent clicks
              anything.
            </li>
            <li>
              <strong>Holding photos hostage.</strong> The add-on should be optional. Never make the photos the agent
              already paid for depend on buying it.
            </li>
            <li>
              <strong>Too many options.</strong> One website, one kit, and one bundle price is plenty. A menu of ten
              marketing items slows the decision.
            </li>
            <li>
              <strong>Confusing it with syndication.</strong> A property website is a standalone page. It doesn&apos;t
              post the listing to Zillow, Realtor.com, or the MLS.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "shootportal",
      title: "How to sell property websites in ShootPortal",
      tocLabel: "In ShootPortal",
      body: (ctx) => (
        <>
          <p>
            ShootPortal builds a property website and a social media kit from every delivered listing. Here&apos;s how
            selling them works.
          </p>
          <Steps
            items={[
              {
                title: "Turn the offer on",
                body: <>Selling is off until you turn it on in the Marketing Kit settings.</>,
              },
              {
                title: "Set each product to Included, Paid, or Off",
                body: (
                  <>
                    The defaults are $49 for the property website and $29 for the social media kit. Change either
                    price, and add an optional bundle price.
                  </>
                ),
              },
              {
                title: "Override per project",
                body: <>Include it free on one listing for a favorite agent, or change the price for a single job.</>,
              },
              {
                title: "The agent sees an offer on delivery",
                body: (
                  <>
                    They preview it with their own photos, then pay by card or add it to the project invoice.
                  </>
                ),
              },
              {
                title: "You get paid",
                body: (
                  <>
                    Payments go to your own Stripe account, and ShootPortal takes 0% of what the agent pays. Nothing
                    unlocks until it&apos;s paid, and a refund takes the site offline.
                  </>
                ),
              },
            ]}
          />
          <Figure caption="Real ShootPortal screen: Marketing Kit settings, with the Property Website and Social Media Kit set to included or paid, and an optional bundle price.">
            <AppScreen view="marketing-kit-tab" />
          </Figure>
          <ProductCallout title="What the agent gets">
            <p>
              A property website in one of six designs (Modern, Luxury, Coastal, Architectural, Showcase, Editorial)
              with nine sections you can reorder, status labels from Coming Soon to Sold, view counts, and an
              unbranded MLS-safe version. The social kit has five posts, three Stories, a carousel of up to ten
              slides, and a print flyer with a QR code, downloaded as a ZIP. Each agent&apos;s branding is saved and
              reused.
            </p>
          </ProductCallout>
          <Figure caption="Real ShootPortal screen: a Just Listed post in the Social Media Kit, made from the listing photos.">
            <AppScreen view="social-kit" />
          </Figure>
          <BestFitPanel
            heading="Where ShootPortal fits for property websites"
            fits={[
              { who: "You already deliver listings in ShootPortal", why: "The website is drafted from the delivered project, so there's nothing to re-upload." },
              { who: "You want add-on revenue without a new tool", why: "Property websites and social kits are in the one plan, with no per-site fee." },
            ]}
            notFor={[
              "You need lead-capture forms on the listing site (contact is by phone and email links).",
              "You need syndication to the MLS, Zillow, or Realtor.com.",
              "You want unlimited custom layouts. There are six designs.",
            ]}
          />
          <p>
            See the designs and a live example on the <SiteLink href="/property-websites">property websites</SiteLink>{" "}
            page. Full plan details are on <SiteLink href="/pricing">pricing</SiteLink>.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Offer a property website on your next listing"
            body={
              <>
                Deliver a listing, and its property website and social kit are already drafted from your photos. Set
                your price, turn the offer on, and let the agent decide.
              </>
            }
            secondaryHref="/pricing"
            secondaryLabel="See pricing"
          />
        </>
      ),
    },
    {
      id: "summary",
      title: "Selling property websites: a simple plan",
      tocLabel: "Summary",
      body: () => (
        <>
          <p>
            Start small. Pick one pricing approach, put the price on your estimate and delivery, and mention the
            website every time you deliver. After a month or two, look at who bought it and who didn&apos;t, and adjust
            the price or what&apos;s included.
          </p>
          <KeyTakeaways
            items={[
              "Agents buy property websites to impress sellers and get one link to share.",
              "Choose included, paid add-on, or bundle, and make the price visible.",
              "Pitch at delivery with a preview of the agent's own listing.",
              "Offer an unbranded version for MLS use.",
              "Don't promise faster sales or lead capture you don't offer.",
            ]}
          />
          <p>
            For more ways to grow with agents, read{" "}
            <BlogLink slug="how-to-get-real-estate-photography-clients">how to get real estate photography clients</BlogLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How much should I charge for a property website?",
      answerText:
        "It depends on your market and packages. Pick one simple approach: include it in your top package, sell it as an add-on, or bundle it with social posts and a flyer. In ShootPortal the starting defaults are $49 for the website and $29 for the social kit, and you can change both.",
      answer: (
        <p>
          It depends on your market and packages. Pick one simple approach: include it in your top package, sell it as
          an add-on, or bundle it with social posts and a flyer. In ShootPortal the starting defaults are $49 for the
          website and $29 for the social kit, and you can change both.
        </p>
      ),
    },
    {
      question: "Should property websites be included or sold separately?",
      answerText:
        "Both work. Including it makes a premium package stand out; selling it separately is easier to start with. Many photographers include it for top agents and sell it to everyone else.",
      answer: (
        <p>
          Both work. Including it makes a premium package stand out; selling it separately is easier to start with.
          Many photographers include it for top agents and sell it to everyone else.
        </p>
      ),
    },
    {
      question: "Can property websites be used on the MLS?",
      answerText:
        "Many MLSs limit branding on links in the listing, and rules vary. Offer an unbranded version with agent and brokerage details hidden, and check your local MLS rules. ShootPortal has an unbranded, MLS-safe version of every property website.",
      answer: (
        <p>
          Many MLSs limit branding on links in the listing, and rules vary. Offer an unbranded version with agent and
          brokerage details hidden, and check your local MLS rules. ShootPortal has an unbranded, MLS-safe version of
          every property website.
        </p>
      ),
    },
    {
      question: "Do ShootPortal property websites capture buyer leads?",
      answerText:
        "No. There's no lead-capture form. Visitors contact the agent through phone and email links on the page, and the flyer's QR code points to the same page.",
      answer: (
        <p>
          No. There&apos;s no lead-capture form. Visitors contact the agent through phone and email links on the page,
          and the flyer&apos;s QR code points to the same page.
        </p>
      ),
    },
    {
      question: "How do agents pay for a property website in ShootPortal?",
      answerText:
        "When the offer is on, the agent sees it on their delivered project, previews it, and pays by card or adds it to the project invoice. The money goes to your Stripe account, and ShootPortal takes 0%.",
      answer: (
        <p>
          When the offer is on, the agent sees it on their delivered project, previews it, and pays by card or adds it
          to the project invoice. The money goes to your Stripe account, and ShootPortal takes 0%.
        </p>
      ),
    },
    {
      question: "What happens if I refund a property website?",
      answerText: "In ShootPortal, a refund takes the property website offline.",
      answer: <p>In ShootPortal, a refund takes the property website offline.</p>,
    },
  ],
  related: [
    "real-estate-photography-pricing-guide",
    "how-to-get-real-estate-photography-clients",
    "how-to-deliver-real-estate-photos",
  ],
  cta: {
    title: "Turn every delivered listing into an add-on sale",
    body: "Property websites, social posts, and a QR flyer drafted from your photos. Set your price, and get paid to your own Stripe account.",
    secondaryHref: "/pricing",
    secondaryLabel: "See pricing",
  },
};

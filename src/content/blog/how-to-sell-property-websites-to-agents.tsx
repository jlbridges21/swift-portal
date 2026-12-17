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
import { DocumentCard } from "@/components/blog/business-diagrams";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { AppScreen, ScreenTrio, TwoSidedScreens } from "@/components/blog/app-screen";

export const article: BlogArticle = {
  slug: "how-to-sell-property-websites-to-agents",
  title: "How to Sell Property Websites to Agents: Pricing, Scripts and a Simple Delivery Process",
  seoTitle: "How to Sell Property Websites to Agents (Pricing + Scripts)",
  description:
    "How to sell property websites to agents: what to charge, included vs. add-on vs. bundle, word-for-word pitch scripts, objection answers and MLS-safe versions.",
  excerpt:
    "A practical playbook for selling single property websites, social posts and QR flyers to the agents you already shoot for: what agents get, how to price it, scripts for the pitch, answers to common objections, and how to deliver it in minutes.",
  category: "pricing-payments",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-03",
  updatedAt: "2026-12-16",
  primaryKeyword: "how to sell property websites to agents",
  secondaryKeywords: [
    "single property website",
    "property website pricing",
    "real estate photography add-ons",
    "listing marketing kit",
    "real estate social media kit",
    "MLS-safe property website",
    "sell add-ons to real estate agents",
    "property websites for real estate photographers",
  ],
  readingMinutes: 12,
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
        <strong>To sell property websites to agents, offer one at delivery, built from their own photos, at a price
        that&apos;s already written down.</strong> A preview of their own listing sells better than any sample.
      </>,
      <>
        <strong>Sell the outcome, not the web page.</strong> Agents buy a property website to impress their seller and
        get one polished link for texts, posts and the open house flyer.
      </>,
      <>
        <strong>Pick one pricing approach:</strong> include it in your top package, sell it as a paid add-on, or bundle
        the website with social posts and a flyer. Many photographers include it for top agents and sell it to
        everyone else.
      </>,
      <>
        <strong>Offer an unbranded, MLS-safe version</strong> so agents can use the link where their MLS limits
        branding.
      </>,
      <>
        <strong>Be honest about what it does.</strong> Don&apos;t promise faster sales or buyer leads.
      </>,
    ],
  },
  intro: (ctx) => (
    <>
      <p>
        Most real estate photographers already have everything a property website needs: the photos, the video, the
        floor plan, the tour and the address. The agent paid for the shoot. A single property website turns that same
        media into one more thing the agent can use, and one more thing you can charge for, without another trip to the
        property.
      </p>
      <p>
        This guide covers <strong>how to sell property websites to agents</strong>: what agents actually get, three
        ways to price it, word-for-word scripts for the pitch, answers to the objections you&apos;ll hear, and how to
        deliver it in minutes. The last section shows how it works in ShootPortal, our product, where{" "}
        <SiteLink href="/property-websites">property websites</SiteLink> and social media kits are built from every
        delivered listing and included in the one plan
        {ctx.studioMonthly ? <> ({ctx.studioMonthly} a month)</> : null}, with no per-site fee. What you charge agents
        is up to you, and the money goes to you.
      </p>
      <p>
        If you&apos;re still building your core price list, start with our{" "}
        <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink> and come
        back to add-ons once your packages are set.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-agents-get",
      title: "What is a property website, and what do agents get?",
      tocLabel: "What agents get",
      body: () => (
        <>
          <p>
            Before you price anything, be clear about what the agent receives. A <BlogLink slug="photography-packages">listing marketing package</BlogLink> usually has
            three parts.
          </p>
          <h3>A single property website</h3>
          <p>
            One page for one home, at its own link. It leads with the photos, then the price, beds, baths, square
            footage, a description, video, floor plans, <BlogLink slug="how-to-make-virtual-tour">a virtual tour</BlogLink>, open house times and the agent&apos;s contact
            details. The agent shares the link in emails, texts, social posts and their listing presentation.
          </p>
          <h3>A social media kit</h3>
          <p>
            Ready-to-post graphics made from your photos: Just Listed, Open House and Just Sold posts, plus Stories and
            a carousel. Most agents post listings anyway. A kit saves them from building it themselves in a design app,
            and it puts your photos in front of their whole audience.
          </p>
          <p>
            Pair it with <BlogLink slug="real-estate-reels-vertical-video">real estate reels</BlogLink> if you shoot video.
          </p>
          <h3>A print flyer with a QR code</h3>
          <p>
            A <BlogLink slug="photographer-marketing-flyer-templates">letter-size flyer</BlogLink> for the open house or the brokerage counter. The QR code sends anyone holding it to the
            property website, so print and online point to the same place.
          </p>
          <Figure caption="Real ShootPortal screens: the property website editor on your side, and the finished listing site on a buyer's phone, built from the photos you delivered. Demo business.">
            <TwoSidedScreens business="property-website-editor" client="phone-property-website" />
          </Figure>
        </>
      ),
    },
    {
      id: "why-agents-pay",
      title: "Why do agents pay for property websites?",
      tocLabel: "Why agents pay",
      body: () => (
        <>
          <p>
            The agent&apos;s real client is the seller. Sellers judge agents on how hard they market the home, and they
            can&apos;t see most of that work. A polished website with the home&apos;s own address, a set of posts and a
            flyer are marketing the seller can see and share with their friends.
          </p>
          <ul>
            <li>
              <strong>It makes the agent look good to this seller.</strong> &quot;Here&apos;s the website for your
              home&quot; is a great text to send the night photos come in.
            </li>
            <li>
              <strong>It helps the agent win the next listing.</strong> Agents show past property websites in listing
              presentations as proof of how they market.
            </li>
            <li>
              <strong>It&apos;s one link for everything.</strong> Photos, video, tour, floor plan and open house times,
              instead of five attachments.
            </li>
            <li>
              <strong>It saves the agent time.</strong> Most agents don&apos;t want to design graphics. They want them
              done.
            </li>
          </ul>
          <p>
            There&apos;s a benefit for you too. A property website can carry a &quot;Photography by&quot; credit with
            your business name, so every buyer, seller and agent who opens it sees who shot the home. That&apos;s why
            this is also one of the strategies in our guide on{" "}
            <BlogLink slug="how-to-get-real-estate-photography-clients">how to get real estate photography clients</BlogLink>
            .
          </p>
        </>
      ),
    },
    {
      id: "pricing",
      title: "How much to charge for a property website: included, add-on or bundle",
      tocLabel: "Pricing",
      body: () => (
        <>
          <p>
            There&apos;s no single right price. Your market, your agents and your packages all matter. What matters
            more is an approach you can explain in one sentence.
          </p>
          <h3>1. Included in a package</h3>
          <p>
            Put the property website (and maybe the social kit) inside your top package. The agent doesn&apos;t make a
            separate decision, and your premium package feels clearly better than the basic one. It also gives you a
            reason to raise that package&apos;s price.
          </p>
          <h3>2. Paid add-on</h3>
          <p>
            Sell it separately, after or alongside the shoot. Agents who want it buy it; agents who don&apos;t, skip it.
            This is the easiest approach to start with because nothing about your current packages changes.
          </p>
          <h3>3. Bundle</h3>
          <p>
            Sell the website, social kit and flyer together for a little less than buying each one. Bundles are simple
            to pitch (&quot;the full marketing kit&quot;) and usually raise the average sale.
          </p>
          <ComparisonTable
            caption="Three ways to price property websites for agents"
            columns={["Approach", "Best when", "Watch out for"]}
            rows={[
              ["Included in a package", "You want a clear premium tier, or you're rewarding top agents", "Giving away work agents would have paid for"],
              ["Paid add-on", "You're starting out and want to test demand", "Agents forgetting it exists if you never mention it"],
              ["Bundle", "Agents like one simple marketing price", "Bundles so cheap the parts look worthless"],
            ]}
          />
          <h3>A starting point for the numbers</h3>
          <p>
            If you have no idea where to start, price it like your other small <BlogLink slug="how-to-upsell-real-estate-agents">add-ons</BlogLink>, so it&apos;s an easy yes rather
            than a second purchase decision. ShootPortal&apos;s defaults are $49 for the property website and $29 for the
            social media kit, which you can change. Run one price for a month or two and watch who buys before
            adjusting.
          </p>
          <ComparisonTable
            caption="Example: what property website add-ons can add per month. Illustrative numbers, not a forecast."
            columns={["Listings delivered a month", "Agents who buy the $49 website", "Added revenue"]}
            rows={[
              ["10", "2 (1 in 5)", "$98"],
              ["20", "5 (1 in 4)", "$245"],
              ["40", "12 (about 1 in 3)", "$588"],
            ]}
            note="Example numbers only. Your prices, agents and results will vary."
          />
          <Callout tone="tip" title="Mix approaches by agent">
            <p>
              Many photographers include the website for their highest-volume agents and sell it to everyone else. That
              keeps your best accounts happy without giving the add-on away to every client.
            </p>
          </Callout>
          <p>
            Whatever you choose, write the price down where agents see it: on your services page, on the estimate and on
            the delivery. A price agents only hear when they ask is a price most agents never hear.
          </p>
        </>
      ),
    },
    {
      id: "pitch",
      title: "How to pitch property websites to agents (with scripts)",
      tocLabel: "Pitch scripts",
      body: (ctx) => (
        <>
          <p>
            The best pitch is a finished example. Agents don&apos;t want to imagine a website. They want to see their
            listing on one.
          </p>
          <h3>Show it with their own photos</h3>
          <p>
            Let the agent preview the website built from the shoot you just delivered. A real preview of their own
            listing does the selling for you.
          </p>
          <h3>Time it with delivery</h3>
          <p>
            The agent is most engaged when the photos arrive. They&apos;re about to launch the listing and already
            thinking about marketing. Mention the website in the delivery message, not in a separate sales email a week
            later.
          </p>
          <h3>Talk about the seller</h3>
          <p>
            &quot;Here&apos;s something you can send your seller tonight&quot; lands better than a list of features.
          </p>
          <Figure caption="Script 1: the delivery note. Adapt the wording and price to your business.">
            <DocumentCard eyebrow="Delivery note" title="Subject: Your photos for 27 Harbor Light Lane are ready">
              <p>Hi Jordan,</p>
              <p>Your photos and video for Harbor Light Lane are ready to download in MLS size and full resolution.</p>
              <p>
                I&apos;ve also built a property website from these photos, plus Just Listed posts and a flyer with a QR
                code. You can preview it on your delivery page. If you want it, it&apos;s [price], and it can go live
                today. Your seller will love getting the link.
              </p>
              <p>
                Thanks,
                <br />
                Alex
              </p>
            </DocumentCard>
          </Figure>
          <Figure caption="Script 2: at the shoot or when the agent books. Short enough to say out loud.">
            <DocumentCard eyebrow="In person or by phone" title="The 15-second version">
              <p>
                &quot;When I deliver, you&apos;ll also see a website for the listing built from these photos, with posts
                and a flyer. It&apos;s [price] if you want it, and there&apos;s a version without your branding for the
                MLS. No pressure; the photos are yours either way.&quot;
              </p>
            </DocumentCard>
          </Figure>
          <Figure caption="Script 3: a text to a top agent when you include it free.">
            <DocumentCard eyebrow="Text message" title="For your best agents">
              <p>
                &quot;Photos for Seagrove Walk are up. I put the property website and social posts on this one for you
                too, on me. Link&apos;s in your delivery page if you want to send it to your sellers tonight.&quot;
              </p>
            </DocumentCard>
          </Figure>
          <h3>Keep claims honest</h3>
          <p>
            Don&apos;t say a property website will sell the home faster or bring in buyers. You can&apos;t prove it, and
            agents have heard it before. The FTC&apos;s{" "}
            <Ext href="https://www.ftc.gov/business-guidance/resources/advertising-faqs-guide-small-business">
              advertising guide for small businesses
            </Ext>{" "}
            is plain on this: advertisers must have evidence to back up their claims. Say what it does: one polished link with every photo, the video and the
            details, plus graphics that are ready to post.
          </p>
          <InlineCta
            trialDays={ctx.trialDays}
            title="See your next listing as a property website"
            body="Deliver a listing in ShootPortal and its property website and Social Media Kit are already drafted from your photos. Set your price and let the agent decide."
          />
        </>
      ),
    },
    {
      id: "objections",
      title: "Answers to the objections agents raise",
      tocLabel: "Objections",
      body: () => (
        <>
          <ComparisonTable
            caption="Common agent objections to property websites and how to answer them"
            columns={["The agent says", "What to say"]}
            rows={[
              [
                "\"My brokerage already gives me a listing page.\"",
                "That page sits among every other listing on the brokerage site. This one is just their home, in a design they pick, with their branding, and it's the link on the flyer QR code too.",
              ],
              [
                "\"My MLS doesn't allow branded links.\"",
                "The site has an unbranded mode that hides the agent and brokerage details, so the same link can go on the MLS. Check the local MLS rules before promising it qualifies.",
              ],
              [
                "\"It's a small listing, I don't need it.\"",
                "Offer the social kit on its own, or the bundle. Smaller listings still get posted on social media.",
              ],
              [
                "\"I just make my posts in a design app.\"",
                "Fair. The kit is already sized and made from the final photos, so it's there if they'd rather spend that time with clients.",
              ],
              [
                "\"Will it get me buyer leads?\"",
                "Be straight: visitors contact the agent through phone and email links on the page. It's a presentation, not a lead form.",
              ],
            ]}
          />
          <p>
            If an agent says no, that&apos;s fine. Never make the photos they already paid for depend on the add-on. The
            offer will be there on the next listing.
          </p>
        </>
      ),
    },
    {
      id: "delivery",
      title: "How to deliver property websites without extra work",
      tocLabel: "Delivery",
      body: () => (
        <>
          <p>
            A property website only makes sense as an add-on if it takes you minutes, not an hour. Build your process
            around reuse.
          </p>
          <ul>
            <li>
              <strong>Start from the delivered media.</strong> The photos, video, floor plan and tour are already
              approved. Don&apos;t upload them twice.
            </li>
            <li>
              <strong>Save each agent&apos;s branding once.</strong> Headshot, brokerage logo and colors should carry to
              <BlogLink slug="property-website-for-every-listing">every listing</BlogLink> for that agent.
            </li>
            <li>
              <strong>Use a clean address.</strong> A link like listings.yourbusiness.com/27-harbor-light-lane looks
              more professional than a long random URL.
            </li>
            <li>
              <strong>Keep it current.</strong> Update the status (Coming Soon, For Sale, Pending, Sold) so the link
              stays useful for the whole listing, and after it closes.
            </li>
            <li>
              <strong>Share the view count.</strong> Agents like showing sellers roughly how often the listing site was
              opened.
            </li>
          </ul>
          <Figure caption="Real ShootPortal screens: a Just Listed post from the Social Media Kit, the print flyer with a QR code, and the published property website. Demo business.">
            <ScreenTrio views={["social-kit", "listing-flyer", "property-website"]} />
          </Figure>
        </>
      ),
    },
    {
      id: "mls-safe",
      title: "Can property websites be used on the MLS?",
      tocLabel: "MLS-safe versions",
      body: () => (
        <>
          <p>
            Many MLSs <BlogLink slug="mls-photo-rules">limit agent branding</BlogLink> on links placed in the listing, such as virtual tour links. The rules vary by
            MLS and change over time. Canopy MLS in the Carolinas, for example,{" "}
            <Ext href="https://support.canopymls.com/kb/article/86-branding">
              stopped treating agent contact details in virtual tours as a violation in August 2024
            </Ext>
            , but still bans websites that refer to the listing agent or brokerage. Ask your agents or check your local
            MLS rules before you promise anything.
          </p>
          <p>
            The practical answer is an unbranded mode: one setting that hides the agent and brokerage details so the
            link can go in the listing. In ShootPortal it&apos;s a switch on the same site, so the branded and unbranded
            versions aren&apos;t live at the same time; agents who also want a branded link for social media and email
            should check whether their MLS accepts it.
          </p>
          <p>
            The website doesn&apos;t replace MLS photos. Agents still need MLS-size files for the listing itself. Our
            guide on <BlogLink slug="how-to-deliver-real-estate-photos">how to deliver real estate photos</BlogLink>{" "}
            covers sizes and delivery.
          </p>
        </>
      ),
    },
    {
      id: "what-to-avoid",
      title: "Mistakes to avoid when selling property websites",
      tocLabel: "Mistakes to avoid",
      body: () => (
        <>
          <ul>
            <li>
              <strong>Promising results.</strong> No &quot;sells homes faster&quot; or &quot;more showings.&quot; Stick
              to what the product does.
            </li>
            <li>
              <strong>Promising lead capture you don&apos;t offer.</strong> Some agents expect a website to collect buyer
              leads in a form. ShootPortal property websites don&apos;t have lead-capture forms; visitors contact the
              agent through phone and email links. Say so up front.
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
              <strong>Too many options.</strong> One website, one kit and one bundle price is plenty. A menu of ten
              marketing items slows the decision.
            </li>
            <li>
              <strong>Confusing it with syndication.</strong> A property website is a standalone page. It doesn&apos;t
              post the listing to Zillow, Realtor.com or the MLS.
            </li>
            <li>
              <strong>Mentioning it once.</strong> Offer it on every delivery. Agents who said no on a starter home often
              say yes on the next waterfront listing.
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
            ShootPortal builds a property website and a Social Media Kit from every delivered listing. Approved photos,
            video, floor plans and the address are already in, and a description is drafted from the facts for you to
            review. Here&apos;s how selling them works.
          </p>
          <Steps
            items={[
              {
                title: "Turn the offer on",
                body: <>Selling is off until you turn it on in the Marketing Kit settings.</>,
              },
              {
                title: "Set each product to Included or Paid, or don't offer it",
                body: (
                  <>
                    The defaults are $49 for the property website and $29 for the Social Media Kit. Change either price,
                    and add an optional bundle price.
                  </>
                ),
              },
              {
                title: "Override per project",
                body: <>Include it free on one listing for a favorite agent, or change the price for a single job.</>,
              },
              {
                title: "The agent sees the offer in their project",
                body: <>They preview it with their own photos, then pay by card or add it to the project invoice.</>,
              },
              {
                title: "You get paid",
                body: (
                  <>
                    Payments go to your own Stripe account, and ShootPortal takes 0% of what the agent pays. A paid
                    add-on unlocks for the agent once it&apos;s paid (you can still publish it yourself as a comp), and a
                    refund or dispute takes the site offline.
                  </>
                ),
              },
            ]}
          />
          <Figure caption="Real ShootPortal screen: Marketing Kit settings, with the Property Website and Social Media Kit set to Included or Paid, and an optional bundle price. Demo business.">
            <AppScreen view="marketing-kit-tab" />
          </Figure>
          <ProductCallout title="What the agent gets" href="/#product-demo" linkLabel="Watch the demo">
            <p>
              A property website in one of six designs (Modern, Luxury, Coastal, Architectural, Showcase, Editorial)
              with nine sections you can show, hide and reorder, status labels from Coming Soon to Sold, a view count in
              the editor, and an unbranded switch for MLS use. It lives at its own address, such as listings.yourbusiness.com/27-harbor-light-lane,
              or on your ShootPortal address. The Social Media Kit has five posts (Just Listed, Open House, Highlights,
              Coming Soon, Just Sold), three Stories, a carousel of up to ten slides, and a letter-size print flyer with
              a QR code, downloaded one at a time or as a ZIP. Each agent&apos;s branding is saved and reused.
            </p>
          </ProductCallout>
          <p>
            Compare that with paying a separate listing-site tool per property. In ShootPortal, property websites and
            social kits are part of the same plan as your website, booking, delivery and payments
            {ctx.studioMonthly ? <> ({ctx.studioMonthly} a month)</> : null}, so every add-on you sell is margin. Agents
            never need an account: they preview, pay and download from the link in their delivery email.
          </p>
          <p>
            And because the same account runs your{" "}
            <SiteLink href="/real-estate-photography-website">business website</SiteLink> and town pages, the
            &quot;Photography by&quot; credit on each property site points buyers and agents back to a business they can
            book in a minute. See the designs and live examples on the{" "}
            <SiteLink href="/property-websites">property websites</SiteLink> page, and plan details on{" "}
            <SiteLink href="/pricing">pricing</SiteLink>.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Offer a property website on your next listing"
            body={
              <>
                Deliver a listing, and its property website and Social Media Kit are already drafted from your photos.
                Set your price, turn the offer on, and get paid to your own Stripe account when the agent says yes.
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
            Start small. Pick one pricing approach, put the price on your estimate and delivery, and offer the website
            every time you deliver. After a month or two, look at who bought it and who didn&apos;t, and adjust the price
            or what&apos;s included.
          </p>
          <KeyTakeaways
            items={[
              "Agents buy property websites to impress sellers and get one link to share.",
              "Choose included, paid add-on or bundle, and make the price visible everywhere.",
              "Pitch at delivery with a preview of the agent's own listing.",
              "Have a short answer ready for each common objection.",
              "Offer an unbranded version for MLS use.",
              "Don't promise faster sales or lead capture you don't offer.",
              "A Photography by credit turns every listing you sell into advertising for you.",
            ]}
          />
          <p>
            Setting up payment at delivery? Read{" "}
            <BlogLink slug="get-paid-before-delivering-real-estate-photos">how to get paid before delivering real estate photos</BlogLink>
            . And to get in front of more agents in the first place, see our{" "}
            <BlogLink slug="local-seo-for-real-estate-photographers">local SEO guide for real estate photographers</BlogLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How much should I charge for a property website?",
      answerText:
        "It depends on your market and packages. Pick one simple approach: include it in your top package, sell it as an add-on, or bundle it with social posts and a flyer. In ShootPortal the defaults are $49 for the website and $29 for the social media kit, and you can change both.",
      answer: (
        <p>
          It depends on your market and packages. Pick one simple approach: include it in your top package, sell it as
          an add-on, or bundle it with social posts and a flyer. In ShootPortal the defaults are $49 for the website and
          $29 for the social media kit, and you can change both.
        </p>
      ),
    },
    {
      question: "Should property websites be included or sold separately?",
      answerText:
        "Both work. Including it makes a premium package stand out; selling it separately is easier to start with. Many photographers include it for their top agents and sell it to everyone else.",
      answer: (
        <p>
          Both work. Including it makes a premium package stand out; selling it separately is easier to start with. Many
          photographers include it for their top agents and sell it to everyone else.
        </p>
      ),
    },
    {
      question: "When is the best time to offer a property website to an agent?",
      answerText:
        "At delivery. The agent is about to launch the listing and already thinking about marketing, and a preview built from their own photos is the easiest thing to say yes to.",
      answer: (
        <p>
          At delivery. The agent is about to launch the listing and already thinking about marketing, and a preview
          built from their own photos is the easiest thing to say yes to.
        </p>
      ),
    },
    {
      question: "Can property websites be used on the MLS?",
      answerText:
        "Many MLSs limit branding on links in the listing, and rules vary. Offer an unbranded version with agent and brokerage details hidden, and check your local MLS rules. Every ShootPortal property website has an unbranded switch that hides those details for MLS use.",
      answer: (
        <p>
          Many MLSs limit branding on links in the listing, and rules vary. Offer an unbranded version with agent and
          brokerage details hidden, and check your local MLS rules. Every ShootPortal property website has an unbranded
          switch that hides those details for MLS use.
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
        "When the offer is on, the agent sees it in their project, previews it with their own photos, and pays by card or adds it to the project invoice. They don't need an account. The money goes to your Stripe account, and ShootPortal takes 0%.",
      answer: (
        <p>
          When the offer is on, the agent sees it in their project, previews it with their own photos, and
          pays by card or adds it to the project invoice. They don&apos;t need an account. The money goes to your Stripe
          account, and ShootPortal takes 0%.
        </p>
      ),
    },
    {
      question: "Do I pay extra for property websites in ShootPortal?",
      answerText:
        "No. Property websites and Social Media Kits are part of the one ShootPortal plan, for every listing, with no per-site fee. What you charge agents is up to you.",
      answer: (
        <p>
          No. Property websites and Social Media Kits are part of the one ShootPortal plan, for every listing, with no
          per-site fee. What you charge agents is up to you.
        </p>
      ),
    },
  ],
  related: [
    "real-estate-photography-pricing-guide",
    "how-to-get-real-estate-photography-clients",
    "get-paid-before-delivering-real-estate-photos",
  ],
  cta: {
    title: "Turn every delivered listing into an add-on sale",
    body: "Property websites in six designs, social posts, Stories and a QR flyer drafted from your photos. Set your price, include it for your best agents, and get paid to your own Stripe account.",
    secondaryHref: "/pricing",
    secondaryLabel: "See pricing",
  },
};

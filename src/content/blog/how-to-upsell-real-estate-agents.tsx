import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, Figure, SiteLink, Steps } from "@/components/blog/article-parts";
import { AppScreen } from "@/components/blog/app-screen";
import { DocumentCard } from "@/components/blog/business-diagrams";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";

// Sources (checked December 16, 2026).
const HOMEJAB_2025 = "https://homejab.com/top-real-estate-photography-services-of-2025/";
const NAR_STAGING_2025 = "https://www.nar.realtor/sites/default/files/2025-05/2025-profile-of-home-staging-05-06-2025.pdf";
const FAA_PART_107 = "https://www.faa.gov/uas/commercial_operators";

export const article: BlogArticle = {
  slug: "how-to-upsell-real-estate-agents",
  title: "Real Estate Photography Upsells: 9 Add-Ons Agents Buy and How to Offer Them",
  seoTitle: "Real Estate Photography Upsells: 9 Add-Ons and Scripts",
  description:
    "HomeJab's 2025 order data puts video in about 17% of orders and aerial in 13 to 16%. See 9 real estate photography upsells, when to offer them and scripts.",
  excerpt:
    "The add-ons real estate agents actually buy (drone, twilight, video, reels, floor plans, 3D tours, virtual staging, property websites and social media kits), how to raise your average order value with packages and timing, how to price add-ons, and scripts that don't sound pushy.",
  category: "getting-clients",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "real estate photography upsells",
  secondaryKeywords: [
    "real estate photography add-ons",
    "how to increase average order value real estate photography",
    "upsell real estate agents",
    "real estate photography add-on services",
    "how to upsell photography clients",
    "real estate media add-ons",
    "photography upsell ideas",
  ],
  readingMinutes: 9,
  cover: {
    variant: "pricetag",
    tint: "teal",
    label: "Upsells",
    alt: "Illustration of a price tag with add-on items on a teal background",
  },
  quickAnswer: {
    heading: "Which real estate photography upsells work best?",
    points: [
      <>
        <strong>The add-ons agents order most:</strong> drone, video walkthroughs, 3D tours and twilight, based on
        HomeJab&apos;s 2025 order data.
      </>,
      <>
        <strong>Easy wins after delivery:</strong> a property website, a social media kit and vertical reels made from
        footage you already have.
      </>,
      <>
        <strong>Offer them at three moments:</strong> on the booking form, in the confirmation message, and with the
        delivery.
      </>,
      <>
        <strong>Suggest by property,</strong> not by menu: waterfront gets drone, vacant gets virtual staging, a great
        sunset view gets twilight.
      </>,
      <>
        <strong>Package your most-ordered add-on</strong> into a middle tier so most agents buy more without a sales
        conversation.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The real estate photography upsells that sell best are the add-ons agents already order: drone photos, video
        walkthroughs, 3D tours, twilight images, floor plans, virtual staging, property websites and social media
        content. You raise your average order by putting the right add-on in front of the agent at booking, suggesting
        one that fits the specific property, and offering the post-delivery extras with the gallery.
      </p>
      <p>
        Upselling here isn&apos;t a hard sell. Agents need more than photos to market a listing, and they are going to buy
        the video, the floor plan or the listing website from somebody. If you offer it at the right moment, that somebody
        is you, and one booking becomes a bigger invoice without another drive.
      </p>
    </>
  ),
  sections: [
    {
      id: "best-upsells",
      title: "What are the best real estate photography upsells?",
      tocLabel: "The 9 best add-ons",
      body: () => (
        <>
          <p>
            HomeJab&apos;s <Ext href={HOMEJAB_2025}>2025 service report</Ext>, based on its own national order data, gives
            one view of what agents add: video walkthroughs averaged about 17% of orders in 2025, aerial photography 13 to
            16%, 3D tours nearly 12% by early 2025, virtual twilight over 7% by September 2025, and floor plans 2 to 5%.
            It&apos;s one marketplace, not the whole industry, but the order is a useful guide to where to start.
          </p>
          <ComparisonTable
            caption="Nine add-ons agents buy, and when each one sells"
            columns={["Add-on", "Why agents buy it", "Sells best on", "Extra work for you"]}
            rows={[
              [<BlogLink key="dr" slug="real-estate-drone-photography-pricing">Drone photos and video</BlogLink>, "Shows lot, water, views and neighborhood", "Waterfront, acreage, large lots, near amenities", "Part 107 certificate, airspace checks, 15 to 30 min on site"],
              ["Video walkthrough", "Buyers and sellers expect it on higher-end listings", "Premium listings, agents building a brand", "Shooting time plus editing"],
              ["Vertical reels", "Agents need social content for every listing", "Any listing where the agent posts on Instagram", "Short vertical clips; little extra if you shoot video"],
              ["Twilight (real or virtual)", "Stops the scroll on listing portals", "Homes with lighting, pools, views", "A return trip at dusk, or editing time for virtual"],
              [<BlogLink key="fp" slug="how-to-make-floor-plans-real-estate">Floor plans</BlogLink>, "Buyers want the layout", "Larger or unusual layouts", "Measuring on site, or an outsourced drawing"],
              [<BlogLink key="vt" slug="how-to-make-virtual-tour">3D tour</BlogLink>, "Remote and out-of-town buyers", "Relocation markets, vacation homes", "Scanning time and a hosting subscription"],
              ["Virtual staging", "Empty rooms photograph as cold and small", "Vacant homes, new construction", "Outsourced or edited per image"],
              ["Property website", "A single link for the listing with all media", "Nearly every listing", "Minutes, if your software builds it"],
              ["Social media kit", "Ready-made Just Listed posts and stories", "Agents active on social", "Minutes, if your software builds it"],
            ]}
          />
          <p>
            Drone work needs an <BlogLink slug="how-to-get-part-107-license">FAA Remote Pilot Certificate</BlogLink> for commercial flights, per the FAA&apos;s{" "}
            <Ext href={FAA_PART_107}>Part 107 rules for commercial operators</Ext>. Don&apos;t list aerial as an add-on
            until you can legally fly it. For the craft side of the other add-ons, see our guides to{" "}
            <BlogLink slug="twilight-real-estate-photography">twilight real estate photography</BlogLink>,{" "}
            <BlogLink slug="real-estate-reels-vertical-video">real estate reels</BlogLink> and{" "}
            <BlogLink slug="virtual-staging-for-real-estate-photographers">
              virtual staging for real estate photographers
            </BlogLink>
            .
          </p>
        </>
      ),
    },
    {
      id: "average-order-value",
      title: "How can I increase my average order value as a real estate photographer?",
      tocLabel: "Raise average order value",
      body: () => (
        <>
          <p>
            Average order value is your total revenue divided by the number of jobs. You raise it four ways, and the first
            two do most of the work because they don&apos;t depend on you remembering to pitch.
          </p>
          <Steps
            items={[
              {
                title: "Build packages around your most-ordered add-on",
                body: (
                  <>
                    A good-better-best menu with drone or a short video in the middle tier gets most agents to buy more
                    than photos by default. Our guide to{" "}
                    <BlogLink slug="photography-packages">real estate photography packages</BlogLink> shows the structure.
                  </>
                ),
              },
              {
                title: "Show add-ons where the agent books",
                body: "List each add-on as its own service with a price on your booking form, so it's a checkbox, not a conversation. The agent sees the total change as they choose.",
              },
              {
                title: "Suggest one add-on per property",
                body: "When you confirm the shoot, look at the listing and recommend the single add-on that fits it. One relevant suggestion beats a menu of nine.",
              },
              {
                title: "Offer the post-delivery extras with the gallery",
                body: "The property website, social kit and reels are easiest to say yes to when the agent is looking at finished photos and about to list.",
              },
            ]}
          />
          <p>
            Track the number. If you know your average order today, you can see whether a new package or a booking form
            change moved it. Raising your base price also raises it, but that&apos;s <BlogLink slug="real-estate-photography-pricing-guide">a pricing decision</BlogLink>, not an upsell. If
            you work with whole offices, a volume tier with add-ons built in is part of{" "}
            <BlogLink slug="how-to-pitch-real-estate-brokerages">how to pitch real estate brokerages</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "pricing-add-ons",
      title: "How should you price add-ons?",
      tocLabel: "Pricing add-ons",
      body: () => (
        <>
          <p>
            Price each add-on from what it costs you, then check it against your market. For every add-on, add up:
          </p>
          <ul>
            <li>
              <strong>Time on site</strong> beyond the base shoot, including a second trip for real twilight.
            </li>
            <li>
              <strong>Editing time,</strong> or the per-image or per-plan cost if you outsource.
            </li>
            <li>
              <strong>Tools and subscriptions</strong> it needs, such as 3D tour hosting or drone insurance, spread across
              the jobs that use them.
            </li>
            <li>
              <strong>A margin</strong> that makes the add-on worth your time, not just break-even.
            </li>
          </ul>
          <p>
            Keep bundle discounts small and visible (&ldquo;save when you add drone to the Feature package&rdquo;) and
            never discount the base shoot to sell an add-on. Our{" "}
            <SiteLink href="/tools/real-estate-photography-pricing-calculator">
              real estate photography pricing calculator
            </SiteLink>{" "}
            helps you set base and add-on prices for your area.
          </p>
          <Callout tone="tip" title="Make the upgrade cheaper than the add-on">
            <p>
              If drone alone is one price, make the step up to the package that includes drone cost less than that. Agents
              see they&apos;re getting a deal for choosing the bigger package, and you get a bigger order.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "scripts",
      title: "What do you say to upsell agents without being pushy?",
      tocLabel: "Upsell scripts",
      body: () => (
        <>
          <p>
            Recommend, don&apos;t pitch. Tie each suggestion to the property and the agent&apos;s goal, give the price, and
            make &ldquo;no&rdquo; easy. These four cover the main moments.
          </p>
          <Figure caption="1. Confirming a booking for a waterfront home.">
            <DocumentCard eyebrow="Booking confirmation" title="You're set for Thursday at 10">
              <p>
                Hi [first name], you&apos;re confirmed for [street] on Thursday at 10. Since it&apos;s on the water, I&apos;d
                suggest adding drone so buyers can see the dock and the view: it&apos;s [price] extra and I can do it on the
                same visit. Want me to add it?
              </p>
            </DocumentCard>
          </Figure>
          <Figure caption="2. On site, when the house has a great evening look.">
            <DocumentCard eyebrow="On site" title="Worth a twilight?">
              <p>
                This one would look great at dusk with the pool lights on. I can come back at sunset for a twilight set for
                [price], or do a virtual twilight from today&apos;s exterior for [price]. Totally optional.
              </p>
            </DocumentCard>
          </Figure>
          <Figure caption="3. With the delivery.">
            <DocumentCard eyebrow="Delivery" title="Your [street] photos are ready">
              <p>
                Your photos are in the gallery. If it helps with marketing, I can turn them into a listing website with its
                own link and a set of ready-to-post social graphics for [price]. Just reply and I&apos;ll have them to you
                today.
              </p>
            </DocumentCard>
          </Figure>
          <Figure caption="4. For a repeat agent who never orders video.">
            <DocumentCard eyebrow="Repeat client" title="An idea for your next listing">
              <p>
                You&apos;ve had great photos on your last few listings. On your next one, want to try a short vertical reel
                for Instagram? I&apos;ll shoot it during the photo visit and it&apos;s [price]. Happy to send an example.
              </p>
            </DocumentCard>
          </Figure>
          <p>
            Ask before you shoot anything extra. Delivering a surprise twilight and then billing for it damages trust faster
            than any add-on helps your average order.
          </p>
        </>
      ),
    },
    {
      id: "post-delivery",
      title: "How do you sell property websites and social kits after delivery?",
      tocLabel: "Post-delivery add-ons",
      body: (ctx) => (
        <>
          <p>
            Property websites and social media kits are the easiest upsells in the business because they reuse the media
            you&apos;ve already delivered. They cost you minutes, not a second trip. And agents need marketing for every
            listing: in NAR&apos;s <Ext href={NAR_STAGING_2025}>2025 Profile of Home Staging</Ext>, 73% of buyers&apos;
            agents said having photos available for listings was more or much more important to their clients.
          </p>
          <p>
            Our guide on{" "}
            <BlogLink slug="how-to-sell-property-websites-to-agents">how to sell property websites to agents</BlogLink>{" "}
            covers pricing and positioning. The short version: offer it with every delivery, show an example, and
            consider including it free in your top package so it sells the package.
          </p>
          <ProductCallout title="Sell a property website and social kit with every delivery">
            <p>
              In ShootPortal, every delivered listing can become a property website in one of six designs and a Social
              Media Kit with 5 posts, 3 Stories, a carousel of up to 10 slides and a print flyer with a QR code. Include each
              one, sell it as a paid add-on with an optional bundle price, or don&apos;t offer it. Once you show the kit
              to clients, the agent sees the offer in their project and pays by card or adds it to the invoice, and the money goes to your Stripe account. Add-ons like drone, twilight and video
              go in your service catalog, so agents choose them on your booking form and see them in the instant estimate.
              See <SiteLink href="/property-websites">property websites for real estate photographers</SiteLink>.
            </p>
          </ProductCallout>
          <Figure caption="Real ShootPortal screen: Marketing Kit settings, where the property website and Social Media Kit are set to included or paid, with an optional bundle price (demo business).">
            <AppScreen view="marketing-kit-tab" />
          </Figure>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Add a property website to your next delivery"
            body={
              <>
                Put drone, twilight and video on your booking form, then offer a property website and social kit with the
                gallery. The agent pays by card and ShootPortal takes 0% of what they pay.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the most popular real estate photography add-on?",
      answerText:
        "In HomeJab's 2025 order data, video walkthroughs led the add-ons it reported at about 17% of orders, followed by aerial photography at 13 to 16% and 3D tours at nearly 12% by early 2025. That's one marketplace, so your market may differ.",
      answer: (
        <p>
          In HomeJab&apos;s 2025 order data, video walkthroughs led the add-ons it reported at about 17% of orders,
          followed by aerial photography at 13 to 16% and 3D tours at nearly 12% by early 2025. That&apos;s one
          marketplace, so your market may differ.
        </p>
      ),
    },
    {
      question: "Should add-ons be in packages or sold separately?",
      answerText:
        "Both. Put your most-ordered add-on, usually drone or a short video, in your middle package, and sell the rest separately on your booking form. Packages raise the average order without a sales conversation; a la carte add-ons catch the rest.",
      answer: (
        <p>
          Both. Put your most-ordered add-on, usually drone or a short video, in your middle package, and sell the rest
          separately on your booking form. Packages raise the average order without a sales conversation; a la carte
          add-ons catch the rest.
        </p>
      ),
    },
    {
      question: "When is the best time to upsell a real estate agent?",
      answerText:
        "At booking, when confirming the shoot, and at delivery. Booking catches planned add-ons, the confirmation lets you suggest one that fits the property, and delivery is the right time for property websites, social kits and reels.",
      answer: (
        <p>
          At booking, when confirming the shoot, and at delivery. Booking catches planned add-ons, the confirmation lets you
          suggest one that fits the property, and delivery is the right time for property websites, social kits and reels.
        </p>
      ),
    },
    {
      question: "Do I need a license to sell drone add-ons?",
      answerText:
        "Yes. Flying a drone for a paying client is commercial operation under the FAA's Part 107, which requires a Remote Pilot Certificate. Check the FAA's current rules before you offer aerial work.",
      answer: (
        <p>
          Yes. Flying a drone for a paying client is commercial operation under the FAA&apos;s Part 107, which requires a
          Remote Pilot Certificate. Check the FAA&apos;s current rules before you offer aerial work.
        </p>
      ),
    },
    {
      question: "How do I upsell without annoying agents?",
      answerText:
        "Suggest one add-on that fits the specific property, give the price, and make no an easy answer. Never shoot extras without asking first, and don't repeat an offer the agent has already declined on the same listing.",
      answer: (
        <p>
          Suggest one add-on that fits the specific property, give the price, and make no an easy answer. Never shoot
          extras without asking first, and don&apos;t repeat an offer the agent has already declined on the same listing.
        </p>
      ),
    },
  ],
  related: ["photography-packages", "how-to-sell-property-websites-to-agents", "how-to-pitch-real-estate-brokerages"],
  cta: {
    title: "Sell more on every listing without another drive",
    body: "Add-ons on your booking form with an instant estimate, then a property website and Social Media Kit offered with each delivery and paid by card.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

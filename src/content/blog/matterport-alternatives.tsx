import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  PickGrid,
  SiteLink,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

const MP_PLANS = "https://matterport.com/plans";
const MP_PRO3_PLUS = "https://matterport.com/store/product/pro3-plus-package";
const MP_ZILLOW = "https://matterport.com/blog/matterport-calls-on-zillow-to-lift-its-ban-on-matterport-tours";
const Z3D_APP = "https://apps.apple.com/us/app/zillow-3d-home/id1265223425";
const IG_PRICING = "https://goiguide.com/pricing";
const RICOH_PRICING = "https://www.ricoh360.com/tours/pricing";
const KUULA_PRICING = "https://kuula.co/page/pricing";
const GIRAFFE_PRICING = "https://www.giraffe360.com/pricing";

export const article: BlogArticle = {
  slug: "matterport-alternatives",
  title: "Matterport alternatives for real estate photographers",
  seoTitle: "Matterport alternatives (2027): 5 tour platforms compared",
  description:
    "Zillow 3D Home is free, iGUIDE bills per project from $34.50 and RICOH360 Tours Pro is $39 a month. Compare 5 Matterport alternatives on cost and floor plans.",
  excerpt:
    "Five Matterport alternatives for real estate photographers, compared on what you pay per listing, the camera you need, floor plans, Zillow exposure and branding, with each price checked on the vendor's own site and a quick guide to which one fits your agents.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-22",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "matterport alternatives",
  secondaryKeywords: [
    "matterport alternative",
    "cheaper alternative to matterport",
    "matterport competitors",
    "virtual tour software for real estate",
    "3d tour platforms for photographers",
    "iguide vs matterport",
    "kuula vs matterport",
    "free virtual tour software real estate",
  ],
  readingMinutes: 9,
  cover: {
    variant: "swap",
    tint: "emerald",
    label: "Alternatives",
    alt: "Illustration of two software panels swapping places on an emerald background",
  },
  quickAnswer: {
    heading: "The best Matterport alternatives in short",
    points: [
      <>
        <strong>Zillow 3D Home:</strong> free to create and host, and the tour posts to the Zillow listing. Floor plans
        need a supported 360 camera and are approximate.
      </>,
      <>
        <strong>iGUIDE:</strong> the measurement pick. A $2,599 USD camera, then a per-project fee from $34.50 USD with
        a floor plan included and no monthly fee.
      </>,
      <>
        <strong>RICOH360 Tours:</strong> a free plan, Pro at $39 a month billed annually, unlimited active tours, and
        floor plans at $20 each.
      </>,
      <>
        <strong>Kuula:</strong> a free plan and low-cost paid tiers for 360 photo tours with your own logo; no
        measured floor plans.
      </>,
      <>
        <strong>Giraffe360:</strong> a camera-and-software plan that bundles tours, floor plans and listing content;
        price on request.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The best <strong>Matterport alternatives</strong> for real estate photographers are Zillow 3D Home if your
        agents want the tour on Zillow, iGUIDE if they need measured floor plans, and RICOH360 Tours or Kuula if you
        want low-cost 360 tours without paying for active spaces. Each one fixes a different Matterport pain: the
        subscription, the camera commitment or the October 2025 removal of Matterport tours from Zillow.
      </p>
      <p>
        This guide compares five options on the points that decide the switch: what each listing costs, which camera
        you need, floor plans, where the tour can appear and how it&apos;s branded. Prices come from each
        vendor&apos;s own pricing page, checked on December 16, 2026. Where a vendor doesn&apos;t print a price, we
        link the page instead of guessing.
      </p>
    </>
  ),
  sections: [
    {
      id: "why-switch",
      title: "Why do photographers look for Matterport alternatives?",
      tocLabel: "Why people switch",
      body: () => (
        <>
          <p>Three reasons come up again and again, and all three can be checked on official pages.</p>
          <h3>1. Tours no longer show on Zillow</h3>
          <p>
            Zillow removed Matterport tours from its listings in October 2025. In a{" "}
            <Ext href={MP_ZILLOW}>May 2026 statement</Ext>, Matterport said Zillow still refuses to let customers post
            them. For agents who judge a tour by whether it shows on Zillow, that is the deciding factor. The full
            story is in our{" "}
            <BlogLink slug="matterport-vs-zillow-3d-home-vs-iguide">Matterport vs Zillow 3D Home vs iGUIDE comparison</BlogLink>.
          </p>
          <h3>2. You pay for tours that are live, every month</h3>
          <p>
            Matterport&apos;s <Ext href={MP_PLANS}>plans page</Ext> bills Professional by active spaces (10 to 500), so
            the bill follows how many tours stay online, not how many you shot this month. Slow months still cost the
            same.
          </p>
          <h3>3. The Pro3 locks you in for two years</h3>
          <p>
            The <Ext href={MP_PRO3_PLUS}>Pro3 Plus Package</Ext> is $1,995 plus a 50-space Professional plan at $245 a
            month on a 24-month term with no early termination. That&apos;s $7,875 over two years. If you shoot only a
            few tours a month, that is a lot to recover. Our{" "}
            <BlogLink slug="matterport-pricing">Matterport pricing breakdown</BlogLink> turns it into a cost per tour.
          </p>
        </>
      ),
    },
    {
      id: "at-a-glance",
      title: "How do the Matterport alternatives compare?",
      tocLabel: "Comparison table",
      body: () => (
        <>
          <ComparisonTable
            caption="Matterport alternatives for real estate photographers (checked December 16, 2026)"
            columns={["Platform", "How you pay", "Camera", "Floor plans", "On Zillow listings"]}
            rows={[
              ["Matterport (baseline)", "Free (1 space); Professional by active spaces; Pro3 bundle $245/mo for 50 spaces", "Pro3, Pro2, phones, 360 cameras, BLK360 G1", "Add-on from $14.99", "No, since October 2025"],
              ["Zillow 3D Home", "Free; no per-home or hosting fees per Zillow", "iPhone (tour only) or a supported Insta360 or Ricoh Theta", "Interactive, approximate dimensions", "Yes, posts automatically"],
              ["iGUIDE", "Per project from $34.50 USD; no monthly fee", "PLANIX R1, $2,599 USD", "Included; supports ANSI Z765-2021", "Not stated by iGUIDE"],
              ["RICOH360 Tours", "Free; Pro $39/mo or Business $59/mo, billed annually", "360 cameras", "$20 each (first order free)", "Not stated"],
              ["Kuula", "Free Basic; Pro and Business paid (see their page)", "Any 360 camera", "Not listed", "Not stated"],
              ["Giraffe360", "Plans on request", "Giraffe360 camera on its camera plan", "Included on the camera plan", "Not stated"],
            ]}
            note="Prices in USD from each vendor's official page, linked in each section below. Not stated means the vendor's page doesn't say."
          />
          <p>
            New to the terms? A <SiteLink href="/glossary#3d-tour">3D tour</SiteLink> is the walkthrough buyers move
            through online, and a <SiteLink href="/glossary#floor-plan">floor plan</SiteLink> is the scaled drawing of
            the layout. Some of these platforms make both; some only make the tour.
          </p>
        </>
      ),
    },
    {
      id: "zillow-3d-home",
      title: "Is Zillow 3D Home a good Matterport alternative?",
      tocLabel: "Zillow 3D Home",
      body: () => (
        <>
          <p>
            For most residential listings, yes. The{" "}
            <Ext href={Z3D_APP}>Zillow 3D Home app listing</Ext> says the app is free and that tours are automatically
            posted to the listing on Zillow, Trulia and Redfin. You can also share the tour on your website, the MLS
            and social media.
          </p>
          <ul>
            <li>
              <strong>Camera:</strong> an iPhone captures panoramas for a tour. For an interactive floor plan you need a
              supported 360 camera: the Insta360 X2, X3, X4, X5 or One RS 1-inch 360 edition, or a Ricoh Theta Z1, X,
              SC2 or V.
            </li>
            <li>
              <strong>Floor plans:</strong> built automatically from the capture, but Zillow describes room dimensions
              as approximate.
            </li>
            <li>
              <strong>Branding:</strong> the tour lives on Zillow&apos;s platform, so you don&apos;t control the
              viewer.
            </li>
          </ul>
          <p>
            <strong>Best for:</strong> agents who mainly want Zillow exposure, and photographers adding tours without a
            new subscription.
          </p>
        </>
      ),
    },
    {
      id: "iguide",
      title: "Is iGUIDE a good Matterport alternative?",
      tocLabel: "iGUIDE",
      body: () => (
        <>
          <p>
            iGUIDE is the switch for photographers whose agents care about <BlogLink slug="how-to-measure-square-footage">square footage</BlogLink>. Its{" "}
            <Ext href={IG_PRICING}>pricing page</Ext> lists the PLANIX R1 camera at $2,599 USD as a one-time purchase,
            then a per-project fee priced by square footage, with iGuide Standard from $34.50 USD. The page&apos;s own
            calculator puts a 2,000 sq ft Standard iGuide at about $46. Processing includes hosting, iGUIDE says no
            hosting fee is currently charged after the first year, and there are no monthly fees or storage limits.
          </p>
          <ul>
            <li>Each Standard iGuide includes the 3D tour, a floor plan, a measurement tool and a shareable property link.</li>
            <li>Projects with all data uploaded are processed within 24 hours, except properties over 10,000 sq ft.</li>
            <li>If you&apos;d rather spread the camera cost, iGUIDE advertises capture plans starting at $300 USD a month.</li>
          </ul>
          <p>
            The trade-off is upfront hardware. Against the Pro3 bundle, though, you pay only when you shoot a
            project, which suits uneven volume.
          </p>
          <p>
            <strong>Best for:</strong> agents in markets where listings must show measured square footage, and
            photographers with seasonal volume.
          </p>
        </>
      ),
    },
    {
      id: "ricoh360",
      title: "Is RICOH360 Tours a good Matterport alternative?",
      tocLabel: "RICOH360 Tours",
      body: () => (
        <>
          <p>
            RICOH360 Tours is a 360 photo tour platform built around Ricoh&apos;s THETA cameras. The{" "}
            <Ext href={RICOH_PRICING}>RICOH360 Tours pricing page</Ext> lists a free plan, Pro at $39 a month and
            Business at $59 a month, both billed annually, and every plan allows unlimited active tours. That last
            point is the big difference from Matterport: a busy spring doesn&apos;t push you up a tier.
          </p>
          <ul>
            <li>Floor plans are $20 each on Pro and Business, and the first order is free.</li>
            <li>AI <BlogLink slug="virtual-staging-for-real-estate-photographers">virtual staging</BlogLink> is included: 20 rooms a month on Pro, 100 on Business.</li>
            <li>Extra members cost $20 a month on Pro or $30 on Business with annual billing.</li>
          </ul>
          <p>
            You give up lidar accuracy and Matterport&apos;s dollhouse view. For a typical home where the agent wants a
            walkthrough and a floor plan, that is often fine. See our guide to the{" "}
            <BlogLink slug="best-360-camera-real-estate">best 360 camera for real estate</BlogLink> if you need the
            hardware.
          </p>
          <p>
            <strong>Best for:</strong> photographers who want unlimited tours at a flat monthly price.
          </p>
        </>
      ),
    },
    {
      id: "kuula",
      title: "Is Kuula a good Matterport alternative?",
      tocLabel: "Kuula",
      body: () => (
        <>
          <p>
            Kuula is a 360 tour host that works with almost any 360 camera. Its{" "}
            <Ext href={KUULA_PRICING}>pricing page</Ext> lists a free Basic plan (up to 300 posts and 100 uploads a
            month), Pro (up to 100,000 posts, no monthly upload limit, your logo in place of Kuula&apos;s), and Business
            (unlimited posts, multiple client logos, a custom domain and password-protected tours). The page
            didn&apos;t display the paid prices when we checked, so confirm them there.
          </p>
          <p>
            Kuula makes tours, not measured floor plans, and the pricing page doesn&apos;t list floor plans at all.
            Pair it with a <BlogLink slug="how-to-make-floor-plans-real-estate">floor plan</BlogLink> service if agents ask for one.
          </p>
          <p>
            <strong>Best for:</strong> photographers who want branded 360 tours at the lowest cost and don&apos;t need
            measurements.
          </p>
        </>
      ),
    },
    {
      id: "giraffe360",
      title: "Is Giraffe360 a good Matterport alternative?",
      tocLabel: "Giraffe360",
      body: () => (
        <>
          <p>
            Giraffe360 sells a capture camera with a content platform. Its{" "}
            <Ext href={GIRAFFE_PRICING}>pricing page</Ext> shows four plans: Free, Content Studio, Content Studio Plus,
            and Content Studio &amp; Camera. Only the camera plan includes virtual tours, floor plans, point clouds and
            videos, with 80 projects a year per camera. Prices aren&apos;t printed; you book a call.
          </p>
          <p>
            <strong>Best for:</strong> larger teams that want tours, floor plans and listing photos from one capture
            and are happy to negotiate a contract.
          </p>
        </>
      ),
    },
    {
      id: "which-to-choose",
      title: "Which Matterport alternative should you choose?",
      tocLabel: "Which to choose",
      body: () => (
        <>
          <PickGrid
            items={[
              {
                who: "Agents who care most about the Zillow listing",
                pick: "Zillow 3D Home",
                why: "Free, and the tour posts to Zillow, Trulia and Redfin automatically.",
              },
              {
                who: "Agents who need defensible square footage",
                pick: "iGUIDE",
                why: "Floor plans that support ANSI Z765-2021, with a per-project price and no monthly fee.",
              },
              {
                who: "Steady volume on a flat monthly budget",
                pick: "RICOH360 Tours",
                why: "Unlimited active tours from $39 a month billed annually, with $20 floor plans.",
              },
              {
                who: "Lowest cost branded 360 tours",
                pick: "Kuula",
                why: "A free plan to start and your own logo on paid plans.",
              },
            ]}
          />
          <h3>Checklist before you switch</h3>
          <ul>
            <li>
              <strong>Count your live tours.</strong> Archived Matterport spaces can&apos;t be viewed or shared, and the Free plan keeps only one active. Decide which
              active listings still need their tour and when to move or retire them.
            </li>
            <li>
              <strong>Ask your agents where the tour must appear:</strong> Zillow, the MLS, a property website or
              social media. Then pick the platform that reaches it.
            </li>
            <li>
              <strong>Check your MLS rules</strong> for unbranded tour links before you deliver from a new platform.
            </li>
            <li>
              <strong>Reprice the add-on.</strong> A per-project or flat-rate platform changes your cost per tour, so
              update your packages. The{" "}
              <SiteLink href="/tools/real-estate-photography-pricing-calculator">real estate photography pricing calculator</SiteLink>{" "}
              helps, and our{" "}
              <BlogLink slug="how-to-upsell-real-estate-agents">guide to upselling agents</BlogLink> covers bundling.
            </li>
          </ul>
          <Callout tone="note" title="Running two platforms is normal">
            <p>
              Plenty of photographers post a Zillow 3D Home tour for Zillow exposure and deliver an iGUIDE or <BlogLink slug="how-to-make-virtual-tour">360 tour</BlogLink>
              everywhere else. Just price both, because each one takes time on site.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "delivering",
      title: "How do you deliver a tour from any platform with the rest of the listing?",
      tocLabel: "Delivering tours",
      body: (ctx) => (
        <>
          <p>
            Whichever platform you pick, the agent should get the tour on the same page as the photos and video, and
            buyers should find it on the listing&apos;s own website. Switching tour platforms is much easier when the
            delivery side doesn&apos;t change.
          </p>
          <p>
            ShootPortal isn&apos;t a tour platform: it doesn&apos;t capture tours or draw floor plans. It delivers the
            tour you made. Matterport, Kuula and CloudPano links play inline in your branded client portal, other
            providers work by pasting their embed code, and anything else shows as an Open 360 Tour link. Each delivered
            listing can also become a <SiteLink href="/property-websites">property website</SiteLink> in one of six
            designs with the tour on it, with an unbranded switch for the MLS.
          </p>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: a single-property website in the Showcase design.">
            <AppScreen view="property-website" />
          </Figure>
          <ProductCallout
            title="Put the tour, photos and video on one property website"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              Paste the tour link or embed code into the project and deliver it with the photos in your branded portal.
              Then publish the listing&apos;s property website, and include it or sell it to the agent.
            </p>
          </ProductCallout>
          <p>
            For packaging the tour and site as one add-on, read{" "}
            <BlogLink slug="how-to-sell-property-websites-to-agents">how to sell property websites to agents</BlogLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the cheapest alternative to Matterport?",
      answerText:
        "Zillow 3D Home is free to create and host, and Zillow says there are no per-home or hosting fees. You need an iPhone for a basic tour or a supported 360 camera for an interactive floor plan. Kuula and RICOH360 Tours also have free plans.",
      answer: (
        <p>
          Zillow 3D Home is free to create and host, and Zillow says there are no per-home or hosting fees. You need an
          iPhone for a basic tour or a supported 360 camera for an interactive floor plan. Kuula and RICOH360 Tours
          also have free plans.
        </p>
      ),
    },
    {
      question: "Which Matterport alternative has the most accurate floor plans?",
      answerText:
        "iGUIDE. Its PLANIX R1 combines lidar with a 360 camera, and its floor plans support the ANSI Z765-2021 measuring standard. Zillow describes its 3D Home dimensions as approximate.",
      answer: (
        <p>
          iGUIDE. Its PLANIX R1 combines lidar with a 360 camera, and its floor plans support the ANSI Z765-2021
          measuring standard. Zillow describes its 3D Home dimensions as approximate.
        </p>
      ),
    },
    {
      question: "Can I use my Matterport camera with another platform?",
      answerText:
        "Not with the alternatives here: none of their pages list Matterport cameras as supported, and the Pro3 Plus Package requires a Professional plan for 24 months anyway. These alternatives use their own camera (iGUIDE, Giraffe360) or a standard 360 camera (Zillow 3D Home, RICOH360 Tours, Kuula).",
      answer: (
        <p>
          Not with the alternatives here: none of their pages list Matterport cameras as supported, and the Pro3 Plus
          Package requires a Professional plan for 24 months anyway. These alternatives use their own camera (iGUIDE,
          Giraffe360) or a standard 360 camera (Zillow 3D Home, RICOH360 Tours, Kuula).
        </p>
      ),
    },
    {
      question: "Do Matterport alternatives show on Zillow?",
      answerText:
        "Zillow 3D Home tours post automatically to the Zillow, Trulia and Redfin listing. The other alternatives don't state Zillow display on their pages, so check Zillow's current rules before promising it to an agent.",
      answer: (
        <p>
          Zillow 3D Home tours post automatically to the Zillow, Trulia and Redfin listing. The other alternatives
          don&apos;t state Zillow display on their pages, so check Zillow&apos;s current rules before promising it to
          an agent.
        </p>
      ),
    },
    {
      question: "What happens to my tours if I cancel Matterport?",
      answerText:
        "Matterport's Free plan keeps 1 active space, and archived spaces can't be viewed or shared, so dropping to Free means all but one tour goes dark. Keep the paid plan until your live listings close, or recapture the ones that still need a tour on the new platform.",
      answer: (
        <p>
          Matterport&apos;s Free plan keeps 1 active space, and archived spaces can&apos;t be viewed or shared, so
          dropping to Free means all but one tour goes dark. Keep the paid plan until your live listings close, or
          recapture the ones that still need a tour on the new platform.
        </p>
      ),
    },
  ],
  related: ["matterport-pricing", "matterport-vs-zillow-3d-home-vs-iguide", "best-360-camera-real-estate"],
  cta: {
    title: "Deliver tours from any platform with the photos and video",
    body: "Add the Matterport, Kuula or CloudPano link, or any provider's embed code, to the project. It appears in your branded portal and on the listing's property website.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

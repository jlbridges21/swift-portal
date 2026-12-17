import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  KeyTakeaways,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

const ARYEO_FAQ = "https://support.aryeo.com/en/articles/12557376-photography-resource-center-frequently-asked-questions";
const ARYEO_RESOURCE = "https://support.aryeo.com/en/articles/10458119-zillow-showcase-photographer-resource-center";
const ZG_BOOKING = "https://grow.zillow.com/lo/showcase-getting-started-guide/booking-media";
const ZG_2024 =
  "https://zillow.mediaroom.com/2024-04-16-Showcase-listings-on-Zillow-are-more-than-just-cutting-edge-featured-homes-sell-faster-and-for-more-money";
const ZG_2025 =
  "https://zillow.mediaroom.com/2025-09-30-More-than-50-brokerages-adopt-Zillow-Showcase-as-go-to-tool-for-listing-marketing-innovation";
const INMAN_ARYEO = "https://www.inman.com/2023/08/02/empowered-with-great-products-zillow-acquires-aryeo/";

export const article: BlogArticle = {
  slug: "zillow-showcase-for-photographers",
  title: "Zillow Showcase explained: what real estate photographers need to know",
  seoTitle: "Zillow Showcase for Photographers: Requirements and Setup",
  description:
    "Zillow Showcase needs stills plus a Zillow 3D Home tour and floor plan, uploaded through Aryeo. See the gear list, who owns the media and what else to offer.",
  excerpt:
    "What Zillow Showcase is, the media and 360 cameras a photographer needs, how agents choose a photographer, who owns the photos and tour, what Zillow's own performance numbers do and don't show, and what to offer agents when your delivery software doesn't connect to Showcase.",
  category: "real-estate-photography",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-21",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "zillow showcase",
  secondaryKeywords: [
    "zillow showcase photographer",
    "zillow showcase requirements",
    "how to become a zillow showcase photographer",
    "zillow showcase select",
    "zillow showcase 360 camera",
    "zillow 3d home floor plan",
    "aryeo lite zillow showcase",
    "zillow showcase listing",
  ],
  readingMinutes: 8,
  cover: {
    variant: "portal",
    tint: "teal",
    label: "Explainer",
    alt: "Illustration of a listing portal window on a teal background",
  },
  quickAnswer: {
    heading: "Zillow Showcase in short",
    points: [
      <>
        <strong>What it is:</strong> Zillow&apos;s premium listing format for agents, with large scrolling photos,
        room-by-room organization, an interactive floor plan and a 3D tour.
      </>,
      <>
        <strong>What you shoot:</strong> still photos plus a Zillow 3D Home tour and interactive floor plan, captured with
        a compatible 360 camera.
      </>,
      <>
        <strong>How you deliver:</strong> through Aryeo, Zillow&apos;s media platform. The free Aryeo Lite account can
        receive and deliver Showcase requests.
      </>,
      <>
        <strong>Who owns it:</strong> you keep the copyright in stills, panoramas and the tour; Zillow&apos;s ShowingTime+
        gets a license.
      </>,
      <>
        <strong>Agents choose</strong> Zillow&apos;s own photographers, marketplace photographers, or invite their own.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Zillow Showcase</strong> is Zillow&apos;s premium listing format, sold to agents and brokerages, that
        turns a listing into large scrolling photos organized room by room, linked to an interactive floor plan and a 3D
        tour. For photographers, Zillow Showcase means one specific job: shoot the stills plus a Zillow 3D Home tour and
        floor plan, and upload them through Aryeo, the media platform Zillow owns.
      </p>
      <p>
        Agents ask photographers about it all the time, usually in the form of &quot;can you do Showcase?&quot; This guide
        explains what Showcase is, the gear and files it requires, how agents pick a photographer, who owns the media, what
        Zillow&apos;s performance numbers do and don&apos;t prove, and what to offer agents when your own delivery software
        doesn&apos;t connect to it.
      </p>
      <Callout tone="note" title="Checked December 16, 2026">
        <p>
          Requirements come from Aryeo&apos;s <Ext href={ARYEO_FAQ}>photographer FAQ</Ext> and Zillow&apos;s{" "}
          <Ext href={ZG_BOOKING}>Showcase getting-started guide</Ext>. Zillow changes the program often, so check those pages
          before you buy gear.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "what-is-showcase",
      title: "What is Zillow Showcase?",
      tocLabel: "What it is",
      body: () => (
        <>
          <p>
            Showcase is a listing upgrade that agents get through Zillow, often under an agreement with their brokerage or
            franchise. Zillow&apos;s <Ext href={ZG_2025}>September 2025 release</Ext> says more than 50 brokerages and
            franchisors had signed agreements since the 2023 launch, giving &quot;tens of thousands of agents&quot; access.
            Zillow doesn&apos;t publish a price.
          </p>
          <p>Across Zillow&apos;s 2024 and 2025 announcements, a Showcase listing includes:</p>
          <ul>
            <li>High-resolution scrolling hero images and room-by-room photo organization</li>
            <li>An interactive floor plan that links each photo to its place in the layout</li>
            <li>A 3D tour</li>
            <li>SkyTour aerial views where available, and AI <BlogLink slug="virtual-staging-for-real-estate-photographers">virtual staging</BlogLink> (added in 2025)</li>
            <li>Prominent agent branding</li>
          </ul>
          <p>
            Zillow also says the product is designed to cover no more than 10% of listings in a market, so it stays a
            premium option rather than the default. That cap is worth remembering when you size the opportunity: in most
            markets, Showcase will be a slice of your work, not all of it.
          </p>
        </>
      ),
    },
    {
      id: "requirements",
      title: "What do photographers need to shoot a Zillow Showcase listing?",
      tocLabel: "Photographer requirements",
      body: () => (
        <>
          <p>
            The required media is narrower than people expect. According to Aryeo&apos;s{" "}
            <Ext href={ARYEO_FAQ}>Photography Resource Center FAQ</Ext>, photographers must capture still photos and a
            Zillow 3D tour with an interactive floor plan. Anything else the agent orders (video, drone, twilight) goes to
            the agent directly, outside Showcase.
          </p>
          <ComparisonTable
            caption="Zillow Showcase photographer requirements (Aryeo FAQ and resource center)"
            columns={["Requirement", "Detail"]}
            rows={[
              ["Required media", "Still photos plus a Zillow 3D Home tour and interactive floor plan"],
              [
                "360 camera",
                "A compatible camera: Insta360 X5, X4, X3, ONE X2 or ONE RS 1-inch 360 edition, or a supported Ricoh THETA (Z1, SC2, V, X and others); plus a stand or monopod",
              ],
              ["Capture app", "Zillow 3D Home app, with the floor plan and virtual tour option selected; Matterport and CubiCasa tours aren't accepted"],
              ["Capture time", "About 45 minutes on average for tour and floor plan, depending on home size"],
              ["First upload minimum", "The 3D Home tour link and at least 10 photos covering at least 3 interior rooms"],
              ["Photo files", "JPEG (PNG converts); up to 10 MB each; no HEIC, video, music or ZIP files"],
              ["Your watermark", "Allowed if uploaded through Aryeo, no larger than 144 by 54 pixels"],
              ["Delivery account", "Aryeo Lite (free) or Aryeo Pro (paid)"],
            ]}
            note={
              <>
                Sources: <Ext href={ARYEO_FAQ}>Aryeo FAQ</Ext> and{" "}
                <Ext href={ARYEO_RESOURCE}>Showcase photographer resource center</Ext>, checked December 16, 2026.
              </>
            }
          />
          <p>
            Aryeo recommends capturing the tour and floor plan as close as possible to the stills, so furniture and staging
            match across the media. If you already shoot tours, note the last line of the gear row: a Matterport or iGUIDE
            workflow doesn&apos;t satisfy Showcase. The comparison of{" "}
            <BlogLink slug="matterport-vs-zillow-3d-home-vs-iguide">Matterport vs Zillow 3D Home vs iGUIDE</BlogLink> covers
            the trade-offs between those platforms, and the guide to the{" "}
            <BlogLink slug="best-360-camera-real-estate">best 360 camera for real estate</BlogLink> helps if you&apos;re
            buying one.
          </p>
        </>
      ),
    },
    {
      id: "how-agents-choose",
      title: "How do agents pick a photographer for Showcase?",
      tocLabel: "How agents choose",
      body: () => (
        <>
          <p>Zillow&apos;s <Ext href={ZG_BOOKING}>booking guide for agents</Ext> lists four routes:</p>
          <ol>
            <li>
              <strong>Zillow Media Experts:</strong> Zillow&apos;s own photographers. SkyTour aerials need one of these and
              a package that includes it.
            </li>
            <li>
              <strong>Showcase Select photographers:</strong> a marketplace of photographers already set up to deliver
              Showcase media. Per Aryeo, this designation requires an Aryeo Pro account, an order form with qualifying
              products and a company profile.
            </li>
            <li>
              <strong>Photography companies the agent has used before.</strong>
            </li>
            <li>
              <strong>The agent&apos;s own photographer,</strong> invited by email, who must accept and confirm they meet the
              technical requirements.
            </li>
          </ol>
          <p>
            Route 4 matters most to independents. You don&apos;t need to be in the marketplace to shoot Showcase for agents
            who already book you. The agent invites you, you open the request, and a free Aryeo Lite account is created when
            you open your first one. Route 1 is the competitive pressure: Zillow employs photographers who compete for the
            same listings.
          </p>
          <p>
            Pay is between you and the agent. Neither Aryeo&apos;s FAQ nor Zillow&apos;s booking guide sets photographer
            rates for independent photographers, so <BlogLink slug="photography-packages">price Showcase as a package</BlogLink>: your stills, plus the tour and floor plan
            time, plus the upload. The{" "}
            <SiteLink href="/tools/real-estate-photography-pricing-calculator">real estate photography pricing calculator</SiteLink>{" "}
            helps you build that number.
          </p>
        </>
      ),
    },
    {
      id: "ownership",
      title: "Who owns the photos and tour on a Showcase listing?",
      tocLabel: "Who owns the media",
      body: () => (
        <>
          <p>
            You do. Aryeo&apos;s <Ext href={ARYEO_FAQ}>FAQ</Ext> says photographers own the rights to still photography and
            panoramas and the copyright to the virtual tour, and that ShowingTime+ (Zillow&apos;s agent software brand)
            receives a license to use the media to build the Showcase listing. Media must be uploaded by the person or
            company that captured it, and agents and photographers may only use media they have rights to.
          </p>
          <p>
            That lines up with the general rule covered in{" "}
            <BlogLink slug="real-estate-photo-copyright">who owns real estate photos and how licensing works</BlogLink>. Your
            license to the agent should still name Zillow and the MLS as permitted uses for that listing.
          </p>
        </>
      ),
    },
    {
      id: "performance",
      title: "Do Zillow Showcase listings sell faster?",
      tocLabel: "Performance claims",
      body: () => (
        <>
          <p>Zillow says yes. Its published numbers compare Showcase listings with similar nearby non-Showcase listings:</p>
          <ComparisonTable
            caption="Zillow's published Showcase performance figures"
            columns={["Metric", "April 2024 release", "September 2025 release"]}
            rows={[
              ["Page views", "75% more", "79% more"],
              ["Saves", "68% more", "76% more"],
              ["Shares", "75% more", "91% more"],
              ["Sale price", "2% more (over $9,000 on the average home)", "Not restated"],
              ["Accepted offer within 14 days", "20% more likely", "Not restated"],
              ["Agent listing wins", "Not stated", "30% more for agents using Showcase on over half their listings"],
            ]}
            note={
              <>
                Sources: Zillow press releases of <Ext href={ZG_2024}>April 16, 2024</Ext> and{" "}
                <Ext href={ZG_2025}>September 30, 2025</Ext>. Zillow&apos;s own data; the releases don&apos;t give sample
                sizes or matching methods.
              </>
            }
          />
          <p>
            Read these as vendor claims. Showcase is a paid upgrade that agents choose, often for listings they expect to
            market hard, so some of the gap may come from which homes get it. The figures still say something useful: buyers
            on Zillow engage more with large photos, floor plans and tours. The broader evidence is in{" "}
            <BlogLink slug="do-professional-photos-sell-homes-faster">what the data says about professional photos</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "should-you",
      title: "Should you offer Zillow Showcase shoots?",
      tocLabel: "Should you offer it",
      body: () => (
        <>
          <p>It depends on how many of your agents have access. Work through it in order:</p>
          <Steps
            items={[
              {
                title: "Ask your agents",
                body: (
                  <>
                    Find out which brokerages in your area have Showcase agreements, and count how many of your listings last
                    year would have qualified.
                  </>
                ),
              },
              {
                title: "Price the tour time",
                body: (
                  <>
                    The tour and floor plan add roughly 45 minutes on site, per Aryeo. Decide whether that&apos;s a separate
                    line or a Showcase package.
                  </>
                ),
              },
              {
                title: "Check your gear",
                body: <>If you don&apos;t own a compatible 360 camera, compare its cost with the Showcase jobs you expect.</>,
              },
              {
                title: "Practice on your own home",
                body: (
                  <>
                    Aryeo suggests a test tour, plus its floor plan webinar and capture guide, before the first paid job.
                  </>
                ),
              },
              {
                title: "Decide on Lite or Pro",
                body: (
                  <>
                    Aryeo Lite is free and handles invited Showcase requests. Marketplace visibility (Showcase Select) needs
                    Aryeo Pro; check <BlogLink slug="aryeo-pricing">Aryeo&apos;s current pricing</BlogLink> page.
                  </>
                ),
              },
            ]}
          />
          <p>
            One business consideration: Aryeo is owned by Zillow, which announced the acquisition in August 2023 (
            <Ext href={INMAN_ARYEO}>Inman</Ext>). Some photographers are happy to run everything there. Others <BlogLink slug="shootportal-vs-aryeo-vs-hdphotohub">prefer to keep
            their client list</BlogLink> and order history elsewhere and use Aryeo Lite only for Showcase uploads.
          </p>
        </>
      ),
    },
    {
      id: "what-to-offer",
      title: "What can you offer agents who don't have Showcase?",
      tocLabel: "What to offer instead",
      body: () => (
        <>
          <p>
            Most listings won&apos;t be Showcase listings, so the agent&apos;s real question is often &quot;how do I make
            this listing look premium?&quot; A few options travel well to any portal:
          </p>
          <ul>
            <li>
              <strong>A single property website</strong> with the full gallery, video and tour, and an unbranded version for
              the MLS. The guide on <BlogLink slug="how-to-sell-property-websites-to-agents">selling property websites to agents</BlogLink>{" "}
              covers pricing.
            </li>
            <li>
              <strong>A floor plan</strong>, which buyers want and Showcase leans on heavily. See{" "}
              <BlogLink slug="how-to-make-floor-plans-real-estate">how to make floor plans</BlogLink>.
            </li>
            <li>
              <strong>A <BlogLink slug="how-to-make-virtual-tour">3D or 360 tour</BlogLink></strong> that the MLS accepts. Zillow 3D Home tours can be offered outside Showcase
              too, and Aryeo&apos;s FAQ says you set your own price for that.
            </li>
            <li>
              <strong>Video and <BlogLink slug="real-estate-drone-photography-pricing">aerials</BlogLink></strong>, which Showcase doesn&apos;t carry as required media anyway.
            </li>
          </ul>
          <ProductCallout title="Give every listing a premium page, Showcase or not" href="/how-it-works">
            <p>
              ShootPortal doesn&apos;t deliver to Zillow Showcase or syndicate to the MLS. What it does: build a{" "}
              property website from the delivered photos in one of six designs, with the video and a tour link, plus an
              unbranded switch for MLS use. Include it in your package or sell it to the agent as an add-on.
            </p>
          </ProductCallout>
          <p>
            The <SiteLink href="/property-websites">property websites</SiteLink> page shows the designs. If an agent does
            have Showcase on a listing, you can still run the job in your own system and upload the Showcase media through
            Aryeo Lite; the two don&apos;t conflict.
          </p>
          <KeyTakeaways
            items={[
              <>Showcase requires stills plus a Zillow 3D Home tour and floor plan, uploaded through Aryeo.</>,
              <>You need a compatible 360 camera; Matterport and CubiCasa don&apos;t count.</>,
              <>Agents can invite their own photographer, and a free Aryeo Lite account handles the upload.</>,
              <>You keep copyright; Zillow&apos;s ShowingTime+ gets a license.</>,
              <>Zillow&apos;s performance figures are its own data. Useful, not independent.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How do I become a Zillow Showcase photographer?",
      answerText:
        "Get a compatible 360 camera and the Zillow 3D Home app, practice a tour and floor plan, and have an agent invite you to a Showcase media request; a free Aryeo Lite account is created when you open it. To appear in the Showcase Select marketplace, you need Aryeo Pro and a qualifying order form and profile.",
      answer: (
        <p>
          Get a compatible 360 camera and the Zillow 3D Home app, practice a tour and floor plan, and have an agent invite
          you to a Showcase media request; a free Aryeo Lite account is created when you open it. To appear in the Showcase
          Select marketplace, you need Aryeo Pro and a qualifying order form and profile (
          <Ext href={ARYEO_FAQ}>Aryeo FAQ</Ext>).
        </p>
      ),
    },
    {
      question: "Can I use Matterport for a Zillow Showcase listing?",
      answerText:
        "No. Aryeo's FAQ says Matterport and CubiCasa are not accepted for Showcase; the tour and floor plan must be captured in the Zillow 3D Home app with a compatible 360 camera.",
      answer: (
        <p>
          No. Aryeo&apos;s <Ext href={ARYEO_FAQ}>FAQ</Ext> says Matterport and CubiCasa are not accepted for Showcase; the
          tour and floor plan must be captured in the Zillow 3D Home app with a compatible 360 camera.
        </p>
      ),
    },
    {
      question: "Does Zillow pay the photographer for Showcase?",
      answerText:
        "For an independent photographer the agent invites, the payment terms are between you and the agent; Zillow's and Aryeo's photographer pages don't set rates. Zillow also employs its own photographers, called Zillow Media Experts.",
      answer: (
        <p>
          For an independent photographer the agent invites, the payment terms are between you and the agent; Zillow&apos;s
          and Aryeo&apos;s photographer pages don&apos;t set rates. Zillow also employs its own photographers, called Zillow
          Media Experts (<Ext href={ZG_BOOKING}>Zillow</Ext>).
        </p>
      ),
    },
    {
      question: "Can I put my watermark on Showcase photos?",
      answerText:
        "Yes, if the photos are uploaded through Aryeo. Aryeo asks that watermarks be no larger than 144 pixels wide by 54 pixels high.",
      answer: (
        <p>
          Yes, if the photos are uploaded through Aryeo. Aryeo asks that watermarks be no larger than 144 pixels wide by 54
          pixels high (<Ext href={ARYEO_FAQ}>Aryeo FAQ</Ext>).
        </p>
      ),
    },
    {
      question: "Does ShootPortal deliver to Zillow Showcase?",
      answerText:
        "No. ShootPortal doesn't deliver to Zillow Showcase or syndicate to the MLS or Zillow. You can run the job in ShootPortal and upload the Showcase media through a free Aryeo Lite account.",
      answer: (
        <p>
          No. ShootPortal doesn&apos;t deliver to Zillow Showcase or syndicate to the MLS or Zillow. You can run the job in
          ShootPortal and upload the Showcase media through a free Aryeo Lite account.
        </p>
      ),
    },
  ],
  related: ["matterport-vs-zillow-3d-home-vs-iguide", "how-to-sell-property-websites-to-agents", "real-estate-photo-copyright"],
  cta: {
    title: "Make every listing look premium, not just the Showcase ones.",
    body: "Agents book and see an instant estimate, you deliver the photos, video and tour link in a branded gallery, and a property website in one of six designs is ready to include or sell as an add-on.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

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
const MP_PRO3 = "https://matterport.com/pro3";
const MP_PRO3_PLUS = "https://matterport.com/store/product/pro3-plus-package";
const MP_FLOORPLAN_FAQ = "https://support.matterport.com/hc/en-us/articles/218802457-FAQ-Schematic-Floor-Plans";
const MP_ZILLOW = "https://matterport.com/blog/matterport-calls-on-zillow-to-lift-its-ban-on-matterport-tours";
const RISMEDIA_ZILLOW = "https://www.rismedia.com/2025/10/20/zillow-removes-matterport-escalating-dispute-costar/";
const REALCOMP = "https://realcomp.moveinmichigan.com/News-Events/Feature-2026/February-2026/-Matterport-Tours-Important-Update";
const Z3D_APP = "https://apps.apple.com/us/app/zillow-3d-home/id1265223425";
const Z3D_FAQ = "https://www.zillow.com/3d-home/faq/";
const Z3D_FLOORPLANS = "https://www.zillow.com/3d-home/floor-plans/";
const Z3D_PHOTOGRAPHERS = "https://www.zillow.com/agent-resources/blog/zillow-3d-home-for-photographers-4/";
const IG_PRICING = "https://goiguide.com/pricing";
const IG_CAMERA = "https://goiguide.com/iguide";

export const article: BlogArticle = {
  slug: "matterport-vs-zillow-3d-home-vs-iguide",
  title: "Matterport vs Zillow 3D Home vs iGUIDE: Which 3D Tour Platform Should Photographers Use?",
  seoTitle: "Matterport vs Zillow 3D Home vs iGUIDE (2027 Comparison)",
  description:
    "Zillow 3D Home is free, iGUIDE charges per project (from $34.50) and Matterport sells plans. Compare cameras, floor plans, MLS links and Zillow exposure.",
  excerpt:
    "Matterport, Zillow 3D Home and iGUIDE all make 3D tours, but they differ on what you buy, what you pay per listing, how accurate the floor plan is and where the tour can appear. This comparison uses each platform's official pages, including the 2025 change that removed Matterport tours from Zillow.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "matterport vs zillow 3d home",
  secondaryKeywords: [
    "matterport vs iguide",
    "iguide vs zillow 3d home",
    "best 3d tour platform for real estate photographers",
    "virtual tour software for real estate photographers",
    "matterport tours on zillow",
    "zillow 3d home floor plans",
    "iguide pricing",
    "matterport pricing for photographers",
  ],
  readingMinutes: 11,
  cover: {
    variant: "versus",
    tint: "indigo",
    label: "3D Tours Compared",
    alt: "Illustration of two options compared side by side on an indigo background",
  },
  quickAnswer: {
    heading: "Matterport vs Zillow 3D Home vs iGUIDE in short",
    points: [
      <>
        <strong>Zillow 3D Home</strong> is free to create and publish, and the tour posts to the Zillow listing. Floor
        plans need a supported 360 camera, and dimensions are approximate.
      </>,
      <>
        <strong>iGUIDE</strong> is the measurement pick: a lidar camera you buy once, then a per-project fee (from
        $34.50 USD) for a tour, floor plan and square footage that support ANSI Z765-2021.
      </>,
      <>
        <strong>Matterport</strong> has the widest camera choice and the best-known tour, on a subscription. Zillow
        stopped showing Matterport tours in October 2025, and that was still the case in Matterport&apos;s May 2026
        statement.
      </>,
      <>
        <strong>Many photographers use two:</strong> Zillow 3D Home for Zillow exposure, plus iGUIDE or Matterport for
        everything else.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Matterport vs Zillow 3D Home</strong> used to be a question of quality versus cost. Since Zillow
        removed Matterport tours from its listings in October 2025, it is also a question of where the tour can appear,
        and iGUIDE has become the third option most real estate photographers weigh because of its measured floor
        plans.
      </p>
      <p>
        This guide compares all three on the points that decide the purchase: the camera you need, what each listing
        costs, floor plans and measurements, MLS and Zillow exposure, branded and unbranded links, and turnaround.
        Every price and feature comes from the platform&apos;s own pages, checked on December 16, 2026.
      </p>
      <Callout tone="note" title="Where these facts come from">
        <p>
          Vendor pages change, and some details (such as Matterport&apos;s plan prices) are only shown inside a
          configurator. Where a price isn&apos;t public, we say so and link the page. MLS rules on tours vary by
          board, so check yours before you deliver.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "at-a-glance",
      title: "How do Matterport, Zillow 3D Home and iGUIDE compare?",
      tocLabel: "Comparison table",
      body: () => (
        <>
          <ComparisonTable
            caption="Matterport vs Zillow 3D Home vs iGUIDE for real estate photographers (checked December 16, 2026)"
            columns={["", "Matterport", "Zillow 3D Home", "iGUIDE"]}
            rows={[
              [
                "Capture devices",
                "Pro3 and Pro2 cameras, iOS and Android phones, Leica BLK360 G1, 360 cameras",
                "iPhone panoramas (tour only); supported Insta360 or Ricoh Theta 360 cameras for floor plans",
                "PLANIX R1 (lidar plus a Ricoh THETA X 360 camera)",
              ],
              [
                "Camera cost",
                "Pro3 from $1,995 with a 24-month plan; phones and 360 cameras you may already own",
                "A supported 360 camera you buy yourself",
                "PLANIX R1 $2,599 USD, one-time; capture plans from $300 USD a month",
              ],
              [
                "Software and hosting",
                "Free plan (1 active space); Professional priced in a configurator, not shown on the page",
                "Free: no per-home, service or hosting fees, per Zillow",
                "Per project, from $34.50 USD; first year of hosting included, no hosting fee currently charged after",
              ],
              [
                "Floor plans",
                "Schematic floor plan add-on $14.99; faster turnaround $19.99 (24 hours) or $39.99 (6 hours)",
                "Interactive floor plan with a supported 360 camera; dimensions approximate",
                "Included with Standard and Premium; supports ANSI Z765-2021 and RECA RMS 2017",
              ],
              [
                "Shown on Zillow listings",
                "No, removed October 2025",
                "Yes, posts to the listing on Zillow, Trulia and Redfin",
                "Not stated on iGUIDE's pages; check Zillow's current rules",
              ],
              [
                "MLS / unbranded link",
                "Yes, via an MLS mode (some MLSs require &mls=1)",
                "Shareable on the MLS, websites and social, per the app listing",
                "Described as MLS-friendly; check your MLS",
              ],
              [
                "Turnaround",
                "Schematic plans about 1 to 2 business days as standard",
                "Within 4 hours handheld, about 30 minutes with a 360 camera, per Zillow's FAQ",
                "Within 24 hours once all data is uploaded",
              ],
            ]}
            note="Prices in USD as listed on each official page on December 16, 2026. Sources are linked in each section below."
          />
          <p>
            New to the terms? A <SiteLink href="/glossary#3d-tour">3D tour</SiteLink> is the walkthrough buyers move
            through online, and a <SiteLink href="/glossary#floor-plan">floor plan</SiteLink> is the scaled drawing of
            the layout. Each platform makes both, but they get there differently.
          </p>
        </>
      ),
    },
    {
      id: "matterport",
      title: "What does Matterport offer real estate photographers?",
      tocLabel: "Matterport",
      body: () => (
        <>
          <p>
            Matterport is the best-known 3D tour platform, and it is the most flexible on hardware. Its{" "}
            <Ext href={MP_PLANS}>plans page</Ext> lists support for the Pro2 and Pro3 cameras, iOS and Android phones,
            the Leica BLK360 G1 and 360 cameras, with unlimited cameras per account. That means you can start with a
            phone or a 360 camera and move up to the Pro3, a lidar camera, when the work justifies it.
          </p>
          <h3>Matterport pricing</h3>
          <p>
            The plans page lists a Free plan with 1 active space and 2 users, a Professional plan for 10 to 500 active
            spaces with 10 users, and Enterprise on a quote. The Professional price is set by a space selector rather
            than printed on the page, so check the <Ext href={MP_PLANS}>current plans page</Ext> for your volume.
            Annual billing carries a 12-month commitment. An active space is a tour that is currently live, so the
            number you need depends on how long agents keep tours up after a sale. Our <BlogLink slug="matterport-pricing">Matterport pricing breakdown</BlogLink> works through the cost per tour.
          </p>
          <p>
            The clearest published bundle is the <Ext href={MP_PRO3_PLUS}>Pro3 Plus Package</Ext>: a Pro3 for $1,995
            plus a Professional subscription starting at 50 spaces for $245 a month, with a 24-month term and no early
            termination. The <Ext href={MP_PRO3}>Pro3 page</Ext> lists capture at under 20 seconds per scan and accuracy
            of plus or minus 20 mm at 10 m.
          </p>
          <h3>Matterport floor plans and measurements</h3>
          <p>
            Professional includes a measurement tool in the tour. <BlogLink slug="how-to-make-floor-plans-real-estate">Floor plans</BlogLink> are add-ons: the plans page lists
            schematic floor plans at $14.99, with 24-hour turnaround at $19.99 and 6-hour turnaround at $39.99.
            Matterport&apos;s <Ext href={MP_FLOORPLAN_FAQ}>schematic floor plan FAQ</Ext> gives standard delivery as 1
            to 2 business days. CAD, BIM and E57 exports cost extra and need a Pro-grade camera.
          </p>
          <h3>Matterport, Zillow and the MLS</h3>
          <p>
            This is the big change. Zillow removed Matterport 3D tours from its listings in October 2025, saying
            Matterport&apos;s owner, CoStar, had restricted its content; CoStar denied changing its terms, as{" "}
            <Ext href={RISMEDIA_ZILLOW}>RISMedia reported</Ext>. In a{" "}
            <Ext href={MP_ZILLOW}>May 27, 2026 statement</Ext>, Matterport said Zillow &quot;still refuses&quot; to
            let customers post Matterport tours there. If an agent wants a tour on the Zillow listing, Matterport
            can&apos;t provide it while that stands.
          </p>
          <p>
            Matterport tours still work on the MLS, websites and social media, and the plans page lists publishing to
            Homes.com, Apartments.com and LoopNet. For MLS fields, use the unbranded version: Michigan&apos;s Realcomp
            MLS, for example, says in a <Ext href={REALCOMP}>February 2026 notice</Ext> that photographer-made
            Matterport tours are allowed if unbranded, and asks for the &amp;mls=1 parameter on the link. Tours from
            Homes.com&apos;s own membership program are branded and no longer accepted there.
          </p>
        </>
      ),
    },
    {
      id: "zillow-3d-home",
      title: "What does Zillow 3D Home offer real estate photographers?",
      tocLabel: "Zillow 3D Home",
      body: () => (
        <>
          <p>
            Zillow 3D Home is Zillow&apos;s own capture app. Its{" "}
            <Ext href={Z3D_APP}>App Store listing</Ext> says the app is free, and Zillow&apos;s{" "}
            <Ext href={Z3D_PHOTOGRAPHERS}>guidance for photographers</Ext> says there are no per-home, service or hosting
            fees and the tours never expire. For a photographer, that makes it the cheapest way to add a tour to a
            listing package.
          </p>
          <h3>Capture devices and floor plans</h3>
          <p>
            You can capture panoramas with an iPhone, but only for a virtual tour. An interactive floor plan needs a
            supported <BlogLink slug="best-360-camera-real-estate">360 camera</BlogLink>: the App Store listing names the Insta360 X2, X3, X4, X5 and One RS 1-inch 360
            edition, and the Ricoh Theta Z1, X, SC2 and V. Zillow&apos;s{" "}
            <Ext href={Z3D_FLOORPLANS}>floor plan page</Ext> says room dimensions are calculated from the capture and
            are approximate, while total size and room count reflect MLS data. If an agent needs <BlogLink slug="how-to-measure-square-footage">square footage they
            can defend</BlogLink>, this is the weak point.
          </p>
          <h3>Turnaround and exposure</h3>
          <p>
            Zillow&apos;s <Ext href={Z3D_FAQ}>3D Home FAQ</Ext> says a 10 to 15 panorama tour should process within four
            hours with handheld capture, or within 30 minutes with a 360 camera. The tour posts automatically to the
            listing on Zillow, Trulia and Redfin, and the app listing says listings with a floor plan or 3D tour get
            specialized placement on Zillow. It also says you can share the tour on your website, the MLS and social
            media.
          </p>
          <p>
            The trade-offs: the tour lives on Zillow&apos;s platform, the floor plan is approximate, and you have no
            control over the viewer&apos;s branding. For many listings, that is fine, and it is free.
          </p>
        </>
      ),
    },
    {
      id: "iguide",
      title: "What does iGUIDE offer real estate photographers?",
      tocLabel: "iGUIDE",
      body: () => (
        <>
          <p>
            iGUIDE, made by Planitar, is built around measurement. The{" "}
            <Ext href={IG_CAMERA}>PLANIX R1 camera</Ext> combines a time-of-flight lidar scanner with a Ricoh THETA X
            360 camera, and iGUIDE says it delivers 0.5 percent or less typical distance measurement uncertainty and
            supports ANSI Z765-2021 and RECA RMS 2017. It also claims about 15 minutes to capture a 3,000 sq ft home;
            treat that as the vendor&apos;s figure.
          </p>
          <h3>iGUIDE pricing</h3>
          <p>
            iGUIDE&apos;s <Ext href={IG_PRICING}>pricing page</Ext> is the most transparent of the three. The PLANIX R1
            is $2,599 USD as a one-time purchase, and there is no monthly fee. Each project is then priced by billable
            square footage: iGuide Standard starts at $34.50 USD, and the page&apos;s own example puts a 2,000 sq ft
            Standard iGuide at $46 USD on 2026 list pricing. Processing includes one year of hosting, and iGUIDE says no
            hosting fee is currently charged after the first year. Processed iGuides can also be downloaded for offline
            viewing or self-hosting. If you would rather spread the camera cost, capture plans start at $300 USD a
            month.
          </p>
          <h3>What each iGuide includes</h3>
          <p>
            Every iGuide package includes a 3D tour, a floor plan, a measurement tool and a shareable property link,
            except RADIX (no floor plan) and Instant (interactive floor plan only). Add-ons include site plans, CAD
            floor plans and Xactimate sketches for insurance work. iGuides are processed within 24 hours once all data
            is uploaded, except for properties over 10,000 sq ft.
          </p>
          <p>
            iGUIDE describes its tours as MLS-friendly and shareable anywhere. Its pages don&apos;t say whether iGUIDE
            tours display on Zillow listings, so check Zillow&apos;s current rules before promising that to an agent.
          </p>
        </>
      ),
    },
    {
      id: "which-to-choose",
      title: "Which 3D tour platform should you choose?",
      tocLabel: "Which to choose",
      body: () => (
        <>
          <PickGrid
            items={[
              {
                who: "Starting out, or agents who mainly want Zillow exposure",
                pick: "Zillow 3D Home",
                why: "Free to create and host, posts to the Zillow listing, and a supported 360 camera adds an interactive floor plan.",
              },
              {
                who: "Agents who need defensible square footage",
                pick: "iGUIDE",
                why: "Floor plans that support ANSI Z765-2021, a published per-project price and no monthly fee.",
              },
              {
                who: "Luxury, commercial or rental work outside Zillow",
                pick: "Matterport",
                why: "The widest camera range, add-on floor plans, and publishing to Homes.com, Apartments.com and LoopNet.",
              },
            ]}
          />
          <h3>Questions to answer before you buy</h3>
          <ul>
            <li>
              <strong>Where do your agents want the tour to appear?</strong> If Zillow matters most, only Zillow 3D Home
              is guaranteed to show there today.
            </li>
            <li>
              <strong>Does your state or MLS expect a measurement standard?</strong> If square footage on the listing
              must follow ANSI Z765, a floor plan marked approximate won&apos;t do.
            </li>
            <li>
              <strong>How many tours stay live at once?</strong> Matterport charges by active spaces; iGUIDE and Zillow
              3D Home don&apos;t charge for hosting.
            </li>
            <li>
              <strong>What can you charge?</strong> Price the tour as an add-on that covers the per-listing cost, your
              capture time and the camera. Our{" "}
              <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink>{" "}
              covers add-on pricing.
            </li>
          </ul>
          <p>
            Running two platforms is common. A Zillow 3D Home tour can sit on the Zillow listing while an iGUIDE or
            Matterport tour goes everywhere else, as long as you price both. More options are in our <BlogLink slug="matterport-alternatives">Matterport alternatives</BlogLink> guide.
          </p>
        </>
      ),
    },
    {
      id: "delivering-tours",
      title: "How do you deliver a 3D tour with the rest of the listing media?",
      tocLabel: "Delivering tours",
      body: (ctx) => (
        <>
          <p>
            Whichever platform makes the tour, the agent should get it on the same page as the photos and video, not
            in a separate email. Then put it on the listing&apos;s own website, where buyers who click from social
            media or a sign can open it.
          </p>
          <p>
            ShootPortal is not a 3D tour platform, and it doesn&apos;t capture tours, draw floor plans or syndicate to
            the MLS or Zillow. What it does is deliver the tour you made with the rest of the listing: add a tour link
            or the provider&apos;s embed code to the project, and Matterport, Kuula and CloudPano tours, plus 3D model
            embeds, appear in the branded client portal next to the photos and video. Every delivered listing can also
            become a property website in one of six designs, built from the project&apos;s photos, video and tours, with
            an unbranded switch that hides the agent details and logo for MLS use.
          </p>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: a single-property website in the Showcase design with the hero photo, price, address and agent contact.">
            <AppScreen view="property-website" />
          </Figure>
          <ProductCallout title="Put the tour, photos and video on one property website" href="/signup" linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}>
            <p>
              Deliver the listing through your branded portal, then publish a property website from the same project,
              with the tour embedded. Switch the site to unbranded when it needs to go on the MLS.
            </p>
          </ProductCallout>
          <p>
            See how <SiteLink href="/property-websites">property websites</SiteLink> work, and read{" "}
            <BlogLink slug="how-to-sell-property-websites-to-agents">how to sell property websites to agents</BlogLink>{" "}
            to package the tour and website as one add-on.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Can you put a Matterport tour on Zillow?",
      answerText:
        "Not at the moment. Zillow removed Matterport tours from its listings in October 2025, and in a May 27, 2026 statement Matterport said Zillow still refuses to let customers post them. Matterport tours still work on the MLS, websites, Homes.com and social media.",
      answer: (
        <p>
          Not at the moment. Zillow removed Matterport tours from its listings in October 2025, and in a May 27, 2026
          statement Matterport said Zillow still refuses to let customers post them. Matterport tours still work on the
          MLS, websites, Homes.com and social media.
        </p>
      ),
    },
    {
      question: "Is Zillow 3D Home really free?",
      answerText:
        "Yes for creating and hosting. The app is free, and Zillow says there are no per-home, service or hosting fees and tours never expire. You still need a supported 360 camera, such as an Insta360 or Ricoh Theta, for an interactive floor plan.",
      answer: (
        <p>
          Yes for creating and hosting. The app is free, and Zillow says there are no per-home, service or hosting fees
          and tours never expire. You still need a supported 360 camera, such as an Insta360 or Ricoh Theta, for an
          interactive floor plan.
        </p>
      ),
    },
    {
      question: "How much does iGUIDE cost per listing?",
      answerText:
        "iGuide Standard starts at $34.50 USD per project and is priced by billable square footage. iGUIDE's own example puts a 2,000 sq ft Standard iGuide at $46 USD on 2026 list pricing. The PLANIX R1 camera is $2,599 USD, one-time.",
      answer: (
        <p>
          iGuide Standard starts at $34.50 USD per project and is priced by billable square footage. iGUIDE&apos;s own
          example puts a 2,000 sq ft Standard iGuide at $46 USD on 2026 list pricing. The PLANIX R1 camera is $2,599
          USD, one-time.
        </p>
      ),
    },
    {
      question: "Which 3D tour platform has the most accurate floor plans?",
      answerText:
        "iGUIDE publishes the strongest accuracy claim of the three: 0.5 percent or less typical distance measurement uncertainty, with floor plans that support ANSI Z765-2021 and RECA RMS 2017. Zillow describes its 3D Home dimensions as approximate.",
      answer: (
        <p>
          iGUIDE publishes the strongest accuracy claim of the three: 0.5 percent or less typical distance measurement
          uncertainty, with floor plans that support ANSI Z765-2021 and RECA RMS 2017. Zillow describes its 3D Home
          dimensions as approximate.
        </p>
      ),
    },
    {
      question: "How do I put a Matterport tour on the MLS without branding?",
      answerText:
        "Use the unbranded MLS version of the link. Some MLSs, such as Michigan's Realcomp, ask for the &mls=1 parameter on Matterport links in the unbranded tour field. Check your own MLS's virtual tour rules first.",
      answer: (
        <p>
          Use the unbranded MLS version of the link. Some MLSs, such as Michigan&apos;s Realcomp, ask for the &amp;mls=1
          parameter on Matterport links in the unbranded tour field. Check your own <BlogLink slug="mls-photo-rules">MLS&apos;s virtual tour rules</BlogLink> first.
        </p>
      ),
    },
  ],
  related: [
    "how-to-sell-property-websites-to-agents",
    "real-estate-photography-pricing-guide",
    "best-real-estate-photography-delivery-software",
  ],
  cta: {
    title: "Deliver the tour with the photos, video and a property website",
    body: "Add the Matterport, Kuula or CloudPano link to the project, and it appears in your branded client portal and on the listing's property website. Clients never need an account.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

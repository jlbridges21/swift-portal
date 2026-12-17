import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  KeyTakeaways,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

const MATTERPORT_PLANS = "https://matterport.com/plans";
const MATTERPORT_CAMERAS =
  "https://matterport.com/blog/unveiling-the-perfect-lens-cameras-compatible-with-matterports-spatial-data";
const ZILLOW_3D_APP = "https://apps.apple.com/us/app/zillow-3d-home/id1265223425";
const IGUIDE_PRICING = "https://goiguide.com/pricing/";
const KUULA = "https://kuula.co/";

export const article: BlogArticle = {
  slug: "how-to-make-virtual-tour",
  title: "How to make a virtual tour of a house: cameras, software and cost",
  seoTitle: "How to make a virtual tour of a house: cameras and cost",
  description:
    "Capture 360 scans room by room, then upload them to tour software. Matterport has a free 1-space plan; Zillow 3D Home is free. See cameras, steps and costs.",
  excerpt:
    "To make a virtual tour of a house, you capture 360 photos or 3D scans from points through each room, upload them to tour software that links them together, and share the tour link on the MLS and the listing's website. This guide compares tour types, cameras and published software costs, then walks through the shoot step by step.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-18",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "how to make a virtual tour",
  secondaryKeywords: [
    "how to make a virtual tour of a house",
    "virtual tour real estate",
    "360 virtual tour camera",
    "3D tour for real estate listing",
    "virtual tour software cost",
    "how to shoot a matterport tour",
    "unbranded virtual tour mls",
  ],
  readingMinutes: 6,
  cover: {
    variant: "portal",
    tint: "indigo",
    label: "How-to",
    alt: "Illustration of a portal window suggesting a walk-through tour on an indigo background",
  },
  quickAnswer: {
    heading: "How do you make a virtual tour of a house?",
    points: [
      <>
        <strong>Pick a tour type:</strong> a 360 photo tour, a 3D tour (Matterport, Zillow 3D Home) or a measured tour
        (iGUIDE).
      </>,
      <>
        <strong>Capture from points through every room</strong> with a 360 camera, a scanner or a supported phone.
      </>,
      <>
        <strong>Upload to the tour software,</strong> which links the points and adds labels, a floor plan and a start
        view.
      </>,
      <>
        <strong>Share two links:</strong> an unbranded one for the MLS and a branded one for the agent&apos;s marketing.
      </>,
      <>
        <strong>Budget per listing:</strong> hosting plans charge by active tours, so archive sold listings.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>How to make a virtual tour</strong> of a house: capture 360 photos or 3D scans from a series of points
        through each room, upload them to tour software that stitches and links them, then share the finished tour as a
        link or embed on the MLS and the listing&apos;s website. You can start with a phone and a free plan; most
        photographers move to a 360 camera once agents start ordering tours.
      </p>
      <p>
        This guide covers the three kinds of tour, which camera to use, what the software costs on each vendor&apos;s
        own pricing page, how to shoot a tour step by step, and how to deliver and price it. If you are choosing between
        the big three platforms, read our{" "}
        <BlogLink slug="matterport-vs-zillow-3d-home-vs-iguide">Matterport vs Zillow 3D Home vs iGUIDE</BlogLink>{" "}
        comparison alongside this one.
      </p>
    </>
  ),
  sections: [
    {
      id: "types",
      title: "What kinds of virtual tours can you make?",
      tocLabel: "Types of tours",
      body: () => (
        <>
          <ComparisonTable
            caption="Three kinds of real estate virtual tours"
            columns={["Type", "How it works", "Example platforms", "Best for"]}
            rows={[
              [
                "360 photo tour",
                "Linked 360 panoramas you click between",
                "Kuula, CloudPano",
                "Low cost, quick turnaround, any 360 camera",
              ],
              [
                "3D tour",
                "Scans build a 3D model with a dollhouse view and walk-through",
                "Matterport, Zillow 3D Home",
                "Most listings where agents ask for 3D",
              ],
              [
                "Measured tour",
                "Scans built around accurate measurement and floor plans",
                "iGUIDE",
                "Agents who want plans and square footage with the tour",
              ],
            ]}
          />
          <p>
            A walk-through video is sometimes called a virtual tour too, but it isn&apos;t interactive; see the{" "}
            <BlogLink slug="real-estate-video-shot-list">real estate video shot list</BlogLink> for that. The{" "}
            <SiteLink href="/glossary#3d-tour">3D tour glossary entry</SiteLink> covers the terms.
          </p>
        </>
      ),
    },
    {
      id: "cameras",
      title: "What camera do you need to make a virtual tour?",
      tocLabel: "Cameras",
      body: () => (
        <>
          <p>
            <BlogLink slug="real-estate-photography-iphone">You can start with a phone</BlogLink>. Matterport&apos;s capture app works with{" "}
            <Ext href={MATTERPORT_CAMERAS}>a smartphone</Ext>, and Zillow&apos;s app lets you capture panoramas with a
            phone, though{" "}
            <Ext href={ZILLOW_3D_APP}>for virtual tours only; its interactive floor plan needs a 360 camera</Ext>. For
            paid work, most photographers use a 360 camera or a dedicated scanner:
          </p>
          <ComparisonTable
            caption="Tour cameras with specs and prices from official pages"
            columns={["Camera", "Published details", "Works with"]}
            rows={[
              [
                "Insta360 X3",
                <span key="x3">
                  1/2-inch 48MP sensors, 72MP photos, 5.7K 360 video (
                  <Ext href={MATTERPORT_CAMERAS}>Matterport</Ext>)
                </span>,
                "Matterport, Zillow 3D Home, 360 photo tours",
              ],
              [
                "Ricoh Theta Z1",
                <span key="z1">
                  Dual 1-inch sensors, 23MP 360 images, RAW support (<Ext href={MATTERPORT_CAMERAS}>Matterport</Ext>)
                </span>,
                "Matterport, Zillow 3D Home, 360 photo tours",
              ],
              [
                "Matterport Pro3",
                <span key="p3">
                  <Ext href={MATTERPORT_CAMERAS}>$1,995 plus a subscription</Ext>; a 360 scan in under 20 seconds per
                  position
                </span>,
                "Matterport",
              ],
              [
                "iGUIDE PLANIX R1",
                <span key="ig">
                  <Ext href={IGUIDE_PRICING}>$2,599</Ext>, one-time purchase
                </span>,
                "iGUIDE",
              ],
            ]}
            note="Checked December 16, 2026 on Matterport's camera guide (published June 9, 2026), iGUIDE's pricing page and Zillow 3D Home's App Store listing. Compatible models change with app updates."
          />
          <p>
            Zillow 3D Home lists supported Insta360 models (X2 through X5 and the One RS 1-inch 360 edition) and Ricoh
            Theta Z1, X, SC2 and V. Check the platform&apos;s current list before you buy. Our{" "}
            <BlogLink slug="best-360-camera-real-estate">best 360 camera for real estate</BlogLink> guide compares
            models in detail.
          </p>
        </>
      ),
    },
    {
      id: "cost",
      title: "How much does virtual tour software cost?",
      tocLabel: "Software cost",
      body: () => (
        <>
          <ComparisonTable
            caption="Published tour software pricing (official pages)"
            columns={["Platform", "What the vendor publishes"]}
            rows={[
              [
                "Matterport",
                <span key="m">
                  <Ext href={MATTERPORT_PLANS}>Free plan: 1 Active Space, 2 users</Ext>. Professional: 10 to 500 Active
                  Spaces, 10 users, priced by spaces. Floor plan add-ons from $14.99
                </span>,
              ],
              [
                "Zillow 3D Home",
                <span key="z">
                  <Ext href={ZILLOW_3D_APP}>Free app</Ext>; tours post automatically to the listing on Zillow, Trulia
                  and Redfin
                </span>,
              ],
              [
                "iGUIDE",
                <span key="i">
                  <Ext href={IGUIDE_PRICING}>Standard from $34.50 per project</Ext> by square footage, one year of
                  hosting included
                </span>,
              ],
              [
                "Kuula and other 360 photo tour tools",
                <span key="k">
                  Plans by number of tours and features; see <Ext href={KUULA}>Kuula&apos;s site</Ext> for current
                  pricing
                </span>,
              ],
            ]}
            note="Checked December 16, 2026. Matterport's Professional prices are shown on its plans page by space count."
          />
          <p>
            Watch the hosting model. Matterport plans are limited by Active Spaces, so a tour you leave live keeps using
            a slot after the house sells. Archive sold listings or charge agents to keep tours live. For a full
            breakdown, see <BlogLink slug="matterport-pricing">Matterport pricing</BlogLink> and{" "}
            <BlogLink slug="matterport-alternatives">Matterport alternatives</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "steps",
      title: "How do you shoot a virtual tour step by step?",
      tocLabel: "Step by step",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Prepare the home like a photo shoot",
                body: (
                  <p>
                    Every room shows, so staging matters more than for photos. Lights on, blinds even, toilet seats
                    down, cords hidden, pets and people out. Our checklist for{" "}
                    <BlogLink slug="how-to-prepare-home-for-real-estate-photos">preparing a home for photos</BlogLink>{" "}
                    works here too.
                  </p>
                ),
              },
              {
                title: "Plan your route",
                body: (
                  <p>
                    Start at the front door and work through the home in the order a buyer would walk it. Open all
                    interior doors.
                  </p>
                ),
              },
              {
                title: "Set the camera on a tripod or monopod",
                body: (
                  <p>
                    Keep the same height at every point so the tour feels steady. Use a thin stand so the camera can
                    hide it from the shot.
                  </p>
                ),
              },
              {
                title: "Capture each point, then step out of sight",
                body: (
                  <p>
                    Trigger from your phone and move behind a wall or into the next room. Add points through each
                    doorway so the software can connect rooms, and more points in large or L-shaped rooms.
                  </p>
                ),
              },
              {
                title: "Check alignment as you go",
                body: (
                  <p>
                    Most capture apps show the model building. Fix a failed alignment on site; it is much harder to
                    come back.
                  </p>
                ),
              },
              {
                title: "Finish in the software",
                body: (
                  <p>
                    Set the start view, label rooms, hide anything personal, and add a floor plan if the agent ordered
                    one (see{" "}
                    <BlogLink slug="how-to-make-floor-plans-real-estate">how to make a floor plan for real estate</BlogLink>).
                  </p>
                ),
              },
              {
                title: "Create branded and unbranded links",
                body: (
                  <p>
                    Many MLSs restrict branding in virtual tour links, so deliver an unbranded link for the MLS and a
                    branded one for the agent&apos;s marketing. Check your MLS rules.
                  </p>
                ),
              },
            ]}
          />
          <Callout tone="tip" title="Shoot the tour after the photos">
            <p>
              The home is already staged and lit from the <BlogLink slug="how-to-photograph-real-estate">photo shoot</BlogLink>, and you won&apos;t have tour gear in your
              photos. Budget the extra time on site into your price.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "deliver",
      title: "How do you deliver and price a virtual tour?",
      tocLabel: "Delivering and pricing",
      body: (ctx) => (
        <>
          <p>
            Price from your costs: hosting per listing (an Active Space or a per-project fee), any floor plan add-on,
            your time on site and in the software, and margin. Sell it in <BlogLink slug="photography-packages">your top package</BlogLink> and as an add-on; see{" "}
            <BlogLink slug="how-to-upsell-real-estate-agents">how to upsell real estate agents</BlogLink>.
          </p>
          <KeyTakeaways
            title="Tour delivery checklist"
            items={[
              "Unbranded link for the MLS, branded link for marketing.",
              "Start view set to the best first impression, usually the entry or main living area.",
              "Rooms labeled, nothing personal visible.",
              "Tour embedded on the listing's property website, not only sent as a link.",
              "A date to archive or renew the tour after the listing closes.",
            ]}
          />
          <ProductCallout
            title="Put the tour on the listing's website next to the photos"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              ShootPortal doesn&apos;t capture or host tours. Paste the tour link into the project and it shows on the
              property website&apos;s Tour section and in the client&apos;s delivery: Kuula, Matterport, CloudPano and
              pasted embed codes play inline, and other hosts show as an Open 360 Tour link when they can&apos;t be
              framed. An unbranded switch hides the agent block and logo on the same site.
            </p>
          </ProductCallout>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: a published property website built from the listing's media.">
            <AppScreen view="property-website" />
          </Figure>
          <p>
            See how listing sites work on{" "}
            <SiteLink href="/property-websites">property websites for real estate photographers</SiteLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Can I make a virtual tour with just my phone?",
      answerText:
        "Yes, for a basic tour. Matterport's capture app works with a smartphone, and Zillow 3D Home lets you capture panoramas with a phone for virtual tours. Zillow's interactive floor plan needs a supported 360 camera, and paid work usually looks better with one.",
      answer: (
        <p>
          Yes, for a basic tour. Matterport&apos;s capture app works with a smartphone, and Zillow 3D Home lets you
          capture panoramas with a phone for virtual tours. Zillow&apos;s interactive floor plan needs a supported 360
          camera, and paid work usually looks better with one.
        </p>
      ),
    },
    {
      question: "Is there a free way to make a virtual tour?",
      answerText:
        "Yes. Zillow 3D Home is a free app, and its tours post to the Zillow, Trulia and Redfin listing. Matterport has a Free plan with 1 Active Space and 2 users, enough to practice before you pay for more.",
      answer: (
        <p>
          Yes. Zillow 3D Home is a free app, and its tours post to the Zillow, Trulia and Redfin listing. Matterport has
          a Free plan with 1 Active Space and 2 users, enough to practice before you pay for more.
        </p>
      ),
    },
    {
      question: "What is the difference between a 360 tour and a 3D tour?",
      answerText:
        "A 360 tour links panoramas you click between. A 3D tour also builds a model of the home, so viewers get a dollhouse view and smoother movement. 3D platforms usually cost more and need a supported camera or scanner.",
      answer: (
        <p>
          A 360 tour links panoramas you click between. A 3D tour also builds a model of the home, so viewers get a
          dollhouse view and smoother movement. 3D platforms usually cost more and need a supported camera or scanner.
        </p>
      ),
    },
    {
      question: "Do I need an unbranded tour for the MLS?",
      answerText:
        "Often. Many MLSs restrict agent or photographer branding in virtual tour links, so deliver an unbranded link for the MLS and a branded one for marketing. Check your local MLS rules.",
      answer: (
        <p>
          Often. Many MLSs restrict agent or photographer branding in virtual tour links, so deliver an unbranded link
          for the MLS and a branded one for marketing. Check your local MLS rules; our{" "}
          <BlogLink slug="mls-photo-rules">MLS photo rules</BlogLink> post covers branding limits.
        </p>
      ),
    },
    {
      question: "What happens to the tour after the house sells?",
      answerText:
        "It stays live until you archive it, and on Matterport it keeps using one of your plan's Active Spaces. Set a rule, such as archiving 30 days after closing unless the agent pays to keep it, and tell agents up front.",
      answer: (
        <p>
          It stays live until you archive it, and on Matterport it keeps using one of your plan&apos;s Active Spaces.
          Set a rule, such as archiving 30 days after closing unless the agent pays to keep it, and tell agents up
          front.
        </p>
      ),
    },
  ],
  related: ["matterport-vs-zillow-3d-home-vs-iguide", "best-360-camera-real-estate", "how-to-make-floor-plans-real-estate"],
  cta: {
    title: "Deliver tours on a property website agents can share",
    body: "Paste the tour link, and it plays on the listing's website next to the photos, video and floor plan, with an unbranded switch for the MLS.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

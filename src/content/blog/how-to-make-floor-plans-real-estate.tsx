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

const CUBICASA = "https://www.cubi.casa/";
const CUBICASA_PRICING = "https://www.cubi.casa/pricing/";
const MATTERPORT_PLANS = "https://matterport.com/plans";
const IGUIDE_PRICING = "https://goiguide.com/pricing/";
const MAGICPLAN_PRICING = "https://magicplan.app/pricing";
const ZILLOW_3D_APP = "https://apps.apple.com/us/app/zillow-3d-home/id1265223425";
const ROOMPLAN = "https://developer.apple.com/augmented-reality/roomplan/";
const FANNIE_ANSI = "https://selling-guide.fanniemae.com/1032992541";

export const article: BlogArticle = {
  slug: "how-to-make-floor-plans-real-estate",
  title: "How to make a floor plan for real estate listings: apps, scanners and pricing",
  seoTitle: "How to make a floor plan for real estate: 5 methods",
  description:
    "Scan the home with a phone app or 360 camera and a vendor draws the plan; Matterport charges $14.99 per schematic plan. Compare 5 methods and costs.",
  excerpt:
    "Most real estate photographers make floor plans by scanning the home during the shoot and letting a vendor draw the plan. This guide compares five methods (phone scan apps, Matterport, iGUIDE, Zillow 3D Home and DIY drawing apps) with the costs each vendor publishes, the on-site steps, a quality checklist and how to price floor plans for agents.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-18",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "how to make a floor plan for real estate",
  secondaryKeywords: [
    "real estate floor plan app",
    "floor plans for real estate listings",
    "CubiCasa vs Matterport floor plans",
    "iGUIDE floor plan cost",
    "how to scan a house for a floor plan",
    "2D floor plan for listing",
    "floor plan add-on for real estate photographers",
  ],
  readingMinutes: 7,
  cover: {
    variant: "layers",
    tint: "emerald",
    label: "How-to",
    alt: "Illustration of stacked layers suggesting a floor plan on an emerald background",
  },
  quickAnswer: {
    heading: "How do you make a floor plan for a real estate listing?",
    points: [
      <>
        <strong>Scan, don&apos;t draw:</strong> walk the home with a phone scanning app or a 360 camera, and a vendor
        turns the scan into a 2D plan.
      </>,
      <>
        <strong>Five common methods:</strong> phone scan apps (CubiCasa), Matterport, iGUIDE, Zillow 3D Home, or a DIY
        drawing app.
      </>,
      <>
        <strong>Costs are per listing:</strong> Matterport lists schematic plans at $14.99; iGUIDE Standard starts at
        $34.50 per project.
      </>,
      <>
        <strong>Label it as approximate.</strong> Appraisers measure to ANSI Z765; a marketing plan is not an appraisal.
      </>,
      <>
        <strong>Sell it as an add-on</strong> priced from vendor cost plus your on-site time.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>How to make a floor plan for real estate</strong> listings: scan the home during your photo shoot with
        a phone scanning app, a 3D tour camera or a dedicated scanner, then let the vendor turn the scan into a labeled
        2D plan, usually within a day. Drawing plans by hand from tape measurements still works, but it is slow, and
        most photographers now scan.
      </p>
      <p>
        Floor plans are one of the easiest add-ons to sell, because buyers want to see the layout and the scan adds
        only minutes to a shoot. Below are the five common methods with the prices each vendor publishes, the on-site
        steps, a quality checklist and how to price the add-on. The{" "}
        <SiteLink href="/glossary#floor-plan">floor plan glossary entry</SiteLink> covers the basic terms.
      </p>
    </>
  ),
  sections: [
    {
      id: "methods",
      title: "What are the ways to make a real estate floor plan?",
      tocLabel: "Five methods compared",
      body: () => (
        <>
          <ComparisonTable
            caption="Five ways to make a listing floor plan, with published vendor details"
            columns={["Method", "What you capture with", "Cost and turnaround (published)"]}
            rows={[
              [
                <span key="c">
                  <strong>Phone scan, vendor draws</strong> (CubiCasa)
                </span>,
                <span key="c2">
                  The CubiCasa phone app; <Ext href={CUBICASA}>about 5 to 10 minutes</Ext> per scan, per CubiCasa
                </span>,
                <span key="c3">
                  Plan delivered in 6 to 24 hours; first 2D plan free. Package prices are on its{" "}
                  <Ext href={CUBICASA_PRICING}>pricing page</Ext>
                </span>,
              ],
              [
                <span key="m">
                  <strong>3D tour platform</strong> (Matterport)
                </span>,
                "A Matterport scan from a supported camera or phone",
                <span key="m2">
                  <Ext href={MATTERPORT_PLANS}>Schematic floor plans $14.99</Ext>; $19.99 for 24-hour, $39.99 for
                  6-hour; prices may vary by space size
                </span>,
              ],
              [
                <span key="i">
                  <strong>Dedicated scanner</strong> (iGUIDE)
                </span>,
                "The iGUIDE PLANIX R1 camera",
                <span key="i2">
                  <Ext href={IGUIDE_PRICING}>Camera $2,599; Standard from $34.50 per project</Ext> by square footage,
                  one year of hosting included
                </span>,
              ],
              [
                <span key="z">
                  <strong>Zillow 3D Home</strong>
                </span>,
                <span key="z2">
                  A <Ext href={ZILLOW_3D_APP}>supported 360 camera</Ext> (Insta360 or Ricoh Theta models) with the free
                  app
                </span>,
                "Free; interactive floor plan posts to the Zillow listing",
              ],
              [
                <span key="d">
                  <strong>DIY drawing app</strong> (magicplan and others)
                </span>,
                "Phone or tablet, ideally with a laser measure",
                <span key="d2">
                  magicplan: <Ext href={MAGICPLAN_PRICING}>2 free projects</Ext>, then plans by project count; you
                  draw and check it yourself
                </span>,
              ],
            ]}
            note="Prices and specs from each vendor's official page, checked December 16, 2026. Check current pricing before you quote."
          />
          <p>
            Apple also offers developers <Ext href={ROOMPLAN}>RoomPlan</Ext>, which uses the camera and LiDAR scanner
            on supported iPhones and iPads to build a 3D plan of a room. Several floor plan apps are built on it, so a
            <BlogLink slug="real-estate-photography-iphone">LiDAR-equipped Pro iPhone</BlogLink> can help with DIY scanning, but the output still needs checking and cleanup.
          </p>
        </>
      ),
    },
    {
      id: "which-method",
      title: "Which floor plan method should you choose?",
      tocLabel: "Choosing a method",
      body: () => (
        <>
          <ul>
            <li>
              <strong>Just starting floor plans:</strong> a phone scan app. No new gear, a free first plan to test, and
              the vendor does the drafting.
            </li>
            <li>
              <strong>Already selling <BlogLink slug="matterport-pricing">Matterport tours</BlogLink>:</strong> add the schematic plan to the same scan. One capture,
              two products.
            </li>
            <li>
              <strong>Agents want measured plans and square footage often:</strong> iGUIDE is built around
              measurement, at the cost of a dedicated camera.
            </li>
            <li>
              <strong>Agents care mostly about Zillow:</strong> Zillow 3D Home is free and posts the interactive plan to
              the Zillow listing, but needs a supported 360 camera. Our{" "}
              <BlogLink slug="matterport-vs-zillow-3d-home-vs-iguide">Matterport vs Zillow 3D Home vs iGUIDE</BlogLink>{" "}
              comparison goes deeper.
            </li>
            <li>
              <strong>Low volume, lots of time:</strong> a DIY drawing app with a laser measure.
            </li>
          </ul>
          <p>
            If you also plan to sell tours, read{" "}
            <BlogLink slug="how-to-make-virtual-tour">how to make a virtual tour of a house</BlogLink> before buying
            gear, since one camera can serve both.
          </p>
        </>
      ),
    },
    {
      id: "steps",
      title: "How do you scan a house for a floor plan?",
      tocLabel: "Step by step",
      body: () => (
        <>
          <p>The exact taps differ by app, but the on-site routine is the same:</p>
          <Steps
            items={[
              {
                title: "Shoot photos first, scan last",
                body: (
                  <p>
                    Lights on, doors open, the home staged. Scanning after photos means the home is <BlogLink slug="how-to-prepare-home-for-real-estate-photos">already prepared</BlogLink>
                    and you aren&apos;t in your own shots.
                  </p>
                ),
              },
              {
                title: "Open every interior door",
                body: (
                  <p>
                    Closets, pantries and laundry rooms included. Closed doors are the most common reason rooms go
                    missing from a plan.
                  </p>
                ),
              },
              {
                title: "Walk a steady loop, room by room",
                body: (
                  <p>
                    Follow the app&apos;s guidance, keep the phone or camera moving slowly, and capture each doorway so
                    rooms connect. Do one floor at a time.
                  </p>
                ),
              },
              {
                title: "Note what the scan can't know",
                body: (
                  <p>
                    Room names (office vs bedroom), which spaces are unfinished, garage and porch boundaries. Add them
                    in the order notes.
                  </p>
                ),
              },
              {
                title: "Upload and order before you leave the driveway",
                body: (
                  <p>
                    If the upload fails, you can rescan while you are still there. Pick the turnaround that matches
                    your photo delivery.
                  </p>
                ),
              },
              {
                title: "Check the plan before delivery",
                body: <p>Use the checklist below, and send corrections to the vendor if anything is off.</p>,
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "accuracy",
      title: "How accurate does a listing floor plan need to be?",
      tocLabel: "Accuracy and square footage",
      body: () => (
        <>
          <p>
            A marketing floor plan shows layout and approximate room sizes. It is not an appraisal. Fannie Mae requires
            appraisers to use{" "}
            <Ext href={FANNIE_ANSI}>ANSI Z765-2021 when measuring and reporting square footage</Ext>, and local MLS
            rules decide which square footage an agent may advertise. Some vendors sell reports aligned with the ANSI
            standard (CubiCasa lists a GLA report add-on), but the agent decides what goes in the listing.
          </p>
          <Callout tone="warning" title="Add a disclaimer to every plan">
            <p>
              Put a line such as &quot;Dimensions and square footage are approximate and for illustration only&quot; on
              the plan. Most vendors let you add one. Our guide to{" "}
              <BlogLink slug="how-to-measure-square-footage">how to measure square footage</BlogLink> covers
              measuring in more detail. This isn&apos;t legal advice; check your MLS and state rules.
            </p>
          </Callout>
          <KeyTakeaways
            title="Floor plan quality checklist"
            items={[
              "Every room, closet and hallway is present and connected.",
              "Room names match how the agent is marketing them.",
              "Doors, windows and stairs are in the right places and swing the right way.",
              "Room dimensions look right against your photos.",
              "Garage, porches and unfinished areas are clearly separated from living space.",
              "Address, branding and the disclaimer are correct.",
              "File size and format suit the MLS and the property website.",
            ]}
          />
        </>
      ),
    },
    {
      id: "delivery",
      title: "How do you deliver a floor plan to the agent?",
      tocLabel: "Delivering floor plans",
      body: () => (
        <>
          <p>
            Agents use the plan in three places: the MLS listing, their own marketing (<BlogLink slug="photographer-marketing-flyer-templates">flyers</BlogLink>, social posts, the
            property website) and print handouts at showings. Deliver files that work in all three.
          </p>
          <ComparisonTable
            caption="Floor plan files and where agents use them"
            columns={["File", "Use it for", "Notes"]}
            rows={[
              ["JPG or PNG image", "MLS upload, property website, social posts", "The format every vendor delivers"],
              ["Branded version", "Agent marketing and print", "Agent or brokerage logo, your credit if allowed"],
              ["Unbranded version", "MLS, where branding is often restricted", "Check your MLS rules"],
              ["SVG or PDF", "Print and resizing without blur", "Offered on some vendor packages"],
              ["CAD files", "Builders, architects, renovations", "Usually a paid upgrade"],
            ]}
          />
          <p>
            CubiCasa, for example, lists PNG and JPG on its basic package, adds SVG on its Standard package, and
            sells CAD files (.dwg and others) only with its Plus package, per its{" "}
            <Ext href={CUBICASA_PRICING}>pricing page</Ext>. Name files consistently (address plus
            &quot;floor-plan-1&quot;, &quot;floor-plan-2&quot; for each level) so agents upload the right one. Our post on <BlogLink slug="mls-photo-rules">MLS photo rules</BlogLink> covers branding
            limits and file sizes.
          </p>
        </>
      ),
    },
    {
      id: "pricing",
      title: "How much should you charge agents for a floor plan?",
      tocLabel: "Pricing the add-on",
      body: (ctx) => (
        <>
          <p>
            No reliable national survey of floor plan add-on prices turned up in our research, so price from your
            costs: the vendor fee for the home&apos;s size and turnaround, your extra minutes on site, checking and
            delivery time, and margin. Offer it inside your mid-tier package and as a standalone add-on. Our guide to{" "}
            <BlogLink slug="how-to-upsell-real-estate-agents">upselling real estate agents</BlogLink> covers bundling,
            and the{" "}
            <SiteLink href="/tools/real-estate-photography-pricing-calculator">pricing calculator</SiteLink> works out
            package prices from your costs.
          </p>
          <ProductCallout
            title="Sell the floor plan at booking and show it on the listing's website"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              ShootPortal doesn&apos;t draw floor plans; you keep using CubiCasa, Matterport or iGUIDE. Add a floor plan
              service to your catalog and agents can pick it on your booking form with an instant estimate. Upload the
              finished plan to the project, and on the property website it appears in the Floor plans section (found by
              file name or picked by hand), next to the gallery and any tour link.
            </p>
          </ProductCallout>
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
      question: "What is the easiest way to make a floor plan for a listing?",
      answerText:
        "Scan the home with a phone app such as CubiCasa and let the vendor draw it. CubiCasa says a scan takes about 5 to 10 minutes and the plan arrives in 6 to 24 hours, and the first 2D plan is free.",
      answer: (
        <p>
          Scan the home with a phone app such as CubiCasa and let the vendor draw it. CubiCasa says a scan takes about
          5 to 10 minutes and the plan arrives in 6 to 24 hours, and the first 2D plan is free.
        </p>
      ),
    },
    {
      question: "Do I need a LiDAR iPhone to make floor plans?",
      answerText:
        "Not for every method. Vendor scan apps and 360 cameras do the work for many workflows. LiDAR on Pro iPhones and iPads helps apps built on Apple's RoomPlan capture room geometry, so check the requirements of the app you choose.",
      answer: (
        <p>
          Not for every method. Vendor scan apps and 360 cameras do the work for many workflows. LiDAR on Pro iPhones
          and iPads helps apps built on Apple&apos;s RoomPlan capture room geometry, so check the requirements of the
          app you choose.
        </p>
      ),
    },
    {
      question: "Can I make a floor plan from a Matterport scan?",
      answerText:
        "Yes. Matterport sells schematic floor plans as an add-on to a scanned space: $14.99, $19.99 for 24-hour delivery or $39.99 for 6-hour delivery on its plans page, with prices that may vary by space size.",
      answer: (
        <p>
          Yes. Matterport sells schematic floor plans as an add-on to a scanned space: $14.99, $19.99 for 24-hour
          delivery or $39.99 for 6-hour delivery on its plans page, with prices that may vary by space size.
        </p>
      ),
    },
    {
      question: "Is the square footage on a floor plan official?",
      answerText:
        "No. A marketing floor plan is approximate. Appraisers for Fannie Mae loans measure to the ANSI Z765-2021 standard, and the MLS sets rules for advertised square footage. Put a disclaimer on every plan.",
      answer: (
        <p>
          No. A marketing floor plan is approximate. Appraisers for Fannie Mae loans measure to the ANSI Z765-2021
          standard, and the MLS sets rules for advertised square footage. Put a disclaimer on every plan.
        </p>
      ),
    },
    {
      question: "Can Zillow 3D Home make a floor plan with just a phone?",
      answerText:
        "Not the interactive floor plan. Zillow's app description says you can capture panoramas with a phone for virtual tours only; the floor plan is built from a supported 360 camera from Insta360 or Ricoh.",
      answer: (
        <p>
          Not the interactive floor plan. Zillow&apos;s app description says you can capture panoramas with a phone for
          virtual tours only; the floor plan is built from a supported 360 camera from Insta360 or Ricoh.
        </p>
      ),
    },
  ],
  related: ["how-to-make-virtual-tour", "matterport-vs-zillow-3d-home-vs-iguide", "how-to-upsell-real-estate-agents"],
  cta: {
    title: "Add floor plans to every listing package",
    body: "Let agents order a floor plan when they book, deliver it with the photos, and show it on the listing's property website.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

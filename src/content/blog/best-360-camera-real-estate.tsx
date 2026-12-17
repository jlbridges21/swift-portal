import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  KeyTakeaways,
  PickGrid,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

const INSTA_X5 = "https://store.insta360.com/product/x5";
const INSTA_X6_SPECS = "https://onlinemanual.insta360.com/x6/en-us/specs/shooting-specs";
const INSTA_X6 = "https://www.insta360.com/product/insta360-x6";
const THETA_X = "https://us.store.ricoh360.com/products/theta-x";
const THETA_Z1 = "https://us.store.ricoh360.com/products/theta-z1";
const THETA_A1 = "https://us.ricoh-imaging.com/products/ricoh360-theta-a1";
const THETA_A1_SPECS = "https://support.ricoh360.com/manual/a1-add-info-01";
const DJI_360 = "https://www.dji.com/360";
const DJI_360_II = "https://www.dji.com/media-center/announcements/dji-release-osmo-360-2";
const MATTERPORT_360 = "https://matterport.com/cameras/360-cameras";
const ZILLOW_3D_FAQ = "https://www.zillow.com/3d-home/faq/";

export const article: BlogArticle = {
  slug: "best-360-camera-real-estate",
  title: "Best 360 camera for real estate virtual tours: 6 cameras compared",
  seoTitle: "Best 360 camera for real estate: 6 cameras compared",
  description:
    "The Insta360 X5 and Ricoh Theta X both work with Matterport and Zillow 3D Home; the Theta Z1 has 1-inch sensors. See 6 cameras by spec, price and platform.",
  excerpt:
    "Which 360 camera to buy for real estate virtual tours: Insta360 X5 and X6, Ricoh Theta X, Z1 and A1, and DJI Osmo 360, compared by sensor, photo resolution, launch or list price and, most importantly, whether Matterport and Zillow 3D Home support them. Plus how to shoot a clean tour.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-24",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "best 360 camera for real estate",
  secondaryKeywords: [
    "best 360 camera for virtual tours",
    "360 camera for real estate photography",
    "insta360 x5 real estate",
    "ricoh theta for real estate",
    "matterport compatible 360 camera",
    "zillow 3d home camera",
    "ricoh theta z1 vs insta360 x5",
    "virtual tour camera",
  ],
  readingMinutes: 8,
  cover: {
    variant: "media",
    tint: "indigo",
    label: "Gear Guide",
    alt: "Illustration of media tiles and a camera on an indigo background",
  },
  quickAnswer: {
    heading: "Which 360 camera is best for real estate?",
    points: [
      <>
        <strong>Best value:</strong> Insta360 X5. 72MP HDR 360 photos, launched at $549.99, and on both Matterport&apos;s
        and Zillow 3D Home&apos;s supported lists.
      </>,
      <>
        <strong>Best image quality for tours:</strong> Ricoh Theta Z1. Dual 1-inch sensors and RAW (DNG), about $999.95 on
        Ricoh&apos;s US store.
      </>,
      <>
        <strong>Simplest to run:</strong> Ricoh Theta X, with a touchscreen and swappable battery, $599.95, also on both
        lists.
      </>,
      <>
        <strong>Newest hardware:</strong> Insta360 X6 and DJI Osmo 360 shoot 120MP panoramas, but neither was on
        Matterport&apos;s or Zillow&apos;s lists when we checked.
      </>,
      <>
        <strong>Pick the platform first.</strong> The tour software decides which cameras you can use.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>The best 360 camera for real estate</strong> for most photographers is the Insta360 X5: it shoots 72MP HDR
        panoramas, launched at $549.99, and works with both Matterport and Zillow 3D Home. If image quality matters more
        than price, the Ricoh Theta Z1, with two 1-inch sensors and RAW capture, is still the tour specialist&apos;s camera.
      </p>
      <p>
        Specs only tell half the story, though. A 360 camera for listings is only useful if the tour platform your agents
        want supports it, so this guide compares six current cameras on both: sensor, resolution and price from each
        maker&apos;s own pages, and support on Matterport&apos;s and Zillow&apos;s official lists. If you&apos;re new to
        tours, read{" "}
        <BlogLink slug="how-to-make-virtual-tour">how to make a virtual tour of a house</BlogLink> alongside this one.
      </p>
      <Callout tone="note" title="Prices and support lists change">
        <p>
          Specs, prices and compatibility below come from the manufacturers&apos; and platforms&apos; official pages,
          checked December 16, 2026. Store prices move with sales and bundles, and Matterport and Zillow add cameras over
          time, so check the linked pages before you buy.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "platform-first",
      title: "Which tour platform are you shooting for?",
      tocLabel: "Pick the platform first",
      body: () => (
        <>
          <p>
            A 360 camera captures panoramas. The tour, with its floor plan, dollhouse view and hosting, comes from software.
            The three common routes for listings:
          </p>
          <ul>
            <li>
              <strong>Matterport.</strong> Its <Ext href={MATTERPORT_360}>360 camera page</Ext> lists the Ricoh Theta A1,
              X, Z1, V and SC2 and the Insta360 X5, X4, X3, One RS 1-inch, One RS, One X, One R and One X2. Matterport also
              sells its own LiDAR camera, the Pro3.
            </li>
            <li>
              <strong>Zillow 3D Home.</strong> The free app&apos;s <Ext href={ZILLOW_3D_FAQ}>FAQ</Ext> lists the Ricoh
              Theta V, Z1 51GB, Z1, SC2, SC2 Business and X, and the Insta360 ONE RS 1-Inch 360 Edition, X5, X4, X3 and X2.
              Zillow&apos;s guide says panoramas shot outside the app can&apos;t be imported, and an interactive floor plan
              needs a compatible 360 camera.
            </li>
            <li>
              <strong><BlogLink slug="matterport-alternatives">Panorama hosts</BlogLink></strong> such as Kuula or CloudPano. These take standard equirectangular 360 photos,
              so almost any 360 camera works; you shoot, edit and upload the panoramas yourself.
            </li>
          </ul>
          <p>
            Matterport and Zillow are compared in detail in{" "}
            <BlogLink slug="matterport-vs-zillow-3d-home-vs-iguide">Matterport vs Zillow 3D Home vs iGuide</BlogLink>, and
            the glossary explains the difference between a <SiteLink href="/glossary#3d-tour">3D tour</SiteLink> and a
            simple 360 walkthrough.
          </p>
        </>
      ),
    },
    {
      id: "comparison",
      title: "How do the best 360 cameras for real estate compare?",
      tocLabel: "Comparison table",
      body: () => (
        <>
          <ComparisonTable
            caption="360 cameras for real estate, compared (official pages, checked December 16, 2026)"
            columns={["Camera", "Sensors", "360 photo", "Price (USD)", "Matterport", "Zillow 3D Home"]}
            rows={[
              ["Insta360 X5", "2 x 1/1.28-inch", "72MP, optional HDR", "$549.99 launch (Standard Bundle)", "Yes", "Yes"],
              ["Insta360 X6", "Not stated on spec page", "120MP, DNG available", "From $699.99 at launch", "Not listed", "Not listed"],
              ["Ricoh Theta X", "2 x 1/2-inch", "About 60MP (11K)", "$599.95", "Yes", "Yes"],
              ["Ricoh Theta Z1 51GB", "2 x 1-inch", "About 23MP, RAW (DNG)", "$999.95 regular", "Yes", "Yes"],
              ["Ricoh Theta A1", "2 x 1/2-inch", "About 60MP (11K)", "From $799.95 (sold out when checked)", "Yes", "Not listed"],
              ["DJI Osmo 360", "2 x 1/1.1-inch square", "120MP", "$549.99 list (check store)", "Not listed", "Not listed"],
            ]}
            note={
              <>
                Sources: <Ext href={INSTA_X5}>Insta360 X5 store</Ext>, <Ext href={INSTA_X6_SPECS}>Insta360 X6 specs</Ext>,{" "}
                <Ext href={THETA_X}>Theta X</Ext>, <Ext href={THETA_Z1}>Theta Z1</Ext>,{" "}
                <Ext href={THETA_A1_SPECS}>Theta A1 specs</Ext>, <Ext href={DJI_360}>DJI Osmo 360</Ext>,{" "}
                <Ext href={MATTERPORT_360}>Matterport</Ext>, <Ext href={ZILLOW_3D_FAQ}>Zillow 3D Home FAQ</Ext>.
              </>
            }
          />
          <p>
            Megapixels on a 360 camera are spread across the whole sphere, so a 72MP panorama shows far less detail in any
            one direction than a 72MP flat photo. For interiors, sensor size and dynamic range (how well the camera holds a
            bright window and a dark hallway in one frame) matter more than the headline resolution. That is why the 23MP
            Theta Z1 still holds its own against cameras with three to five times the pixels.
          </p>
        </>
      ),
    },
    {
      id: "reviews",
      title: "Which 360 camera should you buy? The six cameras reviewed",
      tocLabel: "The six cameras",
      body: () => (
        <>
          <h3>Insta360 X5: best value for most real estate photographers</h3>
          <p>
            The X5 has two 1/1.28-inch sensors, shoots 72MP (11904 x 5952) 360 photos with an optional HDR mode, and records
            8K video, according to <Ext href={INSTA_X5}>Insta360&apos;s store page</Ext>, where the Standard Bundle launched
            at $549.99. It is on both Matterport&apos;s and Zillow&apos;s lists, which makes it the safest single purchase if
            agents in your market ask for either. It&apos;s also a capable action camera, so it can earn its keep on
            <BlogLink slug="real-estate-video-shot-list">walkthrough video</BlogLink> and creative clips.
          </p>
          <h3>Insta360 X6: newest, but check platform support</h3>
          <p>
            Insta360 launched the X6 on August 12, 2026, priced from $699.99 for the Standard Bundle. Its{" "}
            <Ext href={INSTA_X6_SPECS}>spec page</Ext> lists 120MP (15520 x 7760) 360 photos, DNG among the photo formats and
            8K 360 video up to 50fps. It was not on Matterport&apos;s or Zillow&apos;s supported lists when we checked, so
            buy it for self-hosted tours (Kuula, CloudPano) or wait for those lists to add it. Current pricing is on the{" "}
            <Ext href={INSTA_X6}>X6 product page</Ext>.
          </p>
          <h3>Ricoh Theta X: simplest day-to-day tour camera</h3>
          <p>
            The Theta X shoots about 60MP (11008 x 5504) stills from two 1/2-inch sensors, has a 2.25-inch touchscreen, a
            replaceable battery and a microSD slot, and sells for $599.95 on <Ext href={THETA_X}>Ricoh&apos;s US store</Ext>.
            The swappable battery matters on a day with four or five tours. It is supported by Matterport and Zillow 3D
            Home.
          </p>
          <h3>Ricoh Theta Z1 51GB: best image quality for interiors</h3>
          <p>
            The Z1 uses two 1-inch sensors, the largest here, and saves RAW (DNG) alongside JPEG, with selectable apertures
            of f/2.1, f/3.5 and f/5.6. Its 360 stills are about 23MP (6720 x 3360). Ricoh&apos;s{" "}
            <Ext href={THETA_Z1}>US store</Ext> lists it at $999.95 regular price. If you plan to bracket and edit panoramas
            for <BlogLink slug="luxury-real-estate-photography">luxury listings</BlogLink>, or you shoot many dim interiors, this is the one to pick. Both Matterport and Zillow support
            it.
          </p>
          <h3>Ricoh Theta A1: rugged, built for business use</h3>
          <p>
            Ricoh&apos;s newest model has two 1/2-inch sensors with about 48MP effective each, about 60MP (11008 x 5504)
            stills, IP64 dust and water resistance and a removable battery, per its{" "}
            <Ext href={THETA_A1_SPECS}>spec page</Ext>. Ricoh pitches it at construction, inspection, insurance and real
            estate work. Its US listing showed a starting price of $799.95 and &quot;sold out&quot; when we checked (
            <Ext href={THETA_A1}>Ricoh US</Ext>). Matterport supports it; Zillow&apos;s list did not include it yet.
          </p>
          <h3>DJI Osmo 360 (and Osmo 360 II): strong specs, limited tour support</h3>
          <p>
            The <Ext href={DJI_360}>Osmo 360</Ext> uses two 1/1.1-inch square sensors and shoots 120MP panoramas, with a
            $549.99 list price. DJI announced the <Ext href={DJI_360_II}>Osmo 360 II</Ext> on September 3, 2026, with a
            1-inch square HDR sensor and 120MP HDR 360 photos; the announcement doesn&apos;t give a US price. Neither was on
            Matterport&apos;s or Zillow&apos;s lists, so treat them as cameras for self-hosted tours and creative video, and
            check DJI&apos;s store for current US price and stock.
          </p>
          <PickGrid
            items={[
              { who: "Agents want Matterport or Zillow tours, budget matters", pick: "Insta360 X5", why: "Supported on both lists at the lowest price here." },
              { who: "Luxury listings, dim interiors, HDR editing", pick: "Ricoh Theta Z1", why: "Largest sensors and RAW capture." },
              { who: "High volume, simple workflow", pick: "Ricoh Theta X", why: "Touchscreen and swappable battery, on both lists." },
              { who: "Self-hosted tours on Kuula or CloudPano", pick: "Insta360 X6 or DJI Osmo 360", why: "120MP panoramas; platform lists don't matter." },
            ]}
          />
        </>
      ),
    },
    {
      id: "360-vs-lidar",
      title: "Is a 360 camera good enough, or do you need a LiDAR scanner?",
      tocLabel: "360 camera vs LiDAR",
      body: () => (
        <>
          <p>
            For most listing tours, a 360 camera is enough. The difference shows in measurements. Matterport says 360
            cameras measure to <Ext href={MATTERPORT_360}>around 4 to 8%</Ext>, while its LiDAR Pro3 is cited at about 20 mm
            of error at 10 m, and floor plans built from 360 captures are less accurate. Matterport recommends the Pro3 for
            large spaces and precision work. If you plan to <BlogLink slug="how-to-make-floor-plans-real-estate">sell floor plans with stated areas</BlogLink>, read{" "}
            <BlogLink slug="how-to-measure-square-footage">how to measure the square footage of a house</BlogLink> before
            you print a number on one, and see{" "}
            <BlogLink slug="matterport-pricing">Matterport pricing</BlogLink> for what hosting costs.
          </p>
        </>
      ),
    },
    {
      id: "how-to-shoot",
      title: "How do you shoot a clean 360 tour?",
      tocLabel: "Shooting tips",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Use a thin monopod or light stand",
                body: "A slim stand disappears in the stitch. Keep the lens at the same height for every scan so the tour doesn't bob up and down between rooms.",
              },
              {
                title: "Prep the house as for photos",
                body: "Lights on, blinds even, toilet seats down, clutter out. A 360 camera sees every corner, including the one you'd normally crop out.",
              },
              {
                title: "Turn on HDR and trigger from your phone",
                body: "Bracketed or HDR captures hold windows and dark corners. Step out of sight, around a corner or into another room, before each shot.",
              },
              {
                title: "Scan in a logical path",
                body: "Start at the front door, move through rooms the way a buyer would, and keep scans close enough at doorways for the software to connect them.",
              },
              {
                title: "Check the first room before you continue",
                body: "Look for stitch lines through door frames and countertops. Move the camera away from close objects that cross the seam.",
              },
            ]}
          />
          <p>
            The same house prep you&apos;d send for a photo shoot works for tours; the{" "}
            <BlogLink slug="how-to-prepare-home-for-real-estate-photos">home prep checklist for real estate photos</BlogLink>{" "}
            is a good thing to send the agent ahead of time.
          </p>
        </>
      ),
    },
    {
      id: "selling-tours",
      title: "How do you sell and deliver virtual tours to agents?",
      tocLabel: "Selling and delivering tours",
      body: () => (
        <>
          <p>
            Most photographers sell tours as an add-on to a photo package rather than on their own. Price the extra time on
            site, the processing and the hosting cost (Matterport plans, for example, are a monthly expense you pass on).
            The guide to <BlogLink slug="how-to-upsell-real-estate-agents">upselling real estate agents</BlogLink> covers
            how to present the add-on.
          </p>
          <ProductCallout title="Deliver the tour with the photos, in one link" href="/how-it-works">
            <p>
              ShootPortal doesn&apos;t create tours, but it shows them: paste a Matterport, Kuula or CloudPano link (or other
              embed code) into the project, and the tour plays inside the client portal next to the photos and video, and on
              the listing&apos;s property website.
            </p>
          </ProductCallout>
          <p>
            See how tours sit next to the rest of the listing media on the{" "}
            <SiteLink href="/property-websites">property websites</SiteLink> page and the{" "}
            <SiteLink href="/photo-video-delivery-software">photo and video delivery</SiteLink> page.
          </p>
          <KeyTakeaways
            items={[
              <>Choose the tour platform first; Matterport and Zillow 3D Home only work with the cameras on their lists.</>,
              <>Insta360 X5 is the best value on both lists; the Ricoh Theta Z1 has the best interior image quality.</>,
              <>Newer 120MP cameras (Insta360 X6, DJI Osmo 360) suit self-hosted tours until the platforms add them.</>,
              <>360 camera floor plans are estimates; Matterport puts their accuracy at around 4 to 8%.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Can I use an iPhone instead of a 360 camera for a virtual tour?",
      answerText:
        "For a basic tour, sometimes. Zillow's 3D Home guide says a phone alone can make a standard virtual tour, but an interactive floor plan needs a compatible 360 camera. A dedicated 360 camera is faster and captures each room in one shot.",
      answer: (
        <p>
          For a basic tour, sometimes. Zillow&apos;s <Ext href={ZILLOW_3D_FAQ}>3D Home guide</Ext> says a phone alone can
          make a standard virtual tour, but an interactive floor plan needs a compatible 360 camera. A dedicated 360 camera
          is faster and captures each room in one shot.
        </p>
      ),
    },
    {
      question: "Which 360 cameras work with Matterport?",
      answerText:
        "Matterport's 360 camera page lists the Ricoh Theta A1, X, Z1, V and SC2, and the Insta360 X5, X4, X3, One RS 1-inch, One RS, One X, One R and One X2, plus the DocuSketch DS1. Check the page before buying, because the list changes.",
      answer: (
        <p>
          Matterport&apos;s <Ext href={MATTERPORT_360}>360 camera page</Ext> lists the Ricoh Theta A1, X, Z1, V and SC2,
          and the Insta360 X5, X4, X3, One RS 1-inch, One RS, One X, One R and One X2, plus the DocuSketch DS1. Check the
          page before buying, because the list changes.
        </p>
      ),
    },
    {
      question: "Is the Ricoh Theta Z1 still worth buying?",
      answerText:
        "For interiors, yes. Its two 1-inch sensors are the largest in this comparison, it shoots RAW (DNG), and both Matterport and Zillow 3D Home support it. Its 23MP panoramas are lower resolution than newer cameras, so it's best when dynamic range matters more than pixel count.",
      answer: (
        <p>
          For interiors, yes. Its two 1-inch sensors are the largest in this comparison, it shoots RAW (DNG), and both
          Matterport and Zillow 3D Home support it (<Ext href={THETA_Z1}>Ricoh</Ext>). Its 23MP panoramas are lower
          resolution than newer cameras, so it&apos;s best when dynamic range matters more than pixel count.
        </p>
      ),
    },
    {
      question: "Can I import Insta360 or Ricoh photos into Zillow 3D Home later?",
      answerText:
        "No. Zillow says only images captured and processed in the 3D Home app can be used, so pair the camera with the app on site.",
      answer: (
        <p>
          No. Zillow says only images captured and processed in the 3D Home app can be used, so pair the camera with the
          app on site (<Ext href={ZILLOW_3D_FAQ}>Zillow 3D Home FAQ</Ext>).
        </p>
      ),
    },
    {
      question: "How many megapixels do I need for a real estate 360 tour?",
      answerText:
        "There's no official minimum. Because the pixels cover the whole sphere, sensor size and HDR matter more for interiors than resolution. A camera on your tour platform's supported list, with HDR on, matters more than the megapixel figure.",
      answer: (
        <p>
          There&apos;s no official minimum. Because the pixels cover the whole sphere, sensor size and HDR matter more for
          interiors than resolution. A camera on your tour platform&apos;s supported list, with HDR on, matters more than
          the megapixel figure.
        </p>
      ),
    },
  ],
  related: ["how-to-make-virtual-tour", "matterport-vs-zillow-3d-home-vs-iguide", "matterport-alternatives"],
  cta: {
    title: "Sell the tour as an add-on and deliver it with the photos.",
    body: "Agents see the tour add-on in the instant estimate, and the finished tour plays in the client portal and on the property website next to the photos and video, with downloads that unlock when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

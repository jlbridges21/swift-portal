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

const NAR_LUXURY = "https://www.nar.realtor/luxury-properties";
const ILHM_DEFINITION = "https://www.luxuryhomemarketing.com/blog/what-luxury-real-estate-really-means";
const ECFR_107_29 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.29";
const CA_10140_8 =
  "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=10140.8";
const NAR_CODE = "https://www.nar.realtor/about-nar/governing-documents/code-of-ethics/2026-code-of-ethics-standards-of-practice";

export const article: BlogArticle = {
  slug: "luxury-real-estate-photography",
  title: "Luxury real estate photography: what changes at $2M and up",
  seoTitle: "Luxury real estate photography: what changes at $2M and up",
  description:
    "NAR puts the national luxury home threshold at $1.3 million. See what a $2M+ shoot needs: walkthroughs, twilight, detail sets, aerials, video and pricing.",
  excerpt:
    "A luxury listing is not a bigger version of a normal shoot. The agent is selling a lifestyle to a small pool of buyers, often out of town, and the marketing has to carry more of the showing. This guide covers what changes at the top of the market: planning, time on site, light, detail and lifestyle sets, aerials and twilight, video, privacy, editing limits and price.",
  category: "real-estate-photography",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-21",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "luxury real estate photography",
  secondaryKeywords: [
    "luxury home photography",
    "high end real estate photography",
    "luxury real estate photographer",
    "luxury listing photography",
    "luxury real estate video",
    "how to photograph luxury homes",
    "luxury real estate photography pricing",
  ],
  readingMinutes: 9,
  cover: {
    variant: "ranking",
    tint: "amber",
    label: "Guide",
    alt: "Illustration of a rising chart representing a high-end listing on an amber background",
  },
  quickAnswer: {
    heading: "What changes when you shoot a $2M+ listing?",
    points: [
      <>
        <strong>More planning:</strong> a walkthrough with the agent, a written shot list and a schedule built around the
        light on each side of the house.
      </>,
      <>
        <strong>More time and more frames:</strong> hero exteriors, every main room from more than one angle, plus detail
        and lifestyle sets.
      </>,
      <>
        <strong>Twilight, aerials and video are expected,</strong> not upsells, because many buyers see the home online
        before they fly in.
      </>,
      <>
        <strong>Restrained, honest editing:</strong> flash or blended light, real skies where possible, and disclosure for
        anything that changes the property.
      </>,
      <>
        <strong>Price by day and scope,</strong> with a property website and marketing kit as part of the package.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Luxury real estate photography</strong> is about selling a way of living to a small pool of buyers, so a
        $2M+ shoot needs more planning, more time on site, twilight and aerials, detail and lifestyle images, and video. It
        is a different job from a standard listing, not the same job with more photos.
      </p>
      <p>
        &quot;Luxury&quot; is relative. The Institute for Luxury Home Marketing defines it as the top 10% of a local
        market (<Ext href={ILHM_DEFINITION}>ILHM</Ext>), and NAR says the national luxury threshold is currently $1.3
        million (<Ext href={NAR_LUXURY}>NAR luxury properties</Ext>). At $2 million and up you are well inside that tier
        almost everywhere, and the agent&apos;s expectations, the seller&apos;s scrutiny and the marketing budget all rise
        with it.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-changes",
      title: "How is a luxury shoot different from a standard listing shoot?",
      tocLabel: "What changes",
      body: () => (
        <>
          <ComparisonTable
            caption="Standard listing shoot vs luxury listing shoot"
            columns={["", "Standard listing", "Luxury listing ($2M+)"]}
            rows={[
              ["Planning", "Booking form and a shot list", "Walkthrough or call with the agent; written shot list and timing"],
              ["Time on site", "1 to 2 hours", "Half day to full day, sometimes over two visits"],
              ["Lighting", "HDR brackets", "Flash and ambient blends, careful color, window views held"],
              ["Coverage", "Each room once", "Hero angles, room pairs, detail and lifestyle sets"],
              ["Exterior", "Front and back", "Several hero exteriors timed to the sun, twilight, aerials"],
              ["Video", "Optional", "Expected: cinematic walkthrough, aerial footage, vertical cuts"],
              ["Marketing", "MLS photos", "Property website, brochure or flyer, social kit"],
              ["Seller", "Often absent", "Often present, with opinions about the home"],
            ]}
          />
          <p>
            The buyer pool explains most of this. A $2M+ home has fewer buyers, many of them relocating or buying a second
            home, and some will decide whether to fly in based on the photos and video. The media does more of the
            showing, so it has to answer more questions.
          </p>
        </>
      ),
    },
    {
      id: "planning",
      title: "How do you plan a luxury real estate shoot?",
      tocLabel: "Planning",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Walk the home or get a video walkthrough",
                body: "Ask the agent which five features sell this house: the view, the kitchen, the pool, the wine room, the land. Those become hero shots.",
              },
              {
                title: "Map the sun",
                body: "Note which side each hero exterior faces and when it's lit. A west-facing pool deck may need a second visit at twilight.",
              },
              {
                title: "Write the shot list and schedule",
                body: "Order rooms by light, not by floor plan. Share it with the agent so the seller knows when each area must be ready.",
              },
              {
                title: "Send a prep list",
                body: <>Every bulb working and matching, fireplaces ready, pool cleaned and running, cars and personal items out, staging finished before you arrive (our <BlogLink slug="how-to-prepare-home-for-real-estate-photos">pre-shoot checklist</BlogLink> has the full list).</>,
              },
              {
                title: "Confirm privacy and access",
                body: "Gate codes, alarm, staff on site, and what must not be shown (art, safes, security cameras, family photos).",
              },
              {
                title: "Book the add-on visits",
                body: "Twilight, aerials and video often need their own time or day. Put them on the calendar up front.",
              },
            ]}
          />
          <p>
            The <SiteLink href="/resources/real-estate-photography-shot-list">real estate photography shot list</SiteLink>{" "}
            is a good starting template; add detail and lifestyle rows for the features the agent named.
          </p>
        </>
      ),
    },
    {
      id: "lighting-details",
      title: "What lighting and shots make luxury homes look their best?",
      tocLabel: "Lighting and shots",
      body: () => (
        <>
          <p>
            Most high-end interiors are shot with a flash and ambient blend: an ambient frame for mood, a flash frame for
            clean color and detail, and a window frame to hold the view. If you&apos;re still bracketing only, read{" "}
            <BlogLink slug="flambient-photography">flambient photography</BlogLink> before your first luxury job. Color
            accuracy matters more here: stone, wood and custom finishes are what the seller paid for.
          </p>
          <p>Beyond the room-by-room coverage, a luxury set usually includes:</p>
          <ul>
            <li>
              <strong>Hero exteriors</strong> from two or three angles, plus a long-lens view of the facade.
            </li>
            <li>
              <strong>Room pairs:</strong> a wide establishing shot and a tighter composition of the same room that
              shows how the space feels to stand in.
            </li>
            <li>
              <strong>Detail set:</strong> hardware, stone, a range hood, built-ins, a wine wall, tile work. These run in
              the gallery between wide shots and carry the <BlogLink slug="property-website-for-every-listing">property website</BlogLink> and social posts.
            </li>
            <li>
              <strong>Lifestyle frames:</strong> a set table on the terrace, a fire lit, towels by the pool. Keep them
              honest to what conveys and what the space is used for.
            </li>
            <li>
              <strong>The view, held properly,</strong> from the rooms where a buyer would actually see it.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "twilight-aerial-video",
      title: "Do luxury listings need twilight, drone and video?",
      tocLabel: "Twilight, drone, video",
      body: () => (
        <>
          <p>
            At this price point, usually yes. A real twilight exterior with every light on is one of the strongest hero
            images a home can have; the timing and workflow are in our{" "}
            <BlogLink slug="twilight-real-estate-photography">twilight real estate photography</BlogLink> guide, and the{" "}
            <SiteLink href="/tools/twilight-photo-time-calculator">twilight photo time calculator</SiteLink> gives you
            the window for the address.
          </p>
          <p>
            <BlogLink slug="real-estate-drone-photography-tips">Aerials</BlogLink> show what ground photos can&apos;t: acreage, water frontage, privacy from neighbors and distance to the
            beach or golf course. Twilight aerials combine both, but they come with a rule: under 14 CFR 107.29, flying
            during civil twilight requires anti-collision lighting visible for at least 3 statute miles (
            <Ext href={ECFR_107_29}>14 CFR 107.29</Ext>). Rules change; check the current text before you fly.
          </p>
          <p>
            Video is expected rather than optional. A slow walkthrough with aerial openers, plus vertical cuts for the
            agent&apos;s social accounts, covers most needs; see{" "}
            <BlogLink slug="cinematic-drone-shots">cinematic drone shots</BlogLink> for the aerial moves that work on
            estates.
          </p>
        </>
      ),
    },
    {
      id: "editing-privacy",
      title: "How far should you edit luxury listing photos?",
      tocLabel: "Editing and privacy",
      body: () => (
        <>
          <p>
            Edit for accuracy, not fantasy. A buyer who flies across the country for a showing will notice a lawn that was
            painted green or a power line that disappeared. Agents who are REALTORS® must present a true picture in their
            advertising under Article 12 of the NAR Code of Ethics (
            <Ext href={NAR_CODE}>NAR Code of Ethics</Ext>), and in California, images edited to add, remove or change
            elements of the property need a disclosure and access to the original (
            <Ext href={CA_10140_8}>Cal. Bus. &amp; Prof. Code 10140.8</Ext>). Many MLSs have similar rules; see{" "}
            <BlogLink slug="mls-photo-rules">MLS photo rules</BlogLink>.
          </p>
          <Callout tone="tip" title="Privacy is part of the job">
            <p>
              High-end sellers worry about security. Leave out alarm panels, safes, camera positions, art collections and
              anything with a name on it, and confirm before you post any of the home on your own portfolio. Some listings
              are marketed quietly before they hit the MLS, so ask the agent what can be shared and when.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "pricing-delivery",
      title: "How should you price and deliver a luxury shoot?",
      tocLabel: "Pricing and delivery",
      body: () => (
        <>
          <p>
            Price by time and scope, not by photo count. A half-day or full-day rate for the main shoot, separate lines for
            twilight, aerials and video, and a planning fee or minimum that covers the walkthrough. Our{" "}
            <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink> shows
            how to build those numbers from your costs.
          </p>
          <p>
            Delivery is where you can add the most value. A luxury listing needs more than an MLS upload: a dedicated
            property website, a printed flyer and social graphics. Selling those as add-ons is covered in{" "}
            <BlogLink slug="how-to-sell-property-websites-to-agents">how to sell property websites to agents</BlogLink>.
          </p>
          <ProductCallout title="Turn the gallery into a luxury property website and social kit">
            <p>
              In ShootPortal, each project can publish a{" "}
              <SiteLink href="/property-websites">property website</SiteLink> in one of six designs, including Luxury,
              with sections for the gallery, video, floor plan images, a tour link and open house. A switch makes it
              unbranded. The Social Media Kit renders posts, Stories, a carousel and a print-ready flyer from the same
              photos. You set your add-on price, and the agent pays for it online or on the invoice. The site has no lead
              form; buyers contact the agent by phone, email or website links.
            </p>
          </ProductCallout>
          <KeyTakeaways
            items={[
              <>NAR puts the national luxury threshold at $1.3 million; $2M+ is firmly in the luxury tier.</>,
              <>Plan with the agent, map the sun and schedule rooms by light.</>,
              <>Add detail, lifestyle, twilight, aerial and video coverage as standard.</>,
              <>Edit for accuracy, disclose altered images, and protect the seller&apos;s privacy.</>,
              <>Price by day and scope, and deliver a property website and marketing kit.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What price counts as luxury real estate?",
      answerText:
        "It depends on the market. The Institute for Luxury Home Marketing uses the top 10% of a local market, and NAR says the national luxury threshold is currently $1.3 million. In expensive metros the line is much higher; in small markets it can be under $1 million.",
      answer: (
        <p>
          It depends on the market. The Institute for Luxury Home Marketing uses the top 10% of a local market, and NAR
          says the national luxury threshold is currently $1.3 million. In expensive metros the line is much higher; in
          small markets it can be under $1 million.
        </p>
      ),
    },
    {
      question: "How long does a luxury real estate shoot take?",
      answerText:
        "Plan on a half day to a full day for the main photos, plus separate time for twilight, aerials and video. Large estates can take two visits so that each side of the house is shot in good light.",
      answer: (
        <p>
          Plan on a half day to a full day for the main photos, plus separate time for twilight, aerials and video. Large
          estates can take two visits so that each side of the house is shot in good light.
        </p>
      ),
    },
    {
      question: "What gear do I need for luxury real estate photography?",
      answerText:
        "A full-frame camera, a sharp wide zoom and a longer lens for details and compressed exterior views, a sturdy tripod, off-camera flash for flambient blends, and a drone with anti-collision lighting if you'll fly at twilight. A tilt-shift lens helps with architecture but isn't required.",
      answer: (
        <p>
          A full-frame camera (see the <BlogLink slug="real-estate-photography-equipment-list">real estate photography equipment list</BlogLink>), a sharp wide zoom and a longer lens for details and compressed exterior views, a sturdy
          tripod, off-camera flash for flambient blends, and a drone with anti-collision lighting if you&apos;ll fly at
          twilight. A tilt-shift lens helps with architecture but isn&apos;t required.
        </p>
      ),
    },
    {
      question: "Can I use sky replacement or virtual twilight on a luxury listing?",
      answerText:
        "You can, but disclose it where your MLS or state requires, and prefer the real thing at this price point. A real twilight shoot looks better and avoids the risk of a buyer feeling misled. California requires a disclosure and access to the original for images that change how the property is represented.",
      answer: (
        <p>
          You can (here is how <BlogLink slug="sky-replacement-real-estate">sky replacement</BlogLink> works), but disclose it where your MLS or state requires, and prefer the real thing at this price point. A real
          twilight shoot looks better and avoids the risk of a buyer feeling misled. California requires a disclosure and
          access to the original for images that change how the property is represented.
        </p>
      ),
    },
    {
      question: "How do I get luxury real estate photography clients?",
      answerText:
        "Build a portfolio that shows the coverage luxury agents need: twilight, details, aerials and video. Then pitch the luxury divisions of local brokerages and the agents with the most high-end listings, starting with one property you shoot as a showcase.",
      answer: (
        <p>
          Build a portfolio that shows the coverage luxury agents need: twilight, details, aerials and video. Then <BlogLink slug="how-to-pitch-real-estate-brokerages">pitch
          the luxury divisions of local brokerages</BlogLink> and the agents with the most high-end listings, starting with one
          property you shoot as a showcase.
        </p>
      ),
    },
  ],
  related: ["twilight-real-estate-photography", "how-to-sell-property-websites-to-agents", "flambient-photography"],
  cta: {
    title: "Deliver luxury listings with a property website, not just a gallery.",
    body: "Publish a Luxury-design property website and social kit from the same photos, sell them as add-ons the agent pays for online, and run the whole job from quote to paid delivery.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

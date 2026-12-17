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

const AIA_GUIDE = "https://www.aia.org/sites/default/files/2025-12/AIA_BestPractices_Projectphotographyareferenceguide.pdf";
const COPYRIGHT_WMFH = "https://www.copyright.gov/circs/circ30.pdf";
const THUMBTACK_ARCH = "https://www.thumbtack.com/p/architectural-photography-prices";
const THUMBTACK_PHOTO = "https://thumbtack.com/p/commercial-photography-prices";

export const article: BlogArticle = {
  slug: "interior-design-photography",
  title: "Interior design photography: how to shoot for designers and builders",
  seoTitle: "Interior design photography: shoot, price and license it",
  description:
    "AIA's photography guide says the photographer keeps copyright and licenses use. Here is how to shoot, price and license interior design photography.",
  excerpt:
    "Interior design photography is slower, more styled and more license-driven than listing work. This guide covers how designers and builders brief a shoot, how to compose and light finished rooms, how to price day rates and shared licenses, and how to deliver so every party uses the images the way they paid for.",
  category: "real-estate-photography",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-27",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "interior design photography",
  secondaryKeywords: [
    "interior photography for designers",
    "how to photograph interior design projects",
    "interior designer photographer",
    "interior photography pricing",
    "photography licensing for interior designers",
    "cost sharing architectural photography",
    "builder photography",
    "interior photography shot list",
  ],
  readingMinutes: 10,
  cover: {
    variant: "layers",
    tint: "rose",
    label: "Guide",
    alt: "Illustration of stacked layers on a rose background, representing styled interior shots",
  },
  quickAnswer: {
    heading: "What is interior design photography, and how is it different from listing photos?",
    points: [
      <>
        <strong>It photographs the design, not the property.</strong> Fewer frames, more styling, vignettes and detail
        shots, and far fewer frames per hour than a listing.
      </>,
      <>
        <strong>The photographer keeps copyright and licenses use.</strong> The{" "}
        <Ext href={AIA_GUIDE}>AIA&apos;s project photography guide</Ext> says so plainly, and recommends agreeing on
        who will use the images before the shoot.
      </>,
      <>
        <strong>Price the shoot and the license.</strong> Most shooters quote a half-day or day rate plus a license per
        party (designer, builder, furniture maker).
      </>,
      <>
        <strong>Shoot between completion and move-in,</strong> with a shot list built from the designer&apos;s plan
        and time for styling every frame.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Interior design photography</strong> is commissioned work that shows a designer&apos;s or
        builder&apos;s finished rooms in their best light, for portfolios, awards, magazines and social media. Unlike
        listing photos, the photographer usually keeps the copyright and licenses specific uses to each party who pays.
      </p>
      <p>
        If you shoot real estate now, designers and builders are a natural next client: you already own the wide lens,
        the tripod and the lighting skills. What changes is the pace, the styling, and the paperwork. This guide covers
        how to win and brief the job, how to shoot it, how to price it, and how to license it so the designer, builder
        and furniture brand each use the images the way they paid for.
      </p>
    </>
  ),
  sections: [
    {
      id: "how-it-differs",
      title: "How is interior design photography different from real estate photography?",
      tocLabel: "How it differs from listing work",
      body: () => (
        <>
          <p>
            A listing shoot answers &quot;what does this house look like?&quot; for buyers, fast and in bulk. A design
            shoot answers &quot;what did this designer do?&quot; for future clients and editors. That changes nearly
            every decision on set.
          </p>
          <ComparisonTable
            caption="Listing photography vs interior design photography"
            columns={["", "Listing (real estate) shoot", "Interior design shoot"]}
            rows={[
              ["Client", "Listing agent", "Designer, architect, builder or brand"],
              ["Goal", "Show every room so buyers book a showing", "Show design decisions, materials and mood"],
              ["Frames delivered", "Every room, many angles", "Fewer, selected frames per project"],
              ["Time per frame", "Minutes", "Much longer, with styling and lighting"],
              ["Lens use", "Wide to show the whole room", "Wide, normal and detail; less extreme wide"],
              ["Styling", "Declutter only", "Props, flowers, linens, adjusted furniture"],
              ["Pricing", "Package price per listing", "Half-day or day rate plus licenses"],
              ["Rights", "Agent licensed for the listing", "Licensed per party, use and term"],
            ]}
          />
          <p>
            The rooms are finished and usually unoccupied, so you can move furniture and work slowly. If you need a
            refresher on the core techniques you will still use, see our guides to{" "}
            <BlogLink slug="flambient-photography">flambient lighting for interiors</BlogLink> and{" "}
            <BlogLink slug="architectural-photography-tips">architectural photography tips</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "brief",
      title: "How do you plan a shoot with a designer or builder?",
      tocLabel: "Planning and the brief",
      body: () => (
        <>
          <p>
            The AIA&apos;s reference guide for architects hiring a photographer is a useful checklist from the
            client&apos;s side. It tells firms to mark intended camera angles on the floor plan, walk the project with a
            phone first, list what should not be shot (for confidentiality or security), and clarify who will use the
            images. It also notes the usual window for interiors is between substantial completion and occupancy (
            <Ext href={AIA_GUIDE}>AIA Best Practices, Project photography</Ext>). Ask your client for the same things.
          </p>
          <Steps
            items={[
              {
                title: "Get the plan and the story",
                body: "Ask for the floor plan, the design intent in a few sentences, and the three things they are proudest of (a custom range hood, a stair, a tile pattern). Those become hero shots.",
              },
              {
                title: "Agree the shot list",
                body: "Mark angles on the plan: one establishing view per key room, two or three detail vignettes, and any exterior or twilight frame. Note anything that must not appear.",
              },
              {
                title: "Confirm access and permissions",
                body: "The homeowner or building owner must agree to the shoot and to publication. If people will appear, collect model releases in advance.",
              },
              {
                title: "Name every party who will use the images",
                body: "Designer, builder, architect, cabinet maker, furniture brand. Each one is a license, and cost sharing is easiest to arrange before the shoot.",
              },
              {
                title: "Plan the day around light",
                body: "Schedule rooms by when daylight flatters them, and put any exterior dusk frame at the end. Use a twilight time calculator for the date and location.",
              },
              {
                title: "Book a stylist, or set a styling budget",
                body: "Decide who brings props and flowers and who resets the rooms afterward.",
              },
            ]}
          />
          <p>
            For the <BlogLink slug="twilight-real-estate-photography">dusk frame</BlogLink>, our free{" "}
            <SiteLink href="/tools/twilight-photo-time-calculator">twilight photo time calculator</SiteLink> gives you
            the window for any address and date.
          </p>
        </>
      ),
    },
    {
      id: "how-to-shoot",
      title: "How do you shoot interiors for a design portfolio?",
      tocLabel: "Shooting technique",
      body: () => (
        <>
          <p>
            Most of the craft carries over from listing work. The difference is restraint: fewer, better frames that
            each make one point about the design.
          </p>
          <ul>
            <li>
              <strong>Camera height and verticals.</strong> Shoot from roughly countertop or chest height with the camera
              level, so vertical lines stay vertical. Correct any remaining tilt in post.
            </li>
            <li>
              <strong>Use longer focal lengths than you would for a listing.</strong> Ultra-wide frames stretch
              furniture and make rooms feel empty. Many design frames sit between a moderate wide and a normal lens, with
              a short telephoto for details.
            </li>
            <li>
              <strong>Compose around one idea.</strong> The view through to the garden, the island as sculpture, the
              way a material repeats. If a frame doesn&apos;t make a point, cut it.
            </li>
            <li>
              <strong>Light to keep the designer&apos;s lighting.</strong> Ambient exposures keep the mood of the
              fixtures; add flash for clean color and window detail, then blend. Keep color accurate: designers notice
              when the paint swatch in the photo doesn&apos;t match the wall.
            </li>
            <li>
              <strong>Style every frame.</strong> Straighten lines of chairs, steam-press linens, hide cables, remove
              personal items, and add one organic element (branches, fruit, a book) rather than many props.
            </li>
            <li>
              <strong>Shoot vignettes and details.</strong> Hardware, joinery, tile edges and a corner of a styled
              shelf. Editors and social feeds use these as much as the wide shots.
            </li>
            <li>
              <strong>Shoot verticals as well.</strong> Magazines and Instagram both use portrait frames. Get a vertical
              of every hero view.
            </li>
          </ul>
          <Callout tone="tip" title="Builders want a slightly different set">
            <p>
              A builder or remodeler often wants construction quality: trim details, cabinet installation, stair
              framing and exterior elevations, plus the same hero rooms. Ask early so the shot list covers both
              audiences in one day. For model homes and spec houses, see our guide to{" "}
              <BlogLink slug="new-construction-photography">new construction photography for builders</BlogLink>.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "pricing",
      title: "How much should you charge for interior design photography?",
      tocLabel: "Pricing",
      body: () => (
        <>
          <p>
            Public data on design-specific rates is thin. The closest published consumer figures come from Thumbtack:
            its architectural photography guide puts typical projects at about $185 to $343, with a low end of $122 and
            a high end of $553, and says pros usually charge a flat project rate (
            <Ext href={THUMBTACK_ARCH}>Thumbtack architectural photography prices</Ext>, updated Oct. 28, 2026). Its
            photographer price table lists commercial shoots at an average of $440, with a typical range of $299 to
            $645 (<Ext href={THUMBTACK_PHOTO}>Thumbtack photographer prices</Ext>). Treat these as a floor: they
            reflect small consumer jobs, not a full day of styled portfolio work with licenses.
          </p>
          <p>
            The AIA guide describes the two common structures: a single hourly, half-day or day rate that includes the
            shoot, post-production and licensing, or a fee for the shoot with licenses priced separately, especially
            when several licenses are requested (<Ext href={AIA_GUIDE}>AIA guide</Ext>). The second structure scales
            better once more than one party wants the images.
          </p>
          <ComparisonTable
            caption="A simple interior design photography price structure (example, not market data)"
            columns={["Line item", "What it covers", "How to set it"]}
            rows={[
              ["Creative fee (half day or day)", "Your time on site, planning and travel", "Your target day rate from your own costs"],
              ["Post-production per final image", "Blending, retouching, color matching", "Your editing time per frame times your hourly rate"],
              ["License per party", "Who may use the images, for what, for how long", "A share of the creative fee per added party"],
              ["Styling and props", "Stylist time, flowers, rentals", "Pass through at cost plus a handling fee"],
              ["Travel", "Drive time beyond your free zone", "Distance tiers or per mile"],
            ]}
          />
          <p>
            Build your day rate from your costs, not from a competitor&apos;s website. Our{" "}
            <BlogLink slug="photography-packages">guide to building photography packages</BlogLink> walks through the
            math, and the{" "}
            <SiteLink href="/tools/photography-quote-builder">free photography quote builder</SiteLink> turns line
            items like these into a clean quote.
          </p>
        </>
      ),
    },
    {
      id: "licensing",
      title: "Who owns interior design photos, and how does licensing work?",
      tocLabel: "Copyright and licensing",
      body: () => (
        <>
          <p>
            Under U.S. law, the person who takes a photo owns the copyright unless the work is &quot;made for
            hire.&quot; The U.S. Copyright Office explains that a commissioned work is made for hire only if it falls in
            one of nine listed categories (such as a contribution to a collective work) and both parties sign a written
            agreement saying so (<Ext href={COPYRIGHT_WMFH}>Copyright Office Circular 30, Works Made for Hire</Ext>). An
            independent photographer shooting a designer&apos;s project normally keeps the copyright, and the AIA guide
            tells architects the same thing: the photographer grants a license that limits who may use the photos, for
            what, and for how long (<Ext href={AIA_GUIDE}>AIA guide</Ext>).
          </p>
          <p>
            That matters on design jobs because several businesses touched the same room. The AIA guide describes
            &quot;multiple licenses and cost sharing&quot;: the architect, interior designer, furniture manufacturer and
            others each license the images, which lowers the cost per license. A workable version:
          </p>
          <KeyTakeaways
            title="A license checklist for each party"
            items={[
              "Licensee: the named business, not 'the project team'.",
              "Uses: website, social media, award entries, print advertising, editorial submissions (list each).",
              "Term: perpetual for portfolio use is common; time-limited for paid advertising.",
              "Exclusivity: usually none, so you can license the same frames to other parties.",
              "Credit line: how the photographer is credited in each use.",
              "Third parties: a magazine or brand that wants the images needs its own license from you.",
            ]}
          />
          <p>
            Put the terms in writing and get them signed before delivery. Our{" "}
            <BlogLink slug="photography-contract-template">photography contract template</BlogLink> covers the general
            clauses, the glossary entry on a{" "}
            <SiteLink href="/glossary#usage-license">usage license</SiteLink> defines the terms, and our guide to{" "}
            <BlogLink slug="real-estate-photo-copyright">real estate photo copyright</BlogLink> covers what happens when
            images get used without permission. This is general information, not legal advice; for a contract you will
            reuse, have a lawyer review it.
          </p>
        </>
      ),
    },
    {
      id: "delivery",
      title: "How should you deliver interior photos to designers and their partners?",
      tocLabel: "Delivery",
      body: (ctx) => (
        <>
          <p>
            Deliver each party only what its license covers. The designer might get every frame in print and web
            sizes; the cabinet maker gets the six kitchen frames, web size only. Keep a log of who received what and
            under which license, so you can answer quickly when a magazine asks.
          </p>
          <ul>
            <li>Send full-resolution files for print and a web-size set for websites and social posts.</li>
            <li>Name files with the project and room so editors can find them.</li>
            <li>Include the credit line and license summary in the delivery message.</li>
            <li>Hold downloads until the invoice is paid, especially for new clients.</li>
          </ul>
          <ProductCallout title="Deliver each party its own set, and unlock downloads when the invoice is paid">
            <p>
              ShootPortal gives each client a branded portal with their galleries, invoices and messages. You can share
              a single folder with a third party by link or email, set view or download access, and pick an expiry
              (24 hours to 60 days, or none). Upload your license agreement as a PDF and the client signs it from a
              login-free link; the signature certificate is saved to the project&apos;s Files. There are no built-in
              contract templates, so bring your own agreement. {ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days.` : null}
            </p>
          </ProductCallout>
          <p>
            See how the <SiteLink href="/photography-client-portal">client portal for photographers</SiteLink> works,
            or read our guide to{" "}
            <BlogLink slug="get-paid-before-delivering-real-estate-photos">getting paid before you deliver</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "finding-clients",
      title: "How do you find interior designers and builders to shoot for?",
      tocLabel: "Finding clients",
      body: () => (
        <>
          <p>
            Designers hire from portfolios, so you need a few strong design frames before you pitch. Offer a styled
            shoot to one designer whose work you admire, on the condition that you can use the images in your own
            portfolio. Then:
          </p>
          <ul>
            <li>Show a separate <BlogLink slug="real-estate-photography-portfolio">design portfolio</BlogLink>, not your listing gallery.</li>
            <li>Ask the listing agents you already work with which builders and stagers they know.</li>
            <li>Offer the cost-sharing model: pitch the designer, and offer to license the same shoot to the builder and suppliers.</li>
            <li>Tag and credit every party when you post, so their followers see your work.</li>
          </ul>
          <p>
            The same outreach methods we cover in{" "}
            <BlogLink slug="how-to-get-real-estate-photography-clients">how to get real estate photography clients</BlogLink>{" "}
            work here, with a slower, relationship-driven pace.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How much do interior design photographers charge?",
      answerText:
        "There is little public data specific to design work. Thumbtack's architectural photography guide (updated Oct. 28, 2026) puts typical projects at about $185 to $343, and its commercial photography average is $440. Styled portfolio shoots with licenses usually cost more, priced as a half-day or day rate plus a license per party.",
      answer: (
        <p>
          There is little public data specific to design work. Thumbtack&apos;s architectural photography guide (updated
          Oct. 28, 2026) puts typical projects at about $185 to $343, and its commercial photography average is $440.
          Styled portfolio shoots with licenses usually cost more, priced as a half-day or day rate plus a license per
          party.
        </p>
      ),
    },
    {
      question: "Does the interior designer own the photos they paid for?",
      answerText:
        "Usually not. Unless the photographer is an employee or both sides sign a qualifying work-made-for-hire agreement, the photographer keeps the copyright and grants the designer a license for agreed uses. The AIA's project photography guide gives architects the same advice.",
      answer: (
        <p>
          Usually not. Unless the photographer is an employee or both sides sign a qualifying work-made-for-hire
          agreement, the photographer keeps the copyright and grants the designer a license for agreed uses. The
          AIA&apos;s project photography guide gives architects the same advice.
        </p>
      ),
    },
    {
      question: "What is cost sharing in interior and architectural photography?",
      answerText:
        "Several businesses that worked on the same project (designer, architect, builder, furniture maker) each buy a license to the same shoot, which lowers the cost for each. Each party gets its own written license, and it is easiest to arrange before the shoot.",
      answer: (
        <p>
          Several businesses that worked on the same project (designer, architect, builder, furniture maker) each buy a
          license to the same shoot, which lowers the cost for each. Each party gets its own written license, and it is
          easiest to arrange before the shoot.
        </p>
      ),
    },
    {
      question: "What lens is best for interior design photography?",
      answerText:
        "A wide-angle zoom covers establishing views, but design work leans on moderate wide and normal focal lengths to avoid stretching furniture, plus a short telephoto for detail vignettes. Tilt-shift lenses help keep verticals straight but are optional.",
      answer: (
        <p>
          A wide-angle zoom covers establishing views, but design work leans on moderate wide and normal <BlogLink slug="best-lens-for-real-estate-photography">focal lengths</BlogLink>
          to avoid stretching furniture, plus a short telephoto for detail vignettes. Tilt-shift lenses help keep
          verticals straight but are optional.
        </p>
      ),
    },
    {
      question: "When is the best time to photograph a design project?",
      answerText:
        "After the work is complete and before the owner moves in, which the AIA guide calls the usual window for interiors. Schedule each room for the time of day its daylight looks best, and save any dusk exterior for the end of the day.",
      answer: (
        <p>
          After the work is complete and before the owner moves in, which the AIA guide calls the usual window for
          interiors. Schedule each room for the time of day its daylight looks best, and save any dusk exterior for the
          end of the day.
        </p>
      ),
    },
  ],
  related: ["architectural-photography-tips", "real-estate-photo-copyright", "luxury-real-estate-photography"],
  cta: {
    title: "Deliver design shoots in a branded portal, with downloads unlocked when the invoice is paid.",
    body: "Send each party its own gallery and collect signatures on your license PDF from a login-free link. ShootPortal takes 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

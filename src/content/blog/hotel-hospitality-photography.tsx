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

const GOOGLE_HOTEL_PHOTOS = "https://support.google.com/hotelprices/answer/13483115?hl=en";
const VRBO_PHOTOS = "https://help.vrbo.com/articles/Vrbo-photo-guidelines";
const THUMBTACK_PHOTO = "https://thumbtack.com/p/commercial-photography-prices";
const AIA_GUIDE = "https://www.aia.org/sites/default/files/2025-12/AIA_BestPractices_Projectphotographyareferenceguide.pdf";

export const article: BlogArticle = {
  slug: "hotel-hospitality-photography",
  title: "Hotel photography: hospitality pricing, shot lists and OTA photo specs",
  seoTitle: "Hotel photography: pricing, shot lists and OTA photo specs",
  description:
    "Google recommends 2048 x 1366 px landscape hotel photos with no HDR effects. Get a room-by-room hotel shot list, booking-site specs and a pricing structure.",
  excerpt:
    "Hotel and hospitality shoots pay better than listings but run on hotel schedules, brand standards and booking-site specs. This guide gives a shot list by area, the published photo specs from Google and Vrbo, how to plan around guests, and how to price and license the work.",
  category: "real-estate-photography",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-03",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "hotel photography",
  secondaryKeywords: [
    "hospitality photography",
    "hotel photography pricing",
    "hotel photography shot list",
    "hotel photographer",
    "resort photography",
    "boutique hotel photography",
    "hotel room photography tips",
    "OTA photo requirements",
  ],
  readingMinutes: 7,
  cover: {
    variant: "pricetag",
    tint: "teal",
    label: "Guide",
    alt: "Illustration of a price tag on a teal background, representing hotel photography pricing",
  },
  quickAnswer: {
    heading: "How do you shoot and price hotel photography?",
    points: [
      <>
        <strong>Shoot every room type, the public spaces and the amenities,</strong> in landscape, with accurate color
        and straight lines. Google recommends 2048 x 1366 px and no HDR effects.
      </>,
      <>
        <strong>Plan around guests:</strong> blocked rooms, housekeeping turns, and public spaces at quiet hours.
      </>,
      <>
        <strong>Price a day or half-day creative fee plus licensing,</strong> not a per-listing package. Thumbtack&apos;s
        consumer data put commercial shoots at a $440 average, a floor for a full hotel day.
      </>,
      <>
        <strong>License by user and use:</strong> owner, management company, brand and booking sites each need clear
        rights.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Hotel photography</strong> is photographing a property&apos;s guest rooms, public spaces, amenities and
        exterior so travelers book it, on the hotel&apos;s website, Google and online travel agencies (OTAs). It is
        usually priced as a day or half-day rate plus a license, and it has to meet each booking site&apos;s photo
        specs.
      </p>
      <p>
        If you shoot real estate, you already have most of the skills. What&apos;s new is working around guests,
        meeting brand and booking-site standards, and licensing images to several businesses. This guide covers a shot
        list by area, the published photo specs, scheduling, pricing and delivery, for hotels, inns, resorts and
        multi-unit vacation rentals.
      </p>
    </>
  ),
  sections: [
    {
      id: "ota-specs",
      title: "What photo specs do Google and booking sites require?",
      tocLabel: "Booking-site photo specs",
      body: () => (
        <>
          <p>
            Hotels upload the same images to their website, Google and several OTAs, so shoot and export for the
            strictest one. These are the published specs we could verify on the official help pages on Dec. 16, 2026.
          </p>
          <ComparisonTable
            caption="Published hotel photo specs (checked Dec. 16, 2026)"
            columns={["", "Google (hotel listings)", "Vrbo"]}
            rows={[
              ["Recommended size", "2048 x 1366 px", "3840 x 2160 px or more"],
              ["Minimum size", "1024 x 683 px", "1024 x 683 px"],
              ["File size / formats", "Up to 10 MB; JPG, JPEG, WEBP, PNG", "JPEG, PNG, WebP, AVIF or SVG"],
              ["Orientation", "Landscape", "Horizontal preferred; vertical accepted"],
              ["Minimum count", "Vacation rentals: at least 8, with at least 1 per room", "At least 6 unique photos; multi-unit needs 1 exterior, 1 interior or lobby, 3 guest room, 1 bathroom"],
              ["Avoid", "HDR effects, collages, added graphics, removed or added elements, oversaturation", "Collages, text or logo overlays, watermarks, borders, black-and-white"],
            ]}
            note={
              <>
                Sources: <Ext href={GOOGLE_HOTEL_PHOTOS}>Google photo recommendations and best practices</Ext>;{" "}
                <Ext href={VRBO_PHOTOS}>Vrbo photo guidelines</Ext>. Booking.com and Expedia publish their own specs in
                their partner help centers; check them before you export.
              </>
            }
          />
          <p>
            Two practical takeaways: export a landscape master at least 2048 px on the long edge, and keep edits
            realistic. Google&apos;s page specifically says to avoid HDR effects and not to add or remove elements. If
            your interiors are bracketed, blend for a natural look; our guide to{" "}
            <BlogLink slug="hdr-real-estate-photography">HDR real estate photography</BlogLink> shows how to keep it
            from looking processed.
          </p>
        </>
      ),
    },
    {
      id: "shot-list",
      title: "What is on a hotel photography shot list?",
      tocLabel: "Hotel shot list",
      body: () => (
        <>
          <p>
            Google&apos;s guidance is a good backbone: a full-room photo of every room, major rooms from more than one
            angle, every unit type, communal amenities, restaurants, exterior and accessibility features (
            <Ext href={GOOGLE_HOTEL_PHOTOS}>Google</Ext>). Build the list by area.
          </p>
          <ComparisonTable
            caption="Hotel photography shot list by area"
            columns={["Area", "Shots"]}
            rows={[
              [<BlogLink key="ex" slug="exterior-real-estate-photography">Exterior and arrival</BlogLink>, <>Facade by day, a <BlogLink slug="twilight-real-estate-photography">twilight facade</BlogLink>, entrance, drop-off, signage, parking if a selling point</>],
              ["Lobby and public spaces", "Wide lobby, check-in desk, lounge seating, corridors if designed, elevator lobby"],
              ["Each guest room type", "Corner toward the window (with the view), corner away from the window, bed straight on, bed from the side, desk or seating area"],
              ["Bathrooms", "Wide view, shower or tub, vanity, toilet placement, any accessible features"],
              ["Views and outdoor space", "Balcony or terrace, view from the room, pool, beach or garden"],
              ["Amenities", "Pool, fitness room, spa, business center, kids club, laundry"],
              ["Food and drink", "Restaurant, bar, breakfast area, plated hero dishes, cocktails"],
              ["Meetings and events", "Ballroom in each setup, meeting rooms, prefunction space"],
              ["Accessibility", "Entrances, step-free routes, door widths, roll-in shower, grab bars, bed height"],
              ["Details", "Linens, art, local touches, branded amenities (avoid close-ups of brand logos on toiletries)"],
            ]}
          />
          <Callout tone="tip" title="People in hotel photos">
            <p>
              Google recommends including people only in communal spaces and favoring candid shots. Use staff or hired
              models with signed releases, never guests who haven&apos;t agreed.
            </p>
          </Callout>
          <p>
            For pools and outdoor areas, see{" "}
            <BlogLink slug="photograph-pools-outdoor-amenities">how to photograph pools and outdoor amenities</BlogLink>;
            for dusk exteriors, our{" "}
            <SiteLink href="/tools/twilight-photo-time-calculator">twilight photo time calculator</SiteLink> gives the
            window for any address and date.
          </p>
        </>
      ),
    },
    {
      id: "planning",
      title: "How do you plan a hotel shoot around guests and staff?",
      tocLabel: "Planning around guests",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Get one point of contact",
                body: "Usually the general manager or marketing manager. Confirm who approves the shot list and who signs the license.",
              },
              {
                title: "Block the rooms you need",
                body: "Ask for one clean, unoccupied room of each type, ideally on a floor with the best view, held until you finish.",
              },
              {
                title: "Schedule with housekeeping and engineering",
                body: "Freshly made beds, every bulb working, matching color temperature, blinds working, and TVs off or showing a clean screen.",
              },
              {
                title: "Shoot public spaces at quiet hours",
                body: "Lobby and pool early morning, restaurant before service or during a staged service, ballroom when it is already set.",
              },
              {
                title: "Plan food and drink with the chef",
                body: "Agree on dishes in advance, have them plated fresh in short batches, and shoot near window light.",
              },
              {
                title: "End with the exterior at dusk",
                body: "With interior and facade lights on, it is often the hero image for the website.",
              },
            ]}
          />
          <p>
            Many hotel shoots take a full day or more. The AIA&apos;s guide to commissioning project photography notes
            that, for hospitality projects, an experienced photographer works with staff to show service and
            function, not just empty rooms (<Ext href={AIA_GUIDE}>AIA Best Practices, Project photography</Ext>).
          </p>
        </>
      ),
    },
    {
      id: "pricing",
      title: "How much should you charge for hotel photography?",
      tocLabel: "Pricing",
      body: () => (
        <>
          <p>
            There is no reliable public survey of hotel photography rates. The closest consumer data is
            Thumbtack&apos;s price table, which lists <BlogLink slug="commercial-real-estate-photography">commercial photography</BlogLink> at an average of $440, typically $299 to
            $645, and real estate photography at an average of $305 (
            <Ext href={THUMBTACK_PHOTO}>Thumbtack photographer prices</Ext>, updated Oct. 28, 2026). A hotel day with
            room blocks, food and drink, styling and licensing is a bigger job than either, so treat those as floors,
            and build your rate from your own costs.
          </p>
          <ComparisonTable
            caption="A hotel photography quote structure (example structure, set your own numbers)"
            columns={["Line item", "What it covers"]}
            rows={[
              ["Creative fee (half day or day)", "Time on site, planning, scouting and the shot list"],
              ["Post-production per final image", "Blending, retouching, color, window views"],
              ["License", "Who may use the images (owner, management company, brand), where, and for how long"],
              ["Food and drink or lifestyle add-on", "Extra time, a food stylist or models"],
              [<><BlogLink slug="how-much-does-drone-photography-cost">Aerials</BlogLink> and video</>, "Separate add-ons with their own pricing"],
              ["Travel and lodging", "Mileage beyond your free zone; a room if the shoot runs over two days"],
            ]}
          />
          <p>
            For vacation rentals and small inns, a per-unit package often works better; see our{" "}
            <BlogLink slug="airbnb-vacation-rental-photography">vacation rental photography guide</BlogLink>. For how to
            turn line items like these into tiers, see{" "}
            <BlogLink slug="photography-packages">how to build photography packages</BlogLink>.
          </p>
          <KeyTakeaways
            title="Licensing questions to answer in the quote"
            items={[
              "Is the licensee the owner, the management company or the brand? Hotels change management; licenses should say whether they transfer.",
              "Are booking sites covered? The hotel will upload to Google and OTAs, so include that use explicitly.",
              "Is paid advertising included, and for how long?",
              "Can designers, architects or furniture suppliers license the same images? Price that separately.",
            ]}
          />
          <p>
            The photographer normally <BlogLink slug="real-estate-photo-copyright">keeps the copyright</BlogLink> and licenses use; our guide to{" "}
            <BlogLink slug="interior-design-photography">interior design photography</BlogLink> explains shared licenses
            in more detail. This is general information, not legal advice.
          </p>
        </>
      ),
    },
    {
      id: "proposal-delivery",
      title: "How do you send the proposal and deliver the images?",
      tocLabel: "Proposal and delivery",
      body: (ctx) => (
        <>
          <p>
            Hotels approve spend through a manager, and sometimes an owner group, so send a written proposal with the
            scope, shot list, license, deposit and cancellation terms. Take a deposit to hold the date; our guide to{" "}
            <BlogLink slug="photography-deposit-and-cancellation-policy">deposits and cancellation policies</BlogLink>{" "}
            has wording you can adapt.
          </p>
          <ProductCallout title="Send a hotel proposal with a deposit, then deliver web-ready and full-size files from one gallery">
            <p>
              In ShootPortal, a proposal is emailed with a PDF copy, and the client approves it with a click and pays
              the deposit (a percentage or fixed amount) by card. Delivered galleries offer two download sizes:
              full-resolution &quot;Print&quot; and an &quot;MLS&quot; size that fits within 2048 x 2048 px, which
              suits Google&apos;s recommended 2048 x 1366 px for landscape frames. Downloads can <BlogLink slug="get-paid-before-delivering-real-estate-photos">stay locked until the
              balance is paid</BlogLink>. {ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days.` : null}
            </p>
          </ProductCallout>
          <p>
            See <SiteLink href="/photo-video-delivery-software">photo and video delivery software</SiteLink>, or price
            your first hotel job with the free{" "}
            <SiteLink href="/tools/photography-quote-builder">photography quote builder</SiteLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How much does hotel photography cost?",
      answerText:
        "There is no reliable public survey of hotel rates. Thumbtack's consumer data list commercial photography at an average of $440, typically $299 to $645 (updated Oct. 28, 2026). A full hotel day with styling, food and licensing usually costs more, quoted as a creative fee plus post-production and a license.",
      answer: (
        <p>
          There is no reliable public survey of hotel rates. Thumbtack&apos;s consumer data list commercial photography
          at an average of $440, typically $299 to $645 (updated Oct. 28, 2026). A full hotel day with styling, food and
          licensing usually costs more, quoted as a creative fee plus post-production and a license.
        </p>
      ),
    },
    {
      question: "What size should hotel photos be for Google?",
      answerText:
        "Google recommends 2048 x 1366 px, with a minimum of 1024 x 683 px and a maximum file size of 10 MB, in JPG, WEBP or PNG, landscape orientation.",
      answer: (
        <p>
          Google recommends 2048 x 1366 px, with a minimum of 1024 x 683 px and a maximum file size of 10 MB, in JPG,
          WEBP or PNG, landscape orientation.
        </p>
      ),
    },
    {
      question: "How many photos does a hotel need?",
      answerText:
        "Enough to show every room type from more than one angle, plus public spaces, amenities, food and drink, exterior and accessibility features. Vrbo requires at least six unique photos, and multi-unit properties need at least one exterior, one interior or lobby, three guest room and one bathroom photo.",
      answer: (
        <p>
          Enough to show every room type from more than one angle, plus public spaces, amenities, food and drink,
          exterior and accessibility features. Vrbo requires at least six unique photos, and multi-unit properties need
          at least one exterior, one interior or lobby, three guest room and one bathroom photo.
        </p>
      ),
    },
    {
      question: "Can hotel photos use HDR or sky replacement?",
      answerText:
        "Keep edits realistic. Google's guidance says not to use HDR effects and not to add or remove elements. Blended exposures that look natural are fine; heavy HDR looks and fake skies risk rejection and mislead guests.",
      answer: (
        <p>
          Keep edits realistic. Google&apos;s guidance says not to use HDR effects and not to add or remove elements.
          Blended exposures that look natural are fine; heavy HDR looks and fake skies risk rejection and mislead
          guests.
        </p>
      ),
    },
    {
      question: "Who owns hotel photos after the shoot?",
      answerText:
        "Usually the photographer, who licenses the hotel to use them. Name the licensee (owner, management company or brand), the uses (website, Google and OTAs, ads) and the term in writing, and say whether the license transfers if management changes.",
      answer: (
        <p>
          Usually the photographer, who licenses the hotel to use them. Name the licensee (owner, management company or
          brand), the uses (website, Google and OTAs, ads) and the term in writing, and say whether the license
          transfers if management changes.
        </p>
      ),
    },
  ],
  related: ["airbnb-vacation-rental-photography", "commercial-real-estate-photography", "photography-packages"],
  cta: {
    title: "Send hotel proposals with a deposit, and deliver galleries that unlock when the balance is paid.",
    body: "Proposals go out with a PDF, clients approve with a click and pay by card, and delivered galleries include full-size and web-ready downloads. ShootPortal takes 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

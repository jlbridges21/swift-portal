import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, Figure, SiteLink, Steps } from "@/components/blog/article-parts";
import { DocumentCard } from "@/components/blog/business-diagrams";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

// USPS sources checked December 16, 2026.
const USPS_NOTICE_123 = "https://pe.usps.com/text/dmm300/Notice123.htm";
const USPS_EDDM = "https://www.usps.com/business/every-door-direct-mail.htm";

export const article: BlogArticle = {
  slug: "photographer-marketing-flyer-templates",
  title: "Real estate photographer flyer template: 6 free flyer and postcard layouts to copy",
  seoTitle: "Real Estate Photographer Flyer Template: 6 Free Layouts",
  description:
    "A retail postcard mails for $0.65 if it is no larger than 4-1/4 by 6 inches, per USPS. Copy 6 flyer and postcard templates written for real estate agents.",
  excerpt:
    "A good real estate photographer flyer talks to agents about listings, not about your camera. Here are six copy-ready flyer and postcard templates (brokerage one-pager, mailed postcard, package sheet, drone add-on, seller prep sheet and referral card), with sizes, USPS postage and design rules.",
  category: "getting-clients",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-28",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "real estate photographer flyer template",
  secondaryKeywords: [
    "real estate photography flyer",
    "real estate photographer postcard template",
    "photography marketing flyer",
    "real estate photography marketing ideas",
    "flyer for real estate photographer",
    "photographer leave behind",
    "real estate photography postcard",
  ],
  readingMinutes: 7,
  cover: {
    variant: "media",
    tint: "amber",
    label: "Templates",
    alt: "Illustration of photo media cards on an amber background",
  },
  quickAnswer: {
    heading: "What goes on a real estate photographer flyer?",
    points: [
      <>
        <strong>One headline about the agent&apos;s result,</strong> such as listings that look ready the day they go
        live.
      </>,
      <>
        <strong>Three to six of your best photos,</strong> including one twilight or aerial if you offer them.
      </>,
      <>
        <strong>Services, a starting price and turnaround,</strong> plus the towns you cover.
      </>,
      <>
        <strong>One call to action:</strong> a short link or QR code to your booking or quote page.
      </>,
      <>
        <strong>The right size:</strong> US Letter for handouts; a postcard of 4-1/4 by 6 inches or smaller mails at the
        USPS postcard price.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        A <strong>real estate photographer flyer template</strong> is a one-page layout that tells listing agents what
        you shoot, how fast you deliver, where you work and how to book, with a few strong photos and one call to action.
        The best ones read in ten seconds and point to a page where the agent can get a price.
      </p>
      <p>
        Below are six templates with the copy written out: a brokerage one-pager, a mailed postcard, <BlogLink slug="photography-packages">a package sheet</BlogLink>, a
        drone add-on flyer, a seller prep sheet agents can hand to homeowners, and a referral card. Replace the
        [brackets], drop in your photos, and lay them out in whatever design tool you already use. After the templates
        you&apos;ll find sizes, current USPS postage and the design rules that keep a flyer out of the recycling bin.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-to-include",
      title: "What should a real estate photography flyer include?",
      tocLabel: "What to include",
      body: () => (
        <>
          <ComparisonTable
            caption="Flyer checklist: what to include and what to leave off"
            columns={["Include", "Why", "Leave off"]}
            rows={[
              ["A headline about listings", "Agents buy results, not gear", "Camera and lens names"],
              ["3 to 6 photos, your best", "The photos are the proof", "A collage of 20 small images"],
              ["Services and a starting price", "Answers the first question", "Every add-on and fee"],
              ["Turnaround time", "Agents plan launch dates around it", "Vague promises like fast"],
              ["Towns you cover", "Tells them you serve their market", "A full address if you work from home"],
              ["One call to action with a QR code", "Gives them one next step", "Five ways to contact you"],
            ]}
          />
          <p>
            Use only photos you own the rights to show, and check your contract with the listing agent before featuring a
            client&apos;s listing in marketing. <BlogLink slug="real-estate-photography-portfolio">Lead with the shots</BlogLink> agents care about most: the front exterior, the
            kitchen, the main living space and anything your market sells, such as a water view.
          </p>
        </>
      ),
    },
    {
      id: "templates",
      title: "Six flyer and postcard templates to copy",
      tocLabel: "The 6 templates",
      body: () => (
        <>
          <p>Replace everything in [brackets]. Keep the copy short; the photos do most of the work.</p>
          <Figure caption="Template 1: a US Letter one-pager for brokerage meetings and office drop-offs.">
            <DocumentCard eyebrow="US Letter, front only" title="Template 1: brokerage one-pager">
              <p>
                <strong>Headline:</strong> Listing photos that are ready before your sign goes up.
              </p>
              <p>
                <strong>Subhead:</strong> Photos, video and drone for listing agents in [towns]. Delivered in [turnaround].
              </p>
              <p>[Hero photo: your best front exterior or twilight shot, full width]</p>
              <ul>
                <li>HDR interior and exterior photos from $[price]</li>
                <li>Drone aerials and video add-ons</li>
                <li>MLS-sized and full-size files in one download link</li>
                <li>Book online, with the price up front</li>
              </ul>
              <p>[Three supporting photos: kitchen, living room, aerial]</p>
              <p>
                <strong>Call to action:</strong> Scan to see your price and pick a time. [QR code] [short link] · [Name] ·
                [phone] · [email]
              </p>
            </DocumentCard>
          </Figure>
          <Figure caption="Template 2: a mailed postcard to individual agents. Front sells, back explains.">
            <DocumentCard eyebrow="4 x 6 postcard, two sides" title="Template 2: postcard to agents">
              <p>
                <strong>Front:</strong> [One full-bleed photo] + &quot;Your next listing, shot like this.&quot;
              </p>
              <p>
                <strong>Back:</strong> Hi [first name], I photograph homes for agents in [towns]: photos, drone and
                video, delivered in [turnaround]. See recent work from [town] and get a price for your next listing at
                [short link]. [QR code] · [Name], [Business name], [phone]
              </p>
              <p>[Leave the USPS address area clear on the right half of the back.]</p>
            </DocumentCard>
          </Figure>
          <Figure caption="Template 3: a package sheet agents can keep at their desk.">
            <DocumentCard eyebrow="US Letter or half-letter" title="Template 3: package and price sheet">
              <p>
                <strong>Headline:</strong> Simple packages for every listing
              </p>
              <ul>
                <li>
                  <strong>[Essential]</strong>: [number] photos, [turnaround]. From $[price].
                </li>
                <li>
                  <strong>[Standard]</strong>: [number] photos + [number] aerials. From $[price].
                </li>
                <li>
                  <strong>[Premium]</strong>: photos, aerials, [video length] video. From $[price].
                </li>
              </ul>
              <p>Add-ons: twilight, extra aerials, rush delivery, property website. Travel beyond [area] priced by distance.</p>
              <p>
                <strong>Call to action:</strong> Book and see your exact price at [short link]. [QR code]
              </p>
            </DocumentCard>
          </Figure>
          <Figure caption="Template 4: a drone add-on flyer for agents who already use you for ground photos.">
            <DocumentCard eyebrow="Half-letter" title="Template 4: drone add-on">
              <p>
                <strong>Headline:</strong> Show buyers what the street view can&apos;t.
              </p>
              <p>
                [Before-and-after pair: ground-level front photo next to an aerial showing the lot, the view or the
                neighborhood]
              </p>
              <p>
                <BlogLink slug="how-to-get-part-107-license">FAA-certified</BlogLink> drone pilot. Aerials of the lot, the view and nearby [beach / golf course / downtown] added
                to any shoot for $[price].
              </p>
              <p>
                <strong>Call to action:</strong> <BlogLink slug="how-to-upsell-real-estate-agents">Add aerials</BlogLink> to your next booking at [short link].
              </p>
            </DocumentCard>
          </Figure>
          <Figure caption="Template 5: a seller prep sheet agents hand to homeowners, with your branding at the bottom.">
            <DocumentCard eyebrow="US Letter, co-branded" title="Template 5: seller prep sheet">
              <p>
                <strong>Headline:</strong> Getting your home ready for photos
              </p>
              <ul>
                <li>Turn on every light and open the blinds</li>
                <li>Clear counters, fridge doors and bathroom surfaces</li>
                <li>Hide cars, trash cans, hoses and pet items</li>
                <li>Make beds and straighten towels</li>
                <li>Plan to be out of the house during the shoot</li>
              </ul>
              <p>Photos by [Business name] · [short link] · Prepared for [agent name, brokerage]</p>
            </DocumentCard>
          </Figure>
          <Figure caption="Template 6: a referral card to tuck into a thank-you note after a shoot.">
            <DocumentCard eyebrow="Business-card or 4 x 6 size" title="Template 6: referral card">
              <p>
                <strong>Front:</strong> Know an agent who&apos;d like photos like yours?
              </p>
              <p>
                <strong>Back:</strong> Send them to [short link]. When they book their first shoot, [your reward: a free
                twilight set on your next listing / $[amount] off]. Thanks for working with me. [Name]
              </p>
            </DocumentCard>
          </Figure>
          <p>
            The full seller checklist is in our guide on{" "}
            <BlogLink slug="how-to-prepare-home-for-real-estate-photos">how to prepare a home for real estate photos</BlogLink>,
            and <BlogLink slug="photographer-referral-program-ideas">photographer referral program ideas</BlogLink> has
            reward ideas that don&apos;t discount your core work.
          </p>
        </>
      ),
    },
    {
      id: "sizes-postage",
      title: "What size should a photographer flyer or postcard be?",
      tocLabel: "Sizes and postage",
      body: () => (
        <>
          <ComparisonTable
            caption="Common sizes and how they are delivered or mailed"
            columns={["Piece", "Size", "Use", "Postage (USPS, checked Dec. 16, 2026)"]}
            rows={[
              ["One-pager", "8.5 x 11 in (US Letter)", "Brokerage meetings, office drop-offs", "Hand-delivered"],
              ["Package sheet", "8.5 x 11 or 5.5 x 8.5 in", "Desk reference for agents", "Hand-delivered or emailed as a PDF"],
              [
                "Retail postcard",
                "Up to 4-1/4 x 6 in",
                "Addressed mail to individual agents",
                "$0.65 single-piece postcard price",
              ],
              [
                "Larger card (5 x 7, 6 x 9)",
                "Over 4-1/4 x 6 in",
                "More room for photos",
                "Mailed at a letter or flat price, not the postcard price",
              ],
              [
                "EDDM flat",
                "Flat-size piece",
                "Every address on chosen carrier routes",
                "EDDM Retail $0.26 per piece; 200 to 5,000 pieces per ZIP Code per day",
              ],
            ]}
            note="Postcard size and price from USPS Notice 123, effective Oct. 4, 2026. EDDM figures from the USPS EDDM page."
          />
          <p>
            USPS <Ext href={USPS_NOTICE_123}>Notice 123</Ext> sets the retail First-Class postcard price at $0.65 and the
            maximum retail postcard size at 4-1/4 inches high by 6 inches long. Go larger and the piece no longer mails
            at the postcard price.
          </p>
          <p>
            <Ext href={USPS_EDDM}>Every Door Direct Mail</Ext> is cheaper per piece, but it goes to every address on a
            carrier route, not to agents. It suits marketing aimed at homeowners. To reach agents, mail addressed
            postcards to the brokerage offices where they work, or hand flyers out in person. Our guide to{" "}
            <BlogLink slug="how-to-pitch-real-estate-brokerages">pitching real estate brokerages</BlogLink> covers how to
            get into an office meeting.
          </p>
        </>
      ),
    },
    {
      id: "design-and-follow-up",
      title: "How do you make a flyer that actually brings bookings?",
      tocLabel: "Design and follow-up",
      body: (ctx) => (
        <>
          <Steps
            items={[
              {
                title: "Write for one audience",
                body: "Agents, builders or vacation rental managers. One flyer that tries to speak to all three speaks to none.",
              },
              {
                title: "Let one photo carry the page",
                body: "Your strongest image large, two or three supporting shots small. Print a test page; dark interiors often print darker than they look on screen.",
              },
              {
                title: "Send the QR code somewhere specific",
                body: "Link to a booking or quote page, not your homepage. Use a short link or a separate page per campaign so you can tell which flyer worked.",
              },
              {
                title: "Pair the flyer with a follow-up",
                body: "A flyer starts the conversation. Follow up with an email a week later using our cold email templates.",
              },
              {
                title: "Track and reprint",
                body: "Count visits and bookings from each link. Keep the version that books and retire the rest.",
              },
            ]}
          />
          <p>
            The email follow-ups are in our{" "}
            <BlogLink slug="cold-email-templates-real-estate-agents">cold email templates for real estate agents</BlogLink>
            , and if you need prices to print, start from the free{" "}
            <SiteLink href="/resources/real-estate-photography-pricing-template">real estate photography pricing template</SiteLink>.
          </p>
          <ProductCallout
            title="Point every flyer at a page that quotes and books the shoot"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              ShootPortal builds your business website from your services and branding, with optional pages for each town
              you cover. The Book a Shoot form gives agents an instant preliminary estimate from your own prices, with
              travel priced from real driving distance, so the QR code on your flyer lands on a price, not a contact form.
            </p>
            <p>
              Once you shoot for an agent, the <BlogLink slug="instagram-for-real-estate-photographers">Social Media Kit</BlogLink> can turn their listing photos into a print-ready property
              flyer (US Letter, 300 dpi, three layouts) with a QR code to the listing&apos;s property website, something
              you can include or sell as an add-on.
            </p>
          </ProductCallout>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: a print-ready property flyer built from listing photos.">
            <AppScreen view="listing-flyer" />
          </Figure>
          <p>
            See the <SiteLink href="/real-estate-photography-website">real estate photography website builder</SiteLink>{" "}
            and how <SiteLink href="/property-websites">property websites and listing flyers</SiteLink> work for agents.
          </p>
          <Callout tone="tip" title="A flyer agents actually keep">
            <p>
              The package sheet (template 3) and seller prep sheet (template 5) get kept because they are useful, not
              because they are ads. Put your link on both.
            </p>
          </Callout>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What size is a real estate photographer flyer?",
      answerText:
        "Most handout flyers are US Letter, 8.5 by 11 inches, or half-letter, 5.5 by 8.5 inches. Mailed postcards are usually 4 by 6 inches, since USPS caps retail postcards at 4-1/4 by 6 inches for the postcard price.",
      answer: (
        <p>
          Most handout flyers are US Letter, 8.5 by 11 inches, or half-letter, 5.5 by 8.5 inches. Mailed postcards are
          usually 4 by 6 inches, since USPS caps retail postcards at 4-1/4 by 6 inches for the postcard price.
        </p>
      ),
    },
    {
      question: "How much does it cost to mail a postcard to agents?",
      answerText:
        "USPS Notice 123, effective October 4, 2026, lists the retail single-piece First-Class postcard price at $0.65, plus your printing cost. Larger cards are charged at letter or flat prices.",
      answer: (
        <p>
          USPS Notice 123, effective October 4, 2026, lists the retail single-piece First-Class postcard price at $0.65,
          plus your printing cost. Larger cards are charged at letter or flat prices.
        </p>
      ),
    },
    {
      question: "Should I put prices on my photography flyer?",
      answerText:
        "A starting price helps, because it answers the agent's first question and filters out bad fits. Keep it to a from price per package and send them to your booking or quote page for the exact total, including travel.",
      answer: (
        <p>
          A starting price helps, because it answers the agent&apos;s first question and filters out bad fits. Keep it
          to a from price per package and send them to your booking or quote page for the exact total, including travel.
        </p>
      ),
    },
    {
      question: "Is Every Door Direct Mail good for reaching real estate agents?",
      answerText:
        "Not usually. EDDM delivers to every address on the carrier routes you pick, so most pieces reach homeowners, not agents. Mail addressed postcards to brokerage offices or hand flyers out at office meetings instead.",
      answer: (
        <p>
          Not usually. EDDM delivers to every address on the carrier routes you pick, so most pieces reach homeowners, not
          agents. Mail addressed postcards to brokerage offices or hand flyers out at office meetings instead.
        </p>
      ),
    },
    {
      question: "Can I use a client's listing photos on my flyer?",
      answerText:
        "If you hold the copyright and your agreement with the agent allows you to use the images for your own marketing, generally yes. Check your contract first, and avoid showing the street address or anything that identifies the seller.",
      answer: (
        <p>
          If you hold the copyright and your agreement with the agent allows you to use the images for your own
          marketing, generally yes. Check your contract first, and avoid showing the street address or anything that
          identifies the seller.
        </p>
      ),
    },
  ],
  related: ["cold-email-templates-real-estate-agents", "how-to-pitch-real-estate-brokerages", "how-to-get-real-estate-photography-clients"],
  cta: {
    title: "Send flyer traffic to a page that quotes and books the shoot",
    body: "A business website with town pages, instant estimates with driving-distance travel fees, and online booking, so every QR scan can turn into a scheduled listing shoot.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

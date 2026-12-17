import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, SiteLink, Steps } from "@/components/blog/article-parts";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";

// Vendor pricing pages and rules (checked December 16, 2026).
const BOXBROWNIE_STAGING = "https://www.boxbrownie.com/virtual-staging";
const STYLDOD_STAGING = "https://www.styldod.com/virtual-staging";
const VSAI_PRICING = "https://www.virtualstagingai.app/pricing";
const NAR_CODE = "https://www.nar.realtor/about-nar/governing-documents/code-of-ethics/2026-code-of-ethics-standards-of-practice";
const CRMLS_ALTERED = "https://kb.crmls.org/knowledgebase/digitally-altered-images-faqs/";
const STELLAR_PHOTO_RULES = "https://stellarmls.com/photorules";

export const article: BlogArticle = {
  slug: "virtual-staging-for-real-estate-photographers",
  title: "Virtual Staging for Photographers: Services, Disclosure Rules and How to Sell It",
  seoTitle: "Virtual Staging for Photographers: Costs, Rules, Upsell",
  description:
    "Virtual staging for photographers costs about $16 to $30 an image at human services, less with AI apps. Compare vendors, MLS disclosure rules and pricing.",
  excerpt:
    "How real estate photographers can offer virtual staging as an add-on: what it is, AI apps versus human staging services (with prices from each vendor's site), the NAR and MLS rules on altered photos, how to price it, and a delivery workflow that keeps the agent compliant.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "virtual staging for photographers",
  secondaryKeywords: [
    "virtual staging real estate photography",
    "ai virtual staging",
    "virtual staging cost per photo",
    "virtual staging mls rules",
    "virtual staging disclosure",
    "how to offer virtual staging",
    "virtual staging add-on",
  ],
  readingMinutes: 8,
  cover: {
    variant: "layers",
    tint: "emerald",
    label: "Add-on Guide",
    alt: "Illustration of an empty room layer and a furnished room layer on an emerald background",
  },
  quickAnswer: {
    heading: "Should photographers offer virtual staging?",
    points: [
      <>
        <strong>Yes, for vacant listings:</strong> it is an add-on you can deliver without another site visit, using
        photos you already took.
      </>,
      <>
        <strong>Human services cost more than AI:</strong> BoxBrownie lists US$30 per image and Styldod $16 to $23 per
        image; AI apps like Virtual Staging AI sell monthly photo plans.
      </>,
      <>
        <strong>Disclosure is the agent&apos;s obligation and yours to support:</strong> NAR&apos;s Code of Ethics bars
        misleading images, and many MLSs require labels and the original photo.
      </>,
      <>
        <strong>Never change the property itself:</strong> furniture and decor only, not walls, floors, fixtures or
        views.
      </>,
      <>
        <strong>Price it from your cost plus handling,</strong> and always deliver the empty original with the staged
        version.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Virtual staging for photographers</strong> means adding digital furniture and decor to your photos of
        empty rooms, then selling those staged images to the listing agent as an add-on. You shoot the vacant room as
        usual, send it to an AI app or a staging service (or stage it yourself), and deliver the staged version next to
        the original with a clear label.
      </p>
      <p>
        I sell AI virtual staging as an <BlogLink slug="how-to-upsell-real-estate-agents">upsell</BlogLink> for vacant homes. Empty rooms are hard for buyers to picture, and staging
        uses photos you already took, with no second visit. This guide covers the options, real prices from vendor sites, the
        disclosure rules, and how to price and deliver it. The{" "}
        <SiteLink href="/glossary#virtual-staging">virtual staging</SiteLink> glossary entry has the short definition.
      </p>
    </>
  ),
  sections: [
    {
      id: "ai-vs-human",
      title: "Should you use AI virtual staging or a human staging service?",
      tocLabel: "AI vs human services",
      body: () => (
        <>
          <p>
            Both start from your photo of an empty room. <BlogLink slug="ai-tools-real-estate-photographers">AI apps</BlogLink> return a staged image in moments and let you try
            several styles, which suits quick, lower-priced listings. Human services take longer but handle awkward
            rooms, odd angles and specific design requests, and they offer revisions. The prices below come from each
            vendor&apos;s own site on December 16, 2026; check their current pages before you set your own price.
          </p>
          <ComparisonTable
            caption="Virtual staging services compared (prices from each vendor's site, December 16, 2026)"
            columns={["Service", "Type", "Listed price", "Turnaround and revisions"]}
            rows={[
              [
                <Ext key="bb" href={BOXBROWNIE_STAGING}>
                  BoxBrownie
                </Ext>,
                "Human editors",
                "US$30 per image, pay as you go",
                "Under 48 hours; unlimited changes at no extra cost if requested within 2 months",
              ],
              [
                <Ext key="st" href={STYLDOD_STAGING}>
                  Styldod
                </Ext>,
                "Human editors",
                "$23 per image under 8 images; $16 per image for 8 or more",
                "24 to 48 hours; faster delivery for an extra fee per image",
              ],
              [
                <Ext key="vs" href={VSAI_PRICING}>
                  Virtual Staging AI
                </Ext>,
                "AI app",
                "Monthly photo plans, from $16 a month billed yearly for 6 photos a month",
                "Generated in the app; you choose and regenerate styles yourself",
              ],
            ]}
          />
          <p>
            Many photographers use AI for standard vacant listings and keep a human service for <BlogLink slug="luxury-real-estate-photography">luxury homes</BlogLink>, where an
            unconvincing sofa costs more than the staging fee. Whichever you use, check every image at full size for
            warped furniture, items blocking doors or vents, and furniture that doesn&apos;t fit the room&apos;s scale.
          </p>
        </>
      ),
    },
    {
      id: "which-rooms",
      title: "Which rooms should you virtually stage?",
      tocLabel: "Which rooms to stage",
      body: () => (
        <>
          <p>
            Stage the rooms buyers need help imagining, not every empty room. Most listings get the most from three or
            four images:
          </p>
          <ul>
            <li>
              <strong>The main living area:</strong> the first interior photo buyers see. A furnished living room shows
              where the sofa and TV go and how big the space really is.
            </li>
            <li>
              <strong>The primary bedroom:</strong> a bed gives the room a sense of scale that an empty floor
              can&apos;t.
            </li>
            <li>
              <strong>Dining areas and open-plan spaces:</strong> staging shows how one large room divides into
              living, dining and kitchen zones.
            </li>
            <li>
              <strong>Odd or flexible rooms:</strong> a bonus room staged as an office or a nook staged as a reading
              corner answers the question &quot;what is this space for?&quot;
            </li>
          </ul>
          <p>
            Skip rooms whose purpose is obvious, like <BlogLink slug="how-to-photograph-small-rooms">bathrooms, laundry rooms</BlogLink> and most secondary bedrooms. Choose a
            style that fits the home and the likely buyer: a beach condo, a family home in the suburbs and a downtown
            loft call for different furniture. If you offer two or three named styles, agents can pick one in a
            sentence instead of writing a design brief.
          </p>
        </>
      ),
    },
    {
      id: "disclosure-rules",
      title: "Do virtually staged photos have to be disclosed?",
      tocLabel: "Disclosure rules",
      body: () => (
        <>
          <p>
            In practice, yes. The rules apply to the agent who publishes the listing, but your files are what make
            compliance easy or hard, so deliver them in a form that follows the rules.
          </p>
          <ul>
            <li>
              <strong>NAR Code of Ethics:</strong> Article 12 requires REALTORS® to present a true picture in their
              advertising, and Standard of Practice 12-10 applies that to images, listing out{" "}
              &quot;use of misleading images&quot; as one way of misleading consumers. Read it in the{" "}
              <Ext href={NAR_CODE}>2026 Code of Ethics and Standards of Practice</Ext>.
            </li>
            <li>
              <strong><BlogLink slug="mls-photo-rules">MLS rules</BlogLink> (example: CRMLS in California):</strong> the{" "}
              <Ext href={CRMLS_ALTERED}>CRMLS digitally altered images FAQ</Ext> says the original, unaltered photo must
              appear in the listing immediately before or after the enhanced one, the photo description should say
              &quot;virtually staged&quot; or similar, and real features such as wall color, flooring and cabinets
              can&apos;t be changed. It lists a warning, then a $250 fine if not corrected.
            </li>
            <li>
              <strong>MLS rules (example: Stellar MLS in Florida):</strong> Stellar&apos;s{" "}
              <Ext href={STELLAR_PHOTO_RULES}>photo rules page</Ext> allows altering furnishings that won&apos;t remain
              but prohibits swapping out or removing permanent fixtures and changing paint colors.
            </li>
          </ul>
          <Callout tone="warning" title="Rules vary by MLS and state">
            <p>
              These are examples, not a complete list, and this isn&apos;t legal advice. Some MLSs require an on-image
              label, some a caption, some the original photo next to the staged one. Ask the agent which MLS the
              listing goes to and read its current rules before you deliver.
            </p>
          </Callout>
          <p>
            A simple standard that satisfies most rules: change furniture and decor only, deliver the empty original
            with every staged image, add a small &quot;Virtually staged&quot; label on the image, and name the file so
            it is obvious (for example, 04-living-room-virtually-staged.jpg).
          </p>
        </>
      ),
    },
    {
      id: "pricing",
      title: "How much should photographers charge for virtual staging?",
      tocLabel: "Pricing",
      body: () => (
        <>
          <p>
            Price it per image from your real cost, the same way you&apos;d price any add-on that relies on a vendor:
          </p>
          <ComparisonTable
            caption="Building a virtual staging price per image"
            columns={["Cost", "What to include"]}
            rows={[
              ["Vendor or app cost", "The per-image price, or your monthly AI plan divided by the images you actually stage"],
              ["Your time", "Choosing the rooms, sending the files, checking each result, requesting fixes, adding labels"],
              ["Revisions", "A second round when the agent wants a different style"],
              ["Margin", "Enough that the add-on is worth selling, not just passing through"],
            ]}
          />
          <p>
            Sell it per room with a lower price for three or more rooms, and put it in your service menu so agents see
            it when they book a vacant listing. The{" "}
            <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink>{" "}
            shows how to build add-on prices from your own costs, and{" "}
            <BlogLink slug="how-to-sell-property-websites-to-agents">how to sell property websites to agents</BlogLink>{" "}
            covers pitching add-ons without being pushy.
          </p>
        </>
      ),
    },
    {
      id: "workflow",
      title: "What is the workflow for offering virtual staging?",
      tocLabel: "Workflow",
      body: (ctx) => (
        <>
          <Steps
            items={[
              {
                title: "Offer it when the listing is booked",
                body: "If the request says the home is vacant, mention staging in your confirmation so the agent can add it before the shoot.",
              },
              {
                title: "Shoot staging-friendly frames",
                body: (
                  <>
                    Level camera, straight verticals, a clear view of the floor, and one or two angles per room that
                    show the whole space. Avoid <BlogLink slug="best-lens-for-real-estate-photography">extreme wide angles</BlogLink> that make furniture look distorted. Edit them as
                    usual first; the guide on{" "}
                    <BlogLink slug="how-to-edit-real-estate-photos-lightroom">how to edit real estate photos in Lightroom</BlogLink>{" "}
                    covers verticals and color.
                  </>
                ),
              },
              {
                title: "Let the agent choose rooms and a style",
                body: "Usually the living room, primary bedroom and dining area. Offer two or three style choices instead of open-ended requests.",
              },
              {
                title: "Stage, then check every image",
                body: "Look for warped legs, floating furniture, rugs crossing doorways, blocked vents and wrong scale. Request fixes before the agent sees it.",
              },
              {
                title: "Label and deliver both versions",
                body: "Add the 'Virtually staged' label, keep matching file names for the original and staged versions, and deliver them together.",
              },
            ]}
          />
          <ProductCallout title="Sell staging from your service menu and deliver both versions in one project">
            <p>
              ShootPortal doesn&apos;t stage photos itself; use the app or service you prefer. Add virtual staging to
              your service catalog so it shows on the request form and the instant estimate, then upload the staged and
              original images to the listing&apos;s project. The agent downloads both, and you can feature the staged
              rooms on the listing&apos;s <SiteLink href="/property-websites">property website</SiteLink>.
            </p>
          </ProductCallout>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Quote staging on the booking, deliver it with the photos"
            body={
              <>
                Agents pick virtual staging from your service catalog when they request the shoot, and the staged and
                original images arrive in one branded gallery.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How much does virtual staging cost per photo?",
      answerText:
        "On December 16, 2026, BoxBrownie listed US$30 per image and Styldod listed $23 per image under 8 images or $16 for 8 or more. AI apps like Virtual Staging AI sell monthly plans, starting at $16 a month billed yearly for 6 photos a month. Check each vendor's current pricing page.",
      answer: (
        <p>
          On December 16, 2026, BoxBrownie listed US$30 per image and Styldod listed $23 per image under 8 images or
          $16 for 8 or more. AI apps like Virtual Staging AI sell monthly plans, starting at $16 a month billed yearly
          for 6 photos a month. Check each vendor&apos;s current pricing page.
        </p>
      ),
    },
    {
      question: "Is virtual staging allowed on the MLS?",
      answerText:
        "Generally yes, with conditions that vary by MLS: a label or caption saying the photo is virtually staged, often the original photo alongside it, and no changes to permanent features. Check the rules of the MLS the listing goes to.",
      answer: (
        <p>
          Generally yes, with conditions that vary by MLS: a label or caption saying the photo is virtually staged,
          often the original photo alongside it, and no changes to permanent features. Check the rules of the MLS the
          listing goes to.
        </p>
      ),
    },
    {
      question: "Who is responsible for disclosing virtual staging, the photographer or the agent?",
      answerText:
        "The agent who publishes the listing is bound by MLS rules and, for REALTORS, the NAR Code of Ethics. The photographer should make compliance easy by labeling staged images, naming files clearly and always delivering the unstaged original.",
      answer: (
        <p>
          The agent who publishes the listing is bound by MLS rules and, for REALTORS, the NAR Code of Ethics. The
          photographer should make compliance easy by labeling staged images, naming files clearly and always delivering
          the unstaged original.
        </p>
      ),
    },
    {
      question: "Can virtual staging remove existing furniture?",
      answerText:
        "Many services offer virtual decluttering or item removal, but MLS rules may treat removing furniture as altering the photo. CRMLS, for example, says to label it and show the original with the furnishings next to it. Permanent fixtures should never be removed.",
      answer: (
        <p>
          Many services offer virtual decluttering or item removal, but MLS rules may treat removing furniture as
          altering the photo. CRMLS, for example, says to label it and show the original with the furnishings next to
          it. Permanent fixtures should never be removed.
        </p>
      ),
    },
    {
      question: "Is AI virtual staging good enough for listings?",
      answerText:
        "For many standard vacant rooms, yes, as long as you check each image at full size for warped or floating furniture and wrong scale. For luxury listings or awkward rooms, a human service with revisions is often the safer choice.",
      answer: (
        <p>
          For many standard vacant rooms, yes, as long as you check each image at full size for warped or floating
          furniture and wrong scale. For luxury listings or awkward rooms, a human service with revisions is often the
          safer choice.
        </p>
      ),
    },
  ],
  related: ["real-estate-photography-pricing-guide", "how-to-sell-property-websites-to-agents", "how-to-edit-real-estate-photos-lightroom"],
  cta: {
    title: "Add virtual staging to your menu and deliver it with the photos.",
    body: "List staging as a service agents can pick when they book, quote it instantly, and deliver staged and original images in one branded gallery.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

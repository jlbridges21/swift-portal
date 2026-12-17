import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, SiteLink, Steps } from "@/components/blog/article-parts";
import { ChecklistCard } from "@/components/blog/business-diagrams";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";

// Official pricing pages (checked December 16, 2026).
const BOXBROWNIE_PRICING = "https://www.boxbrownie.com/pricing";
const BOXBROWNIE_ENHANCE = "https://www.boxbrownie.com/image-enhancement";
const PHOTOUP_PRICING = "https://www.photoup.net/pricing/";
const FOTELLO_PRICING = "https://www.fotello.co/pricing";
const IMAGEN_RE = "https://imagen-ai.com/real-estate/";

export const article: BlogArticle = {
  slug: "outsourcing-real-estate-photo-editing",
  title: "Outsourcing Real Estate Photo Editing: Costs, Turnaround and a Quality Checklist",
  seoTitle: "Outsourcing Real Estate Photo Editing: Costs, QC Checklist",
  description:
    "Outsourced listing edits run $0.32 to $2.25 a photo on official price pages, often in 24 hours. See what to send, a QC checklist and how to price it in.",
  excerpt:
    "When outsourcing real estate photo editing makes sense, what it costs per image on official pricing pages, typical turnaround, what to send (brackets, flash frames, a style guide), a quality control checklist for what comes back, and how to build the cost into your package price.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "outsourcing real estate photo editing",
  secondaryKeywords: [
    "outsource real estate photo editing",
    "real estate photo editing service",
    "real estate photo editing cost per image",
    "real estate photo editing turnaround",
    "hdr editing service real estate",
    "flambient editing service",
    "how to send brackets to an editor",
  ],
  readingMinutes: 8,
  cover: {
    variant: "swap",
    tint: "amber",
    label: "Editing Guide",
    alt: "Illustration of two arrows swapping files between a photographer and an editor on an amber background",
  },
  quickAnswer: {
    heading: "Should you outsource real estate photo editing?",
    points: [
      <>
        <strong>Outsource when your editing hours are worth more than the fee:</strong> usually once volume is steady
        and your style is written down.
      </>,
      <>
        <strong>Published prices run from $0.32 to about $2.25 a photo:</strong> AI services at the low end, human
        editors (BoxBrownie, PhotoUp) at $1.50 to $2.25.
      </>,
      <>
        <strong>24 hours is a common standard turnaround</strong> on human services, so shoot-to-delivery becomes next
        day unless you edit some yourself.
      </>,
      <>
        <strong>Send every bracket and flash frame, plus a style guide,</strong> then check each set against a QC
        checklist before the agent sees it.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Outsourcing real estate photo editing</strong> makes sense when the hours you spend editing are worth
        more than an editor&apos;s per-photo fee, which on official pricing pages runs from about $0.32 a photo for <BlogLink slug="ai-real-estate-photo-editing">AI
        editing</BlogLink> to about $2.25 for a human flambient edit. Most photographers start outsourcing once their volume is
        steady and they can describe their style clearly enough for someone else to match it.
      </p>
      <p>
        This guide covers when to outsource, what a few services charge and how fast they return work, exactly what to
        send, a quality control checklist for what comes back, and how to price your packages so the editing cost is
        covered. For a side-by-side of desktop software, AI and human services, see{" "}
        <BlogLink slug="best-real-estate-photo-editing-software">the best real estate photo editing software</BlogLink>.
      </p>
    </>
  ),
  sections: [
    {
      id: "when-to-outsource",
      title: "When should you outsource real estate photo editing?",
      tocLabel: "When to outsource",
      body: () => (
        <>
          <p>Outsourcing is a trade: money for time and predictability. These signs usually mean it&apos;s time:</p>
          <ul>
            <li>You regularly edit at night after a full day of shoots, and turnaround is slipping.</li>
            <li>You turn down shoots or sales calls because editing fills the gaps.</li>
            <li>Your style is settled, and you can describe it in a page with reference photos.</li>
            <li>You add a second photographer and need consistent edits across both.</li>
          </ul>
          <p>
            Keep editing yourself while you&apos;re still learning: you&apos;ll shoot better when you see every mistake
            in post. Many photographers split the work, sending standard listings out and editing twilights or luxury
            homes themselves.
          </p>
        </>
      ),
    },
    {
      id: "cost-per-image",
      title: "How much does outsourced real estate photo editing cost?",
      tocLabel: "Cost per image",
      body: () => (
        <>
          <p>
            Prices are per finished photo, and most services charge more for blends and extras. These are the listed
            rates on each official page:
          </p>
          <ComparisonTable
            caption="Published real estate photo editing rates (checked December 16, 2026)"
            columns={["Service", "Type", "Published rate", "Turnaround stated", "Source"]}
            rows={[
              [
                "BoxBrownie",
                "Human editors",
                "$2 per image enhancement (HDR bracketing with window replacement included); day to dusk $5; virtual staging $30",
                "Completed within 24 hours, guaranteed",
                <Ext key="bb" href={BOXBROWNIE_ENHANCE}>Image enhancement page</Ext>,
              ],
              [
                "PhotoUp",
                "Human editors, credits",
                "Single shot 1 credit, HDR 1.25, flambient 1.5; on-demand credits $1.50 each, packs from $1.10 each",
                "24-hour standard delivery; unlimited revisions",
                <Ext key="pu" href={PHOTOUP_PRICING}>PhotoUp pricing</Ext>,
              ],
              [
                "Fotello",
                "AI with human revisions",
                "$0.50 per photo pay as you go; per-listing plans from $16",
                "Human revisions within 6 hours",
                <Ext key="fo" href={FOTELLO_PRICING}>Fotello pricing</Ext>,
              ],
              [
                "Imagen (real estate)",
                "AI, browser",
                "$0.32 per photo; 100 free edits at signup",
                "Not stated",
                <Ext key="im" href={IMAGEN_RE}>Imagen real estate page</Ext>,
              ],
            ]}
            note="PhotoUp per-photo figures are credits multiplied by the credit price: $1.50 to $2.25 at the on-demand rate. BoxBrownie's pricing page also lists item removal at $10. Rates change; check each page before you set your prices."
          />
          <p>
            For a 25-photo HDR listing, that works out to about $8 with Imagen, $12.50 with Fotello pay as you go,
            $47 with PhotoUp at the on-demand credit price, and $50 with <Ext href={BOXBROWNIE_PRICING}>BoxBrownie</Ext>.
            The cheapest option isn&apos;t automatically the best value: count the time you spend fixing what comes
            back.
          </p>
        </>
      ),
    },
    {
      id: "turnaround",
      title: "How long does outsourced editing take?",
      tocLabel: "Turnaround",
      body: () => (
        <>
          <p>
            BoxBrownie guarantees completion within 24 hours and PhotoUp lists 24-hour standard delivery. AI services
            are usually faster, but none of the pages above promise a time for AI edits, so test with a real upload.
          </p>
          <p>
            Your promise to the agent is what matters. If you advertise next-day photos, a 24-hour editor plus your
            upload and review time can miss that on a late shoot. Plan your{" "}
            <SiteLink href="/glossary#turnaround-time">turnaround time</SiteLink> backward from the delivery promise:
            upload the same evening, review first thing the next morning, deliver by noon. Agents who need photos for a
            weekend launch should know the cutoff for same-day shoots.
          </p>
        </>
      ),
    },
    {
      id: "what-to-send",
      title: "What should you send a real estate photo editor?",
      tocLabel: "What to send",
      body: () => (
        <>
          <p>
            Most editing problems start with the upload, not the editor. Send complete, organized sets and written
            instructions.
          </p>
          <Steps
            items={[
              {
                title: "Send every bracket, in order",
                body: <>Don&apos;t cull brackets before sending. Keep each frame&apos;s exposures together, in shooting order, so the editor can find the darkest frame for <BlogLink slug="window-pull-photoshop">window pulls</BlogLink>.</>,
              },
              {
                title: "For flambient, send the flash frames and the ambient frames",
                body: "Include every flash pop for the frame plus the ambient exposures, and say which is which if your camera's file names don't make it obvious.",
              },
              {
                title: "Send RAW when the service accepts it",
                body: "RAW gives the editor the most latitude for windows and color. Check each service's upload page for accepted formats and size limits.",
              },
              {
                title: "One folder per listing, and a frame count",
                body: "Tell the editor how many finished photos to expect. A missing room is easier to catch before delivery than after.",
              },
              {
                title: "Write a style guide once",
                body: "Brightness, white balance, how strong window pulls should be, sky preference, vertical correction, lawn greening or not, TV screens blacked out or not. Attach 3 to 5 reference photos you've delivered.",
              },
              {
                title: "Flag the exceptions per listing",
                body: <>Items to remove, a <BlogLink slug="day-to-dusk-photoshop">twilight conversion</BlogLink>, rooms to skip, or a seller request. Keep these in a short note with the upload.</>,
              },
            ]}
          />
          <Callout tone="warning" title="Edits must keep the photo accurate">
            <p>
              MLS rules restrict altered images. Some MLSs require a label on virtually staged or digitally altered
              photos, and removing permanent features can misrepresent the property. See{" "}
              <BlogLink slug="mls-photo-size-requirements">MLS photo size requirements</BlogLink> for examples of
              published rules.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "quality-control",
      title: "How do you check outsourced edits before delivery?",
      tocLabel: "Quality control checklist",
      body: () => (
        <>
          <p>
            Review every set, at least until a service has been consistent for several weeks. View each photo on a
            laptop and on a phone, because that&apos;s where buyers see them.
          </p>
          <ChecklistCard
            groups={[
              {
                title: "Geometry and light",
                items: [
                  "Verticals straight on walls, door frames and cabinets",
                  "Windows show a clean view, with no halos or gray glass",
                  "Whites are white: no green, yellow or blue cast on walls and ceilings",
                  "No ghosting from fans, trees or curtains",
                ],
              },
              {
                title: "Consistency and honesty",
                items: [
                  "Brightness and color match across the whole set",
                  "Skies look the same in every exterior",
                  "Removed items were only temporary ones (cars, bins, cords)",
                  "Virtual edits are labeled if your MLS requires it",
                ],
              },
              {
                title: "Files",
                items: [
                  "The count matches the shot list",
                  "File names are in a sensible order for the agent",
                  "An MLS-size set and a full-size set are ready",
                ],
              },
            ]}
          />
          <p>
            Send one consolidated revision request per listing, with the file name and the exact fix. If the same
            problem shows up twice, add it to your style guide.
          </p>
        </>
      ),
    },
    {
      id: "file-transfer-delivery",
      title: "How do you move files to the editor and back to the agent?",
      tocLabel: "File transfer and delivery",
      body: () => (
        <>
          <p>
            Brackets add up fast: a 25-photo listing shot at 5 brackets is 125 RAW files before any flash frames. Upload
            through the service&apos;s own uploader or the transfer method it documents, from a wired or fast
            connection, the evening of the shoot.
          </p>
          <p>
            The return trip is where many photographers lose time: download the edits, rename, resize for the MLS, and
            upload again to wherever the agent picks them up. A delivery tool that builds the MLS size for you removes
            two of those steps.
          </p>
          <ProductCallout title="Drop the finished edits into the listing's project and deliver both sizes">
            <p>
              Upload the edited set to the project and the agent gets a branded gallery with full-size and MLS-size
              (2048px) downloads, optionally unlocked when the invoice is paid. Small fixes can be made in the built-in
              editor without another round trip. See{" "}
              <SiteLink href="/photo-video-delivery-software">photo and video delivery software</SiteLink>.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "pricing-editing-in",
      title: "How do you price packages to cover editing costs?",
      tocLabel: "Pricing it in",
      body: (ctx) => (
        <>
          <p>
            Treat editing like any direct cost: add it per listing, then add your margin on top. The formula is simple:
          </p>
          <p>
            <strong>Package price = (photos × editing rate) + other direct costs + your time + margin.</strong>
          </p>
          <p>
            With 25 photos at $2 each, editing adds $50 to every listing. Price that into the package, not as a
            line item the agent can question. If you offer twilight or <BlogLink slug="virtual-staging-for-real-estate-photographers">virtual staging</BlogLink>, price them as add-ons that
            cover the service&apos;s per-image fee with room to spare. Our{" "}
            <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink>{" "}
            walks through package math, and the{" "}
            <SiteLink href="/tools/real-estate-photography-pricing-calculator">real estate photography pricing calculator</SiteLink>{" "}
            builds a quote from your own numbers.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Deliver your next outsourced edit set with a pay-to-download link"
            body={
              <>
                Upload the finished photos to the listing&apos;s project, and the agent gets full-size and MLS-size
                downloads that unlock when the invoice is paid.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How much does it cost to outsource real estate photo editing?",
      answerText:
        "On official pricing pages checked December 16, 2026: Imagen lists $0.32 per photo, Fotello $0.50 per photo pay as you go, PhotoUp 1 to 1.5 credits per photo at $1.10 to $1.50 a credit, and BoxBrownie $2 per image enhancement. Twilight, staging and item removal cost extra.",
      answer: (
        <p>
          On official pricing pages checked December 16, 2026: Imagen lists $0.32 per photo, Fotello $0.50 per photo
          pay as you go, PhotoUp 1 to 1.5 credits per photo at $1.10 to $1.50 a credit, and BoxBrownie $2 per image
          enhancement. Twilight, staging and item removal cost extra.
        </p>
      ),
    },
    {
      question: "How long do real estate photo editing services take?",
      answerText:
        "BoxBrownie guarantees completion within 24 hours and PhotoUp lists 24-hour standard delivery. Fotello says human revisions are handled within 6 hours. AI services are often faster, but test with a real listing before promising agents a time.",
      answer: (
        <p>
          BoxBrownie guarantees completion within 24 hours and PhotoUp lists 24-hour standard delivery. Fotello says
          human revisions are handled within 6 hours. AI services are often faster, but test with a real listing before
          promising agents a time.
        </p>
      ),
    },
    {
      question: "Should I send RAW files or JPEGs to my editor?",
      answerText:
        "Send RAW files when the service accepts them, because they hold more highlight and color detail for window pulls and color correction. Check the service's upload page for accepted formats and size limits, and send every bracket rather than a culled set.",
      answer: (
        <p>
          Send RAW files when the service accepts them, because they hold more highlight and color detail for window
          pulls and color correction. Check the service&apos;s upload page for accepted formats and size limits, and
          send every bracket rather than a culled set.
        </p>
      ),
    },
    {
      question: "Is AI editing or a human editor better for real estate photos?",
      answerText:
        "AI editing costs less per photo and is often faster; human editors handle unusual rooms, flambient blends and specific instructions more reliably. Many photographers use AI for standard listings and a human editor or their own editing for luxury and twilight work.",
      answer: (
        <p>
          AI editing costs less per photo and is often faster; human editors handle unusual rooms, <BlogLink slug="flambient-photography">flambient blends</BlogLink> and
          specific instructions more reliably. Many photographers use AI for standard listings and a human editor or
          their own editing for luxury and twilight work.
        </p>
      ),
    },
    {
      question: "Should I tell agents I outsource editing?",
      answerText:
        "That's your call; agents mostly care about consistency and turnaround. What you deliver is your responsibility either way, so review every set and keep the style consistent with your portfolio.",
      answer: (
        <p>
          That&apos;s your call; agents mostly care about consistency and turnaround. What you deliver is
          your responsibility either way, so review every set and keep the style consistent with your portfolio.
        </p>
      ),
    },
  ],
  related: ["best-real-estate-photo-editing-software", "hdr-real-estate-photography", "real-estate-photography-pricing-guide"],
  cta: {
    title: "Upload the edits once, and let the agent pay and download.",
    body: "Drop the finished set into the listing's project, make small fixes in the built-in editor, and deliver full-size and MLS-size photos in a branded gallery that can unlock when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  No,
  PickGrid,
  SiteLink,
  ToolCard,
  Yes,
} from "@/components/blog/article-parts";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";

// Official pricing and product pages (checked December 16, 2026).
const ADOBE_PLANS = "https://www.adobe.com/products/photoshop-lightroom/plans.html";
const ADOBE_HDR_MERGE =
  "https://helpx.adobe.com/lightroom-classic/desktop/process-and-develop-photos/hdr-photo-merge.html";
const PHOTOMATIX = "https://www.hdrsoft.com/";
const AUTOHDR_PRICING = "https://www.autohdr.com/pricing";
const AUTOHDR_HOME = "https://www.autohdr.com/";
const IMAGEN_RE = "https://imagen-ai.com/real-estate/";
const FOTELLO_PRICING = "https://www.fotello.co/pricing";
const BOXBROWNIE_PRICING = "https://www.boxbrownie.com/pricing";
const BOXBROWNIE_ENHANCE = "https://www.boxbrownie.com/image-enhancement";

export const article: BlogArticle = {
  slug: "best-real-estate-photo-editing-software",
  title: "Best Real Estate Photo Editing Software: 7 Editors and AI Services Compared (2027)",
  seoTitle: "Best Real Estate Photo Editing Software (2027): 7 Compared",
  description:
    "Lightroom Classic starts at $11.99/mo and BoxBrownie charges $2 an image. Compare 7 editors and AI services by price, HDR merging and where each falls short.",
  excerpt:
    "The best real estate photo editing software depends on how much of the edit you want to do yourself. We compare Lightroom Classic, Photomatix, AutoHDR, Imagen, Fotello, BoxBrownie and the ShootPortal editor with prices from each official page, a cost-per-listing table, and plain notes on where each one falls short.",
  category: "software-comparisons",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "best real estate photo editing software",
  secondaryKeywords: [
    "real estate photo editing software",
    "real estate photo editing app",
    "ai real estate photo editing",
    "hdr software for real estate photography",
    "lightroom vs photomatix real estate",
    "autohdr vs imagen",
    "boxbrownie alternatives",
    "real estate photo editor online",
  ],
  readingMinutes: 13,
  cover: {
    variant: "layers",
    tint: "teal",
    label: "7 Editors Compared",
    alt: "Illustration of stacked photo layers representing bracketed exposures being merged, on a teal background",
  },
  disclosure: true,
  quickAnswer: {
    heading: "Quick answer",
    points: [
      <>
        <strong>Most control:</strong> Adobe Lightroom Classic for RAW editing and HDR merges, plus Photoshop for
        flambient blends. Adobe lists the Lightroom plan at $11.99/mo and the Photography plan with Photoshop at
        $19.99/mo, both annual billed monthly.
      </>,
      <>
        <strong>Least of your time:</strong> AI services (AutoHDR, Imagen, Fotello) or a human service (BoxBrownie at
        $2 per image enhancement, with a 24-hour guarantee).
      </>,
      <>
        <strong>Dedicated HDR merging:</strong> Photomatix Pro, a $99 one-time purchase with real estate interior
        presets.
      </>,
      <>
        <strong>Edit where you deliver:</strong> the ShootPortal editor (our product) opens RAW files, merges 2 to 9
        brackets and saves to the listing&apos;s project. It has no layers and no AI sky replacement or object removal.
      </>,
    ],
  },
  intro: (ctx) => (
    <>
      <p>
        The <strong>best real estate photo editing software</strong> is Adobe Lightroom Classic if you want full control
        over every RAW file, and an AI or human editing service if you would rather pay per photo than spend your
        evenings editing. Which one is right depends on your volume, your style and how much your time is worth.
      </p>
      <p>
        This guide compares seven options across three types: desktop software (Lightroom Classic with Photoshop,
        Photomatix), AI editing services (AutoHDR, Imagen, Fotello), a done-for-you service (BoxBrownie), and the
        browser editor built into ShootPortal, which is our product. Every price comes from the vendor&apos;s official
        page, checked December 16, 2026, and each review says where the tool falls short.
      </p>
      <p>
        If you are still learning the shooting side, start with{" "}
        <BlogLink slug="hdr-real-estate-photography">HDR real estate photography</BlogLink>; good brackets matter more
        than any editor.
        {ctx.trialDays > 0 ? <> You can try the ShootPortal editor on a real listing with a {ctx.trialDays}-day free trial.</> : null}
      </p>
    </>
  ),
  sections: [
    {
      id: "what-to-look-for",
      title: "What should real estate photo editing software do?",
      tocLabel: "What to look for",
      body: () => (
        <>
          <p>
            Listing photos have a narrow set of problems, and the same ones show up in every house. Judge any editor or
            service by how well, how fast and how consistently it handles these:
          </p>
          <ul>
            <li>
              <strong>Merging brackets.</strong> Combining 3 to 7 exposures so the room and the view both read. This is
              the core of HDR work.
            </li>
            <li>
              <strong><BlogLink slug="window-pull-photoshop">Window pulls.</BlogLink></strong> A clean view through the glass instead of a white or gray rectangle. The
              glossary explains a <SiteLink href="/glossary#window-pull">window pull</SiteLink>.
            </li>
            <li>
              <strong>Straight verticals.</strong> Walls and door frames that don&apos;t lean, which buyers notice even
              when they can&apos;t say why.
            </li>
            <li>
              <strong>Neutral color.</strong> White walls that look white, without the green or yellow cast from lawns,
              floors and paint.
            </li>
            <li>
              <strong>Batch consistency.</strong> Thirty photos that look like the same house on the same day.
            </li>
            <li>
              <strong>Turnaround and cost per listing.</strong> Agents expect photos fast, and editing is often the
              biggest variable cost in a package.
            </li>
          </ul>
          <p>
            Extras such as virtual twilight, sky replacement, virtual staging and object removal matter for some
            markets. Remember that MLSs <BlogLink slug="mls-photo-rules">restrict altered images</BlogLink>: some require a label on virtually staged photos, so
            check your MLS before you sell those edits.
          </p>
        </>
      ),
    },
    {
      id: "comparison-table",
      title: "Real estate photo editing software compared",
      tocLabel: "Comparison table",
      body: (ctx) => (
        <>
          <p>
            Entry prices are the lowest paid or free tier listed on each official page. &quot;Not stated&quot; means we
            couldn&apos;t confirm it on the vendor&apos;s site.
          </p>
          <ComparisonTable
            caption="Real estate photo editing software and services compared"
            columns={["Tool", "Type", "Entry price", "Merges brackets", "Who does the editing", "Works from RAW data"]}
            rows={[
              ["Lightroom Classic (+ Photoshop)", "Desktop software", "$11.99/mo; $19.99/mo with Photoshop", <Yes key="l1">Merges to a DNG</Yes>, "You", <Yes key="l2" />],
              ["Photomatix Pro", "Desktop software", "$99 one-time", <Yes key="p1">Real estate presets</Yes>, "You", "Not stated"],
              ["AutoHDR", "AI service", "Free 10 credits/mo; Standard $265/mo for 500 credits", <Yes key="a1" />, "AI", "Not stated"],
              ["Imagen (real estate)", "AI service, browser", "$0.32 per photo; 100 free edits", <Yes key="i1" />, "AI", "Not stated"],
              ["Fotello", "AI service with human revisions", "Free plan; $0.50 per photo pay as you go", <Yes key="f1">Auto-bracketing</Yes>, "AI, human revisions", "Not stated"],
              ["BoxBrownie", "Human editing service", "$2 per image enhancement", <Yes key="b1">HDR bracketing included</Yes>, "Their editors", "Not stated"],
              [
                "ShootPortal editor",
                "Browser editor in a delivery platform",
                ctx.studioMonthly ? `Included in ${ctx.studioMonthly}/mo plan` : "Included in the plan",
                <Yes key="s1">2 to 9 brackets</Yes>,
                "You",
                <No key="s2">Edits the JPEG inside the RAW</No>,
              ],
            ]}
            note={
              <>
                Prices checked on each official page on December 16, 2026; links are in the reviews below. Adobe prices
                are for annual plans billed monthly. AutoHDR doesn&apos;t say on its pricing page how many credits one
                image uses. &quot;Works from RAW data&quot; means developing the camera&apos;s sensor data rather than an
                embedded preview; the services&apos; pricing pages don&apos;t document how they process RAW files.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "tools-reviewed",
      title: "The 7 real estate photo editors, reviewed",
      tocLabel: "The 7 editors",
      body: (ctx) => (
        <>
          <p>
            They&apos;re grouped by who does the work: you, an AI, or a person. ShootPortal is last because it&apos;s
            our product and the narrowest editor here; it&apos;s built for editing where you deliver, not for replacing
            Lightroom.
          </p>

          <ToolCard
            id="tool-lightroom"
            name="Adobe Lightroom Classic (with Photoshop)"
            url={ADOBE_PLANS}
            tagline="The standard desktop RAW editor, with Photoshop for blending and retouching"
            pricing={
              <>
                Lightroom plan $11.99/mo (includes Lightroom Classic, 1TB) or Photography plan $19.99/mo (adds
                Photoshop), both annual billed monthly. <Ext href={ADOBE_PLANS}>Official pricing</Ext>
              </>
            }
            bestFor="Photographers who want full control of the RAW file, a signature style, and the option of flambient blends."
            pros={[
              "A full RAW pipeline: highlights, white balance and noise from the sensor data",
              "HDR merge saves a DNG you can keep editing like a RAW file",
              "Presets and sync settings for batch consistency",
              "Photoshop layers and masks for flambient blends and window pulls",
            ]}
            cons={[
              "Every minute of editing is your time",
              "A real learning curve, especially Photoshop blending",
              "Delivery is a separate step: export, then upload somewhere else",
            ]}
          >
            <p>
              Adobe&apos;s <Ext href={ADOBE_HDR_MERGE}>HDR photo merge help page</Ext> describes the merge: automatic
              alignment, optional auto tone, a deghost setting and a DNG output. That DNG is the main reason many
              photographers stay with Lightroom: the merged file keeps the latitude of a RAW. For the full workflow, see{" "}
              <BlogLink slug="how-to-edit-real-estate-photos-lightroom">how to edit real estate photos in Lightroom</BlogLink>.
              For flambient, you&apos;ll blend flash and ambient frames on layers in Photoshop; our guide to{" "}
              <BlogLink slug="flambient-photography">flambient photography</BlogLink> covers the method.
            </p>
          </ToolCard>

          <ToolCard
            id="tool-photomatix"
            name="Photomatix Pro"
            url={PHOTOMATIX}
            tagline="A dedicated HDR merging program with real estate presets"
            pricing={
              <>
                $99 one-time purchase; HDR Merge Batch Plugin for Lightroom $69. Free trial.{" "}
                <Ext href={PHOTOMATIX}>Official site</Ext>
              </>
            }
            bestFor="Photographers who merge a lot of brackets and want a one-time purchase instead of a subscription for that step."
            pros={[
              "Presets designed for real estate interiors",
              "Batch HDR merge for a whole listing",
              "One-time price, with a Lightroom batch plugin",
            ]}
            cons={[
              "Merging only: you still need a finishing editor for color, verticals and retouching",
              "Pushing the presets too far produces the overcooked HDR look agents dislike",
            ]}
          />

          <ToolCard
            id="tool-autohdr"
            name="AutoHDR"
            url={AUTOHDR_PRICING}
            tagline="AI editing that groups brackets and returns finished listing photos"
            pricing={
              <>
                Free plan with 10 credits a month (extra credits $0.80); Standard $265/mo for 500 credits ($0.53 each);
                Enterprise $960/mo for 2,000 credits ($0.48 each). Unused paid credits roll over.{" "}
                <Ext href={AUTOHDR_PRICING}>Official pricing</Ext>
              </>
            }
            bestFor="Higher-volume shooters who want finished photos without editing and are happy with an AI look."
            pros={[
              "Its site lists HDR editing, sky replacement, TV screen and fireplace replacement, sign removal, grass greening and twilight conversion",
              "Pricing says you only pay for what you download",
              "A free plan to test on real shoots",
            ]}
            cons={[
              "The pricing page doesn't say how many credits one image uses",
              "Paid plans are monthly commitments sized for volume",
              "AI results still need a review before the agent sees them",
            ]}
          >
            <p>
              Features above are from the <Ext href={AUTOHDR_HOME}>AutoHDR homepage</Ext>. Test it with your hardest
              rooms (bright windows, strong color casts) before committing to a plan.
            </p>
          </ToolCard>

          <ToolCard
            id="tool-imagen"
            name="Imagen (real estate)"
            url={IMAGEN_RE}
            tagline="Pay-per-photo AI editing in the browser"
            pricing={
              <>
                $0.32 per photo, pay as you go, billed monthly; 100 free photo edits at signup; volume pricing for
                25,000+ photos a year. <Ext href={IMAGEN_RE}>Official real estate page</Ext>
              </>
            }
            bestFor="Photographers who want low per-photo AI editing with no monthly commitment."
            pros={[
              "Runs in the browser, nothing to install",
              "Lists HDR merge, window pull, perspective correction and sky replacement",
              "Low per-photo price with no subscription",
            ]}
            cons={[
              "Imagen for Real Estate is a separate product from its Lightroom-focused subscription",
              "The page doesn't say how bracket sets are counted against the per-photo price",
            ]}
          />

          <ToolCard
            id="tool-fotello"
            name="Fotello"
            url={FOTELLO_PRICING}
            tagline="AI listing edits with human revisions, priced per listing or per photo"
            pricing={
              <>
                Free plan (up to 30 photos per listing, Fotello branding); Essential $16 and Ultimate $18 per listing,
                billed monthly based on 75 listings; pay as you go $0.50 per photo, $1 per twilight or staging creation.{" "}
                <Ext href={FOTELLO_PRICING}>Official pricing</Ext>
              </>
            }
            bestFor="Photographers who want AI speed but a person to fix the misses."
            pros={[
              "Accepts bracketed, flambient and ambient shots",
              "Human revisions, handled within 6 hours according to its pricing page",
              "Twilight and virtual staging priced per creation",
            ]}
            cons={[
              "Per-listing plans are sized for 75 listings a month",
              "The Free plan adds Fotello branding",
            ]}
          />

          <ToolCard
            id="tool-boxbrownie"
            name="BoxBrownie"
            url={BOXBROWNIE_PRICING}
            tagline="A done-for-you editing service with fixed per-image prices"
            pricing={
              <>
                Image enhancement $2 per image; day to dusk $5; virtual staging $30; item removal $10 (minor edits $5).{" "}
                <Ext href={BOXBROWNIE_PRICING}>Official pricing</Ext>
              </>
            }
            bestFor="Photographers who want people, not an algorithm, editing every image, with a predictable price."
            pros={[
              "HDR bracketing with window replacement is included in image enhancement",
              "A 24-hour completion guarantee",
              "One vendor for enhancement, twilight, staging and removals",
            ]}
            cons={[
              "Costs more per image than the AI services",
              "You still review every image, and fixes cost time",
            ]}
          >
            <p>
              The bracket and turnaround details are from BoxBrownie&apos;s{" "}
              <Ext href={BOXBROWNIE_ENHANCE}>image enhancement page</Ext>. Handing editing off works best with a clear
              brief; our guide to{" "}
              <BlogLink slug="outsourcing-real-estate-photo-editing">outsourcing real estate photo editing</BlogLink>{" "}
              covers what to send and how to check what comes back.
            </p>
          </ToolCard>

          <ToolCard
            id="tool-shootportal"
            name="ShootPortal photo editor"
            url="/real-estate-photo-editor"
            isShootPortal
            tagline="A browser editor inside the project you deliver from (our product)"
            pricing={
              ctx.studioMonthly ? (
                <>
                  Included in the {ctx.studioMonthly}/month plan with booking, delivery and payments; no per-photo fee.
                  {ctx.trialDays > 0 ? <> {ctx.trialDays}-day free trial, no card.</> : null}
                </>
              ) : (
                <>
                  Included in the plan. See <SiteLink href="/pricing">current pricing</SiteLink>.
                </>
              )
            }
            bestFor="Photographers who edit their own listings and want to skip the export and re-upload before delivery."
            pros={[
              "Opens 38 RAW formats, including drone DNGs; the RAW original is kept",
              "Merges 2 to 9 brackets with auto-align and deghosting, on your computer",
              "Copy one photo's adjustments to a whole folder of up to 200 photos",
              "Saving updates the photo the client previews, pays for and downloads",
            ]}
            cons={[
              "Edits the full-size JPEG stored inside each RAW file, not the sensor data; RAW brackets merge from those JPEGs",
              "No layers, so no flambient blending; no AI sky replacement, virtual staging or object removal; no HEIC",
            ]}
          />
        </>
      ),
    },
    {
      id: "cost-per-listing",
      title: "How much does editing a listing cost with each option?",
      tocLabel: "Cost per listing",
      body: () => (
        <>
          <p>
            Per-photo prices are easier to compare once you multiply them out. The table uses a 25-photo listing and
            the lowest listed rate that doesn&apos;t require a volume commitment. It&apos;s arithmetic on published
            prices, not a quote.
          </p>
          <ComparisonTable
            caption="Editing cost for a 25-photo listing, from published prices (December 16, 2026)"
            columns={["Option", "Published rate", "25 photos", "Your editing time"]}
            rows={[
              ["BoxBrownie", "$2 per image enhancement", "$50", "Review only"],
              ["Fotello (pay as you go)", "$0.50 per photo", "$12.50", "Review only"],
              ["AutoHDR (Standard)", "$0.53 per credit", "$13.25 if one credit per image", "Review only"],
              ["Imagen (real estate)", "$0.32 per photo", "$8", "Review only"],
              ["Photomatix Pro", "$99 once", "Spread across every listing", "Full edit"],
              ["Lightroom Classic", "$11.99 to $19.99 a month", "Spread across the month", "Full edit"],
              ["ShootPortal editor", "Included in the plan", "No per-photo cost", "Full edit"],
            ]}
            note="Assumes 25 finished photos and one charge per finished photo. Services may count bracket sets, twilight or staging differently, so check each pricing page against how you shoot. AutoHDR doesn't state credits per image on its pricing page."
          />
          <p>
            The gap between $8 and $50 a listing is smaller than it looks next to your own time. If editing a listing
            takes you two hours, the real question is what those two hours are worth in shooting or selling. Our{" "}
            <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink>{" "}
            shows how to build editing into your package price either way.
          </p>
        </>
      ),
    },
    {
      id: "shootportal-editor",
      title: "Where does the ShootPortal editor fit, and where doesn't it?",
      tocLabel: "Where ShootPortal fits",
      body: (ctx) => (
        <>
          <p>
            The ShootPortal editor solves one specific problem: the round trip of exporting from an editor, uploading to
            a delivery tool and sending a link. Photos are uploaded to the listing&apos;s project, edited there, and the
            saved version is what the agent previews, pays for and downloads.
          </p>
          <ProductCallout title="Merge the brackets, edit the set and deliver from the same project">
            <p>
              Select 2 to 9 brackets in the filmstrip and choose HDR Merge: the frames are aligned, blended and saved
              next to the originals, which aren&apos;t changed. Get one photo right with Auto and the light controls,
              then paste the adjustments to the folder. The <SiteLink href="/real-estate-photo-editor">real estate photo editor</SiteLink>{" "}
              keeps the original plus the 5 most recent edits.
            </p>
          </ProductCallout>
          <Callout tone="note" title="What the ShootPortal editor doesn't do">
            <p>
              It edits the full-size JPEG the camera stores inside each RAW file, not the raw sensor data, so RAW
              brackets merge from those JPEGs. For heavy highlight recovery, Lightroom&apos;s DNG merge holds more
              detail. It has no layers (so no flambient blending), no <BlogLink slug="sky-replacement-real-estate">AI sky replacement</BlogLink>, virtual staging or object
              removal, and it doesn&apos;t open HEIC files. If you need any of those, pair it with Lightroom or a
              service and upload the finished files to the project.
            </p>
          </Callout>
          <p>
            That pairing is common: shoot, send brackets to a service, upload the finished set to the project, and use
            the editor for small fixes before delivery. Either way, the agent gets full-size and MLS-size downloads
            {ctx.trialDays > 0 ? <>, and you can test the whole loop during the {ctx.trialDays}-day trial</> : null}.
          </p>
        </>
      ),
    },
    {
      id: "how-to-choose",
      title: "Which real estate photo editing software should you choose?",
      tocLabel: "How to choose",
      body: () => (
        <>
          <p>
            Start with one question: do you want to edit, or do you want edited photos? Then match the tool to your
            volume.
          </p>
          <PickGrid
            items={[
              {
                who: "You're building a signature style",
                pick: "Lightroom Classic + Photoshop",
                why: "Full RAW control, DNG merges, and layers for flambient and window pulls.",
              },
              {
                who: "You merge many brackets and dislike subscriptions",
                pick: "Photomatix Pro",
                why: "A one-time purchase with real estate presets and batch merging; finish in your editor of choice.",
              },
              {
                who: "You want finished photos at the lowest per-photo cost",
                pick: "Imagen, Fotello or AutoHDR",
                why: "AI editing priced from $0.32 to about $0.53 a photo; test each on your hardest rooms first.",
              },
              {
                who: "You want a person editing every image",
                pick: "BoxBrownie",
                why: "$2 an image with HDR bracketing included and a 24-hour guarantee.",
              },
              {
                who: "You edit your own listings and deliver online",
                pick: "ShootPortal editor",
                why: "HDR merge, batch edits and delivery in one project; pair it with Lightroom or a service for what it doesn't do.",
              },
            ]}
          />
          <p>
            Whatever you choose, test with the same three rooms: a kitchen with a bright window, a room with a strong
            color cast, and a dark bathroom. Those expose the differences faster than any feature list.
          </p>
        </>
      ),
    },
    {
      id: "verdict",
      title: "Our verdict",
      body: (ctx) => (
        <>
          <p>
            For control and quality, Lightroom Classic (with Photoshop for flambient) is still the reference, and it
            costs your time. For volume, the AI services have made per-photo editing cheap enough that the deciding
            factors are consistency and how often you have to fix their output. BoxBrownie remains the simple choice
            when you want a person on every image. The ShootPortal editor is the right fit when you do your own
            everyday edits and want them to land straight in the agent&apos;s gallery.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Merge your next listing's brackets and deliver it from one project"
            body={
              <>
                Upload the shoot, merge the brackets in the browser, copy your edit to the set, and send the agent a
                branded gallery with full-size and MLS-size downloads.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best software for editing real estate photos?",
      answerText:
        "Adobe Lightroom Classic is the most common choice when you edit yourself, because it develops RAW files and merges HDR brackets into an editable DNG; add Photoshop for flambient blends. If you'd rather not edit, AI services such as Imagen, Fotello and AutoHDR or a human service such as BoxBrownie return finished photos for a per-photo fee.",
      answer: (
        <p>
          Adobe Lightroom Classic is the most common choice when you edit yourself, because it develops RAW files and
          merges HDR brackets into an editable DNG; add Photoshop for flambient blends. If you&apos;d rather not edit,
          AI services such as Imagen, Fotello and AutoHDR or a human service such as BoxBrownie return finished photos
          for a per-photo fee.
        </p>
      ),
    },
    {
      question: "Is AI real estate photo editing good enough for listings?",
      answerText:
        "For many standard listings, yes, which is why per-photo AI services have grown. Check every set before delivery: AI can miss color casts, leave gray windows or straighten the wrong line. Test a service on your hardest rooms before moving all your editing to it.",
      answer: (
        <p>
          For many standard listings, yes, which is why per-photo AI services have grown. Check every set before
          delivery: AI can miss color casts, leave gray windows or straighten the wrong line. Test a service on your
          hardest rooms before moving all your editing to it.
        </p>
      ),
    },
    {
      question: "Is Photomatix better than Lightroom for real estate HDR?",
      answerText:
        "Photomatix is a dedicated merging tool with real estate interior presets and batch merging, sold for $99 once. Lightroom Classic merges to a DNG and also handles the rest of the edit. Many photographers use Photomatix for the merge and Lightroom or another editor to finish.",
      answer: (
        <p>
          Photomatix is a dedicated merging tool with real estate interior presets and batch merging, sold for $99
          once. Lightroom Classic merges to a DNG and also handles the rest of the edit. Many photographers use
          Photomatix for the merge and Lightroom or another editor to finish.
        </p>
      ),
    },
    {
      question: "Can ShootPortal's editor replace Lightroom?",
      answerText:
        "Not for everyone. It opens 38 RAW formats by editing the full-size JPEG stored inside each file, merges 2 to 9 brackets, batch-applies adjustments and saves straight to the project you deliver from. It has no layers, no AI sky replacement, virtual staging or object removal, and no HEIC support, so keep Lightroom or a service for those jobs.",
      answer: (
        <p>
          Not for everyone. It opens 38 RAW formats by editing the full-size JPEG stored inside each file, merges
          2 to 9 brackets, batch-applies adjustments and saves straight to the project you deliver from. It has no
          layers, no AI sky replacement, virtual staging or object removal, and no HEIC support, so keep Lightroom or a
          service for those jobs.
        </p>
      ),
    },
    {
      question: "How much does real estate photo editing cost per image?",
      answerText:
        "On official pages checked December 16, 2026: Imagen lists $0.32 per photo, Fotello $0.50 per photo pay as you go, AutoHDR $0.53 per credit on its Standard plan, and BoxBrownie $2 per image enhancement. Desktop software has no per-image fee but costs your editing time.",
      answer: (
        <p>
          On official pages checked December 16, 2026: Imagen lists $0.32 per photo, Fotello $0.50 per photo pay as you
          go, AutoHDR $0.53 per credit on its Standard plan, and BoxBrownie $2 per image enhancement. Desktop software
          has no per-image fee but costs your editing time.
        </p>
      ),
    },
  ],
  related: ["outsourcing-real-estate-photo-editing", "hdr-real-estate-photography", "how-to-edit-real-estate-photos-lightroom"],
  cta: {
    title: "Edit where you deliver, and get paid before the download.",
    body: "Open RAW files, merge HDR brackets and batch-apply your edit in the browser, then deliver full-size and MLS-size photos in a branded gallery that can unlock when the agent pays.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

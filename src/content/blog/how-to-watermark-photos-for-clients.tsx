import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { TwoSidedScreens } from "@/components/blog/app-screen";

const LR_WATERMARK_EDITOR = "https://helpx.adobe.com/lightroom-classic/desktop/workspace/using-watermark-editor.html";
const LR_EXPORT = "https://helpx.adobe.com/lightroom-classic/help/export-files-disk-or-cd.html";
const LR_MOBILE_WATERMARK = "https://helpx.adobe.com/lightroom/mobile/share-save-and-export/add-watermarks-to-photos.html";
const PS_OPACITY =
  "https://helpx.adobe.com/photoshop/desktop/create-manage-layers/apply-layer-effects/set-layer-opacity-and-blending-modes.html";
const PS_BATCH = "https://helpx.adobe.com/photoshop/desktop/automate-tasks/process-a-batch-of-files/batch-process-files.html";
const CRMLS_FAQ = "https://kb.crmls.org/wp-content/uploads/2019/04/2026_Photographs_and_Media_FAQs.pdf";
const ARMLS_PHOTO_RULES = "https://armls.com/all-about-armls-photo-rules";
const RECOLORADO_PHOTOS = "https://recolorado.com/faqs-photos/";

export const article: BlogArticle = {
  slug: "how-to-watermark-photos-for-clients",
  title: "How to Watermark Photos for Clients (and When Not To)",
  seoTitle: "How to Watermark Photos: Lightroom, Photoshop and MLS Rules",
  description:
    "Lightroom Classic adds a watermark on export from Edit > Edit Watermarks; Photoshop uses a low-opacity layer. See settings, placement and MLS rules to follow.",
  excerpt:
    "How to watermark photos in Lightroom Classic and Photoshop, where to place the mark and how strong to make it, why listing photos for the MLS should never carry one, and two alternatives that protect your work without spoiling it: low-resolution previews and pay-to-download delivery.",
  category: "media-delivery",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "how to watermark photos",
  secondaryKeywords: [
    "how to watermark photos in lightroom",
    "how to watermark photos in photoshop",
    "watermark photos for clients",
    "lightroom export watermark",
    "watermark opacity",
    "should photographers watermark photos",
    "can mls photos have watermarks",
    "watermark proofs for clients",
  ],
  readingMinutes: 8,
  cover: {
    variant: "media",
    tint: "rose",
    label: "How-To Guide",
    alt: "Illustration of a photo gallery with a faint mark over the images",
  },
  quickAnswer: {
    heading: "Quick answer",
    points: [
      <>
        <strong>Lightroom Classic:</strong> build the mark in Edit &gt; Edit Watermarks (Lightroom Classic &gt; Edit
        Watermarks on a Mac), save it as a preset, then tick Watermark in the Export dialog.
      </>,
      <>
        <strong>Photoshop:</strong> put your logo or text on its own layer, lower the layer opacity, and record it as an
        action you can batch.
      </>,
      <>
        <strong>Placement:</strong> a small mark in a corner protects credit; a larger mark across the subject at low
        opacity protects proofs.
      </>,
      <>
        <strong>Don&apos;t watermark MLS photos.</strong> Many MLSs treat logos and marks as prohibited branding. Use
        low-resolution previews or downloads that unlock on payment instead.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>How to watermark photos</strong> comes down to one export setting: in Lightroom Classic you create a
        text or graphic watermark in the Watermark Editor and switch it on in the Export dialog, and in Photoshop you
        place your logo on its own layer at reduced opacity. Either way, the watermark goes on exported copies, and
        your originals stay clean.
      </p>
      <p>
        The harder question is when a watermark helps. For portfolio posts and unpaid proofs it can, but on real
        estate listing photos it usually breaks the MLS rules your agent has to follow. This guide covers the steps,
        the settings that look professional, and what to do instead when a watermark is the wrong tool.
      </p>
    </>
  ),
  sections: [
    {
      id: "lightroom",
      title: "How do you watermark photos in Lightroom Classic?",
      tocLabel: "Lightroom Classic",
      body: () => (
        <>
          <p>
            Lightroom Classic has a built-in Watermark Editor and applies the mark at export, so you never alter the
            catalog image. Adobe documents the editor in its{" "}
            <Ext href={LR_WATERMARK_EDITOR}>Lightroom Classic watermark guide</Ext>.
          </p>
          <Steps
            items={[
              {
                title: "Open the Watermark Editor",
                body: "From any module, choose Edit > Edit Watermarks on Windows, or Lightroom Classic > Edit Watermarks on a Mac.",
              },
              {
                title: "Pick text or graphic",
                body: "Choose Text and type your business name, or Graphic and pick a PNG or JPEG of your logo. A PNG with a transparent background looks cleanest. Adobe notes that OpenType fonts aren't supported for text marks.",
              },
              {
                title: "Set the effects",
                body: "Adjust opacity, size (Proportional, Fit or Fill), inset from the edges, and the anchor point, one of nine positions on the frame.",
              },
              {
                title: "Save it as a preset",
                body: "Save the settings with a clear name such as \"Proof mark, center, 20%\" and \"Credit, bottom right\" so you can switch between them.",
              },
              {
                title: "Apply it on export",
                body: (
                  <>
                    In File &gt; Export, open the Watermarking panel, tick Watermark and choose your preset. Save that
                    export as a preset too (Adobe covers export settings in its{" "}
                    <Ext href={LR_EXPORT}>export guide</Ext>).
                  </>
                ),
              },
            ]}
          />
          <p>
            In the cloud-based Lightroom app (desktop and mobile), the watermark option sits in the export and share
            settings and, as Adobe&apos;s{" "}
            <Ext href={LR_MOBILE_WATERMARK}>Lightroom watermark help</Ext> notes, applies only to exported copies.
          </p>
          <p>
            Keep two export presets side by side: one watermarked for proofs or social, and one clean for the final
            delivery. Most watermark mistakes are a clean set exported with the wrong preset, or the reverse. If you
            edit listings in Lightroom, our guide to{" "}
            <BlogLink slug="how-to-edit-real-estate-photos-lightroom">editing real estate photos in Lightroom</BlogLink>{" "}
            covers the rest of the export settings.
          </p>
        </>
      ),
    },
    {
      id: "photoshop",
      title: "How do you watermark photos in Photoshop?",
      tocLabel: "Photoshop",
      body: () => (
        <>
          <p>
            Photoshop has no single watermark button. You build the mark as a layer, then automate it with an action so
            you aren&apos;t placing it by hand on every image.
          </p>
          <Steps
            items={[
              {
                title: "Add the mark on its own layer",
                body: "Open a photo and either type your name with the Type tool or place your logo with File > Place Embedded. Keep the logo as a separate layer so you can resize it without touching the photo.",
              },
              {
                title: "Size and position it",
                body: "Use Edit > Free Transform to scale it, then move it to the corner or center you want. Align it to the canvas so it lands in the same place on every frame.",
              },
              {
                title: "Lower the opacity",
                body: (
                  <>
                    In the Layers panel, drag the layer&apos;s Opacity down until the mark reads without dominating.
                    Adobe explains opacity and blending modes in its{" "}
                    <Ext href={PS_OPACITY}>layer opacity guide</Ext>.
                  </>
                ),
              },
              {
                title: "Record it as an action",
                body: "Record the place, transform, opacity and save steps as an action, ending with Save As to a separate folder so originals aren't overwritten.",
              },
              {
                title: "Batch the whole set",
                body: (
                  <>
                    Run the action on a folder with File &gt; Automate &gt; Batch (see Adobe&apos;s{" "}
                    <Ext href={PS_BATCH}>batch processing guide</Ext>). Check the first few results before you send
                    anything.
                  </>
                ),
              },
            ]}
          />
          <p>
            Photoshop gives you more control than Lightroom, such as a mark that follows a curve or a blend mode that
            adapts to light and dark areas. For a simple corner logo, Lightroom&apos;s export preset is faster.
          </p>
        </>
      ),
    },
    {
      id: "placement-and-opacity",
      title: "Where should a watermark go, and how strong should it be?",
      tocLabel: "Placement and opacity",
      body: () => (
        <>
          <p>
            It depends on what the watermark is for. A credit mark asks to be noticed; a protection mark has to be hard
            to crop out. Treat the numbers below as starting points to test on your own images, not rules.
          </p>
          <ComparisonTable
            caption="Watermark settings by purpose"
            columns={["Purpose", "Placement", "Size", "Opacity", "Why"]}
            rows={[
              ["Credit on social or portfolio", "Bottom corner, inset from the edge", "Small, about the width of a thumb on a phone", "High; it's meant to be read", "Shows who made it without fighting the image"],
              ["Unpaid proofs", "Across the center or main subject", "Large", "Low, so the photo is still judged fairly", "A corner mark is cropped out in seconds"],
              ["Shared previews to third parties", "Center or repeated", "Medium to large", "Low to medium", "Discourages reuse before you're paid"],
              ["Final client delivery", "None", "None", "None", "The client paid for clean files"],
            ]}
          />
          <h3>Make it look professional</h3>
          <ul>
            <li>Use a simple logo or wordmark, not a script signature that gets illegible at small sizes.</li>
            <li>Use white or light gray with a soft shadow, so it reads on both dark and bright images.</li>
            <li>Keep the same size and position across a set; a mark that jumps around looks careless.</li>
            <li>Check it on a phone. Most clients will see your images on one.</li>
          </ul>
          <Callout tone="note" title="A watermark isn't a copyright notice">
            <p>
              Your work is protected by <BlogLink slug="real-estate-photo-copyright">copyright</BlogLink> whether or not it carries a mark. A watermark only signals who made it
              and makes casual reuse harder. Spell out what clients may do with the files in your <BlogLink slug="photography-contract-template">photography contract</BlogLink>, and talk to
              an attorney about licensing questions; this isn&apos;t legal advice.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "when-not-to-watermark",
      title: "When should you not watermark photos?",
      tocLabel: "When not to",
      body: () => (
        <>
          <p>
            The clearest case is real estate. Listing photos go to the MLS, and many MLSs treat logos and marks as
            branding that isn&apos;t allowed in listing media:
          </p>
          <ul>
            <li>
              <Ext href={CRMLS_FAQ}>CRMLS&apos;s Photographs and Media FAQs</Ext> treat signs, contact information,
              logos and slogans as branding.
            </li>
            <li>
              <Ext href={ARMLS_PHOTO_RULES}>ARMLS photo rules</Ext> don&apos;t allow watermarks of any kind except those
              ARMLS provides, and require a &quot;Digitally Altered&quot; label on altered photos.
            </li>
            <li>
              <Ext href={RECOLORADO_PHOTOS}>REcolorado&apos;s photo FAQ</Ext> says photos with company logos will be
              removed.
            </li>
          </ul>
          <p>
            Rules vary by MLS and change, so check your local one before every season (our <BlogLink slug="mls-photo-rules">MLS photo rules</BlogLink> guide covers branding and edits). The safe default is that{" "}
            <SiteLink href="/glossary#mls-compliant">MLS-compliant photos</SiteLink> carry no watermark, logo or contact
            details at all. If an agent uploads a watermarked set, the photos can be removed, and the agent will
            remember whose files caused it. Our guide to{" "}
            <BlogLink slug="mls-photo-size-requirements">MLS photo size requirements</BlogLink> lists the size and
            content rules for several large MLSs.
          </p>
          <p>Watermarks also tend to backfire in these cases:</p>
          <ul>
            <li>
              <strong>Final deliveries to any paying client.</strong> They paid for clean files; a mark reads as
              distrust.
            </li>
            <li>
              <strong>Commercial and brand work.</strong> The client needs files they can drop straight into ads and
              websites.
            </li>
            <li>
              <strong>Proofs for repeat clients.</strong> Agents who book every week want to check the set and move on,
              not squint through a logo.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "alternatives",
      title: "What are the alternatives to watermarking client photos?",
      tocLabel: "Alternatives",
      body: (ctx) => (
        <>
          <p>
            Most photographers who watermark proofs are really trying to solve one problem: getting paid before the
            client has usable files. Two approaches do that without spoiling the images.
          </p>
          <h3>1. Low-resolution previews</h3>
          <p>
            Export a small preview set (for example, around 1,000 pixels on the long edge at moderate JPEG quality) and
            send the full-size files after payment. The previews are fine for judging the shoot on a phone, but too
            small to print or post well. The downside is double work: two exports, two uploads and a second message.
          </p>
          <h3>2. Pay-to-download delivery</h3>
          <p>
            With <SiteLink href="/glossary#pay-to-download">pay-to-download</SiteLink>, you upload the finished files
            once. The client views everything in a gallery, but the download buttons stay locked until the invoice is
            paid, and then they open on their own. Nothing is marked, nothing is exported twice, and the agent can check
            the set the same evening. Our guide to{" "}
            <BlogLink slug="get-paid-before-delivering-real-estate-photos">getting paid before delivering real estate photos</BlogLink>{" "}
            covers deposits, policies and the email to send agents.
          </p>
          <ComparisonTable
            caption="Watermarked proofs vs low-resolution previews vs pay-to-download"
            columns={["", "Watermarked proofs", "Low-res previews", "Pay-to-download"]}
            rows={[
              ["Exports and uploads", "Two sets", "Two sets", "One set"],
              ["Client judges the real image", "Through a mark", "Small only", "Yes, in the gallery"],
              ["MLS-safe after payment", "Only once you send clean files", "Only once you send full files", "Yes, if the delivered files are clean"],
              ["Stops a screenshot", "Mostly", "Partly", "No, but a screenshot isn't the full-size file"],
              ["Works with any tool", "Yes", "Yes", "Needs a gallery or portal that locks downloads"],
            ]}
          />
          <ProductCallout title="Send your next gallery with downloads that unlock when the agent pays">
            <p>
              In ShootPortal (our product), turn on &quot;Unlock downloads after delivery&quot; and upload the finished
              set once. The agent previews everything from the project link without an account and pays by card; with
              payment automation on, a payment that clears the balance moves the project to Delivered, and full-size,
              MLS-size (2048px) and ZIP downloads unlock automatically. ShootPortal doesn&apos;t add watermarks to delivered
              photos, so the files stay clean for the MLS.
              {ctx.trialDays > 0 ? <> Try it on one shoot during the {ctx.trialDays}-day free trial.</> : null}
            </p>
          </ProductCallout>
          <Figure caption="Real ShootPortal screens: the payment settings, including Unlock downloads after delivery (left), and the client's view with media ready and a Pay Now button (right).">
            <TwoSidedScreens business="payment-settings" client="phone-portal-pay" clientLabel="What the client sees" />
          </Figure>
          <p>
            See how delivery works on the{" "}
            <SiteLink href="/photo-video-delivery-software">photo and video delivery software</SiteLink> page.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Skip the watermark: deliver clean files that unlock on payment"
            body={
              <>
                Upload one listing, turn on the download lock, and send the agent the project link. They preview
                tonight, and downloads open once the balance is paid and the project is delivered.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How do I watermark photos in Lightroom when exporting?",
      answerText:
        "Create the watermark first in Edit > Edit Watermarks (Lightroom Classic > Edit Watermarks on a Mac), choosing text or a PNG or JPEG logo and setting opacity, size, inset and anchor. Save it as a preset. Then in File > Export, open the Watermarking panel, tick Watermark and choose the preset. The watermark is applied only to the exported copies.",
      answer: (
        <p>
          Create the watermark first in Edit &gt; Edit Watermarks (Lightroom Classic &gt; Edit Watermarks on a Mac),
          choosing text or a PNG or JPEG logo and setting opacity, size, inset and anchor. Save it as a preset. Then in
          File &gt; Export, open the Watermarking panel, tick Watermark and choose the preset. The watermark is applied
          only to the exported copies.
        </p>
      ),
    },
    {
      question: "What opacity should a photo watermark be?",
      answerText:
        "It depends on the purpose. A small credit mark in a corner can be fairly opaque because it's meant to be read. A protection mark across the center of a proof should be faint enough that the client can judge the photo, but large enough that it can't be cropped out. Test on a dark and a bright image, on a phone.",
      answer: (
        <p>
          It depends on the purpose. A small credit mark in a corner can be fairly opaque because it&apos;s meant to be
          read. A protection mark across the center of a proof should be faint enough that the client can judge the
          photo, but large enough that it can&apos;t be cropped out. Test on a dark and a bright image, on a phone.
        </p>
      ),
    },
    {
      question: "Can real estate listing photos have a watermark?",
      answerText:
        "Usually not. CRMLS treats logos, slogans and contact details as branding, ARMLS allows no watermarks except its own, and REcolorado removes photos with company logos. Rules vary by MLS, so check yours, but deliver MLS photos without any watermark or logo by default.",
      answer: (
        <p>
          Usually not. CRMLS treats logos, slogans and contact details as branding, ARMLS allows no watermarks except
          its own, and REcolorado removes photos with company logos. Rules vary by MLS, so check yours, but deliver MLS
          photos without any watermark or logo by default.
        </p>
      ),
    },
    {
      question: "Should I watermark proofs before the client pays?",
      answerText:
        "You can, but it means exporting and uploading twice, and many clients find it annoying. Pay-to-download is usually smoother: the client views the finished photos in a gallery, and downloads unlock automatically when the invoice is paid. Low-resolution previews are a middle ground that works with any tool.",
      answer: (
        <p>
          You can, but it means exporting and uploading twice, and many clients find it annoying. Pay-to-download is
          usually smoother: the client views the finished photos in a gallery, and downloads unlock automatically when
          the invoice is paid. Low-resolution previews are a middle ground that works with any tool.
        </p>
      ),
    },
    {
      question: "Does ShootPortal watermark photos automatically?",
      answerText:
        "No. ShootPortal doesn't add watermarks to delivered photos. Instead, you can keep downloads locked until the project is delivered: clients preview the full set in your branded portal, and full-size, MLS-size and ZIP downloads open once it's delivered, which a payment that clears the balance can do automatically. If you want watermarked proofs, add the mark in Lightroom or Photoshop before uploading.",
      answer: (
        <p>
          No. ShootPortal doesn&apos;t add watermarks to delivered photos. Instead, you can keep downloads locked until
          the project is delivered: clients preview the full set in your branded portal, and full-size, MLS-size and
          ZIP downloads open once it&apos;s delivered, which a payment that clears the balance can do automatically. If you want watermarked proofs, add the mark in Lightroom or Photoshop before
          uploading.
        </p>
      ),
    },
  ],
  related: ["get-paid-before-delivering-real-estate-photos", "mls-photo-size-requirements", "how-to-deliver-real-estate-photos"],
  cta: {
    title: "Send a gallery that unlocks when they pay",
    body: "Clean, MLS-ready files, previews in a branded portal, and full-size, MLS-size and ZIP downloads that can open as soon as the balance is paid. No watermarks, no second upload. 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

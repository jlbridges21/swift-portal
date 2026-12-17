import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, SiteLink, Steps } from "@/components/blog/article-parts";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";

// Official MLS rules and help pages (checked December 16, 2026). Every MLS sets its own limits.
const FLEXMLS_PHOTOS = "https://help.flexmls.com/en/add-or-change-listing-photos.html";
const CRMLS_FLEX_PHOTOS = "https://kb.crmls.org/knowledgebase/flex-add-change-listing-photos/";
const CRMLS_FAQ = "https://kb.crmls.org/wp-content/uploads/2019/04/2026_Photographs_and_Media_FAQs.pdf";
const CANOPY_MATRIX = "https://support.canopymls.com/kb/article/125-matrix-images-a-guide";
const ARMLS_PHOTO_RULES = "https://armls.com/all-about-armls-photo-rules";
const MRED_PHOTOS =
  "https://mredllc.freshdesk.com/support/solutions/articles/36000379999-what-do-i-do-if-my-listing-photos-aren-t-uploading-";
const REALCOMP_PHOTOS =
  "https://realcomp.moveinmichigan.com/News-Events/Feature-2025/July-2025/Important-Photo-Upload-Guidelines-for-Add-Edit-Users";
const RECOLORADO_PHOTOS = "https://recolorado.com/faqs-photos/";
const BALDWIN_MLS = "https://support.perchwell.com/baldwin/en/articles/14710094-top-compliance-questions";
const STELLAR_PHOTO_RULES = "https://stellarmls.com/photorules";

export const article: BlogArticle = {
  slug: "mls-photo-size-requirements",
  title: "MLS Photo Size Requirements: File Size, Pixels and Photo Limits by MLS",
  seoTitle: "MLS Photo Size Requirements: Limits From 8 MLSs",
  description:
    "MLS photo limits vary: MRED caps files at 3 MB, Canopy at 6 MB and Flexmls at 15 MB. Compare 8 MLSs' published rules and get a safe default export setting.",
  excerpt:
    "There is no single MLS photo size requirement. We compare the published file-size caps, pixel limits, photo counts and content rules of eight MLSs and the Flexmls platform, then give a practical default export (2048 px on the long edge, JPEG, under 3 MB) and how to confirm your own MLS's rules.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "mls photo size requirements",
  secondaryKeywords: [
    "mls photo size",
    "mls photo dimensions",
    "mls photo file size limit",
    "best size for mls photos",
    "mls photo requirements",
    "how to resize photos for mls",
    "mls max photo size mb",
  ],
  readingMinutes: 8,
  cover: {
    variant: "bigfile",
    tint: "indigo",
    label: "Size Guide",
    alt: "Illustration of a large photo file being sized down to fit a limit, on an indigo background",
  },
  quickAnswer: {
    heading: "What size should MLS photos be?",
    points: [
      <>
        <strong>Every MLS sets its own limits.</strong> Published file-size caps we found range from 3 MB (MRED) to
        20 MB (Realcomp).
      </>,
      <>
        <strong>Pixel limits vary too:</strong> Flexmls accepts up to 3000 x 2000 pixels, Canopy MLS up to 3000 x 3000
        and recommends at least 2048 x 1536.
      </>,
      <>
        <strong>A practical default:</strong> JPEG, sRGB, 2048 pixels on the long edge, under 3 MB. It fits every
        published limit in this guide, but check your MLS.
      </>,
      <>
        <strong>Content rules matter as much as size:</strong> no branding, signs or contact details, and labels on
        altered or virtually staged photos where required.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        There are no universal <strong>MLS photo size requirements</strong>: each MLS sets its own maximum file size,
        pixel dimensions and photo count. Among the MLS help pages we checked, file-size caps range from 3 MB to 20 MB
        per photo, and a JPEG 2048 pixels on its long edge and under 3 MB fits every published limit we found.
      </p>
      <p>
        Below is a table of published rules from eight MLSs plus the Flexmls platform, all checked December 16, 2026,
        followed by a safe default export, the content rules that get photos removed, and how to confirm your own
        MLS&apos;s limits. Treat the default as a starting point, not a rule.
      </p>
    </>
  ),
  sections: [
    {
      id: "why-requirements-vary",
      title: "Why do MLS photo size requirements vary?",
      tocLabel: "Why they vary",
      body: () => (
        <>
          <p>
            Each MLS writes its own rules and picks its own listing software. The software sets the technical limits,
            and the MLS can narrow them. Flexmls, used by many MLSs, puts it
            plainly on its help page:{" "}
            <Ext href={FLEXMLS_PHOTOS}>the maximum number of photos per listing is set by your MLS</Ext>.
          </p>
          <p>
            Three limits apply to every upload: the file size in megabytes, the pixel dimensions, and the number of
            photos per listing. Some MLSs also resize every photo on upload, which is why a recommended minimum
            exists: a photo smaller than the MLS&apos;s display size can show up soft or padded.
          </p>
          <p>
            The glossary entry on <SiteLink href="/glossary#mls-compliant">MLS-compliant photos</SiteLink> summarizes
            size, count and content rules in one place.
          </p>
        </>
      ),
    },
    {
      id: "mls-table",
      title: "MLS photo size requirements by MLS",
      tocLabel: "Requirements by MLS",
      body: () => (
        <>
          <p>
            These are the limits each MLS or its software vendor publishes. &quot;Not stated&quot; means the page we
            checked doesn&apos;t give that limit, not that there isn&apos;t one.
          </p>
          <ComparisonTable
            caption="Published MLS photo limits (checked December 16, 2026)"
            columns={["MLS (region)", "Max file size", "Pixel dimensions", "Photos per listing", "Content rules noted", "Source"]}
            rows={[
              [
                "MRED (Chicago area)",
                "3 MB",
                "1920 x 1080 recommended; up to 3840 x 2160 accepted and resized",
                "Not stated (up to 50 per upload batch)",
                "JPEG preferred; HEIC and PDF not accepted",
                <Ext key="mred" href={MRED_PHOTOS}>MRED support</Ext>,
              ],
              [
                "Canopy MLS (Carolinas, Matrix)",
                "6 MB",
                "2048 x 1536 recommended minimum; 3000 x 3000 maximum",
                "48",
                "JPG only; virtually staged or AI-enhanced photos need a visible label on the image",
                <Ext key="can" href={CANOPY_MATRIX}>Canopy Matrix images guide</Ext>,
              ],
              [
                "CRMLS (California, Flexmls)",
                "15 MB",
                "Up to 3000 x 2000",
                "75",
                "Branding prohibited: signs, contact details, logos, identifiable persons",
                <Ext key="crm" href={CRMLS_FLEX_PHOTOS}>CRMLS photo upload help</Ext>,
              ],
              [
                "ARMLS (Arizona, Flexmls)",
                "15 MB",
                "Up to 2000 x 3000",
                "Not stated",
                "No added text or watermarks; digitally altered photos need an ARMLS disclosure and the original",
                <Ext key="arm" href={ARMLS_PHOTO_RULES}>ARMLS photo rules</Ext>,
              ],
              [
                "Realcomp (Michigan)",
                "20 MB",
                "Minimum 512 x 340",
                "Not stated",
                "Not stated on this page",
                <Ext key="rc" href={REALCOMP_PHOTOS}>Realcomp upload guidelines</Ext>,
              ],
              [
                "REcolorado (Colorado)",
                "Not stated",
                "Not stated",
                "50",
                "No company logos or broker advertising; virtual staging allowed",
                <Ext key="rec" href={RECOLORADO_PHOTOS}>REcolorado photo FAQ</Ext>,
              ],
              [
                "Baldwin MLS (Baldwin County, Alabama)",
                "Not stated",
                "Not stated",
                "100",
                "Primary photo must show the exterior",
                <Ext key="bal" href={BALDWIN_MLS}>Baldwin MLS compliance questions</Ext>,
              ],
              [
                "Stellar MLS (Florida)",
                "Not stated",
                "Not stated",
                "Not stated",
                "No lifestyle photos with people; virtual staging allowed",
                <Ext key="st" href={STELLAR_PHOTO_RULES}>Stellar MLS photo rules</Ext>,
              ],
              [
                "Flexmls platform default",
                "15 MB",
                "Up to 3000 x 2000",
                "Set by your MLS",
                "Accepts JPG, PNG, TIFF, HEIC and others",
                <Ext key="flex" href={FLEXMLS_PHOTOS}>Flexmls help</Ext>,
              ],
            ]}
            note="Limits change, and some pages describe upload tools rather than formal rules. The MRED figure of 50 is per upload batch, not a stated per-listing limit. Confirm with your own MLS before setting export presets or package photo counts."
          />
          <p>
            Two patterns stand out. File-size caps differ by a factor of almost seven, from 3 MB to 20 MB, so the
            strictest MLS you deliver to should set your export. And pixel maximums cluster around 3000 pixels, so
            full-size files from most current cameras need resizing for almost every MLS that publishes a maximum.
          </p>
        </>
      ),
    },
    {
      id: "safe-default",
      title: "What is a safe default size for MLS photos?",
      tocLabel: "Safe default export",
      body: () => (
        <>
          <p>
            If you deliver to agents on more than one MLS, or don&apos;t know which one, a single export that fits all
            the published limits above saves time. This is a practical default, not an MLS rule:
          </p>
          <Steps
            items={[
              {
                title: "Format: JPEG",
                body: "Every MLS in the table accepts JPEG, and Canopy accepts only JPG. Don't upload HEIC; MRED doesn't accept it.",
              },
              {
                title: "Long edge: 2048 pixels",
                body: "That's under the 3000-pixel maximums at Flexmls MLSs and Canopy, above MRED's 1920 recommendation, and matches the 2048-pixel width Canopy stores. A 3:2 photo comes out 2048 x 1365.",
              },
              {
                title: "Color: sRGB",
                body: "Canopy says it processes images in sRGB and that images tagged \"Uncalibrated\" can shift in color. Export in sRGB so colors look the same everywhere.",
              },
              {
                title: "File size: under 3 MB",
                body: "MRED's 3 MB cap is the strictest we found. Check the exported files; if any is over, lower the JPEG quality a step and export again.",
              },
              {
                title: "Names: plain and ordered",
                body: "Flexmls says photos won't upload if the file name includes special characters such as brackets, question marks or slashes. Use names like 01-front-exterior.jpg so the agent can upload in order.",
              },
            ]}
          />
          <p>
            Or use our free <SiteLink href="/tools/mls-photo-resizer">MLS photo resizer</SiteLink>, which does it for you in the browser.
          </p>
          <Callout tone="note" title="Canopy MLS and 4:3 photos">
            <p>
              Canopy recommends at least 2048 x 1536, which is a 4:3 shape. A 3:2 photo at 2048 pixels wide is 1365
              tall. If most of your agents list on Canopy, check with the MLS how 3:2 photos display, or export 3:2
              photos at a larger size that still stays under 3000 pixels and 6 MB.
            </p>
          </Callout>
          <p>
            Keep the full-size files too. Agents use them for print flyers, property websites and social posts, where
            MLS-size files can look soft. That&apos;s why the{" "}
            <BlogLink slug="fastest-way-to-deliver-real-estate-photos">fastest way to deliver real estate photos</BlogLink>{" "}
            is one link with both sizes ready.
          </p>
        </>
      ),
    },
    {
      id: "content-rules",
      title: "What else gets MLS photos rejected or removed?",
      tocLabel: "Content rules",
      body: () => (
        <>
          <p>
            Size gets a photo uploaded; <BlogLink slug="mls-photo-rules">content rules</BlogLink> keep it there. The rules we found fall into four groups:
          </p>
          <ul>
            <li>
              <strong>Branding.</strong> <Ext href={CRMLS_FAQ}>CRMLS&apos;s Photographs and Media FAQs</Ext> treat
              signs, contact information, logos, slogans and identifiable persons as branding, and a For Sale sign in a
              photo leads to removal and a citation. REcolorado removes photos with company logos.
            </li>
            <li>
              <strong>People.</strong> Stellar MLS doesn&apos;t allow lifestyle photos with people; ARMLS allows people
              only in the background.
            </li>
            <li>
              <strong>Altered images.</strong> Canopy requires a visible label on <BlogLink slug="virtual-staging-for-real-estate-photographers">virtually staged</BlogLink> or AI-enhanced
              photos, and ARMLS requires a disclosure watermark plus the original unaltered image.
            </li>
            <li>
              <strong>Photo order.</strong> Baldwin MLS requires the primary photo to show the exterior.
            </li>
          </ul>
          <p>
            For deliveries, this means: no watermark or logo on MLS-size files, no sign in the yard shots if the MLS
            forbids it, and a labeled version of any virtually staged photo. For how many photos to shoot and deliver
            against these limits, see{" "}
            <BlogLink slug="how-many-photos-for-real-estate-listing">how many photos for a real estate listing</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "check-your-mls",
      title: "How do you find your MLS's photo requirements?",
      tocLabel: "Checking your MLS",
      body: (ctx) => (
        <>
          <p>
            Ask your agents which MLS they list on, then search that MLS&apos;s help center or rules for
            &quot;photo&quot; or &quot;media&quot;. Look for three numbers (file size, pixels, photo count) and the
            content rules. Many MLSs publish a compliance FAQ, and the listing software&apos;s help page often has the
            technical limits. When in doubt, ask the agent to check with the MLS&apos;s support desk.
          </p>
          <ProductCallout title="Deliver an MLS-size set and the full-size files from one link">
            <p>
              ShootPortal&apos;s delivery portal gives the agent full-size and MLS-size downloads, one photo at a time
              or as a ZIP. MLS size is resized to 2048 pixels on the long edge, so there&apos;s no second export to
              manage. Photos over 25 MB download at original size instead, and the ZIP notes which ones. See{" "}
              <SiteLink href="/photo-video-delivery-software">photo and video delivery software</SiteLink>.
            </p>
          </ProductCallout>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Send your next listing with MLS-size downloads ready"
            body={
              <>
                Upload the edited set once. The agent gets a branded gallery with full-size and MLS-size downloads that
                can unlock when the invoice is paid.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best size for MLS photos?",
      answerText:
        "There's no single size, because each MLS sets its own limits. A JPEG in sRGB, 2048 pixels on the long edge and under 3 MB fits every published limit we found across eight MLSs and the Flexmls platform. Confirm with your MLS, especially Canopy MLS, which recommends at least 2048 x 1536.",
      answer: (
        <p>
          There&apos;s no single size, because each MLS sets its own limits. A JPEG in sRGB, 2048 pixels on the long
          edge and under 3 MB fits every published limit we found across eight MLSs and the Flexmls platform. Confirm
          with your MLS, especially Canopy MLS, which recommends at least 2048 x 1536.
        </p>
      ),
    },
    {
      question: "What is the maximum file size for MLS photos?",
      answerText:
        "It depends on the MLS. MRED caps photos at 3 MB, Canopy MLS at 6 MB, Flexmls MLSs such as CRMLS and ARMLS at 15 MB, and Realcomp at 20 MB, according to their help pages checked December 16, 2026.",
      answer: (
        <p>
          It depends on the MLS. MRED caps photos at 3 MB, Canopy MLS at 6 MB, Flexmls MLSs such as CRMLS and ARMLS at
          15 MB, and Realcomp at 20 MB, according to their help pages checked December 16, 2026.
        </p>
      ),
    },
    {
      question: "Why do my MLS photos look blurry?",
      answerText:
        "Usually because the photo was smaller than the size the MLS displays, or it was compressed twice. Upload at least the MLS's recommended minimum (Canopy says 2048 x 1536), export once from the edited file, and avoid re-saving JPEGs.",
      answer: (
        <p>
          Usually because the photo was smaller than the size the MLS displays, or it was compressed twice. Upload at
          least the MLS&apos;s recommended minimum (Canopy says 2048 x 1536), <BlogLink slug="how-to-edit-real-estate-photos-lightroom">export once from the edited file</BlogLink>, and
          avoid re-saving JPEGs.
        </p>
      ),
    },
    {
      question: "Can MLS photos have a watermark or logo?",
      answerText:
        "Generally no. CRMLS treats logos, signs and contact details as prohibited branding, REcolorado removes photos with company logos, and ARMLS allows no watermarks except its own. Deliver MLS-size files without any watermark.",
      answer: (
        <p>
          Generally no. CRMLS treats logos, signs and contact details as prohibited branding, REcolorado removes photos
          with company logos, and ARMLS allows no watermarks except its own. Deliver MLS-size files without any
          <BlogLink slug="how-to-watermark-photos-for-clients">watermark</BlogLink>.
        </p>
      ),
    },
    {
      question: "How many photos can you upload to the MLS?",
      answerText:
        "Each MLS sets its own limit. Canopy MLS allows 48, REcolorado 50, CRMLS 75 and Baldwin MLS 100, according to their help pages checked December 16, 2026.",
      answer: (
        <p>
          Each MLS sets its own limit. Canopy MLS allows 48, REcolorado 50, CRMLS 75 and Baldwin MLS 100, according to
          their help pages checked December 16, 2026.
        </p>
      ),
    },
  ],
  related: ["how-many-photos-for-real-estate-listing", "fastest-way-to-deliver-real-estate-photos", "best-real-estate-photo-editing-software"],
  cta: {
    title: "Deliver MLS-size and full-size photos from one link.",
    body: "Upload the edited set once, and the agent downloads MLS-size (2048 px) or full-size files from a branded gallery that can unlock when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

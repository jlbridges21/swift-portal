import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, Figure, SiteLink, Steps } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

const LR_HDR = "https://helpx.adobe.com/lightroom/desktop/edit-photos/hdr-panorama.html";
const PS_HDR = "https://helpx.adobe.com/photoshop/desktop/adjust-color/hdr-and-channel-manipulation/merge-photos-into-an-hdr-image.html";
const AUTOHDR = "https://www.autohdr.com/pricing";

export const article: BlogArticle = {
  slug: "merge-hdr-in-browser",
  title: "Merge HDR in browser: which app edits RAW files and merges brackets?",
  seoTitle: "Merge HDR in browser: edit RAW and blend brackets online",
  description:
    "ShootPortal's browser editor merges 2 to 9 brackets with auto-align and deghost, and opens RAW files. See the steps, limits and when Lightroom fits better.",
  excerpt:
    "ShootPortal's built-in photo editor merges 2 to 9 bracketed photos in the browser, with auto-align and deghost, and opens RAW files, with no install. It edits RAW through the camera's embedded JPEG, so Lightroom desktop is still the pick for full RAW development. Here is how to do it and where each option fits.",
  category: "answers",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-26",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "merge hdr in browser",
  secondaryKeywords: [
    "merge hdr online",
    "online hdr merge tool",
    "edit raw files in browser",
    "merge bracketed photos online",
    "browser photo editor raw",
    "hdr merge without lightroom",
  ],
  readingMinutes: 4,
  cover: {
    variant: "layers",
    tint: "indigo",
    label: "Quick Answer",
    alt: "Illustration of stacked image layers on an indigo background",
  },
  quickAnswer: {
    heading: "Which app merges HDR brackets and edits RAW in a browser?",
    points: [
      <>
        <strong>ShootPortal&apos;s photo editor</strong> merges 2 to 9 brackets with auto-align and deghost, in the
        browser, with no install.
      </>,
      <>
        <strong>It opens RAW files</strong> by editing the camera&apos;s embedded full-size JPEG, not by developing the
        raw sensor data.
      </>,
      <>
        <strong>Batch work:</strong> copy adjustments to up to 200 photos; each photo keeps its original plus 5 saved
        edits.
      </>,
      <>
        <strong>For full RAW development,</strong> Lightroom desktop or Classic is still the better tool.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        To <strong>merge HDR in browser</strong> with no software to install, use ShootPortal&apos;s built-in photo
        editor: it merges 2 to 9 bracketed photos with auto-align and deghost options, opens RAW files and saves the result
        straight to the client&apos;s project. The honest limit is that it edits RAW through the camera&apos;s embedded
        full-size JPEG, so for true RAW development Adobe Lightroom on the desktop remains the stronger choice.
      </p>
    </>
  ),
  sections: [
    {
      id: "options",
      title: "What are the options for HDR merging without desktop software?",
      tocLabel: "Your options",
      body: () => (
        <>
          <ComparisonTable
            caption="Where you can merge HDR brackets and what each does with RAW files"
            columns={["Tool", "Where it runs", "HDR merge", "RAW handling"]}
            rows={[
              ["ShootPortal photo editor", "Browser", "2 to 9 brackets, auto-align, deghost", "Edits the embedded full-size JPEG"],
              ["Adobe Lightroom desktop and Classic", "Installed app", "Merges bracketed photos into one HDR photo", "Full RAW development"],
              ["Adobe Photoshop", "Installed app", "Merge to HDR Pro", "Through Camera Raw"],
              ["AutoHDR", "Web upload service", "AI editing; you download results", "RAW input listed"],
            ]}
            note={
              <>
                Sources: Adobe help for <Ext href={LR_HDR}>Lightroom HDR merge</Ext> and{" "}
                <Ext href={PS_HDR}>Photoshop Merge to HDR</Ext>; <Ext href={AUTOHDR}>AutoHDR pricing</Ext> lists a free
                tier of 10 credits a month and a Standard plan at $265 a month for 500 credits (checked December 16,
                2026).
              </>
            }
          />
          <p>
            AutoHDR is a different kind of tool: an AI editing service rather than an editor you control slider by slider.
            Our <BlogLink slug="best-real-estate-photo-editing-software">real estate photo editing software comparison</BlogLink>{" "}
            covers it alongside the desktop apps.
          </p>
        </>
      ),
    },
    {
      id: "how-to",
      title: "How to merge HDR brackets in the browser with ShootPortal",
      tocLabel: "Step by step",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Upload the brackets to the project",
                body: "JPEG, PNG, WebP or RAW from 38 camera formats (CR3, NEF, ARW, DNG and more), up to 500 MB per RAW file. The original RAW is stored untouched.",
              },
              {
                title: "Open the editor and pick the bracket set",
                body: "Select the 2 to 9 exposures of one frame and choose HDR merge, with auto-align for handheld or wind-nudged shots and deghost for moving trees or people.",
              },
              {
                title: "Adjust the merged photo",
                body: "The merge creates a new photo and leaves the brackets as they were. Set exposure, highlights, shadows and color.",
              },
              {
                title: "Copy the look to the rest",
                body: "Copy adjustments and paste them to one photo, a selection or all of them, up to 200 photos per session.",
              },
              {
                title: "Save to Project",
                body: "The edit becomes the delivered file everywhere. The original and up to 5 saved edits stay in the photo's version history.",
              },
            ]}
          />
          <Figure caption="Real ShootPortal screen: the built-in photo editor adjusting exposure, highlights and shadows on an interior listing photo (sample data).">
            <AppScreen view="photo-editor" />
          </Figure>
          <ProductCallout title="Merge brackets and deliver from the same project">
            <p>
              Upload brackets, merge and edit in the browser, then deliver to the agent from the same project, with no
              export and re-upload in between. See the{" "}
              <SiteLink href="/real-estate-photo-editor">real estate photo editor</SiteLink> page for the full feature
              list.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "limits",
      title: "What are the limits of RAW editing in a browser?",
      tocLabel: "Limits",
      body: () => (
        <>
          <p>
            Most cameras store a full-size JPEG preview inside each RAW file, and that is what ShootPortal edits and merges.
            For most listing work the difference is small, but you lose the extra highlight and shadow recovery that real
            RAW development gives. The editor warns you when a camera&apos;s embedded preview is smaller than 3,000 pixels.
          </p>
          <Callout tone="note" title="Not included">
            <p>
              No true RAW development, no HEIC files, and no AI sky replacement, virtual staging or auto-enhance. For heavy
              window pulls or flambient blends, a desktop editor is still the right tool.
            </p>
          </Callout>
          <p>
            New to brackets? The <SiteLink href="/glossary#bracketing">bracketing glossary entry</SiteLink> explains the
            basics, and our <BlogLink slug="hdr-real-estate-photography">HDR real estate photography guide</BlogLink>{" "}
            covers how many exposures to shoot and at what spacing.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Can you merge HDR brackets in Lightroom on the web?",
      answerText:
        "Adobe's HDR merge help covers Lightroom desktop and Lightroom Classic, and we couldn't find Adobe documentation of HDR merging in Lightroom on the web. Check Adobe's current help pages before relying on it.",
      answer: (
        <p>
          Adobe&apos;s HDR merge help covers Lightroom desktop and Lightroom Classic, and we couldn&apos;t find Adobe
          documentation of HDR merging in Lightroom on the web. Check Adobe&apos;s current help pages before relying on
          it.
        </p>
      ),
    },
    {
      question: "How many brackets can ShootPortal merge?",
      answerText:
        "Two to nine bracketed photos per merge, with optional auto-align and deghost. The merge creates a new photo and leaves the original brackets untouched.",
      answer: (
        <p>
          Two to nine bracketed photos per merge, with optional auto-align and deghost. The merge creates a new photo and
          leaves the original brackets untouched.
        </p>
      ),
    },
    {
      question: "Does ShootPortal's editor develop RAW files?",
      answerText:
        "It opens RAW files from 38 camera formats but edits the camera's embedded full-size JPEG, not the raw sensor data. The original RAW file is stored untouched and can still be downloaded.",
      answer: (
        <p>
          It opens RAW files from 38 camera formats but edits the camera&apos;s embedded full-size JPEG, not the raw
          sensor data. The original RAW file is stored untouched and can still be downloaded.
        </p>
      ),
    },
    {
      question: "Can I undo an edit after saving it to the project?",
      answerText:
        "Yes. Each photo keeps its original plus up to 5 saved edits in its version history, so the original is never overwritten.",
      answer: (
        <p>
          Yes. Each photo keeps its original plus up to 5 saved edits in its version history, so the original is never
          overwritten.
        </p>
      ),
    },
  ],
  related: ["hdr-real-estate-photography", "best-real-estate-photo-editing-software", "how-to-edit-real-estate-photos-lightroom"],
  cta: {
    title: "Merge your next bracket set in the browser and deliver it the same day",
    body: "Upload RAW or JPEG brackets, merge 2 to 9 exposures with auto-align and deghost, copy the look to the whole shoot and deliver from the same project.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

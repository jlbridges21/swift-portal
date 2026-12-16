import type { Metadata } from "next";
import Link from "next/link";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { platformPortalBrand } from "@/lib/public-host-chrome";
import { requirePlatformMarketingHost } from "@/lib/marketing-host";
import { loadBlogRenderContext } from "@/lib/blog/render-context";
import { getSolutionPage, solutionCtaId, type CtaPlacement } from "@/lib/solutions";
import { solutionJsonLd, solutionMetadata } from "@/lib/solutions-seo";
import { jsonLdString } from "@/lib/blog/structured-data";
import { RAW_PHOTO_EXTENSIONS } from "@/lib/raw-photo";
import { HDR_MERGE_MAX_PHOTOS, PHOTO_EDITOR_KEEP_EDIT_VERSIONS, PHOTO_EDITOR_MAX_PHOTOS } from "@/lib/photo-editor/shared";
import {
  FeatureSpotlight,
  GradientText,
  HowItConnects,
  PageClose,
  Section,
  SolutionHero,
} from "@/components/solutions/solution-sections";
import { LoopVideo } from "@/components/solutions/solution-media";
import { AppWindow, CAPTURE_NOTE } from "@/components/marketing/growth/growth-parts";
import { MEDIA } from "@/lib/solution-media";

const PAGE = getSolutionPage("photo-editor");
const cta = (p: CtaPlacement) => solutionCtaId(PAGE.key, p);
const A = "font-medium text-[#4F46E5] underline underline-offset-2";

/** Every RAW extension the uploader and editor accept, from the same list the app uses. */
const RAW_FORMATS = [...RAW_PHOTO_EXTENSIONS].map((ext) => ext.toUpperCase()).sort();

export const revalidate = 300;
export const metadata: Metadata = solutionMetadata(PAGE);

export default async function RealEstatePhotoEditorPage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(solutionJsonLd(PAGE, ctx)) }} />

        <SolutionHero
          eyebrow="Real estate photo editing software"
          title={
            <>
              Open RAW, merge HDR, <GradientText>right in the project</GradientText>
            </>
          }
          subtitle={
            <>
              ShootPortal has a photo editor built in. Open a listing&apos;s photos from the project, merge bracketed shots, adjust the
              light, copy the look to the whole set, and save it back. Clients see the edited photos. Nothing to install.
            </>
          }
          ctaId={cta("hero")}
          ctx={ctx}
          visual={<AppWindow image={MEDIA.editor.screen} url="yourbusiness.shootportal.app/admin/photo-editor" priority />}
        />

        <Section
          eyebrow="Inside the editor"
          title="The editing a listing shoot needs"
          intro="Merge the brackets, get the light right on one photo, copy that look to the set, and save it back to the project clients download from."
        >
          <div className="space-y-20 lg:space-y-28">
            <FeatureSpotlight
              eyebrow="RAW files"
              title={`Open RAW from ${RAW_FORMATS.length} camera file types`}
              body={
                <>
                  <p>
                    Upload CR2, CR3, NEF, ARW, RAF, or DNG files, including DJI drone DNGs and Apple ProRAW, straight to the project. The
                    editor opens them like any other photo.
                  </p>
                  <p className="mt-3">
                    To be clear about how: the editor works from the full-size JPEG that the camera saves inside every RAW file. It
                    doesn&apos;t develop the raw sensor data the way Lightroom does. The RAW original is kept untouched, and downloads hand
                    it back as is.
                  </p>
                </>
              }
              bullets={["The RAW original is never changed", "Thumbnails and full-screen previews show up on their own", "HEIC isn't supported yet; convert to JPEG first"]}
              visual={
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
                  <p className="text-sm font-semibold text-[#0F172A]">RAW file types ShootPortal accepts</p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Accepted RAW file extensions">
                    {RAW_FORMATS.map((ext) => (
                      <li key={ext} className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-1 font-mono text-xs text-[#334155]">
                        .{ext}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-xs text-[#64748B]">Canon, Nikon, Sony, Fujifilm, Panasonic, Olympus, Pentax, Leica, Hasselblad, Phase One, GoPro, and more.</p>
                </div>
              }
            />

            <FeatureSpotlight
              reverse
              eyebrow="HDR merge"
              title="Merge bracketed exposures in the browser"
              body={
                <>
                  <p>
                    Select a bracket set in the filmstrip, two to {HDR_MERGE_MAX_PHOTOS} photos, and choose HDR Merge. ShootPortal lines the
                    frames up, blends them so the windows and the room are both visible, and adds the result to the project as a new photo,
                    ready to edit.
                  </p>
                  <p className="mt-3">
                    Auto-align handles handheld and drone brackets; turn it off for tripod shots. Deghost removes the doubled edges left by
                    people, trees, or anything else that moved between frames. The original brackets aren&apos;t changed.
                  </p>
                </>
              }
              bullets={[
                `Up to ${HDR_MERGE_MAX_PHOTOS} photos per merge`,
                "RAW brackets merge from the JPEG inside each file",
                "Runs on your computer, so photos aren't sent to another service",
              ]}
              visual={
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
                  <p className="text-sm font-semibold text-[#0F172A]">What happens when you merge</p>
                  <ol className="mt-4 space-y-4 text-sm text-[#334155]">
                    <li>
                      <span className="font-semibold text-[#0F172A]">1. Align.</span> Frames shot several stops apart are lined up, even
                      if the camera moved a little.
                    </li>
                    <li>
                      <span className="font-semibold text-[#0F172A]">2. Blend.</span> Each area takes its light from the frame that exposes
                      it best: the view from the dark frame, the room from the bright one.
                    </li>
                    <li>
                      <span className="font-semibold text-[#0F172A]">3. Compose.</span> The merged photo is built at full size and saved
                      next to the brackets.
                    </li>
                  </ol>
                  <p className="mt-4 text-xs text-[#64748B]">
                    The HDR button in the Light panel is different: it&apos;s a one-click look for a single photo, not a merge.
                  </p>
                </div>
              }
            />

            <FeatureSpotlight
              eyebrow="Batch editing"
              title="Edit one photo, then copy it to the set"
              body={
                <p>
                  Open a whole folder, up to {PHOTO_EDITOR_MAX_PHOTOS} photos at a time. Get one photo right with Auto and the light
                  controls, copy its adjustments, and paste them to the photos you select or to all of them. Crop, healing, and masks stay with
                  the photo they belong to. Compare with the original at any time.
                </p>
              }
              bullets={[
                "Paste to selected photos or the whole folder",
                "Progress saves automatically and stays private",
                "Pick up where you left off on another computer",
              ]}
              visual={<LoopVideo video={MEDIA.shared.editing} />}
              caption={CAPTURE_NOTE}
            />
          </div>
          <p className="mx-auto mt-16 max-w-3xl text-center text-sm leading-relaxed text-[#64748B]">
            It runs in an up-to-date Chrome, Edge, Firefox, or Safari on a computer, and covers everyday listing edits rather than heavy
            retouching, AI sky replacement, or virtual staging. See{" "}
            <Link href="/features#not-included" className={A}>
              what&apos;s not included
            </Link>
            .
          </p>
        </Section>

        <HowItConnects
          body="Photos are uploaded to the listing's project, edited there, and the saved version is what the client previews, pays for, and downloads."
          links={[
            { href: "/photo-video-delivery-software", label: "Delivery" },
            { href: "/real-estate-photography-workflow-software", label: "Workflow" },
            { href: "/photography-client-portal", label: "Client portal" },
          ]}
        />

        <PageClose
          ctx={ctx}
          ctaPrefix={`seo:${PAGE.key}`}
          faqTitle="Photo editor questions"
          faq={[
            {
              q: "Can it edit RAW files from my camera or drone?",
              a: (
                <p>
                  It opens {RAW_FORMATS.length} RAW file types, including CR2, CR3, NEF, ARW, RAF, and DNG from DJI drones and iPhone ProRAW. It edits the
                  full-size JPEG the camera saves inside the RAW file, not the raw sensor data, and keeps the RAW original untouched. HEIC
                  isn&apos;t supported.
                </p>
              ),
            },
            {
              q: "How does the HDR merge work?",
              a: (
                <p>
                  Select two to {HDR_MERGE_MAX_PHOTOS} bracketed photos in the filmstrip and choose HDR Merge. It can align handheld or drone
                  frames and remove ghosting from things that moved. The merged photo is added to the project as a new photo and opens in the
                  editor. The brackets stay as they were.
                </p>
              ),
            },
            {
              q: "Can I apply the same edit to a whole shoot?",
              a: (
                <p>
                  Yes. Open a folder of up to {PHOTO_EDITOR_MAX_PHOTOS} photos, adjust one, copy its adjustments, and paste them to selected
                  photos or all of them. Crop, healing, and masks aren&apos;t copied, since they belong to one frame.
                </p>
              ),
            },
            {
              q: "What do clients see while I'm editing?",
              a: (
                <p>
                  The photo as it was until you choose Save to Project. Then the edited, full-resolution version replaces it everywhere: the
                  portal, downloads, ZIPs, and share links. ShootPortal keeps the original plus the {PHOTO_EDITOR_KEEP_EDIT_VERSIONS} most
                  recent edits, so you can go back.
                </p>
              ),
            },
            {
              q: "Does it replace Lightroom or an editing service?",
              a: (
                <p>
                  Not for everyone. It covers everyday listing edits and HDR merges without leaving the project. It has no AI sky replacement,
                  virtual staging, or object removal, and it isn&apos;t built for heavy retouching. You may still want other tools or an editing
                  service for some jobs.
                </p>
              ),
            },
          ]}
          keepReading={{ articles: PAGE.relatedArticles.slice(0, 2), solutions: ["media-delivery", "real-estate-software"] }}
          finalTitle="Edit and deliver your next listing in one place"
          finalBody="Start free, upload a shoot to a project, and open it in the photo editor."
        />
      </MarketingShell>
    </BrandProvider>
  );
}

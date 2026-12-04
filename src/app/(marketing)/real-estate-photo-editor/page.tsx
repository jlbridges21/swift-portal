import type { Metadata } from "next";
import { Camera, Copy, Crop, Eye, History, Layers, Monitor, ShieldCheck } from "lucide-react";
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
  FeatureCards,
  FeatureSpotlight,
  FinalCta,
  GradientText,
  PricingStrip,
  RelatedReading,
  RelatedSolutions,
  ScopeCard,
  Section,
  SolutionFaq,
  SolutionHero,
  StepTimeline,
  TrialButton,
} from "@/components/solutions/solution-sections";
import { LoopVideo } from "@/components/solutions/solution-media";
import { AppWindow, CAPTURE_NOTE } from "@/components/marketing/growth/growth-parts";
import { MEDIA } from "@/lib/solution-media";

const PAGE = getSolutionPage("photo-editor");
const cta = (p: CtaPlacement) => solutionCtaId(PAGE.key, p);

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

        <Section eyebrow="How it works" title="From brackets to delivered photos, in one place" tone="cloud">
          <StepTimeline
            steps={[
              { tag: "You", title: "Upload to the project", body: "Add JPEG, PNG, WebP, or RAW files to the listing's project, brackets and all." },
              { tag: "You", title: "Open the editor", body: "Choose Edit Photos on one photo, a selection, or a whole folder. It opens in the browser." },
              {
                tag: "You",
                title: "Merge, adjust, copy",
                body: "Merge each bracket set into one photo, adjust one, then paste those adjustments to the rest of the set.",
              },
              { tag: "Automatic", title: "Save to Project", body: "The full-size edited file replaces what clients see. The original is kept privately." },
              { tag: "Client", title: "Deliver", body: "The portal, downloads, ZIPs, and share links all use the edited version." },
            ]}
          />
        </Section>

        <Section eyebrow="Inside the editor" title="The editing a listing shoot needs">
          <div className="space-y-20 lg:space-y-28">
            <FeatureSpotlight
              eyebrow="RAW files"
              title="Open RAW from about 40 camera formats"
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
        </Section>

        <Section eyebrow="Details" title="Built for delivering listings" tone="cloud">
          <FeatureCards
            columns={4}
            items={[
              { icon: Monitor, title: "In the browser", body: "Nothing to install. Works on a computer with an up-to-date Chrome, Edge, Firefox, or Safari." },
              { icon: Camera, title: "RAW originals kept", body: "Edits never touch the RAW file you uploaded. Downloads still give it back." },
              { icon: Layers, title: "HDR merge", body: `Two to ${HDR_MERGE_MAX_PHOTOS} brackets per merge, with auto-align and deghost.` },
              { icon: Copy, title: "Copy and paste", body: "Apply one photo's adjustments to a selection or the whole set." },
              { icon: Eye, title: "Before and after", body: "Compare with the original while you edit." },
              { icon: Crop, title: "Per-photo fixes", body: "Crop, healing, and masks stay with each photo when you paste to others." },
              {
                icon: History,
                title: "Version history",
                body: `The original plus the ${PHOTO_EDITOR_KEEP_EDIT_VERSIONS} most recent edits. Restore the original in one click.`,
              },
              { icon: ShieldCheck, title: "Clients see only saved work", body: "Adjustments stay private until you choose Save to Project." },
            ]}
          />
        </Section>

        <Section title="Where it fits">
          <ScopeCard
            does={[
              "Everyday listing edits: light, crop, and one consistent look across a set",
              `HDR merges of bracketed shots, up to ${HDR_MERGE_MAX_PHOTOS} frames each`,
              "Opening RAW files from about 40 camera formats, including DJI and Apple ProRAW DNGs",
              "Saving edits straight to the project clients download from",
            ]}
            doesNot={[
              "Full RAW development; it edits the full-size JPEG inside the RAW file",
              "HEIC files",
              "AI sky replacement, virtual staging, or object removal",
              "Replacing Lightroom, Photoshop, or an outsourced editing service for heavy retouching",
            ]}
          />
          <div className="mt-10 flex justify-center">
            <TrialButton ctaId={cta("mid")} trialDays={ctx.trialDays} label="Edit your next listing in ShootPortal" />
          </div>
        </Section>

        <Section eyebrow="Pricing" title="The photo editor is included in the one plan" tone="cloud">
          <PricingStrip ctx={ctx} ctaId={cta("pricing")} />
        </Section>

        <Section eyebrow="FAQ" title="Photo editor questions">
          <SolutionFaq
            items={[
              {
                q: "Do I need to install anything?",
                a: (
                  <p>
                    No. The editor runs in the browser and opens from the project&apos;s media. It needs a computer with an up-to-date Chrome,
                    Edge, Firefox, or Safari. On a phone or tablet it suggests a computer, but you can continue anyway.
                  </p>
                ),
              },
              {
                q: "Can it edit RAW files from my camera or drone?",
                a: (
                  <p>
                    It opens about 40 RAW formats, including CR2, CR3, NEF, ARW, RAF, and DNG from DJI drones and iPhone ProRAW. It edits the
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
          />
        </Section>

        <Section eyebrow="Keep reading" title="Guides on delivery, pricing, and workflow" tone="cloud">
          <RelatedReading slugs={PAGE.relatedArticles} />
        </Section>

        <Section eyebrow="More of ShootPortal" title="Around the edit">
          <RelatedSolutions keys={["media-delivery", "real-estate-software", "workflow"]} />
        </Section>

        <FinalCta
          ctaId={cta("final")}
          ctx={ctx}
          title="Edit and deliver your next listing in one place"
          body="Start free, upload a shoot to a project, and open it in the photo editor."
        />
      </MarketingShell>
    </BrandProvider>
  );
}

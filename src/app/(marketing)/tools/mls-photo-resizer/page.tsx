import type { Metadata } from "next";
import Link from "next/link";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { platformPortalBrand } from "@/lib/public-host-chrome";
import { requirePlatformMarketingHost } from "@/lib/marketing-host";
import { marketingPageMetadata } from "@/lib/marketing";
import { loadBlogRenderContext } from "@/lib/blog/render-context";
import { getArticle } from "@/lib/blog/registry";
import { jsonLdString } from "@/lib/blog/structured-data";
import { faqNode, graph, webAppNode, webPageNode } from "@/lib/marketing-jsonld";
import { getTool } from "@/lib/tools/registry";
import { MLS_SOURCES } from "@/lib/tools/mls-resize";
import { MlsResizer } from "@/components/tools/mls-resizer";
import { Guide, RelatedNext, ToolHero } from "@/components/tools/tool-page-parts";
import { FinalCta, SECTION_X, Section, SolutionFaq } from "@/components/solutions/solution-sections";
import { ShowcaseImage } from "@/components/solutions/solution-media";
import { MEDIA } from "@/lib/solution-media";
import { Ext } from "@/components/blog/article-parts";

const TOOL = getTool("mls-resizer");

export const revalidate = 300;
export const metadata: Metadata = {
  ...marketingPageMetadata({ fileOgImage: true, title: TOOL.seoTitle, description: TOOL.description, path: TOOL.path }),
  keywords: [TOOL.primaryKeyword, ...TOOL.secondaryKeywords],
};

/** Same published limits as /blog/mls-photo-size-requirements (checked December 16, 2026). */
const LIMITS: { mls: string; file: string; pixels: string; href: string; label: string }[] = [
  { mls: "MRED (Chicago area)", file: "3 MB", pixels: "1920 x 1080 recommended; up to 3840 x 2160 accepted and resized", href: MLS_SOURCES.mred, label: "MRED support" },
  { mls: "Canopy MLS (Carolinas)", file: "6 MB", pixels: "2048 x 1536 recommended minimum; 3000 x 3000 maximum", href: MLS_SOURCES.canopy, label: "Canopy Matrix images guide" },
  { mls: "CRMLS (California, Flexmls)", file: "15 MB", pixels: "Up to 3000 x 2000", href: MLS_SOURCES.crmls, label: "CRMLS photo upload help" },
  { mls: "ARMLS (Arizona, Flexmls)", file: "15 MB", pixels: "Up to 2000 x 3000", href: MLS_SOURCES.armls, label: "ARMLS photo rules" },
  { mls: "Flexmls platform default", file: "15 MB", pixels: "Up to 3000 x 2000", href: MLS_SOURCES.flexmls, label: "Flexmls help" },
  { mls: "Realcomp (Michigan)", file: "20 MB", pixels: "Minimum 512 x 340", href: MLS_SOURCES.realcomp, label: "Realcomp upload guidelines" },
];

const FAQ = [
  {
    q: "What size should MLS photos be?",
    a: "Each MLS sets its own limits. A JPEG in sRGB, 2048 pixels on the long edge and under 3 MB fits every published limit we found across eight MLSs and the Flexmls platform, which is why it's this tool's default. Canopy MLS recommends at least 2048 x 1536, so check your own MLS's rules.",
  },
  {
    q: "Are my photos uploaded anywhere?",
    a: "No. The resizer runs in your browser tab: it opens each photo, resizes it on your device and saves the new JPEG there. Nothing is uploaded to ShootPortal or anyone else, and closing the tab clears the resized copies.",
  },
  {
    q: "Will resizing make my photos blurry?",
    a: "At MLS sizes the difference is hard to see on screen. The tool steps the photo down in stages with high-quality smoothing and starts at JPEG quality 92, only lowering it when a file is over your size cap. Keep the full-size files for print, websites and social posts.",
  },
  {
    q: "Why can't I add HEIC photos from my iPhone?",
    a: "Most browsers can't open HEIC files, and some MLSs, such as MRED, don't accept them. Export the photos as JPEG first (Photos, Lightroom and most editors can do this), or set your phone camera to save in the Most Compatible format.",
  },
  {
    q: "What if a photo is still over the size cap?",
    a: "The tool lowers JPEG quality until the file fits, down to a floor of 50 so photos don't look broken. If a photo is still too big at that point, it tells you. Choose a smaller long edge and try again.",
  },
  {
    q: "Does the resizer keep my photo's orientation and colors?",
    a: "Yes. It applies the camera's orientation so portrait photos stay upright, and it saves every photo as an sRGB JPEG, the color space Canopy MLS says it processes images in. Camera metadata such as location isn't copied into the new file.",
  },
];

export default async function MlsPhotoResizerPage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();
  const articles = TOOL.articles
    .map((s) => getArticle(s))
    .filter((a): a is NonNullable<typeof a> => !!a)
    .map((a) => ({ slug: a.slug, title: a.title }));

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdString(
              graph(
                webPageNode(TOOL.path, "MLS Photo Resizer", TOOL.description, [
                  { name: "Free tools", path: "/tools" },
                  { name: "MLS photo resizer", path: TOOL.path },
                ]),
                webAppNode(TOOL.path, "MLS Photo Resizer", TOOL.description),
                faqNode(FAQ)
              )
            ),
          }}
        />

        <ToolHero
          crumbs={[{ name: "Home", href: "/" }, { name: "Free tools", href: "/tools" }, { name: "MLS photo resizer" }]}
          title="MLS photo resizer"
          intro={
            <p>
              Resize a whole listing&apos;s photos to your MLS&apos;s pixel and file-size limits in one go. Pick a preset or set your own long edge and
              size cap, drop in your photos and download them one at a time or as a ZIP. Everything runs in your browser, so your photos never leave your
              device.{" "}
              <a href="#limits" className="font-medium text-[#4F46E5] underline underline-offset-2">
                See published MLS limits
              </a>
            </p>
          }
        />

        <section id="resizer" className="scroll-mt-24 border-b border-[#E2E8F0] bg-[#F8FAFC]">
          <div className={`${SECTION_X} py-10 lg:py-14`}>
            <MlsResizer />
          </div>
        </section>

        <Guide id="limits" title="MLS photo limits the presets use">
          <p>
            There is no national MLS photo standard. Each multiple listing service, or the listing software it runs on, sets a maximum file size, pixel
            limits and a photo count. The presets above come from the limits these MLSs publish on their own help pages. A limit can change at any time,
            so check your MLS&apos;s current rules before you rely on a preset.
          </p>
          <figure className="my-6 overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
            <table className="w-full min-w-[36rem] text-sm">
              <caption className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3 text-left font-medium text-[#0F172A]">Published MLS photo limits (checked December 16, 2026)</caption>
              <thead>
                <tr className="text-left text-xs text-[#64748B]">
                  <th scope="col" className="px-5 py-2 font-medium">
                    MLS
                  </th>
                  <th scope="col" className="px-5 py-2 font-medium">
                    Max file size
                  </th>
                  <th scope="col" className="px-5 py-2 font-medium">
                    Pixels
                  </th>
                  <th scope="col" className="px-5 py-2 font-medium">
                    Source
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {LIMITS.map((r) => (
                  <tr key={r.mls}>
                    <th scope="row" className="px-5 py-2.5 text-left font-medium text-[#0F172A]">
                      {r.mls}
                    </th>
                    <td className="px-5 py-2.5 tabular-nums">{r.file}</td>
                    <td className="px-5 py-2.5">{r.pixels}</td>
                    <td className="px-5 py-2.5 text-[#475569]">
                      <Ext href={r.href}>{r.label}</Ext>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </figure>
          <p>
            Two things stand out. File-size caps range from 3 MB at MRED to 20 MB at Realcomp, so the strictest MLS you deliver to should set your
            export. And published pixel maximums sit around 3000 pixels, so full-size files from most current cameras need resizing almost everywhere.
            Realcomp publishes only a minimum size, so it has no preset here. The full comparison, including photo counts and content rules, is in our
            guide to <Link href="/blog/mls-photo-size-requirements">MLS photo size requirements</Link>.
          </p>
        </Guide>

        <Guide title="How the resizer works" tone="cloud">
          <ol>
            <li>
              <strong>It opens each photo in your browser</strong> and applies the camera&apos;s orientation tag, so a portrait shot stays upright.
            </li>
            <li>
              <strong>It fits the photo inside your long edge</strong> and keeps the aspect ratio. A 6000 x 4000 photo at 2048 pixels becomes 2048 x
              1365, and a portrait photo becomes 1365 x 2048. A photo that is already smaller is never enlarged. The Flexmls preset also keeps the short
              edge within 2000 pixels, because Flexmls publishes 3000 x 2000 rather than a square limit.
            </li>
            <li>
              <strong>It shrinks in stages</strong> with high-quality smoothing, which keeps fine lines such as siding, railings and window frames cleaner
              than one big jump.
            </li>
            <li>
              <strong>It saves an sRGB JPEG under your size cap.</strong> It starts at JPEG quality 92. If the file is over your cap, it searches for the
              highest quality that fits, down to a floor of 50. If even that is too big, the photo is flagged so you can pick a smaller long edge.
            </li>
            <li>
              <strong>It names files for upload.</strong> Flexmls says photos won&apos;t upload when a file name has special characters, so the new
              names use only letters, numbers and dashes, ending in -mls.jpg.
            </li>
          </ol>
          <p>
            Photos are handled one at a time to keep memory use low on phones, and each resized copy is released when you remove it or leave the page.
            Transparent areas in PNG or WebP files are filled with white, because JPEG has no transparency.
          </p>
        </Guide>

        <Guide title="Getting MLS photos right">
          <h3>Pick the size from the strictest MLS you deliver to</h3>
          <p>
            If your agents list on more than one MLS, one export that fits all of them saves time. The safe default here, 2048 pixels on the long edge
            and under 3 MB, sits under the 3000-pixel maximums and above MRED&apos;s 1920 recommendation, and stays under MRED&apos;s 3 MB cap, the
            strictest we found. It&apos;s a practical default, not an MLS rule. The{" "}
            <Link href="/glossary#mls-compliant">MLS-compliant photos</Link> entry in our glossary covers what else &quot;compliant&quot; can mean.
          </p>
          <h3>Watch the shape, not just the size</h3>
          <p>
            Canopy MLS recommends at least 2048 x 1536, which is a 4:3 shape. A 3:2 photo at 2048 pixels wide is only 1365 tall, so if most of your
            agents list on Canopy, use the Canopy preset, which keeps photos up to 3000 pixels and 6 MB.
          </p>
          <h3>Keep the full-size files</h3>
          <p>
            MLS-size files are for the MLS. Agents also use photos for print flyers, property websites and social posts, where small files can look soft.
            Deliver both sizes, and check how many your MLS allows per listing: our guide to{" "}
            <Link href="/blog/how-many-photos-for-real-estate-listing">how many photos a real estate listing needs</Link> covers counts by home size and
            MLS limits.
          </p>
          <h3>Content rules still apply</h3>
          <p>
            Resizing doesn&apos;t make a photo compliant on its own. Many MLSs ban watermarks, logos, signs and contact details in listing photos, and
            some require a label or disclosure for virtually staged or digitally altered images. Check those rules before you upload.
          </p>
        </Guide>

        <section className="tool-page-chrome border-b border-[#E2E8F0] bg-[#0B1124]">
          <div className={`${SECTION_X} grid gap-10 py-14 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:py-20`}>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">Skip the second export</h2>
              <p className="mt-3 leading-relaxed text-slate-300">
                In ShootPortal you upload the edited set once. The agent downloads full-size or MLS-size photos (2048 pixels on the long edge) from your
                branded portal, one at a time or as a ZIP, and downloads can unlock when the final balance is paid. Photos over 25 MB download at original size
                instead, and the ZIP notes which ones. See{" "}
                <Link href="/photo-video-delivery-software" className="font-medium text-white underline underline-offset-2">
                  photo and video delivery software
                </Link>{" "}
                or read the <Link href="/blog/fastest-way-to-deliver-real-estate-photos" className="font-medium text-white underline underline-offset-2">fastest way to deliver real estate photos</Link>.
              </p>
            </div>
            <figure>
              <ShowcaseImage image={MEDIA.delivery.gallery} frame="dark" />
              <figcaption className="mt-2 text-center text-xs text-slate-400">Real ShootPortal screens, shown with sample client data.</figcaption>
            </figure>
          </div>
        </section>

        <Section eyebrow="FAQ" title="MLS photo resizing questions">
          <SolutionFaq items={FAQ.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />
        </Section>

        <RelatedNext tools={["real-estate-pricing", "quote-builder"]} resources={TOOL.resources} articles={articles} solution={TOOL.solution} />

        <div className="tool-page-chrome">
          <FinalCta
            ctaId="toolpage:mls-resizer:final"
            ctx={ctx}
            title="Deliver MLS-size and full-size photos from one link."
            body="ShootPortal delivers every listing in your branded portal with full-size and MLS-size downloads, ZIP downloads, and downloads that can stay locked until the balance is paid."
            secondary={{ href: "/photo-video-delivery-software", label: "Photo delivery software" }}
          />
        </div>
      </MarketingShell>
    </BrandProvider>
  );
}

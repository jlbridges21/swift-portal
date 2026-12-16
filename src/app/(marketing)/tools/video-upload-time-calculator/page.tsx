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
import { BITRATE_PRESETS, fileSizeMB, formatDuration, formatSize, uploadSeconds } from "@/lib/tools/upload-time";
import { UploadTimeCalculator } from "@/components/tools/upload-time-calculator";
import { Guide, RelatedNext, ToolHero, WorkedExample } from "@/components/tools/tool-page-parts";
import { FinalCta, SECTION_X, Section, SolutionFaq } from "@/components/solutions/solution-sections";
import { Ext } from "@/components/blog/article-parts";

const TOOL = getTool("upload-time");

/** Checked December 16, 2026. */
const YT_BITRATES = "https://support.google.com/youtube/answer/1722171";

export const revalidate = 300;
export const metadata: Metadata = {
  ...marketingPageMetadata({ fileOgImage: true, title: TOOL.seoTitle, description: TOOL.description, path: TOOL.path }),
  keywords: [TOOL.primaryKeyword, ...TOOL.secondaryKeywords],
};

const FAQ = [
  {
    q: "How long does it take to upload a 4K video?",
    a: "It depends on the file size and your upload speed, not the resolution itself. A 2-minute 4K clip at 45 Mbps (the top of YouTube's recommended range for 24 to 30 fps) is about 675 MB. At a 20 Mbps upload with 85% efficiency that takes about 5 minutes 18 seconds; at 100 Mbps, about 1 minute 4 seconds.",
  },
  {
    q: "How do I work out a video's file size from its bitrate?",
    a: "Multiply the bitrate in megabits per second by the length in seconds, then divide by 8 to get megabytes. For example, 100 Mbps for 60 seconds is 6,000 megabits, which is 750 MB. Divide by 1,000 for gigabytes.",
  },
  {
    q: "Why is my upload slower than my internet speed test?",
    a: "Speed tests measure a short burst to a nearby server. A long upload also carries protocol overhead, shares your connection with other devices, and depends on the receiving server and your Wi-Fi signal. That's why the calculator assumes 85% of your tested speed by default. Change it if you know your real number.",
  },
  {
    q: "Is upload speed the same as download speed?",
    a: "Often not. Many cable and DSL plans upload much more slowly than they download, while fiber plans are often the same in both directions. Use the upload figure from a speed test on the network you'll actually upload from.",
  },
  {
    q: "Why does my computer show a different file size?",
    a: "This calculator uses decimal units, where 1 GB is 1,000 MB, because internet speeds are sold in decimal megabits. Some operating systems count in binary units, where one 'GB' is 1,073.74 MB, so the same file can look about 7% smaller there.",
  },
];

export default async function VideoUploadTimeCalculatorPage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();
  const articles = TOOL.articles.map((s) => getArticle(s)).filter((a): a is NonNullable<typeof a> => !!a).map((a) => ({ slug: a.slug, title: a.title }));

  // Worked example: a 3-minute 4K listing video plus ten 30-second drone clips.
  const film = fileSizeMB(45, 180);
  const clips = fileSizeMB(150, 30) * 10;
  const total = film + clips;
  const yt = BITRATE_PRESETS.filter((p) => p.group === "youtube");
  const cams = BITRATE_PRESETS.filter((p) => p.group === "camera");

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdString(
              graph(
                webPageNode(TOOL.path, "Video Upload Time Calculator", TOOL.description, [
                  { name: "Free tools", path: "/tools" },
                  { name: "Video upload time calculator", path: TOOL.path },
                ]),
                webAppNode(TOOL.path, "Video Upload Time Calculator", TOOL.description),
                faqNode(FAQ)
              )
            ),
          }}
        />

        <ToolHero
          crumbs={[{ name: "Home", href: "/" }, { name: "Free tools", href: "/tools" }, { name: "Video upload time calculator" }]}
          title="Video upload time calculator"
          intro={
            <p>
              Work out how big a video is from its bitrate and length, and how long it, or a whole delivery of clips, takes to upload at your internet
              speed. Everything runs in your browser and no files are uploaded.
            </p>
          }
        />

        <section id="calculator" className="scroll-mt-24 border-b border-[#E2E8F0] bg-[#F8FAFC]">
          <div className={`${SECTION_X} py-10 lg:py-14`}>
            <UploadTimeCalculator />
          </div>
        </section>

        <Guide title="The two formulas">
          <p>
            Video file size and upload time both come down to bits and seconds. A video&apos;s <strong>bitrate</strong> is how much data it uses per second
            of footage, usually given in megabits per second (Mbps). Your <strong>upload speed</strong> is how much data your connection can send per
            second, also in Mbps. Because a byte is 8 bits:
          </p>
          <ul>
            <li>
              <strong>File size (MB) = bitrate (Mbps) × length (seconds) ÷ 8.</strong> 100 Mbps for 60 seconds is 6,000 megabits, or 750 MB.
            </li>
            <li>
              <strong>Upload time (seconds) = file size (MB) × 8 ÷ upload speed (Mbps).</strong> 10 GB (10,000 MB) at 50 Mbps is 80,000 megabits ÷ 50 =
              1,600 seconds, about 26.7 minutes, if you got every bit of the line speed.
            </li>
          </ul>
          <p>
            This page uses decimal units throughout: 1 GB = 1,000 MB and 1 MB = 8 megabits. That matches how internet plans and drive makers measure.
            Some operating systems report sizes in binary units, so a file this calculator calls 10 GB may show as about 9.3 GB there.
          </p>
          <WorkedExample
            caption="Example: a 3-minute 4K listing video plus ten 30-second drone clips, on a 20 Mbps upload"
            rows={[
              { label: "Listing video", note: "45 Mbps × 180 seconds ÷ 8", value: formatSize(film) },
              { label: "Drone clips", note: "150 Mbps × 30 seconds ÷ 8 × 10 clips", value: formatSize(clips) },
              { label: "Total to upload", value: formatSize(total) },
              { label: "At 20 Mbps, full speed", note: "MB × 8 ÷ 20", value: formatDuration(uploadSeconds(total, 20, 100)) },
            ]}
            total={{ label: "At 20 Mbps with 85% efficiency", value: formatDuration(uploadSeconds(total, 20, 85)) }}
          />
        </Guide>

        <Guide title="Why we assume 85% of your speed" tone="cloud">
          <p>
            A speed test sends data for a few seconds to a server near you. A large upload runs for minutes or hours to a server that may be far away, so it
            rarely holds the tested number. Part of every transfer is network overhead (packet headers and acknowledgements rather than your file), and the
            rest depends on your Wi-Fi signal, other people and devices on the same connection, and how fast the receiving service accepts data.
          </p>
          <p>
            The 85% default is an assumption, not a measured figure. If you upload over a wired connection to a fast service, you may see more. On busy Wi-Fi
            or a hotel network, you may see much less. To find your own number, time a known upload: divide its size in megabits by the seconds it took, then
            by your tested upload speed.
          </p>
          <p>Practical ways to cut upload time:</p>
          <ul>
            <li>Plug into Ethernet instead of Wi-Fi for large deliveries, and pause cloud backups while you upload.</li>
            <li>
              Export the client version at a sensible bitrate. A web or social cut rarely needs the camera&apos;s maximum. YouTube&apos;s own recommended
              upload bitrates (below) are a reasonable reference for playback quality.
            </li>
            <li>Start big uploads before you leave for the next shoot, from a connection you trust.</li>
          </ul>
        </Guide>

        <Guide title="Example bitrates">
          <p>
            Bitrate depends on resolution, frame rate, codec and settings, so the real number for your footage is in the file&apos;s info panel or your
            export settings. These examples come from official sources. They are not recommendations for your work.
          </p>
          <figure className="my-6 overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
            <table className="w-full min-w-[30rem] text-sm">
              <caption className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3 text-left font-medium text-[#0F172A]">Example video bitrates and the size of one minute of footage</caption>
              <thead>
                <tr className="text-left text-xs text-[#64748B]">
                  <th scope="col" className="px-5 py-2 font-medium">
                    Example
                  </th>
                  <th scope="col" className="px-5 py-2 text-right font-medium">
                    Bitrate
                  </th>
                  <th scope="col" className="px-5 py-2 text-right font-medium">
                    1 minute
                  </th>
                  <th scope="col" className="px-5 py-2 font-medium">
                    Source
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {[...yt, ...cams].map((p) => (
                  <tr key={p.id}>
                    <th scope="row" className="px-5 py-2.5 text-left font-medium text-[#0F172A]">
                      {p.label}
                    </th>
                    <td className="px-5 py-2.5 text-right tabular-nums">{p.mbps.toLocaleString("en-US")} Mbps</td>
                    <td className="px-5 py-2.5 text-right tabular-nums">{formatSize(fileSizeMB(p.mbps, 60))}</td>
                    <td className="px-5 py-2.5 text-[#475569]">
                      <Ext href={p.source.href}>{p.source.label}</Ext>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <figcaption className="border-t border-[#E2E8F0] px-5 py-2.5 text-xs text-[#64748B]">
              YouTube figures are its recommended upload bitrates for SDR video. Drone figures are each manufacturer&apos;s published maximum, so files
              recorded at other settings are often smaller. Checked December 16, 2026.
            </figcaption>
          </figure>
          <p>
            The gap between the two groups is the point. Camera originals are recorded at high bitrates to keep detail for editing, and ProRes is far larger
            again. Edited client versions can usually be exported much smaller. Check <Ext href={YT_BITRATES}>YouTube&apos;s encoding page</Ext> for HDR
            and 8K figures.
          </p>
        </Guide>

        <Guide title="Getting large videos to clients" tone="cloud">
          <p>
            Once you know the size, pick a delivery method that suits it. Email attachment limits are far smaller than most video files, and free transfer
            links often expire or cap file sizes. Our guide on{" "}
            <Link href="/blog/how-to-send-large-video-files-to-clients">how to send large video files to clients</Link> compares the options, and{" "}
            <Link href="/blog/wetransfer-alternatives-for-photographers">WeTransfer alternatives for photographers</Link> looks at transfer services in
            detail. If clients need to watch and comment before downloading, see{" "}
            <Link href="/blog/how-to-share-videos-with-clients">how to share videos with clients</Link>.
          </p>
          <p>
            ShootPortal&apos;s <Link href="/photo-video-delivery-software">photo and video delivery software</Link> delivers through a branded client portal
            with full-size, MLS-size and ZIP downloads that can stay locked until the balance is paid. Clients can leave time-stamped comments on videos,
            with an optional point on the frame, and you can share public video pages or an embeddable player.
          </p>
        </Guide>

        <Section eyebrow="FAQ" title="Upload time questions">
          <SolutionFaq items={FAQ.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />
        </Section>

        <RelatedNext tools={["drone-pricing", "real-estate-pricing"]} resources={TOOL.resources} articles={articles} solution={TOOL.solution} />

        <div className="tool-page-chrome">
          <FinalCta
            ctaId="toolpage:upload-time:final"
            ctx={ctx}
            title="Upload once. Deliver it properly."
            body="ShootPortal gives every client a branded portal for photos and video, with time-stamped video comments, downloads that can stay locked until the balance is paid, and invoices in the same place."
            secondary={{ href: "/photo-video-delivery-software", label: "Delivery software" }}
          />
        </div>
      </MarketingShell>
    </BrandProvider>
  );
}

import type { Metadata } from "next";
import { SITE } from "@/lib/site-metadata";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { platformPortalBrand } from "@/lib/public-host-chrome";
import { requirePlatformMarketingHost } from "@/lib/marketing-host";
import { marketingPageMetadata } from "@/lib/marketing";
import { loadBlogRenderContext } from "@/lib/blog/render-context";
import { getArticle } from "@/lib/blog/registry";
import { jsonLdString } from "@/lib/blog/structured-data";
import { getCanonicalSiteUrl } from "@/lib/site-metadata";
import { graph, webPageNode } from "@/lib/marketing-jsonld";
import { RESOURCES } from "@/lib/resources/registry";
import { RESOURCE_FILES } from "@/lib/resources/files";
import { RESOURCE_CONTENT, type ResourceGuideBlock, type ResourceGuideSection } from "@/lib/resources/content";
import { getSolutionPage } from "@/lib/solutions";
import { Breadcrumbs, RelatedNext } from "@/components/tools/tool-page-parts";
import { DownloadButton } from "@/components/resources/download-button";
import { ShowcaseImage } from "@/components/solutions/solution-media";
import { MEDIA, type SolutionImageAsset } from "@/lib/solution-media";
import type { ResourceId } from "@/lib/resources/registry";
import { DocumentBuilder } from "@/components/tools/quote-builder";
import type { DocKind, QuoteTemplateKey } from "@/lib/tools/quote-model";
import { FinalCta, SECTION_X, Section, SolutionFaq } from "@/components/solutions/solution-sections";

export const revalidate = 300;

/** Templates you can fill in on the page, with a live preview and one-click PDF. */
const ONLINE_BUILDER: Partial<
  Record<
    ResourceId,
    {
      kind: DocKind;
      template: QuoteTemplateKey;
      storageKey: string;
      analyticsId: string;
    }
  >
> = {
  "photography-invoice": {
    kind: "invoice",
    template: "real-estate",
    storageKey: "sp:tool:invoice:v1",
    analyticsId: "invoice-template",
  },
};

/**
 * Download-first templates whose online version is one of the free tools: a prominent link
 * instead of a second, near-identical builder embedded on the page.
 */
const FILL_ONLINE: Partial<Record<ResourceId, { href: string; label: string; note: string }>> = {
  "drone-photography-quote": {
    href: "/tools/photography-quote-builder",
    label: "Fill it in online with the free quote builder",
    note: "Add your logo and prices, tap Drone aerials to fill in common drone services, and download a PDF.",
  },
};

/** Real ShootPortal screens that show the workflow each template feeds into. */
const BRIDGE_IMAGE: Record<ResourceId, SolutionImageAsset> = {
  "real-estate-photography-pricing-sheet": MEDIA.booking.twoViews,
  "drone-photography-quote": MEDIA.realEstate.twoSided,
  "photography-invoice": MEDIA.invoicing.clientView,
  "real-estate-photography-shot-list": MEDIA.booking.calendar,
  "drone-photography-business-plan": MEDIA.drone.dashboard,
  "photography-client-questionnaire": MEDIA.booking.twoViews,
  "photography-project-workflow-checklist": MEDIA.workflow.stages,
  "photography-email-templates": MEDIA.workflow.hero,
  "photography-price-increase-letter": MEDIA.crm.dashboard,
  "photography-quote-follow-up-email": MEDIA.realEstate.twoSided,
  "photography-proposal": MEDIA.realEstate.twoSided,
  "real-estate-photography-order-form": MEDIA.booking.twoViews,
  "photography-receipt": MEDIA.invoicing.clientView,
  "property-release-form": MEDIA.portal.desktop,
  "drone-preflight-checklist": MEDIA.drone.dashboard,
};
/** Renders `[anchor](/path)` internal links inside guide copy; everything else is plain text. */
function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\(\/[^)\s]*\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = /^\[([^\]]+)\]\((\/[^)\s]*)\)$/.exec(part);
        return m ? (
          <Link key={i} href={m[2]}>
            {m[1]}
          </Link>
        ) : (
          part
        );
      })}
    </>
  );
}

function GuideBlock({ block }: { block: ResourceGuideBlock }) {
  switch (block.type) {
    case "p":
      return (
        <p>
          <RichText text={block.text} />
        </p>
      );
    case "h3":
      return <h3>{block.text}</h3>;
    case "list": {
      const items = block.items.map((it) => (
        <li key={it}>
          <RichText text={it} />
        </li>
      ));
      return block.ordered ? <ol start={block.start}>{items}</ol> : <ul>{items}</ul>;
    }
    case "table":
      return (
        <figure className="my-6 overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
          <table className="w-full min-w-[36rem] text-sm">
            <caption className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3 text-left font-medium text-[#0F172A]">{block.caption}</caption>
            <thead>
              <tr className="text-left text-xs text-[#64748B]">
                {block.columns.map((col) => (
                  <th key={col} scope="col" className="px-5 py-2 font-medium">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {block.rows.map((row) => (
                <tr key={row.join("|")}>
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th key={i} scope="row" className="px-5 py-2.5 text-left font-medium text-[#0F172A]">
                        {cell}
                      </th>
                    ) : (
                      <td key={i} className="px-5 py-2.5 text-[#334155]">
                        {cell}
                      </td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          {block.note ? <figcaption className="border-t border-[#E2E8F0] px-5 py-2.5 text-xs text-[#64748B]">{block.note}</figcaption> : null}
        </figure>
      );
  }
}

/** The long-form guide under the hero: an "On this page" list, then one H2 per section. */
function ResourceGuide({ sections }: { sections: ResourceGuideSection[] }) {
  return (
    <section className="border-b border-[#E2E8F0] bg-white">
      <div className={`${SECTION_X} py-14 lg:py-20`}>
        <div className="mx-auto max-w-3xl">
          <nav aria-label="On this page" className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
            <p className="text-sm font-semibold text-[#0F172A]">On this page</p>
            <ol className="mt-2 space-y-1.5 text-sm">
              {sections.map((sec) => (
                <li key={sec.id}>
                  <a href={`#${sec.id}`} className="text-[#4F46E5] underline-offset-2 hover:underline">
                    {sec.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          {sections.map((sec) => (
            <div key={sec.id} id={sec.id} className="mt-12 scroll-mt-24">
              <h2 className="text-2xl font-semibold tracking-tight text-[#0F172A] [text-wrap:balance] sm:text-3xl">{sec.title}</h2>
              <div className="mt-4 space-y-4 text-[1.0625rem] leading-relaxed text-[#334155] [&_a]:font-medium [&_a]:text-[#4F46E5] [&_a]:underline [&_a]:underline-offset-2 [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-[#0F172A] [&_li]:pl-1 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                {sec.blocks.map((block, i) => (
                  <GuideBlock key={i} block={block} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export const dynamicParams = false;

export function generateStaticParams() {
  return RESOURCES.map((r) => ({ slug: r.slug }));
}

function find(slug: string) {
  return RESOURCES.find((r) => r.slug === slug) ?? null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const r = find((await params).slug);
  if (!r) return {};
  return {
    ...marketingPageMetadata({
      title: r.seoTitle,
      description: r.description,
      path: r.path,
    }),
    // Long titles drop the " | ShootPortal" suffix so results don't truncate them.
    ...(r.seoTitle.length + SITE.name.length + 3 > 60 ? { title: { absolute: r.seoTitle } } : {}),
    keywords: [r.primaryKeyword],
  };
}

export default async function ResourcePage({ params }: { params: Promise<{ slug: string }> }) {
  await requirePlatformMarketingHost();
  const r = find((await params).slug);
  if (!r) notFound();
  const ctx = await loadBlogRenderContext();
  const files = RESOURCE_FILES[r.id];
  const c = RESOURCE_CONTENT[r.id];
  const sol = getSolutionPage(r.solution);
  const base = getCanonicalSiteUrl();
  const builder = ONLINE_BUILDER[r.id];
  const fillOnline = FILL_ONLINE[r.id];
  const articles = r.articles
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
                webPageNode(r.path, c.h1, r.description, [
                  { name: "Templates", path: "/resources" },
                  { name: c.h1, path: r.path },
                ]),
                {
                  "@type": "CreativeWork",
                  "@id": `${base}${r.path}#template`,
                  name: c.h1,
                  description: r.description,
                  isAccessibleForFree: true,
                  image: `${base}${files.preview.src}`,
                  publisher: { "@id": `${base}/#organization` },
                  encoding: files.files.map((f) => ({
                    "@type": "MediaObject",
                    contentUrl: `${base}${f.href}`,
                    encodingFormat:
                      f.format === "pdf"
                        ? "application/pdf"
                        : f.format === "docx"
                          ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                          : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                  })),
                }
              ),
            ),
          }}
        />

        {builder ? (
          <>
            <section className="border-b border-[#E2E8F0] bg-white">
              <div className={`${SECTION_X} pb-8 pt-8 sm:pt-10 lg:pt-12`}>
                <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Templates", href: "/resources" }, { name: c.h1 }]} />
                <h1 className="mt-5 max-w-3xl text-[2.1rem] font-bold leading-[1.08] tracking-tight text-[#0F172A] [text-wrap:balance] sm:text-5xl">{c.h1}</h1>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#475569]">{c.intro}</p>
              </div>
            </section>
            <section id="builder" className="scroll-mt-24 border-b border-[#E2E8F0] bg-[#F8FAFC] pb-24 lg:pb-0">
              <div className={`${SECTION_X} py-8 lg:py-12`}>
                <DocumentBuilder kind={builder.kind} template={builder.template} storageKey={builder.storageKey} analyticsId={builder.analyticsId} />
                <div className="mt-10 rounded-3xl border border-[#E2E8F0] bg-white p-5 sm:p-7">
                  <h2 className="text-lg font-semibold text-[#0F172A]">Prefer a blank file?</h2>
                  <p className="mt-1 text-sm text-[#64748B]">Download the same layout to edit on your computer or print and fill in by hand.</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {files.files.map((f) => (
                      <DownloadButton key={f.href} resourceId={r.id} file={f} primary={false} />
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </>
        ) : (
          <section className="relative overflow-hidden border-b border-[#E2E8F0]">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 70% 60% at 85% -10%, rgba(79,70,229,0.14), transparent 60%), linear-gradient(180deg,#FFFFFF 0%,#F8FAFC 100%)",
              }}
              aria-hidden
            />
            <div className={`${SECTION_X} relative grid gap-10 pb-14 pt-8 sm:pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:pb-20 lg:pt-12`}>
              <div>
                <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Templates", href: "/resources" }, { name: c.h1 }]} />
                <h1 className="mt-5 text-[2.1rem] font-bold leading-[1.08] tracking-tight text-[#0F172A] [text-wrap:balance] sm:text-5xl">{c.h1}</h1>
                <p className="mt-4 text-lg leading-relaxed text-[#475569]">{c.intro}</p>
                <p className="mt-4 text-sm text-[#64748B]">For: {r.audience}. Free, no email required.</p>
                <div className="mt-7 grid gap-3 sm:max-w-md">
                  {files.files.map((f, i) => (
                    <DownloadButton key={f.href} resourceId={r.id} file={f} primary={i === 0} />
                  ))}
                </div>
                {fillOnline ? (
                  <Link
                    href={fillOnline.href}
                    className="group mt-4 flex items-center gap-3 rounded-2xl border-2 border-[#C7D2FE] bg-[#EEF2FF] px-4 py-3.5 text-[#312E81] transition-colors hover:border-[#4F46E5] hover:bg-[#E0E7FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2 sm:max-w-md"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold">{fillOnline.label}</span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-[#4338CA]">{fillOnline.note}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                ) : null}
              </div>
              <figure className="lg:sticky lg:top-24">
                <div className="rounded-3xl bg-gradient-to-b from-[#EEF2FF] to-[#F8FAFC] p-4 sm:p-6">
                  <ShowcaseImage
                    image={{
                      src: files.preview.src,
                      width: files.preview.width,
                      height: files.preview.height,
                      alt: `Preview of the ${r.name}, first page`,
                    }}
                    frame="none"
                    priority
                    className="overflow-hidden rounded-xl bg-white shadow-[0_40px_80px_-45px_rgba(15,23,42,0.55)] ring-1 ring-[#E2E8F0]"
                  />
                </div>
                <figcaption className="mt-2 text-center text-xs text-[#64748B]">First page preview. Select to enlarge.</figcaption>
              </figure>
            </div>
          </section>
        )}

        {c.guide?.length ? <ResourceGuide sections={c.guide} /> : null}

        <Section eyebrow="What's inside" title="Everything the template covers" align="left">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.inside.map((it) => (
              <li key={it.title} className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                <h3 className="font-semibold text-[#0F172A]">{it.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{it.body}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section eyebrow="How to use it" title="From download to done" tone="cloud" align="left">
          <div className="grid gap-10 lg:grid-cols-2">
            <ol className="space-y-4">
              {c.steps.map((s, i) => (
                <li key={s} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-[#4F46E5] ring-1 ring-[#C7D2FE]">
                    {i + 1}
                  </span>
                  <p className="pt-1 leading-relaxed text-[#334155]">{s}</p>
                </li>
              ))}
            </ol>
            <div className="space-y-5">
              {c.tips.map((t) => (
                <div key={t.title} className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                  <h3 className="font-semibold text-[#0F172A]">{t.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{t.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <section className="border-b border-[#E2E8F0] bg-[#0B1124]">
          <div className={`${SECTION_X} grid gap-10 py-14 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:py-20`}>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">{c.productBridge.title}</h2>
              <p className="mt-3 leading-relaxed text-slate-300">{c.productBridge.body}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/signup"
                  data-sp-cta={`resourcepage:${r.id}:bridge`}
                  className="inline-flex min-h-12 items-center rounded-xl bg-[#4F46E5] px-6 font-semibold text-white hover:bg-[#4338CA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {ctx.trialDays > 0 ? `Start Your ${ctx.trialDays}-Day Free Trial` : "Start Free"}
                </Link>
                <Link
                  href={sol.path}
                  className="inline-flex min-h-12 items-center rounded-xl border border-white/20 px-5 text-sm font-medium text-white hover:bg-white/10"
                >
                  <span className="capitalize">{sol.primaryKeyword}</span>
                </Link>
              </div>
            </div>
            <figure>
              <ShowcaseImage image={BRIDGE_IMAGE[r.id]} frame="dark" />
              <figcaption className="mt-2 text-center text-xs text-slate-400">Real ShootPortal screens, shown with sample client data.</figcaption>
            </figure>
          </div>
        </section>

        <Section eyebrow="FAQ" title="Template questions">
          <SolutionFaq items={c.faq.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />
        </Section>

        <RelatedNext
          tools={r.tools}
          resources={RESOURCES.filter((x) => x.category === r.category && x.id !== r.id)
            .map((x) => x.id)
            .slice(0, 2)}
          articles={articles}
          solution={r.solution}
        />

        <FinalCta
          ctaId={`resourcepage:${r.id}:final`}
          ctx={ctx}
          title="Templates help. A system runs the business."
          body="ShootPortal connects requests, estimates, scheduling, client communication, payments, and delivery on one project, in a portal branded to you."
          secondary={{ href: "/resources", label: "More free templates" }}
        />
      </MarketingShell>
    </BrandProvider>
  );
}

import { TOOLS } from "@/lib/tools/registry";
import { RESOURCES } from "@/lib/resources/registry";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { BlogExplorer, type ExplorerGoal, type ExplorerPost } from "@/components/blog/explorer/blog-explorer";
import { platformPortalBrand } from "@/lib/public-host-chrome";
import { requirePlatformMarketingHost } from "@/lib/marketing-host";
import { marketingPageMetadata } from "@/lib/marketing";
import { withBlogFeed } from "@/lib/blog/metadata";
import { categoryPath, getAllArticles, getCategoryLabel, getFeaturedArticle, getPublishedCategories, toCardData } from "@/lib/blog/registry";
import type { BlogArticle } from "@/lib/blog/types";
import { blogIndexJsonLd, jsonLdString } from "@/lib/blog/structured-data";
import { loadBlogRenderContext } from "@/lib/blog/render-context";

export const revalidate = 300;

/** Reader goals: every blog category belongs to exactly one, in this order on the page. */
const GUIDE_GROUPS = [
  { id: "starting", title: "Starting a business", blurb: "Launching and growing a drone or real estate media business.", categories: ["drone-business", "real-estate-photography"] },
  { id: "drone", title: "Drone rules and flying", blurb: "FAA rules, flying skills, apps and gear for drone pilots.", categories: ["drone-flying"] },
  { id: "shooting", title: "Shooting and editing", blurb: "Gear, lighting, shot lists, 3D tours and editing.", categories: ["shooting-editing"] },
  { id: "clients", title: "Getting clients", blurb: "Finding agents, marketing, reviews and your website.", categories: ["getting-clients"] },
  { id: "pricing", title: "Pricing and getting paid", blurb: "What to charge, quotes, taxes and getting paid first.", categories: ["pricing-payments"] },
  { id: "delivery", title: "Delivery and clients", blurb: "Delivering files, managing clients and automating hand-offs.", categories: ["media-delivery", "client-management", "business-automation"] },
  { id: "comparisons", title: "Software comparisons", blurb: "Side-by-side looks at the tools photographers weigh.", categories: ["software-comparisons"] },
  { id: "answers", title: "Quick answers", blurb: "Short, direct answers to specific questions.", categories: ["answers"] },
] as const;

/** Example searches shown under the search box (each should match several guides). */
const POPULAR_SEARCHES = ["Part 107", "drone pricing", "twilight photos", "MLS photo size", "get more clients", "HDR", "deliver photos", "contract"];

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

/** Went live in the last 7 days (the page renders per request, so this stays current). */
function publishedThisWeek(a: BlogArticle): boolean {
  return Date.now() - Date.parse(`${a.publishedAt}T12:00:00Z`) < WEEK_MS;
}

function kindOf(a: BlogArticle): ExplorerPost["kind"] {
  if (a.category === "answers") return "answer";
  if (a.disclosure || a.category === "software-comparisons") return "comparison";
  return "guide";
}

export const metadata: Metadata = withBlogFeed(marketingPageMetadata({
    fileOgImage: true,
  title: "Blog: Business Guides for Photographers",
  description:
    "Guides for real estate photographers, drone pilots and videographers: local SEO, websites, booking, pricing, delivery, payments and software comparisons.",
  path: "/blog",
}));

export default async function BlogIndexPage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();
  const articles = getAllArticles();
  const toPost = (a: BlogArticle): ExplorerPost => ({ ...toCardData(a), kind: kindOf(a), isNew: publishedThisWeek(a) });
  const posts = articles.map(toPost);
  const featured = toPost(getFeaturedArticle());
  const published = getPublishedCategories();
  const live = new Set<string>(published.map((c) => c.slug));
  const goals: ExplorerGoal[] = GUIDE_GROUPS.map((g) => ({
    id: g.id,
    title: g.title,
    blurb: g.blurb,
    categories: g.categories,
    hubs: g.categories.filter((c) => live.has(c)).map((c) => ({ href: categoryPath(c), label: `${getCategoryLabel(c)} hub` })),
  })).filter((g) => posts.some((p) => (g.categories as readonly string[]).includes(p.categorySlug)));
  const trialNote = ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null;

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={trialNote}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(blogIndexJsonLd(articles)) }} />
        <BlogExplorer posts={posts} goals={goals} featured={featured} popular={POPULAR_SEARCHES} topicCount={published.length} />
        <div className="mk-blog">
          {/* Slim trial band */}
          <section aria-label="Try ShootPortal" className="border-y border-[#E2E8F0] bg-[#EEF2FF]">
            <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-4 py-6 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
              <p className="max-w-3xl text-base leading-relaxed text-[#1E293B]">
                <strong className="font-semibold text-[#0F172A]">Run the business behind the shoot:</strong> a website with a page for every town you serve, booking,
                delivery and payments {ctx.studioMonthly ? <>for {ctx.studioMonthly}/month</> : <>in one plan</>}.
                {ctx.trialDays > 0 ? <> Try it free for {ctx.trialDays} days.</> : null}
              </p>
              <Link
                href="/signup"
                data-sp-cta="blog:index-band"
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg bg-[#4F46E5] px-5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-[#4338CA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
              >
                {ctx.trialDays > 0 ? "Start your free trial" : "Start free"} <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </section>

          {/* Directory: every published guide as a plain link, grouped by goal (also what crawlers follow). */}
          <section aria-labelledby="directory-heading" className="bg-white">
            <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
              <h2 id="directory-heading" className="text-2xl font-semibold tracking-tight text-[#0F172A] sm:text-3xl">
                Every guide, by topic
              </h2>
              <p className="mt-2 max-w-2xl text-[#475569]">The whole library on one screen. Use your browser&apos;s find (Ctrl or Cmd + F) or the search above.</p>
              <div className="mt-10 gap-x-10 [column-fill:_balance] sm:columns-2 lg:columns-3">
                {goals.map((g) => {
                  const list = posts.filter((p) => g.categories.includes(p.categorySlug)).sort((x, y) => x.title.localeCompare(y.title));
                  return (
                    <div key={g.id} className="mb-10 break-inside-avoid">
                      <h3 className="flex items-baseline justify-between border-b border-[#E2E8F0] pb-2 text-sm font-bold uppercase tracking-[0.12em] text-[#0F172A]">
                        {g.title} <span className="font-mono text-xs text-[#94A3B8]">{list.length}</span>
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {list.map((p) => (
                          <li key={p.slug}>
                            <Link href={`/blog/${p.slug}`} className="text-[0.9rem] leading-snug text-[#334155] transition hover:text-[#4F46E5]">
                              {p.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                      {g.hubs.length ? (
                        <p className="mt-3 flex flex-wrap gap-x-3 text-xs">
                          {g.hubs.map((h) => (
                            <Link key={h.href} href={h.href} className="font-semibold text-[#4F46E5] hover:underline">
                              {h.label}
                            </Link>
                          ))}
                        </p>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Free tools and templates */}
          <section aria-labelledby="free-tools-heading" className="border-t border-[#E2E8F0] bg-[#F8FAFC]">
            <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
              <h2 id="free-tools-heading" className="text-2xl font-semibold tracking-tight text-[#0F172A] sm:text-3xl">
                Free tools and templates
              </h2>
              <p className="mt-2 max-w-2xl text-[#475569]">Put the guides to work: price a job, send a quote, or download a ready-made template.</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {[...TOOLS.map((t) => ({ href: t.path, title: t.name, summary: t.summary, kind: "Free tool" })), ...RESOURCES.slice(0, 3).map((r) => ({ href: r.path, title: r.name, summary: r.summary, kind: "Free template" }))].map((x) => (
                  <li key={x.href}>
                    <Link href={x.href} className="flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-4 transition hover:border-[#C7D2FE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]">
                      <span className="text-xs font-semibold text-[#4F46E5]">{x.kind}</span>
                      <span className="mt-1 font-semibold text-[#0F172A]">{x.title.charAt(0).toUpperCase() + x.title.slice(1)}</span>
                      <span className="mt-1 text-sm leading-relaxed text-[#475569]">{x.summary}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm">
                <Link href="/resources" className="font-semibold text-[#4F46E5] hover:underline">
                  Browse all templates
                </Link>
              </p>
            </div>
          </section>

          {/* CTA */}
          <section className="relative overflow-hidden bg-[#0F172A]">
            <div
              className="pointer-events-none absolute inset-0"
              style={{ background: "radial-gradient(ellipse 60% 60% at 70% 10%, rgba(79,70,229,0.4), transparent 60%)" }}
              aria-hidden
            />
            <div className="relative mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:py-20">
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Stop juggling five different tools.</h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
                ShootPortal keeps requests, estimates, scheduling, media review, payments, and delivery on the same project,
                with client messages alongside, in a portal branded to your business.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/signup"
                  data-sp-cta="blog:index-cta"
                  className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#4F46E5] px-7 text-base font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:bg-[#4338CA]"
                >
                  Start your free trial <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link
                  href="/how-it-works"
                  className="inline-flex min-h-12 items-center rounded-lg border border-white/20 px-6 text-base font-medium text-white transition hover:bg-white/10"
                >
                  See how it works
                </Link>
              </div>
              {trialNote ? <p className="mt-4 text-sm text-slate-300">{trialNote}</p> : null}
            </div>
          </section>
        </div>
      </MarketingShell>
    </BrandProvider>
  );
}

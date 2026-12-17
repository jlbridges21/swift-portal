import { TOOLS } from "@/lib/tools/registry";
import { RESOURCES } from "@/lib/resources/registry";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { BlogCard, FeaturedArticleCard } from "@/components/blog/blog-card";
import { WorkflowDiagram } from "@/components/blog/diagrams";
import { platformPortalBrand } from "@/lib/public-host-chrome";
import { requirePlatformMarketingHost } from "@/lib/marketing-host";
import { marketingPageMetadata } from "@/lib/marketing";
import { withBlogFeed } from "@/lib/blog/metadata";
import { categoryPath, getAllArticles, getCategoryLabel, getFeaturedArticle, getPublishedCategories, toCardData } from "@/lib/blog/registry";
import { FOUNDER_BYLINE } from "@/lib/blog/authors";
import { blogIndexJsonLd, jsonLdString } from "@/lib/blog/structured-data";
import { loadBlogRenderContext } from "@/lib/blog/render-context";

export const revalidate = 300;

/** Four reader goals instead of one long list. Every blog category belongs to exactly one group. */
const GUIDE_GROUPS = [
  { id: "starting", title: "Starting a business", blurb: "Getting your drone or real estate photography business off the ground.", categories: ["drone-business", "real-estate-photography"] },
  { id: "drone", title: "Drone rules and flying", blurb: "FAA rules, flying skills, apps and gear for drone pilots.", categories: ["drone-flying"] },
  { id: "shooting", title: "Shooting and editing", blurb: "Gear, lighting, shot lists and editing for listing photos and video.", categories: ["shooting-editing"] },
  { id: "clients", title: "Getting clients", blurb: "Finding agents, getting reviews and marketing your business.", categories: ["getting-clients"] },
  { id: "pricing", title: "Pricing and getting paid", blurb: "What to charge, how to quote, and how to get paid before you deliver.", categories: ["pricing-payments"] },
  { id: "delivery", title: "Delivery and client experience", blurb: "Delivering files, managing clients, and automating the hand-offs.", categories: ["media-delivery", "client-management", "business-automation"] },
  { id: "comparisons", title: "Software comparisons", blurb: "Side-by-side looks at the tools photographers weigh, with dated prices.", categories: ["software-comparisons"] },
  { id: "answers", title: "Quick answers", blurb: "Short, direct answers to specific questions.", categories: ["answers"] },
] as const;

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
  const featured = getFeaturedArticle();
  const cards = articles.map(toCardData);
  const published = new Set<string>(getPublishedCategories().map((c) => c.slug));
  const groups = GUIDE_GROUPS.map((g) => ({ ...g, posts: cards.filter((c) => (g.categories as readonly string[]).includes(c.categorySlug)) })).filter((g) => g.posts.length);
  const trialNote = ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null;

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={trialNote}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(blogIndexJsonLd(articles)) }} />
        <div className="mk-blog">
          {/* Hero */}
          <section className="relative overflow-hidden border-b border-[#E2E8F0]">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 80% 55% at 50% -10%, rgba(79,70,229,0.16), transparent 60%), radial-gradient(ellipse 40% 40% at 90% 30%, rgba(124,58,237,0.08), transparent 60%), linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 80%)",
              }}
              aria-hidden
            />
            <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-14 sm:px-6 sm:pt-20 lg:px-8">
              <div className="mx-auto max-w-3xl text-center">
                <p className="mk-enter text-sm font-semibold uppercase tracking-[0.16em] text-[#4F46E5]">The ShootPortal Blog</p>
                <h1 className="mt-4 text-[2.1rem] font-bold leading-[1.1] tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.4rem]">
                  Run the business behind{" "}
                  <span className="bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] bg-clip-text text-transparent">the shoot.</span>
                </h1>
                <p className="mk-enter mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg" style={{ animationDelay: "120ms" }}>
                  Honest software comparisons and practical workflows for drone pilots, real estate photographers,
                  videographers, and media teams. {FOUNDER_BYLINE}
                </p>
              </div>
              <div className="mx-auto mt-12 max-w-6xl">
                <FeaturedArticleCard post={toCardData(featured)} />
              </div>
            </div>
          </section>

          {/* Slim CTA right after the featured post, so phones see an offer before the long list. */}
          <section aria-label="Try ShootPortal" className="border-b border-[#E2E8F0] bg-[#EEF2FF]">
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

          {/* All articles, grouped by what the reader is trying to do */}
          <section aria-labelledby="all-articles" className="bg-[#F8FAFC]">
            <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
              <h2 id="all-articles" className="text-2xl font-semibold tracking-tight text-[#0F172A] sm:text-3xl">
                All guides
              </h2>
              <nav aria-label="Guide topics" className="mt-4 flex flex-wrap gap-2">
                {groups.map((g) => (
                  <a
                    key={g.id}
                    href={`#${g.id}`}
                    className="inline-flex min-h-10 items-center rounded-full border border-[#E2E8F0] bg-white px-4 text-sm font-semibold text-[#0F172A] transition hover:border-[#C7D2FE] hover:text-[#4F46E5]"
                  >
                    {g.title} <span className="ml-1.5 text-[#94A3B8]">{g.posts.length}</span>
                  </a>
                ))}
              </nav>
              <div className="mt-10 space-y-16">
                {groups.map((g) => (
                  <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-24">
                    <h2 id={`${g.id}-title`} className="text-xl font-semibold tracking-tight text-[#0F172A]">{g.title}</h2>
                    <p className="mt-1 text-sm text-[#475569]">
                      {g.blurb}{" "}
                      {g.categories
                        .filter((slug) => published.has(slug))
                        .map((slug, i) => (
                          <span key={slug}>
                            {i ? " · " : null}
                            <Link href={categoryPath(slug)} className="font-semibold text-[#4F46E5] hover:text-[#3730A3]">
                              All {getCategoryLabel(slug).toLowerCase()} guides
                            </Link>
                          </span>
                        ))}
                    </p>
                    <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {g.posts.slice(0, 3).map((post) => (
                        <BlogCard key={post.slug} post={post} />
                      ))}
                    </div>
                    {g.posts.length > 3 ? (
                      <ul className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                        {g.posts.slice(3).map((post) => (
                          <li key={post.slug}>
                            <Link href={`/blog/${post.slug}`} className="inline-flex items-start gap-2 text-[0.95rem] font-medium text-[#1E293B] hover:text-[#4F46E5]">
                              <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-[#4F46E5]" aria-hidden />
                              {post.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </section>
                ))}
              </div>
            </div>
          </section>

          {/* Workflow strip */}
          <section aria-labelledby="workflow-heading" className="border-t border-[#E2E8F0] bg-white">
            <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#4F46E5]">What we write about</p>
                <h2 id="workflow-heading" className="mt-3 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
                  Every stage of the job, from first request to final delivery.
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#475569]">
                  Most media businesses lose time in the handoffs between stages, not in the shoot itself. Our guides
                  focus on those handoffs.
                </p>
              </div>
              <div className="mt-10">
                <WorkflowDiagram />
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

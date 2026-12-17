import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { BlogCard } from "@/components/blog/blog-card";
import { platformPortalBrand } from "@/lib/public-host-chrome";
import { requirePlatformMarketingHost } from "@/lib/marketing-host";
import { marketingPageMetadata } from "@/lib/marketing";
import { withBlogFeed } from "@/lib/blog/metadata";
import { categoryPath, getArticlesInCategory, getCategory, getPublishedCategories, toCardData } from "@/lib/blog/registry";
import { BLOG_CATEGORIES } from "@/lib/blog/types";
import { blogCategoryJsonLd, jsonLdString } from "@/lib/blog/structured-data";
import { loadBlogRenderContext } from "@/lib/blog/render-context";

export const revalidate = 300;
// Hubs for categories whose first article is still scheduled render once it goes live.
export const dynamicParams = true;

type PageProps = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return BLOG_CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const c = getCategory(category);
  if (!c || getArticlesInCategory(c.slug).length === 0) return { title: "Not found", robots: { index: false, follow: false } };
  return withBlogFeed(marketingPageMetadata({ title: c.seoTitle, description: c.metaDescription, path: categoryPath(c.slug) }));
}

export default async function BlogCategoryPage({ params }: PageProps) {
  await requirePlatformMarketingHost();
  const { category } = await params;
  const c = getCategory(category);
  const articles = c ? getArticlesInCategory(c.slug) : [];
  if (!c || articles.length === 0) notFound();

  const ctx = await loadBlogRenderContext();
  const trialNote = ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null;
  const others = getPublishedCategories().filter((o) => o.slug !== c.slug);

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={trialNote}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(blogCategoryJsonLd(c, articles)) }} />
        <div className="mk-blog">
          <section className="relative overflow-hidden border-b border-[#E2E8F0]">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 80% 55% at 50% -10%, rgba(79,70,229,0.14), transparent 60%), linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 80%)",
              }}
              aria-hidden
            />
            <div className="relative mx-auto max-w-4xl px-4 pb-12 pt-10 sm:px-6 sm:pt-14 lg:px-8">
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#64748B]">
                  <li>
                    <Link href="/blog" className="hover:text-[#0F172A]">
                      Blog
                    </Link>
                  </li>
                  <li aria-hidden>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </li>
                  <li className="font-medium text-[#4F46E5]">{c.label}</li>
                </ol>
              </nav>
              <h1 className="mt-5 text-[2rem] font-bold leading-[1.12] tracking-tight text-[#0F172A] sm:text-[2.6rem] lg:text-5xl lg:leading-[1.08]">
                {c.hubTitle}
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#475569] sm:text-lg">{c.intro}</p>
              <ul className="mt-6 flex flex-wrap gap-3">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#C7D2FE] bg-white px-4 text-sm font-semibold text-[#4F46E5] transition hover:border-[#4F46E5]"
                    >
                      {l.label} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section aria-labelledby="category-articles" className="bg-[#F8FAFC]">
            <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
              <h2 id="category-articles" className="text-2xl font-semibold tracking-tight text-[#0F172A]">
                {articles.length} {articles.length === 1 ? "guide" : "guides"}
              </h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {articles.map((a) => (
                  <BlogCard key={a.slug} post={toCardData(a)} />
                ))}
              </div>

              {others.length ? (
                <nav aria-label="Other topics" className="mt-16">
                  <h2 className="text-lg font-semibold text-[#0F172A]">More topics</h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {others.map((o) => (
                      <li key={o.slug}>
                        <Link
                          href={categoryPath(o.slug)}
                          className="inline-flex min-h-10 items-center rounded-full border border-[#E2E8F0] bg-white px-4 text-sm font-semibold text-[#0F172A] transition hover:border-[#C7D2FE] hover:text-[#4F46E5]"
                        >
                          {o.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              ) : null}
            </div>
          </section>
        </div>
      </MarketingShell>
    </BrandProvider>
  );
}

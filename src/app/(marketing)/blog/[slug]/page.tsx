import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { ArticleLayout } from "@/components/blog/article-layout";
import { platformPortalBrand } from "@/lib/public-host-chrome";
import { requirePlatformMarketingHost } from "@/lib/marketing-host";
import { getAllArticles, getArticle, getCategoryLabel, getRelatedArticles, getScheduledArticle, publishMoment, toCardData } from "@/lib/blog/registry";
import { ComingSoonArticle } from "@/components/blog/coming-soon-article";
import { formatBlogDate } from "@/lib/blog/format";
import { getBlogAuthor } from "@/lib/blog/authors";
import { blogArticleMetadata } from "@/lib/blog/metadata";
import { articleJsonLd, jsonLdString } from "@/lib/blog/structured-data";
import { loadBlogRenderContext } from "@/lib/blog/render-context";

export const revalidate = 300;

/** Related published guides, topped up with the newest ones so the page never ends empty. */
function readWhileYouWait(a: Parameters<typeof getRelatedArticles>[0]) {
  const out = getRelatedArticles(a);
  for (const r of getAllArticles()) {
    if (out.length >= 3) break;
    if (!out.includes(r)) out.push(r);
  }
  return out;
}

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) {
    const soon = getScheduledArticle(slug);
    if (soon) return { title: `${soon.seoTitle} (coming ${formatBlogDate(soon.publishedAt)})`, description: soon.description, robots: { index: false, follow: true } };
    return { title: "Not found", robots: { index: false, follow: false } };
  }
  return blogArticleMetadata(article, getBlogAuthor(article.authorId), getCategoryLabel(article.category));
}

export default async function BlogArticlePage({ params }: PageProps) {
  await requirePlatformMarketingHost();
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) {
    // Written and scheduled, not yet live: a "coming soon" page instead of a 404 (noindex).
    const soon = getScheduledArticle(slug);
    if (!soon) notFound();
    const soonCtx = await loadBlogRenderContext();
    return (
      <BrandProvider brand={platformPortalBrand()}>
        <MarketingShell trialNote={soonCtx.trialDays > 0 ? `${soonCtx.trialDays} days free. No credit card required.` : null}>
          <ComingSoonArticle
            article={soon}
            categoryLabel={getCategoryLabel(soon.category)}
            publishAt={publishMoment(soon.publishedAt)}
            readNow={readWhileYouWait(soon).map(toCardData)}
          />
        </MarketingShell>
      </BrandProvider>
    );
  }

  const author = getBlogAuthor(article.authorId);
  const categoryLabel = getCategoryLabel(article.category);
  const ctx = await loadBlogRenderContext();
  const trialNote = ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null;

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={trialNote}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(articleJsonLd(article, author, categoryLabel)) }}
        />
        <ArticleLayout
          article={article}
          author={author}
          categoryLabel={categoryLabel}
          related={getRelatedArticles(article).map(toCardData)}
          ctx={ctx}
        />
      </MarketingShell>
    </BrandProvider>
  );
}

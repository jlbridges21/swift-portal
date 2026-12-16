import type { BlogArticle, BlogAuthor } from "@/lib/blog/types";
import { getCanonicalSiteUrl, SITE, SITE_ICONS } from "@/lib/site-metadata";

/** JSON-LD builders. Only factual properties; no ratings or review markup. */

/**
 * Official ShootPortal profiles, for Organization.sameAs. Add only real, owned profile URLs
 * (YouTube, Instagram, LinkedIn, Facebook) when the owner confirms them.
 */
export const ORGANIZATION_SAME_AS: readonly string[] = ["https://www.g2.com/products/shootportal/reviews"];

export function organization(base: string) {
  return {
    "@type": "Organization",
    "@id": `${base}/#organization`,
    name: SITE.name,
    url: base,
    description: SITE.definition,
    logo: { "@type": "ImageObject", url: `${base}${SITE_ICONS.logoMark}` },
    founder: founderPerson(base),
    email: "hello@shootportal.app",
    sameAs: ORGANIZATION_SAME_AS,
  };
}

/** The founder as a schema.org Person; facts come from the blog author record. */
export function founderPerson(base: string) {
  return {
    "@type": "Person",
    "@id": `${base}/about#founder`,
    name: "Jackson Bridges",
    jobTitle: "Founder & Developer, ShootPortal",
    url: `${base}/about`,
    hasCredential: "FAA Part 107 Certified Remote Pilot",
  };
}

export function articleJsonLd(article: BlogArticle, author: BlogAuthor, categoryLabel: string) {
  const base = getCanonicalSiteUrl();
  const url = `${base}/blog/${article.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: article.title,
        description: article.description,
        url,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        image: [`${url}/opengraph-image`],
        datePublished: article.publishedAt,
        dateModified: article.updatedAt ?? article.publishedAt,
        author: { "@type": "Person", name: author.name, jobTitle: author.role, url: `${base}/about` },
        publisher: { "@id": `${base}/#organization` },
        articleSection: categoryLabel,
        keywords: [article.primaryKeyword, ...article.secondaryKeywords].join(", "),
        inLanguage: "en-US",
        isPartOf: { "@type": "Blog", "@id": `${base}/blog#blog`, name: `${SITE.name} Blog` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: base },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${base}/blog` },
          { "@type": "ListItem", position: 3, name: categoryLabel, item: `${base}/blog/category/${article.category}` },
          { "@type": "ListItem", position: 4, name: article.title, item: url },
        ],
      },
      ...(article.faqs?.length
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              mainEntity: article.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answerText } })),
            },
          ]
        : []),
      organization(base),
    ],
  };
}

export function blogIndexJsonLd(articles: readonly BlogArticle[]) {
  const base = getCanonicalSiteUrl();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${base}/blog#blog`,
        name: `${SITE.name} Blog`,
        url: `${base}/blog`,
        publisher: { "@id": `${base}/#organization` },
        blogPost: articles.map((a) => ({
          "@type": "BlogPosting",
          headline: a.title,
          url: `${base}/blog/${a.slug}`,
          datePublished: a.publishedAt,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: base },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${base}/blog` },
        ],
      },
      organization(base),
    ],
  };
}

/** A category hub: CollectionPage listing its articles + breadcrumb Home > Blog > Category. */
export function blogCategoryJsonLd(
  category: { slug: string; label: string; hubTitle: string; metaDescription: string },
  articles: readonly BlogArticle[]
) {
  const base = getCanonicalSiteUrl();
  const url = `${base}/blog/category/${category.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#page`,
        url,
        name: category.hubTitle,
        description: category.metaDescription,
        inLanguage: "en-US",
        isPartOf: { "@id": `${base}/blog#blog` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: articles.map((a, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${base}/blog/${a.slug}`,
            name: a.title,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: base },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${base}/blog` },
          { "@type": "ListItem", position: 3, name: category.label, item: url },
        ],
      },
      organization(base),
    ],
  };
}

/** Serialize for a <script type="application/ld+json">; escapes `<` so content can't close the tag. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

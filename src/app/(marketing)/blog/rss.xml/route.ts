import { getAllArticles, getCategoryLabel } from "@/lib/blog/registry";
import { getBlogAuthor } from "@/lib/blog/authors";
import { isPlatformHost } from "@/lib/llms-txt";
import { getCanonicalSiteUrl, SITE } from "@/lib/site-metadata";

/** RSS 2.0 feed of every blog article, newest first. Rebuilt hourly. */
export const revalidate = 3600;

const xml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

/** Article dates are calendar days; publish them at noon UTC so no timezone shifts the day. */
const rfc822 = (day: string) => new Date(`${day}T12:00:00Z`).toUTCString();

export async function GET() {
  if (!(await isPlatformHost())) return new Response("Not found", { status: 404 });
  const base = getCanonicalSiteUrl();
  const articles = getAllArticles();
  const newest = articles.reduce((m, a) => ((a.updatedAt ?? a.publishedAt) > m ? (a.updatedAt ?? a.publishedAt) : m), "1970-01-01");

  const items = articles
    .map((a) => {
      const url = `${base}/blog/${a.slug}`;
      const author = getBlogAuthor(a.authorId);
      return [
        "    <item>",
        `      <title>${xml(a.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <description>${xml(a.description)}</description>`,
        `      <category>${xml(getCategoryLabel(a.category))}</category>`,
        `      <dc:creator>${xml(author.name)}</dc:creator>`,
        `      <pubDate>${rfc822(a.publishedAt)}</pubDate>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">',
    "  <channel>",
    `    <title>${xml(`${SITE.name} Blog`)}</title>`,
    `    <link>${base}/blog</link>`,
    `    <description>${xml("Guides for real estate photographers, drone pilots and videographers: pricing, delivery, booking, clients and software comparisons.")}</description>`,
    "    <language>en-us</language>",
    `    <lastBuildDate>${rfc822(newest)}</lastBuildDate>`,
    `    <atom:link href="${base}/blog/rss.xml" rel="self" type="application/rss+xml" />`,
    items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=3600" },
  });
}

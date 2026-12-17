import { NextResponse } from "next/server";
import { assertCronAuthorized, cronDryRunRequested } from "@/lib/cron-auth";
import { categoryPath, getArticlesPublishedOn } from "@/lib/blog/registry";
import { PLATFORM_INDEXNOW_KEY } from "@/lib/blog/indexnow";
import { getCanonicalSiteUrl } from "@/lib/site-metadata";
import { isSubmittableHost, submitIndexNow } from "@/lib/website/discovery/indexnow";

export const dynamic = "force-dynamic";

/**
 * Daily, shortly after scheduled blog articles go live (12:00 UTC on their publish day): tells
 * IndexNow engines (Bing and partners) about today's new articles, their category hubs, the blog
 * index and the RSS feed. Google picks them up from the sitemap and internal links. Publishing
 * itself needs no job: pages check the publish date on every render.
 */
export async function GET(request: Request) {
  const denied = assertCronAuthorized(request);
  if (denied) return denied;
  const today = new Date().toISOString().slice(0, 10);
  const articles = getArticlesPublishedOn(today);
  const base = getCanonicalSiteUrl();
  const hostname = new URL(base).hostname;
  const urls = articles.length
    ? [...new Set([...articles.map((a) => `${base}/blog/${a.slug}`), ...articles.map((a) => `${base}${categoryPath(a.category)}`), `${base}/blog`, `${base}/blog/rss.xml`])]
    : [];
  const submit =
    urls.length > 0 &&
    !cronDryRunRequested(request) &&
    process.env.VERCEL_ENV === "production" &&
    process.env.INDEXNOW_DISABLED !== "1" &&
    isSubmittableHost(hostname);
  if (!submit) return NextResponse.json({ ok: true, day: today, published: articles.map((a) => a.slug), submitted: false, urls });
  const outcome = await submitIndexNow({ hostname, key: PLATFORM_INDEXNOW_KEY, urls });
  if (outcome.kind !== "accepted") console.warn("[cron/blog-publish] indexnow", outcome);
  return NextResponse.json({ ok: true, day: today, published: articles.map((a) => a.slug), submitted: true, outcome });
}

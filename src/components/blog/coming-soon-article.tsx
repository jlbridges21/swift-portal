import Link from "next/link";
import { ArrowRight, BellRing, CalendarClock, ChevronRight, Rss } from "lucide-react";
import { BlogCard, type BlogCardData } from "@/components/blog/blog-card";
import { BlogCoverArt } from "@/components/blog/cover-art";
import { ComingSoonCountdown } from "@/components/blog/coming-soon-countdown";
import type { BlogArticle } from "@/lib/blog/types";
import { formatBlogDate } from "@/lib/blog/format";

/**
 * Shown at /blog/{slug} for an article that is written but not yet published (see
 * isPublished in lib/blog/registry). Internal links can point at scheduled articles, so a reader
 * who follows one early gets this page, with a countdown and what to read meanwhile, not a 404.
 */
export function ComingSoonArticle({
  article,
  categoryLabel,
  publishAt,
  readNow,
}: {
  article: BlogArticle;
  categoryLabel: string;
  publishAt: number;
  readNow: BlogCardData[];
}) {
  const date = formatBlogDate(article.publishedAt);
  const outline = article.sections.map((s) => s.tocLabel ?? s.title);

  return (
    <div className="mk-blog">
      <section className="relative overflow-hidden border-b border-[#E2E8F0]">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 50% -15%, rgba(79,70,229,0.16), transparent 60%), radial-gradient(ellipse 40% 40% at 92% 30%, rgba(124,58,237,0.08), transparent 60%), linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 pb-14 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_24rem] lg:px-8">
          <div>
            <nav aria-label="Breadcrumb" className="mk-enter">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#64748B]">
                <li>
                  <Link href="/blog" className="hover:text-[#0F172A]">
                    Blog
                  </Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="h-3.5 w-3.5" />
                </li>
                <li className="font-medium text-[#4F46E5]">{categoryLabel}</li>
              </ol>
            </nav>
            <p className="mk-enter mt-6 inline-flex items-center gap-2 rounded-full border border-[#C7D2FE] bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#4F46E5]">
              <CalendarClock className="h-3.5 w-3.5" aria-hidden />
              Coming <time dateTime={article.publishedAt}>{date}</time>
            </p>
            <h1 className="mt-5 text-[2rem] font-bold leading-[1.12] tracking-tight text-[#0F172A] sm:text-[2.6rem] lg:text-[2.9rem] lg:leading-[1.08]">
              {article.title}
            </h1>
            <p className="mk-enter mt-5 max-w-2xl text-lg leading-relaxed text-[#475569]" style={{ animationDelay: "60ms" }}>
              {article.description}
            </p>
            <div className="mk-enter mt-8" style={{ animationDelay: "120ms" }}>
              <p className="mb-3 text-sm font-semibold text-[#0F172A]">This guide publishes in</p>
              <ComingSoonCountdown publishAt={publishAt} />
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/blog/rss.xml"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 text-sm font-semibold text-[#0F172A] transition hover:border-[#C7D2FE] hover:text-[#4F46E5]"
              >
                <Rss className="h-4 w-4" aria-hidden /> Follow the blog by RSS
              </a>
              <Link
                href="/blog"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#4F46E5] px-4 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-[#4338CA]"
              >
                Browse published guides <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>

          <aside className="self-start rounded-[1.75rem] border border-[#E2E8F0] bg-white/90 p-3 shadow-[0_40px_80px_-50px_rgba(15,23,42,0.55)] backdrop-blur">
            <div className="relative overflow-hidden rounded-[1.25rem]">
              <BlogCoverArt variant={article.cover.variant} tint={article.cover.tint} idPrefix={`soon-${article.slug}`} label={article.cover.label} title={article.cover.alt} />
              <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 rounded-xl bg-[#0F172A]/80 px-3 py-2 text-xs font-semibold text-white backdrop-blur">
                <BellRing className="h-3.5 w-3.5 text-[#A5B4FC]" aria-hidden /> In the edit bay until {date}
              </div>
            </div>
            {outline.length ? (
              <div className="px-3 pb-3 pt-5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#64748B]">What it covers</p>
                <ol className="mt-3 space-y-2.5">
                  {outline.slice(0, 7).map((label, i) => (
                    <li key={i} className="flex gap-3 text-sm leading-snug text-[#334155]">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] font-mono text-[0.65rem] font-bold text-[#4F46E5]">
                        {i + 1}
                      </span>
                      {label}
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}
          </aside>
        </div>
      </section>

      {readNow.length ? (
        <section aria-labelledby="read-now" className="bg-[#F8FAFC]">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
            <h2 id="read-now" className="text-2xl font-semibold tracking-tight text-[#0F172A]">
              Read these while you wait
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {readNow.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}

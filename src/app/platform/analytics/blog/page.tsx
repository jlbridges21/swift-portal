import Link from "next/link";
import { requireSuperAdminPage } from "@/lib/admin-access";
import { buildArticles } from "@/lib/analytics/aggregate";
import { loadDashboard, rangeQuery, type DashboardSearchParams } from "@/lib/analytics/dashboard";
import { AnalyticsPageHeader } from "@/components/platform/analytics/page-header";
import { ArticleTable } from "@/components/platform/analytics/article-table";
import { Panel, fmtInt, fmtMoney } from "@/components/platform/analytics/ui";

export const dynamic = "force-dynamic";

export default async function BlogAnalyticsPage({ searchParams }: { searchParams: Promise<DashboardSearchParams> }) {
  await requireSuperAdminPage();
  const sp = await searchParams;
  const { range, loaded, lifecycles } = await loadDashboard(sp);
  const rows = buildArticles(loaded.current, lifecycles);
  const q = rangeQuery(range);
  const active = rows.filter((r) => r.pageviews > 0);
  const views = rows.reduce((n, r) => n + r.pageviews, 0);
  const signups = rows.reduce((n, r) => n + r.first.registrations, 0);
  const paying = rows.reduce((n, r) => n + r.first.paid, 0);
  const revenue = rows.reduce((n, r) => n + r.first.revenueCents, 0);
  const topViews = [...rows].sort((a, b) => b.pageviews - a.pageviews)[0];
  const topSignups = [...rows].sort((a, b) => b.first.registrations - a.first.registrations)[0];

  return (
    <div className="space-y-6">
      <AnalyticsPageHeader title="Content" range={range} loaded={loaded} />

      <section aria-label="Summary" className="rounded-2xl border border-border bg-card p-4 text-sm text-heading shadow-sm sm:p-5">
        <p>
          <strong>{fmtInt(active.length)}</strong> of {fmtInt(rows.length)} articles were read in this range, <strong>{fmtInt(views)}</strong> views in all.{" "}
          {signups ? (
            <>
              They were the first article for <strong>{fmtInt(signups)}</strong> sign-up{signups === 1 ? "" : "s"}
              {paying ? (
                <>
                  , <strong>{fmtInt(paying)}</strong> now paying ({fmtMoney(revenue)} collected in this range)
                </>
              ) : null}
              .
            </>
          ) : (
            "No sign-up started from an article in this range."
          )}
        </p>
        {topViews && topViews.pageviews > 0 ? (
          <p className="mt-1 text-muted">
            Most read:{" "}
            <Link href={`/platform/analytics/blog/${topViews.slug}${q}`} className="font-medium text-indigo-600 hover:underline">
              {topViews.title}
            </Link>{" "}
            ({fmtInt(topViews.pageviews)} views)
            {topSignups && topSignups.first.registrations > 0 ? (
              <>
                {" "}
                · Most sign-ups:{" "}
                <Link href={`/platform/analytics/blog/${topSignups.slug}${q}`} className="font-medium text-indigo-600 hover:underline">
                  {topSignups.title}
                </Link>{" "}
                ({fmtInt(topSignups.first.registrations)})
              </>
            ) : null}
          </p>
        ) : null}
      </section>

      <Panel
        title="Articles"
        description="Traffic is counted in this range. Sign-ups credit businesses that signed up in this range: first touch (first article read), last touch (last article before sign-up) or assisted (read at any point). Sign-ups with no tracking are never credited to an article."
      >
        <ArticleTable rows={rows} rangeQuery={q} />
      </Panel>
    </div>
  );
}

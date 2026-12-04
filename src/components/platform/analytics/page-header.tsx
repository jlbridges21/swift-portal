import type { ReactNode } from "react";
import { Suspense } from "react";
import Link from "next/link";
import { BookOpen, MoreHorizontal, Stethoscope } from "lucide-react";
import { RangePicker } from "@/components/platform/analytics/controls";
import { Notice } from "@/components/platform/analytics/ui";
import type { ReportRange } from "@/lib/analytics/range";
import type { LoadedReport } from "@/lib/analytics/report-data";
import { consoleDate } from "@/lib/platform-time";
import { startOfLocalDay } from "@/lib/analytics/range";

/** "Nov 5 – Dec 4, 2026" from a report range (local days → console dates). */
export function rangeText(range: Pick<ReportRange, "startDay" | "endDay" | "tz">): string {
  // Noon of each local day, so the console zone prints the same calendar day.
  const noon = (day: string) => new Date(startOfLocalDay(day, range.tz).getTime() + 12 * 3_600_000);
  const a = consoleDate(noon(range.startDay));
  const b = consoleDate(noon(range.endDay));
  if (a === b) return a;
  const sameYear = a.slice(-4) === b.slice(-4);
  return `${sameYear ? a.slice(0, -6) : a} – ${b}`;
}

/** The "⋯" menu: pages that are no longer tabs but must stay reachable. */
export function AnalyticsMoreMenu() {
  return (
    <details className="group relative">
      <summary
        className="inline-flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-lg border border-border bg-card text-muted hover:text-heading [&::-webkit-details-marker]:hidden"
        aria-label="More analytics pages"
      >
        <MoreHorizontal className="h-4 w-4" aria-hidden />
      </summary>
      <div className="absolute right-0 z-40 mt-1 w-56 rounded-lg border border-border bg-card p-1 text-sm shadow-lg">
        <Link href="/platform/analytics/definitions" className="flex items-center gap-2 rounded-md px-3 py-2 text-heading hover:bg-subtle">
          <BookOpen className="h-4 w-4 text-muted" aria-hidden />
          How numbers are counted
        </Link>
        <Link href="/platform/analytics/diagnostics" className="flex items-center gap-2 rounded-md px-3 py-2 text-heading hover:bg-subtle">
          <Stethoscope className="h-4 w-4 text-muted" aria-hidden />
          Tracking health
        </Link>
      </div>
    </details>
  );
}

/**
 * One-line, sticky header for every Analytics page: title, the dates covered, the range control
 * and the "⋯" menu. Pass `range={null}` on pages that do not use the analytics range.
 */
export function AnalyticsPageHeader({
  title,
  range,
  rangeLabel,
  loaded,
  children,
}: {
  title: ReactNode;
  range: ReportRange | null;
  /** Replaces the dates text (e.g. "Last 28 days (Google)"). */
  rangeLabel?: string;
  loaded?: Pick<LoadedReport, "tablesReady" | "truncated" | "loadError">;
  children?: ReactNode;
}) {
  return (
    <div className="mb-6 space-y-3">
      <div className="sticky top-[var(--platform-sticky-top,0px)] z-20 -mx-1 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-border bg-card/95 px-3 py-2 shadow-sm backdrop-blur">
        <h1 className="min-w-0 truncate text-base font-semibold text-heading sm:text-lg">{title}</h1>
        {rangeLabel || range ? <span className="hidden text-xs text-muted md:inline">{rangeLabel ?? rangeText(range!)}</span> : null}
        <div className="ml-auto flex flex-wrap items-center gap-2">
          {children}
          {range ? (
            <Suspense fallback={null}>
              <RangePicker preset={range.preset} startDay={range.startDay} endDay={range.endDay} />
            </Suspense>
          ) : null}
          <AnalyticsMoreMenu />
        </div>
      </div>
      {loaded && !loaded.tablesReady ? (
        <Notice tone="warn">
          Website tracking isn&apos;t switched on yet, so visitor numbers are empty. Sign-ups, trials, first projects and revenue below still come
          from account records.
        </Notice>
      ) : null}
      {loaded?.loadError ? <Notice tone="warn">Some data could not be loaded: {loaded.loadError}</Notice> : null}
      {loaded?.truncated ? (
        <Notice tone="warn">This range has more visits than the page can load, so traffic figures are incomplete. Choose a shorter range.</Notice>
      ) : null}
    </div>
  );
}

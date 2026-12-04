"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useDrill, type ChannelStat } from "@/components/platform/analytics/drill-provider";
import { BarList, CountColumnChart, FunnelChart } from "@/components/platform/analytics/charts";
import { CHANNEL_COLORS, KpiCard } from "@/components/platform/analytics/ui";
import { formatDay } from "@/components/platform/analytics/chart-tooltip";
import { DRILL_EVENT_TEXT, type DrillAccount, type DrillEvent, type DrillHit } from "@/lib/analytics/drill";
import { consoleDay } from "@/lib/platform-time";

/** A summary card that opens a drill-down (`drill` key) instead of linking away. */
export function DrillKpi({ drill, ...props }: Omit<ComponentProps<typeof KpiCard>, "onSelect"> & { drill: string }) {
  const { open } = useDrill();
  return <KpiCard {...props} onSelect={() => open(drill)} />;
}

const FUNNEL_DRILL: Record<string, string> = {
  visitors: "traffic:visitors",
  blog: "traffic:blog",
  cta: "traffic:cta",
  signup_start: "traffic:signup_start",
  registered: "event:registered",
  trial: "event:trial_started",
  activated: "event:activated",
  paid: "event:first_paid",
};

export function DrillFunnel({ stages }: { stages: { key: string; label: string; unit: string; count: number }[] }) {
  const { open } = useDrill();
  return (
    <FunnelChart
      stages={stages}
      onSelect={(s) => FUNNEL_DRILL[s.key] && open(FUNNEL_DRILL[s.key]!)}
      actionLabel={(s) =>
        s.key in FUNNEL_DRILL && FUNNEL_DRILL[s.key]!.startsWith("event:")
          ? `Show the ${s.count} businesses at step "${s.label}"`
          : `Show where the ${s.count.toLocaleString("en-US")} ${s.unit} came from`
      }
    />
  );
}

/**
 * Daily bars for one lifecycle event (New trials / New paid customers) with a y-axis; a bar opens
 * that day's businesses. With 15 or fewer in the range, a compact list sits under the chart.
 */
export function DrillDayChart({
  event,
  days,
  hits,
  accounts,
  color,
  label,
}: {
  event: DrillEvent;
  days: string[];
  hits: DrillHit[];
  accounts: Record<string, DrillAccount>;
  color: string;
  label: string;
}) {
  const { open } = useDrill();
  const counts = new Map<string, number>();
  for (const h of hits) counts.set(h.day, (counts.get(h.day) ?? 0) + 1);
  const points = days.map((day) => ({ day, value: counts.get(day) ?? 0 }));
  const t = DRILL_EVENT_TEXT[event];
  return (
    <div className="space-y-4">
      <CountColumnChart
        points={points}
        label={label}
        color={color}
        onSelect={(day) => open(`day:${event}:${day}`)}
        actionLabel={(day, n) => `Show ${n} ${n === 1 ? t.one : t.many} on ${formatDay(day)}`}
      />
      {hits.length > 0 && hits.length <= 15 ? (
        <ul className="divide-y divide-border rounded-lg border border-border text-sm">
          {hits.map((h) => {
            const a = accounts[h.id];
            if (!a) return null;
            return (
              <li key={`${h.id}-${h.at}`} className="flex min-w-0 flex-wrap items-baseline gap-x-2 px-3 py-1.5">
                <button
                  type="button"
                  onClick={() => open(`day:${event}:${h.day}`)}
                  className="shrink-0 tabular-nums text-muted hover:text-heading hover:underline"
                  aria-label={`Show ${t.many} on ${consoleDay(h.at)}`}
                >
                  {consoleDay(h.at)}
                </button>
                <span className="text-muted" aria-hidden>
                  ·
                </span>
                <Link href={`/platform/businesses/${a.id}`} className="min-w-0 truncate font-medium text-heading hover:text-indigo-600 hover:underline">
                  {a.name}
                </Link>
                <span className="text-muted" aria-hidden>
                  ·
                </span>
                <span className="min-w-0 truncate text-muted">
                  {a.source}
                  {h.path ? ` · ${h.path === "trial" ? "from trial" : "paid straight away"}` : ""}
                </span>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

/** Traffic sources list; a row opens visits, sign-ups and the businesses from that source. */
export function DrillChannelList({ channels }: { channels: ChannelStat[] }) {
  const { open } = useDrill();
  return (
    <BarList
      metric="Visits"
      onSelect={(r) => open(`channel:${r.key}`)}
      rows={channels
        .filter((c) => c.sessions > 0 || c.registrations > 0)
        .map((c) => ({
          key: c.channel,
          label: c.label,
          value: c.sessions,
          color: CHANNEL_COLORS[c.channel],
          sub: c.registrations ? `${c.registrations} sign-up${c.registrations === 1 ? "" : "s"}` : undefined,
          actionLabel: `Show visits and sign-ups from ${c.label}`,
          details: [
            { label: "Visitors", value: c.visitors },
            { label: "Sign-ups (first touch)", value: c.registrations },
          ],
        }))}
      empty="No visits in this range yet."
    />
  );
}

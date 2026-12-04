"use client";

import { useDrill } from "@/components/platform/analytics/drill-provider";
import { CHANNEL_COLORS, fmtInt, fmtMoney, fmtPct } from "@/components/platform/analytics/ui";

export type ChannelTableRow = {
  channel: string;
  label: string;
  sessions: number;
  visitors: number;
  ctaClicks: number;
  registrations: number;
  trials: number;
  activated: number;
  paid: number;
  revenueCents: number;
};

/** Traffic tab channels table; a row opens visits, sign-ups and the businesses from that source. */
export function ChannelTable({ rows, totalSessions }: { rows: ChannelTableRow[]; totalSessions: number }) {
  const { open } = useDrill();
  const num = "px-2 py-2.5 text-right tabular-nums";
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[44rem] text-sm">
        <thead>
          <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted">
            <th className="py-2 pr-2 font-medium">Source</th>
            <th className="px-2 py-2 text-right font-medium">Visits</th>
            <th className="px-2 py-2 text-right font-medium">Share</th>
            <th className="px-2 py-2 text-right font-medium">Visitors</th>
            <th className="px-2 py-2 text-right font-medium">Button clicks</th>
            <th className="px-2 py-2 text-right font-medium">Sign-ups</th>
            <th className="px-2 py-2 text-right font-medium">Trials</th>
            <th className="px-2 py-2 text-right font-medium">Activated</th>
            <th className="px-2 py-2 text-right font-medium">Paid</th>
            <th className="py-2 pl-2 text-right font-medium">Revenue</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.channel} onClick={() => open(`channel:${r.channel}`)} className="cursor-pointer border-b border-border/70 last:border-0 hover:bg-subtle/70">
              <td className="py-2.5 pr-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    open(`channel:${r.channel}`);
                  }}
                  aria-label={`Show visits and ${r.registrations} sign-ups from ${r.label}`}
                  className="inline-flex items-center gap-2 rounded font-medium text-heading outline-none hover:text-indigo-600 hover:underline focus-visible:ring-2 focus-visible:ring-indigo-500/60"
                >
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: CHANNEL_COLORS[r.channel] }} aria-hidden />
                  {r.label}
                </button>
              </td>
              <td className={num}>{fmtInt(r.sessions)}</td>
              <td className={`${num} text-muted`}>{fmtPct(totalSessions ? r.sessions / totalSessions : null, 0)}</td>
              <td className={num}>{fmtInt(r.visitors)}</td>
              <td className={num}>{fmtInt(r.ctaClicks)}</td>
              <td className={`${num} font-semibold text-heading`}>{fmtInt(r.registrations)}</td>
              <td className={num}>{fmtInt(r.trials)}</td>
              <td className={num}>{fmtInt(r.activated)}</td>
              <td className={num}>{fmtInt(r.paid)}</td>
              <td className="py-2.5 pl-2 text-right tabular-nums">{fmtMoney(r.revenueCents)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

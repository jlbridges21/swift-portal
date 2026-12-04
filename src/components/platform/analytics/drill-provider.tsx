"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";
import { DrillSheet, useDrillParam } from "@/components/platform/console/drill-sheet";
import type { TableColumn, TableRow } from "@/components/platform/console/data-table";
import {
  DRILL_EVENT_TEXT,
  type BreakdownRow,
  type DrillAccount,
  type DrillEvent,
  type DrillHit,
  type DrillPayload,
  type TrafficBreakdownKey,
} from "@/lib/analytics/drill";
import { subscriptionLabel } from "@/lib/platform-labels";
import { consoleDay } from "@/lib/platform-time";

/**
 * One drill-down pattern for the Analytics pages: anything clickable calls `open(key)`, the key is
 * kept in the URL (?drill=…, so Back closes it), and a DrillSheet shows the rows behind the number
 * with "Open full list" → the Signups page filtered by URL.
 *
 * Keys:  day:<event>:<YYYY-MM-DD>   event:<event>   traffic:<metric>   channel:<channel>
 */

export type ChannelStat = { channel: string; label: string; sessions: number; visitors: number; registrations: number };

type Ctx = { open: (key: string) => void };
const DrillCtx = createContext<Ctx>({ open: () => {} });
export const useDrill = () => useContext(DrillCtx);

const TRAFFIC_TITLES: Record<TrafficBreakdownKey, { title: string; metric: string }> = {
  visitors: { title: "Where visitors came from", metric: "Visitors" },
  sessions: { title: "Where visits came from", metric: "Visits" },
  pageviews: { title: "Most viewed pages", metric: "Views" },
  blog: { title: "Most read articles", metric: "Views" },
  cta: { title: "Sign-up buttons clicked", metric: "Clicks" },
  signup_start: { title: "Where sign-up visits came from", metric: "Visits" },
};

const ACCOUNT_COLUMNS = (dateHeader: string): TableColumn[] => [
  { key: "business", header: "Business", type: "link" },
  { key: "at", header: dateHeader, type: "datetime" },
  { key: "source", header: "Source (first touch)" },
  { key: "status", header: "Plan status", type: "badge" },
  { key: "revenue", header: "Revenue to date", type: "money" },
];

export function accountRow(a: DrillAccount, hit?: Pick<DrillHit, "at" | "daysSinceSignup" | "amountCents" | "interval" | "path">): TableRow {
  return {
    _id: a.id,
    business: { label: a.name, href: `/platform/businesses/${a.id}`, sub: a.internal ? "Internal (comped or demo)" : null },
    at: hit?.at ?? a.createdAt,
    source: a.sourceDetail ? `${a.source} · ${a.sourceDetail}` : a.source,
    status: subscriptionLabel(a.status ?? "none"),
    revenue: a.revenueCents,
    days: hit ? hit.daysSinceSignup : null,
    amount: hit?.amountCents ?? null,
    plan: hit?.path
      ? [hit.path === "trial" ? "From trial" : "Paid straight away", hit.interval ? (hit.interval === "annual" ? "Annual" : "Monthly") : null].filter(Boolean).join(" · ")
      : null,
  };
}

function eventColumns(ev: DrillEvent): TableColumn[] {
  const cols = ACCOUNT_COLUMNS(DRILL_EVENT_TEXT[ev].column);
  if (ev === "first_paid") {
    cols.push({ key: "amount", header: "First payment", type: "money" }, { key: "plan", header: "How they paid" });
  }
  if (ev !== "registered") cols.push({ key: "days", header: "Days since sign-up", type: "number" });
  return cols;
}

const BREAKDOWN_COLUMNS = (metric: string): TableColumn[] => [
  { key: "label", header: "Where" },
  { key: "group", header: "Grouped by" },
  { key: "value", header: metric, type: "number" },
];

const noopSubscribe = () => () => {};

function plural(n: number, one: string, many: string) {
  return `${n.toLocaleString("en-US")} ${n === 1 ? one : many}`;
}

export function DrillProvider({
  payload,
  breakdowns,
  channels,
  model = "first",
  signupsHref,
  children,
}: {
  payload: DrillPayload;
  breakdowns?: Record<TrafficBreakdownKey, BreakdownRow[]>;
  channels?: ChannelStat[];
  model?: "first" | "last";
  /** "/platform/analytics/accounts?range=…" — filters are appended. */
  signupsHref: string;
  children: ReactNode;
}) {
  const [drillParam, setDrill] = useDrillParam();
  // The server has no URL state; open a shared ?drill= link only after hydration.
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const drill = hydrated ? drillParam : null;
  const open = useCallback((key: string) => setDrill(key), [setDrill]);
  const close = useCallback(() => setDrill(null), [setDrill]);
  const join = (extra: Record<string, string>) => `${signupsHref}${signupsHref.includes("?") ? "&" : "?"}${new URLSearchParams(extra).toString()}`;

  const sheet = useMemo(() => {
    if (!drill) return null;
    const [kind, a = "", b = ""] = drill.split(":");
    const rowsFor = (hits: DrillHit[]) => hits.flatMap((h) => (payload.accounts[h.id] ? [accountRow(payload.accounts[h.id]!, h)] : []));

    if (kind === "day" || kind === "event") {
      const ev = a as DrillEvent;
      if (!DRILL_EVENT_TEXT[ev]) return null;
      const t = DRILL_EVENT_TEXT[ev];
      const hits = kind === "day" ? payload.hits[ev].filter((h) => h.day === b) : payload.hits[ev];
      const dayText = kind === "day" ? consoleDay(`${b}T12:00:00Z`) : null;
      return {
        title: kind === "day" ? `${plural(hits.length, t.one, t.many)} · ${dayText}` : `${plural(hits.length, t.one, t.many)} in this range`,
        subtitle: undefined as string | undefined,
        columns: eventColumns(ev),
        rows: rowsFor(hits),
        fullListHref: join(kind === "day" ? { event: ev, date: b } : { event: ev }),
        emptyText: `No ${t.many} ${kind === "day" ? "on this day" : "in this range"}.`,
      };
    }
    if (kind === "traffic" && breakdowns) {
      const key = a as TrafficBreakdownKey;
      const meta = TRAFFIC_TITLES[key];
      if (!meta) return null;
      return {
        title: meta.title,
        subtitle: "Visitors are anonymous, so this shows where they came from, not who they are",
        columns: BREAKDOWN_COLUMNS(meta.metric),
        rows: (breakdowns[key] ?? []).map((r, i) => ({ _id: `${r.group}-${i}`, label: r.label, group: r.group, value: r.value })),
        fullListHref: undefined,
        emptyText: "Nothing recorded in this range.",
      };
    }
    if (kind === "channel") {
      const stat = channels?.find((c) => c.channel === a);
      const hits = payload.hits.registered.filter((h) => {
        const acc = payload.accounts[h.id];
        return acc && (model === "last" ? acc.ltChannel : acc.ftChannel) === a;
      });
      return {
        title: stat?.label ?? a,
        subtitle: stat
          ? `${plural(stat.sessions, "visit", "visits")} · ${plural(stat.visitors, "visitor", "visitors")} · ${plural(hits.length, "sign-up", "sign-ups")} (${model === "last" ? "last" : "first"} touch)`
          : undefined,
        columns: eventColumns("registered"),
        rows: rowsFor(hits),
        fullListHref: join(model === "last" ? { channel: a, model: "last" } : { channel: a }),
        emptyText: "No sign-ups from this source in this range.",
      };
    }
    return null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drill, payload, breakdowns, channels, model, signupsHref]);

  return (
    <DrillCtx.Provider value={{ open }}>
      {children}
      {sheet ? (
        <DrillSheet
          open
          onClose={close}
          title={sheet.title}
          subtitle={sheet.subtitle}
          columns={sheet.columns}
          rows={sheet.rows}
          fullListHref={sheet.fullListHref}
          emptyText={sheet.emptyText}
        />
      ) : null}
    </DrillCtx.Provider>
  );
}

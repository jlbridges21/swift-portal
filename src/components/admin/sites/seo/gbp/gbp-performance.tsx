"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Info, Loader2, Monitor, Smartphone } from "lucide-react";
import type { PerfMetricKey, PerformanceView } from "@/lib/google-business-profile/types";
import { RANGE_PRESETS } from "@/lib/google-seo/dates";
import { Notice, Section } from "@/components/admin/sites/seo/ui";
import { Fresh, gbpFetch } from "@/components/admin/sites/seo/gbp/shared";
import { cn } from "@/lib/utils";

const METRICS: { key: PerfMetricKey; label: string; help: string; color: string }[] = [
  { key: "impressions", label: "Profile views", help: "Times your Business Profile was shown on Google Search or Maps. One person can count more than once.", color: "#2563eb" },
  { key: "websiteClicks", label: "Website clicks", help: "Clicks on the Website button of your Google profile. Different from Search Console clicks, which count clicks on your website’s own search results.", color: "#059669" },
  { key: "calls", label: "Call button taps", help: "Taps on Call from your profile. Not the same as answered calls.", color: "#d97706" },
  { key: "directions", label: "Direction requests", help: "Requests for directions to your business. Not the same as visits.", color: "#7c3aed" },
  { key: "bookings", label: "Bookings", help: "Bookings made through Google’s Reserve with Google partners, when available.", color: "#db2777" },
];

function pct(cur: number | null, prev: number | null | undefined): { text: string; up: boolean } | null {
  if (cur == null || prev == null) return null;
  if (prev === 0) return cur === 0 ? { text: "0%", up: true } : null;
  const d = ((cur - prev) / prev) * 100;
  return { text: `${d >= 0 ? "+" : ""}${d.toFixed(Math.abs(d) < 10 ? 1 : 0)}%`, up: d >= 0 };
}

function fmtN(n: number | null | undefined): string {
  return n == null ? "—" : new Intl.NumberFormat("en-US").format(n);
}

function fmtDay(d: string): string {
  return new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
}

export function GbpPerformance() {
  const [preset, setPreset] = useState("28d");
  const [custom, setCustom] = useState({ start: "", end: "" });
  const [data, setData] = useState<PerformanceView | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [metric, setMetric] = useState<PerfMetricKey>("impressions");
  const seq = useRef(0);

  const load = useCallback(async (p: string, range?: { start: string; end: string }) => {
    const id = ++seq.current;
    setLoading(true);
    setError(null);
    const q = p === "custom" && range ? `preset=custom&start=${range.start}&end=${range.end}` : `preset=${p}`;
    const r = await gbpFetch<{ performance: PerformanceView }>(`/api/seo/gbp/performance?${q}`);
    if (id !== seq.current) return;
    setLoading(false);
    if (r.ok) setData(r.data.performance);
    else setError(r.error);
  }, []);
  useEffect(() => {
    void load("28d");
  }, [load]);

  const showBookings = Boolean(data && ((data.totals.bookings ?? 0) > 0 || (data.previous?.bookings ?? 0) > 0));
  const metrics = METRICS.filter((m) => m.key !== "bookings" || showBookings);

  return (
    <div className="space-y-5">
      <Section
        title="Google Business Profile performance"
        description="How people interact with your listing on Google Search and Maps (Business Profile Performance API)."
        actions={data ? <Fresh at={data.fetchedAt} /> : null}
      >
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <select
            value={preset}
            onChange={(e) => {
              setPreset(e.target.value);
              if (e.target.value !== "custom") void load(e.target.value);
            }}
            className="h-9 rounded-lg border border-border bg-card px-2 text-sm"
            aria-label="Date range"
          >
            {RANGE_PRESETS.map((p) => (
              <option key={p.key} value={p.key}>
                {p.label}
              </option>
            ))}
            <option value="custom">Custom range</option>
          </select>
          {preset === "custom" ? (
            <span className="flex flex-wrap items-center gap-1.5">
              <input type="date" value={custom.start} onChange={(e) => setCustom({ ...custom, start: e.target.value })} className="h-9 rounded-lg border border-border bg-card px-2 text-sm" aria-label="Start date" />
              <span className="text-muted">–</span>
              <input type="date" value={custom.end} onChange={(e) => setCustom({ ...custom, end: e.target.value })} className="h-9 rounded-lg border border-border bg-card px-2 text-sm" aria-label="End date" />
              <button type="button" disabled={!custom.start || !custom.end} onClick={() => void load("custom", custom)} className="h-9 rounded-lg border border-border px-3 text-sm font-medium hover:bg-subtle disabled:opacity-40">
                Apply
              </button>
            </span>
          ) : null}
          {data ? (
            <span className="text-xs text-muted">
              {fmtDay(data.range.start)} – {fmtDay(data.range.end)}
              {data.range.previous ? " · compared with the previous period" : ""}
            </span>
          ) : null}
          {loading ? <Loader2 className="h-4 w-4 animate-spin text-muted" aria-label="Loading" /> : null}
        </div>

        {error ? (
          <Notice tone="issue" title="Couldn’t load performance">{error}</Notice>
        ) : !data ? (
          <div className="flex items-center gap-2 py-8 text-sm text-muted">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Loading from Google…
          </div>
        ) : (
          <>
            <div className={cn("grid gap-2", metrics.length > 4 ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" : "grid-cols-2 lg:grid-cols-4")}>
              {metrics.map((m) => {
                const cur = data.totals[m.key];
                const ch = pct(cur, data.previous?.[m.key]);
                return (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => setMetric(m.key)}
                    aria-pressed={metric === m.key}
                    className={cn("rounded-xl border p-3 text-left transition-colors", metric === m.key ? "border-transparent ring-2" : "border-border hover:bg-subtle")}
                    style={metric === m.key ? { boxShadow: `inset 0 0 0 2px ${m.color}` } : undefined}
                    title={m.help}
                  >
                    <p className="text-xs font-medium text-muted">{m.label}</p>
                    <p className="mt-1 text-2xl font-semibold tabular-nums text-heading">{fmtN(cur)}</p>
                    {ch ? <p className={cn("text-xs tabular-nums", ch.up ? "text-emerald-700 surface-dark:text-emerald-400" : "text-red-600")}>{ch.text}</p> : <p className="text-xs text-muted">&nbsp;</p>}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-xs text-muted">{METRICS.find((m) => m.key === metric)?.help}</p>
            <Chart series={data.series} metric={metric} color={METRICS.find((m) => m.key === metric)!.color} />
          </>
        )}
      </Section>

      {data ? (
        <div className="grid gap-5 lg:grid-cols-2">
          <Section title="Where people saw your profile">
            {data.platforms ? (
              <div className="space-y-4">
                <Split a={{ label: "Google Search", value: data.platforms.search }} b={{ label: "Google Maps", value: data.platforms.maps }} />
                {data.devices ? <Split a={{ label: "Mobile", value: data.devices.mobile, icon: Smartphone }} b={{ label: "Desktop", value: data.devices.desktop, icon: Monitor }} /> : null}
              </div>
            ) : (
              <p className="text-sm text-muted">No profile views recorded by Google in this period.</p>
            )}
          </Section>
          <Section title="Searches that showed your profile" description={data.keywordMonths ? `${data.keywordMonths.start} to ${data.keywordMonths.end} (Google reports keywords by month)` : "Google reports keywords by month."}>
            {data.keywords.length ? (
              <ul className="max-h-80 divide-y divide-border overflow-y-auto">
                {data.keywords.map((k) => (
                  <li key={k.keyword} className="flex items-center justify-between gap-3 py-1.5 text-sm">
                    <span className="min-w-0 truncate text-foreground">{k.keyword}</span>
                    <span className="shrink-0 tabular-nums text-muted">{k.value != null ? fmtN(k.value) : `< ${fmtN(k.threshold)}`}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted">Google hasn’t reported search terms for this period. Google only lists terms with enough searches.</p>
            )}
          </Section>
        </div>
      ) : null}

      <Notice tone="muted" title="How this differs from Search Console">
        <span className="inline-flex items-start gap-1.5">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
          <span>
            These numbers are about your Google <em>listing</em>. Search Console (Search performance tab) measures your <em>website</em> in search results. A person can appear in both, so don’t add them together. Google’s listing data arrives a few days late, and recent days may still change.
          </span>
        </span>
      </Notice>
    </div>
  );
}

function Split({ a, b }: { a: { label: string; value: number; icon?: typeof Monitor }; b: { label: string; value: number; icon?: typeof Monitor } }) {
  const total = a.value + b.value || 1;
  return (
    <div>
      <div className="flex justify-between text-sm">
        {[a, b].map((x) => (
          <span key={x.label} className="inline-flex items-center gap-1.5 text-foreground">
            {x.icon ? <x.icon className="h-3.5 w-3.5 text-muted" aria-hidden /> : null}
            {x.label} <span className="tabular-nums text-muted">{fmtN(x.value)}</span>
          </span>
        ))}
      </div>
      <div className="mt-1.5 flex h-2 overflow-hidden rounded-full bg-subtle">
        <span className="h-full bg-accent" style={{ width: `${(a.value / total) * 100}%` }} />
        <span className="h-full bg-accent/35" style={{ width: `${(b.value / total) * 100}%` }} />
      </div>
    </div>
  );
}

function Chart({ series, metric, color }: { series: PerformanceView["series"]; metric: PerfMetricKey; color: string }) {
  const [hover, setHover] = useState<number | null>(null);
  // Weekly buckets for long ranges keep the chart readable.
  const points = useMemo(() => {
    if (series.length <= 92) return series.map((s) => ({ date: s.date, end: s.date, v: s[metric] ?? 0 }));
    const out: { date: string; end: string; v: number }[] = [];
    for (let i = 0; i < series.length; i += 7) {
      const chunk = series.slice(i, i + 7);
      out.push({ date: chunk[0]!.date, end: chunk[chunk.length - 1]!.date, v: chunk.reduce((n, s) => n + (s[metric] ?? 0), 0) });
    }
    return out;
  }, [series, metric]);
  const W = 720;
  const H = 200;
  const pad = { l: 36, r: 8, t: 10, b: 24 };
  const max = Math.max(1, ...points.map((p) => p.v));
  const x = (i: number) => pad.l + (points.length <= 1 ? 0 : (i / (points.length - 1)) * (W - pad.l - pad.r));
  const y = (v: number) => pad.t + (1 - v / max) * (H - pad.t - pad.b);
  const path = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(" ");
  const area = `${path} L${x(points.length - 1).toFixed(1)},${H - pad.b} L${x(0).toFixed(1)},${H - pad.b} Z`;
  const ticks = [0, 0.5, 1].map((f) => Math.round(max * f));
  const h = hover != null ? points[hover] : null;
  return (
    <div className="relative mt-4">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-52 w-full" role="img" aria-label="Daily trend" onMouseLeave={() => setHover(null)}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} className="stroke-border" strokeDasharray="3 3" />
            <text x={pad.l - 6} y={y(t) + 3} textAnchor="end" className="fill-muted text-[10px]">
              {fmtN(t)}
            </text>
          </g>
        ))}
        <path d={area} fill={color} opacity={0.08} />
        <path d={path} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" />
        {points.length ? (
          <>
            <text x={pad.l} y={H - 6} className="fill-muted text-[10px]">
              {fmtDay(points[0]!.date)}
            </text>
            <text x={W - pad.r} y={H - 6} textAnchor="end" className="fill-muted text-[10px]">
              {fmtDay(points[points.length - 1]!.end)}
            </text>
          </>
        ) : null}
        {points.map((p, i) => (
          <rect key={p.date} x={x(i) - (W - pad.l - pad.r) / Math.max(1, points.length) / 2} y={pad.t} width={(W - pad.l - pad.r) / Math.max(1, points.length)} height={H - pad.t - pad.b} fill="transparent" onMouseEnter={() => setHover(i)} />
        ))}
        {h ? <circle cx={x(hover!)} cy={y(h.v)} r={4} fill={color} /> : null}
      </svg>
      {h ? (
        <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 rounded-lg border border-border bg-card px-2.5 py-1 text-xs shadow">
          {fmtDay(h.date)}
          {h.end !== h.date ? ` – ${fmtDay(h.end)}` : ""}: <span className="font-semibold tabular-nums text-heading">{fmtN(h.v)}</span>
        </div>
      ) : null}
    </div>
  );
}

/** Compact last-28-days listing summary for the SEO & Visibility overview. */
export function GbpPerformanceSummary() {
  const [data, setData] = useState<PerformanceView | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    void gbpFetch<{ performance: PerformanceView }>("/api/seo/gbp/performance?preset=28d").then((r) => (r.ok ? setData(r.data.performance) : setError(r.error)));
  }, []);
  if (error) return <p className="text-sm text-muted">{error}</p>;
  if (!data) return <p className="flex items-center gap-2 text-sm text-muted"><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Loading…</p>;
  return (
    <div>
      <dl className="grid grid-cols-2 gap-3">
        {METRICS.filter((m) => m.key !== "bookings").map((m) => {
          const ch = pct(data.totals[m.key], data.previous?.[m.key]);
          return (
            <div key={m.key}>
              <dt className="text-xs text-muted">{m.label}</dt>
              <dd className="text-lg font-semibold tabular-nums text-heading">
                {fmtN(data.totals[m.key])}
                {ch ? <span className={cn("ml-1.5 text-xs font-normal", ch.up ? "text-emerald-700 surface-dark:text-emerald-400" : "text-red-600")}>{ch.text}</span> : null}
              </dd>
            </div>
          );
        })}
      </dl>
      <p className="mt-2 text-xs text-muted">Listing interactions — separate from website clicks in Search Console.</p>
    </div>
  );
}

import Link from "next/link";
import { requireSuperAdminPage } from "@/lib/admin-access";
import { loadEconomicsDataset, loadEconomicsHistory, loadPublicVideoTraffic } from "@/lib/platform-economics";
import { bytesToGb, formatBytes, formatPct } from "@/lib/economics/assumptions";
import { egressSplitGb } from "@/lib/economics/cost-model";
import { allowanceSummary } from "@/lib/platform-money";
import { KpiCard, Notice, Panel } from "@/components/platform/analytics/ui";
import { BarList } from "@/components/platform/analytics/charts";
import { ConsolePage, ConsolePageHeader } from "@/components/platform/console/page-header";
import { BarChart } from "@/components/platform/economics/bar-chart";
import { DataStatus } from "@/components/platform/economics/data-status";
import { SegmentLinks, SourceTag, StatLine, StorageCell, usd } from "@/components/platform/economics/ui";
import { dayLabels, monthLabels } from "@/lib/platform-format";
import { loadStreamingUsage } from "@/lib/video-stream/server";
import { estimateMuxMonthlyUsd, MUX_PRICES } from "@/lib/video-stream/config";

export const dynamic = "force-dynamic";

const BUCKETS: { key: string; label: string; min: number; max: number; color: string }[] = [
  { key: "0-10", label: "Under 10%", min: 0, max: 0.1, color: "#A5B4FC" },
  { key: "10-25", label: "10–25%", min: 0.1, max: 0.25, color: "#818CF8" },
  { key: "25-50", label: "25–50%", min: 0.25, max: 0.5, color: "#6366F1" },
  { key: "50-75", label: "50–75%", min: 0.5, max: 0.75, color: "#4F46E5" },
  { key: "75-90", label: "75–90%", min: 0.75, max: 0.9, color: "#F59E0B" },
  { key: "90+", label: "90% or more", min: 0.9, max: Infinity, color: "#E11D48" },
];

const BUCKET_LABELS: Record<string, string> = {
  "project-media": "Project media",
  "project-documents": "Documents",
  avatars: "Avatars",
  "business-logos": "Logos & landing images",
};

export default async function StoragePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireSuperAdminPage();
  const sp = await searchParams;
  const scope = (Array.isArray(sp.scope) ? sp.scope[0] : sp.scope) === "all" ? "all" : "paying";
  const keep = new URLSearchParams();
  for (const k of ["period", "from", "to"]) {
    const v = sp[k];
    if (typeof v === "string") keep.set(k, v);
  }
  const scopeHref = (s: "paying" | "all") => {
    const q = new URLSearchParams(keep);
    if (s === "all") q.set("scope", "all");
    const qs = q.toString();
    return `/platform/economics/storage${qs ? `?${qs}` : ""}`;
  };
  const ds = await loadEconomicsDataset();
  const [history, publicVideo, streaming] = await Promise.all([
    loadEconomicsHistory(ds.settings, 12),
    loadPublicVideoTraffic(ds.egressWindow.windowDays, 10),
    // Fast video playback (VIDEO_STREAMING_ENABLED only; null otherwise).
    loadStreamingUsage().catch(() => null),
  ]);
  const p = ds.platform;
  const a = ds.settings.assumptions;
  const live = ds.rows.filter((r) => r.status === "active" && !r.deleted);
  const allowance = allowanceSummary(ds.rows, scope);
  const scopeRows = scope === "paying" ? ds.rows.filter((r) => r.isPaying) : live;
  const withLimit = scopeRows.filter((r) => r.utilization != null);
  const expensive = [...live].sort((x, y) => y.cost.total - x.cost.total).filter((r) => r.cost.total > 0).slice(0, 8);

  const dist = BUCKETS.map((b) => ({
    ...b,
    count: withLimit.filter((r) => r.utilization! >= b.min && r.utilization! < b.max).length,
  }));
  const approaching = [...withLimit].filter((r) => r.utilization! >= 0.75).sort((x, y) => y.utilization! - x.utilization!);
  const median = p.medianStorageBytes;
  const heavy = live
    .filter((r) => r.storageBytes > 0 && (median > 0 ? r.storageBytes >= median * 3 : true))
    .sort((x, y) => y.storageBytes - x.storageBytes)
    .slice(0, 8);
  const growing = live
    .filter((r) => (r.storageGrowthBytes ?? 0) > 0)
    .sort((x, y) => (y.storageGrowthBytes ?? 0) - (x.storageGrowthBytes ?? 0))
    .slice(0, 8);

  const byPlan = new Map<string, { name: string; bytes: number; n: number }>();
  for (const r of live) {
    const cur = byPlan.get(r.plan) ?? { name: r.planName, bytes: 0, n: 0 };
    cur.bytes += r.storageBytes;
    cur.n += 1;
    byPlan.set(r.plan, cur);
  }

  // Growth: average monthly additions over the last three complete months of history.
  const pts = history.points;
  const recent = pts.slice(-4, -1);
  const avgMonthlyAdd = recent.length ? recent.reduce((s, m) => s + m.uploadedBytes, 0) / recent.length : null;
  const projected12 = avgMonthlyAdd != null ? p.storageBytes + avgMonthlyAdd * 12 : null;

  const split = egressSplitGb({ storageBytes: 0, proxiedBytes: p.proxiedBytes, signedBytes: p.signedBytes, imageTransforms: 0 }, a);
  const topBandwidth = [...live].filter((r) => r.monthlyEgressBytes > 0).sort((x, y) => y.monthlyEgressBytes - x.monthlyEgressBytes).slice(0, 8);
  const channelTotals = ds.rows.reduce(
    (acc, r) => {
      acc.proxied += r.egress.proxiedBytes;
      acc.zip += r.egress.zipBytes;
      acc.signed += r.egress.signedBytes;
      acc.publicVideo += r.egress.publicVideoBytes;
      acc.backfill += r.egress.backfillBytes;
      return acc;
    },
    { proxied: 0, zip: 0, signed: 0, publicVideo: 0, backfill: 0 }
  );
  const publicVideoGb = bytesToGb(channelTotals.publicVideo);
  const publicVideoCachedGb = publicVideoGb * a.signedDeliveryCachedShare;
  const publicVideoCostUsd =
    publicVideoCachedGb * a.cachedEgressPerGb + (publicVideoGb - publicVideoCachedGb) * a.uncachedEgressPerGb;

  return (
    <ConsolePage>
      <ConsolePageHeader
        title="Usage"
        description="Storage and bandwidth: who uses the most, how full allowances are, and what delivery costs."
        actions={
          <SegmentLinks
            label="Which businesses count toward allowances"
            options={[
              { key: "paying", label: "Paying", href: scopeHref("paying"), active: scope === "paying" },
              { key: "all", label: "All live", href: scopeHref("all"), active: scope === "all" },
            ]}
          />
        }
      />
      <DataStatus
        migrated={ds.settings.migrated}
        source={ds.snapshot.source}
        computedAt={ds.snapshot.computedAt}
        trackingStartedAt={ds.settings.trackingStartedAt}
        meteredDays={ds.egressWindow.meteredDays}
        windowDays={ds.egressWindow.windowDays}
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <KpiCard label="Total stored" value={formatBytes(p.storageBytes)} hint={`${usd(bytesToGb(p.storageBytes) * a.storagePerGbMonth)}/mo at list rate`} />
        <KpiCard label="Average / business" value={formatBytes(p.avgStorageBytes)} hint={`median ${formatBytes(p.medianStorageBytes)}`} definition="Across live businesses (active, not deleted)." />
        <KpiCard
          label="Allowance used"
          value={formatPct(allowance.consumed, 1)}
          hint={`${formatBytes(allowance.usedBytes)} of ${formatBytes(allowance.allowanceBytes)} · ${scope === "paying" ? "paying only" : "all live"}`}
          definition="Storage used ÷ the storage allowances sold. Paying = paying businesses only; All live also counts trials and free access."
        />
        <KpiCard label="Over 75% of allowance" value={approaching.length.toLocaleString("en-US")} hint={`of ${withLimit.length} with a limit`} />
        <KpiCard
          label="Projected in 12 months"
          value={projected12 != null ? formatBytes(projected12) : "—"}
          hint={avgMonthlyAdd != null ? `at ${formatBytes(avgMonthlyAdd)}/mo added (3-mo avg)` : "needs history"}
          definition="Today's storage + 12 × the average bytes added per month over the last three complete months, at today's customer count. Linear; not a forecast."
        />
      </div>

      {streaming ? (
        <Panel
          title="Video streaming (Mux)"
          description="Videos with a fast 1080p streaming copy. Downloads and Watch in 4K still use the original in Storage."
          actions={<SourceTag kind="measured" />}
        >
          <StatLine label="Stored minutes" value={Math.round(streaming.storedMinutes).toLocaleString("en-US")} hint={`${streaming.ready} ready videos`} />
          <StatLine
            label="Delivered minutes, last 30 days"
            value={streaming.deliveredMinutes30d != null ? Math.round(streaming.deliveredMinutes30d).toLocaleString("en-US") : "Not available"}
            hint={`first ${MUX_PRICES.freeDeliveredMinutesPerMonth.toLocaleString("en-US")}/mo free`}
          />
          <StatLine label="Waiting or failed" value={`${streaming.pending} processing, ${streaming.errored} failed`} />
          <StatLine
            label="Estimated monthly cost"
            value={usd(estimateMuxMonthlyUsd(streaming.storedMinutes, streaming.deliveredMinutes30d ?? 0))}
            hint={`before the $${MUX_PRICES.monthlyCredit} monthly credit`}
          />
        </Panel>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel
          title="How full are allowances?"
          description={`${scope === "paying" ? "Paying" : "Live"} businesses by share of their plan's storage allowance in use.`}
          actions={<SourceTag kind="measured" />}
        >
          <BarList
            metric="Businesses"
            empty="No businesses with a storage limit yet."
            rows={dist.map((b) => ({ key: b.key, label: b.label, value: b.count, color: b.color }))}
          />
          <p className="mt-3 text-xs text-muted">
            Mean utilization {formatPct(p.avgUtilization, 1)} · median {formatPct(p.medianUtilization, 1)}. The simulator can use this as its
            baseline.
          </p>
        </Panel>
        <Panel title="Average storage by plan" description="Mean stored per live business on each plan.">
          <BarList
            type="decimal"
            metric="Avg GB"
            empty="No storage measured yet."
            rows={[...byPlan.entries()].map(([key, v]) => ({
              key,
              label: `${v.name} (${v.n})`,
              value: v.n ? bytesToGb(v.bytes / v.n) : 0,
              sub: "GB",
            }))}
          />
          {Object.keys(ds.snapshot.byBucket).length ? (
            <div className="mt-4">
              <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted">By bucket</p>
              {Object.entries(ds.snapshot.byBucket)
                .sort((x, y) => y[1] - x[1])
                .map(([bucket, bytes]) => (
                  <StatLine key={bucket} label={BUCKET_LABELS[bucket] ?? bucket} value={formatBytes(bytes)} />
                ))}
              {p.unattributedBytes > 0 ? (
                <StatLine label="Not attributable to a business" value={formatBytes(p.unattributedBytes)} hint="platform / orphaned" />
              ) : null}
            </div>
          ) : null}
        </Panel>
      </div>

      {history.available ? (
        <Panel
          title="Storage growth"
          description="Measured snapshots where available; earlier months reconstructed from upload dates of media still stored."
          actions={<SourceTag kind="estimated" title="Reconstruction excludes deleted files and derivatives (thumbnails)." />}
        >
          <div className="grid gap-6 lg:grid-cols-2">
            <BarChart
              ariaLabel="Total GB stored by month"
              series={[{ key: "stored", label: "Total stored", color: "#4F46E5", type: "gb" }]}
              points={pts.map((m) => ({ key: m.month, ...monthLabels(m.month), stored: +bytesToGb(m.snapshotStorageBytes ?? m.reconstructedStorageBytes).toFixed(2) }))}
            />
            <BarChart
              ariaLabel="GB added by month"
              series={[{ key: "added", label: "Added that month", color: "#14B8A6", type: "gb" }]}
              points={pts.map((m) => ({ key: m.month, ...monthLabels(m.month), added: +bytesToGb(m.uploadedBytes).toFixed(2) }))}
            />
          </div>
        </Panel>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Approaching their limit" description="≥ 75% of allowance. Candidates for a larger storage tier.">
          {approaching.length ? (
            <ul className="space-y-2">
              {approaching.slice(0, 10).map((r) => (
                <li key={r.id} className="flex items-center justify-between gap-3">
                  <Link href={`/platform/economics/businesses?focus=${r.id}`} className="truncate text-sm font-medium text-heading underline">
                    {r.name}
                  </Link>
                  <StorageCell bytes={r.storageBytes} allowanceGb={r.allowanceGb} utilization={r.utilization} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">No business is above 75% of its allowance.</p>
          )}
        </Panel>
        <Panel
          title="Unusually high storage"
          description={median > 0 ? `At least 3× the median (${formatBytes(median)}).` : "Largest accounts."}
        >
          <BarList
            type="decimal"
            metric="GB stored"
            empty="Nothing stands out."
            rows={heavy.map((r) => ({ key: r.id, label: r.name, value: +bytesToGb(r.storageBytes).toFixed(2), sub: "GB", color: "#6366F1" }))}
          />
          {growing.length ? (
            <div className="mt-4">
              <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted">
                Fastest growing since {ds.growthBaseline?.day}
              </p>
              {growing.map((r) => (
                <StatLine key={r.id} label={r.name} value={`+${formatBytes(r.storageGrowthBytes!)}`} />
              ))}
            </div>
          ) : (
            <p className="mt-3 text-xs text-muted">Growth per business appears once a snapshot ~30 days old exists.</p>
          )}
        </Panel>
      </div>

      <Panel title="Most expensive to serve" description="Each business's own infrastructure cost per month (storage + delivery + image resizing).">
        <BarList
          type="money"
          metric="Cost / month"
          empty="No measurable usage yet."
          rows={expensive.map((r) => ({
            key: r.id,
            label: r.name,
            value: Math.round(r.cost.total * 100),
            sub: formatBytes(r.storageBytes),
            color: "#F59E0B",
            details: [
              { label: "Storage", value: Math.round(r.cost.storage * 100), type: "money" },
              { label: "Bandwidth", value: Math.round((r.cost.supabaseEgress + r.cost.vercelTransfer) * 100), type: "money" },
              { label: "MRR", value: Math.round(r.mrr * 100), type: "money" },
            ],
          }))}
        />
        <Link href="/platform/economics/businesses" className="mt-3 inline-block text-sm text-accent underline">
          Compare all businesses
        </Link>
      </Panel>

      <h2 className="pt-2 text-lg font-semibold text-heading">Bandwidth</h2>
      <Notice>
        <strong>What is and isn&apos;t measured.</strong> Supabase does not report egress per file or per customer, so ShootPortal meters what
        it can see: bytes it streams to viewers (single downloads, MLS downloads, ZIPs — exact) and full-size signed URLs it hands to browsers
        (estimated at one file size each). Gallery thumbnails and CDN-cached playback go straight from Supabase to the viewer and appear only
        on the Supabase invoice — record it under Costs &amp; Assumptions to reconcile.
      </Notice>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label={`Delivered (${ds.egressWindow.windowDays}d)`} value={formatBytes(p.egressBytes)} hint={p.downloadRatio != null ? `${p.downloadRatio.toFixed(2)}× stored` : undefined} definition="Downloads ÷ stored = how many times the stored library was downloaded this month." />
        <KpiCard label="Uncached (from storage)" value={`${split.uncachedGb.toFixed(1)} GB`} hint={`${usd(split.uncachedGb * a.uncachedEgressPerGb)} at list`} definition="App-streamed bytes are always origin reads. Signed deliveries are split by the cache-hit assumption." />
        <KpiCard label="Cached (CDN)" value={`${split.cachedGb.toFixed(1)} GB`} hint={`assumes ${formatPct(a.signedDeliveryCachedShare)} of direct hits cache`} />
        <KpiCard label="Through Vercel" value={`${split.proxiedGb.toFixed(1)} GB`} hint={`${usd(split.proxiedGb * a.vercelTransferPerGb)} at list`} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Highest bandwidth" description="Last 30 days, with downloads ÷ stored.">
          <BarList
            type="decimal"
            metric="GB delivered"
            empty="No download traffic recorded yet."
            rows={topBandwidth.map((r) => ({
              key: r.id,
              label: r.name,
              value: +bytesToGb(r.monthlyEgressBytes).toFixed(2),
              sub: r.storageBytes > 0 ? `${(r.monthlyEgressBytes / r.storageBytes).toFixed(1)}× stored` : "GB",
              color: "#0EA5E9",
              details: [
                { label: "Est. bandwidth cost", value: Math.round((r.cost.supabaseEgress + r.cost.vercelTransfer) * 100), type: "money" },
                { label: "Stored GB", value: +bytesToGb(r.storageBytes).toFixed(1), type: "decimal" },
              ],
            }))}
          />
        </Panel>
        <Panel title="Delivery channels" description="Where the 30-day figure comes from.">
          <StatLine label={<>App-streamed single files <SourceTag kind="measured" /></>} value={formatBytes(channelTotals.proxied)} />
          <StatLine label={<>ZIP downloads <SourceTag kind="measured" /></>} value={formatBytes(channelTotals.zip)} />
          <StatLine label={<>Signed full-size originals <SourceTag kind="estimated" /></>} value={formatBytes(channelTotals.signed)} />
          <StatLine
            label={<>Public video links &amp; website embeds <SourceTag kind="estimated" title="Player-reported buffered seconds × each file's average bitrate. CDN-direct from Supabase." /></>}
            value={formatBytes(channelTotals.publicVideo)}
          />
          <StatLine label={<>Before metering: download log × size <SourceTag kind="estimated" /></>} value={formatBytes(channelTotals.backfill)} />
          {history.available ? (
            <div className="mt-4">
              <BarChart
                height={140}
                ariaLabel="GB downloaded by month"
                series={[{ key: "gb", label: "Downloaded", color: "#0EA5E9", type: "gb" }]}
                points={pts.map((m) => ({ key: m.month, ...monthLabels(m.month), gb: +bytesToGb(m.downloadBytes).toFixed(2) }))}
              />
              <p className="mt-1 text-xs text-muted">Months before metering use logged single-file downloads × file size (ZIPs not logged).</p>
            </div>
          ) : null}
          <p className="mt-3 text-xs text-muted">Stored vs. downloaded: {formatBytes(p.storageBytes)} stored, {formatBytes(p.egressBytes)} delivered in 30 days ({formatPct(p.downloadRatio)} of stored).</p>
        </Panel>
      </div>

      <h2 className="pt-2 text-lg font-semibold text-heading">Public video streaming</h2>
      {!publicVideo.available ? (
        <Notice>
          <strong>Not tracking yet.</strong> Views, plays and bandwidth for publicly shared and embedded videos appear here once public video
          sharing is switched on.
        </Notice>
      ) : (
        <>
          <Notice>
            Videos made public from the Share button play straight from the Supabase CDN on watch pages and on customers&apos;
            websites. Bandwidth is <strong>estimated</strong> from what each player buffers × the file&apos;s average bitrate,
            and is costed like signed deliveries. Kept separate from project downloads above.
          </Notice>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <KpiCard label="Public videos" value={publicVideo.activePublicVideos.toLocaleString("en-US")} hint="sharing on right now" />
            <KpiCard
              label={`Views (${publicVideo.windowDays}d)`}
              value={publicVideo.totals.views.toLocaleString("en-US")}
              hint={`${publicVideo.totals.embedViews.toLocaleString("en-US")} from website embeds`}
              definition="Watch-page loads plus embed loads (an embed load counts even if the visitor never presses play)."
            />
            <KpiCard label={`Plays (${publicVideo.windowDays}d)`} value={publicVideo.totals.plays.toLocaleString("en-US")} />
            <KpiCard label="Est. streamed" value={formatBytes(publicVideo.totals.estBytes)} hint={`${publicVideoGb.toFixed(1)} GB metered in egress`} />
            <KpiCard
              label="Est. egress cost"
              value={usd(publicVideoCostUsd)}
              hint={`assumes ${formatPct(a.signedDeliveryCachedShare)} CDN cache hits`}
              definition="Estimated public-video GB split by the signed-delivery cache-hit assumption, at list cached/uncached egress rates."
            />
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <Panel title="Highest-traffic public videos" description={`Estimated bandwidth, last ${publicVideo.windowDays} days.`} actions={<SourceTag kind="estimated" />}>
              <BarList
                type="decimal"
                metric="GB streamed"
                empty="No public video traffic yet."
                rows={publicVideo.top.map((v) => ({
                  key: v.shareId,
                  label: `${v.title} · ${v.businessName}${v.enabled ? "" : " (sharing off)"}`,
                  value: +bytesToGb(v.estBytes).toFixed(2),
                  sub: `${v.plays.toLocaleString("en-US")} plays`,
                  color: "#10B981",
                  details: [
                    { label: "Views", value: v.views },
                    { label: "Embed views", value: v.embedViews },
                    { label: "Plays", value: v.plays },
                    { label: "File size (GB)", value: +bytesToGb(v.fileBytes).toFixed(2), type: "decimal" },
                  ],
                }))}
              />
            </Panel>
            <Panel title="Public video bandwidth by business" description="Which businesses' shared videos drive the most traffic.">
              <BarList
                type="decimal"
                metric="GB streamed"
                empty="No public video traffic yet."
                rows={publicVideo.byBusiness.map((b) => ({
                  key: b.businessId,
                  label: b.businessName,
                  value: +bytesToGb(b.estBytes).toFixed(2),
                  sub: `${b.videos} ${b.videos === 1 ? "video" : "videos"} · ${b.plays.toLocaleString("en-US")} plays`,
                  color: "#14B8A6",
                }))}
              />
              {publicVideo.daily.length > 1 ? (
                <div className="mt-4">
                  <BarChart
                    height={140}
                    ariaLabel="GB of public video streamed per day"
                    series={[{ key: "gb", label: "Streamed", color: "#10B981", type: "gb" }]}
                    points={publicVideo.daily.map((d) => ({ key: d.day, ...dayLabels(d.day), gb: +bytesToGb(d.estBytes).toFixed(3) }))}
                  />
                </div>
              ) : null}
            </Panel>
          </div>
        </>
      )}
    </ConsolePage>
  );
}

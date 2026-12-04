"use client";

import { useEffect, useState } from "react";
import type { BusinessEconomicsHistory } from "@/lib/platform-economics";
import { bytesToGb, formatUsd } from "@/lib/economics/assumptions";
import { BarChart, dayLabels, monthLabels } from "@/components/platform/economics/bar-chart";
import { EmptyChart } from "@/components/platform/analytics/ui";
import { consoleDate } from "@/lib/platform-time";

/** Storage / download / payment trends for one business, fetched on open. */
export function BusinessEconomicsHistoryCharts({ businessId }: { businessId: string }) {
  const [data, setData] = useState<BusinessEconomicsHistory | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    setData(null);
    setError(null);
    fetch(`/api/platform/economics/businesses/${businessId}`, { credentials: "include" })
      .then(async (res) => {
        const body = (await res.json().catch(() => ({}))) as BusinessEconomicsHistory & { error?: string };
        if (!res.ok) throw new Error(body.error || "Could not load history");
        if (alive) setData(body);
      })
      .catch((err) => alive && setError(err instanceof Error ? err.message : "Could not load history"));
    return () => {
      alive = false;
    };
  }, [businessId]);

  if (error) return <p className="text-sm text-rose-700">{error}</p>;
  if (!data) return <div className="h-40 animate-pulse rounded-xl bg-subtle" />;

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <div>
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted">Stored (daily snapshots)</p>
        {data.storage.length > 1 ? (
          <BarChart
            height={140}
            ariaLabel="GB stored per day"
            series={[{ key: "gb", label: "Stored", color: "#4F46E5", type: "gb" }]}
            points={data.storage.map((s) => ({ key: s.day, ...dayLabels(s.day), gb: +bytesToGb(s.bytes).toFixed(2) }))}
          />
        ) : data.uploadsByMonth.length ? (
          <>
            <BarChart
              height={140}
              ariaLabel="GB uploaded per month"
              series={[{ key: "gb", label: "Uploaded", color: "#14B8A6", type: "gb" }]}
              points={data.uploadsByMonth.map((m) => ({ key: m.month, ...monthLabels(m.month), gb: +bytesToGb(m.bytes).toFixed(2) }))}
            />
            <p className="mt-1 text-xs text-muted">Uploads by month (media still stored). Daily measurements are not set up yet.</p>
          </>
        ) : (
          <EmptyChart>No storage history yet.</EmptyChart>
        )}
      </div>
      <div>
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted">Delivered per day (metered)</p>
        {data.egress.length ? (
          <BarChart
            height={140}
            ariaLabel="GB delivered per day"
            series={[{ key: "gb", label: "Delivered", color: "#0EA5E9", type: "gb" }]}
            points={data.egress.map((e) => ({ key: e.day, ...dayLabels(e.day), gb: +bytesToGb(e.bytes).toFixed(3) }))}
          />
        ) : (
          <EmptyChart>No metered downloads yet.</EmptyChart>
        )}
      </div>
      <div>
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted">ShootPortal invoices paid</p>
        {data.payments.length ? (
          <ul className="max-h-40 space-y-1 overflow-auto text-sm">
            {data.payments.map((p) => (
              <li key={p.paidAt} className="flex justify-between border-b border-border pb-1 last:border-0">
                <span className="text-muted">{consoleDate(p.paidAt)}</span>
                <span className="tabular-nums text-heading">{formatUsd(p.amountCents / 100)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyChart>No paid invoices.</EmptyChart>
        )}
      </div>
    </div>
  );
}

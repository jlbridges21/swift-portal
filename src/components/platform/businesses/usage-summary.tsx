import type { BusinessEconomicsRow } from "@/lib/platform-economics";
import { formatBytes, formatPct, formatUsd } from "@/lib/economics/assumptions";
import { consoleDate } from "@/lib/platform-time";
import { humanize, subscriptionLabel } from "@/lib/platform-labels";
import { StatLine, StorageCell, marginTone } from "@/components/platform/economics/ui";

const BUCKET_LABELS: Record<string, string> = {
  "project-media": "Project photos and videos",
  "project-documents": "Documents",
  avatars: "Profile pictures",
  "business-logos": "Logos",
};

/** One business's income, storage and cost to serve, in plain words (business detail, Usage & cost tab). */
export function BusinessUsageSummary({ row, windowDays }: { row: BusinessEconomicsRow; windowDays: number }) {
  const bandwidth = row.cost.supabaseEgress + row.cost.vercelTransfer;
  const costToServe = row.cost.total + row.stripeFees;
  return (
    <div className="grid gap-6 md:grid-cols-3">
      <div>
        <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted">Income</h3>
        <StatLine label="Plan" value={row.planName} />
        <StatLine label="Subscription" value={row.isComped ? "Free access" : subscriptionLabel(row.subscriptionStatus).label} />
        <StatLine label="Billed" value={row.interval ? humanize(row.interval) : "—"} />
        <StatLine label="Plan price per month" value={formatUsd(row.mrr)} />
        <StatLine
          label="Last payment, per month"
          value={row.lastInvoiceMonthly != null ? formatUsd(row.lastInvoiceMonthly) : "—"}
          hint={row.lastPaidAt ? consoleDate(row.lastPaidAt) : undefined}
        />
        <StatLine label="Paid to us, all time" value={formatUsd(row.collectedLifetime)} />
        {row.introOfferRedeemed || row.referredByPartner ? (
          <p className="mt-2 text-xs text-muted">
            {row.introOfferRedeemed ? "Used the intro offer. " : ""}
            {row.referredByPartner ? "Referred by a partner, so early payments may be discounted." : ""}
          </p>
        ) : null}
      </div>
      <div>
        <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted">Storage and downloads</h3>
        <div className="py-1.5">
          <StorageCell bytes={row.storageBytes} allowanceGb={row.allowanceGb} utilization={row.utilization} />
        </div>
        <StatLine label="Share of plan used" value={formatPct(row.utilization, 1)} />
        <StatLine
          label="Change in 30 days"
          value={row.storageGrowthBytes != null ? `${row.storageGrowthBytes >= 0 ? "+" : ""}${formatBytes(row.storageGrowthBytes)}` : "—"}
        />
        <StatLine label={`Downloaded (${windowDays} days)`} value={formatBytes(row.monthlyEgressBytes)} />
        {Object.entries(row.storageByBucket)
          .filter(([, b]) => b > 0)
          .map(([bucket, b]) => (
            <StatLine key={bucket} label={<span className="pl-2">{BUCKET_LABELS[bucket] ?? humanize(bucket)}</span>} value={formatBytes(b)} />
          ))}
      </div>
      <div>
        <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted">Cost to serve per month (estimate)</h3>
        <StatLine label="Storage" value={formatUsd(row.cost.storage)} />
        <StatLine label="Downloads" value={formatUsd(bandwidth)} />
        <StatLine label="Image resizing" value={formatUsd(row.cost.imageTransforms)} />
        <StatLine label="Stripe fees" value={formatUsd(row.stripeFees)} />
        <StatLine label={<span className="font-medium text-heading">Total</span>} value={<span className="font-medium">{formatUsd(costToServe)}</span>} />
        <StatLine
          label={<span className="font-medium text-heading">Left after costs</span>}
          value={<span className={`font-semibold ${marginTone(row.margin)}`}>{formatUsd(row.contribution)}</span>}
          hint={formatPct(row.margin, 1)}
        />
      </div>
    </div>
  );
}

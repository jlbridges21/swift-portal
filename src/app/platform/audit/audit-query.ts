import { loadPlatformAuditPage, loadPlatformBusinessDirectory } from "@/lib/platform-dashboard";
import { AUDIT_ACTION_OPTIONS, VIEWED_AS_ACTION } from "@/components/platform/businesses/audit-actions";

/** URL filters shared by /platform/audit and its CSV export. */
export type AuditSearchParams = {
  q?: string;
  action?: string;
  business?: string;
  range?: string;
  from?: string;
  to?: string;
  /** "1" once the filter form has been used, so an unticked "hide viewed as" box sticks. */
  f?: string;
  hideViews?: string;
  page?: string;
  /** Old links: actor email filter. */
  actor?: string;
};

export const AUDIT_RANGES = [
  { id: "1d", label: "Last 24 hours", days: 1 },
  { id: "7d", label: "Last 7 days", days: 7 },
  { id: "30d", label: "Last 30 days", days: 30 },
  { id: "90d", label: "Last 90 days", days: 90 },
  { id: "all", label: "All time", days: null },
  { id: "custom", label: "Custom dates", days: null },
] as const;

export const AUDIT_PAGE_SIZE = 50;

export function auditFilters(sp: AuditSearchParams, now: number) {
  const hideViews = sp.f ? sp.hideViews === "1" : true;
  const range = AUDIT_RANGES.find((r) => r.id === sp.range)?.id ?? (sp.from || sp.to ? "custom" : "all");
  let from: string | undefined;
  let to: string | undefined;
  const preset = AUDIT_RANGES.find((r) => r.id === range);
  if (preset?.days) from = new Date(now - preset.days * 86_400_000).toISOString();
  if (range === "custom") {
    if (sp.from && /^\d{4}-\d{2}-\d{2}$/.test(sp.from)) from = `${sp.from}T00:00:00.000Z`;
    if (sp.to && /^\d{4}-\d{2}-\d{2}$/.test(sp.to)) to = `${sp.to}T23:59:59.999Z`;
  }
  const page = Math.max(1, Number.parseInt(sp.page ?? "1", 10) || 1);
  return {
    q: (sp.q ?? sp.actor ?? "").trim(),
    action: sp.action?.trim() || "",
    business: sp.business?.trim() || "",
    range,
    from,
    to,
    hideViews: hideViews && sp.action !== VIEWED_AS_ACTION,
    page,
  };
}

export async function loadAudit(sp: AuditSearchParams, now: number, opts: { limit: number; offset: number }) {
  const f = auditFilters(sp, now);
  const directory = await loadPlatformBusinessDirectory();
  const term = f.q.toLowerCase();
  const searchBusinessIds = term ? directory.filter((b) => b.name.toLowerCase().includes(term) || b.slug.toLowerCase().includes(term)).map((b) => b.id) : [];
  const searchActions = term ? AUDIT_ACTION_OPTIONS.filter((a) => a.label.toLowerCase().includes(term)).map((a) => a.value) : [];
  const { rows, total } = await loadPlatformAuditPage({
    action: f.action || undefined,
    businessId: f.business || undefined,
    from: f.from,
    to: f.to,
    search: f.q || undefined,
    searchBusinessIds,
    searchActions,
    excludeActions: f.hideViews ? [VIEWED_AS_ACTION] : [],
    limit: opts.limit,
    offset: opts.offset,
  });
  const names = new Map(directory.map((b) => [b.id, b.name]));
  return { filters: f, directory, rows, total, names };
}

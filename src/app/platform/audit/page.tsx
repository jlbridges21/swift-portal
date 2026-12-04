import Link from "next/link";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";
import { requireSuperAdminPage } from "@/lib/admin-access";
import { cn } from "@/lib/utils";
import { ConsolePage, ConsolePageHeader, ConsoleSection } from "@/components/platform/console/page-header";
import { AuditTable } from "@/components/platform/businesses/audit-table";
import { AuditFilters } from "@/components/platform/businesses/audit-filters";
import { AUDIT_ACTION_OPTIONS } from "@/components/platform/businesses/audit-actions";
import { AUDIT_PAGE_SIZE, AUDIT_RANGES, loadAudit, type AuditSearchParams } from "./audit-query";
import { requestNow } from "@/components/platform/businesses/request-time";

export const dynamic = "force-dynamic";

export default async function PlatformAuditPage({ searchParams }: { searchParams: Promise<AuditSearchParams> }) {
  await requireSuperAdminPage();
  const sp = await searchParams;
  const now = requestNow();
  const page = Math.max(1, Number.parseInt(sp.page ?? "1", 10) || 1);
  const { filters, directory, rows, total, names } = await loadAudit(sp, now, {
    limit: AUDIT_PAGE_SIZE,
    offset: (page - 1) * AUDIT_PAGE_SIZE,
  });

  const pages = Math.max(1, Math.ceil(total / AUDIT_PAGE_SIZE));
  const first = total === 0 ? 0 : (page - 1) * AUDIT_PAGE_SIZE + 1;
  const last = Math.min(total, page * AUDIT_PAGE_SIZE);

  // Same filters, different page / export.
  const query = new URLSearchParams();
  query.set("f", "1");
  if (filters.q) query.set("q", filters.q);
  if (filters.action) query.set("action", filters.action);
  if (filters.business) query.set("business", filters.business);
  if (filters.range !== "all") query.set("range", filters.range);
  if (filters.range === "custom") {
    if (sp.from) query.set("from", sp.from);
    if (sp.to) query.set("to", sp.to);
  }
  if (filters.hideViews) query.set("hideViews", "1");
  const pageHref = (n: number) => {
    const p = new URLSearchParams(query);
    if (n > 1) p.set("page", String(n));
    return `/platform/audit?${p.toString()}`;
  };

  const initial = {
    q: filters.q,
    action: filters.action,
    business: filters.business,
    range: filters.range,
    from: filters.range === "custom" ? sp.from ?? "" : "",
    to: filters.range === "custom" ? sp.to ?? "" : "",
    hideViews: filters.hideViews,
  };

  const actionOptions = [...AUDIT_ACTION_OPTIONS];
  if (filters.action && !actionOptions.some((a) => a.value === filters.action)) actionOptions.unshift({ value: filters.action, label: filters.action });

  return (
    <ConsolePage>
      <ConsolePageHeader
        title="Audit log"
        description="Everything done from the Platform Console, newest first."
        actions={
          <a
            href={`/platform/audit/export?${query.toString()}`}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-sm font-medium text-heading hover:bg-subtle"
          >
            <Download className="h-4 w-4" aria-hidden />
            Export CSV
          </a>
        }
      />

      <ConsoleSection>
        <AuditFilters
          key={query.toString()}
          initial={initial}
          actions={actionOptions}
          businesses={directory.map((b) => ({ value: b.id, label: b.deleted_at ? `${b.name} (deleted)` : b.name }))}
          ranges={AUDIT_RANGES.map((r) => ({ value: r.id, label: r.label }))}
        />
      </ConsoleSection>

      <div className="space-y-3">
        <AuditTable
          id="platform-audit"
          rows={rows.map((r) => ({ ...r, businessName: r.target_business_id ? names.get(r.target_business_id) ?? null : null }))}
          now={now}
          pageSize={AUDIT_PAGE_SIZE}
          emptyText="No events match these filters."
        />

        <nav className="flex flex-wrap items-center justify-between gap-2 text-sm" aria-label="Audit pages">
          <span className="text-muted">
            {total === 0 ? "No events" : `${first.toLocaleString("en-US")}–${last.toLocaleString("en-US")} of ${total.toLocaleString("en-US")} events`}
          </span>
          {pages > 1 ? (
            <div className="flex items-center gap-1">
              <PagerLink href={pageHref(page - 1)} disabled={page <= 1}>
                <ChevronLeft className="h-4 w-4" aria-hidden /> Newer
              </PagerLink>
              <span className="px-2 text-muted">
                Page {page} of {pages}
              </span>
              <PagerLink href={pageHref(page + 1)} disabled={page >= pages}>
                Older <ChevronRight className="h-4 w-4" aria-hidden />
              </PagerLink>
            </div>
          ) : null}
        </nav>
      </div>
    </ConsolePage>
  );
}

function PagerLink({ href, disabled, children }: { href: string; disabled: boolean; children: React.ReactNode }) {
  const cls = "inline-flex h-9 items-center gap-1 rounded-lg border border-border bg-card px-3";
  if (disabled) {
    return (
      <span aria-disabled className={cn(cls, "opacity-40")}>
        {children}
      </span>
    );
  }
  return (
    <Link href={href} scroll={false} className={cls}>
      {children}
    </Link>
  );
}

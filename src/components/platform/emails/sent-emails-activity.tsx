"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Building2, Handshake, Mail, Search, Workflow } from "lucide-react";
import { cn } from "@/lib/utils";
import { ConsoleBadge } from "@/components/platform/console/status-badge";
import { PlatformEmailPreviewProvider, useOpenPlatformEmail } from "@/components/platform/emails/sent-email-modal";
import { consoleDay, consoleDayKey, consoleTime } from "@/lib/platform-time";
import type { SentEmailRow } from "@/lib/platform-email-log";

type Audience = "all" | "business" | "partner" | "automation";

/**
 * Recent activity list of emails ShootPortal sent, styled like Project activity in the studio app.
 * Each row has "Preview email", which opens the exact email in a modal.
 */
export function SentEmailsActivity({
  rows,
  pageSize = 25,
  showFilters = true,
  showWho = true,
  emptyText = "No emails sent yet.",
}: {
  rows: SentEmailRow[];
  pageSize?: number;
  showFilters?: boolean;
  /** Show the business or partner each email went to (hide on a business's own page). */
  showWho?: boolean;
  emptyText?: string;
}) {
  return (
    <PlatformEmailPreviewProvider>
      <ActivityList rows={rows} pageSize={pageSize} showFilters={showFilters} showWho={showWho} emptyText={emptyText} />
    </PlatformEmailPreviewProvider>
  );
}

function ActivityList({
  rows,
  pageSize,
  showFilters,
  showWho,
  emptyText,
}: {
  rows: SentEmailRow[];
  pageSize: number;
  showFilters: boolean;
  showWho: boolean;
  emptyText: string;
}) {
  const open = useOpenPlatformEmail();
  const [audience, setAudience] = useState<Audience>("all");
  const [template, setTemplate] = useState("");
  const [showTests, setShowTests] = useState(false);
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(pageSize);

  const templates = useMemo(() => {
    const names = new Map<string, number>();
    for (const r of rows) names.set(r.templateName, (names.get(r.templateName) ?? 0) + 1);
    return [...names.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [rows]);
  const testCount = rows.filter((r) => r.isTest).length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      if (!showTests && r.isTest) return false;
      if (audience === "automation" && r.source !== "automation") return false;
      if (audience === "business" && !(r.source === "business" || (r.source === "automation" && r.businessId))) return false;
      if (audience === "partner" && !(r.source === "partner" || (r.source === "automation" && r.partnerId))) return false;
      if (template && r.templateName !== template) return false;
      if (q && ![r.subject, r.recipient, r.businessName, r.partnerName, r.templateName, r.sequenceName].some((v) => v?.toLowerCase().includes(q))) return false;
      return true;
    });
  }, [rows, audience, template, showTests, query]);

  const visible = filtered.slice(0, visibleCount);

  // Group by day (Central time), newest first.
  const groups: { day: string; label: string; items: SentEmailRow[] }[] = [];
  for (const r of visible) {
    const day = consoleDayKey(r.sentAt) ?? "";
    const last = groups[groups.length - 1];
    if (last && last.day === day) last.items.push(r);
    else groups.push({ day, label: consoleDay(r.sentAt), items: [r] });
  }

  return (
    <div className="space-y-4">
      {showFilters ? (
        <div className="flex flex-wrap items-center gap-2">
          {showWho ? (
            <div role="radiogroup" aria-label="Sent to" className="inline-flex rounded-lg border border-border bg-card p-0.5">
              {(
                [
                  ["all", "All"],
                  ["business", "Businesses"],
                  ["partner", "Partners"],
                  ["automation", "Automation"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={audience === id}
                  onClick={() => {
                    setAudience(id);
                    setVisibleCount(pageSize);
                  }}
                  className={cn(
                    "min-h-8 rounded-md px-3 text-sm font-medium",
                    audience === id ? "bg-accent-subtle text-accent" : "text-muted hover:text-heading"
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          ) : null}
          <label className="sr-only" htmlFor="sent-email-template">
            Email
          </label>
          <select
            id="sent-email-template"
            value={template}
            onChange={(e) => {
              setTemplate(e.target.value);
              setVisibleCount(pageSize);
            }}
            className="h-9 rounded-lg border border-border bg-card px-2.5 text-sm text-heading"
          >
            <option value="">Every email</option>
            {templates.map(([name, count]) => (
              <option key={name} value={name}>
                {name} ({count})
              </option>
            ))}
          </select>
          <div className="relative min-w-[200px] flex-1 sm:max-w-xs">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(pageSize);
              }}
              placeholder="Search subject, recipient, business…"
              aria-label="Search sent emails"
              className="h-9 w-full rounded-lg border border-border bg-card pl-8 pr-2.5 text-sm text-heading placeholder:text-muted"
            />
          </div>
          {testCount ? (
            <label className="inline-flex items-center gap-2 text-sm text-muted">
              <input type="checkbox" checked={showTests} onChange={(e) => setShowTests(e.target.checked)} className="h-4 w-4 rounded border-border" />
              Show test sends ({testCount})
            </label>
          ) : null}
          <span className="ml-auto text-sm text-muted">
            {filtered.length.toLocaleString("en-US")} {filtered.length === 1 ? "email" : "emails"}
          </span>
        </div>
      ) : null}

      {filtered.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted">{rows.length ? "No emails match these filters." : emptyText}</p>
      ) : (
        <div className="space-y-6">
          {groups.map((g) => (
            <section key={g.day} aria-label={g.label}>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">{g.label}</h3>
              <div className="relative">
                <div className="absolute bottom-2 left-[15px] top-2 w-px bg-border" aria-hidden />
                <ul>
                  {g.items.map((r, i) => {
                    const Icon = r.source === "automation" ? Workflow : r.source === "business" ? Mail : Handshake;
                    const toPartner = r.source === "partner" || (r.source === "automation" && !r.businessId && Boolean(r.partnerId));
                    const who = toPartner ? r.partnerName : r.businessName;
                    const whoHref = !toPartner && r.businessId ? `/platform/businesses/${r.businessId}` : r.partnerId ? `/platform/partners/${r.partnerId}` : null;
                    return (
                      <li key={r.key} className={cn("relative flex gap-4", i < g.items.length - 1 && "pb-6")}>
                        <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-white text-accent shadow-sm">
                          <Icon className="h-4 w-4" aria-hidden />
                        </div>
                        <div className="min-w-0 flex-1 pt-0.5">
                          <p className="text-sm font-medium leading-snug text-foreground">
                            {r.templateName} email sent
                            {showWho && who ? (
                              <>
                                {" to "}
                                {whoHref ? (
                                  <Link href={whoHref} className="text-accent hover:underline">
                                    {who}
                                  </Link>
                                ) : (
                                  who
                                )}
                              </>
                            ) : null}
                            {r.source === "automation" ? (
                              <ConsoleBadge tone="accent" className="ml-2 align-middle" title={r.sequenceName ?? undefined}>
                                {r.sequenceKey ? (
                                  <Link href={`/platform/automations/${r.sequenceKey}`} className="hover:underline">
                                    Automation{r.sequenceName ? ` · ${r.sequenceName}` : ""}
                                  </Link>
                                ) : (
                                  "Automation"
                                )}
                              </ConsoleBadge>
                            ) : null}
                            {r.isTest ? (
                              <ConsoleBadge tone="warn" className="ml-2 align-middle">
                                Test
                              </ConsoleBadge>
                            ) : null}
                          </p>
                          <p className="mt-0.5 truncate text-sm text-muted" title={r.subject}>
                            {r.subject}
                          </p>
                          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-muted">
                            <span className="inline-flex items-center gap-1">
                              {showWho ? (
                                toPartner ? <Handshake className="h-3 w-3" aria-hidden /> : <Building2 className="h-3 w-3" aria-hidden />
                              ) : null}
                              {r.recipient}
                            </span>
                            <span aria-hidden>·</span>
                            <span>{consoleTime(r.sentAt)} CT</span>
                          </p>
                          {open ? (
                            <button
                              type="button"
                              onClick={() => open(r.key)}
                              className="mt-1.5 inline-flex min-h-8 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-xs font-medium text-accent hover:bg-accent-subtle"
                            >
                              <Mail className="h-3.5 w-3.5" aria-hidden />
                              Preview email
                            </button>
                          ) : null}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </section>
          ))}
          {filtered.length > visible.length ? (
            <button
              type="button"
              onClick={() => setVisibleCount((n) => n + pageSize)}
              className="min-h-11 w-full rounded-lg border border-border bg-card text-sm font-medium text-heading hover:bg-accent-subtle"
            >
              Load {Math.min(pageSize, filtered.length - visible.length)} more
            </button>
          ) : filtered.length > pageSize ? (
            <p className="text-center text-xs text-muted">All emails shown</p>
          ) : null}
        </div>
      )}
    </div>
  );
}

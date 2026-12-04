import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { requireSuperAdminPage } from "@/lib/admin-access";
import {
  loadLastActivityFor,
  loadPlatformAuditPage,
  loadPlatformBusinessSummaries,
  loadUnconfirmedAdmins,
  type PlatformBusinessSummary,
} from "@/lib/platform-dashboard";
import { sumShootPortalSubscriptionRevenueCents } from "@/lib/platform-revenue";
import { consoleDateTime, consoleRelative } from "@/lib/platform-time";
import { plural, type ConsoleTone } from "@/lib/platform-labels";
import { ConsolePage, ConsolePageHeader, ConsoleSection, EmptyLine } from "@/components/platform/console/page-header";
import { ConsoleBadge } from "@/components/platform/console/status-badge";
import { StatTile } from "@/components/platform/home/stat-tile";
import { BusinessNoticeBanner } from "@/components/platform/businesses/notice-banner";
import { businessSegment, subscriptionDisplay } from "@/components/platform/businesses/segments";
import { auditSentence, groupAuditEvents } from "@/components/platform/businesses/audit-actions";
import { requestNow } from "@/components/platform/businesses/request-time";
import { money } from "@/lib/platform-format";

export const dynamic = "force-dynamic";

const DAY = 86_400_000;
const ATTENTION_LIMIT = 25;

type AttentionItem = { id: string; name: string; reason: string; tone: ConsoleTone; tag: string };

function attentionItems(
  businesses: PlatformBusinessSummary[],
  unconfirmed: Array<{ businessId: string; email: string }>,
  now: number
): AttentionItem[] {
  const live = businesses.filter((b) => !b.deleted_at && b.status === "active");
  const items: AttentionItem[] = [];

  for (const b of live) {
    if (b.isComped) continue;
    if (b.subscription_status === "past_due" || b.subscription_status === "unpaid") {
      items.push({ id: b.id, name: b.name, tag: "Payment", tone: "bad", reason: "Their last payment failed." });
    }
  }
  const ending = live
    .filter((b) => businessSegment(b) === "trialing" && b.daysLeftInTrial != null && b.daysLeftInTrial <= 7)
    .sort((a, b) => (a.daysLeftInTrial ?? 0) - (b.daysLeftInTrial ?? 0));
  for (const b of ending) {
    const d = b.daysLeftInTrial ?? 0;
    items.push({
      id: b.id,
      name: b.name,
      tag: "Trial ending",
      tone: "warn",
      reason: d <= 1 ? "Trial ends within a day." : `Trial ends in ${d} days.`,
    });
  }
  for (const b of live) {
    if (businessSegment(b) !== "trial_expired") continue;
    items.push({
      id: b.id,
      name: b.name,
      tag: "Trial expired",
      tone: "warn",
      reason: b.trial_ends_at
        ? new Date(b.trial_ends_at).getTime() > now
          ? "Marked as trial expired before its end date. They can't use the app until they subscribe."
          : `Trial ended ${consoleRelative(b.trial_ends_at, now)}. They can't use the app until they subscribe.`
        : "Trial ended. They can't use the app until they subscribe.",
    });
  }
  for (const b of live) {
    if (!b.custom_domain) continue;
    if (b.custom_domain_status === "error" || b.custom_domain_misconfigured === true) {
      items.push({ id: b.id, name: b.name, tag: "Domain", tone: "bad", reason: `${b.custom_domain} is not pointing at ShootPortal correctly.` });
    } else if (b.custom_domain_status === "pending" || b.custom_domain_status === "verifying" || b.custom_domain_status === "manual") {
      items.push({ id: b.id, name: b.name, tag: "Domain", tone: "warn", reason: `${b.custom_domain} isn't verified yet.` });
    }
  }
  const names = new Map(live.map((b) => [b.id, b.name]));
  for (const a of unconfirmed) {
    const name = names.get(a.businessId);
    if (!name) continue;
    items.push({ id: a.businessId, name, tag: "Admin", tone: "info", reason: `${a.email || "An admin"} hasn't confirmed their email, so they can't sign in.` });
  }
  return items;
}

export default async function PlatformHomePage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; name?: string }>;
}) {
  await requireSuperAdminPage();
  const { notice, name } = await searchParams;
  const now = requestNow();

  const [businesses, audit, unconfirmed, revenueCents] = await Promise.all([
    loadPlatformBusinessSummaries(),
    loadPlatformAuditPage({ limit: 120 }).catch(() => ({ rows: [], total: 0 })),
    loadUnconfirmedAdmins(),
    sumShootPortalSubscriptionRevenueCents().catch(() => null),
  ]);

  const live = businesses.filter((b) => !b.deleted_at);
  const counts = { paying: 0, trialing: 0, trial_expired: 0, internal: 0 };
  let endingSoon = 0;
  for (const b of live) {
    const seg = businessSegment(b);
    if (seg in counts) counts[seg as keyof typeof counts] += 1;
    if (seg === "trialing" && b.daysLeftInTrial != null && b.daysLeftInTrial <= 7) endingSoon += 1;
  }
  const created = (days: number) => live.filter((b) => now - new Date(b.created_at).getTime() <= days * DAY).length;
  const new7 = created(7);
  const new30 = created(30);

  const recent = live.slice(0, 10); // summaries come newest first
  const lastActivity = await loadLastActivityFor(recent.map((b) => b.id));

  const attention = attentionItems(businesses, unconfirmed, now);
  const nameById = new Map(businesses.map((b) => [b.id, b.name]));
  const groups = groupAuditEvents(audit.rows).slice(0, 15);

  return (
    <ConsolePage>
      <ConsolePageHeader title="Home" description="What needs you today, the numbers that matter and what happened recently." />

      <BusinessNoticeBanner notice={notice} name={name} />

      {attention.length > 0 ? (
        <ConsoleSection
          title="Needs attention"
          description={plural(attention.length, "item")}
        >
          <ul className="divide-y divide-border">
            {attention.slice(0, ATTENTION_LIMIT).map((item, i) => (
              <li key={`${item.id}-${item.tag}-${i}`} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2.5 first:pt-0 last:pb-0">
                <ConsoleBadge tone={item.tone} className="shrink-0">
                  {item.tag}
                </ConsoleBadge>
                <Link href={`/platform/businesses/${item.id}`} className="font-medium text-heading hover:text-accent hover:underline">
                  {item.name}
                </Link>
                <span className="min-w-0 basis-full text-sm text-muted sm:basis-auto">{item.reason}</span>
              </li>
            ))}
          </ul>
          {attention.length > ATTENTION_LIMIT ? (
            <p className="mt-3 text-sm text-muted">
              And {attention.length - ATTENTION_LIMIT} more.{" "}
              <Link href="/platform/businesses" className="text-accent hover:underline">
                See all businesses
              </Link>
            </p>
          ) : null}
        </ConsoleSection>
      ) : null}

      <section aria-label="Key numbers" className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
        <StatTile label="Paying" value={counts.paying} href="/platform/businesses?filter=paying" />
        <StatTile
          label="Trialing"
          value={counts.trialing}
          sub={endingSoon > 0 ? `${endingSoon} end in 7 days` : "None end this week"}
          href="/platform/businesses?filter=trialing"
          tone={endingSoon > 0 ? "warn" : "neutral"}
        />
        <StatTile label="Expired trials" value={counts.trial_expired} href="/platform/businesses?filter=trial_expired" />
        <StatTile label="Comped / internal" value={counts.internal} href="/platform/businesses?filter=internal" />
        <StatTile label="New · 7 days" value={new7} sub="Businesses signed up" href="/platform/businesses?sort=created" />
        <StatTile label="New · 30 days" value={new30} sub="Businesses signed up" href="/platform/businesses?sort=created" />
        {revenueCents != null ? (
          <StatTile label="Lifetime revenue" value={money(revenueCents)} sub="Subscriptions paid to ShootPortal" href="/platform/revenue/subscriptions" />
        ) : null}
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <ConsoleSection
          title="Recent sign-ups"
          actions={
            <Link href="/platform/businesses" className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
              View all businesses <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          }
        >
          {recent.length === 0 ? (
            <EmptyLine>No businesses yet.</EmptyLine>
          ) : (
            <ul className="divide-y divide-border">
              {recent.map((b) => {
                const sub = subscriptionDisplay(b);
                const last = lastActivity[b.id];
                return (
                  <li key={b.id} className="flex items-start justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
                    <div className="min-w-0">
                      <Link href={`/platform/businesses/${b.id}`} className="block truncate font-medium text-heading hover:text-accent hover:underline">
                        {b.name}
                      </Link>
                      <p className="truncate text-xs text-muted">
                        <span title={consoleDateTime(b.created_at)}>Joined {consoleRelative(b.created_at, now)}</span>
                        {" · "}
                        {last ? <span title={consoleDateTime(last)}>active {consoleRelative(last, now)}</span> : "no activity yet"}
                      </p>
                    </div>
                    <ConsoleBadge tone={sub.tone} className="mt-0.5 shrink-0">
                      {sub.label}
                    </ConsoleBadge>
                  </li>
                );
              })}
            </ul>
          )}
        </ConsoleSection>

        <ConsoleSection
          title="Recent activity"
          actions={
            <Link href="/platform/audit" className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
              View audit log <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          }
        >
          {groups.length === 0 ? (
            <EmptyLine>Nothing has happened yet.</EmptyLine>
          ) : (
            <ul className="divide-y divide-border">
              {groups.map((g) => {
                const bizId = g.first.target_business_id;
                const bizName = bizId ? nameById.get(bizId) ?? null : null;
                const sentence = auditSentence(g.first.action, bizName);
                const href = bizId && bizName ? `/platform/businesses/${bizId}?tab=activity` : "/platform/audit";
                return (
                  <li key={g.first.id} className="flex items-start justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
                    <Link href={href} className="min-w-0 text-sm text-heading hover:text-accent hover:underline">
                      {sentence}
                      {g.count > 1 ? <span className="text-muted"> · {g.count} times</span> : null}
                    </Link>
                    <span className="shrink-0 whitespace-nowrap text-xs text-muted" title={consoleDateTime(g.latestAt)}>
                      {consoleRelative(g.latestAt, now)}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </ConsoleSection>
      </div>
    </ConsolePage>
  );
}

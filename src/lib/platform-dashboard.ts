import { createServiceClient } from "@/lib/supabase/server";
import { getBusinessPortalOrigin } from "@/lib/portal-url";
import { toPublicDomainState, type BusinessDomainRow } from "@/lib/custom-domain";
import { getPlatformRootDomain } from "@/lib/site-metadata";
import { getAppSettings } from "@/lib/app-settings";
import { getSubscriptionState } from "@/lib/subscription";

export type PlatformBusinessRow = {
  id: string;
  name: string;
  slug: string;
  custom_domain: string | null;
  status: string;
  plan: string;
  subscription_status: string;
  trial_ends_at: string | null;
  comped_until: string | null;
  comped_reason: string | null;
  subscription_current_period_end: string | null;
  subscription_cancel_at_period_end: boolean;
  created_via: "platform" | "signup" | string;
  created_at: string;
  deleted_at: string | null;
  is_protected: boolean;
  hasCommissionHistory: boolean;
  clientCount: number;
  projectCount: number;
  mediaCount: number;
  lifetimeRevenueCents: number;
  stripeStatus: string;
  lastActivityAt: string | null;
  portalUrl: string;
  daysLeftInTrial: number | null;
  daysLeftInComp: number | null;
  requiresPayment: boolean;
  isComped: boolean;
  /** Present on rows from loadPlatformBusinesses (selected for the portal URL). */
  custom_domain_status?: string | null;
  custom_domain_vercel_verified?: boolean | null;
  custom_domain_misconfigured?: boolean | null;
};

const PLATFORM_BUSINESS_COLUMNS =
  "id, name, slug, custom_domain, custom_domain_status, custom_domain_vercel_verified, custom_domain_misconfigured, status, plan, subscription_status, trial_ends_at, comped_until, comped_reason, subscription_current_period_end, subscription_cancel_at_period_end, created_via, created_at, deleted_at, is_protected";

async function countEq(table: string, businessId: string): Promise<number> {
  const raw = await createServiceClient();
  const { count } = await raw
    .from(table)
    .select("id", { count: "exact", head: true })
    .eq("business_id", businessId);
  return count ?? 0;
}

export async function loadPlatformBusinesses(): Promise<PlatformBusinessRow[]> {
  const raw = await createServiceClient();
  const { data: businesses, error } = await raw
    .from("businesses")
    .select(PLATFORM_BUSINESS_COLUMNS)
    .order("created_at", { ascending: true });
  if (error) throw new Error(error.message);

  const rows = businesses ?? [];
  return Promise.all(rows.map((b) => enrichPlatformBusiness(b)));
}

/** One business with the same counts and state as a loadPlatformBusinesses row. */
export async function loadPlatformBusinessRow(id: string): Promise<PlatformBusinessRow | null> {
  const raw = await createServiceClient();
  const { data, error } = await raw.from("businesses").select(PLATFORM_BUSINESS_COLUMNS).eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  return data ? enrichPlatformBusiness(data) : null;
}

type BusinessBaseRow = {
  id: string;
  name: string;
  slug: string;
  custom_domain: string | null;
  custom_domain_status?: string | null;
  custom_domain_vercel_verified?: boolean | null;
  custom_domain_misconfigured?: boolean | null;
  status: string;
  plan: string;
  subscription_status: string;
  trial_ends_at: string | null;
  comped_until: string | null;
  comped_reason: string | null;
  subscription_current_period_end: string | null;
  subscription_cancel_at_period_end: boolean | null;
  created_via: string;
  created_at: string;
  deleted_at: string | null;
  is_protected: boolean | null;
};

async function enrichPlatformBusiness(b: BusinessBaseRow): Promise<PlatformBusinessRow> {
  const raw = await createServiceClient();
  const [clientCount, projectCount, mediaCount, payments, integ, activity, commissionCount] =
    await Promise.all([
      countEq("clients", b.id),
      countEq("projects", b.id),
      countEq("media_assets", b.id),
      raw.from("payments").select("amount, status").eq("business_id", b.id).eq("status", "paid"),
      raw
        .from("business_integrations")
        .select("stripe_account_status")
        .eq("business_id", b.id)
        .maybeSingle(),
      raw
        .from("activity_logs")
        .select("created_at")
        .eq("business_id", b.id)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle(),
      raw
        .from("partner_commissions")
        .select("id", { count: "exact", head: true })
        .eq("business_id", b.id),
    ]);

  const lifetimeRevenueCents = (payments.data ?? []).reduce(
    (sum, p) => sum + (typeof p.amount === "number" ? p.amount : 0),
    0
  );

  const sub = getSubscriptionState({
    subscription_status: b.subscription_status,
    trial_ends_at: b.trial_ends_at,
    comped_until: b.comped_until,
    comped_reason: b.comped_reason,
    subscription_current_period_end: b.subscription_current_period_end,
    subscription_cancel_at_period_end: b.subscription_cancel_at_period_end,
  });

  return {
    ...b,
    subscription_cancel_at_period_end: Boolean(b.subscription_cancel_at_period_end),
    subscription_current_period_end: b.subscription_current_period_end ?? null,
    is_protected: b.is_protected === true,
    hasCommissionHistory: (commissionCount.count ?? 0) > 0,
    clientCount,
    projectCount,
    mediaCount,
    lifetimeRevenueCents,
    stripeStatus: integ.data?.stripe_account_status ?? "not_connected",
    lastActivityAt: activity.data?.created_at ?? b.created_at,
    portalUrl: getBusinessPortalOrigin({
      slug: b.slug,
      custom_domain: b.custom_domain,
      custom_domain_status: b.custom_domain_status,
      custom_domain_vercel_verified: b.custom_domain_vercel_verified ?? undefined,
      custom_domain_misconfigured: b.custom_domain_misconfigured,
    }),
    daysLeftInTrial: sub.daysLeftInTrial,
    daysLeftInComp: sub.daysLeftInComp,
    requiresPayment: sub.requiresPayment,
    isComped: sub.isComped,
  };
}

export function platformTotals(rows: PlatformBusinessRow[]) {
  const live = rows.filter((r) => r.status === "active" && !r.deleted_at);
  return {
    businesses: rows.length,
    live: live.length,
    clients: rows.reduce((s, r) => s + r.clientCount, 0),
    projects: rows.reduce((s, r) => s + r.projectCount, 0),
    media: rows.reduce((s, r) => s + r.mediaCount, 0),
    /** Tenant→client GMV (money studios collected from their clients). */
    clientPaymentsProcessedCents: rows.reduce((s, r) => s + r.lifetimeRevenueCents, 0),
  };
}

export async function loadPlatformAudit(filters: {
  actor?: string;
  action?: string;
  businessId?: string;
  from?: string;
  to?: string;
  limit?: number;
}) {
  const raw = await createServiceClient();
  let q = raw
    .from("platform_audit_log")
    .select(
      "id, actor_user_id, actor_email, action, target_business_id, target_type, target_id, metadata, ip_address, created_at"
    )
    .order("created_at", { ascending: false })
    .limit(filters.limit ?? 200);

  if (filters.actor?.trim()) {
    q = q.ilike("actor_email", `%${filters.actor.trim()}%`);
  }
  if (filters.action?.trim()) {
    q = q.eq("action", filters.action.trim());
  }
  if (filters.businessId?.trim()) {
    q = q.eq("target_business_id", filters.businessId.trim());
  }
  if (filters.from) {
    q = q.gte("created_at", filters.from);
  }
  if (filters.to) {
    q = q.lte("created_at", filters.to);
  }

  const { data, error } = await q;
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function loadBusinessDetail(id: string) {
  const raw = await createServiceClient();
  const { data: business, error } = await raw
    .from("businesses")
    .select(
      "id, name, slug, custom_domain, custom_domain_status, custom_domain_vercel_verified, custom_domain_misconfigured, custom_domain_last_checked_at, custom_domain_error, custom_domain_verification, status, plan, subscription_status, trial_ends_at, comped_until, comped_reason, subscription_current_period_end, subscription_cancel_at_period_end, created_via, created_at, deleted_at, updated_at, lifecycle_emails_suppressed, billing_email, is_protected, referred_by_partner_id"
    )
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!business) return null;

  const [admins, settings, integ, listRow, referralRow, referredPartner] = await Promise.all([
    raw
      .from("profiles")
      .select("id, email, full_name, role, created_at")
      .eq("business_id", id)
      .eq("role", "admin")
      .order("created_at", { ascending: true }),
    getAppSettings(id),
    raw.from("business_integrations").select("*").eq("business_id", id).maybeSingle(),
    loadPlatformBusinessRow(id),
    raw
      .from("partner_referrals")
      .select("id, partner_id, referral_code_used, source, attributed_at")
      .eq("business_id", id)
      .maybeSingle(),
    business.referred_by_partner_id
      ? raw
          .from("partners")
          .select("id, brand_name, name, email, referral_code, status")
          .eq("id", business.referred_by_partner_id)
          .maybeSingle()
      : Promise.resolve({ data: null, error: null }),
  ]);

  const adminRows = admins.data ?? [];
  const adminsWithAuth = await Promise.all(
    adminRows.map(async (admin) => {
      const { data } = await raw.auth.admin.getUserById(admin.id);
      const confirmedAt = data.user?.email_confirmed_at ?? null;
      const lastSignInAt = data.user?.last_sign_in_at ?? null;
      return {
        ...admin,
        emailConfirmed: Boolean(confirmedAt),
        emailConfirmedAt: confirmedAt,
        lastSignInAt,
        mustChangePassword: Boolean(data.user?.user_metadata?.must_change_password),
      };
    })
  );

  const hasUnconfirmedAdmin = adminsWithAuth.some((a) => !a.emailConfirmed);
  const hasNoAdmins = adminsWithAuth.length === 0;

  const domainRow: BusinessDomainRow = {
    id: business.id,
    slug: business.slug,
    name: business.name,
    custom_domain: business.custom_domain,
    custom_domain_status: (business as { custom_domain_status?: BusinessDomainRow["custom_domain_status"] })
      .custom_domain_status ?? null,
    custom_domain_vercel_verified: Boolean(
      (business as { custom_domain_vercel_verified?: boolean }).custom_domain_vercel_verified
    ),
    custom_domain_misconfigured:
      (business as { custom_domain_misconfigured?: boolean | null }).custom_domain_misconfigured ??
      null,
    custom_domain_last_checked_at:
      (business as { custom_domain_last_checked_at?: string | null }).custom_domain_last_checked_at ??
      null,
    custom_domain_error:
      (business as { custom_domain_error?: string | null }).custom_domain_error ?? null,
    custom_domain_verification:
      ((business as { custom_domain_verification?: Record<string, unknown> }).custom_domain_verification as Record<
        string,
        unknown
      >) ?? {},
  };

  return {
    business,
    admins: adminsWithAuth,
    settings,
    integrations: integ.data,
    stats: listRow,
    inviteNeedsAttention: hasNoAdmins || hasUnconfirmedAdmin,
    portalUrl: getBusinessPortalOrigin({
      slug: business.slug,
      custom_domain: business.custom_domain,
      custom_domain_status: business.custom_domain_status,
      custom_domain_vercel_verified: business.custom_domain_vercel_verified,
      custom_domain_misconfigured: business.custom_domain_misconfigured,
    }),
    domainState: toPublicDomainState(domainRow),
    fallbackSubdomain: `${business.slug}.${getPlatformRootDomain()}`,
    referral: referralRow.data
      ? {
          id: referralRow.data.id as string,
          partnerId: referralRow.data.partner_id as string,
          referralCodeUsed: referralRow.data.referral_code_used as string,
          source: referralRow.data.source as string,
          attributedAt: referralRow.data.attributed_at as string,
          partner: referredPartner.data
            ? {
                id: referredPartner.data.id as string,
                brandName: referredPartner.data.brand_name as string,
                name: referredPartner.data.name as string,
                email: referredPartner.data.email as string,
                referralCode: referredPartner.data.referral_code as string,
                status: referredPartner.data.status as string,
              }
            : null,
        }
      : null,
  };
}

// ---------------------------------------------------------------------------
// Lighter loaders for the console Home and audit pages (one query each, no per-business counts).
// ---------------------------------------------------------------------------

export type PlatformBusinessSummary = {
  id: string;
  name: string;
  slug: string;
  status: string;
  plan: string;
  subscription_status: string;
  trial_ends_at: string | null;
  comped_until: string | null;
  created_via: string;
  created_at: string;
  deleted_at: string | null;
  is_protected: boolean;
  custom_domain: string | null;
  custom_domain_status: string | null;
  custom_domain_misconfigured: boolean | null;
  custom_domain_error: string | null;
  daysLeftInTrial: number | null;
  requiresPayment: boolean;
  isComped: boolean;
};

/** Every business with its subscription state, without the per-business counts. */
export async function loadPlatformBusinessSummaries(): Promise<PlatformBusinessSummary[]> {
  const raw = await createServiceClient();
  const { data, error } = await raw
    .from("businesses")
    .select(
      "id, name, slug, status, plan, subscription_status, trial_ends_at, comped_until, comped_reason, subscription_current_period_end, subscription_cancel_at_period_end, created_via, created_at, deleted_at, is_protected, custom_domain, custom_domain_status, custom_domain_misconfigured, custom_domain_error"
    )
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []).map((b) => {
    const sub = getSubscriptionState(b);
    return {
      id: b.id,
      name: b.name,
      slug: b.slug,
      status: b.status,
      plan: b.plan,
      subscription_status: b.subscription_status,
      trial_ends_at: b.trial_ends_at ?? null,
      comped_until: b.comped_until ?? null,
      created_via: b.created_via,
      created_at: b.created_at,
      deleted_at: b.deleted_at ?? null,
      is_protected: b.is_protected === true,
      custom_domain: b.custom_domain ?? null,
      custom_domain_status: (b as { custom_domain_status?: string | null }).custom_domain_status ?? null,
      custom_domain_misconfigured: (b as { custom_domain_misconfigured?: boolean | null }).custom_domain_misconfigured ?? null,
      custom_domain_error: (b as { custom_domain_error?: string | null }).custom_domain_error ?? null,
      daysLeftInTrial: sub.daysLeftInTrial,
      requiresPayment: sub.requiresPayment,
      isComped: sub.isComped,
    };
  });
}

/** Latest activity_logs time per business (one small query per id; use for short lists only). */
export async function loadLastActivityFor(ids: string[]): Promise<Record<string, string | null>> {
  const raw = await createServiceClient();
  const pairs = await Promise.all(
    ids.map(async (id) => {
      const { data } = await raw
        .from("activity_logs")
        .select("created_at")
        .eq("business_id", id)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();
      return [id, (data?.created_at as string | undefined) ?? null] as const;
    })
  );
  return Object.fromEntries(pairs);
}

/**
 * Business admins who have not confirmed their email. Two calls (profiles + one page of auth
 * users); returns [] when the auth listing fails so Home never breaks on it.
 */
export async function loadUnconfirmedAdmins(): Promise<Array<{ businessId: string; email: string }>> {
  try {
    const raw = await createServiceClient();
    const { data: admins } = await raw
      .from("profiles")
      .select("id, email, business_id")
      .eq("role", "admin")
      .not("business_id", "is", null);
    if (!admins?.length) return [];
    const confirmed = new Map<string, boolean>();
    for (let page = 1; page <= 5; page++) {
      const { data, error } = await raw.auth.admin.listUsers({ page, perPage: 1000 });
      if (error) return [];
      for (const u of data.users) confirmed.set(u.id, Boolean(u.email_confirmed_at));
      if (data.users.length < 1000) break;
    }
    return admins
      .filter((a) => confirmed.get(a.id) === false)
      .map((a) => ({ businessId: a.business_id as string, email: (a.email as string) ?? "" }));
  } catch {
    return [];
  }
}

/** id → name/slug for every business (audit log names, pickers). */
export async function loadPlatformBusinessDirectory(): Promise<
  Array<{ id: string; name: string; slug: string; deleted_at: string | null }>
> {
  const raw = await createServiceClient();
  const { data, error } = await raw.from("businesses").select("id, name, slug, deleted_at").order("name", { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []) as Array<{ id: string; name: string; slug: string; deleted_at: string | null }>;
}

export type PlatformAuditRow = {
  id: string;
  actor_user_id: string | null;
  actor_email: string | null;
  action: string;
  target_business_id: string | null;
  target_type: string | null;
  target_id: string | null;
  metadata: Record<string, unknown> | null;
  ip_address: string | null;
  created_at: string;
};

/**
 * One page of the audit log plus the total that matches. Same table and filters as
 * loadPlatformAudit, with search, excluded actions and offset paging.
 */
export async function loadPlatformAuditPage(filters: {
  action?: string;
  businessId?: string;
  from?: string;
  to?: string;
  /** Matches actor email or action; `businessIds` widens it to those businesses. */
  search?: string;
  searchBusinessIds?: string[];
  /** Action codes whose plain label matches the search. */
  searchActions?: string[];
  excludeActions?: string[];
  offset?: number;
  limit?: number;
}): Promise<{ rows: PlatformAuditRow[]; total: number }> {
  const raw = await createServiceClient();
  const limit = Math.min(Math.max(filters.limit ?? 50, 1), 5000);
  const offset = Math.max(filters.offset ?? 0, 0);
  let q = raw
    .from("platform_audit_log")
    .select(
      "id, actor_user_id, actor_email, action, target_business_id, target_type, target_id, metadata, ip_address, created_at",
      { count: "exact" }
    )
    .order("created_at", { ascending: false })
    .range(offset, offset + limit - 1);

  if (filters.action?.trim()) q = q.eq("action", filters.action.trim());
  if (filters.businessId?.trim()) q = q.eq("target_business_id", filters.businessId.trim());
  if (filters.from) q = q.gte("created_at", filters.from);
  if (filters.to) q = q.lte("created_at", filters.to);
  for (const a of filters.excludeActions ?? []) q = q.neq("action", a);

  const term = filters.search?.replace(/[,()%*\\]/g, " ").trim();
  if (term) {
    const ors = [`actor_email.ilike.%${term}%`, `action.ilike.%${term}%`];
    const ids = (filters.searchBusinessIds ?? []).filter((id) => /^[0-9a-f-]{36}$/i.test(id)).slice(0, 100);
    if (ids.length) ors.push(`target_business_id.in.(${ids.join(",")})`);
    const acts = (filters.searchActions ?? []).filter((a) => /^[a-z0-9_.]+$/i.test(a)).slice(0, 50);
    if (acts.length) ors.push(`action.in.(${acts.join(",")})`);
    q = q.or(ors.join(","));
  }

  const { data, error, count } = await q;
  if (error) throw new Error(error.message);
  return { rows: (data ?? []) as PlatformAuditRow[], total: count ?? 0 };
}

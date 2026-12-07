/**
 * Everything an automation needs to know about one subject (a business or a partner), read from
 * source tables at run time. Used by the engine (conditions, goals, waits, copy variables) and by
 * previews. Read-only: building a context never writes.
 *
 * Where each fact comes from (business):
 * - recipients / first name: businesses.owner_user_id profile, then other admins (profiles role
 *   admin), then businesses.billing_email. First is primary.
 * - time zone: business_settings → workflow.businessDefaults.timezone (address-derived or pinned),
 *   else America/Chicago.
 * - projects: projects (deleted_at null). Clients: clients (deleted_at null). Booking requests: leads
 *   (deleted_at null; one per public request). Photos: media_assets media_type photo.
 * - deliveries: email_events sent with email_type deliverables_uploaded / project_delivery
 *   (distinct projects), else projects with status delivered.
 * - payments collected: payments status paid (amount is cents).
 * - branding: a real uploaded logo or changed brand colors (accepting the defaults does not count).
 * - booking page: Instant Booking on (settings.booking.mode != off).
 * - payments connected: business_integrations Stripe Connect status active with charges enabled.
 * - website edited: business_settings.website has own copy / hero, or a website domain is set.
 * - team: any staff profile or a second admin.
 * - billing: businesses subscription fields, business_billing_journey interval / amount,
 *   billing_conversion_events (first paid, last failed payment), platform_subscription_payments.
 * - answers (NPS, leave reason, trial extended / reopened): email_preferences and
 *   lifecycle_milestones (v150; empty when the migration is missing).
 * - card expiry: not read (would need a Stripe call per business); always empty.
 * - data retention (deletionDate, daysUntilDeletion, accessEndedDate, storageSize, dates.deletionAt):
 *   src/lib/retention/policy.ts from the billing fields, cancel / failed-payment events and the
 *   business_data_retention row (v150; computed without it). Once access has ended:
 *   max(access end + 90 days, first notice + 30 days), with "now" standing in for a notice not
 *   sent yet; before that, the projected access end (trial end, pending cancel, dunning cutoff)
 *   + 90 days. Purged: the purge date. Exempt, excluded (protected, comped, suspended) and
 *   suppressed businesses get empty values, and the engine skips emails that use them.
 *   storageSize sums media_assets.file_size, only when a deletion date exists.
 */
import { createServiceClient } from "@/lib/supabase/server";
import { mergeAppSettings, type AppSettings } from "@/lib/app-settings";
import { getSubscriptionState } from "@/lib/subscription";
import { getSiteUrl } from "@/lib/site-metadata";
import { isPlatformStripeBusiness } from "@/lib/stripe-connect";
import { PLATFORM_BUSINESS_DEFAULTS } from "@/lib/portal-brand";
import { BRAND } from "@/lib/brand";
import { loadEmailPreferences } from "@/lib/lifecycle/store";
import type { ConditionKey, LifecycleAudience, LifecycleVariable } from "@/lib/lifecycle/types";
import { formatStorageSize } from "@/lib/format-bytes";
import {
  DEFAULT_PRICE_SCHEDULE,
  listPricesAt,
  lockInLastDayLabel,
  priceChangeDayLabel,
  priceFigures,
  type ListPrices,
  type PriceSchedule,
} from "@/lib/pricing-schedule";
import { loadPriceSchedule } from "@/lib/pricing-schedule-store";
import {
  assessRetention,
  computeDeletionDueAt,
  daysUntil,
  loadRetentionFacts,
  loadRetentionRows,
  projectedAccessEnd,
  RETENTION_DAYS,
  type RetentionReason,
  type RetentionStatus,
} from "@/lib/retention/policy";

export const DEFAULT_LIFECYCLE_TIME_ZONE = "America/Chicago";
const DAY_MS = 86_400_000;
const DELIVERY_EMAIL_TYPES = ["deliverables_uploaded", "project_delivery"];
const FIRST_PAID_EVENTS = ["subscription_payment_succeeded", "trial_converted_to_paid", "immediate_subscription_activated"];
const MILESTONE_STEPS = [10, 50, 100, 250, 500, 1000];

/** Usage over one calendar month (monthly report blocks). */
export type MonthStats = {
  label: string;
  projects: number;
  deliveries: number;
  newClients: number;
  bookingRequests: number;
  paymentsCollectedCents: number;
};

/**
 * Engine-internal facts that aren't part of the shared contract but that triggers, goals and
 * blocks need. Optional so contexts built elsewhere stay valid.
 */
export type LifecycleContextMeta = {
  subscriptionStatus: string | null;
  isComped: boolean;
  isPaying: boolean;
  /** businesses.lifecycle_emails_suppressed: no marketing mail. */
  suppressed: boolean;
  interval: "monthly" | "annual" | null;
  cancelAtPeriodEnd: boolean;
  partnerReferred: boolean;
  createdAt: string | null;
  trialStartedAt: string | null;
  lastPaymentFailedAt: string | null;
  featureCount: number;
  features: { delivery: boolean; branding: boolean; booking: boolean; payments: boolean; website: boolean; team: boolean };
  /** Filled by attachReportStats (monthly report / year review blocks). */
  report?: { current: MonthStats; previous: MonthStats };
  partner?: { clicks: number; clicksLastMonth: number; trials: number; paying: number; earnedCents: number; referralCode: string };
  isSample?: boolean;
  /** Set by attachFounderAlertVars: the email is an internal alert to the founder, not to this subject. */
  founderAlert?: boolean;
  /** 90-day data retention (src/lib/retention/policy.ts). */
  retention?: {
    status: RetentionStatus;
    reason: RetentionReason | null;
    accessEndedAt: string | null;
    deletionAt: string | null;
    /** True when the dates are projected (access hasn't ended yet). */
    projected: boolean;
    /** Exempt by a super admin, or excluded (protected, comped, suspended, test account). */
    exempt: boolean;
    purged: boolean;
    storageBytes: number | null;
  };
};

export type LifecycleContext = {
  audience: LifecycleAudience;
  subjectId: string;
  recipients: string[]; // lowercase, deduped; first is primary
  timeZone: string; // IANA, default "America/Chicago"
  vars: Record<LifecycleVariable, string>;
  /** The price change schedule in force (the date is a super admin setting, see pricing-schedule-store.ts). */
  priceSchedule: PriceSchedule;
  flags: Partial<Record<ConditionKey, boolean>>;
  setup: { branding: boolean; project: boolean; delivery: boolean; booking: boolean; payments: boolean };
  stats: { projects: number; deliveries: number; clients: number; bookingRequests: number; photos: number; paymentsCollectedCents: number };
  dates: {
    trialEndsAt: string | null;
    periodEnd: string | null;
    cardExpiry: string | null;
    firstDeliveryAt: string | null;
    firstPaidAt: string | null;
    /** When client data, projects and media are deleted (the `until: "deletion"` wait anchor). */
    deletionAt?: string | null;
  };
  referralUrl: string | null;
  meta?: LifecycleContextMeta;
};

const ALL_VARIABLES: LifecycleVariable[] = [
  "firstName", "businessName", "planName", "price", "projectCount", "deliveryCount", "clientCount",
  "bookingRequestCount", "photoCount", "paymentsCollected", "featureCount", "setupDone", "trialEndDate",
  "trialEndDay", "daysLeft", "pauseDate", "endDate", "renewalDate", "renewalAmount", "amount", "cardLast4",
  "cardExpiry", "milestone", "month", "partnerName", "commissionRatePct", "payoutAmount", "payableAmount",
  "periodLabel", "clicks", "trials", "earned", "deletionDate", "daysUntilDeletion", "accessEndedDate", "storageSize",
  "priceAnnual", "priceAnnualMonthly", "priceYearOfMonthly", "annualSavings", "introPrice", "introAnnualPrice",
  "introAnnualSavings", "comebackPrice", "lockInPrice", "newPrice", "newPriceAnnual", "priceChangeDate", "lockInLastDay", "lockInYearlySavings", "customerYears",
  "accountName", "accountEmail", "signupDate", "signupPath", "referredBy", "billingInterval", "recurringPrice", "firstCharge", "conversionPath",
];

/**
 * Price variables. `prices` is what this subject pays: a paying subject keeps the list prices from
 * when they first paid (grandfathered), anyone else sees today's list prices for new subscribers.
 */
export function priceVariables(prices: ListPrices, schedule: PriceSchedule = DEFAULT_PRICE_SCHEDULE): Partial<Record<LifecycleVariable, string>> {
  const f = priceFigures(prices);
  const before = priceFigures(schedule.before);
  const after = priceFigures(schedule.after);
  return {
    price: f.monthly,
    priceAnnual: f.annual,
    priceAnnualMonthly: f.annualPerMonth,
    priceYearOfMonthly: f.yearOfMonthly,
    annualSavings: f.annualSavings,
    introPrice: f.introMonthly,
    introAnnualPrice: f.introAnnual,
    introAnnualSavings: f.introAnnualVsMonthly,
    comebackPrice: f.comebackFirstMonth,
    lockInPrice: before.monthly,
    newPrice: after.monthly,
    newPriceAnnual: after.annual,
    priceChangeDate: priceChangeDayLabel(schedule),
    lockInLastDay: lockInLastDayLabel(schedule),
    lockInYearlySavings: priceFigures({ monthlyCents: (schedule.after.monthlyCents - schedule.before.monthlyCents) * 12, annualCents: 0 }).monthly,
  };
}

export function emptyVars(): Record<LifecycleVariable, string> {
  return Object.fromEntries(ALL_VARIABLES.map((k) => [k, ""])) as Record<LifecycleVariable, string>;
}

// ── Formatting ───────────────────────────────────────────────────────────────

export function safeTimeZone(tz: string | null | undefined): string {
  if (!tz) return DEFAULT_LIFECYCLE_TIME_ZONE;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz }).format(new Date());
    return tz;
  } catch {
    return DEFAULT_LIFECYCLE_TIME_ZONE;
  }
}

function fmt(iso: string | null | undefined, tz: string, opts: Intl.DateTimeFormatOptions): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (!Number.isFinite(d.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", { ...opts, timeZone: tz }).format(d);
}

/** "December 18" */
export function formatMonthDay(iso: string | null | undefined, tz: string): string {
  return fmt(iso, tz, { month: "long", day: "numeric" });
}

/** "March 4, 2027" */
export function formatLongDate(iso: string | null | undefined, tz: string): string {
  return fmt(iso, tz, { month: "long", day: "numeric", year: "numeric" });
}

/** "$1,240" (cents shown only when not whole dollars). */
export function formatMoney(cents: number | null | undefined): string {
  if (cents == null || !Number.isFinite(cents)) return "";
  const whole = cents % 100 === 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2,
  }).format(cents / 100);
}

function count(n: number): string {
  return new Intl.NumberFormat("en-US").format(n);
}

function firstNameFrom(full: string | null | undefined): string {
  const t = (full ?? "").trim();
  if (!t || t.includes("@")) return "";
  const first = t.split(/\s+/)[0] ?? "";
  return first.length > 1 ? first.charAt(0).toUpperCase() + first.slice(1) : first;
}

function monthBounds(now: Date, monthsBack: number): { start: Date; end: Date; label: string; name: string } {
  const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - monthsBack, 1));
  const end = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 1));
  const name = new Intl.DateTimeFormat("en-US", { month: "long", timeZone: "UTC" }).format(start);
  return { start, end, name, label: `${name} ${start.getUTCFullYear()}` };
}

// ── Small tolerant query helpers ─────────────────────────────────────────────

type Db = Awaited<ReturnType<typeof createServiceClient>>;

async function headCount(build: () => PromiseLike<{ count: number | null; error: unknown }>): Promise<number> {
  try {
    const { count: c, error } = await build();
    if (error) return 0;
    return c ?? 0;
  } catch {
    return 0;
  }
}

async function rows<T>(build: () => PromiseLike<{ data: unknown; error: unknown }>): Promise<T[]> {
  try {
    const { data, error } = await build();
    if (error || !Array.isArray(data)) return [];
    return data as T[];
  } catch {
    return [];
  }
}

// ── Business ─────────────────────────────────────────────────────────────────

type BusinessRow = {
  id: string;
  name: string | null;
  slug: string | null;
  status: string | null;
  deleted_at: string | null;
  plan: string | null;
  subscription_status: string | null;
  trial_ends_at: string | null;
  comped_until: string | null;
  comped_reason: string | null;
  subscription_current_period_end: string | null;
  subscription_cancel_at_period_end: boolean | null;
  billing_email: string | null;
  lifecycle_emails_suppressed: boolean | null;
  owner_user_id: string | null;
  referred_by_partner_id: string | null;
  website_domain: string | null;
  is_protected?: boolean | null;
  created_at: string | null;
};

const BUSINESS_COLUMNS =
  "id, name, slug, status, deleted_at, plan, subscription_status, trial_ends_at, comped_until, comped_reason, subscription_current_period_end, subscription_cancel_at_period_end, billing_email, lifecycle_emails_suppressed, owner_user_id, referred_by_partner_id, website_domain, is_protected, created_at";
const BUSINESS_COLUMNS_MIN =
  "id, name, slug, status, deleted_at, plan, subscription_status, trial_ends_at, comped_until, comped_reason, subscription_current_period_end, subscription_cancel_at_period_end, billing_email, lifecycle_emails_suppressed, created_at";

async function loadBusinessRow(db: Db, businessId: string): Promise<BusinessRow | null> {
  const full = await db.from("businesses").select(BUSINESS_COLUMNS).eq("id", businessId).maybeSingle();
  if (!full.error) return (full.data as BusinessRow | null) ?? null;
  // An older schema without one of the optional columns: retry with the core set.
  const min = await db.from("businesses").select(BUSINESS_COLUMNS_MIN).eq("id", businessId).maybeSingle();
  if (min.error || !min.data) return null;
  return { owner_user_id: null, referred_by_partner_id: null, website_domain: null, ...(min.data as object) } as BusinessRow;
}

function isLogoReallySet(settings: AppSettings): boolean {
  const logo = settings.business.logoUrl;
  return Boolean(logo) && logo !== PLATFORM_BUSINESS_DEFAULTS.logoUrl && logo !== BRAND.logoUrl;
}

function brandingDone(settings: AppSettings): boolean {
  const b = settings.business;
  const colors =
    b.brandPrimaryColor !== PLATFORM_BUSINESS_DEFAULTS.brandPrimaryColor ||
    b.brandAccentColor !== PLATFORM_BUSINESS_DEFAULTS.brandAccentColor;
  return isLogoReallySet(settings) || colors;
}

function websiteEdited(stored: Record<string, unknown> | null, websiteDomain: string | null): boolean {
  if (websiteDomain?.trim()) return true;
  const w = (stored?.website ?? null) as Record<string, unknown> | null;
  if (!w || typeof w !== "object") return false;
  const str = (k: string) => typeof w[k] === "string" && (w[k] as string).trim() !== "";
  if (["headline", "intro", "heroImageUrl", "heroVideoUrl", "ctaHeading", "ctaText", "contactIntro", "seoTitle", "seoDescription"].some(str)) return true;
  if (w.heroImageMedia || w.heroVideoMedia) return true;
  const about = w.about as Record<string, unknown> | undefined;
  if (about && Object.values(about).some((v) => typeof v === "string" && v.trim() !== "")) return true;
  const areas = w.serviceAreas as { enabled?: boolean } | undefined;
  const faq = w.faq as { enabled?: boolean } | undefined;
  return Boolean(areas?.enabled || faq?.enabled);
}

/** Sum of media_assets.file_size for a business (paged; capped at 100k rows). */
async function mediaBytes(db: Db, businessId: string): Promise<number | null> {
  let total = 0;
  try {
    for (let from = 0; from < 100_000; from += 1000) {
      const { data, error } = await db.from("media_assets").select("file_size").eq("business_id", businessId).not("file_size", "is", null).range(from, from + 999);
      if (error) return null;
      for (const r of (data ?? []) as { file_size: number | string | null }[]) total += Number(r.file_size) || 0;
      if (!data || data.length < 1000) break;
    }
    return total;
  } catch {
    return null;
  }
}

/** "4.2 GB" ("0 MB" when nothing is stored). */
export function formatStorageVar(bytesTotal: number | null): string {
  if (bytesTotal == null) return "";
  return bytesTotal > 0 ? formatStorageSize(bytesTotal) : "0 MB";
}

type RetentionMeta = NonNullable<LifecycleContextMeta["retention"]>;

async function retentionFor(db: Db, business: BusinessRow, now: Date): Promise<RetentionMeta> {
  const [{ rows }, factsMap] = await Promise.all([loadRetentionRows([business.id]), loadRetentionFacts([business.id])]);
  const row = rows.get(business.id) ?? null;
  const facts = factsMap.get(business.id) ?? {};
  const a = assessRetention(business, facts, row, now);
  const exempt = a.status === "exempt" || a.status === "excluded" || Boolean(row?.exempt) || Boolean(business.lifecycle_emails_suppressed) || Boolean(business.is_protected);
  let deletionAt: string | null = null;
  let accessEndedAt: string | null = a.accessEndedAt;
  let projected = false;
  if (a.status === "purged") {
    deletionAt = a.deletionDueAt;
  } else if (a.locked) {
    const access = accessEndedAt ? new Date(accessEndedAt).getTime() : NaN;
    const first = row?.first_notice_at && Number.isFinite(access) && new Date(row.first_notice_at).getTime() >= access ? row.first_notice_at : null;
    // No notice yet: one sent today would push the date to 30 days from now.
    deletionAt = computeDeletionDueAt(accessEndedAt, first, now.toISOString());
  } else {
    const future = projectedAccessEnd(business, facts, now);
    if (future) {
      projected = true;
      accessEndedAt = future;
      deletionAt = new Date(new Date(future).getTime() + RETENTION_DAYS * DAY_MS).toISOString();
    }
  }
  const storageBytes = deletionAt && !exempt && a.status !== "purged" ? await mediaBytes(db, business.id) : null;
  return { status: a.status, reason: a.reason, accessEndedAt, deletionAt, projected, exempt, purged: a.status === "purged", storageBytes };
}

export async function buildBusinessContext(businessId: string, now: Date = new Date()): Promise<LifecycleContext | null> {
  const priceSchedule = await loadPriceSchedule();
  let db: Db;
  try {
    db = await createServiceClient();
  } catch {
    return null;
  }
  const business = await loadBusinessRow(db, businessId).catch(() => null);
  if (!business || business.deleted_at) return null;

  const [
    adminRows,
    staffCount,
    settingsRows,
    planRows,
    journeyRows,
    integrationRows,
    projects,
    deliveredProjects,
    clients,
    leads,
    photos,
    paidPayments,
    deliveryEvents,
    firstPaidEvents,
    firstSubPayment,
    lastFailed,
    milestoneRows,
    referralRows,
  ] = await Promise.all([
    rows<{ id: string; email: string | null; full_name: string | null; created_at: string }>(() =>
      db.from("profiles").select("id, email, full_name, created_at").eq("business_id", businessId).eq("role", "admin").is("disabled_at", null).order("created_at", { ascending: true })
    ).then(async (r) =>
      r.length
        ? r
        : rows<{ id: string; email: string | null; full_name: string | null; created_at: string }>(() =>
            db.from("profiles").select("id, email, full_name, created_at").eq("business_id", businessId).eq("role", "admin").order("created_at", { ascending: true })
          )
    ),
    headCount(() => db.from("profiles").select("id", { count: "exact", head: true }).eq("business_id", businessId).eq("role", "staff")),
    rows<{ settings: Record<string, unknown> | null }>(() => db.from("business_settings").select("settings").eq("business_id", businessId).limit(1)),
    business.plan
      ? rows<{ name: string | null; price_monthly_cents: number | null }>(() => db.from("plans").select("name, price_monthly_cents").eq("key", business.plan).limit(1))
      : Promise.resolve([] as { name: string | null; price_monthly_cents: number | null }[]),
    rows<{ subscription_interval: string | null; subscription_amount_cents: number | null; trial_started_at: string | null }>(() =>
      db.from("business_billing_journey").select("subscription_interval, subscription_amount_cents, trial_started_at").eq("business_id", businessId).limit(1)
    ),
    rows<{ stripe_account_status: string | null; stripe_charges_enabled: boolean | null }>(() =>
      db.from("business_integrations").select("stripe_account_status, stripe_charges_enabled").eq("business_id", businessId).limit(1)
    ),
    headCount(() => db.from("projects").select("id", { count: "exact", head: true }).eq("business_id", businessId).is("deleted_at", null)),
    rows<{ id: string; delivery_date: string | null; updated_at: string | null }>(() =>
      db.from("projects").select("id, delivery_date, updated_at").eq("business_id", businessId).eq("status", "delivered").is("deleted_at", null).order("delivery_date", { ascending: true, nullsFirst: false }).limit(2000)
    ),
    headCount(() => db.from("clients").select("id", { count: "exact", head: true }).eq("business_id", businessId).is("deleted_at", null)),
    headCount(() => db.from("leads").select("id", { count: "exact", head: true }).eq("business_id", businessId).is("deleted_at", null)),
    headCount(() => db.from("media_assets").select("id", { count: "exact", head: true }).eq("business_id", businessId).eq("media_type", "photo")),
    rows<{ amount: number | null }>(() => db.from("payments").select("amount").eq("business_id", businessId).eq("status", "paid").limit(10000)),
    rows<{ project_id: string | null; occurred_at: string }>(() =>
      db.from("email_events").select("project_id, occurred_at").eq("business_id", businessId).eq("event_type", "sent").in("email_type", DELIVERY_EMAIL_TYPES).order("occurred_at", { ascending: true }).limit(5000)
    ),
    rows<{ occurred_at: string }>(() =>
      db.from("billing_conversion_events").select("occurred_at").eq("business_id", businessId).in("event_type", FIRST_PAID_EVENTS).order("occurred_at", { ascending: true }).limit(1)
    ),
    rows<{ paid_at: string }>(() =>
      db.from("platform_subscription_payments").select("paid_at").eq("business_id", businessId).gt("amount_paid_cents", 0).order("paid_at", { ascending: true }).limit(1)
    ),
    rows<{ occurred_at: string; properties: { amount_cents?: number | null } | null }>(() =>
      db.from("billing_conversion_events").select("occurred_at, properties").eq("business_id", businessId).eq("event_type", "subscription_payment_failed").order("occurred_at", { ascending: false }).limit(1)
    ),
    rows<{ kind: string; occurred_at: string }>(() => db.from("lifecycle_milestones").select("kind, occurred_at").eq("business_id", businessId)),
    rows<{ referral_code: string | null }>(() => db.from("businesses").select("referral_code").eq("id", businessId).limit(1)),
  ]);

  // Recipients: owner first, then other admins, then the billing address.
  const owner = adminRows.find((a) => a.id === business.owner_user_id) ?? adminRows[0] ?? null;
  const orderedAdmins = owner ? [owner, ...adminRows.filter((a) => a !== owner)] : adminRows;
  const recipients = [
    ...new Set(
      [...orderedAdmins.map((a) => a.email), business.billing_email]
        .map((e) => (e ?? "").trim().toLowerCase())
        .filter((e) => e.includes("@"))
    ),
  ];

  const storedSettings = (settingsRows[0]?.settings ?? null) as Record<string, unknown> | null;
  const settings = mergeAppSettings(storedSettings as Partial<AppSettings> | null);
  const businessName = business.name?.trim() || settings.business.businessName || "";
  const storedWorkflow = (storedSettings?.workflow as { businessDefaults?: { timezone?: string } } | undefined)?.businessDefaults;
  const storedBusiness = storedSettings?.business as { state?: string } | undefined;
  const hasZoneSource = Boolean(storedWorkflow?.timezone || storedBusiness?.state);
  const timeZone = safeTimeZone(hasZoneSource ? settings.workflow.businessDefaults.timezone : DEFAULT_LIFECYCLE_TIME_ZONE);

  const firstName = firstNameFrom(owner?.full_name) || firstNameFrom(settings.business.adminDisplayName === "Admin" ? "" : settings.business.adminDisplayName);

  // Deliveries.
  const deliveredProjectIds = new Set(deliveryEvents.map((e) => e.project_id).filter(Boolean) as string[]);
  const deliveries = Math.max(deliveredProjectIds.size || (deliveryEvents.length ? 1 : 0), deliveredProjects.length);
  const firstDeliveryAt =
    deliveryEvents[0]?.occurred_at ??
    (deliveredProjects.find((p) => p.delivery_date)?.delivery_date
      ? new Date(`${deliveredProjects.find((p) => p.delivery_date)!.delivery_date}T12:00:00Z`).toISOString()
      : deliveredProjects[0]?.updated_at ?? null);

  const paymentsCollectedCents = paidPayments.reduce((sum, p) => sum + (Number(p.amount) || 0), 0);

  const sub = getSubscriptionState(business, now);
  const status = business.subscription_status ?? null;
  const isPaying = !sub.isComped && (status === "active" || status === "past_due");
  const journey = journeyRows[0] ?? null;
  const interval = journey?.subscription_interval === "annual" ? "annual" : journey?.subscription_interval === "monthly" ? "monthly" : null;
  const firstPaidAt = firstPaidEvents[0]?.occurred_at ?? firstSubPayment[0]?.paid_at ?? null;

  const integration = integrationRows[0] ?? null;
  const paymentsConnected =
    isPlatformStripeBusiness(businessId) || (integration?.stripe_account_status === "active" && integration.stripe_charges_enabled !== false);

  const setup = {
    branding: brandingDone(settings),
    project: projects > 0,
    delivery: deliveries > 0 || Boolean(firstDeliveryAt),
    booking: settings.booking.mode !== "off",
    payments: paymentsConnected,
  };
  const website = websiteEdited(storedSettings, business.website_domain);
  const team = staffCount > 0 || adminRows.length > 1;
  const features = { delivery: setup.delivery, branding: setup.branding, booking: setup.booking, payments: setup.payments, website, team };
  const featureCount = Object.values(features).filter(Boolean).length;
  const setupDone = Object.values(setup).filter(Boolean).length;

  // Answers and one-off milestones.
  const prefs = recipients[0] ? (await loadEmailPreferences([recipients[0]])).get(recipients[0]) ?? null : null;
  const milestones = new Set(milestoneRows.map((m) => m.kind));

  const periodEnd = business.subscription_current_period_end ?? null;
  const periodEndMs = periodEnd ? new Date(periodEnd).getTime() : NaN;
  const trialEndMs = business.trial_ends_at ? new Date(business.trial_ends_at).getTime() : NaN;
  const failed = lastFailed[0] ?? null;
  const failedAt = failed?.occurred_at ?? null;
  const pauseAt = status === "past_due" ? new Date((failedAt ? new Date(failedAt).getTime() : now.getTime()) + 15 * DAY_MS).toISOString() : null;

  const plan = planRows[0] ?? null;
  const amountCents = failed?.properties?.amount_cents ?? journey?.subscription_amount_cents ?? null;
  const reachedMilestones = MILESTONE_STEPS.filter((m) => deliveries >= m);
  const lastMonth = monthBounds(now, 1);
  const referralCode = referralRows[0]?.referral_code?.trim() || null;
  const retention = await retentionFor(db, business, now).catch(() => null);
  // Exempt / excluded / suppressed: empty, so the engine skips emails that would show a date.
  const deletionShown = retention && !retention.exempt ? retention.deletionAt : null;

  const vars = emptyVars();
  Object.assign(vars, {
    firstName,
    businessName,
    planName: plan?.name || (business.plan ? business.plan.charAt(0).toUpperCase() + business.plan.slice(1) : "Studio"),
    ...priceVariables(isPaying ? listPricesAt(firstPaidAt ? new Date(firstPaidAt) : now, priceSchedule) : listPricesAt(now, priceSchedule), priceSchedule),
    customerYears: isPaying && firstPaidAt ? String(Math.max(1, Math.floor((now.getTime() - new Date(firstPaidAt).getTime()) / (365 * DAY_MS)))) : "",
    projectCount: count(projects),
    deliveryCount: count(deliveries),
    clientCount: count(clients),
    bookingRequestCount: count(leads),
    photoCount: count(photos),
    paymentsCollected: formatMoney(paymentsCollectedCents) || "$0",
    featureCount: String(featureCount),
    setupDone: String(setupDone),
    trialEndDate: formatMonthDay(business.trial_ends_at, timeZone),
    trialEndDay: fmt(business.trial_ends_at, timeZone, { weekday: "long" }),
    daysLeft: Number.isFinite(trialEndMs) && trialEndMs > now.getTime() ? String(Math.max(1, Math.floor((trialEndMs - now.getTime()) / DAY_MS))) : "",
    pauseDate: formatMonthDay(pauseAt, timeZone),
    endDate: formatMonthDay(periodEnd, timeZone),
    renewalDate: formatMonthDay(periodEnd, timeZone),
    renewalAmount: formatMoney(journey?.subscription_amount_cents ?? null),
    amount: formatMoney(amountCents),
    milestone: reachedMilestones.length ? String(reachedMilestones[reachedMilestones.length - 1]) : "",
    month: lastMonth.name,
    periodLabel: lastMonth.label,
    deletionDate: formatLongDate(deletionShown, timeZone),
    daysUntilDeletion: deletionShown && !retention?.purged ? String(daysUntil(deletionShown, now) ?? "") : "",
    accessEndedDate: retention && !retention.exempt ? formatLongDate(retention.accessEndedAt, timeZone) : "",
    storageSize: retention && !retention.exempt ? formatStorageVar(retention.storageBytes) : "",
  } satisfies Partial<Record<LifecycleVariable, string>>);

  const flags: Partial<Record<ConditionKey, boolean>> = {
    has_project: setup.project,
    has_branding: setup.branding,
    has_delivery: setup.delivery,
    has_booking_page: setup.booking,
    has_payments: setup.payments,
    website_edited: website,
    has_team: team,
    is_paying: isPaying,
    trial_extended: milestones.has("trial_extended"),
    trial_reopened: milestones.has("trial_reopened"),
    features_lt_3: featureCount < 3,
    is_monthly: interval === "monthly",
    is_annual: interval === "annual",
    renews_within_30_days:
      isPaying && !business.subscription_cancel_at_period_end && Number.isFinite(periodEndMs) && periodEndMs > now.getTime() && periodEndMs - now.getTime() <= 30 * DAY_MS,
    nps_answered: prefs?.nps_score != null,
    nps_promoter: prefs?.nps_score != null && prefs.nps_score >= 9,
    nps_detractor: prefs?.nps_score != null && prefs.nps_score <= 6,
    reason_price: prefs?.leave_reason === "price",
    reason_time: prefs?.leave_reason === "time",
    reason_feature: prefs?.leave_reason === "feature",
    reason_switch: prefs?.leave_reason === "switch",
    reason_answered: Boolean(prefs?.leave_reason),
    partner_has_clicks: false,
    partner_has_trials: false,
    payment_recovered: status === "active" && !sub.isComped,
    data_purged: Boolean(retention?.purged),
    retention_exempt: Boolean(retention?.exempt),
    // Mirrors reopenTrial() in api/lifecycle/a/run-action.ts: expired trial, never paid, once.
    can_reopen:
      !sub.isComped &&
      Boolean(business.trial_ends_at) &&
      (status === "trial_expired" || (status === "trialing" && sub.isExpired)) &&
      !firstPaidAt &&
      !milestones.has("first_paid") &&
      !milestones.has("trial_reopened"),
    on_trial: status === "trialing" && !sub.isExpired && !isPaying && !sub.isComped,
  };

  return {
    audience: "business",
    subjectId: businessId,
    recipients,
    timeZone,
    vars,
    priceSchedule,
    flags,
    setup,
    stats: { projects, deliveries, clients, bookingRequests: leads, photos, paymentsCollectedCents },
    dates: { trialEndsAt: business.trial_ends_at ?? null, periodEnd, cardExpiry: null, firstDeliveryAt, firstPaidAt, deletionAt: deletionShown },
    referralUrl: referralCode ? `${getSiteUrl()}/r/${encodeURIComponent(referralCode)}` : null,
    meta: {
      subscriptionStatus: status,
      isComped: sub.isComped,
      isPaying,
      suppressed: Boolean(business.lifecycle_emails_suppressed),
      interval,
      cancelAtPeriodEnd: Boolean(business.subscription_cancel_at_period_end),
      partnerReferred: Boolean(business.referred_by_partner_id),
      createdAt: business.created_at ?? null,
      trialStartedAt: journey?.trial_started_at ?? null,
      lastPaymentFailedAt: failedAt,
      featureCount,
      features,
      retention: retention ?? undefined,
    },
  };
}

/** Monthly usage for the report and year-in-review blocks (last month and the month before). */
export async function attachReportStats(ctx: LifecycleContext, now: Date = new Date()): Promise<void> {
  if (ctx.audience !== "business" || !ctx.meta || ctx.meta.isSample || ctx.meta.report) return;
  try {
    const db = await createServiceClient();
    const id = ctx.subjectId;
    const month = async (back: number): Promise<MonthStats> => {
      const { start, end, label } = monthBounds(now, back);
      const s = start.toISOString();
      const e = end.toISOString();
      const [projects, deliveries, newClients, bookingRequests, paid] = await Promise.all([
        headCount(() => db.from("projects").select("id", { count: "exact", head: true }).eq("business_id", id).is("deleted_at", null).gte("created_at", s).lt("created_at", e)),
        rows<{ project_id: string | null }>(() =>
          db.from("email_events").select("project_id").eq("business_id", id).eq("event_type", "sent").in("email_type", DELIVERY_EMAIL_TYPES).gte("occurred_at", s).lt("occurred_at", e).limit(5000)
        ).then((r) => new Set(r.map((x) => x.project_id ?? "")).size),
        headCount(() => db.from("clients").select("id", { count: "exact", head: true }).eq("business_id", id).is("deleted_at", null).gte("created_at", s).lt("created_at", e)),
        headCount(() => db.from("leads").select("id", { count: "exact", head: true }).eq("business_id", id).is("deleted_at", null).gte("created_at", s).lt("created_at", e)),
        rows<{ amount: number | null }>(() => db.from("payments").select("amount").eq("business_id", id).eq("status", "paid").gte("paid_at", s).lt("paid_at", e).limit(10000)),
      ]);
      return { label, projects, deliveries, newClients, bookingRequests, paymentsCollectedCents: paid.reduce((t, p) => t + (Number(p.amount) || 0), 0) };
    };
    const [current, previous] = await Promise.all([month(1), month(2)]);
    ctx.meta.report = { current, previous };
  } catch {
    // Blocks fall back to all-time numbers.
  }
}

// ── Partner ──────────────────────────────────────────────────────────────────

export async function buildPartnerContext(partnerId: string, now: Date = new Date()): Promise<LifecycleContext | null> {
  const priceSchedule = await loadPriceSchedule();
  let db: Db;
  try {
    db = await createServiceClient();
  } catch {
    return null;
  }
  const { data: partner, error } = await db
    .from("partners")
    .select("id, name, email, brand_name, referral_code, commission_rate_pct, status, approved_at, created_at")
    .eq("id", partnerId)
    .maybeSingle();
  if (error || !partner) return null;

  const lastMonth = monthBounds(now, 1);
  const [clicks, clicksLastMonth, referrals, commissions] = await Promise.all([
    headCount(() => db.from("partner_link_clicks").select("id", { count: "exact", head: true }).eq("partner_id", partnerId)),
    headCount(() =>
      db.from("partner_link_clicks").select("id", { count: "exact", head: true }).eq("partner_id", partnerId).gte("created_at", lastMonth.start.toISOString()).lt("created_at", lastMonth.end.toISOString())
    ),
    rows<{ business_id: string }>(() => db.from("partner_referrals").select("business_id").eq("partner_id", partnerId).limit(5000)),
    rows<{ amount_cents: number | null }>(() => db.from("partner_commissions").select("amount_cents").eq("partner_id", partnerId).limit(10000)),
  ]);
  let paying = 0;
  if (referrals.length) {
    paying = await headCount(() =>
      db.from("businesses").select("id", { count: "exact", head: true }).in("id", referrals.map((r) => r.business_id).slice(0, 500)).eq("subscription_status", "active")
    );
  }
  const earnedCents = commissions.reduce((t, c) => t + (Number(c.amount_cents) || 0), 0);
  const email = (partner.email ?? "").trim().toLowerCase();
  const firstName = firstNameFrom(partner.name);
  const rate = Number(partner.commission_rate_pct);

  const vars = emptyVars();
  Object.assign(vars, {
    firstName,
    partnerName: firstName || partner.brand_name || "",
    businessName: partner.brand_name ?? "",
    commissionRatePct: Number.isFinite(rate) ? String(Math.round(rate * 100) / 100) : "",
    clicks: count(clicks),
    trials: count(referrals.length),
    earned: formatMoney(earnedCents) || "$0",
    month: lastMonth.name,
    periodLabel: lastMonth.label,
    planName: "Studio",
    ...priceVariables(listPricesAt(now, priceSchedule), priceSchedule),
  } satisfies Partial<Record<LifecycleVariable, string>>);

  return {
    audience: "partner",
    subjectId: partnerId,
    recipients: email.includes("@") ? [email] : [],
    timeZone: DEFAULT_LIFECYCLE_TIME_ZONE,
    vars,
    priceSchedule,
    flags: { partner_has_clicks: clicks > 0, partner_has_trials: referrals.length > 0 },
    setup: { branding: false, project: false, delivery: false, booking: false, payments: false },
    stats: { projects: 0, deliveries: 0, clients: 0, bookingRequests: 0, photos: 0, paymentsCollectedCents: 0 },
    dates: { trialEndsAt: null, periodEnd: null, cardExpiry: null, firstDeliveryAt: null, firstPaidAt: null },
    referralUrl: partner.referral_code ? `${getSiteUrl()}/?ref=${encodeURIComponent(partner.referral_code)}` : null,
    meta: {
      subscriptionStatus: partner.status ?? null,
      isComped: false,
      isPaying: false,
      suppressed: partner.status !== "active",
      interval: null,
      cancelAtPeriodEnd: false,
      partnerReferred: false,
      createdAt: partner.approved_at ?? partner.created_at ?? null,
      trialStartedAt: null,
      lastPaymentFailedAt: null,
      featureCount: 0,
      features: { delivery: false, branding: false, booking: false, payments: false, website: false, team: false },
      partner: { clicks, clicksLastMonth, trials: referrals.length, paying, earnedCents, referralCode: partner.referral_code ?? "" },
    },
  };
}

// ── Samples for previews ─────────────────────────────────────────────────────

/** Coastal Light Media (the marketing demo business), owner Maya, on day 11 of a trial. */
export function sampleBusinessContext(now: Date = new Date(), priceSchedule: PriceSchedule = DEFAULT_PRICE_SCHEDULE): LifecycleContext {
  const tz = DEFAULT_LIFECYCLE_TIME_ZONE;
  const trialEnds = new Date(now.getTime() + 3 * DAY_MS).toISOString();
  const periodEnd = new Date(now.getTime() + 24 * DAY_MS).toISOString();
  const lastMonth = monthBounds(now, 1);
  const deletionAt = new Date(now.getTime() + 30 * DAY_MS).toISOString();
  const vars = emptyVars();
  Object.assign(vars, {
    firstName: "Maya",
    businessName: "Coastal Light Media",
    planName: "Studio",
    ...priceVariables(listPricesAt(now, priceSchedule), priceSchedule),
    customerYears: "2",
    projectCount: "12",
    deliveryCount: "9",
    clientCount: "7",
    bookingRequestCount: "4",
    photoCount: "486",
    paymentsCollected: "$3,240",
    featureCount: "4",
    setupDone: "3",
    trialEndDate: formatMonthDay(trialEnds, tz),
    trialEndDay: fmt(trialEnds, tz, { weekday: "long" }),
    daysLeft: "3",
    pauseDate: formatMonthDay(new Date(now.getTime() + 8 * DAY_MS).toISOString(), tz),
    endDate: formatMonthDay(periodEnd, tz),
    renewalDate: formatMonthDay(periodEnd, tz),
    renewalAmount: priceFigures(listPricesAt(now)).annual,
    amount: priceFigures(listPricesAt(now)).monthly,
    cardLast4: "4242",
    cardExpiry: "03/27",
    milestone: "50",
    month: lastMonth.name,
    periodLabel: lastMonth.label,
    partnerName: "Maya",
    commissionRatePct: "30",
    payoutAmount: "$87",
    payableAmount: "$87",
    clicks: "64",
    trials: "5",
    earned: "$174",
    deletionDate: formatLongDate(deletionAt, tz),
    daysUntilDeletion: "30",
    accessEndedDate: formatLongDate(new Date(now.getTime() - 60 * DAY_MS).toISOString(), tz),
    storageSize: "4.2 GB",
  } satisfies Partial<Record<LifecycleVariable, string>>);
  const setup = { branding: true, project: true, delivery: true, booking: false, payments: false };
  return {
    audience: "business",
    subjectId: "00000000-0000-0000-0000-00000000c0a5",
    recipients: ["maya@coastallightmedia.com"],
    timeZone: tz,
    vars,
    priceSchedule,
    flags: {
      has_project: true,
      has_branding: true,
      has_delivery: true,
      has_booking_page: false,
      has_payments: false,
      website_edited: true,
      has_team: false,
      is_paying: false,
      features_lt_3: false,
      is_monthly: true,
      partner_has_clicks: true,
      partner_has_trials: true,
    },
    setup,
    stats: { projects: 12, deliveries: 9, clients: 7, bookingRequests: 4, photos: 486, paymentsCollectedCents: 324_000 },
    dates: { trialEndsAt: trialEnds, periodEnd, cardExpiry: null, firstDeliveryAt: new Date(now.getTime() - 9 * DAY_MS).toISOString(), firstPaidAt: null, deletionAt },
    referralUrl: `${getSiteUrl()}/r/coastallight`,
    meta: {
      subscriptionStatus: "trialing",
      isComped: false,
      isPaying: false,
      suppressed: false,
      interval: "monthly",
      cancelAtPeriodEnd: false,
      partnerReferred: false,
      createdAt: new Date(now.getTime() - 11 * DAY_MS).toISOString(),
      trialStartedAt: new Date(now.getTime() - 11 * DAY_MS).toISOString(),
      lastPaymentFailedAt: null,
      featureCount: 4,
      features: { delivery: true, branding: true, booking: false, payments: false, website: true, team: false },
      report: {
        current: { label: lastMonth.label, projects: 6, deliveries: 5, newClients: 3, bookingRequests: 2, paymentsCollectedCents: 142_000 },
        previous: { label: monthBounds(now, 2).label, projects: 4, deliveries: 3, newClients: 2, bookingRequests: 1, paymentsCollectedCents: 96_000 },
      },
      partner: { clicks: 64, clicksLastMonth: 18, trials: 5, paying: 2, earnedCents: 17_400, referralCode: "coastallight" },
      retention: {
        status: "counting_down",
        reason: "trial_expired",
        accessEndedAt: new Date(now.getTime() - 60 * DAY_MS).toISOString(),
        deletionAt,
        projected: false,
        exempt: false,
        purged: false,
        storageBytes: Math.round(4.2 * 1024 ** 3),
      },
      isSample: true,
    },
  };
}

/** A sample partner for partner-sequence previews. */
export function samplePartnerContext(now: Date = new Date(), priceSchedule: PriceSchedule = DEFAULT_PRICE_SCHEDULE): LifecycleContext {
  const base = sampleBusinessContext(now, priceSchedule);
  return {
    ...base,
    audience: "partner",
    subjectId: "00000000-0000-0000-0000-0000000097a1",
    recipients: ["maya@coastallightmedia.com"],
    flags: { partner_has_clicks: true, partner_has_trials: true },
    referralUrl: `${getSiteUrl()}/?ref=coastallight`,
  };
}

import { cache } from "react";
import { markWebsiteDiscoveryDirty } from "@/lib/website/discovery/store";
import { createServiceClient } from "@/lib/supabase/server";
import {
  assertSafeBrandAssetUrls,
  assertSafeBrandColors,
  changedBrandColors,
  parseSurfaceMode,
  type SurfaceMode,
} from "@/lib/brand-color";
import {
  assertEmailSenderPolicy,
  emailSenderPolicyFieldsChanged,
  getPlatformEmailDomain,
  PLATFORM_EMAIL_SENDER_DEFAULTS,
  type DomainVerificationStatus,
  type EmailSenderMode,
} from "@/lib/email-sender-policy";
import { DEFAULT_PRELIMINARY_DISCLAIMER } from "@/lib/preliminary-disclaimer";
import { mergeLandingSettings, type LandingSettings } from "@/lib/landing-content";
import { sanitizeTaxInformation } from "@/lib/w9-settings";
import {
  DEFAULT_PORTFOLIO_SETTINGS,
  DEFAULT_WEBSITE_SETTINGS,
  mergePortfolioSettings,
  mergeWebsiteSettings,
  type PortfolioSettings,
  type WebsiteSettings,
} from "@/lib/website/settings";
import { DEFAULT_TAX_INFORMATION, type TaxInformationSettings } from "@/lib/w9-fields";
import { getPortalBrandFromSettings, PLATFORM_BUSINESS_DEFAULTS } from "@/lib/portal-brand";
import { brandingFieldsChanged, landingSettingsChanged, requireEntitlement } from "@/lib/entitlements";
import { assertHowItWorksCount } from "@/lib/landing-content";
import { normalizePortalLogoSizePx } from "@/lib/brand-logo-size";
import { effectiveBusinessTimeZone } from "@/lib/business-timezone";
import {
  buildDefaultWorkflowSettings,
  mergeWorkflowSettings,
  type WorkflowSettings,
} from "@/lib/workflow-settings";
import {
  DEFAULT_MARKETING_KIT_SETTINGS,
  mergeMarketingKitSettings,
  type MarketingKitSettings,
} from "@/lib/marketing/offers";
import {
  defaultTravelSettings,
  mergeTravelSettings,
  TravelSettingsError,
  type TravelSettings,
} from "@/lib/travel-fee";

import { bookingSettingsError, mergeBookingSettings, type BookingSettings } from "@/lib/booking/settings";

export type { WorkflowSettings } from "@/lib/workflow-settings";

export type NotificationEventKey =
  | "new_project_request"
  | "preliminary_estimate_created"
  | "official_proposal_sent"
  | "proposal_approved"
  | "proposal_changes_requested"
  | "shoot_time_proposed"
  | "shoot_time_confirmed"
  | "shoot_time_declined"
  | "shoot_scheduled"
  | "shoot_rescheduled"
  | "shoot_reminder"
  | "shoot_times_offered"
  | "shoot_completed"
  | "deliverables_ready"
  | "revision_requested"
  | "revision_completed"
  | "payment_link_sent"
  | "payment_received"
  | "payment_failed"
  | "project_delivered"
  | "project_message"
  | "client_added_to_project"
  | "video_review_client_comment"
  | "video_review_business_reply"
  | "video_review_reopened"
  | "video_review_new_version"
  | "video_review_feedback_resolved";

export interface NotificationChannelSettings {
  inApp: boolean;
  email: boolean;
  push: boolean;
}

export interface EmailSettings {
  fromName: string;
  senderEmail: string;
  replyTo: string;
  footerText: string;
  senderMode: EmailSenderMode;
  customDomain: string;
  domainVerificationStatus: DomainVerificationStatus;
  /** Resend domain id for DNS verification. Empty until a domain is created. */
  resendDomainId: string;
}

export interface BusinessSettings {
  businessName: string;
  portalName: string;
  adminDisplayName: string;
  primaryContactEmail: string;
  phoneNumber: string;
  websiteUrl: string;
  logoUrl: string;
  /**
   * Portal app nav logo height for the desktop `md` breakpoint (px).
   * Landing page logo size is separate (`landing.logoHeightPx`).
   */
  portalLogoSizePx: number;
  brandPrimaryColor: string;
  brandAccentColor: string;
  /** This business's admin portal, client portal, and shared project links. Platform and partner stay light. */
  /** Portal background: light, dark, or the primary color. */
  surfaceMode: SurfaceMode;
  /** Mean luminance of opaque logo pixels, 0–255. Null when the file could not be read. */
  logoLuminance: number | null;
  /** Logo URL the business dismissed the light-logo suggestion for. */
  logoSuggestionDismissedFor: string;
  supportEmail: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  legalName: string;
  tagline: string;
  faviconUrl: string;
  emailLogoUrl: string;
  /** Logo on proposals/estimates, invoices and receipts. Empty = use the portal logo. */
  documentLogoUrl: string;
  /** Print the business address on proposals, invoices and receipts. Off by default; travel times still use it. */
  showAddressOnDocuments: boolean;
  termsUrl: string;
  privacyUrl: string;
}

export interface ProposalSettings {
  autoPreliminaryEstimate: boolean;
  /**
   * @deprecated No longer read. Official proposals are always sent by an explicit
   * Send Estimate click, which is the review. Kept so stored settings still parse.
   */
  requireAdminReviewBeforeOfficial: boolean;
  showPreliminaryToClients: boolean;
  defaultEstimateExpirationDays: number;
  defaultProposalExpirationDays: number;
  allowClientProposalChanges: boolean;
  preliminaryDisclaimer: string;
}

export interface IntegrationSettings {
  /** Per-business GoHighLevel inbound webhook. Empty = do not sync to GHL. */
  ghlWebhookUrl: string;
  /** Value posted as the GHL `source` field. */
  ghlLeadSource: string;
}

/** Settings → Payments (Stripe + download policy). Not workflow automation. */
export interface PaymentsSettings {
  /** When true, clients download only after the project reaches Delivered. */
  requireDeliveredForDownloads: boolean;
}

/** Settings → Client media: public video sharing & embedding (video_public_shares). */
export interface VideoSharingSettings {
  /**
   * When true, a project's client may make a delivered video public (link + embed).
   * Turning it off also stops videos clients already made public; videos the business
   * shared itself are unaffected.
   */
  allowClientPublicSharing: boolean;
}

/**
 * Defaults applied only when creating a NEW project.
 * Changing these never rewrites existing projects.
 */
export interface MediaSectionDefaultsSettings {
  photos: boolean;
  videos: boolean;
  tours: boolean;
  models: boolean;
  documents: boolean;
  estimates: boolean;
  payments: boolean;
}

/** Client-facing "Delivered with ShootPortal" footer (galleries, delivery pages, client emails). */
export interface DeliveredWithSettings {
  /** On by default. Links to the business's referral link (/r/<code>?src=gallery). */
  enabled: boolean;
}

/** Optional setup items a studio may keep as ShootPortal defaults (persisted). */
export type SetupAcceptDefaultKey = "logo" | "colors" | "stripe" | "custom_domain" | "travel";

export type SetupAcceptedDefaults = Record<SetupAcceptDefaultKey, boolean>;

export interface AppSettings {
  notifications: Record<NotificationEventKey, NotificationChannelSettings>;
  email: EmailSettings;
  business: BusinessSettings;
  proposals: ProposalSettings;
  payments: PaymentsSettings;
  videoSharing: VideoSharingSettings;
  /** Snapshot copied onto new projects only. */
  mediaSectionDefaults: MediaSectionDefaultsSettings;
  workflow: WorkflowSettings;
  integrations: IntegrationSettings;
  landing: LandingSettings;
  /** Settings → Business Website (template, homepage copy, hero, contact). */
  website: WebsiteSettings;
  /**
   * Approved public portfolio projects. Server-owned — only the portfolio API writes it;
   * generic settings saves never overwrite it.
   */
  portfolio: PortfolioSettings;
  /**
   * W-9 identity fields. The taxpayer identification number is not part of this
   * object and is rejected if a client sends one.
   */
  tax: TaxInformationSettings;
  /** Travel fees for distant jobs. Off until a business turns it on. */
  /** @deprecated ZIP-centroid travel fees. Kept so stored settings still parse; Instant Booking's `booking.travel` replaced it. */
  travel: TravelSettings;
  /** Instant Booking, scheduling rules, Google Calendar events and Routes-based travel fees. */
  booking: BookingSettings;
  /** Property Website + Social Media Kit offers, prices and client permissions. */
  marketingKit: MarketingKitSettings;
  /**
   * Explicit “use ShootPortal default” acknowledgements for optional setup items.
   * Persisted in business_settings so the checklist banner can clear across devices.
   */
  setupAcceptedDefaults: SetupAcceptedDefaults;
  /** "Delivered with ShootPortal" footer on client galleries and client emails. */
  deliveredWith: DeliveredWithSettings;
}

export const NOTIFICATION_EVENT_DEFINITIONS: {
  key: NotificationEventKey;
  label: string;
  description: string;
  audience: "admin" | "client" | "both";
}[] = [
  { key: "new_project_request", label: "New project request submitted", description: "Notifies admins of a new request, and confirms receipt to the client.", audience: "both" },
  { key: "preliminary_estimate_created", label: "Preliminary estimate created", description: "Notifies clients when an automatic preliminary estimate is ready.", audience: "client" },
  { key: "official_proposal_sent", label: "Official proposal sent", description: "Notifies clients when an official proposal is sent.", audience: "client" },
  { key: "proposal_approved", label: "Proposal approved", description: "Notifies admins when a client approves a proposal.", audience: "admin" },
  { key: "proposal_changes_requested", label: "Proposal changes requested", description: "Notifies admins when a client requests proposal changes.", audience: "admin" },
  { key: "shoot_time_proposed", label: "Shoot time proposed", description: "Shoot scheduling proposals and counter-proposals.", audience: "both" },
  { key: "shoot_time_confirmed", label: "Shoot time confirmed", description: "When a shoot date is confirmed.", audience: "both" },
  { key: "shoot_time_declined", label: "Shoot time declined", description: "Client decline → admins only. Admin decline/withdraw → client (decline email template).", audience: "both" },
  { key: "shoot_scheduled", label: "Shoot scheduled", description: "Project moves to scheduled status.", audience: "client" },
  { key: "shoot_rescheduled", label: "Shoot rescheduled", description: "When a shoot is moved to a new date.", audience: "both" },
  { key: "shoot_reminder", label: "Shoot reminder", description: "Reminder before a confirmed shoot (timing in Settings → Instant Booking). Goes to the client and the assigned photographer.", audience: "both" },
  { key: "shoot_times_offered", label: "Shoot times offered", description: "When you offer the client a few times to pick from.", audience: "client" },
  { key: "shoot_completed", label: "Shoot completed", description: "When field work is marked complete.", audience: "client" },
  { key: "deliverables_ready", label: "Deliverables ready for review", description: "When media is ready for client review.", audience: "client" },
  { key: "revision_requested", label: "Revision requested", description: "Notifies admins of a new revision request.", audience: "admin" },
  { key: "revision_completed", label: "Revision completed", description: "Notifies clients when a revision is completed.", audience: "client" },
  { key: "payment_link_sent", label: "Payment link sent", description: "When an invoice or payment link is sent.", audience: "client" },
  { key: "payment_received", label: "Payment received", description: "When a payment is successfully received.", audience: "admin" },
  { key: "payment_failed", label: "Payment failed", description: "When a payment attempt fails.", audience: "admin" },
  { key: "project_delivered", label: "Project delivered", description: "When a project is marked complete / delivered.", audience: "client" },
  { key: "project_message", label: "Project message", description: "When a client or admin sends a portal message on a project.", audience: "both" },
  {
    key: "client_added_to_project",
    label: "Added to a project",
    description: "Notifies a client when an admin adds them to an existing project.",
    audience: "client",
  },
  {
    key: "video_review_client_comment",
    label: "Client leaves video feedback",
    description: "Notifies your team when a client adds a comment on a video review. Push is admin-only — clients never receive push.",
    audience: "admin",
  },
  {
    key: "video_review_business_reply",
    label: "Business replies on video review",
    description: "Notifies the client when your team replies on a video review thread. Email and in-app only (no client push).",
    audience: "client",
  },
  {
    key: "video_review_reopened",
    label: "Video feedback reopened",
    description: "Notifies the other party when feedback is reopened — client reopens → your team; you reopen → client.",
    audience: "both",
  },
  {
    key: "video_review_new_version",
    label: "New video review version",
    description: "Notifies the client when you upload a new version to a video review.",
    audience: "client",
  },
  {
    key: "video_review_feedback_resolved",
    label: "Video feedback marked resolved (optional)",
    description:
      "Off by default. Enable to notify clients when you mark a note resolved. We recommend leaving this off — clients see resolved status in the review.",
    audience: "client",
  },
];

function defaultChannelSettings(overrides?: Partial<NotificationChannelSettings>): NotificationChannelSettings {
  return {
    inApp: true,
    email: true,
    push: true,
    ...overrides,
  };
}

function buildDefaultNotifications(): Record<NotificationEventKey, NotificationChannelSettings> {
  const entries = NOTIFICATION_EVENT_DEFINITIONS.map((def) => {
    const overrides =
      def.key === "video_review_feedback_resolved"
        ? { inApp: false, email: false, push: false }
        : undefined;
    return [def.key, defaultChannelSettings(overrides)] as const;
  });
  return Object.fromEntries(entries) as Record<NotificationEventKey, NotificationChannelSettings>;
}

export const DEFAULT_APP_SETTINGS: AppSettings = {
  notifications: buildDefaultNotifications(),
  email: {
    fromName: "ShootPortal",
    replyTo: "",
    footerText: "You received this email because you have a project with this portal.",
    ...PLATFORM_EMAIL_SENDER_DEFAULTS,
  },
  business: { ...PLATFORM_BUSINESS_DEFAULTS },
  proposals: {
    autoPreliminaryEstimate: true,
    requireAdminReviewBeforeOfficial: false,
    showPreliminaryToClients: true,
    defaultEstimateExpirationDays: 30,
    defaultProposalExpirationDays: 14,
    allowClientProposalChanges: true,
    preliminaryDisclaimer: DEFAULT_PRELIMINARY_DISCLAIMER,
  },
  payments: {
    requireDeliveredForDownloads: true,
  },
  videoSharing: {
    allowClientPublicSharing: true,
  },
  mediaSectionDefaults: {
    photos: true,
    videos: true,
    tours: true,
    models: true,
    documents: true,
    estimates: true,
    payments: true,
  },
  workflow: buildDefaultWorkflowSettings(),
  integrations: {
    ghlWebhookUrl: "",
    ghlLeadSource: "ShootPortal",
  },
  landing: mergeLandingSettings(null),
  website: structuredClone(DEFAULT_WEBSITE_SETTINGS),
  portfolio: structuredClone(DEFAULT_PORTFOLIO_SETTINGS),
  tax: { ...DEFAULT_TAX_INFORMATION },
  travel: defaultTravelSettings(),
  booking: mergeBookingSettings(null),
  marketingKit: structuredClone(DEFAULT_MARKETING_KIT_SETTINGS),
  setupAcceptedDefaults: {
    logo: false,
    colors: false,
    stripe: false,
    custom_domain: false,
    travel: false,
  },
  deliveredWith: { enabled: true },
};

/**
 * Instant Booking replaced ZIP-centroid travel fees. A business that had travel fees on and
 * has never saved the new travel model keeps charging the same way (now priced from driving
 * miles): tiers stay tiers, "per mile outside a free radius" becomes per-mile, round trip.
 */
function mergeBookingWithLegacyTravel(storedBooking: unknown, storedTravel: unknown): BookingSettings {
  const booking = mergeBookingSettings(storedBooking);
  const hasNewTravel =
    Boolean(storedBooking) &&
    typeof storedBooking === "object" &&
    Boolean((storedBooking as { travel?: unknown }).travel);
  if (hasNewTravel || storedTravel == null) return booking;
  const legacy = mergeTravelSettings(storedTravel);
  if (!legacy.enabled) return booking;
  if (legacy.pricingModel === "radius_per_mile") {
    booking.travel = {
      ...booking.travel,
      model: "per_mile",
      freeMiles: legacy.freeRadiusMiles,
      perMileCents: legacy.perMileCents,
      roundTrip: true,
      maxFeeCents: legacy.maxFeeCents,
    };
  } else {
    booking.travel = {
      ...booking.travel,
      model: "tiers",
      tiers: legacy.tiers.map((t) => ({ fromMiles: t.fromMiles, toMiles: t.toMiles, feeCents: t.feeCents })),
      maxFeeCents: legacy.maxFeeCents,
    };
  }
  return booking;
}

function deepMerge<T extends Record<string, unknown>>(base: T, patch: Partial<T>): T {
  const result = { ...base };
  for (const key of Object.keys(patch) as (keyof T)[]) {
    const value = patch[key];
    if (value && typeof value === "object" && !Array.isArray(value)) {
      result[key] = deepMerge(
        (base[key] as Record<string, unknown>) ?? {},
        value as Record<string, unknown>
      ) as T[keyof T];
    } else if (value !== undefined) {
      result[key] = value as T[keyof T];
    }
  }
  return result;
}

export function mergeAppSettings(stored: Partial<AppSettings> | null | undefined): AppSettings {
  if (!stored) return structuredClone(DEFAULT_APP_SETTINGS);

  const notifications = { ...DEFAULT_APP_SETTINGS.notifications };
  if (stored.notifications) {
    for (const def of NOTIFICATION_EVENT_DEFINITIONS) {
      notifications[def.key] = {
        ...DEFAULT_APP_SETTINGS.notifications[def.key],
        ...(stored.notifications[def.key] ?? {}),
      };
    }
  }

  const merged: AppSettings = {
    notifications,
    email: { ...DEFAULT_APP_SETTINGS.email, ...(stored.email ?? {}) },
    business: {
      ...DEFAULT_APP_SETTINGS.business,
      ...(stored.business ?? {}),
      portalLogoSizePx: normalizePortalLogoSizePx(
        (stored.business as { portalLogoSizePx?: unknown } | undefined)?.portalLogoSizePx ??
          DEFAULT_APP_SETTINGS.business.portalLogoSizePx
      ),
      surfaceMode: parseSurfaceMode(stored.business?.surfaceMode),
      logoLuminance:
        typeof stored.business?.logoLuminance === "number" &&
        Number.isFinite(stored.business.logoLuminance)
          ? stored.business.logoLuminance
          : null,
      logoSuggestionDismissedFor:
        typeof stored.business?.logoSuggestionDismissedFor === "string"
          ? stored.business.logoSuggestionDismissedFor
          : "",
      documentLogoUrl:
        typeof stored.business?.documentLogoUrl === "string" ? stored.business.documentLogoUrl : "",
      showAddressOnDocuments: stored.business?.showAddressOnDocuments === true,
    },
    proposals: {
      ...DEFAULT_APP_SETTINGS.proposals,
      ...(stored.proposals ?? {}),
      autoPreliminaryEstimate: stored.proposals?.autoPreliminaryEstimate !== false,
    },
    payments: {
      ...DEFAULT_APP_SETTINGS.payments,
      ...(stored.payments ?? {}),
      requireDeliveredForDownloads:
        stored.payments?.requireDeliveredForDownloads ??
        DEFAULT_APP_SETTINGS.payments.requireDeliveredForDownloads,
    },
    videoSharing: {
      allowClientPublicSharing: stored.videoSharing?.allowClientPublicSharing !== false,
    },
    mediaSectionDefaults: {
      ...DEFAULT_APP_SETTINGS.mediaSectionDefaults,
      ...(stored.mediaSectionDefaults ?? {}),
      photos: stored.mediaSectionDefaults?.photos !== false,
      videos: stored.mediaSectionDefaults?.videos !== false,
      tours: stored.mediaSectionDefaults?.tours !== false,
      models: stored.mediaSectionDefaults?.models !== false,
      documents: stored.mediaSectionDefaults?.documents !== false,
      estimates: stored.mediaSectionDefaults?.estimates !== false,
      payments: stored.mediaSectionDefaults?.payments !== false,
    },
    workflow: mergeWorkflowSettings(stored.workflow),
    integrations: {
      ...DEFAULT_APP_SETTINGS.integrations,
      ...(stored.integrations ?? {}),
    },
    landing: mergeLandingSettings(stored.landing as Partial<LandingSettings> | null | undefined),
    website: mergeWebsiteSettings(
      stored.website as Partial<WebsiteSettings> | null | undefined,
      stored.landing as Partial<LandingSettings> | null | undefined
    ),
    portfolio: mergePortfolioSettings(stored.portfolio),
    tax: sanitizeTaxInformation(stored.tax, false),
    // ZIP-centroid travel is retired: its settings are carried into booking.travel (Google
    // Routes) below and never applied again, so "enabled" is always false from here on.
    travel: { ...mergeTravelSettings(stored.travel), enabled: false },
    booking: mergeBookingWithLegacyTravel(stored.booking, stored.travel),
    marketingKit: mergeMarketingKitSettings(stored.marketingKit),
    setupAcceptedDefaults: {
      ...DEFAULT_APP_SETTINGS.setupAcceptedDefaults,
      ...(stored.setupAcceptedDefaults ?? {}),
    },
    deliveredWith: { enabled: stored.deliveredWith?.enabled !== false },
  };
  merged.workflow.businessDefaults.timezone = effectiveBusinessTimeZone({
    mode: merged.workflow.businessDefaults.timezoneMode,
    storedZone: merged.workflow.businessDefaults.timezone,
    address: merged.business,
  });
  return merged;
}

/**
 * No process-wide TTL cache. A 30s module Map caused read-after-write to return
 * the previous brand color: PATCH updated this instance, then router.refresh()
 * hit a different Vercel isolate whose Map was still stale.
 *
 * Isolation: still keyed only by `businessId` (never a singleton). Request
 * dedup uses React `cache()` inside Next (`NEXT_RUNTIME`); scripts always hit DB.
 * `saveAppSettings` reads via `loadAppSettingsFromDb` so a merge never sits on
 * a stale in-request copy.
 */
export function invalidateAppSettingsCache(_businessId?: string) {
  // Intentionally empty — there is no process TTL to drop. Next request reads DB.
}

async function loadAppSettingsFromDb(businessId: string): Promise<AppSettings> {
  try {
    const supabase = await createServiceClient();
    const { data, error } = await supabase
      .from("business_settings")
      .select("settings")
      .eq("business_id", businessId)
      .maybeSingle();

    if (error) {
      console.warn("[app-settings] load failed, using defaults:", error.message);
      return structuredClone(DEFAULT_APP_SETTINGS);
    }

    const stored = (data?.settings as Partial<AppSettings>) ?? null;
    const settings = mergeAppSettings(stored);

    if (!stored?.business?.businessName) {
      const { data: biz } = await supabase
        .from("businesses")
        .select("name")
        .eq("id", businessId)
        .maybeSingle();
      if (biz?.name) {
        settings.business.businessName = biz.name;
        if (!stored?.business?.portalName) settings.business.portalName = biz.name;
        if (!stored?.business?.legalName) settings.business.legalName = biz.name;
      }
    }

    return settings;
  } catch (error) {
    console.warn("[app-settings] unexpected load error, using defaults:", error);
    return structuredClone(DEFAULT_APP_SETTINGS);
  }
}

const getAppSettingsForRequest = cache(loadAppSettingsFromDb);

export async function getAppSettings(businessId: string): Promise<AppSettings> {
  if (process.env.NEXT_RUNTIME) {
    return getAppSettingsForRequest(businessId);
  }
  return loadAppSettingsFromDb(businessId);
}

export async function saveAppSettings(
  patch: Partial<AppSettings>,
  updatedBy: string,
  businessId: string,
  options?: { allowVerificationWrite?: boolean; allowPortfolioWrite?: boolean }
): Promise<AppSettings> {
  // The portfolio is server-owned (portfolio API only): a settings form holding a stale copy must
  // never publish or unpublish projects.
  if (!options?.allowPortfolioWrite && patch.portfolio !== undefined) {
    const { portfolio: _ignored, ...rest } = patch;
    void _ignored;
    patch = rest;
  }
  if (patch.landing && Object.prototype.hasOwnProperty.call(patch.landing, "howItWorks")) {
    assertHowItWorksCount(patch.landing.howItWorks);
  }

  if (patch.tax) {
    patch = { ...patch, tax: sanitizeTaxInformation(patch.tax, true) };
  }

  // ZIP-based travel settings are retired: travel is priced only by booking.travel (Google
  // Routes driving distance). Old clients that still send `travel` are ignored, never stored.
  if (patch.travel) {
    const { travel: _retired, ...rest } = patch;
    patch = rest;
  }

  if (patch.booking) {
    const bookingError = bookingSettingsError(patch.booking);
    if (bookingError) throw new TravelSettingsError(bookingError);
  }

  const current = await loadAppSettingsFromDb(businessId);
  const merged = mergeAppSettings(
    deepMerge(current as unknown as Record<string, unknown>, patch as unknown as Record<string, unknown>) as unknown as AppSettings
  );

  if (!options?.allowPortfolioWrite) {
    merged.portfolio = current.portfolio;
  }

  if (!options?.allowVerificationWrite) {
    merged.email.domainVerificationStatus = current.email.domainVerificationStatus;
    merged.email.resendDomainId = current.email.resendDomainId;
  }

  const colorDelta = changedBrandColors(current.business, merged.business);
  assertSafeBrandColors(colorDelta);
  assertSafeBrandAssetUrls(merged.business);

  if (
    brandingFieldsChanged(
      current.business as unknown as Record<string, unknown>,
      merged.business as unknown as Record<string, unknown>
    ) ||
    landingSettingsChanged(current.landing, merged.landing)
  ) {
    await requireEntitlement(businessId, "custom_branding");
  }

  const supabase = await createServiceClient();
  if (emailSenderPolicyFieldsChanged(current.email, merged.email)) {
    const { data: rows } = await supabase
      .from("business_settings")
      .select("business_id, settings")
      .neq("business_id", businessId);

    const otherBusinessDomains = (rows ?? [])
      .map((row) => {
        const domain = (row.settings as { email?: { customDomain?: string } } | null)?.email
          ?.customDomain;
        return domain
          ? { businessId: row.business_id as string, customDomain: domain }
          : null;
      })
      .filter((row): row is { businessId: string; customDomain: string } => Boolean(row));

    assertEmailSenderPolicy({
      email: merged.email,
      businessId,
      platformDomain: getPlatformEmailDomain(),
      otherBusinessDomains,
    });
  }
  const { error } = await supabase
    .from("business_settings")
    .upsert({
      business_id: businessId,
      settings: merged,
      updated_at: new Date().toISOString(),
      updated_by: updatedBy,
    });

  if (error) throw new Error(error.message);

  // Public website content may have changed: let the discovery worker re-check fingerprints
  // (it only notifies search engines about pages whose public content actually changed).
  if (patch.website || patch.portfolio || patch.business) await markWebsiteDiscoveryDirty(businessId);

  return merged;
}

export function getBrandFromSettings(settings: AppSettings) {
  return getPortalBrandFromSettings(settings);
}

export function addProposalExpiration(
  baseDate: Date,
  days: number | null | undefined
): string | null {
  if (!days || days <= 0) return null;
  const expires = new Date(baseDate);
  expires.setDate(expires.getDate() + days);
  return expires.toISOString();
}

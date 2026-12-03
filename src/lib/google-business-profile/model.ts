/**
 * Pure Business Profile logic (no I/O; unit-tested in scripts/verify-google-business-profile.ts):
 *   Google Location → display view, ShootPortal ↔ Google comparison rows, owner-approved changes →
 *   a PATCH body + updateMask touching ONLY the approved fields, automatic checklist evaluation and
 *   deterministic recommendations. Never invents values; unknown stays unknown.
 */
import type { GLocation, GMediaItem, GPeriod, GPlaceActionLink, GReview, GVoiceOfMerchant, GLocalPost } from "@/lib/google-business-profile/api";
import { GBP_DOCUMENTED_LIMITS } from "@/lib/google-business-profile/limits";
import type {
  AutoChecklistItem,
  ChecklistStatus,
  Day,
  GbpProfileView,
  GbpRecommendation,
  GoogleMediaView,
  Hours,
  PostView,
  ReviewView,
  SyncField,
  SyncRow,
  VerificationView,
} from "@/lib/google-business-profile/types";
import { DAYS } from "@/lib/google-business-profile/types";

// ── Small helpers ───────────────────────────────────────────────────────────

export function digest(value: unknown): string {
  const s = JSON.stringify(value ?? null);
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

export function normName(s: string | null | undefined): string {
  return (s ?? "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, " ").trim();
}

/** Digits only, US country code dropped, for comparing "(941) 555-0100" with "+1 941-555-0100". */
export function normPhone(s: string | null | undefined): string {
  const d = (s ?? "").replace(/\D/g, "");
  return d.length === 11 && d.startsWith("1") ? d.slice(1) : d;
}

export function normUrl(s: string | null | undefined): string {
  const raw = (s ?? "").trim();
  if (!raw) return "";
  try {
    const u = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    return `${u.hostname.replace(/^www\./, "").toLowerCase()}${u.pathname.replace(/\/+$/, "")}`;
  } catch {
    return raw.toLowerCase();
  }
}

function pad(n: number | undefined): string {
  return String(n ?? 0).padStart(2, "0");
}

export function hhmm(t: { hours?: number; minutes?: number } | undefined): string {
  return `${pad(t?.hours)}:${pad(t?.minutes)}`;
}

export function parseHhmm(s: string): { hours: number; minutes: number } | null {
  const m = /^(\d{1,2}):(\d{2})$/.exec(s.trim());
  if (!m) return null;
  const hours = Number(m[1]);
  const minutes = Number(m[2]);
  if (hours > 24 || minutes > 59 || (hours === 24 && minutes !== 0)) return null;
  return { hours, minutes };
}

function isDay(d: string | undefined): d is Day {
  return Boolean(d && (DAYS as string[]).includes(d));
}

export function hoursFromPeriods(periods: GPeriod[] | undefined): Hours {
  return (periods ?? [])
    .filter((p) => isDay(p.openDay))
    .map((p) => ({ day: p.openDay as Day, open: hhmm(p.openTime), close: hhmm(p.closeTime) }))
    .sort((a, b) => DAYS.indexOf(a.day) - DAYS.indexOf(b.day) || a.open.localeCompare(b.open));
}

/** Validated owner-entered hours → Google periods (close after open, same day; "24:00" allowed). */
export function periodsFromHours(hours: Hours): { ok: true; periods: GPeriod[] } | { ok: false; error: string } {
  const periods: GPeriod[] = [];
  for (const h of hours.slice(0, 28)) {
    if (!isDay(h.day)) return { ok: false, error: "Unknown day." };
    const open = parseHhmm(h.open);
    const close = parseHhmm(h.close);
    if (!open || !close) return { ok: false, error: `Check the times for ${dayLabel(h.day)}.` };
    if (close.hours * 60 + close.minutes <= open.hours * 60 + open.minutes) return { ok: false, error: `${dayLabel(h.day)} closes before it opens.` };
    periods.push({ openDay: h.day, openTime: open, closeDay: h.day, closeTime: close });
  }
  return { ok: true, periods };
}

export function dayLabel(d: Day): string {
  return d.charAt(0) + d.slice(1).toLowerCase();
}

export function hoursSummary(hours: Hours): string {
  if (!hours.length) return "";
  return DAYS.map((d) => {
    const ps = hours.filter((h) => h.day === d);
    return `${dayLabel(d).slice(0, 3)} ${ps.length ? ps.map((p) => `${p.open}–${p.close}`).join(", ") : "closed"}`;
  }).join(" · ");
}

function money(p: { currencyCode?: string; units?: string; nanos?: number } | undefined): string | null {
  if (!p || (!p.units && !p.nanos)) return null;
  const n = Number(p.units ?? 0) + (p.nanos ?? 0) / 1e9;
  if (!Number.isFinite(n)) return null;
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: p.currencyCode || "USD", maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);
  } catch {
    return `${n}`;
  }
}

// ── Location → view ─────────────────────────────────────────────────────────

export function verificationView(vom: GVoiceOfMerchant | null, meta: GLocation["metadata"] | undefined): VerificationView {
  if (vom) {
    if (vom.complyWithGuidelines) {
      return { state: "suspended", label: "Needs attention on Google", detail: "Google has limited this profile. Open Business Profile on Google to see what’s needed." };
    }
    if (vom.resolveOwnershipConflict) {
      return { state: "ownership_conflict", label: "Ownership conflict", detail: "Someone else manages this profile on Google. Request access on Google to resolve it." };
    }
    if (vom.verify) {
      return vom.verify.hasPendingVerification
        ? { state: "pending", label: "Verification in progress", detail: "Finish the verification step Google started (for example a code or video) on Google." }
        : { state: "action_required", label: "Verification required", detail: "Google needs to verify this business before changes and reviews appear publicly." };
    }
    if (vom.waitForVoiceOfMerchant) {
      return { state: "waiting", label: "Google is reviewing", detail: "Google is reviewing this profile. This can take a few days — nothing to do right now." };
    }
    if (vom.hasVoiceOfMerchant) return { state: "verified", label: "Verified", detail: "Google confirms you can manage this profile and your edits can appear publicly." };
  }
  if (meta?.hasVoiceOfMerchant === true) return { state: "verified", label: "Verified", detail: "Google confirms you can manage this profile." };
  return { state: "unknown", label: "Unknown", detail: "Google didn’t report verification details for this profile." };
}

function addressLine(loc: GLocation): string | null {
  const a = loc.storefrontAddress;
  if (!a || !a.addressLines?.length) return null;
  return [...(a.addressLines ?? []), [a.locality, a.administrativeArea].filter(Boolean).join(", "), a.postalCode].filter(Boolean).join(", ");
}

export function businessTypeOf(loc: GLocation): GbpProfileView["businessType"] {
  const t = loc.serviceArea?.businessType;
  if (t === "CUSTOMER_LOCATION_ONLY") return "service_area";
  if (t === "CUSTOMER_AND_BUSINESS_LOCATION") return "hybrid";
  return "storefront";
}

export function categoriesOf(loc: GLocation) {
  const primary = loc.categories?.primaryCategory?.name ? { id: loc.categories.primaryCategory.name, name: loc.categories.primaryCategory.displayName || loc.categories.primaryCategory.name } : null;
  const additional = (loc.categories?.additionalCategories ?? []).filter((c) => c.name).map((c) => ({ id: c.name!, name: c.displayName || c.name! }));
  return { primary, additional };
}

export function serviceAreasOf(loc: GLocation): { placeId: string; name: string }[] {
  return (loc.serviceArea?.places?.placeInfos ?? []).filter((p) => p.placeId).map((p) => ({ placeId: p.placeId!, name: p.placeName || p.placeId! }));
}

export function fieldDigests(loc: GLocation): Record<SyncField, string> {
  const c = categoriesOf(loc);
  return {
    title: digest(loc.title ?? ""),
    phone: digest(loc.phoneNumbers ?? null),
    website: digest(loc.websiteUri ?? ""),
    description: digest(loc.profile?.description ?? ""),
    categories: digest([c.primary?.id ?? null, c.additional.map((x) => x.id)]),
    serviceAreas: digest(serviceAreasOf(loc).map((p) => p.placeId)),
    hours: digest(loc.regularHours?.periods ?? []),
    services: digest(loc.serviceItems ?? []),
  };
}

/** Field names in Google masks → our sync fields. */
export function maskToFields(mask: string | undefined): SyncField[] {
  const out = new Set<SyncField>();
  for (const raw of (mask ?? "").split(",")) {
    const f = raw.trim();
    if (!f) continue;
    if (f === "title") out.add("title");
    else if (f.startsWith("phoneNumbers")) out.add("phone");
    else if (f === "websiteUri") out.add("website");
    else if (f.startsWith("profile")) out.add("description");
    else if (f.startsWith("categories")) out.add("categories");
    else if (f.startsWith("serviceArea")) out.add("serviceAreas");
    else if (f.startsWith("regularHours")) out.add("hours");
    else if (f.startsWith("serviceItems")) out.add("services");
  }
  return [...out];
}

export function profileView(
  loc: GLocation,
  extras: { googleUpdated?: { diffMask?: string; pendingMask?: string } | null; vom?: GVoiceOfMerchant | null; links?: GPlaceActionLink[] | null; fetchedAt: string }
): GbpProfileView {
  const c = categoriesOf(loc);
  const type = businessTypeOf(loc);
  return {
    fetchedAt: extras.fetchedAt,
    title: loc.title ?? "",
    description: loc.profile?.description ?? "",
    phone: loc.phoneNumbers?.primaryPhone ?? "",
    additionalPhones: loc.phoneNumbers?.additionalPhones ?? [],
    website: loc.websiteUri ?? "",
    primaryCategory: c.primary,
    additionalCategories: c.additional,
    businessType: type,
    regionCode: loc.serviceArea?.regionCode || loc.storefrontAddress?.regionCode || "US",
    serviceAreas: serviceAreasOf(loc),
    address: type === "service_area" ? null : addressLine(loc),
    hours: hoursFromPeriods(loc.regularHours?.periods),
    specialHoursCount: loc.specialHours?.specialHourPeriods?.length ?? 0,
    services: (loc.serviceItems ?? []).map((s) => ({
      label: s.freeFormServiceItem?.label?.displayName || s.structuredServiceItem?.serviceTypeId?.replace(/^job_type_id:/, "").replace(/_/g, " ") || "Service",
      description: s.freeFormServiceItem?.label?.description || s.structuredServiceItem?.description || "",
      price: money(s.price),
      structured: Boolean(s.structuredServiceItem),
    })),
    canModifyServiceList: loc.metadata?.canModifyServiceList !== false,
    openStatus: loc.openInfo?.status ?? null,
    mapsUri: safeGoogleUrl(loc.metadata?.mapsUri),
    newReviewUri: safeGoogleUrl(loc.metadata?.newReviewUri),
    hasPendingEdits: Boolean(loc.metadata?.hasPendingEdits),
    pendingFields: maskToFields(extras.googleUpdated?.pendingMask),
    googleUpdatedFields: maskToFields(extras.googleUpdated?.diffMask),
    verification: verificationView(extras.vom ?? null, loc.metadata),
    bookingLinks: (extras.links ?? [])
      .filter((l) => l.name && l.uri)
      .map((l) => ({ key: l.name!.split("/").pop()!, uri: l.uri!, type: l.placeActionType ?? "", editable: l.isEditable !== false, preferred: Boolean(l.isPreferred), provider: l.providerType ?? null })),
    digests: fieldDigests(loc),
  };
}

/** Only https links on Google-owned hosts are passed to the browser. */
export function safeGoogleUrl(raw: string | undefined | null): string | null {
  if (!raw) return null;
  try {
    const u = new URL(raw);
    if (u.protocol !== "https:") return null;
    const h = u.hostname.toLowerCase();
    if (h === "google.com" || h.endsWith(".google.com") || h === "g.page" || h === "goo.gl" || h === "maps.app.goo.gl" || h.endsWith(".googleusercontent.com") || h === "share.google") return u.toString();
    return null;
  } catch {
    return null;
  }
}

// ── ShootPortal side of the comparison ──────────────────────────────────────

export type ShootPortalSide = {
  name: string;
  phone: string;
  /** Published website origin, or null when not published. */
  website: string | null;
  /** The description ShootPortal would publish (owner-edited draft or the generated one). */
  description: string;
  descriptionIsDraft: boolean;
  primaryCategory: string;
  secondaryCategories: string[];
  /** City names of the areas the owner chose for Google (or the suggestion). */
  areaNames: string[];
  services: { name: string; description: string; priceLabel: string | null }[];
};

function list(xs: string[]): string {
  return xs.filter(Boolean).join(", ");
}

/** "Sarasota, FL" vs Google's "Sarasota, FL, USA". */
export function normArea(s: string): string {
  return normName(s.replace(/,\s*(USA|United States)$/i, ""));
}

export function buildSyncRows(sp: ShootPortalSide, g: GbpProfileView): SyncRow[] {
  const rows: SyncRow[] = [];
  const pending = new Set(g.pendingFields);
  const updated = new Set(g.googleUpdatedFields);
  const base = (field: SyncField) => ({ field, pending: pending.has(field), googleUpdated: updated.has(field), googleDigest: g.digests[field] });

  // Business name
  {
    const match = normName(sp.name) === normName(g.title);
    rows.push({
      ...base("title"),
      label: "Business name",
      shootportal: sp.name || null,
      google: g.title || null,
      match,
      recommendation: match
        ? { direction: "none", text: "Names match." }
        : { direction: "review", text: "Use the name customers know you by on both — Google doesn’t allow extra keywords or city names in it." },
      directions: [...(sp.name ? ["to_google" as const] : []), ...(g.title ? ["to_shootportal" as const] : [])],
      editor: null,
    });
  }
  // Phone
  {
    const match = normPhone(sp.phone) === normPhone(g.phone);
    rows.push({
      ...base("phone"),
      label: "Phone",
      shootportal: sp.phone || null,
      google: g.phone || null,
      match,
      recommendation: match
        ? { direction: "none", text: "Phone numbers match." }
        : !g.phone && sp.phone
          ? { direction: "to_google", text: "Add your ShootPortal phone number to Google so customers can call you." }
          : !sp.phone && g.phone
            ? { direction: "to_shootportal", text: "Save Google’s phone number in your ShootPortal business settings." }
            : { direction: "review", text: "The numbers differ — choose the one customers should call." },
      directions: [...(sp.phone ? ["to_google" as const] : []), ...(g.phone ? ["to_shootportal" as const] : [])],
      editor: null,
    });
  }
  // Website (ShootPortal → Google only)
  {
    const match = Boolean(sp.website) && normUrl(sp.website) === normUrl(g.website);
    rows.push({
      ...base("website"),
      label: "Website",
      shootportal: sp.website,
      google: g.website || null,
      match: sp.website ? match : !g.website ? true : false,
      recommendation: !sp.website
        ? { direction: "none", text: "Publish your Business Website to link it from Google." }
        : match
          ? { direction: "none", text: "Google links to your published ShootPortal website." }
          : { direction: "to_google", text: g.website ? "Update Google to use your currently published ShootPortal website." : "Add your published website to Google." },
      directions: sp.website ? ["to_google"] : [],
      editor: null,
    });
  }
  // Description
  {
    const match = normName(sp.description) === normName(g.description);
    rows.push({
      ...base("description"),
      label: "Description",
      shootportal: sp.description || null,
      google: g.description || null,
      match,
      recommendation: match
        ? { direction: "none", text: "Descriptions match." }
        : !g.description
          ? { direction: "to_google", text: "Google has no description yet — publish ShootPortal’s suggested description (you can edit it first)." }
          : { direction: "review", text: "Keep Google’s description, or publish ShootPortal’s version." },
      directions: [...(sp.description ? ["to_google" as const] : []), ...(g.description ? ["to_shootportal" as const] : [])],
      editor: null,
    });
  }
  // Categories (editor: Google needs category ids)
  {
    const gNames = [g.primaryCategory?.name ?? "", ...g.additionalCategories.map((c) => c.name)].filter(Boolean);
    const spNames = [sp.primaryCategory, ...sp.secondaryCategories].filter(Boolean);
    const match = Boolean(g.primaryCategory) && (!sp.primaryCategory || normName(sp.primaryCategory) === normName(g.primaryCategory?.name));
    rows.push({
      ...base("categories"),
      label: "Categories",
      shootportal: spNames.length ? `Suggested: ${list(spNames)}` : null,
      google: gNames.length ? list(gNames) : null,
      match,
      recommendation: !g.primaryCategory
        ? { direction: "to_google", text: "Choose a primary category on Google — it’s one of the most important profile details." }
        : match
          ? { direction: "none", text: "Your primary category matches ShootPortal’s suggestion." }
          : { direction: "review", text: "ShootPortal suggests a different primary category based on your services. Keep the one that best describes your main service." },
      directions: ["to_google", ...(gNames.length ? ["to_shootportal" as const] : [])],
      editor: "categories",
    });
  }
  // Service areas (editor)
  if (g.businessType !== "storefront") {
    const gSet = new Set(g.serviceAreas.map((a) => normArea(a.name)));
    const spSet = new Set(sp.areaNames.map(normArea));
    const missing = [...spSet].filter((x) => !gSet.has(x));
    rows.push({
      ...base("serviceAreas"),
      label: "Service areas",
      shootportal: sp.areaNames.length ? `${sp.areaNames.length} chosen: ${list(sp.areaNames.slice(0, 6))}${sp.areaNames.length > 6 ? "…" : ""}` : null,
      google: g.serviceAreas.length ? `${g.serviceAreas.length}: ${list(g.serviceAreas.slice(0, 6).map((a) => a.name))}${g.serviceAreas.length > 6 ? "…" : ""}` : null,
      match: !g.serviceAreas.length ? !sp.areaNames.length : missing.length === 0,
      recommendation: !g.serviceAreas.length
        ? { direction: "to_google", text: "Add the areas you serve on Google (up to 20)." }
        : missing.length
          ? { direction: "review", text: `${missing.length} of your priority ShootPortal areas aren’t on Google. Review them — Google allows up to 20.` }
          : { direction: "none", text: "Your priority areas are on Google." },
      directions: ["to_google", ...(g.serviceAreas.length ? ["to_shootportal" as const] : [])],
      editor: "serviceAreas",
    });
  }
  // Hours (Google only — ShootPortal has no public business hours)
  rows.push({
    ...base("hours"),
    label: "Business hours",
    shootportal: null,
    google: g.hours.length ? hoursSummary(g.hours) : null,
    match: true,
    recommendation: g.hours.length ? { direction: "none", text: "Hours are set on Google." } : { direction: "to_google", text: "Add the hours you answer calls or take bookings." },
    directions: ["to_google"],
    editor: "hours",
  });
  // Services
  {
    const gSet = new Set(g.services.map((s) => normName(s.label)));
    const missing = sp.services.filter((s) => !gSet.has(normName(s.name)));
    rows.push({
      ...base("services"),
      label: "Services",
      shootportal: sp.services.length ? list(sp.services.slice(0, 6).map((s) => s.name)) + (sp.services.length > 6 ? "…" : "") : null,
      google: g.services.length ? list(g.services.slice(0, 6).map((s) => s.label)) + (g.services.length > 6 ? "…" : "") : null,
      match: missing.length === 0,
      recommendation: !g.canModifyServiceList
        ? { direction: "none", text: "Google doesn’t allow editing services for this profile’s category." }
        : missing.length
          ? { direction: "to_google", text: `${missing.length} ShootPortal service${missing.length === 1 ? " isn’t" : "s aren’t"} listed on Google.` }
          : { direction: "none", text: "Your ShootPortal services are listed on Google." },
      directions: g.canModifyServiceList ? ["to_google"] : [],
      editor: "services",
    });
  }
  return rows;
}

// ── Approved changes → PATCH ────────────────────────────────────────────────

export type ApprovedChange =
  | { field: "title"; value: string }
  | { field: "phone"; value: string }
  | { field: "website"; value: string }
  | { field: "description"; value: string }
  | { field: "categories"; primary: { id: string; name: string }; additional: { id: string; name: string }[] }
  | { field: "serviceAreas"; places: { placeId: string; name: string }[] }
  | { field: "hours"; hours: Hours }
  | { field: "services"; add: { name: string; description: string }[] };

export function validateChange(c: ApprovedChange): string | null {
  switch (c.field) {
    case "title":
      if (!c.value.trim() || c.value.length > 100) return "Enter a business name (up to 100 characters).";
      return null;
    case "phone":
      if (normPhone(c.value).length < 10 || normPhone(c.value).length > 15) return "Enter a full phone number.";
      return null;
    case "website":
      try {
        const u = new URL(c.value);
        if (u.protocol !== "https:" && u.protocol !== "http:") return "Use a web address that starts with https://.";
      } catch {
        return "Enter a valid web address.";
      }
      return null;
    case "description":
      if (c.value.length > GBP_DOCUMENTED_LIMITS.descriptionMaxChars) return `Google allows up to ${GBP_DOCUMENTED_LIMITS.descriptionMaxChars} characters.`;
      if (/https?:\/\/|www\./i.test(c.value)) return "Google doesn’t allow links in the description.";
      return null;
    case "categories":
      if (!/^categories\/gcid:[a-z0-9_]{1,100}$/.test(c.primary.id)) return "Choose a primary category from Google’s list.";
      if (c.additional.length > 9) return "Google allows up to 9 additional categories.";
      if (c.additional.some((a) => !/^categories\/gcid:[a-z0-9_]{1,100}$/.test(a.id) || a.id === c.primary.id)) return "Choose additional categories from Google’s list.";
      return null;
    case "serviceAreas":
      if (c.places.length > GBP_DOCUMENTED_LIMITS.serviceAreaPlacesMax) return `Google allows up to ${GBP_DOCUMENTED_LIMITS.serviceAreaPlacesMax} service areas.`;
      if (c.places.some((p) => !/^[A-Za-z0-9_-]{10,300}$/.test(p.placeId) || !p.name.trim())) return "One of the areas is missing Google’s place reference.";
      return null;
    case "hours": {
      const r = periodsFromHours(c.hours);
      return r.ok ? null : r.error;
    }
    case "services":
      if (!c.add.length) return "Choose at least one service.";
      if (c.add.some((s) => !s.name.trim() || s.name.length > 140 || s.description.length > 300)) return "Service names must be under 140 characters and descriptions under 300.";
      return null;
  }
}

/**
 * Build the Location body + updateMask for approved changes, starting from Google's CURRENT
 * location (fresh fetch) so multi-part fields (phones, categories, service area) keep the parts
 * the owner didn't change.
 */
export function buildPatch(current: GLocation, changes: ApprovedChange[]): { body: GLocation; mask: string[] } {
  const body: GLocation = {};
  const mask: string[] = [];
  for (const c of changes) {
    switch (c.field) {
      case "title":
        body.title = c.value.trim();
        mask.push("title");
        break;
      case "phone":
        body.phoneNumbers = { primaryPhone: c.value.trim(), additionalPhones: current.phoneNumbers?.additionalPhones ?? [] };
        mask.push("phoneNumbers");
        break;
      case "website":
        body.websiteUri = c.value.trim();
        mask.push("websiteUri");
        break;
      case "description":
        body.profile = { description: c.value.trim() };
        mask.push("profile.description");
        break;
      case "categories":
        body.categories = { primaryCategory: { name: c.primary.id }, additionalCategories: c.additional.map((a) => ({ name: a.id })) };
        mask.push("categories");
        break;
      case "serviceAreas":
        body.serviceArea = {
          businessType: current.serviceArea?.businessType,
          regionCode: current.serviceArea?.regionCode || current.storefrontAddress?.regionCode || "US",
          places: { placeInfos: c.places.map((p) => ({ placeId: p.placeId, placeName: p.name })) },
        };
        mask.push("serviceArea");
        break;
      case "hours": {
        const r = periodsFromHours(c.hours);
        if (r.ok) {
          body.regularHours = { periods: r.periods };
          mask.push("regularHours");
        }
        break;
      }
      case "services": {
        const primaryCat = current.categories?.primaryCategory?.name;
        const existing = current.serviceItems ?? [];
        const have = new Set(existing.map((s) => normName(s.freeFormServiceItem?.label?.displayName)));
        const added = c.add
          .filter((s) => !have.has(normName(s.name)))
          .map((s) => ({
            freeFormServiceItem: {
              category: primaryCat,
              label: { displayName: s.name.trim().slice(0, 140), description: s.description.trim().slice(0, 300) || undefined, languageCode: "en" },
            },
          }));
        body.serviceItems = [...existing, ...added];
        mask.push("serviceItems");
        break;
      }
    }
  }
  return { body, mask: [...new Set(mask)] };
}

/** Human-readable consent line for an approval dialog / audit log. */
export function describeChange(c: ApprovedChange): string {
  switch (c.field) {
    case "title":
      return `Business name → “${c.value}”`;
    case "phone":
      return `Phone → ${c.value}`;
    case "website":
      return `Website → ${c.value}`;
    case "description":
      return `Description → ${c.value.length} characters`;
    case "categories":
      return `Categories → ${[c.primary.name, ...c.additional.map((a) => a.name)].join(", ")}`;
    case "serviceAreas":
      return `Service areas → ${c.places.length} area${c.places.length === 1 ? "" : "s"}`;
    case "hours":
      return `Business hours → ${c.hours.length ? hoursSummary(c.hours) : "none"}`;
    case "services":
      return `Add services → ${c.add.map((s) => s.name).join(", ")}`;
  }
}

// ── Reviews / media / posts mapping ─────────────────────────────────────────

const STARS: Record<string, number> = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 };

export function reviewView(r: GReview): ReviewView | null {
  const id = r.reviewId || r.name?.split("/").pop();
  if (!id || !/^[A-Za-z0-9_-]{1,200}$/.test(id)) return null;
  return {
    id,
    reviewer: r.reviewer?.isAnonymous ? "A Google user" : r.reviewer?.displayName || "A Google user",
    reviewerPhoto: r.reviewer?.isAnonymous ? null : safeGoogleUrl(r.reviewer?.profilePhotoUrl),
    anonymous: Boolean(r.reviewer?.isAnonymous),
    stars: STARS[r.starRating ?? ""] ?? 0,
    comment: r.comment ?? "",
    createTime: r.createTime ?? null,
    updateTime: r.updateTime ?? null,
    reply: r.reviewReply?.comment ? { comment: r.reviewReply.comment, updateTime: r.reviewReply.updateTime ?? null } : null,
  };
}

/** Google stores some review text as "(Translated by Google) … (Original) …" — keep it verbatim. */
export function replyByteLength(s: string): number {
  return new TextEncoder().encode(s).length;
}

export function mediaView(m: GMediaItem, customer: boolean): GoogleMediaView | null {
  const key = m.name?.split("/").pop();
  if (!key || !/^[A-Za-z0-9_-]{1,200}$/.test(key)) return null;
  return {
    key,
    category: m.locationAssociation?.category ?? (customer ? "CUSTOMER" : "ADDITIONAL"),
    thumbnailUrl: safeGoogleUrl(m.thumbnailUrl) ?? safeGoogleUrl(m.googleUrl),
    googleUrl: safeGoogleUrl(m.googleUrl),
    createTime: m.createTime ?? null,
    width: m.dimensions?.widthPixels ?? null,
    height: m.dimensions?.heightPixels ?? null,
    views: m.insights?.viewCount ? Number(m.insights.viewCount) : null,
    customer,
    attribution: m.attribution?.profileName ?? null,
  };
}

export function postView(p: GLocalPost): PostView | null {
  const key = p.name?.split("/").pop();
  if (!key || !/^[A-Za-z0-9_-]{1,200}$/.test(key)) return null;
  return {
    key,
    summary: p.summary ?? "",
    topicType: p.topicType ?? "STANDARD",
    state: p.state ?? "LOCAL_POST_STATE_UNSPECIFIED",
    createTime: p.createTime ?? null,
    updateTime: p.updateTime ?? null,
    searchUrl: safeGoogleUrl(p.searchUrl),
    cta: p.callToAction?.actionType ? { type: p.callToAction.actionType, url: p.callToAction.url ?? null } : null,
    imageUrl: safeGoogleUrl(p.media?.[0]?.googleUrl),
  };
}

// ── Automatic checklist ─────────────────────────────────────────────────────

export type ChecklistInput = {
  profile: GbpProfileView | null;
  sp: ShootPortalSide;
  media: { business: GoogleMediaView[] } | null;
  manual: Partial<Record<string, boolean>>;
};

const LABELS: Record<string, string> = {
  name: "Business name matches your real business name",
  primaryCategory: "Primary category selected",
  secondaryCategories: "Relevant secondary categories added",
  description: "Business description added",
  website: "Website address added",
  phone: "Phone number added",
  serviceAreas: "Service areas set",
  hours: "Business hours set",
  logo: "Logo uploaded",
  photos: "Example photos uploaded",
  services: "Services added",
  verified: "Google verification completed",
};

function manualFallback(key: string, manual: Partial<Record<string, boolean>>, detail: string): Omit<AutoChecklistItem, "action"> {
  return { key, label: LABELS[key]!, status: manual[key] ? "complete" : "unknown", detail: manual[key] ? "Confirmed by you" : detail, automatic: false };
}

export function evaluateChecklist(input: ChecklistInput): AutoChecklistItem[] {
  const { profile: g, sp, media, manual } = input;
  const out: AutoChecklistItem[] = [];
  const push = (item: Omit<AutoChecklistItem, "action">, action: AutoChecklistItem["action"] = null) => out.push({ ...item, action: item.status === "complete" || item.status === "not_applicable" ? null : action });
  const auto = (key: string, status: ChecklistStatus, detail: string) => ({ key, label: LABELS[key]!, status, detail, automatic: true });

  if (!g) {
    for (const key of Object.keys(LABELS)) push(manualFallback(key, manual, "Connect Google to check this automatically."));
    return out;
  }

  push(g.title ? (sp.name && normName(sp.name) !== normName(g.title) ? auto("name", "differs", `Google: “${g.title}” · ShootPortal: “${sp.name}”`) : auto("name", "complete", `“${g.title}”`)) : auto("name", "missing", "No name on Google."), { label: "Review name", target: "info" });
  push(g.primaryCategory ? auto("primaryCategory", "complete", g.primaryCategory.name) : auto("primaryCategory", "missing", "No primary category on Google."), { label: "Review suggested categories", target: "info:categories" });
  push(
    g.additionalCategories.length
      ? auto("secondaryCategories", "complete", `${g.additionalCategories.length} added`)
      : sp.secondaryCategories.length
        ? auto("secondaryCategories", "improve", `ShootPortal suggests: ${sp.secondaryCategories.join(", ")}`)
        : auto("secondaryCategories", "not_applicable", "No additional categories needed for your services."),
    { label: "Review suggested categories", target: "info:categories" }
  );
  {
    const len = g.description.trim().length;
    push(
      !len ? auto("description", "missing", "Google has no description.") : len < 250 ? auto("description", "improve", `${len} characters — up to 750 helps customers understand what you do.`) : auto("description", "complete", `${len} characters`),
      { label: "Publish suggested description", target: "info:description" }
    );
  }
  push(
    !g.website
      ? auto("website", "missing", "No website on Google.")
      : sp.website && normUrl(sp.website) !== normUrl(g.website)
        ? auto("website", "differs", `Google links to ${g.website}`)
        : auto("website", "complete", g.website),
    { label: "Update website address", target: "info:website" }
  );
  push(
    !g.phone ? auto("phone", "missing", "No phone on Google.") : sp.phone && normPhone(sp.phone) !== normPhone(g.phone) ? auto("phone", "differs", `Google: ${g.phone} · ShootPortal: ${sp.phone}`) : auto("phone", "complete", g.phone),
    { label: "Review phone", target: "info:phone" }
  );
  push(
    g.businessType === "storefront"
      ? auto("serviceAreas", "not_applicable", "Your profile is set up for customers visiting your location.")
      : g.serviceAreas.length
        ? auto("serviceAreas", "complete", `${g.serviceAreas.length} area${g.serviceAreas.length === 1 ? "" : "s"}`)
        : auto("serviceAreas", "missing", "No service areas on Google."),
    { label: "Configure service areas", target: "info:serviceAreas" }
  );
  push(
    g.hours.length ? auto("hours", "complete", `${new Set(g.hours.map((h) => h.day)).size} days set`) : auto("hours", g.businessType === "service_area" ? "improve" : "missing", "No business hours on Google."),
    { label: "Add business hours", target: "info:hours" }
  );
  if (media) {
    const logo = media.business.some((m) => m.category === "PROFILE" || m.category === "LOGO");
    push(logo ? auto("logo", "complete", "Logo on Google") : auto("logo", "missing", "No logo on Google."), { label: "Add logo", target: "photos:logo" });
    const n = media.business.filter((m) => m.category !== "PROFILE" && m.category !== "LOGO").length;
    push(n >= 5 ? auto("photos", "complete", `${n} photos`) : n ? auto("photos", "improve", `${n} photo${n === 1 ? "" : "s"} — add a few more of your best work.`) : auto("photos", "missing", "No business photos on Google."), { label: "Add portfolio photos", target: "photos:add" });
  } else {
    push(manualFallback("logo", manual, "Open Photos & Posts to check."), { label: "Check photos", target: "photos" });
    push(manualFallback("photos", manual, "Open Photos & Posts to check."), { label: "Check photos", target: "photos" });
  }
  push(
    g.services.length
      ? auto("services", "complete", `${g.services.length} listed`)
      : !g.canModifyServiceList
        ? auto("services", "not_applicable", "Google doesn’t allow services for this category.")
        : auto("services", "missing", "No services on Google."),
    { label: "Add services", target: "info:services" }
  );
  const v = g.verification.state;
  push(
    v === "verified"
      ? auto("verified", "complete", "Verified by Google")
      : v === "unknown"
        ? manualFallback("verified", manual, "Google didn’t report verification status.")
        : auto("verified", "verification_required", g.verification.label),
    { label: "See what Google needs", target: "verify" }
  );
  return out;
}

// ── Recommendations ─────────────────────────────────────────────────────────

export function gbpRecommendations(input: {
  profile: GbpProfileView;
  sync: SyncRow[];
  unansweredReviews: number | null;
  photoSuggestion: { projectTitle: string; place: string | null; count: number } | null;
  businessPhotoCount: number | null;
}): GbpRecommendation[] {
  const recs: GbpRecommendation[] = [];
  const g = input.profile;
  if (g.verification.state === "action_required" || g.verification.state === "suspended" || g.verification.state === "ownership_conflict") {
    recs.push({ id: "gbp-verify", kind: "issue", title: g.verification.label, body: g.verification.detail, action: { label: "See what Google needs", target: "verify" } });
  }
  const web = input.sync.find((r) => r.field === "website");
  if (web && !web.match && web.directions.includes("to_google")) recs.push({ id: "gbp-website", kind: "issue", title: "Google links to a different website", body: web.recommendation.text, action: { label: "Update website address", target: "info:website" } });
  if (!g.description) recs.push({ id: "gbp-description", kind: "issue", title: "Your Google profile has no description", body: "ShootPortal prepared one from your services and areas. Review it and publish it to Google.", action: { label: "Publish suggested description", target: "info:description" } });
  if (!g.primaryCategory) recs.push({ id: "gbp-category", kind: "issue", title: "No primary category on Google", body: "Pick the category for your main service.", action: { label: "Choose category", target: "info:categories" } });
  else {
    const cat = input.sync.find((r) => r.field === "categories");
    if (cat && !cat.match) recs.push({ id: "gbp-category-review", kind: "opportunity", title: "Your primary category may not match your main service", body: cat.recommendation.text, action: { label: "Review categories", target: "info:categories" } });
  }
  const svc = input.sync.find((r) => r.field === "services");
  if (svc && !svc.match && svc.directions.length) recs.push({ id: "gbp-services", kind: "opportunity", title: "Some services aren’t on Google", body: svc.recommendation.text, action: { label: "Add services", target: "info:services" } });
  const areas = input.sync.find((r) => r.field === "serviceAreas");
  if (areas && !areas.match) recs.push({ id: "gbp-areas", kind: "opportunity", title: "Google service areas differ from your priority areas", body: areas.recommendation.text, action: { label: "Review service areas", target: "info:serviceAreas" } });
  if (!g.hours.length) recs.push({ id: "gbp-hours", kind: "opportunity", title: "Business hours are missing", body: "Add the hours you answer calls or take bookings.", action: { label: "Add business hours", target: "info:hours" } });
  if (input.unansweredReviews) recs.push({ id: "gbp-reviews", kind: "opportunity", title: `${input.unansweredReviews} review${input.unansweredReviews === 1 ? " is" : "s are"} waiting for a reply`, body: "A short, genuine thank-you shows future clients you’re responsive.", action: { label: "Reply to reviews", target: "reviews:unanswered" } });
  if (input.businessPhotoCount === 0) recs.push({ id: "gbp-photos", kind: "opportunity", title: "Your profile has no photos from you", body: "Add a few of your best public portfolio photos.", action: { label: "Add portfolio photos", target: "photos:add" } });
  if (input.photoSuggestion) {
    const s = input.photoSuggestion;
    recs.push({
      id: "gbp-photo-suggestion",
      kind: "opportunity",
      title: "Share your latest work on Google",
      body: `Your recent ${s.place ? `${s.place} ` : ""}project “${s.projectTitle}” has ${s.count} public portfolio photo${s.count === 1 ? "" : "s"} not yet on Google.`,
      action: { label: "Review photos", target: "photos:add" },
    });
  }
  if (g.hasPendingEdits) recs.push({ id: "gbp-pending", kind: "opportunity", title: "Google is reviewing recent edits", body: "Google may take a few days to publish changes. ShootPortal shows them as pending until Google confirms.", action: null });
  return recs;
}

/**
 * Google Business Profile guided setup: persisted wizard state + optimization checklist.
 * Everything here is user-entered or user-confirmed; nothing is read from or written to Google.
 */

export const WIZARD_STEPS = [
  { key: "eligibility", title: "Eligibility" },
  { key: "info", title: "Business info" },
  { key: "categories", title: "Categories" },
  { key: "description", title: "Description" },
  { key: "areas", title: "Service areas" },
  { key: "media", title: "Photos & services" },
  { key: "google", title: "Finish on Google" },
  { key: "links", title: "Save your links" },
] as const;

export type WizardStepKey = (typeof WIZARD_STEPS)[number]["key"];

export const CHECKLIST_ITEMS = [
  { key: "name", label: "Business name matches your real business name", hint: "Use the name customers know you by — no extra keywords or city names." },
  { key: "primaryCategory", label: "Primary category selected", hint: "Pick the category for your main service." },
  { key: "secondaryCategories", label: "Relevant secondary categories added", hint: "Only add categories for services you genuinely offer." },
  { key: "description", label: "Business description added", hint: "Use the prepared description and edit it to sound like you." },
  { key: "website", label: "Website address added", hint: "Use your ShootPortal website address." },
  { key: "phone", label: "Phone number added", hint: "Use the number customers should call." },
  { key: "serviceAreas", label: "Service areas set", hint: "Up to 20 areas, within about 2 hours of where you’re based." },
  { key: "hours", label: "Business hours set", hint: "Add the hours you answer calls or take bookings." },
  { key: "logo", label: "Logo uploaded", hint: "Upload your logo in the Photos section on Google." },
  { key: "photos", label: "Example photos uploaded", hint: "Add a cover photo and a few of your best public portfolio images." },
  { key: "services", label: "Services added", hint: "List the services you offer, with prices only if you publish them." },
  { key: "verified", label: "Google verification completed", hint: "Google decides how to verify (for example video, phone or email)." },
] as const;

export type ChecklistKey = (typeof CHECKLIST_ITEMS)[number]["key"];

export type BusinessType = "service_area" | "storefront" | "hybrid";

export type WizardState = {
  v: 1;
  step: number;
  completed: WizardStepKey[];
  businessType: BusinessType | null;
  /** Primary + secondary picks (strings from the suggestion list, or typed by the user). */
  primaryCategory: string;
  secondaryCategories: string[];
  /** null → use the generated description. */
  description: string | null;
  /** null → the suggested list. */
  areaSlugs: string[] | null;
  checklist: Partial<Record<ChecklistKey, boolean>>;
  /** User said they already have a profile (skip creation guidance). */
  hasExistingProfile: boolean | null;
};

export const EMPTY_WIZARD: WizardState = {
  v: 1,
  step: 0,
  completed: [],
  businessType: null,
  primaryCategory: "",
  secondaryCategories: [],
  description: null,
  areaSlugs: null,
  checklist: {},
  hasExistingProfile: null,
};

const STEP_KEYS = new Set<string>(WIZARD_STEPS.map((s) => s.key));
const CHECK_KEYS = new Set<string>(CHECKLIST_ITEMS.map((c) => c.key));

function cleanText(v: unknown, max: number): string {
  return typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").slice(0, max) : "";
}

/** Normalize untrusted JSON (request bodies, stored rows) into a valid, size-capped state. */
export function sanitizeWizard(raw: unknown): WizardState {
  const r = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const checklist: WizardState["checklist"] = {};
  if (r.checklist && typeof r.checklist === "object") {
    for (const [k, v] of Object.entries(r.checklist as Record<string, unknown>)) if (CHECK_KEYS.has(k) && typeof v === "boolean") checklist[k as ChecklistKey] = v;
  }
  const step = Number(r.step);
  return {
    v: 1,
    step: Number.isInteger(step) && step >= 0 && step < WIZARD_STEPS.length ? step : 0,
    completed: Array.isArray(r.completed) ? [...new Set(r.completed.filter((k): k is WizardStepKey => typeof k === "string" && STEP_KEYS.has(k)))] : [],
    businessType: r.businessType === "service_area" || r.businessType === "storefront" || r.businessType === "hybrid" ? r.businessType : null,
    primaryCategory: cleanText(r.primaryCategory, 80).trim(),
    secondaryCategories: Array.isArray(r.secondaryCategories)
      ? [...new Set(r.secondaryCategories.map((c) => cleanText(c, 80).trim()).filter(Boolean))].slice(0, 9)
      : [],
    description: typeof r.description === "string" ? cleanText(r.description, 1000) : null,
    areaSlugs: Array.isArray(r.areaSlugs) ? [...new Set(r.areaSlugs.filter((s): s is string => typeof s === "string" && /^[a-z0-9-]{1,120}$/.test(s)))].slice(0, 40) : null,
    checklist,
    hasExistingProfile: typeof r.hasExistingProfile === "boolean" ? r.hasExistingProfile : null,
  };
}

export const GBP_LINKS = {
  create: "https://business.google.com/add",
  manage: "https://business.google.com/",
  guidelines: "https://support.google.com/business/answer/3038177",
  serviceAreas: "https://support.google.com/business/answer/9157481",
  description: "https://support.google.com/business/answer/3039617",
  reviews: "https://support.google.com/business/answer/16816815",
  verify: "https://support.google.com/business/answer/7107242",
} as const;

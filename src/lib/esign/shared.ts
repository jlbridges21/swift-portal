/**
 * E-sign shared types and rules (browser + server). A signing request is one PDF from a
 * project's Files with fields placed on it. The business fills its own ("owner") fields before
 * sending; the client fills the rest from a login-free link.
 */

export type SignFieldType = "signature" | "initials" | "date" | "name" | "text" | "checkbox";
export type SignerRole = "client" | "owner";
export type SignRequestStatus = "draft" | "sent" | "completed" | "voided";

export type SignField = {
  id: string;
  type: SignFieldType;
  signer: SignerRole;
  /** 1-based page number. */
  page: number;
  /** Fractions (0–1) of the displayed page, top-left origin. */
  x: number;
  y: number;
  w: number;
  h: number;
  required: boolean;
  /** Placeholder for text fields ("Address", "Notes"…). */
  label?: string;
};

/** fieldId → PNG data URL (signature/initials), text (date/name/text) or boolean (checkbox). */
export type SignValues = Record<string, string | boolean>;

export type SignEvent = {
  at: string;
  action: "created" | "owner_signed" | "sent" | "resent" | "viewed" | "client_signed" | "completed" | "voided";
  actor: SignerRole | "system";
  name?: string | null;
  email?: string | null;
  ip?: string | null;
  user_agent?: string | null;
};

export type SignRequestRow = {
  id: string;
  business_id: string;
  project_id: string;
  media_asset_id: string;
  signed_media_asset_id: string | null;
  status: SignRequestStatus;
  title: string;
  fields: SignField[];
  field_values: SignValues;
  events: SignEvent[];
  message: string | null;
  owner_name: string | null;
  owner_email: string | null;
  owner_signed_at: string | null;
  client_name: string | null;
  client_email: string | null;
  client_viewed_at: string | null;
  client_signed_at: string | null;
  source_sha256: string | null;
  signed_sha256: string | null;
  sent_at: string | null;
  completed_at: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
};

/** What the Files list needs per request (no field values). */
export type SignRequestSummary = Pick<
  SignRequestRow,
  | "id"
  | "media_asset_id"
  | "signed_media_asset_id"
  | "status"
  | "title"
  | "client_name"
  | "client_email"
  | "client_viewed_at"
  | "sent_at"
  | "completed_at"
  | "created_at"
> & { signUrl: string | null };

export const SIGN_FIELD_TYPES: { type: SignFieldType; label: string; w: number; h: number }[] = [
  { type: "signature", label: "Signature", w: 0.3, h: 0.06 },
  { type: "initials", label: "Initials", w: 0.1, h: 0.05 },
  { type: "date", label: "Date signed", w: 0.18, h: 0.03 },
  { type: "name", label: "Full name", w: 0.26, h: 0.03 },
  { type: "text", label: "Text box", w: 0.3, h: 0.03 },
  { type: "checkbox", label: "Checkbox", w: 0.03, h: 0.022 },
];

export function fieldTypeLabel(type: SignFieldType): string {
  return SIGN_FIELD_TYPES.find((t) => t.type === type)?.label ?? type;
}

export const MAX_SIGN_FIELDS = 100;
export const MAX_TEXT_VALUE = 500;
/** A drawn signature PNG; generous, but keeps one request row small. */
export const MAX_IMAGE_VALUE = 400_000;

export const SIGNATURES_UNAVAILABLE =
  "Document signing needs a database update (migration v159) that hasn't been applied yet.";

export function isMissingSignaturesTable(error: { message?: string; code?: string } | null | undefined): boolean {
  return Boolean(
    error && (error.code === "42P01" || error.code === "PGRST205" || /document_signature_requests/.test(error.message ?? ""))
  );
}

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const TYPES = new Set<SignFieldType>(SIGN_FIELD_TYPES.map((t) => t.type));

/** Validate fields from a request body. Unknown keys are dropped; positions are clamped to the page. */
export function parseSignFields(raw: unknown, pageCount?: number): { ok: true; fields: SignField[] } | { ok: false; error: string } {
  if (!Array.isArray(raw)) return { ok: false, error: "Fields are missing." };
  if (raw.length > MAX_SIGN_FIELDS) return { ok: false, error: `A document can have up to ${MAX_SIGN_FIELDS} fields.` };
  const fields: SignField[] = [];
  const seen = new Set<string>();
  for (const item of raw) {
    if (!item || typeof item !== "object") return { ok: false, error: "A field is invalid." };
    const f = item as Record<string, unknown>;
    const id = typeof f.id === "string" && /^[A-Za-z0-9_-]{1,40}$/.test(f.id) ? f.id : null;
    const type = typeof f.type === "string" && TYPES.has(f.type as SignFieldType) ? (f.type as SignFieldType) : null;
    const signer: SignerRole = f.signer === "owner" ? "owner" : "client";
    const page = Number(f.page);
    const nums = [f.x, f.y, f.w, f.h].map(Number);
    if (!id || seen.has(id) || !type || !Number.isInteger(page) || page < 1 || nums.some((n) => !Number.isFinite(n))) {
      return { ok: false, error: "A field is invalid." };
    }
    if (pageCount && page > pageCount) return { ok: false, error: "A field is on a page the document doesn't have." };
    seen.add(id);
    const w = Math.min(1, Math.max(0.01, nums[2]));
    const h = Math.min(1, Math.max(0.01, nums[3]));
    fields.push({
      id,
      type,
      signer,
      page,
      x: clamp01(Math.min(nums[0], 1 - w)),
      y: clamp01(Math.min(nums[1], 1 - h)),
      w,
      h,
      required: type === "checkbox" ? f.required === true : f.required !== false,
      ...(typeof f.label === "string" && f.label.trim() ? { label: f.label.trim().slice(0, 60) } : {}),
    });
  }
  return { ok: true, fields };
}

/** Keep only values for the given signer's fields, validated by type. */
export function parseSignValues(raw: unknown, fields: SignField[], signer: SignerRole): SignValues {
  const out: SignValues = {};
  if (!raw || typeof raw !== "object") return out;
  const values = raw as Record<string, unknown>;
  for (const field of fields) {
    if (field.signer !== signer) continue;
    const v = values[field.id];
    if (field.type === "checkbox") {
      if (v === true) out[field.id] = true;
      continue;
    }
    if (typeof v !== "string" || !v.trim()) continue;
    if (field.type === "signature" || field.type === "initials") {
      if (v.length <= MAX_IMAGE_VALUE && /^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(v)) out[field.id] = v;
      continue;
    }
    out[field.id] = v.trim().slice(0, MAX_TEXT_VALUE);
  }
  return out;
}

/** Required fields of this signer that have no value yet. */
export function missingRequired(fields: SignField[], values: SignValues, signer: SignerRole): SignField[] {
  return fields.filter((f) => f.signer === signer && f.required && f.type !== "date" && !values[f.id]);
}

export function hasClientFields(fields: SignField[]): boolean {
  return fields.some((f) => f.signer === "client");
}

/** "Jan 5, 2027" in the business's time zone. Used for Date signed fields. */
export function formatSignDate(date: Date, timeZone?: string): string {
  try {
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone });
  } catch {
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }
}

export function signedFileName(original: string): string {
  const base = original.replace(/\.pdf$/i, "");
  return `${base} (signed).pdf`;
}

export function newFieldId(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}

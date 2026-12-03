import { createServiceClient } from "@/lib/supabase/server";
import { getAppSettings } from "@/lib/app-settings";
import type { BusinessServiceRow, QuoteLineItem } from "@/lib/types";
import {
  buildPreliminaryEstimatePayloadFromTemplate,
  FALLBACK_SERVICE_TEMPLATES,
  getServicePaymentDescription,
  matchServiceTemplate,
  type ServiceTemplate,
} from "@/lib/service-templates";
import { MULTI_SERVICE_SEPARATOR } from "@/lib/project-service-names";

export type { BusinessServiceRow };

/**
 * No process TTL. Same class of bug as app-settings: a Map hit on another
 * isolate after save returned the previous catalog. Reads always go to the DB
 * (one small query, already filtered by business_id).
 */
export function invalidateBusinessServicesCache(_businessId?: string) {
  // No process cache.
}

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.map((item) => String(item));
}

function asLineItems(value: unknown): QuoteLineItem[] {
  if (!Array.isArray(value)) return [];
  return value.map((item) => {
    const row = item as { description?: unknown; amount_cents?: unknown };
    return {
      description: String(row.description ?? ""),
      amount_cents: Number(row.amount_cents ?? 0),
    };
  });
}

export function rowToServiceTemplate(row: BusinessServiceRow): ServiceTemplate {
  return {
    id: row.slug,
    dbId: row.id,
    serviceNames: row.aliases.length ? row.aliases : [row.name],
    title: row.name,
    startingAtCents: row.preliminary_estimate_cents,
    startingLabel: row.starting_label ?? "",
    lineItems: row.line_items,
    includes: row.includes,
    description: row.description ?? undefined,
    notes: row.notes ?? "",
    hidePricing: row.hide_pricing,
    recommended: row.is_recommended,
  };
}

function parseRow(raw: Record<string, unknown>): BusinessServiceRow {
  return {
    id: String(raw.id),
    business_id: String(raw.business_id),
    name: String(raw.name),
    slug: String(raw.slug),
    description: raw.description == null ? null : String(raw.description),
    preliminary_estimate_cents:
      raw.preliminary_estimate_cents == null ? null : Number(raw.preliminary_estimate_cents),
    starting_label: raw.starting_label == null ? null : String(raw.starting_label),
    includes: asStringArray(raw.includes),
    line_items: asLineItems(raw.line_items),
    notes: raw.notes == null ? null : String(raw.notes),
    hide_pricing: Boolean(raw.hide_pricing),
    is_recommended: Boolean(raw.is_recommended),
    display_order: Number(raw.display_order ?? 0),
    is_active: raw.is_active !== false,
    aliases: asStringArray(raw.aliases),
  };
}

export async function listBusinessServices(
  businessId: string,
  options?: { activeOnly?: boolean; bypassCache?: boolean }
): Promise<BusinessServiceRow[]> {
  const supabase = await createServiceClient();
  let query = supabase
    .from("business_services")
    .select(
      "id, business_id, name, slug, description, preliminary_estimate_cents, starting_label, includes, line_items, notes, hide_pricing, is_recommended, display_order, is_active, aliases"
    )
    .eq("business_id", businessId)
    .order("display_order", { ascending: true });

  if (options?.activeOnly) query = query.eq("is_active", true);

  const { data, error } = await query;
  if (error) {
    console.warn("[business-services] load failed:", error.message);
    return [];
  }

  const rows = (data ?? []).map((row) => parseRow(row as Record<string, unknown>));
  return fillBusinessNamePlaceholders(businessId, rows);
}

const PLACEHOLDER = /\{\{\s*(businessName|portalName)\s*\}\}/g;

function hasPlaceholder(row: BusinessServiceRow): boolean {
  const test = (v: string | null) => !!v && v.includes("{{");
  return (
    test(row.name) ||
    test(row.description) ||
    test(row.notes) ||
    test(row.starting_label) ||
    row.includes.some(test) ||
    row.line_items.some((li) => test(li.description))
  );
}

/**
 * Starter services store `{{businessName}}` / `{{portalName}}` verbatim (migration v40 seeded
 * them that way), so replace them with this business's name on every read. Everything that
 * shows service text (website, booking, proposals, the service editors) goes through here, and
 * the next save from an editor persists the filled-in text.
 */
async function fillBusinessNamePlaceholders(
  businessId: string,
  rows: BusinessServiceRow[]
): Promise<BusinessServiceRow[]> {
  if (!rows.some(hasPlaceholder)) return rows;
  let name = "";
  try {
    const settings = await getAppSettings(businessId);
    name = settings.business.businessName?.trim() ?? "";
  } catch (err) {
    console.warn("[business-services] business name lookup failed:", err);
  }
  const fill = (v: string) => v.replace(PLACEHOLDER, name || "our team");
  const fillNullable = (v: string | null) => (v == null ? v : fill(v));
  return rows.map((row) =>
    hasPlaceholder(row)
      ? {
          ...row,
          name: fill(row.name),
          description: fillNullable(row.description),
          notes: fillNullable(row.notes),
          starting_label: fillNullable(row.starting_label),
          includes: row.includes.map(fill),
          line_items: row.line_items.map((li) => ({ ...li, description: fill(li.description) })),
        }
      : row
  );
}

export async function listServiceTemplatesForBusiness(
  businessId: string
): Promise<ServiceTemplate[]> {
  const rows = await listBusinessServices(businessId);
  if (rows.length === 0) {
    return FALLBACK_SERVICE_TEMPLATES.map((template) => ({ ...template }));
  }
  return rows.map(rowToServiceTemplate);
}

/**
 * Active services for request / create-project pickers. Names and ids only:
 * public forms never receive prices. `id` is null for the empty-catalog fallback.
 */
export async function listActiveServiceOptions(
  businessId: string
): Promise<{ id: string | null; value: string; label: string }[]> {
  const all = await listBusinessServices(businessId, { bypassCache: true });
  if (all.length === 0) {
    return FALLBACK_SERVICE_TEMPLATES.map((t) => ({ id: null, value: t.title, label: t.title }));
  }
  return all
    .filter((row) => row.is_active)
    .map((row) => ({ id: row.id, value: row.name, label: row.name }));
}

export function slugifyServiceName(name: string): string {
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return slug || "service";
}

export async function resolveServiceId(
  businessId: string,
  serviceType: string
): Promise<string | null> {
  if (!serviceType?.trim()) return null;
  const rows = await listBusinessServices(businessId);
  if (!rows.length) return null;
  const templates = rows.map(rowToServiceTemplate);
  const matched = matchServiceTemplate(serviceType, templates);
  return matched.dbId ?? null;
}

export async function getServiceTemplate(
  serviceType: string,
  businessId: string
): Promise<ServiceTemplate> {
  const templates = await listServiceTemplatesForBusiness(businessId);
  return matchServiceTemplate(serviceType, templates);
}

export async function buildPreliminaryEstimatePayload(
  serviceType: string,
  brand: { portalName: string; businessName: string } | undefined,
  businessId: string
) {
  const template = await getServiceTemplate(serviceType, businessId);
  return buildPreliminaryEstimatePayloadFromTemplate(template, brand);
}

export async function getServicePaymentDescriptionForBusiness(
  serviceType: string,
  businessId: string
): Promise<string> {
  // "A + B" (several services) has no single template to describe it.
  if (serviceType.includes(MULTI_SERVICE_SEPARATOR)) {
    const rows = await listBusinessServices(businessId);
    if (!rows.some((row) => row.name === serviceType.trim())) return getServicePaymentDescription(serviceType);
  }
  const template = await getServiceTemplate(serviceType, businessId);
  return getServicePaymentDescription(serviceType, template);
}

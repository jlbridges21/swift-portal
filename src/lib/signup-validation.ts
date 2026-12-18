import { validateBusinessSlug, normalizeBusinessSlug, BUSINESS_SLUG_RE } from "@/lib/reserved-subdomains";
import { blockedEmailDomainKind } from "@/lib/signup-email-domains";

/** Derive a candidate slug from a business name (editable by the user). */
export function suggestSlugFromName(name: string): string {
  const base = name
    .trim()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-")
    .slice(0, 48)
    .replace(/-+$/g, "");
  if (!base) return "";
  const check = validateBusinessSlug(base);
  return check.ok ? check.slug : base.replace(/^-+|-+$/g, "");
}

export function nextSlugSuggestion(base: string, takenIndex: number): string {
  const root = normalizeBusinessSlug(base).replace(/-\d+$/, "") || "studio";
  const candidate = takenIndex <= 1 ? root : `${root}-${takenIndex}`;
  return candidate.slice(0, 48);
}

/** SMS gateways and throwaway inboxes (src/lib/signup-email-domains.ts). */
export function isDisposableEmail(email: string): boolean {
  return blockedEmailDomainKind(email) !== null;
}

export function isPlausibleEmail(email: string): boolean {
  const v = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return false;
  if (isDisposableEmail(v)) return false;
  return true;
}

export function isValidSignupPassword(password: string): boolean {
  return typeof password === "string" && password.length >= 8 && password.length <= 128;
}

export { BUSINESS_SLUG_RE };

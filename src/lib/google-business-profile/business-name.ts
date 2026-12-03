/**
 * The customer's real business name for Google-facing suggestions. Settings may still hold the
 * platform default ("ShootPortal") when an owner intentionally uses default branding, so the
 * tenant record wins over a platform-branded settings value. Never suggest the platform name.
 */
const PLATFORM_NAMES = new Set(["shootportal", "shoot portal"]);

export function isPlatformName(name: string | null | undefined): boolean {
  return PLATFORM_NAMES.has((name ?? "").trim().toLowerCase());
}

export function customerBusinessName(input: { settingsName?: string | null; portalName?: string | null; tenantName?: string | null }): string {
  for (const n of [input.settingsName, input.tenantName, input.portalName]) {
    const v = (n ?? "").trim();
    if (v && !isPlatformName(v)) return v;
  }
  return "";
}

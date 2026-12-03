/**
 * Search Console property matching and tenant-scope safety. Pure functions (unit-tested in
 * scripts/verify-google-seo.ts).
 *
 * Rules:
 * - A business's website scope is exactly its canonical origin (custom domain when connected,
 *   else its own {slug}.{platform} subdomain). Never the platform apex, never /b/{slug} paths.
 * - URL-prefix property must equal "{origin}/" exactly (scheme + host). Prefixes with a path don't
 *   cover the homepage; other hosts (www vs non-www, http) aren't this website.
 * - Domain property ("sc-domain:example.com") may cover more than the website, so every report
 *   query is filtered to pages under the origin. Any Domain property that covers the ShootPortal
 *   platform domain is refused outright (it would include other businesses' sites).
 */

export type PropertyType = "url_prefix" | "domain";

export type GscSiteEntry = { siteUrl: string; permissionLevel: string };

export type PropertyCandidate = {
  siteUrl: string;
  type: PropertyType;
  permissionLevel: string;
  /** Can read reports for this website. */
  readable: boolean;
  /** Can also submit sitemaps (owner / full user). */
  writable: boolean;
  rank: number;
  label: string;
};

export const READ_PERMISSIONS = new Set(["siteOwner", "siteFullUser", "siteRestrictedUser"]);
export const WRITE_PERMISSIONS = new Set(["siteOwner", "siteFullUser"]);

const IPV4 = /^\d{1,3}(\.\d{1,3}){3}$/;

export function isIpOrLocalHost(host: string): boolean {
  const h = host.toLowerCase();
  return IPV4.test(h) || h.includes(":") || h === "localhost" || h.endsWith(".localhost") || h.endsWith(".local") || h.endsWith(".internal") || !h.includes(".");
}

/** "https://Example.com/foo" → "https://example.com" (https only; null otherwise). */
export function normalizeOrigin(raw: string | null | undefined): string | null {
  if (!raw) return null;
  try {
    const u = new URL(raw.trim());
    if (u.protocol !== "https:") return null;
    if (u.username || u.password || u.port) return null;
    const host = u.hostname.toLowerCase().replace(/\.$/, "");
    if (!host || isIpOrLocalHost(host)) return null;
    return `https://${host}`;
  } catch {
    return null;
  }
}

export function hostOf(origin: string): string {
  try {
    return new URL(origin).hostname.toLowerCase();
  } catch {
    return "";
  }
}

export function urlPrefixPropertyFor(origin: string): string {
  return `${origin.replace(/\/+$/, "")}/`;
}

function domainCovers(domain: string, host: string): boolean {
  const d = domain.toLowerCase().replace(/^\.+|\.+$/g, "");
  return Boolean(d) && (host === d || host.endsWith(`.${d}`));
}

/** True when the hostname belongs to the ShootPortal platform (apex, www, or any subdomain). */
export function isPlatformHost(host: string, platformRoot: string): boolean {
  return domainCovers(platformRoot, host.toLowerCase());
}

export function parseProperty(siteUrl: string): { type: PropertyType; value: string } | null {
  if (siteUrl.startsWith("sc-domain:")) {
    const d = siteUrl.slice("sc-domain:".length).trim().toLowerCase();
    return d ? { type: "domain", value: d } : null;
  }
  try {
    const u = new URL(siteUrl);
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    return { type: "url_prefix", value: siteUrl };
  } catch {
    return null;
  }
}

/**
 * Which of the Google account's properties can show this website's data, best first.
 * Unrelated properties are dropped (never surfaced to the tenant).
 */
export function matchProperties(sites: GscSiteEntry[], origin: string, platformRoot: string): PropertyCandidate[] {
  const host = hostOf(origin);
  if (!host) return [];
  const exactPrefix = urlPrefixPropertyFor(origin);
  const out: PropertyCandidate[] = [];
  for (const s of sites) {
    const parsed = parseProperty(s.siteUrl);
    if (!parsed) continue;
    const readable = READ_PERMISSIONS.has(s.permissionLevel);
    const writable = WRITE_PERMISSIONS.has(s.permissionLevel);
    if (parsed.type === "url_prefix") {
      if (s.siteUrl.toLowerCase() !== exactPrefix) continue;
      out.push({
        siteUrl: s.siteUrl,
        type: "url_prefix",
        permissionLevel: s.permissionLevel,
        readable,
        writable,
        rank: (s.permissionLevel === "siteOwner" ? 100 : writable ? 90 : readable ? 60 : 0),
        label: exactPrefix,
      });
    } else {
      if (!domainCovers(parsed.value, host)) continue;
      // A Domain property over the platform domain spans every business's subdomain.
      if (domainCovers(parsed.value, platformRoot.toLowerCase()) || isPlatformHost(parsed.value, platformRoot)) continue;
      out.push({
        siteUrl: s.siteUrl,
        type: "domain",
        permissionLevel: s.permissionLevel,
        readable,
        writable,
        rank: (s.permissionLevel === "siteOwner" ? 80 : writable ? 70 : readable ? 50 : 0),
        label: `Domain: ${parsed.value}`,
      });
    }
  }
  return out.sort((a, b) => b.rank - a.rank || a.siteUrl.localeCompare(b.siteUrl));
}

/** Escape a string for an RE2 regular expression. */
export function re2Escape(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Search Analytics filter that keeps a query inside the website. URL-prefix properties are
 * already exactly the website; Domain properties get a page regex on the origin.
 */
export function scopeFilterGroups(property: { siteUrl: string; type: PropertyType }, origin: string): Record<string, unknown>[] {
  if (property.type === "url_prefix") return [];
  return [
    {
      groupType: "and",
      filters: [{ dimension: "page", operator: "includingRegex", expression: `^${re2Escape(origin.replace(/\/+$/, ""))}(/|$)` }],
    },
  ];
}

/** Is this URL a page of the website (same origin, https, no credentials)? */
export function isUrlInWebsite(url: string, origin: string): boolean {
  try {
    const u = new URL(url);
    const o = new URL(origin);
    return u.protocol === "https:" && u.hostname.toLowerCase() === o.hostname.toLowerCase() && !u.port && !u.username && !u.password;
  } catch {
    return false;
  }
}

export type VerificationTarget =
  | { ok: true; identifier: string; origin: string; kind: "custom_domain" | "platform_subdomain" }
  | { ok: false; reason: "invalid_origin" | "shared_platform_host" | "not_this_business" };

/**
 * Where (if anywhere) automatic META verification is safe for this business.
 * - Its own custom domain → yes.
 * - Its own {slug}.{platform} subdomain → yes: a URL-prefix property for that exact host only
 *   covers this business's pages (Google treats each host as its own URL-prefix property).
 * - The platform apex/www, another business's subdomain, nested platform subdomains, IPs → never.
 */
export function verificationTarget(args: { origin: string | null; businessSlug: string; platformRoot: string }): VerificationTarget {
  const origin = normalizeOrigin(args.origin);
  if (!origin) return { ok: false, reason: "invalid_origin" };
  const host = hostOf(origin);
  const root = args.platformRoot.toLowerCase();
  if (isPlatformHost(host, root)) {
    const own = `${args.businessSlug.trim().toLowerCase()}.${root}`;
    if (!args.businessSlug.trim() || host === root || host === `www.${root}`) return { ok: false, reason: "shared_platform_host" };
    if (host !== own) return { ok: false, reason: "not_this_business" };
    return { ok: true, identifier: urlPrefixPropertyFor(origin), origin, kind: "platform_subdomain" };
  }
  return { ok: true, identifier: urlPrefixPropertyFor(origin), origin, kind: "custom_domain" };
}

/** Google's META token is a full tag; keep only a strictly validated content value. */
export function extractMetaToken(tokenOrTag: string | null | undefined): string | null {
  if (!tokenOrTag) return null;
  const raw = tokenOrTag.trim();
  const m = /content\s*=\s*"([^"]+)"/i.exec(raw) ?? /content\s*=\s*'([^']+)'/i.exec(raw);
  const value = (m ? m[1] : raw).trim();
  return /^[A-Za-z0-9_-]{10,128}$/.test(value) ? value : null;
}

/** Search Console UI link for a property (and optionally a URL to inspect). */
/**
 * Search Console link. For one page, prefer Google's own inspectionResultLink (its `id` is an
 * opaque inspection id — a page address there 404s). Without one, open the property itself; the
 * owner pastes the page address into Search Console's inspect bar (ShootPortal copies it for them).
 */
export function searchConsoleUiUrl(siteUrl: string | null, inspectUrl?: string | null, resultLink?: string | null): string {
  if (inspectUrl && resultLink) return resultLink;
  if (!siteUrl) return "https://search.google.com/search-console";
  const u = new URL("https://search.google.com/search-console");
  u.searchParams.set("resource_id", siteUrl);
  return u.toString();
}

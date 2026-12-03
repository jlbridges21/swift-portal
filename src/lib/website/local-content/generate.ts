/**
 * Deterministic Service Area copy (client-safe, no AI, no network).
 *
 * compose() turns (business, city, the services shown on that city page) into page copy by
 * choosing templates from library.ts:
 *   - Only templates compatible with the business's real capabilities are eligible.
 *   - The choice is a stable hash of (business seed, city GEOID, section, library version), so a
 *     page reads the same on every visit and every deploy, while neighboring cities of the same
 *     business and different businesses in the same city read differently.
 *   - The ids chosen at creation are stored on the city record. On later renders a stored id is
 *     kept as long as it still exists and is still true for the business's current services;
 *     otherwise that one section re-picks (e.g. a drone line after the drone service is removed).
 *   - Every rendered string is checked for unresolved placeholders; a failing template is skipped.
 *
 * The CopyProvider interface is the seam for a future optional provider; the deterministic
 * provider below is the complete implementation for this release.
 */
import { classifyServices, type ClassifiableService, type ServiceProfile } from "@/lib/website/local-content/classify";
import {
  BENEFITS,
  CONTENT_TEMPLATE_VERSION,
  DEFAULT_AREAS_HEADLINE,
  LIBRARY,
  SUPPORT,
  type BenefitTemplate,
  type LibrarySection,
  type SupportTemplate,
  type Template,
} from "@/lib/website/local-content/library";
import type { ServiceAreaContentPicks } from "@/lib/website/local-settings";
import { GEO_TRAIT_PRIORITY, type GeoTrait } from "@/lib/website/local-content/geo";

export type CopyContext = {
  businessName: string;
  /** The business has public portfolio work (lines that point to it are allowed). */
  hasPortfolio: boolean;
  /** Per-business salt (website.serviceAreas.seed). */
  seed: string;
  city: string;
  stateAbbr: string;
  stateName: string;
  geoId: string;
  /** Verified place characteristics (Census-derived); empty when unknown. */
  traits?: readonly GeoTrait[];
};

export type ServiceAreaCopy = {
  headline: string;
  heroText: string;
  intro: string;
  /** One verified local-context paragraph (null when the place data supports none for these services). */
  localContext: string | null;
  support: string[];
  benefits: { title: string; text: string }[];
  servicesHeading: string;
  servicesIntro: string;
  portfolioLocalHeading: string;
  portfolioLocalText: string;
  portfolioHeading: string;
  portfolioText: string;
  portfolioMoreHeading: string;
  portfolioNearbyHeading: string;
  ctaHeading: string;
  ctaText: string;
  /** Without the business name (appended by the page metadata when it fits). */
  seoTitle: string;
  metaDescription: string;
  nearbyHeading: string;
  picks: ServiceAreaContentPicks;
};

export interface CopyProvider {
  compose(ctx: CopyContext, services: ClassifiableService[], stored: ServiceAreaContentPicks | null, businessContext?: string): ServiceAreaCopy;
}

// ---------------------------------------------------------------------------
// Hashing + rendering
// ---------------------------------------------------------------------------

/** FNV-1a 32-bit — tiny, stable across runtimes and deploys. */
export function stableHash(input: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

type Vars = Record<string, string>;

function vars(ctx: CopyContext, p: ServiceProfile): Vars {
  return {
    business: ctx.businessName.trim() || "We",
    city: ctx.city,
    st: ctx.stateAbbr,
    state: ctx.stateName,
    cityState: `${ctx.city}, ${ctx.stateAbbr}`,
    services: p.services,
    servicesShort: p.servicesShort,
    label: p.label,
    labelAlt: p.labelAlt,
    audience: p.audience,
    mediaNoun: p.hasPhoto && p.hasVideo ? "Photography & Video" : p.hasPhoto ? "Photography" : p.hasVideo ? "Video" : "Media",
  };
}

/** Fills placeholders; null when one can't be resolved (the template is then skipped). */
export function renderTemplate(text: string, v: Vars): string | null {
  let ok = true;
  const out = text.replace(/\{([a-zA-Z]+)\}/g, (_, k: string) => {
    const val = v[k];
    if (val == null || val === "") {
      ok = false;
      return "";
    }
    return val;
  });
  if (!ok || /[{}]/.test(out)) return null;
  // A template may open with a lowercase phrase ("{services} for …").
  return out.charAt(0).toUpperCase() + out.slice(1);
}

export function compatible(t: Template, p: ServiceProfile, hasPortfolio = true, traits: readonly GeoTrait[] = []): boolean {
  if (t.needsWork && !hasPortfolio) return false;
  if (t.geo && !t.geo.some((g) => traits.includes(g))) return false;
  if (t.all && !t.all.every((c) => p.caps.has(c))) return false;
  if (t.any && !t.any.some((c) => p.caps.has(c))) return false;
  if (t.none && t.none.some((c) => p.caps.has(c))) return false;
  if (t.focus && !t.focus.includes(p.focus)) return false;
  if (t.test && !t.test(p)) return false;
  return true;
}

type Picker = {
  pick<T extends Template>(section: string, list: readonly T[], opts?: { accept?: (text: string, t: T) => boolean; exclude?: Set<string> }): { t: T; text: string } | null;
  picks: Record<string, string>;
};

function picker(ctx: CopyContext, p: ServiceProfile, stored: ServiceAreaContentPicks | null): Picker {
  const v = vars(ctx, p);
  const picks: Record<string, string> = {};
  return {
    picks,
    pick(section, list, opts) {
      const accept = (t: (typeof list)[number]) => {
        if (opts?.exclude?.has(t.id) || !compatible(t, p, ctx.hasPortfolio, ctx.traits)) return null;
        const text = renderTemplate(t.text, v);
        if (!text || (opts?.accept && !opts.accept(text, t))) return null;
        return text;
      };
      const storedId = stored?.t[section];
      if (storedId) {
        const t = list.find((x) => x.id === storedId);
        const text = t ? accept(t) : null;
        if (t && text) {
          picks[section] = t.id;
          return { t, text };
        }
      }
      const eligible = list.filter((t) => compatible(t, p, ctx.hasPortfolio, ctx.traits) && !opts?.exclude?.has(t.id));
      if (!eligible.length) return null;
      const start = stableHash(`${ctx.seed}|${ctx.geoId}|${section}|v${CONTENT_TEMPLATE_VERSION}`) % eligible.length;
      for (let i = 0; i < eligible.length; i++) {
        const t = eligible[(start + i) % eligible.length]!;
        const text = accept(t);
        if (text) {
          picks[section] = t.id;
          return { t, text };
        }
      }
      return null;
    },
  };
}

function firstWords(text: string, n = 3): string {
  return text.toLowerCase().split(/\s+/).slice(0, n).join(" ");
}

/** The capability a page leads with, by business focus. */
const FOCUS_CAP: Record<ServiceProfile["focus"], (typeof CAP_PRIORITY)[number] | null> = {
  realestate: "rePhoto",
  aerial: "dronePhoto",
  architectural: "architectural",
  construction: "construction",
  commercial: "commercialPhoto",
  general: null,
};

/** Order of importance when choosing the supporting paragraphs. */
const CAP_PRIORITY = ["rePhoto", "architectural", "commercialPhoto", "dronePhoto", "construction", "reVideo", "tour", "droneVideo", "commercialVideo", "land", "vacationRental", "floorPlan", "twilight", "photo", "video"] as const;

// ---------------------------------------------------------------------------
// Deterministic provider
// ---------------------------------------------------------------------------

export const deterministicCopy: CopyProvider = {
  compose(ctx, services, stored, businessContext = "") {
    const p = classifyServices(services, businessContext);
    const k = picker(ctx, p, stored);
    const S = (section: LibrarySection, fallback: string, opts?: Parameters<Picker["pick"]>[2]) =>
      k.pick(section, LIBRARY[section] as readonly Template[], opts)?.text ?? fallback;
    const name = ctx.businessName.trim();
    const cityState = `${ctx.city}, ${ctx.stateAbbr}`;

    const headline = S("headline", `${p.label} in ${cityState}`, { accept: (t) => t.length <= 80 });
    const heroText = S("heroText", `Professional ${p.services} in ${ctx.city}.`, { accept: (t) => t.length <= 190 });
    const intro = S("intro", `${name || "We"} provide${name ? "s" : ""} ${p.services} in ${ctx.city}, ${ctx.stateName}.`, {
      // Don't open the intro with the same words as the hero line right above it.
      accept: (t) => firstWords(t) !== firstWords(heroText),
    });

    // One verified local-context paragraph: the highest-priority place trait that has a template
    // true for this business's services (coast before seasonal before multi-unit…).
    let localContext: string | null = null;
    const traits = ctx.traits ?? [];
    if (traits.length) {
      const geoList = LIBRARY.geoContext as readonly Template[];
      const storedGeo = stored?.t.geo ? geoList.find((t) => t.id === stored.t.geo) : undefined;
      const trait = storedGeo && compatible(storedGeo, p, ctx.hasPortfolio, traits)
        ? null
        : GEO_TRAIT_PRIORITY.find((g) => traits.includes(g) && geoList.some((t) => t.geo?.includes(g) && compatible(t, p, ctx.hasPortfolio, traits)));
      const pool = trait ? geoList.filter((t) => t.geo?.includes(trait)) : geoList;
      localContext = k.pick("geo", pool)?.text ?? null;
    }

    // Up to two supporting paragraphs: the primary capability, then one more (varies by city).
    const lead = FOCUS_CAP[p.focus];
    const caps = CAP_PRIORITY.filter((c) => p.caps.has(c) && SUPPORT.some((s) => s.cap === c && compatible(s, p)));
    if (lead && caps.includes(lead)) caps.splice(caps.indexOf(lead), 1), caps.unshift(lead);
    const support: string[] = [];
    if (caps.length) {
      const primary = caps[0]!;
      const first = k.pick("support1", SUPPORT.filter((s) => s.cap === primary) as SupportTemplate[]);
      if (first) support.push(first.text);
      const rest = caps.slice(1);
      if (rest.length) {
        const second = k.pick("support2", SUPPORT.filter((s) => rest.includes(s.cap as (typeof rest)[number])) as SupportTemplate[]);
        if (second) support.push(second.text);
      }
    }

    // Three benefits: capability-specific first, then general, never the same twice.
    const used = new Set<string>();
    const benefits: { title: string; text: string }[] = [];
    const specific = BENEFITS.filter((b) => b.all || b.any || b.test);
    const general = BENEFITS.filter((b) => !(b.all || b.any || b.test));
    const v = vars(ctx, p);
    for (const [slot, pool] of [
      ["benefit1", specific],
      ["benefit2", specific],
      ["benefit3", general],
    ] as const) {
      const got = k.pick(slot, pool as BenefitTemplate[], { exclude: used }) ?? k.pick(slot, general, { exclude: used });
      if (!got) continue;
      used.add(got.t.id);
      const title = renderTemplate((got.t as BenefitTemplate).title, v);
      if (title) benefits.push({ title, text: got.text });
    }

    const servicesHeading = S("servicesHeading", `Our Services in ${cityState}`);
    const servicesIntro = S("servicesIntro", "Choose the services that fit your project, or request a shoot and we’ll help you decide.");
    const portfolioLocalHeading = S("portfolioLocalHeading", `Recent projects in ${ctx.city}`);
    const portfolioLocalText = S("portfolioLocalText", "");
    const portfolioHeading = S("portfolioHeading", "Explore our work");
    const portfolioText = S("portfolioText", "");
    const portfolioMoreHeading = S("portfolioMoreHeading", "More featured work");
    const portfolioNearbyHeading = S("portfolioNearbyHeading", "More work from the surrounding area");
    const ctaHeading = S("ctaHeading", `Have a project in ${ctx.city}?`, { accept: (t) => t.length <= 70 });
    const ctaText = S("ctaText", "Tell us about your project and discover how we can help bring it to life.");
    const seoTitle = S("seoTitle", `${p.label} in ${cityState}`, { accept: (t) => t.length <= 62 });
    const metaDescription = S("metaDescription", `Professional ${p.servicesShort} in ${cityState}. Request a shoot online.`, {
      accept: (t) => t.length <= 165 && t.length >= 70,
    });
    const nearbyHeading = S("nearbyHeading", "Other areas we serve");

    return {
      headline,
      heroText,
      intro,
      localContext,
      support,
      benefits,
      servicesHeading,
      servicesIntro,
      portfolioLocalHeading,
      portfolioLocalText,
      portfolioHeading,
      portfolioText,
      portfolioMoreHeading,
      portfolioNearbyHeading,
      ctaHeading,
      ctaText,
      seoTitle,
      metaDescription,
      nearbyHeading,
      picks: { v: CONTENT_TEMPLATE_VERSION, key: p.key, t: k.picks },
    };
  },
};

export { DEFAULT_AREAS_HEADLINE };

/**
 * "Title | Business" — the business name is dropped only when it would make the title unwieldy
 * (very long names). Search engines may shorten long titles; that's guidance, not a hard limit.
 */
export function withBusinessName(title: string, businessName: string, max = 82): string {
  const name = businessName.trim();
  const full = name ? `${title} | ${name}` : title;
  return full.length <= max ? full : title;
}

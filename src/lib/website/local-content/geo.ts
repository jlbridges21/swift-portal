/**
 * Verified place characteristics for Service Area copy (client-safe, no I/O).
 *
 * PlaceFacts come from the shared Census-derived file data/geo/us-place-facts-2026.tsv (built by
 * scripts/geo/build-place-facts.ts, loaded server-side by src/lib/geo/place-facts.ts). Copy never
 * prints the raw numbers; it only uses a few broad traits, each with a deliberately conservative
 * threshold so a trait is only claimed when the data clearly supports it:
 *
 *   coastal      internal point within 3 mi of the ocean / Gulf / Caribbean shoreline (TIGER coastline)
 *   lakeshore    internal point within 3 mi of the Great Lakes shoreline
 *   water        water is ≥ 15% of the place's total area (Gazetteer AWATER / (ALAND + AWATER))
 *   multiUnit    ≥ 35% of housing units in buildings with 5+ units, ≥ 300 units (ACS B25024)
 *   seasonal     ≥ 15% of housing units vacant for seasonal/recreational/occasional use, ≥ 200 units (ACS B25004)
 *   rural        < 75 housing units per square mile of land, ≥ 100 units (ACS B25001 / Gazetteer ALAND)
 *   singleFamily ≥ 75% of housing units are 1-unit detached, ≥ 300 units (ACS B25024)
 *
 * Demographic attributes are never used. Places without data (or Google-sourced cities) simply get
 * no traits, and the page falls back to its city/state copy.
 */

export type PlaceFacts = {
  /** Water as a share of total area, whole percent. */
  waterPct: number | null;
  /** Straight-line miles from the internal point to the nearest shoreline (≤ 25 mi, else null). */
  coastMi: number | null;
  /** o = ocean / Gulf / Caribbean, l = Great Lakes. */
  coastKind: "o" | "l" | null;
  housingUnits: number | null;
  singleFamilyPct: number | null;
  multiUnitPct: number | null;
  mobileHomePct: number | null;
  seasonalPct: number | null;
  unitsPerSqMi: number | null;
};

export type GeoTrait = "coastal" | "lakeshore" | "water" | "multiUnit" | "seasonal" | "rural" | "singleFamily";

export const GEO_THRESHOLDS = {
  coastMi: 3,
  waterPct: 15,
  multiUnitPct: 35,
  multiUnitMinUnits: 300,
  seasonalPct: 15,
  seasonalMinUnits: 200,
  ruralUnitsPerSqMi: 75,
  ruralMinUnits: 100,
  singleFamilyPct: 75,
  singleFamilyMinUnits: 300,
} as const;

export function placeTraits(f: PlaceFacts | null | undefined): GeoTrait[] {
  if (!f) return [];
  const t = GEO_THRESHOLDS;
  const out: GeoTrait[] = [];
  const units = f.housingUnits ?? 0;
  if (f.coastMi != null && f.coastMi <= t.coastMi) out.push(f.coastKind === "l" ? "lakeshore" : "coastal");
  if (f.waterPct != null && f.waterPct >= t.waterPct) out.push("water");
  if (f.multiUnitPct != null && units >= t.multiUnitMinUnits && f.multiUnitPct >= t.multiUnitPct) out.push("multiUnit");
  if (f.seasonalPct != null && units >= t.seasonalMinUnits && f.seasonalPct >= t.seasonalPct) out.push("seasonal");
  if (f.unitsPerSqMi != null && units >= t.ruralMinUnits && f.unitsPerSqMi < t.ruralUnitsPerSqMi) out.push("rural");
  if (f.singleFamilyPct != null && units >= t.singleFamilyMinUnits && f.singleFamilyPct >= t.singleFamilyPct) out.push("singleFamily");
  return out;
}

/** Order in which local-context paragraphs are preferred when several traits apply. */
export const GEO_TRAIT_PRIORITY: GeoTrait[] = ["coastal", "lakeshore", "seasonal", "multiUnit", "water", "rural", "singleFamily"];

/**
 * Shared Census-derived place facts (server only). See scripts/geo/build-place-facts.ts for the
 * sources and src/lib/website/local-content/geo.ts for how the page copy uses them.
 *
 * The ~0.9 MB file loads lazily on first use into a Map and stays in memory for the life of the
 * server instance — a lookup is a Map.get. No database query, no external request, one copy for
 * every business.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { PlaceFacts } from "@/lib/website/local-content/geo";

export const PLACE_FACTS_FILE = "data/geo/us-place-facts-2026.tsv";

let facts: Map<string, PlaceFacts> | null = null;
let failed = false;

function num(raw: string | undefined): number | null {
  if (raw == null || raw === "") return null;
  const n = Number(raw);
  return Number.isFinite(n) ? n : null;
}

function load(): Map<string, PlaceFacts> | null {
  if (facts || failed) return facts;
  try {
    const text = readFileSync(join(process.cwd(), PLACE_FACTS_FILE), "utf8");
    const map = new Map<string, PlaceFacts>();
    for (const line of text.split("\n")) {
      if (!line || line.startsWith("#")) continue;
      const c = line.split("\t");
      map.set(c[0]!, {
        waterPct: num(c[1]),
        coastMi: num(c[2]),
        coastKind: c[3] === "o" || c[3] === "l" ? c[3] : null,
        housingUnits: num(c[4]),
        singleFamilyPct: num(c[5]),
        multiUnitPct: num(c[6]),
        mobileHomePct: num(c[7]),
        seasonalPct: num(c[8]),
        unitsPerSqMi: num(c[9]),
      });
    }
    facts = map;
  } catch (err) {
    // Missing file (e.g. not traced into a function bundle): pages fall back to city/state copy.
    failed = true;
    console.warn("[place-facts] unavailable:", err instanceof Error ? err.message : err);
  }
  return facts;
}

/** Facts for a Census place GEOID (null for Google-sourced cities or places without data). */
export function placeFacts(geoId: string): PlaceFacts | null {
  if (!/^\d{7}$/.test(geoId)) return null;
  return load()?.get(geoId) ?? null;
}

/** geoId → facts for a list of cities (only those with data). */
export function placeFactsFor(geoIds: Iterable<string>): Record<string, PlaceFacts> {
  const out: Record<string, PlaceFacts> = {};
  for (const id of geoIds) {
    const f = placeFacts(id);
    if (f) out[id] = f;
  }
  return out;
}

/**
 * Local U.S. geography for Service Areas city discovery (server only).
 *
 * Two shared, read-only reference files ship with the app (never per tenant, never sent to the
 * browser in full):
 *   data/us-zcta-centroids-2026.csv  — Census 2026 ZCTA centroids (zip, latitude, longitude). The
 *                                      same file scripts/seed-zip-centroids.ts loads into zip_codes.
 *   data/geo/us-places-2026.tsv      — Census 2026 National Places Gazetteer, normalized by
 *                                      scripts/geo/build-places-index.ts (city/town/CDP names,
 *                                      state, internal point, stable GEOID, unique slug).
 *
 * Both load lazily on first use (~3 MB of text → typed arrays, a few ms) and stay in memory for
 * the life of the server instance. Radius search uses a latitude-sorted index: binary search to
 * the latitude band, a longitude bounding-box check, then the haversine distance. No database
 * queries and no external requests.
 *
 * Accuracy notes surfaced in the UI: ZCTAs approximate USPS ZIP codes (PO-box-only and some new
 * ZIPs are missing), and distances are straight-line from the ZIP's centroid to each place's
 * Census internal point — not driving distance, and not a statement that the place lies inside
 * the ZIP.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { US_STATE_NAMES, normalizePlaceQuery, stateFromQueryToken } from "@/lib/geo/us-states";

export type UsPlace = {
  /** Census place GEOID (7 digits) — the canonical, stable id. */
  geoId: string;
  name: string;
  stateAbbr: string;
  stateName: string;
  lat: number;
  lng: number;
  /** c city · t town · v village · b borough · m municipality · p census-designated place · z/k Puerto Rico */
  kind: string;
  slug: string;
};

export type PlaceResult = UsPlace & {
  /** Straight-line miles from the search point (radius searches only). */
  distanceMi: number | null;
  /** Shown when another place in the same state has the same name ("near Merced"). */
  qualifier: string | null;
};

const KIND_LABEL: Record<string, string> = { c: "city", t: "town", v: "village", b: "borough", m: "municipality", p: "community", z: "town", k: "community" };

type Index = {
  count: number;
  geoIds: string[];
  names: string[];
  /** Lowercased, accent-free names + aliases for matching. */
  keys: string[][];
  states: string[];
  kinds: string[];
  slugs: string[];
  area: Float32Array;
  lat: Float64Array;
  lng: Float64Array;
  /** Row numbers sorted by latitude (radius search). */
  byLat: Uint32Array;
  latSorted: Float64Array;
  /** "name|ST" → rows sharing that display name in one state. */
  sameName: Map<string, number[]>;
  byGeoId: Map<string, number>;
};

let placesIndex: Index | null = null;
let zipIndex: Map<string, [number, number]> | null = null;

function dataPath(...parts: string[]) {
  return join(process.cwd(), "data", ...parts);
}

function loadPlaces(): Index {
  if (placesIndex) return placesIndex;
  const text = readFileSync(dataPath("geo", "us-places-2026.tsv"), "utf8");
  const rows = text.split("\n").filter((l) => l && !l.startsWith("#"));
  const n = rows.length;
  const idx: Index = {
    count: n,
    geoIds: new Array(n),
    names: new Array(n),
    keys: new Array(n),
    states: new Array(n),
    kinds: new Array(n),
    slugs: new Array(n),
    area: new Float32Array(n),
    lat: new Float64Array(n),
    lng: new Float64Array(n),
    byLat: new Uint32Array(n),
    latSorted: new Float64Array(n),
    sameName: new Map(),
    byGeoId: new Map(),
  };
  rows.forEach((line, i) => {
    const [geoid, name, st, lat, lng, kind, area, slug, aliases] = line.split("\t");
    idx.geoIds[i] = geoid!;
    idx.names[i] = name!;
    idx.states[i] = st!;
    idx.kinds[i] = kind!;
    idx.slugs[i] = slug!;
    idx.area[i] = Number(area) || 0;
    idx.lat[i] = Number(lat);
    idx.lng[i] = Number(lng);
    idx.keys[i] = [name!, ...(aliases ? aliases.split(";") : [])].map(normalizePlaceQuery).filter(Boolean);
    idx.byGeoId.set(geoid!, i);
    const k = `${normalizePlaceQuery(name!)}|${st}`;
    const list = idx.sameName.get(k);
    if (list) list.push(i);
    else idx.sameName.set(k, [i]);
  });
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => idx.lat[a]! - idx.lat[b]!);
  order.forEach((row, i) => {
    idx.byLat[i] = row;
    idx.latSorted[i] = idx.lat[row]!;
  });
  placesIndex = idx;
  return idx;
}

function loadZips(): Map<string, [number, number]> {
  if (zipIndex) return zipIndex;
  const lines = readFileSync(dataPath("us-zcta-centroids-2026.csv"), "utf8").trim().split("\n");
  const map = new Map<string, [number, number]>();
  for (const line of lines.slice(1)) {
    const [zip, lat, lng] = line.split(",");
    if (!zip) continue;
    map.set(zip.trim().padStart(5, "0"), [Number(lat), Number(lng)]);
  }
  zipIndex = map;
  return map;
}

const EARTH_MI = 3958.7613;
export function haversineMiles(aLat: number, aLng: number, bLat: number, bLng: number): number {
  const toRad = Math.PI / 180;
  const dLat = (bLat - aLat) * toRad;
  const dLng = (bLng - aLng) * toRad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(aLat * toRad) * Math.cos(bLat * toRad) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_MI * Math.asin(Math.min(1, Math.sqrt(h)));
}

function lowerBound(arr: Float64Array, v: number): number {
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (arr[mid]! < v) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function placeAt(idx: Index, i: number): UsPlace {
  return {
    geoId: idx.geoIds[i]!,
    name: idx.names[i]!,
    stateAbbr: idx.states[i]!,
    stateName: US_STATE_NAMES[idx.states[i]!] ?? idx.states[i]!,
    lat: idx.lat[i]!,
    lng: idx.lng[i]!,
    kind: idx.kinds[i]!,
    slug: idx.slugs[i]!,
  };
}

/** Rows within `radiusMi` of a point (unsorted). */
function rowsWithin(idx: Index, lat: number, lng: number, radiusMi: number): { row: number; d: number }[] {
  const dLat = radiusMi / 69.0;
  const cos = Math.max(0.05, Math.cos((lat * Math.PI) / 180));
  const dLng = radiusMi / (69.17 * cos);
  const out: { row: number; d: number }[] = [];
  for (let k = lowerBound(idx.latSorted, lat - dLat); k < idx.count && idx.latSorted[k]! <= lat + dLat; k++) {
    const row = idx.byLat[k]!;
    let dl = Math.abs(idx.lng[row]! - lng);
    if (dl > 180) dl = 360 - dl;
    if (dl > dLng) continue;
    const d = haversineMiles(lat, lng, idx.lat[row]!, idx.lng[row]!);
    if (d <= radiusMi) out.push({ row, d });
  }
  return out;
}

/** "near Merced" for places sharing a name with another place in the same state. */
function qualifierFor(idx: Index, row: number): string | null {
  const same = idx.sameName.get(`${normalizePlaceQuery(idx.names[row]!)}|${idx.states[row]}`);
  if (!same || same.length < 2) return null;
  const near = rowsWithin(idx, idx.lat[row]!, idx.lng[row]!, 30)
    .filter((r) => r.row !== row && idx.kinds[r.row] === "c" && idx.area[r.row]! >= 5 && idx.names[r.row] !== idx.names[row])
    .sort((a, b) => idx.area[b.row]! / (1 + b.d) - idx.area[a.row]! / (1 + a.d))[0];
  const kind = KIND_LABEL[idx.kinds[row]!] ?? "community";
  return near ? `${kind} near ${idx.names[near.row]}` : kind;
}

function toResult(idx: Index, row: number, distanceMi: number | null): PlaceResult {
  return { ...placeAt(idx, row), distanceMi: distanceMi == null ? null : Math.round(distanceMi * 10) / 10, qualifier: qualifierFor(idx, row) };
}

export function isValidZip(raw: string): boolean {
  return /^\d{5}$/.test(raw);
}

/** ZCTA centroid for a five-digit ZIP (leading zeros kept), or null when the ZIP isn't a ZCTA. */
export function lookupZip(zip: string): { lat: number; lng: number } | null {
  if (!isValidZip(zip)) return null;
  const hit = loadZips().get(zip);
  return hit ? { lat: hit[0], lng: hit[1] } : null;
}

export const SEARCH_RADII = [10, 25, 50, 75, 100] as const;

/** Cities and communities within a radius of a point, nearest first (crosses state lines). */
export function placesNear(lat: number, lng: number, radiusMi: number, limit = 400): { results: PlaceResult[]; total: number } {
  const idx = loadPlaces();
  const hits = rowsWithin(idx, lat, lng, radiusMi).sort((a, b) => a.d - b.d || idx.area[b.row]! - idx.area[a.row]!);
  return { results: hits.slice(0, limit).map((h) => toResult(idx, h.row, h.d)), total: hits.length };
}

/**
 * Direct city search: "pensacola", "Pensacola, FL", "pensacola florida", "st augustine".
 * Ranking: exact name > name prefix > word prefix > contains, then incorporated places, then size.
 */
export function searchPlaces(query: string, limit = 25): PlaceResult[] {
  const idx = loadPlaces();
  const parsed = parsePlaceQuery(query);
  if (!parsed.name || parsed.name.length < 2) return [];
  const q = parsed.name;
  const scored: { row: number; score: number }[] = [];
  for (let i = 0; i < idx.count; i++) {
    if (parsed.state && idx.states[i] !== parsed.state) continue;
    let best = 0;
    for (const key of idx.keys[i]!) {
      let s = 0;
      if (key === q) s = 100;
      else if (key.startsWith(q)) s = 70;
      else if (key.includes(` ${q}`)) s = 45;
      else if (q.length >= 4 && key.includes(q)) s = 20;
      if (s > best) best = s;
    }
    if (!best) continue;
    const kindBoost = idx.kinds[i] === "p" || idx.kinds[i] === "k" ? 0 : 8;
    scored.push({ row: i, score: best + kindBoost + Math.min(12, Math.log2(1 + idx.area[i]!) * 2) });
  }
  scored.sort((a, b) => b.score - a.score || idx.names[a.row]!.localeCompare(idx.names[b.row]!) || idx.states[a.row]!.localeCompare(idx.states[b.row]!));
  return scored.slice(0, limit).map((s) => toResult(idx, s.row, null));
}

export function placeByGeoId(geoId: string): UsPlace | null {
  const idx = loadPlaces();
  const row = idx.byGeoId.get(geoId);
  return row == null ? null : placeAt(idx, row);
}

/** Splits a trailing state ("…, FL" / "… florida") off a city query. */
export function parsePlaceQuery(raw: string): { name: string; state: string | null } {
  const text = raw.trim().slice(0, 80);
  const comma = text.lastIndexOf(",");
  if (comma > 0) {
    const st = stateFromQueryToken(text.slice(comma + 1));
    if (st) return { name: normalizePlaceQuery(text.slice(0, comma)), state: st };
  }
  const norm = normalizePlaceQuery(text);
  const words = norm.split(" ");
  // "pensacola fl", "new york new york", "sioux falls south dakota"
  for (const take of [2, 1]) {
    if (words.length > take) {
      const st = stateFromQueryToken(words.slice(-take).join(" "));
      if (st) return { name: words.slice(0, -take).join(" "), state: st };
    }
  }
  return { name: norm, state: null };
}

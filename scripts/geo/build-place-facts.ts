/**
 * Build the shared place-facts file the Service Area pages read for verified local context
 * (data/geo/us-place-facts-2026.tsv). One row per Census place in data/geo/us-places-2026.tsv.
 * Shared by every business (never copied per tenant); read server-side only.
 *
 * Sources (all public domain, U.S. Census Bureau):
 *   1. 2026 National Places Gazetteer — data/us-places-centroids-2026.txt (already in the repo):
 *      land and water area (ALAND, AWATER) and the internal point.
 *   2. TIGER/Line 2024 Coastline — https://www2.census.gov/geo/tiger/TIGER2024/COASTLINE/tl_2024_us_coastline.zip
 *      Convert once:  npx mapshaper tl_2024_us_coastline.shp -simplify dp 20% keep-shapes \
 *                        -o format=geojson precision=0.0001 coast.geojson
 *      (Atlantic, Pacific, Gulf, Caribbean, Arctic and Great Lakes shorelines; bays and rivers
 *      inside the coastline are not included.)
 *   3. American Community Survey 2020–2024 5-year estimates, table-based summary files
 *      https://www2.census.gov/programs-surveys/acs/summary_file/2024/table-based-SF/data/5YRData/
 *        acsdt5y2024-b25001.dat  Housing units
 *        acsdt5y2024-b25004.dat  Vacancy status (E006 = for seasonal, recreational or occasional use)
 *        acsdt5y2024-b25024.dat  Units in structure (E002 1-unit detached … E006–E009 5+ units, E010 mobile home)
 *
 * Usage:
 *   npx tsx scripts/geo/build-place-facts.ts <coast.geojson> <dir with the three .dat files>
 *
 * Output columns (blank = not available):
 *   geoid  water_pct  coast_mi  coast_kind  units  sfd_pct  multi_pct  mobile_pct  seasonal_pct  units_per_sqmi
 *   coast_kind: o = ocean / Gulf / Caribbean shoreline, l = Great Lakes shoreline. coast_mi is the
 *   straight-line distance from the place's internal point to the nearest shoreline segment, kept
 *   only when ≤ 25 miles. Percentages are whole numbers. Housing columns are left blank for places
 *   with fewer than 100 housing units, where ACS margins of error are too wide to say anything.
 *
 * Limitations: the internal point is one point inside the place, not its whole boundary, so a
 * long, narrow place can touch the coast while its point is a few miles inland. ACS figures are
 * 5-year estimates with margins of error; the page copy only uses broad thresholds
 * (src/lib/geo/place-facts.ts) and never prints the numbers as exact counts.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve, join } from "node:path";

const [coastPath, acsDir] = process.argv.slice(2);
if (!coastPath || !acsDir) {
  console.error("usage: npx tsx scripts/geo/build-place-facts.ts <coast.geojson> <acs dir>");
  process.exit(1);
}

const PLACES = resolve(process.cwd(), "data/geo/us-places-2026.tsv");
const GAZ = resolve(process.cwd(), "data/us-places-centroids-2026.txt");
const OUT = resolve(process.cwd(), "data/geo/us-place-facts-2026.tsv");

// --- Places we index -------------------------------------------------------
const placeRows = readFileSync(PLACES, "utf8")
  .split("\n")
  .filter((l) => l && !l.startsWith("#"))
  .map((l) => l.split("\t"));
const wanted = new Set(placeRows.map((r) => r[0]!));

// --- Gazetteer: area + internal point --------------------------------------
type Gaz = { aland: number; awater: number; landSqmi: number; lat: number; lng: number };
const gaz = new Map<string, Gaz>();
for (const line of readFileSync(GAZ, "utf8").split("\n").slice(1)) {
  const c = line.split("|");
  if (c.length < 13 || !wanted.has(c[1]!)) continue;
  gaz.set(c[1]!, { aland: Number(c[7]), awater: Number(c[8]), landSqmi: Number(c[9]), lat: Number(c[11]), lng: Number(c[12]) });
}

// --- Coastline: segments in a 0.25° grid -----------------------------------
type Seg = [number, number, number, number, "o" | "l"];
const CELL = 0.25;
const grid = new Map<string, Seg[]>();
const cellKey = (x: number, y: number) => `${Math.floor(x / CELL)}:${Math.floor(y / CELL)}`;
const coast = JSON.parse(readFileSync(coastPath, "utf8")) as {
  features: { properties: { NAME?: string }; geometry: { type: string; coordinates: number[][] | number[][][] } }[];
};
for (const f of coast.features) {
  const name = (f.properties.NAME ?? "").toLowerCase();
  const kind: "o" | "l" = /great lakes|lake/.test(name) ? "l" : "o";
  if (!f.geometry) continue;
  const lines = f.geometry.type === "MultiLineString" ? (f.geometry.coordinates as number[][][]) : [f.geometry.coordinates as number[][]];
  for (const line of lines) {
    for (let i = 1; i < line.length; i++) {
      const [x1, y1] = line[i - 1]!;
      const [x2, y2] = line[i]!;
      const seg: Seg = [x1!, y1!, x2!, y2!, kind];
      const keys = new Set([cellKey(x1!, y1!), cellKey(x2!, y2!), cellKey((x1! + x2!) / 2, (y1! + y2!) / 2)]);
      for (const k of keys) {
        const list = grid.get(k);
        if (list) list.push(seg);
        else grid.set(k, [seg]);
      }
    }
  }
}

const MI_PER_DEG_LAT = 69.055;
/** Distance in miles from a point to the nearest shoreline segment within ~0.5° (null if none). */
function nearestCoast(lat: number, lng: number): { mi: number; kind: "o" | "l" } | null {
  const cx = Math.floor(lng / CELL);
  const cy = Math.floor(lat / CELL);
  const kx = Math.cos((lat * Math.PI) / 180) * MI_PER_DEG_LAT;
  let best: { mi: number; kind: "o" | "l" } | null = null;
  for (let dx = -2; dx <= 2; dx++) {
    for (let dy = -2; dy <= 2; dy++) {
      for (const [x1, y1, x2, y2, kind] of grid.get(`${cx + dx}:${cy + dy}`) ?? []) {
        // Local planar approximation in miles (accurate enough at these distances).
        const ax = (x1 - lng) * kx;
        const ay = (y1 - lat) * MI_PER_DEG_LAT;
        const bx = (x2 - lng) * kx;
        const by = (y2 - lat) * MI_PER_DEG_LAT;
        const vx = bx - ax;
        const vy = by - ay;
        const len2 = vx * vx + vy * vy;
        const t = len2 ? Math.max(0, Math.min(1, -(ax * vx + ay * vy) / len2)) : 0;
        const d = Math.hypot(ax + t * vx, ay + t * vy);
        if (!best || d < best.mi) best = { mi: d, kind };
      }
    }
  }
  return best;
}

// --- ACS -------------------------------------------------------------------
function readAcs(file: string, cols: string[]): Map<string, number[]> {
  const text = readFileSync(join(acsDir!, file), "utf8");
  const lines = text.split("\n");
  const header = lines[0]!.split("|");
  const idx = cols.map((c) => header.indexOf(c));
  if (idx.some((i) => i < 0)) throw new Error(`${file}: missing column ${cols[idx.findIndex((i) => i < 0)]}`);
  const out = new Map<string, number[]>();
  for (const line of lines) {
    if (!line.startsWith("1600000US")) continue;
    const c = line.split("|");
    const geoid = c[0]!.slice(9);
    if (!wanted.has(geoid)) continue;
    out.set(geoid, idx.map((i) => Number(c[i]) || 0));
  }
  return out;
}

const units = readAcs("acsdt5y2024-b25001.dat", ["B25001_E001"]);
const vacancy = readAcs("acsdt5y2024-b25004.dat", ["B25004_E006"]);
const structure = readAcs("acsdt5y2024-b25024.dat", [
  "B25024_E001",
  "B25024_E002",
  "B25024_E006",
  "B25024_E007",
  "B25024_E008",
  "B25024_E009",
  "B25024_E010",
]);

const pct = (n: number, d: number) => (d > 0 ? String(Math.round((100 * n) / d)) : "");

const out: string[] = [
  "# Derived from U.S. Census Bureau public-domain data: 2026 Places Gazetteer, TIGER/Line 2024 Coastline, ACS 2020-2024 5-year (B25001, B25004, B25024). Built by scripts/geo/build-place-facts.ts",
  "# geoid\twater_pct\tcoast_mi\tcoast_kind\tunits\tsfd_pct\tmulti_pct\tmobile_pct\tseasonal_pct\tunits_per_sqmi",
];
let coastal = 0;
let withHousing = 0;
for (const r of placeRows) {
  const geoid = r[0]!;
  const g = gaz.get(geoid);
  if (!g) continue;
  const total = g.aland + g.awater;
  const water = total > 0 ? pct(g.awater, total) : "";
  const c = nearestCoast(g.lat, g.lng);
  const coastMi = c && c.mi <= 25 ? c.mi.toFixed(1) : "";
  const coastKind = coastMi ? c!.kind : "";
  if (coastMi) coastal++;
  const u = units.get(geoid)?.[0] ?? 0;
  const s = structure.get(geoid);
  const seasonal = vacancy.get(geoid)?.[0] ?? 0;
  let housing = ["", "", "", "", "", ""];
  if (u >= 100 && s && s[0]! > 0) {
    withHousing++;
    const [tot, sfd, m5, m10, m20, m50, mobile] = s as [number, number, number, number, number, number, number];
    housing = [
      String(u),
      pct(sfd, tot),
      pct(m5 + m10 + m20 + m50, tot),
      pct(mobile, tot),
      pct(seasonal, u),
      g.landSqmi > 0 ? String(Math.round(u / g.landSqmi)) : "",
    ];
  }
  out.push([geoid, water, coastMi, coastKind, ...housing].join("\t"));
}
writeFileSync(OUT, out.join("\n") + "\n");
console.log(`wrote ${out.length - 2} places (${coastal} within 25 mi of a shoreline, ${withHousing} with housing data) → ${OUT}`);

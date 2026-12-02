/**
 * Builds the major-road layer of the Service Areas map (Business Website).
 *
 * Source: U.S. Census Bureau TIGER/Line 2024 "Primary and Secondary Roads" (`tl_2024_{FIPS}_prisecroads`,
 * public domain), one file per state. Only the big roads are kept:
 *   - interstates                         (RTTYP I)
 *   - U.S. highways and other freeways    (RTTYP U, or any limited-access road, MTFCC S1100)
 *   - state highways                      (RTTYP S)
 * Local streets and county roads are never in these files' kept set.
 *
 * One-time prep (build machine only, nothing runs at request time), for each state FIPS/abbr:
 *   curl -LO https://www2.census.gov/geo/tiger/TIGER2024/PRISECROADS/tl_2024_${FIPS}_prisecroads.zip && unzip it
 *   # Regional detail (all three classes):
 *   npx mapshaper tl_2024_${FIPS}_prisecroads.shp \
 *     -filter '(MTFCC=="S1100") || (MTFCC=="S1200" && (RTTYP=="I"||RTTYP=="U"||RTTYP=="S"))' \
 *     -filter-fields FULLNAME,RTTYP,MTFCC -simplify interval=80 -dissolve FULLNAME,RTTYP,MTFCC \
 *     -o DETAIL_DIR/${ST}.json format=geojson precision=0.0001
 *   # Interstates only, coarser, for wide multi-state maps:
 *   npx mapshaper tl_2024_${FIPS}_prisecroads.shp -filter 'MTFCC=="S1100" && RTTYP=="I"' \
 *     -filter-fields FULLNAME,RTTYP,MTFCC -simplify interval=400 -dissolve FULLNAME,RTTYP,MTFCC \
 *     -o COARSE_DIR/${ST}.json format=geojson precision=0.001
 *   npx tsx scripts/geo/build-road-tiles.ts DETAIL_DIR COARSE_DIR
 *
 * Writes:
 *   public/geo/roads/{x}_{y}.json    — interstates + U.S. highways/freeways, 2° tiles (regional maps)
 *   public/geo/roads-s/{x}_{y}.json  — state highways, 2° tiles (closer-in maps only)
 *   public/geo/roads-i/{x}_{y}.json  — interstates only, coarse, 5° tiles (wide maps)
 *   src/lib/website/area-map-roads.ts — which tiles exist
 *
 * Tile format: { r: string[], l: Line[] } where r holds road numbers ("I-10", "US 98", "AL 59") and
 * Line = [class, refIndex (−1 = no badge), lng, lat, dlng, dlat, …] — integers ×10⁴, delta-encoded.
 */
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [DETAIL, COARSE] = process.argv.slice(2);
if (!DETAIL || !COARSE) {
  console.error("usage: tsx scripts/geo/build-road-tiles.ts <detail-dir> <coarse-dir>");
  process.exit(1);
}

type Pos = [number, number];
type Feature = { properties: { FULLNAME: string | null; RTTYP: string | null; MTFCC: string }; geometry: { type: string; coordinates: unknown } | null };

/** 1 = interstate, 2 = U.S. highway / other freeway, 3 = state highway; null = not drawn. */
function roadClass(p: Feature["properties"]): 1 | 2 | 3 | null {
  const name = p.FULLNAME ?? "";
  if (p.RTTYP === "I") return p.MTFCC === "S1100" && !/\b(Bus|Business|Lp)\b/.test(name) ? 1 : 2;
  if (p.RTTYP === "U") return 2;
  if (p.MTFCC === "S1100") return 2;
  if (p.RTTYP === "S") return 3;
  return null;
}

/** The number printed on the road's badge; null for business/alternate/old routes and named roads. */
export function roadRef(name: string | null, rttyp: string | null, state: string): string | null {
  const n = (name ?? "").trim();
  const dir = "(?:[NSEW] )?";
  const tail = "(?: ?[NSEW])?$";
  let m: RegExpMatchArray | null;
  if (rttyp === "I" && (m = n.match(new RegExp(`^${dir}I- ?(?:H-)?(\\d+[A-Z]?)${tail}`)))) return `I-${m[1]}`;
  if (rttyp === "U" && (m = n.match(new RegExp(`^${dir}US (?:Hwy|Rte) (\\d+[A-Z]?)${tail}`)))) return `US ${m[1]}`;
  // State numbers of 1000+ are internal (e.g. Pennsylvania quadrant routes) and never signed.
  if (rttyp === "S" && (m = n.match(new RegExp(`^${dir}State (?:Hwy|Rte|Rd|Route|Highway) (\\d{1,3}[A-Za-z]?)${tail}`)))) return `${state} ${m[1]!.toUpperCase()}`;
  return null;
}

type Tiles = Map<string, { refs: string[]; lines: (number | string)[][]; seen: Set<string> }>;

/** Cuts lines into ~40-point runs and files each run under every tile its bounding box touches. */
function addLines(into: Tiles, size: number, cls: number, ref: string | null, lines: Pos[][], scale: number) {
  for (const line of lines) {
    for (let i = 0; i < line.length - 1; i += 40) {
      const run = line.slice(i, i + 41);
      let w = 180, s = 90, e = -180, n = -90;
      const packed: number[] = [];
      let px = 0, py = 0;
      run.forEach(([lng0, lat], k) => {
        const lng = lng0 > 0 ? lng0 - 360 : lng0;
        const x = Math.round(lng * scale) * (1e4 / scale), y = Math.round(lat * scale) * (1e4 / scale);
        w = Math.min(w, lng); e = Math.max(e, lng); s = Math.min(s, lat); n = Math.max(n, lat);
        packed.push(k ? x - px : x, k ? y - py : y);
        px = x; py = y;
      });
      // Concurrent routes (I-10 / US 90) share geometry: keep the run once, at its biggest class.
      const geo = `${packed[0]},${packed[1]},${packed.length},${packed[packed.length - 2]},${packed[packed.length - 1]}`;
      for (let tx = Math.floor(w / size); tx <= Math.floor(e / size); tx++) {
        for (let ty = Math.floor(s / size); ty <= Math.floor(n / size); ty++) {
          const key = `${tx}_${ty}`;
          const tile = into.get(key) ?? { refs: [], lines: [], seen: new Set<string>() };
          into.set(key, tile);
          if (tile.seen.has(geo)) continue;
          tile.seen.add(geo);
          let refIdx = -1;
          if (ref) {
            refIdx = tile.refs.indexOf(ref);
            if (refIdx < 0) refIdx = tile.refs.push(ref) - 1;
          }
          tile.lines.push([cls, refIdx, ...packed]);
        }
      }
    }
  }
}

function linesOf(f: Feature): Pos[][] {
  if (!f.geometry) return [];
  return (f.geometry.type === "LineString" ? [f.geometry.coordinates] : f.geometry.coordinates) as Pos[][];
}

function readDir(dir: string): [string, Feature[]][] {
  return readdirSync(dir)
    .filter((f) => /^[A-Z]{2}\.json$/.test(f))
    .sort()
    .map((f) => [f.slice(0, 2), (JSON.parse(readFileSync(join(dir, f), "utf8")) as { features?: Feature[] }).features ?? []]); // a state with no kept roads is written without features
}

const main: Tiles = new Map();
const state: Tiles = new Map();
const inter: Tiles = new Map();

for (const [st, features] of readDir(DETAIL)) {
  // Biggest class first, so a run shared by two routes is kept at the bigger one.
  const sorted = features
    .map((f) => ({ f, cls: roadClass(f.properties) }))
    .filter((x): x is { f: Feature; cls: 1 | 2 | 3 } => x.cls !== null)
    .sort((a, b) => a.cls - b.cls);
  for (const { f, cls } of sorted) {
    const ref = roadRef(f.properties.FULLNAME, f.properties.RTTYP, st);
    addLines(cls === 3 ? state : main, 2, cls, ref, linesOf(f), 1e4);
  }
}
for (const [st, features] of readDir(COARSE)) {
  for (const f of features) {
    // Coarse tiles: 3 decimals is ~100 m, plenty for a multi-state map.
    addLines(inter, 5, 1, roadRef(f.properties.FULLNAME, f.properties.RTTYP, st), linesOf(f), 1e3);
  }
}

const ROOT = join(process.cwd(), "public/geo");
function write(dirName: string, tiles: Tiles): string[] {
  const dir = join(ROOT, dirName);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  const keys = [...tiles.keys()].filter((k) => tiles.get(k)!.lines.length).sort();
  for (const k of keys) {
    const t = tiles.get(k)!;
    writeFileSync(join(dir, `${k}.json`), JSON.stringify({ r: t.refs, l: t.lines }));
  }
  return keys;
}
const MAIN = write("roads", main);
const STATE = write("roads-s", state);
const INTER = write("roads-i", inter);

writeFileSync(
  join(process.cwd(), "src/lib/website/area-map-roads.ts"),
  `// Generated by scripts/geo/build-road-tiles.ts — do not edit.
// Census TIGER/Line 2024 primary & secondary roads: interstates, U.S. highways, state highways.
export const ROAD_VERSION = "tl2024-roads-v1";
/** 2° tiles with interstates + U.S. highways/freeways (\`x_y\`, x = floor(lng/2), y = floor(lat/2)). */
export const ROAD_TILES: ReadonlySet<string> = new Set(${JSON.stringify(MAIN)});
/** 2° tiles with state highways. */
export const STATE_ROAD_TILES: ReadonlySet<string> = new Set(${JSON.stringify(STATE)});
/** 5° tiles with interstates only (coarse; for maps wider than the regional layer). */
export const INTERSTATE_TILES: ReadonlySet<string> = new Set(${JSON.stringify(INTER)});
`
);
console.log(`${MAIN.length} road tiles, ${STATE.length} state-road tiles, ${INTER.length} interstate tiles → public/geo`);

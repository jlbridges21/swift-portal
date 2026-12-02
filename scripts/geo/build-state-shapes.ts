/**
 * Builds the land outlines used by the Service Areas map (Business Website).
 *
 * Source: U.S. Census Bureau 2024 Cartographic Boundary File, States, 1:500,000
 * (`cb_2024_us_state_500k`, public domain). Cartographic boundary files are clipped to the
 * shoreline, so drawing the states as "land" also draws the coast, bays and large lakes.
 *
 * One-time prep (build machine only, nothing runs at request time):
 *   curl -LO https://www2.census.gov/geo/tiger/GENZ2024/shp/cb_2024_us_state_500k.zip && unzip it
 *   npx mapshaper cb_2024_us_state_500k.shp -filter-fields STUSPS,NAME \
 *     -simplify interval=120 keep-shapes -filter-islands min-area=1km2 \
 *     -split STUSPS -o OUT_DIR/ format=geojson precision=0.0001
 *   # Alaska is huge at that detail; re-run it coarser:
 *   npx mapshaper cb_2024_us_state_500k.shp -filter 'STUSPS=="AK"' -filter-fields STUSPS,NAME \
 *     -simplify interval=600 keep-shapes -filter-islands min-area=20km2 \
 *     -o OUT_DIR/AK.json format=geojson precision=0.0001 force
 *   # Shared state borders (drawn separately from the coastline):
 *   npx mapshaper cb_2024_us_state_500k.shp -filter '["AK","HI","PR","VI","GU","MP","AS"].indexOf(STUSPS) < 0' \
 *     -simplify interval=120 keep-shapes -innerlines -o OUT_DIR/borders.geojson format=geojson precision=0.0001
 *   # Counties (lines between counties + a label point per county), from cb_2024_us_county_500k:
 *   npx mapshaper cb_2024_us_county_500k.shp -filter '["VI","GU","MP","AS"].indexOf(STUSPS) < 0' \
 *     -simplify interval=150 keep-shapes -innerlines -o OUT_DIR/county-lines.geojson format=geojson precision=0.0001
 *   npx mapshaper cb_2024_us_county_500k.shp -filter '["VI","GU","MP","AS"].indexOf(STUSPS) < 0' \
 *     -points inner -filter-fields NAMELSAD,STUSPS -o OUT_DIR/county-points.geojson format=geojson precision=0.001
 *   npx tsx scripts/geo/build-state-shapes.ts OUT_DIR
 *
 * Writes:
 *   public/geo/states/{ST}.json  — compact outlines (fetched by the map, cached by the CDN)
 *   public/geo/borders/{x}_{y}.json — state borders in 5° tiles (x = floor(lng/5), y = floor(lat/5))
 *   public/geo/counties/{x}_{y}.json — county lines + county names in 2° tiles (x = floor(lng/2)…)
 *   src/lib/website/area-map-states.ts — per-state bounding boxes (decides which files to fetch)
 *
 * Compact format: { a: "AL", n: "Alabama", p: Polygon[] }, Polygon = Ring[], Ring = number[]
 * holding lng/lat pairs as integers ×10⁴, delta-encoded after the first pair.
 */
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SRC = process.argv[2];
if (!SRC) {
  console.error("usage: tsx scripts/geo/build-state-shapes.ts <mapshaper-output-dir>");
  process.exit(1);
}
const OUT = join(process.cwd(), "public/geo/states");
const INDEX = join(process.cwd(), "src/lib/website/area-map-states.ts");
mkdirSync(OUT, { recursive: true });

type Pos = [number, number];
const rows: { abbr: string; name: string; bbox: [number, number, number, number] }[] = [];

for (const file of readdirSync(SRC).filter((f) => /^[A-Z]{2}\.json$/.test(f)).sort()) {
  const fc = JSON.parse(readFileSync(join(SRC, file), "utf8")) as {
    features: { properties: { STUSPS: string; NAME: string }; geometry: { type: string; coordinates: unknown } }[];
  };
  const f = fc.features[0];
  if (!f?.geometry) continue;
  const abbr = f.properties.STUSPS;
  const polys = (f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates) as Pos[][][];
  let w = 180, s = 90, e = -180, n = -90;
  const packed = polys.map((poly) =>
    poly.map((ring) => {
      const out: number[] = [];
      let px = 0, py = 0;
      ring.forEach(([lng, lat], i) => {
        // Antimeridian (Aleutians): keep everything in the western hemisphere.
        const x = Math.round((lng > 0 ? lng - 360 : lng) * 1e4);
        const y = Math.round(lat * 1e4);
        w = Math.min(w, x / 1e4); e = Math.max(e, x / 1e4); s = Math.min(s, y / 1e4); n = Math.max(n, y / 1e4);
        out.push(i ? x - px : x, i ? y - py : y);
        px = x; py = y;
      });
      return out;
    })
  );
  writeFileSync(join(OUT, `${abbr}.json`), JSON.stringify({ a: abbr, n: f.properties.NAME, p: packed }));
  rows.push({ abbr, name: f.properties.NAME, bbox: [w, s, e, n].map((v) => Math.round(v * 100) / 100) as [number, number, number, number] });
}

// Borders → 5° tiles. A line goes in every tile its bounding box touches (a few duplicates are
// cheaper than splitting lines, and the map draws each tile's lines clipped to its view anyway).
const TILE = 5;
const BORDERS = join(OUT, "../borders");
mkdirSync(BORDERS, { recursive: true });
// mapshaper -innerlines writes a GeometryCollection.
const borders = JSON.parse(readFileSync(join(SRC, "borders.geojson"), "utf8")) as {
  geometries: { type: string; coordinates: unknown }[];
};
/** Packs runs of a line into tiles of `size` degrees. */
function tileLines(lines: Pos[][], size: number, into: Map<string, number[][]>) {
  for (const line of lines) {
    for (let i = 0; i < line.length - 1; i += 40) {
      const run = line.slice(i, i + 41);
      let w = 180, s = 90, e = -180, n = -90;
      const out: number[] = [];
      let px = 0, py = 0;
      run.forEach(([lng0, lat], k) => {
        const lng = lng0 > 0 ? lng0 - 360 : lng0;
        const x = Math.round(lng * 1e4), y = Math.round(lat * 1e4);
        w = Math.min(w, lng); e = Math.max(e, lng); s = Math.min(s, lat); n = Math.max(n, lat);
        out.push(k ? x - px : x, k ? y - py : y);
        px = x; py = y;
      });
      for (let tx = Math.floor(w / size); tx <= Math.floor(e / size); tx++) {
        for (let ty = Math.floor(s / size); ty <= Math.floor(n / size); ty++) {
          const key = `${tx}_${ty}`;
          const list = into.get(key) ?? [];
          list.push(out);
          into.set(key, list);
        }
      }
    }
  }
}

const tiles = new Map<string, number[][]>();
for (const g of borders.geometries) {
  const f = { geometry: g };
  const lines = (f.geometry.type === "LineString" ? [f.geometry.coordinates] : f.geometry.coordinates) as Pos[][];
  for (const line of lines) {
    // Long borders are cut into ~40-point runs so each tile carries only nearby pieces.
    for (let i = 0; i < line.length - 1; i += 40) {
      const run = line.slice(i, i + 41);
      let w = 180, s = 90, e = -180, n = -90;
      const out: number[] = [];
      let px = 0, py = 0;
      run.forEach(([lng, lat], k) => {
        const x = Math.round(lng * 1e4), y = Math.round(lat * 1e4);
        w = Math.min(w, lng); e = Math.max(e, lng); s = Math.min(s, lat); n = Math.max(n, lat);
        out.push(k ? x - px : x, k ? y - py : y);
        px = x; py = y;
      });
      for (let tx = Math.floor(w / TILE); tx <= Math.floor(e / TILE); tx++) {
        for (let ty = Math.floor(s / TILE); ty <= Math.floor(n / TILE); ty++) {
          const key = `${tx}_${ty}`;
          tiles.set(key, [...(tiles.get(key) ?? []), out]);
        }
      }
    }
  }
}
for (const [key, lines] of tiles) writeFileSync(join(BORDERS, `${key}.json`), JSON.stringify({ l: lines }));
const BORDER_TILES = [...tiles.keys()].sort();

// Counties → 2° tiles: { l: lines, n: [name, lng×10⁴, lat×10⁴][] } (label at the county's inner point).
const CTILE = 2;
const COUNTIES = join(OUT, "../counties");
mkdirSync(COUNTIES, { recursive: true });
const countyLines = JSON.parse(readFileSync(join(SRC, "county-lines.geojson"), "utf8")) as { geometries: { type: string; coordinates: unknown }[] };
const countyPoints = JSON.parse(readFileSync(join(SRC, "county-points.geojson"), "utf8")) as {
  features: { geometry: { coordinates: Pos }; properties: { NAMELSAD: string } }[];
};
const cLines = new Map<string, number[][]>();
tileLines(
  countyLines.geometries.flatMap((g) => (g.type === "LineString" ? [g.coordinates] : g.coordinates) as Pos[][]),
  CTILE,
  cLines
);
const cNames = new Map<string, [string, number, number][]>();
for (const f of countyPoints.features) {
  const [lng0, lat] = f.geometry.coordinates;
  const lng = lng0 > 0 ? lng0 - 360 : lng0;
  const key = `${Math.floor(lng / CTILE)}_${Math.floor(lat / CTILE)}`;
  const list = cNames.get(key) ?? [];
  list.push([f.properties.NAMELSAD, Math.round(lng * 1e4), Math.round(lat * 1e4)]);
  cNames.set(key, list);
}
const COUNTY_TILES = [...new Set([...cLines.keys(), ...cNames.keys()])].sort();
for (const key of COUNTY_TILES) writeFileSync(join(COUNTIES, `${key}.json`), JSON.stringify({ l: cLines.get(key) ?? [], n: cNames.get(key) ?? [] }));

writeFileSync(
  INDEX,
  `// Generated by scripts/geo/build-state-shapes.ts — do not edit.
// Census 2024 cartographic boundary states (1:500k), bounding boxes [west, south, east, north].
export const STATE_SHAPE_VERSION = "cb2024-500k-v1";
export const STATE_BOUNDS: Record<string, readonly [number, number, number, number]> = {
${rows.map((r) => `  ${r.abbr}: [${r.bbox.join(", ")}],`).join("\n")}
};
/** 5° tiles that have state-border lines (\`x_y\`, x = floor(lng/5), y = floor(lat/5)). */
export const BORDER_TILES: ReadonlySet<string> = new Set(${JSON.stringify(BORDER_TILES)});
/** 2° tiles with county lines/names (\`x_y\`, x = floor(lng/2), y = floor(lat/2)). */
export const COUNTY_TILES: ReadonlySet<string> = new Set(${JSON.stringify(COUNTY_TILES)});
`
);
console.log(`${rows.length} states, ${BORDER_TILES.length} border tiles, ${COUNTY_TILES.length} county tiles → public/geo`);

/**
 * Service Areas map — geometry only (no React, safe on server and client).
 *
 * The map frames the business's cities, projects them with a local equirectangular projection
 * (longitude scaled by cos(mid-latitude) — at regional scale the distortion is well under 1%),
 * and draws land from the Census cartographic boundary outlines in public/geo (see
 * scripts/geo/build-state-shapes.ts). Pin positions depend only on the cities' coordinates, so
 * server and browser render them identically; the land fades in once its outlines load.
 */
import { BORDER_TILES, COUNTY_TILES, STATE_BOUNDS, STATE_SHAPE_VERSION } from "@/lib/website/area-map-states";
import { INTERSTATE_TILES, ROAD_TILES, ROAD_VERSION, STATE_ROAD_TILES } from "@/lib/website/area-map-roads";

export const MAP_W = 1000;
const MILES_PER_DEG_LAT = 69.05;

export type MapPoint = { lat: number; lng: number };

export type MapFrame = {
  /** Projected-x scale (cos of the mid latitude). */
  k: number;
  /** Projected top-left (x = lng·k, y = −lat). */
  x0: number;
  y0: number;
  /** viewBox units per projected degree. */
  scale: number;
  w: number;
  h: number;
  /** Geographic bounds of the frame [west, south, east, north]. */
  bounds: [number, number, number, number];
  /** Frame centre, for the coordinate readout. */
  center: MapPoint;
};

/**
 * A frame around the points: never tighter than ~30 miles, padded so pins and their labels sit
 * inside, with a landscape aspect (1.45–2.2) that reads well above a city directory.
 */
export function frameFor(points: MapPoint[], opts: { minAspect?: number; maxAspect?: number } = {}): MapFrame | null {
  if (!points.length) return null;
  const minAspect = opts.minAspect ?? 1.45;
  const maxAspect = opts.maxAspect ?? 2.2;
  const lats = points.map((p) => p.lat);
  const latMid = (Math.min(...lats) + Math.max(...lats)) / 2;
  const k = Math.cos((latMid * Math.PI) / 180);
  const xs = points.map((p) => p.lng * k);
  const ys = points.map((p) => -p.lat);
  let minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const MIN_SPAN = 0.45; // ≈ 31 miles
  let spanX = Math.max(maxX - minX, MIN_SPAN);
  let spanY = Math.max(maxY - minY, MIN_SPAN * 0.6);
  const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
  // Padding: a quarter of the span each side (room for labels), at least ~6 miles.
  spanX += Math.max(spanX * 0.5, 0.18);
  spanY += Math.max(spanY * 0.55, 0.18);
  const aspect = spanX / spanY;
  if (aspect < minAspect) spanX = spanY * minAspect;
  else if (aspect > maxAspect) spanY = spanX / maxAspect;
  minX = cx - spanX / 2; maxX = cx + spanX / 2; minY = cy - spanY / 2; maxY = cy + spanY / 2;
  const scale = MAP_W / spanX;
  return {
    k,
    x0: minX,
    y0: minY,
    scale,
    w: MAP_W,
    h: Math.round(spanY * scale * 10) / 10,
    bounds: [minX / k, -maxY, maxX / k, -minY],
    center: { lat: -cy, lng: cx / k },
  };
}

export function project(f: MapFrame, lng: number, lat: number): [number, number] {
  return [(lng * f.k - f.x0) * f.scale, (-lat - f.y0) * f.scale];
}

const intersects = (a: readonly number[], b: readonly number[]) => a[0] <= b[2] && a[2] >= b[0] && a[1] <= b[3] && a[3] >= b[1];

/** Margin around the frame for culling (so coastlines run cleanly off the edge). */
function cullBounds(f: MapFrame): [number, number, number, number] {
  const [w, s, e, n] = f.bounds;
  const mx = (e - w) * 0.15, my = (n - s) * 0.15;
  return [w - mx, s - my, e + mx, n + my];
}

export function statesInFrame(f: MapFrame): string[] {
  const b = cullBounds(f);
  return Object.entries(STATE_BOUNDS)
    .filter(([, sb]) => intersects(sb, b))
    .map(([abbr]) => abbr);
}

export function borderTilesInFrame(f: MapFrame): string[] {
  const [w, s, e, n] = cullBounds(f);
  const out: string[] = [];
  for (let x = Math.floor(w / 5); x <= Math.floor(e / 5); x++) {
    for (let y = Math.floor(s / 5); y <= Math.floor(n / 5); y++) {
      const key = `${x}_${y}`;
      if (BORDER_TILES.has(key)) out.push(key);
    }
  }
  return out;
}

/** Straight-line miles across the frame. */
export function milesAcross(f: MapFrame): number {
  return (f.w / f.scale) * MILES_PER_DEG_LAT;
}

/** Counties are drawn on regional maps only; across several states they'd be noise. */
export const COUNTY_LINES_MAX_MILES = 260;
export const COUNTY_NAMES_MAX_MILES = 140;

export function countyTilesInFrame(f: MapFrame): string[] {
  if (milesAcross(f) > COUNTY_LINES_MAX_MILES) return [];
  const [w, s, e, n] = cullBounds(f);
  const out: string[] = [];
  for (let x = Math.floor(w / 2); x <= Math.floor(e / 2); x++) {
    for (let y = Math.floor(s / 2); y <= Math.floor(n / 2); y++) {
      const key = `${x}_${y}`;
      if (COUNTY_TILES.has(key)) out.push(key);
    }
  }
  return out;
}

/**
 * Major roads (Census TIGER primary & secondary roads). Interstates show on every map; U.S.
 * highways on regional maps; state highways only close in, where they're what people navigate by.
 */
export const US_HIGHWAYS_MAX_MILES = 320;
export const STATE_HIGHWAYS_MAX_MILES = 150;

function tilesIn(f: MapFrame, size: number, have: ReadonlySet<string>): string[] {
  const [w, s, e, n] = cullBounds(f);
  const out: string[] = [];
  for (let x = Math.floor(w / size); x <= Math.floor(e / size); x++) {
    for (let y = Math.floor(s / size); y <= Math.floor(n / size); y++) {
      const key = `${x}_${y}`;
      if (have.has(key)) out.push(key);
    }
  }
  return out;
}

/** Road tile URLs for the frame: regional detail when close enough, else coarse interstates. */
export function roadTileUrls(f: MapFrame): string[] {
  const miles = milesAcross(f);
  if (miles > US_HIGHWAYS_MAX_MILES) return tilesIn(f, 5, INTERSTATE_TILES).map((k) => `/geo/roads-i/${k}.json?v=${ROAD_VERSION}`);
  const urls = tilesIn(f, 2, ROAD_TILES).map((k) => `/geo/roads/${k}.json?v=${ROAD_VERSION}`);
  if (miles <= STATE_HIGHWAYS_MAX_MILES) urls.push(...tilesIn(f, 2, STATE_ROAD_TILES).map((k) => `/geo/roads-s/${k}.json?v=${ROAD_VERSION}`));
  return urls;
}

export const stateShapeUrl = (abbr: string) => `/geo/states/${abbr}.json?v=${STATE_SHAPE_VERSION}`;
export const borderTileUrl = (key: string) => `/geo/borders/${key}.json?v=${STATE_SHAPE_VERSION}`;
export const countyTileUrl = (key: string) => `/geo/counties/${key}.json?v=${STATE_SHAPE_VERSION}`;

/**
 * One packed ring/line (integers ×10⁴, delta-encoded) → an SVG path segment in frame units.
 * Points closer than ~0.7 units to the last kept point are dropped (invisible at any size the
 * map is drawn), and pieces entirely outside the culling box are skipped.
 */
export function packedToPath(f: MapFrame, packed: number[], close: boolean): string {
  const [cw, cs, ce, cn] = cullBounds(f);
  let x = 0, y = 0;
  let minLng = 180, maxLng = -180, minLat = 90, maxLat = -90;
  const pts: number[] = [];
  for (let i = 0; i < packed.length; i += 2) {
    x = i ? x + packed[i]! : packed[i]!;
    y = i ? y + packed[i + 1]! : packed[i + 1]!;
    const lng = x / 1e4, lat = y / 1e4;
    if (lng < minLng) minLng = lng;
    if (lng > maxLng) maxLng = lng;
    if (lat < minLat) minLat = lat;
    if (lat > maxLat) maxLat = lat;
    pts.push(lng, lat);
  }
  if (maxLng < cw || minLng > ce || maxLat < cs || minLat > cn) return "";
  let d = "";
  let lx = Infinity, ly = Infinity;
  const last = pts.length - 2;
  for (let i = 0; i < pts.length; i += 2) {
    const [px, py] = project(f, pts[i]!, pts[i + 1]!);
    if (i && i !== last && (px - lx) ** 2 + (py - ly) ** 2 < 0.5) continue;
    d += `${d ? "L" : "M"}${px.toFixed(1)} ${py.toFixed(1)}`;
    lx = px; ly = py;
  }
  return close && d ? `${d}Z` : d;
}

/** Road tile: badge numbers, and lines as [class (1 interstate, 2 U.S. hwy, 3 state hwy), ref index or −1, …packed]. */
export type RoadTile = { r: string[]; l: number[][] };
export type RoadClass = 1 | 2 | 3;
export type RoadPaths = Record<RoadClass, string>;

/** One SVG path per road class (drawn under → over: state, U.S., interstate). */
export function roadPaths(f: MapFrame, tiles: RoadTile[]): RoadPaths {
  const d: RoadPaths = { 1: "", 2: "", 3: "" };
  const seen = new Set<string>();
  for (const t of tiles) {
    for (const line of t.l) {
      const cls = line[0] as RoadClass;
      const key = `${cls}|${line[2]},${line[3]},${line.length}`; // a run is filed in each tile it touches
      if (seen.has(key)) continue;
      seen.add(key);
      d[cls] += packedToPath(f, line.slice(2), false);
    }
  }
  return d;
}

export type RoadBadge = { ref: string; cls: RoadClass; x: number; y: number };

/**
 * Where to print road numbers ("I-10", "US 98", "AL 59"): one badge per road, biggest roads and
 * longest-in-view first, each on the road itself at the spot farthest from the pins, other badges
 * and the given obstacles. Roads with no room are left unlabelled.
 */
export function roadBadges(
  f: MapFrame,
  tiles: RoadTile[],
  pins: [number, number][],
  opts: { max?: number; avoid?: [number, number][] } = {}
): RoadBadge[] {
  const max = opts.max ?? Math.max(3, Math.min(7, Math.round((f.w / f.h) * 3)));
  const inside = (x: number, y: number) =>
    x > f.w * 0.08 && x < f.w * 0.92 && y > f.h * 0.14 && y < f.h * 0.84 && !(x > f.w * 0.72 && y < f.h * 0.38); // locator corner
  type Road = { ref: string; cls: RoadClass; pts: [number, number][]; len: number };
  const roads = new Map<string, Road>();
  for (const t of tiles) {
    for (const line of t.l) {
      const ref = line[1]! >= 0 ? t.r[line[1]!] : undefined;
      if (!ref) continue;
      const cls = line[0] as RoadClass;
      const road = roads.get(ref) ?? { ref, cls, pts: [], len: 0 };
      roads.set(ref, road);
      road.cls = Math.min(road.cls, cls) as RoadClass;
      let x = 0, y = 0, lx = NaN, ly = NaN;
      for (let i = 2; i < line.length; i += 2) {
        x = i === 2 ? line[i]! : x + line[i]!;
        y = i === 2 ? line[i + 1]! : y + line[i + 1]!;
        const [px, py] = project(f, x / 1e4, y / 1e4);
        if (!inside(px, py)) {
          lx = NaN;
          continue;
        }
        if (!Number.isNaN(lx)) road.len += Math.hypot(px - lx, py - ly);
        lx = px; ly = py;
        const last = road.pts[road.pts.length - 1];
        if (!last || Math.hypot(px - last[0], py - last[1]) > 18) road.pts.push([px, py]);
      }
    }
  }
  const clear = f.w * 0.07;
  const nearPin = (x: number, y: number) => pins.some(([px, py]) => Math.abs(px - x) < clear * 1.5 && Math.abs(py - y) < clear * 0.42);
  const placed: RoadBadge[] = [];
  const others = (): [number, number][] => [...placed.map((b): [number, number] => [b.x, b.y]), ...(opts.avoid ?? [])];
  const minGap = f.w * 0.11;
  const ordered = [...roads.values()].filter((r) => r.len > f.w * 0.06).sort((a, b) => a.cls - b.cls || b.len - a.len);
  for (const road of ordered) {
    if (placed.length >= max) break;
    let best: [number, number] | null = null;
    let bestScore = -Infinity;
    const taken = others();
    for (const [x, y] of road.pts) {
      if (nearPin(x, y)) continue;
      const dOther = taken.length ? Math.min(...taken.map(([ox, oy]) => Math.hypot((ox - x) * 0.6, oy - y))) : Infinity;
      if (dOther < minGap * 0.6) continue;
      const dPin = pins.length ? Math.min(...pins.map(([px, py]) => Math.hypot(px - x, py - y))) : f.w;
      const score = Math.min(dPin, dOther) - Math.abs(x - f.w / 2) * 0.05;
      if (score > bestScore) {
        bestScore = score;
        best = [x, y];
      }
    }
    if (best) placed.push({ ref: road.ref, cls: road.cls, x: best[0], y: best[1] });
  }
  return placed;
}

export type StateShape = { a: string; n: string; p: number[][][] };
export type BorderTile = { l: number[][] };
/** County tile: lines plus [name, lng×10⁴, lat×10⁴] label points. */
export type CountyTile = { l: number[][]; n: [string, number, number][] };

export function landPath(f: MapFrame, states: StateShape[]): string {
  return states.map((s) => s.p.map((poly) => poly.map((ring) => packedToPath(f, ring, true)).join("")).join("")).join("");
}

export function bordersPath(f: MapFrame, tiles: BorderTile[]): string {
  const seen = new Set<string>();
  let d = "";
  for (const t of tiles) {
    for (const line of t.l) {
      const key = `${line[0]},${line[1]},${line.length}`; // a run appears in each tile it touches
      if (seen.has(key)) continue;
      seen.add(key);
      d += packedToPath(f, line, false);
    }
  }
  return d;
}

/** A round scale-bar length (miles) about a sixth of the map wide, and its width in %. */
export function scaleBar(f: MapFrame): { miles: number; pct: number } {
  const milesAcross = (f.w / f.scale) * MILES_PER_DEG_LAT; // projected x is in latitude-degrees
  const target = milesAcross / 6;
  const steps = [1, 2, 5, 10, 15, 20, 25, 50, 75, 100, 150, 200, 250, 500];
  const miles = steps.reduce((best, s) => (Math.abs(s - target) < Math.abs(best - target) ? s : best), steps[0]!);
  return { miles, pct: (miles / milesAcross) * 100 };
}

/** Graticule lines (latitude/longitude) at a round step, 3–8 lines across the frame. */
export function graticule(f: MapFrame): { x: number[]; y: number[]; step: number } {
  const [w, s, e, n] = f.bounds;
  const span = Math.max(n - s, (e - w) * f.k);
  const step = [0.1, 0.25, 0.5, 1, 2, 5, 10].find((st) => span / st <= 6) ?? 10;
  const x: number[] = [], y: number[] = [];
  for (let lng = Math.ceil(w / step) * step; lng <= e; lng += step) x.push(project(f, lng, 0)[0]);
  for (let lat = Math.ceil(s / step) * step; lat <= n; lat += step) y.push(project(f, 0, lat)[1]);
  return { x, y, step };
}

/**
 * County names to print: inside the frame (clear of the edges and corner details) and away from
 * the pins, so they read as background geography rather than competing with the cities.
 */
export function countyLabels(f: MapFrame, tiles: CountyTile[], pins: [number, number][]): { name: string; x: number; y: number }[] {
  if (milesAcross(f) > COUNTY_NAMES_MAX_MILES) return [];
  const clear = f.w * 0.07;
  const out: { name: string; x: number; y: number }[] = [];
  const seen = new Set<string>();
  for (const t of tiles) {
    for (const [name, lng, lat] of t.n) {
      const key = `${name}|${lng}|${lat}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const [x, y] = project(f, lng / 1e4, lat / 1e4);
      if (x < f.w * 0.1 || x > f.w * 0.9 || y < f.h * 0.12 || y > f.h * 0.86) continue;
      // Clear of each pin and the label beside it (labels run ~110 units either side).
      if (pins.some(([px, py]) => Math.abs(px - x) < clear * 1.5 && Math.abs(py - y) < clear * 0.42)) continue;
      out.push({ name, x, y });
    }
  }
  return out;
}

/**
 * The shaded "area we serve": the convex hull of the pins, drawn with a thick round stroke of the
 * same colour so it becomes a smooth rounded shape around them (works for one or two pins too).
 * Radius ≈ 7 miles, kept within a sensible on-screen range.
 */
export function coverage(f: MapFrame, pins: [number, number][]): { d: string; r: number } | null {
  if (!pins.length) return null;
  const pts = [...pins].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: number[], a: number[], b: number[]) => (a[0]! - o[0]!) * (b[1]! - o[1]!) - (a[1]! - o[1]!) * (b[0]! - o[0]!);
  const lower: [number, number][] = [];
  for (const p of pts) {
    while (lower.length >= 2 && cross(lower[lower.length - 2]!, lower[lower.length - 1]!, p) <= 0) lower.pop();
    lower.push(p);
  }
  const upper: [number, number][] = [];
  for (const p of [...pts].reverse()) {
    while (upper.length >= 2 && cross(upper[upper.length - 2]!, upper[upper.length - 1]!, p) <= 0) upper.pop();
    upper.push(p);
  }
  const hull = [...lower.slice(0, -1), ...upper.slice(0, -1)];
  const ring = hull.length ? hull : [pts[0]!];
  const d = ring.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("") + (ring.length > 2 ? "Z" : ring.length === 1 ? `L${ring[0]![0].toFixed(1)} ${ring[0]![1].toFixed(1)}` : "");
  const r = Math.min(Math.max((7 / MILES_PER_DEG_LAT) * f.scale, 22), 70);
  return { d, r };
}

/** A plain fitted frame around geographic bounds (the locator inset). */
export function frameForBounds(b: readonly [number, number, number, number], w = 200): MapFrame {
  const [west, south, east, north] = b;
  const k = Math.cos((((south + north) / 2) * Math.PI) / 180);
  const spanX = (east - west) * k * 1.08;
  const spanY = (north - south) * 1.08;
  const cx = ((west + east) / 2) * k, cy = -(south + north) / 2;
  const scale = w / spanX;
  return {
    k,
    x0: cx - spanX / 2,
    y0: cy - spanY / 2,
    scale,
    w,
    h: Math.round(spanY * scale * 10) / 10,
    bounds: [west, south, east, north],
    center: { lat: -cy, lng: cx / k },
  };
}

/** Bounds covering the given states (for the inset). */
export function boundsOfStates(abbrs: string[]): [number, number, number, number] | null {
  const bs = abbrs.map((a) => STATE_BOUNDS[a]).filter((b): b is readonly [number, number, number, number] => Boolean(b));
  if (!bs.length) return null;
  return [Math.min(...bs.map((b) => b[0])), Math.min(...bs.map((b) => b[1])), Math.max(...bs.map((b) => b[2])), Math.max(...bs.map((b) => b[3]))];
}

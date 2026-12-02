/**
 * Normalize the 2026 Census National Places Gazetteer into the compact index the Service Areas
 * city search reads at runtime (data/geo/us-places-2026.tsv).
 *
 * Source (public domain, U.S. Census Bureau):
 *   https://www.census.gov/geographies/reference-files/time-series/geo/gazetteer-files.html
 *   2026_Gaz_place_national.zip → saved as data/us-places-centroids-2026.txt (pipe-delimited)
 *
 * What it does:
 *   - Keeps the stable 7-digit place GEOID (state FIPS + place FIPS) as the canonical id.
 *   - Turns Census names into what people say: "Abbeville city" → "Abbeville",
 *     "Nashville-Davidson metropolitan government (balance)" → "Nashville", "Urban Honolulu" → "Honolulu".
 *   - Keeps the legal kind (city, town, village, borough, CDP…) so identical names in one state
 *     stay distinguishable, and assigns every place a unique URL slug ("gulf-shores-al").
 *   - Keeps alternate names from parentheses ("San Buenaventura (Ventura)") as search aliases.
 *
 * Re-run after downloading a newer Gazetteer (update SOURCE/OUT names below):
 *   npx tsx scripts/geo/build-places-index.ts
 * The output is deterministic for a given input file. Existing service-area pages are not affected
 * by a rebuild: each page stores its own name, slug and coordinates when it is created.
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";

const SOURCE = resolve(process.cwd(), "data/us-places-centroids-2026.txt");
const OUT = resolve(process.cwd(), "data/geo/us-places-2026.tsv");

/** Census LSAD code → our kind letter. Kinds drive disambiguation labels only. */
const KIND_BY_LSAD: Record<string, string> = {
  "25": "c", // city
  "43": "t", // town
  "47": "v", // village
  "21": "b", // borough
  "57": "p", // census designated place
  "37": "m", // municipality
  "53": "c", // city and borough (AK)
  "62": "z", // zona urbana (PR)
  "55": "k", // comunidad (PR)
  "00": "c", // consolidated city balance / independent
  UG: "c",
  CG: "c",
  UC: "c",
  MG: "c",
  CN: "c", // corporation (WV)
};

/** Census name suffixes (longest first). */
const SUFFIXES = [
  " consolidated government (balance)",
  " unified government (balance)",
  " metropolitan government (balance)",
  " metro government (balance)",
  " consolidated government",
  " unified government",
  " metropolitan government",
  " city and borough",
  " urban county",
  " zona urbana",
  " comunidad",
  " municipality",
  " corporation",
  " (balance)",
  " borough",
  " village",
  " city",
  " town",
  " CDP",
];

/** Well-known common names where the legal name isn't what anyone searches for. */
const DISPLAY_OVERRIDES: Record<string, string> = {
  "Nashville-Davidson": "Nashville",
  "Louisville/Jefferson County": "Louisville",
  "Athens-Clarke County": "Athens",
  "Augusta-Richmond County": "Augusta",
  "Macon-Bibb County": "Macon",
  "Lexington-Fayette": "Lexington",
  "Urban Honolulu": "Honolulu",
  "Butte-Silver Bow": "Butte",
  "Anaconda-Deer Lodge County": "Anaconda",
  "San Buenaventura (Ventura)": "Ventura",
  "El Paso de Robles (Paso Robles)": "Paso Robles",
  "Hartsville/Trousdale County": "Hartsville",
  "Lynchburg, Moore County": "Lynchburg",
};

const KIND_RANK: Record<string, number> = { c: 0, t: 1, v: 2, b: 3, m: 4, z: 5, p: 6, k: 7 };
const KIND_SLUG: Record<string, string> = { c: "city", t: "town", v: "village", b: "borough", m: "municipality", z: "pueblo", p: "cdp", k: "comunidad" };

function stripSuffix(name: string): string {
  for (const s of SUFFIXES) if (name.endsWith(s)) return name.slice(0, -s.length).trim();
  return name.trim();
}

function slugify(raw: string): string {
  return raw
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ")
    .replace(/['’.]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

type Place = { geoid: string; name: string; aliases: string[]; st: string; lat: number; lng: number; kind: string; area: number; slug: string };

function main() {
  const lines = readFileSync(SOURCE, "utf8").replace(/\r/g, "").trim().split("\n");
  const header = lines[0]!.split("|");
  const col = (n: string) => {
    const i = header.indexOf(n);
    if (i < 0) throw new Error(`Missing column ${n} in ${SOURCE}`);
    return i;
  };
  const iSt = col("USPS"), iGeo = col("GEOID"), iName = col("NAME"), iLsad = col("LSAD"), iLand = col("ALAND_SQMI"), iLat = col("INTPTLAT"), iLng = col("INTPTLONG");

  const places: Place[] = [];
  const unknownLsad = new Map<string, number>();
  for (const line of lines.slice(1)) {
    if (!line.trim()) continue;
    const c = line.split("|");
    const geoid = c[iGeo]!.trim();
    const st = c[iSt]!.trim();
    const lsad = c[iLsad]!.trim();
    const lat = Number(c[iLat]);
    const lng = Number(c[iLng]);
    if (!/^\d{7}$/.test(geoid) || !/^[A-Z]{2}$/.test(st) || !Number.isFinite(lat) || !Number.isFinite(lng)) throw new Error(`Bad row: ${line}`);
    const kind = KIND_BY_LSAD[lsad];
    if (!kind) unknownLsad.set(lsad, (unknownLsad.get(lsad) ?? 0) + 1);
    const legal = stripSuffix(c[iName]!.trim());
    let name = DISPLAY_OVERRIDES[legal] ?? legal;
    const aliases: string[] = [];
    const paren = name.match(/^(.*?)\s*\(([^)]+)\)$/);
    if (paren) {
      name = paren[1]!.trim();
      aliases.push(paren[2]!.trim());
    }
    const legalPlain = legal.replace(/\s*\([^)]*\)$/, "");
    if (name !== legalPlain && !aliases.includes(legalPlain)) aliases.push(legalPlain);
    if (name.startsWith("Village of ")) aliases.push(name.slice("Village of ".length));
    places.push({ geoid, name, aliases, st, lat: Math.round(lat * 1e5) / 1e5, lng: Math.round(lng * 1e5) / 1e5, kind: kind ?? "p", area: Math.round(Number(c[iLand]) * 10) / 10 || 0, slug: "" });
  }
  if (unknownLsad.size) console.warn("Unmapped LSAD codes (treated as CDP):", Object.fromEntries(unknownLsad));

  // Unique slugs: the most "primary" place (incorporated first, then larger area) keeps the plain
  // slug; same-name places in the same state get the kind appended, then the GEOID.
  const groups = new Map<string, Place[]>();
  for (const p of places) {
    const base = `${slugify(p.name)}-${p.st.toLowerCase()}`;
    (groups.get(base) ?? groups.set(base, []).get(base)!).push(p);
  }
  const used = new Set<string>();
  let dupGroups = 0;
  for (const [base, group] of groups) {
    group.sort((a, b) => (KIND_RANK[a.kind] ?? 9) - (KIND_RANK[b.kind] ?? 9) || b.area - a.area || a.geoid.localeCompare(b.geoid));
    if (group.length > 1) dupGroups++;
    group.forEach((p, i) => {
      let slug = i === 0 ? base : `${base}-${KIND_SLUG[p.kind] ?? "place"}`;
      if (used.has(slug)) slug = `${base}-${p.geoid}`;
      used.add(slug);
      p.slug = slug;
    });
  }

  places.sort((a, b) => a.geoid.localeCompare(b.geoid));
  const out = [
    "# U.S. Census Bureau 2026 National Places Gazetteer (public domain), normalized by scripts/geo/build-places-index.ts",
    "# geoid\tname\tstate\tlat\tlng\tkind\tland_sqmi\tslug\taliases",
    ...places.map((p) => [p.geoid, p.name, p.st, p.lat, p.lng, p.kind, p.area, p.slug, p.aliases.join(";")].join("\t")),
  ].join("\n");
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, `${out}\n`);
  console.log(`places ${places.length} · same-name groups in one state ${dupGroups} · wrote ${OUT} (${(out.length / 1024).toFixed(0)} KB)`);
}

main();

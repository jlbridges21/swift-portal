/** U.S. state / territory names and query normalization (client-safe, no data files). */

export const US_STATE_NAMES: Record<string, string> = {
  AL: "Alabama",
  AK: "Alaska",
  AZ: "Arizona",
  AR: "Arkansas",
  CA: "California",
  CO: "Colorado",
  CT: "Connecticut",
  DE: "Delaware",
  DC: "District of Columbia",
  FL: "Florida",
  GA: "Georgia",
  HI: "Hawaii",
  ID: "Idaho",
  IL: "Illinois",
  IN: "Indiana",
  IA: "Iowa",
  KS: "Kansas",
  KY: "Kentucky",
  LA: "Louisiana",
  ME: "Maine",
  MD: "Maryland",
  MA: "Massachusetts",
  MI: "Michigan",
  MN: "Minnesota",
  MS: "Mississippi",
  MO: "Missouri",
  MT: "Montana",
  NE: "Nebraska",
  NV: "Nevada",
  NH: "New Hampshire",
  NJ: "New Jersey",
  NM: "New Mexico",
  NY: "New York",
  NC: "North Carolina",
  ND: "North Dakota",
  OH: "Ohio",
  OK: "Oklahoma",
  OR: "Oregon",
  PA: "Pennsylvania",
  PR: "Puerto Rico",
  RI: "Rhode Island",
  SC: "South Carolina",
  SD: "South Dakota",
  TN: "Tennessee",
  TX: "Texas",
  UT: "Utah",
  VT: "Vermont",
  VA: "Virginia",
  WA: "Washington",
  WV: "West Virginia",
  WI: "Wisconsin",
  WY: "Wyoming",
};

const NAME_TO_ABBR = new Map(Object.entries(US_STATE_NAMES).map(([abbr, name]) => [name.toLowerCase(), abbr]));

export function isUsStateAbbr(v: unknown): v is string {
  return typeof v === "string" && Object.prototype.hasOwnProperty.call(US_STATE_NAMES, v);
}

/** "FL", "fl", "Florida", "florida" → "FL". */
export function stateFromQueryToken(raw: string): string | null {
  const t = raw.trim().replace(/\.$/, "");
  if (!t) return null;
  const up = t.toUpperCase();
  if (up.length === 2 && isUsStateAbbr(up)) return up;
  return NAME_TO_ABBR.get(t.toLowerCase()) ?? null;
}

/** Lowercase, accent-free, punctuation-light form used on both sides of a city match. */
export function normalizePlaceQuery(raw: string): string {
  return raw
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .map((w) => (w === "saint" ? "st" : w === "mount" ? "mt" : w === "fort" ? "ft" : w === "sainte" ? "ste" : w))
    .join(" ");
}

/**
 * Sunset, twilight and "photo light" times for a place and date. Pure functions, no React.
 *
 * Solar position follows NOAA's Solar Calculator (Global Monitoring Laboratory), which is
 * based on Jean Meeus, "Astronomical Algorithms":
 *   https://gml.noaa.gov/grad/solcalc/
 *   https://gml.noaa.gov/grad/solcalc/calcdetails.html  (the equations used below)
 * NOAA states its results are accurate to about a minute for latitudes between +/- 72 degrees.
 *
 * Definitions:
 * - Sunset: the sun's upper edge touches the horizon, using NOAA's standard 0.833 degree
 *   correction for atmospheric refraction and the sun's radius (zenith 90.833 degrees).
 * - Civil twilight ends when the sun's center is 6 degrees below the horizon; nautical
 *   twilight ends at 12 degrees (standard astronomical definitions, as used by NOAA and USNO).
 * - Golden hour (sun about 6 degrees above the horizon down to sunset) and blue hour (sun
 *   about 4 to 8 degrees below the horizon) are photography conventions, not official terms.
 *
 * Elevation, terrain and local weather are ignored: like NOAA and USNO, times are for a
 * level horizon at sea level.
 */

const RAD = Math.PI / 180;
const DEG = 180 / Math.PI;
const MS_PER_DAY = 86_400_000;

/** Sun altitudes (degrees, center of the sun) for each event. */
export const ALTITUDE = {
  goldenStart: 6,
  sunset: -0.833,
  blueStart: -4,
  civil: -6,
  blueEnd: -8,
  nautical: -12,
} as const;

export type EventResult =
  | { kind: "time"; utcMs: number }
  /** The sun stays above this altitude all day (e.g. midnight sun, or white nights for twilight). */
  | { kind: "always-above" }
  /** The sun never climbs to this altitude (e.g. polar night). */
  | { kind: "always-below" };

type SolarParams = { declination: number; eqTimeMin: number };

/** Julian day for a UTC timestamp. */
export function julianDay(utcMs: number): number {
  return utcMs / MS_PER_DAY + 2440587.5;
}

/** NOAA spreadsheet equations: sun declination (degrees) and equation of time (minutes). */
export function solarParams(utcMs: number): SolarParams {
  const T = (julianDay(utcMs) - 2451545) / 36525;
  const L0 = (((280.46646 + T * (36000.76983 + T * 0.0003032)) % 360) + 360) % 360;
  const M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
  const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
  const C =
    Math.sin(M * RAD) * (1.914602 - T * (0.004817 + 0.000014 * T)) + Math.sin(2 * M * RAD) * (0.019993 - 0.000101 * T) + Math.sin(3 * M * RAD) * 0.000289;
  const trueLong = L0 + C;
  const omega = 125.04 - 1934.136 * T;
  const appLong = trueLong - 0.00569 - 0.00478 * Math.sin(omega * RAD);
  const meanObliq = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60;
  const obliq = meanObliq + 0.00256 * Math.cos(omega * RAD);
  const declination = Math.asin(Math.sin(obliq * RAD) * Math.sin(appLong * RAD)) * DEG;
  const y = Math.tan((obliq / 2) * RAD) ** 2;
  const eqTimeMin =
    4 *
    DEG *
    (y * Math.sin(2 * L0 * RAD) -
      2 * e * Math.sin(M * RAD) +
      4 * e * y * Math.sin(M * RAD) * Math.cos(2 * L0 * RAD) -
      0.5 * y * y * Math.sin(4 * L0 * RAD) -
      1.25 * e * e * Math.sin(2 * M * RAD));
  return { declination, eqTimeMin };
}

/** UTC instant of local solar noon closest to the given calendar date at this longitude. */
function solarNoonUtc(dateUtcMidnight: number, lng: number): number {
  let noon = dateUtcMidnight + (720 - 4 * lng) * 60_000;
  for (let i = 0; i < 2; i++) noon = dateUtcMidnight + (720 - 4 * lng - solarParams(noon).eqTimeMin) * 60_000;
  return noon;
}

/**
 * When the sun's center crosses `altitude` degrees on the given calendar date, in the evening
 * ("set") or morning ("rise"). `date` is "YYYY-MM-DD" (the local calendar date of the place);
 * `lng` is degrees east (negative in the US). Iterates the NOAA equations at the event time.
 */
export function sunEvent(date: string, lat: number, lng: number, altitude: number, direction: "rise" | "set"): EventResult {
  const day = parseIsoDate(date);
  if (day === null) throw new Error(`Invalid date: ${date}`);
  // Keep away from the exact poles, where the hour-angle formula divides by zero.
  const phi = Math.max(-89.99, Math.min(89.99, lat)) * RAD;
  const zenith = (90 - altitude) * RAD;
  const sign = direction === "set" ? 1 : -1;

  let t = solarNoonUtc(day, lng);
  let result: EventResult = { kind: "time", utcMs: t };
  for (let i = 0; i < 4; i++) {
    const { declination, eqTimeMin } = solarParams(t);
    const d = declination * RAD;
    const cosH = Math.cos(zenith) / (Math.cos(phi) * Math.cos(d)) - Math.tan(phi) * Math.tan(d);
    if (cosH > 1) return { kind: "always-below" };
    if (cosH < -1) return { kind: "always-above" };
    const H = Math.acos(cosH) * DEG;
    const minutes = 720 - 4 * (lng - sign * H) - eqTimeMin;
    t = day + minutes * 60_000;
    result = { kind: "time", utcMs: t };
  }
  return result;
}

/** Sun altitude (degrees, refraction ignored) at an instant. Used to sanity-check events. */
export function sunAltitude(utcMs: number, lat: number, lng: number): number {
  const { declination, eqTimeMin } = solarParams(utcMs);
  const minutesUtc = (((utcMs % MS_PER_DAY) + MS_PER_DAY) % MS_PER_DAY) / 60_000;
  const trueSolarMin = (((minutesUtc + eqTimeMin + 4 * lng) % 1440) + 1440) % 1440;
  const hourAngle = trueSolarMin / 4 - 180;
  const cosZ = Math.sin(lat * RAD) * Math.sin(declination * RAD) + Math.cos(lat * RAD) * Math.cos(declination * RAD) * Math.cos(hourAngle * RAD);
  return 90 - Math.acos(Math.max(-1, Math.min(1, cosZ))) * DEG;
}

export type TwilightPlan = {
  date: string;
  lat: number;
  lng: number;
  timeZone: string;
  sunset: EventResult;
  goldenStart: EventResult;
  blueStart: EventResult;
  civilEnd: EventResult;
  blueEnd: EventResult;
  nauticalEnd: EventResult;
  /** Morning mirror image, for dawn twilight shoots. */
  morning: { nauticalStart: EventResult; civilStart: EventResult; blueStart: EventResult; blueEnd: EventResult; sunrise: EventResult; goldenEnd: EventResult };
  /** Minutes from sunset to the end of civil twilight, when both happen. */
  civilMinutes: number | null;
};

export function twilightPlan(input: { date: string; lat: number; lng: number; timeZone: string }): TwilightPlan {
  const { date, lat, lng, timeZone } = input;
  const ev = (alt: number, dir: "rise" | "set") => sunEvent(date, lat, lng, alt, dir);
  const sunset = ev(ALTITUDE.sunset, "set");
  const civilEnd = ev(ALTITUDE.civil, "set");
  return {
    date,
    lat,
    lng,
    timeZone,
    sunset,
    goldenStart: ev(ALTITUDE.goldenStart, "set"),
    blueStart: ev(ALTITUDE.blueStart, "set"),
    civilEnd,
    blueEnd: ev(ALTITUDE.blueEnd, "set"),
    nauticalEnd: ev(ALTITUDE.nautical, "set"),
    morning: {
      nauticalStart: ev(ALTITUDE.nautical, "rise"),
      civilStart: ev(ALTITUDE.civil, "rise"),
      blueStart: ev(ALTITUDE.blueEnd, "rise"),
      blueEnd: ev(ALTITUDE.blueStart, "rise"),
      sunrise: ev(ALTITUDE.sunset, "rise"),
      goldenEnd: ev(ALTITUDE.goldenStart, "rise"),
    },
    civilMinutes: sunset.kind === "time" && civilEnd.kind === "time" ? Math.round((civilEnd.utcMs - sunset.utcMs) / 60_000) : null,
  };
}

/** Shift an event by whole minutes (used for "arrive 60 minutes before sunset"). */
export function addMinutes(e: EventResult, minutes: number): EventResult {
  return e.kind === "time" ? { kind: "time", utcMs: e.utcMs + minutes * 60_000 } : e;
}

/** "YYYY-MM-DD" to the UTC midnight timestamp of that calendar date, or null. */
export function parseIsoDate(s: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const t = Date.UTC(y, mo - 1, d);
  const back = new Date(t);
  return back.getUTCFullYear() === y && back.getUTCMonth() === mo - 1 && back.getUTCDate() === d ? t : null;
}

/** Today's calendar date ("YYYY-MM-DD") in a time zone. */
export function todayIn(timeZone: string, now = new Date()): string {
  try {
    const parts = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now);
    const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
    return `${get("year")}-${get("month")}-${get("day")}`;
  } catch {
    return now.toISOString().slice(0, 10);
  }
}

export function isValidTimeZone(tz: string): boolean {
  if (!tz) return false;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

/**
 * "7:42 PM" in the place's time zone (rounded to the nearest minute, as NOAA and USNO do),
 * plus a day note if the event falls on another calendar date. "Doesn't happen" when the sun
 * never crosses that altitude on this date.
 */
export function formatEventTime(e: EventResult, timeZone: string, date: string): string {
  if (e.kind !== "time") return "Doesn't happen";
  const d = new Date(Math.round(e.utcMs / 60_000) * 60_000);
  const time = new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", minute: "2-digit" }).format(d);
  const local = todayIn(timeZone, d);
  if (local === date) return time;
  const diff = Math.round(((parseIsoDate(local) ?? 0) - (parseIsoDate(date) ?? 0)) / MS_PER_DAY);
  return diff > 0 ? `${time} (next day)` : `${time} (previous day)`;
}

/** Short zone label for the date, e.g. "CST" or "GMT-5". */
export function zoneAbbreviation(timeZone: string, utcMs: number): string {
  try {
    const parts = new Intl.DateTimeFormat("en-US", { timeZone, timeZoneName: "short" }).formatToParts(new Date(utcMs));
    return parts.find((p) => p.type === "timeZoneName")?.value ?? timeZone;
  } catch {
    return timeZone;
  }
}

/** Minutes between two events, or null if either doesn't happen. */
export function minutesBetween(a: EventResult, b: EventResult): number | null {
  return a.kind === "time" && b.kind === "time" ? Math.round((b.utcMs - a.utcMs) / 60_000) : null;
}

export function validLatLng(lat: number, lng: number): boolean {
  return Number.isFinite(lat) && Number.isFinite(lng) && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
}

"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { LocateFixed, MapPin, RotateCcw } from "lucide-react";
import { cityFromRow, US_CITIES, type City } from "@/lib/tools/us-cities";
import {
  addMinutes,
  formatEventTime,
  isValidTimeZone,
  minutesBetween,
  parseIsoDate,
  todayIn,
  twilightPlan,
  validLatLng,
  zoneAbbreviation,
  type EventResult,
} from "@/lib/tools/sun-times";
import { useToolState } from "@/components/tools/use-tool-state";
import { NumberField, Segmented } from "@/components/tools/controls";
import { Step } from "@/components/tools/studio";
import { trackEngagement } from "@/lib/analytics/engagement";
import { cn } from "@/lib/utils";

type TwilightState = {
  mode: "city" | "manual";
  cityId: string;
  lat: number;
  lng: number;
  timeZone: string;
  /** "" means today in the place's time zone. */
  date: string;
  arriveMinutes: 45 | 60;
};

const CITIES: City[] = US_CITIES.map(cityFromRow);
const DEFAULT_CITY = CITIES.find((c) => c.id === "mobile-al") ?? CITIES[0];

const DEFAULTS: TwilightState = {
  mode: "city",
  cityId: DEFAULT_CITY.id,
  lat: DEFAULT_CITY.lat,
  lng: DEFAULT_CITY.lng,
  timeZone: DEFAULT_CITY.timeZone,
  date: "",
  arriveMinutes: 60,
};

const US_ZONES: { tz: string; label: string }[] = [
  { tz: "America/New_York", label: "Eastern (New York)" },
  { tz: "America/Chicago", label: "Central (Chicago)" },
  { tz: "America/Denver", label: "Mountain (Denver)" },
  { tz: "America/Phoenix", label: "Arizona (Phoenix, no daylight saving)" },
  { tz: "America/Los_Angeles", label: "Pacific (Los Angeles)" },
  { tz: "America/Anchorage", label: "Alaska (Anchorage)" },
  { tz: "Pacific/Honolulu", label: "Hawaii (Honolulu)" },
  { tz: "America/Puerto_Rico", label: "Atlantic (Puerto Rico)" },
];

const ALASKA_ZONES = ["America/Anchorage", "America/Juneau", "America/Nome", "America/Sitka", "America/Yakutat", "America/Metlakatla", "America/Adak"];

function sanitize(s: TwilightState): TwilightState {
  const city = CITIES.find((c) => c.id === s.cityId);
  const mode = s.mode === "manual" ? "manual" : "city";
  const lat = Number(s.lat);
  const lng = Number(s.lng);
  const coordsOk = validLatLng(lat, lng);
  return {
    mode,
    cityId: city ? city.id : DEFAULTS.cityId,
    lat: mode === "city" && city ? city.lat : coordsOk ? lat : DEFAULTS.lat,
    lng: mode === "city" && city ? city.lng : coordsOk ? lng : DEFAULTS.lng,
    timeZone: mode === "city" && city ? city.timeZone : isValidTimeZone(s.timeZone) ? s.timeZone : DEFAULTS.timeZone,
    date: typeof s.date === "string" && parseIsoDate(s.date) !== null ? s.date : "",
    arriveMinutes: s.arriveMinutes === 45 ? 45 : 60,
  };
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9 ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const SEARCH = CITIES.map((c) => ({ city: c, key: norm(`${c.name} ${c.state}`) }));

function searchCities(q: string): City[] {
  const n = norm(q);
  if (!n) return [];
  const starts = SEARCH.filter((s) => s.key.startsWith(n));
  const words = SEARCH.filter((s) => !s.key.startsWith(n) && s.key.split(" ").some((w) => w.startsWith(n.split(" ")[0])) && s.key.includes(n));
  return [...starts, ...words].slice(0, 8).map((s) => s.city);
}

function CitySearch({ selected, onPick }: { selected: City | null; onPick: (c: City) => void }) {
  const id = useId();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const results = useMemo(() => searchCities(query), [query]);
  const listId = `${id}-list`;

  function pick(c: City) {
    onPick(c);
    setQuery("");
    setOpen(false);
  }

  function onKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((a) => Math.min(results.length - 1, a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === "Enter") {
      if (open && results[active]) {
        e.preventDefault();
        pick(results[active]);
      }
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  const expanded = open && query.trim() !== "";

  return (
    <div className="relative min-w-0">
      <label htmlFor={id} className="block text-sm font-medium text-[#334155]">
        Search a US city
      </label>
      <input
        ref={inputRef}
        id={id}
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={expanded}
        aria-controls={listId}
        aria-activedescendant={expanded && results[active] ? `${listId}-${active}` : undefined}
        aria-describedby={`${id}-desc`}
        autoComplete="off"
        spellCheck={false}
        placeholder="e.g. Tampa or Austin, TX"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActive(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => window.setTimeout(() => setOpen(false), 120)}
        onKeyDown={onKey}
        className="mt-1.5 w-full min-w-0 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2.5 text-[0.95rem] text-[#0F172A] outline-none transition-[border-color,box-shadow] placeholder:text-[#94A3B8] focus-visible:border-[#818CF8] focus-visible:ring-4 focus-visible:ring-[#4F46E5]/12"
      />
      <p id={`${id}-desc`} className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
        {selected ? (
          <>
            Using <span className="font-medium text-[#0F172A]">{selected.name}, {selected.state}</span> ({selected.lat.toFixed(3)}, {selected.lng.toFixed(3)}).{" "}
          </>
        ) : null}
        The 300 largest US places plus every state capital. Not listed? Enter coordinates instead.
      </p>
      {expanded ? (
        <ul id={listId} role="listbox" aria-label="Matching cities" className="absolute inset-x-0 top-[4.6rem] z-20 max-h-72 overflow-y-auto rounded-xl border border-[#E2E8F0] bg-white p-1 shadow-lg">
          {results.length ? (
            results.map((c, i) => (
              <li
                key={c.id}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === active}
                onMouseDown={(e) => {
                  e.preventDefault();
                  pick(c);
                }}
                onMouseEnter={() => setActive(i)}
                className={cn("flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-lg px-3 text-sm", i === active ? "bg-[#EEF2FF] text-[#312E81]" : "text-[#334155]")}
              >
                <span>
                  {c.name}, {c.state}
                </span>
                {c.capital ? <span className="text-xs text-[#64748B]">State capital</span> : null}
              </li>
            ))
          ) : (
            <li className="px-3 py-2.5 text-sm text-[#64748B]">No match in the list. Switch to coordinates below.</li>
          )}
        </ul>
      ) : null}
    </div>
  );
}

function fmtMinutes(n: number | null): string {
  if (n === null) return "";
  const a = Math.abs(n);
  if (a < 60) return `${a} min`;
  return `${Math.floor(a / 60)} hr ${a % 60} min`;
}

type Row = { label: string; time: string; note?: string; tone?: "gold" | "sun" | "blue" | "dusk" | "plan" };

const TONE: Record<NonNullable<Row["tone"]>, string> = {
  gold: "bg-amber-400",
  sun: "bg-orange-500",
  blue: "bg-[#4F46E5]",
  dusk: "bg-[#1E293B]",
  plan: "bg-emerald-500",
};

export function TwilightCalculator() {
  const { state: st, setState, reset } = useToolState<TwilightState>({ storageKey: "sp:tool:twilight:v1", defaults: DEFAULTS, sanitize, urlState: false });
  const [today, setToday] = useState<string>("");
  const [geo, setGeo] = useState<{ busy: boolean; msg: string | null; error: boolean }>({ busy: false, msg: null, error: false });
  const [allZones, setAllZones] = useState<string[]>([]);
  const dateId = useId();
  const tzId = useId();

  // "Today" depends on the visitor's clock and the place's zone: set after mount.
  useEffect(() => {
    setToday(todayIn(st.timeZone));
  }, [st.timeZone]);
  useEffect(() => {
    try {
      const fn = (Intl as unknown as { supportedValuesOf?: (k: string) => string[] }).supportedValuesOf;
      if (fn) setAllZones(fn("timeZone"));
    } catch {
      /* older browsers: the US list is enough */
    }
  }, []);

  const city = st.mode === "city" ? (CITIES.find((c) => c.id === st.cityId) ?? null) : null;
  const date = st.date || today;
  const ready = date !== "" && validLatLng(st.lat, st.lng) && isValidTimeZone(st.timeZone);
  const plan = useMemo(() => (ready ? twilightPlan({ date, lat: st.lat, lng: st.lng, timeZone: st.timeZone }) : null), [ready, date, st.lat, st.lng, st.timeZone]);

  function set(patch: Partial<TwilightState>) {
    setState((s) => ({ ...s, ...patch }));
    trackEngagement("tool:twilight-time:calculated");
  }

  function locateMe() {
    if (!("geolocation" in navigator)) {
      setGeo({ busy: false, msg: "This browser can't share its location. Enter coordinates instead.", error: true });
      return;
    }
    setGeo({ busy: true, msg: "Asking your browser for your location…", error: false });
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const deviceTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        set({
          mode: "manual",
          lat: Math.round(pos.coords.latitude * 1000) / 1000,
          lng: Math.round(pos.coords.longitude * 1000) / 1000,
          timeZone: isValidTimeZone(deviceTz) ? deviceTz : st.timeZone,
        });
        setGeo({ busy: false, msg: "Location set from your device. It stays in this browser and isn't sent anywhere. Time zone is your device's: change it if the shoot is in another zone.", error: false });
        trackEngagement("tool:twilight-time:geolocate");
      },
      (err) => {
        setGeo({
          busy: false,
          msg: err.code === err.PERMISSION_DENIED ? "Location permission was declined. Search a city or enter coordinates instead." : "Couldn't get your location. Search a city or enter coordinates instead.",
          error: true,
        });
      },
      { enableHighAccuracy: false, timeout: 15000, maximumAge: 600000 }
    );
  }

  const fmt = (e: EventResult) => (plan ? formatEventTime(e, plan.timeZone, plan.date) : "");
  const zone = plan && plan.sunset.kind === "time" ? zoneAbbreviation(plan.timeZone, plan.sunset.utcMs) : plan ? zoneAbbreviation(plan.timeZone, parseIsoDate(plan.date) ?? 0) : "";

  const rows: Row[] = [];
  let headline = "";
  let summary = "";
  let polar: string | null = null;
  if (plan) {
    const arrive = addMinutes(plan.sunset, -st.arriveMinutes);
    const goldenLen = minutesBetween(plan.goldenStart, plan.sunset);
    const blueLen = minutesBetween(plan.blueStart, plan.blueEnd);
    rows.push({ label: "Golden hour starts", time: plan.goldenStart.kind === "always-below" && plan.sunset.kind === "time" ? "All day" : fmt(plan.goldenStart), note: goldenLen
        ? `Sun about 6° up. Photography convention. Lasts about ${fmtMinutes(goldenLen)} to sunset.`
        : plan.goldenStart.kind === "always-below"
          ? "The sun stays under about 6° all day, so the light is low from sunrise to sunset. Photography convention."
          : "Sun about 6° up. Photography convention.",
      tone: "gold",
    });
    if (plan.sunset.kind === "time") rows.push({ label: `Arrive and set up`, time: fmt(arrive), note: `${st.arriveMinutes} minutes before sunset. Practical advice, not a rule.`, tone: "plan" });
    rows.push({ label: "Sunset", time: fmt(plan.sunset), note: "Top of the sun at the horizon (NOAA definition).", tone: "sun" });
    rows.push({
      label: "Blue hour",
      time: plan.blueStart.kind === "time" && plan.blueEnd.kind === "time" ? `${fmt(plan.blueStart)} to ${fmt(plan.blueEnd)}` : plan.blueStart.kind === "time" ? `From ${fmt(plan.blueStart)}` : "Doesn't happen",
      note: `Sun about 4° to 8° below the horizon. Photography convention, not an official definition.${blueLen ? ` About ${fmtMinutes(blueLen)}.` : ""}`,
      tone: "blue",
    });
    rows.push({ label: "Civil twilight ends", time: fmt(plan.civilEnd), note: plan.civilMinutes ? `Sun 6° below the horizon, ${fmtMinutes(plan.civilMinutes)} after sunset.` : "Sun 6° below the horizon.", tone: "blue" });
    rows.push({ label: "Nautical twilight ends", time: fmt(plan.nauticalEnd), note: "Sun 12° below the horizon. The sky is close to black.", tone: "dusk" });

    if (plan.sunset.kind === "always-above") polar = "The sun doesn't set here on this date (midnight sun). There is no twilight window: try a date nearer the equinox.";
    else if (plan.sunset.kind === "always-below") polar = "The sun doesn't rise here on this date (polar night). The civil twilight times below, if any, are the brightest part of the day.";
    else if (plan.civilEnd.kind === "always-above") polar = "The sun doesn't get 6° below the horizon tonight, so civil twilight lasts all night and the sky never gets fully dark.";
    else if (plan.nauticalEnd.kind === "always-above") polar = "The sun doesn't reach 12° below the horizon tonight, so nautical twilight doesn't end.";

    if (plan.sunset.kind === "time") {
      headline = fmt(plan.sunset);
      summary =
        plan.civilEnd.kind === "time"
          ? `Arrive by ${fmt(arrive)}, have lights on and the camera set before sunset, then shoot from ${fmt(plan.sunset)} until about ${fmt(plan.civilEnd)}${plan.civilMinutes ? ` (${fmtMinutes(plan.civilMinutes)})` : ""}.`
          : `Arrive by ${fmt(arrive)}. The sky stays in civil twilight all night, so you have a long, slow window after ${fmt(plan.sunset)}.`;
    } else {
      headline = "No sunset";
      summary = polar ?? "";
    }
  }

  const drone = plan && plan.sunset.kind === "time" ? `${fmt(plan.sunset)} to ${fmt(addMinutes(plan.sunset, 30))}` : null;
  const inAlaska = ALASKA_ZONES.includes(st.timeZone);

  const zoneOptions = US_ZONES.some((z) => z.tz === st.timeZone) || allZones.includes(st.timeZone) ? null : st.timeZone;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8">
      <div className="min-w-0 space-y-5">
        <Step n={1} title="Where is the shoot?" hint="Pick a city, enter coordinates, or use your device's location.">
          <Segmented
            label="Location"
            value={st.mode}
            options={[
              { value: "city", label: "US city" },
              { value: "manual", label: "Coordinates" },
            ]}
            onChange={(mode) => {
              if (mode === "city") {
                const c = CITIES.find((x) => x.id === st.cityId) ?? DEFAULT_CITY;
                set({ mode, cityId: c.id, lat: c.lat, lng: c.lng, timeZone: c.timeZone });
              } else set({ mode });
            }}
          />
          <div className="mt-4">
            {st.mode === "city" ? (
              <CitySearch selected={city} onPick={(c) => set({ cityId: c.id, lat: c.lat, lng: c.lng, timeZone: c.timeZone })} />
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                <NumberField label="Latitude" suffix="°" value={st.lat} onChange={(lat) => set({ lat })} min={-90} max={90} hint="North is positive." />
                <NumberField label="Longitude" suffix="°" value={st.lng} onChange={(lng) => set({ lng })} min={-180} max={180} hint="West is negative (all of the US)." />
                <div className="min-w-0 sm:col-span-2">
                  <label htmlFor={tzId} className="block text-sm font-medium text-[#334155]">
                    Time zone
                  </label>
                  <select
                    id={tzId}
                    value={st.timeZone}
                    onChange={(e) => set({ timeZone: e.target.value })}
                    className="mt-1.5 min-h-11 w-full min-w-0 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2.5 text-[0.95rem] text-[#0F172A] outline-none focus-visible:border-[#818CF8] focus-visible:ring-4 focus-visible:ring-[#4F46E5]/12"
                  >
                    <optgroup label="United States">
                      {US_ZONES.map((z) => (
                        <option key={z.tz} value={z.tz}>
                          {z.label}
                        </option>
                      ))}
                    </optgroup>
                    {zoneOptions ? <option value={zoneOptions}>{zoneOptions}</option> : null}
                    {allZones.length ? (
                      <optgroup label="All time zones">
                        {allZones
                          .filter((z) => !US_ZONES.some((u) => u.tz === z))
                          .map((z) => (
                            <option key={z} value={z}>
                              {z.replace(/_/g, " ")}
                            </option>
                          ))}
                      </optgroup>
                    ) : null}
                  </select>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">Times are shown in this zone, with daylight saving applied for the date.</p>
                </div>
              </div>
            )}
          </div>
          <div className="mt-4">
            <button
              type="button"
              onClick={locateMe}
              disabled={geo.busy}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 text-sm font-semibold text-[#334155] hover:border-[#C7D2FE] hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] disabled:opacity-60"
            >
              <LocateFixed className="h-4 w-4 text-[#4F46E5]" aria-hidden />
              {geo.busy ? "Finding you…" : "Use my location"}
            </button>
            <p className={cn("mt-2 text-xs leading-relaxed", geo.error ? "text-rose-600" : "text-[#64748B]")} aria-live="polite">
              {geo.msg ?? "Your browser asks first. The location is used on this page only and never sent to ShootPortal."}
            </p>
          </div>
        </Step>

        <Step n={2} title="When?" hint="Defaults to today in the shoot's time zone.">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="min-w-0">
              <label htmlFor={dateId} className="block text-sm font-medium text-[#334155]">
                Shoot date
              </label>
              <input
                id={dateId}
                type="date"
                value={date}
                onChange={(e) => set({ date: parseIsoDate(e.target.value) !== null ? e.target.value : "" })}
                className="mt-1.5 min-h-11 w-full min-w-0 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2.5 text-[0.95rem] text-[#0F172A] outline-none focus-visible:border-[#818CF8] focus-visible:ring-4 focus-visible:ring-[#4F46E5]/12"
              />
              {st.date && st.date !== today ? (
                <button type="button" onClick={() => set({ date: "" })} className="mt-1.5 rounded text-xs font-medium text-[#4F46E5] underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]">
                  Back to today
                </button>
              ) : null}
            </div>
            <Segmented
              label="Arrive before sunset"
              value={String(st.arriveMinutes) as "45" | "60"}
              options={[
                { value: "45", label: "45 min" },
                { value: "60", label: "60 min" },
              ]}
              onChange={(v) => set({ arriveMinutes: v === "45" ? 45 : 60 })}
            />
          </div>
        </Step>
        <button
          type="button"
          onClick={() => {
            reset();
            setGeo({ busy: false, msg: null, error: false });
          }}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2 text-xs font-medium text-[#475569] hover:bg-white hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Start over
        </button>
      </div>

      <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        <section aria-labelledby="twilight-results" className="rounded-3xl bg-[#0B1124] p-5 text-white sm:p-7">
          <h2 id="twilight-results" className="flex items-center gap-2 text-sm font-medium text-slate-300">
            <MapPin className="h-4 w-4" aria-hidden />
            {st.mode === "city" && city ? `${city.name}, ${city.state}` : `${st.lat.toFixed(3)}, ${st.lng.toFixed(3)}`}
            {date ? (
              <>
                {" · "}
                {new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}
              </>
            ) : null}
          </h2>
          <div aria-live="polite">
            {plan ? (
              <>
                <p className="mt-3 text-sm text-slate-300">Sunset</p>
                <p className="mt-0.5 text-4xl font-bold tracking-tight tabular-nums">
                  {headline} <span className="text-base font-medium text-slate-400">{zone}</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{summary}</p>
                {polar && plan.sunset.kind === "time" ? <p className="mt-3 rounded-xl bg-amber-400/10 px-3 py-2 text-sm text-amber-200">{polar}</p> : null}
              </>
            ) : (
              <p className="mt-3 text-sm text-slate-300">{date ? "Check the coordinates and time zone." : "Working out today's date…"}</p>
            )}
          </div>

          {plan ? (
            <ol className="mt-6 space-y-0 border-t border-white/10">
              {rows.map((r) => (
                <li key={r.label} className="grid grid-cols-[auto_1fr_auto] items-start gap-x-3 border-b border-white/10 py-3">
                  <span className={cn("mt-1.5 h-2.5 w-2.5 rounded-full", r.tone ? TONE[r.tone] : "bg-slate-500")} aria-hidden />
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-white">{r.label}</span>
                    {r.note ? <span className="mt-0.5 block text-xs leading-relaxed text-slate-400">{r.note}</span> : null}
                  </span>
                  <span className="text-right text-sm font-semibold tabular-nums text-white">{r.time}</span>
                </li>
              ))}
            </ol>
          ) : null}

          {plan ? (
            <div className="mt-5 rounded-2xl bg-white/5 p-4 text-sm leading-relaxed text-slate-300">
              <p className="font-semibold text-white">Flying a drone?</p>
              {inAlaska ? (
                <p className="mt-1">
                  In Alaska, Part 107 uses civil twilight as defined in the Air Almanac. Treat the civil twilight end above as a guide and confirm with the
                  official almanac. Flying in civil twilight requires anti-collision lighting visible for 3 statute miles (14 CFR 107.29).
                </p>
              ) : drone ? (
                <p className="mt-1">
                  Under 14 CFR 107.29, civil twilight outside Alaska is the 30 minutes after official sunset:{" "}
                  <span className="font-semibold text-white tabular-nums">{drone}</span>. Flying then requires anti-collision lighting visible for 3 statute
                  miles. After that it&apos;s night, which also requires the updated knowledge test or training.
                </p>
              ) : (
                <p className="mt-1">No sunset on this date, so check the Part 107 night and twilight rules (14 CFR 107.29) before you fly.</p>
              )}
            </div>
          ) : null}

          {plan ? (
            <details className="group mt-4 rounded-2xl bg-white/5">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-2xl px-4 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 [&::-webkit-details-marker]:hidden">
                Shooting at dawn instead?
                <span className="text-slate-400 transition-transform group-open:rotate-180" aria-hidden>
                  ▾
                </span>
              </summary>
              <dl className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-2 px-4 pb-4 text-sm">
                <dt className="text-slate-400">Nautical twilight begins</dt>
                <dd className="text-right tabular-nums">{fmt(plan.morning.nauticalStart)}</dd>
                <dt className="text-slate-400">Civil twilight begins</dt>
                <dd className="text-right tabular-nums">{fmt(plan.morning.civilStart)}</dd>
                <dt className="text-slate-400">Blue hour (convention)</dt>
                <dd className="text-right tabular-nums">
                  {plan.morning.blueStart.kind === "time" && plan.morning.blueEnd.kind === "time" ? `${fmt(plan.morning.blueStart)} to ${fmt(plan.morning.blueEnd)}` : "Doesn't happen"}
                </dd>
                <dt className="text-slate-400">Sunrise</dt>
                <dd className="text-right tabular-nums">{fmt(plan.morning.sunrise)}</dd>
                <dt className="text-slate-400">Golden hour ends (convention)</dt>
                <dd className="text-right tabular-nums">{fmt(plan.morning.goldenEnd)}</dd>
              </dl>
            </details>
          ) : null}

          <p className="mt-4 text-xs leading-relaxed text-slate-400">
            Calculated in your browser with NOAA&apos;s solar equations for a flat horizon at sea level. Hills, tall trees and buildings can hide the sun
            earlier. Times are rounded to the nearest minute.
          </p>
        </section>
      </div>
    </div>
  );
}

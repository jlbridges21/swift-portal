"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Loader2, MapPin, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { cn } from "@/lib/utils";
import type { AreaSearchResponse, AreaSearchResult } from "@/app/api/admin/website/service-areas/search/route";

const RADII = [10, 25, 50, 75, 100] as const;

type Mode = "zip" | "city";

/**
 * Add Service Areas: find nearby cities by ZIP code + radius, or search a city by name, then
 * select the ones the business genuinely serves. Selections persist across searches.
 */
export function CityDiscoveryModal({
  open,
  existingGeoIds,
  onClose,
  onCreate,
}: {
  open: boolean;
  /** Places that already have a page (shown as "Added", not selectable). */
  existingGeoIds: Set<string>;
  onClose: () => void;
  onCreate: (cities: AreaSearchResult[]) => void;
}) {
  const [mode, setMode] = useState<Mode>("zip");
  const [zip, setZip] = useState("");
  const [radius, setRadius] = useState<number>(25);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [response, setResponse] = useState<AreaSearchResponse | null>(null);
  const [selected, setSelected] = useState<Map<string, AreaSearchResult>>(new Map());
  const cache = useRef(new Map<string, AreaSearchResponse>());
  const reqId = useRef(0);

  useEffect(() => {
    if (!open) return;
    setSelected(new Map());
    setResponse(null);
    setError(null);
    setFilter("");
  }, [open]);

  async function run(params: URLSearchParams) {
    const key = params.toString();
    const id = ++reqId.current;
    setError(null);
    const hit = cache.current.get(key);
    if (hit) {
      setResponse(hit);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/website/service-areas/search?${key}`, { credentials: "include" });
      const data = (await res.json().catch(() => ({}))) as AreaSearchResponse & { error?: string };
      if (id !== reqId.current) return;
      if (!res.ok) throw new Error(data.error || "Search isn’t available right now.");
      cache.current.set(key, data);
      setResponse(data);
    } catch (e) {
      if (id === reqId.current) {
        setResponse(null);
        setError(e instanceof Error ? e.message : "Search isn’t available right now.");
      }
    } finally {
      if (id === reqId.current) setLoading(false);
    }
  }

  // ZIP: search as soon as five digits are entered, and again when the radius changes.
  useEffect(() => {
    if (!open || mode !== "zip") return;
    if (/^\d{5}$/.test(zip)) void run(new URLSearchParams({ zip, radius: String(radius) }));
    else if (zip.length === 0) setResponse(null);
  }, [zip, radius, mode, open]);

  // City name: debounced (no request per keystroke), at least two characters.
  useEffect(() => {
    if (!open || mode !== "city") return;
    const q = query.trim();
    if (q.length < 2) {
      setResponse(null);
      return;
    }
    const t = setTimeout(() => void run(new URLSearchParams({ q })), 300);
    return () => clearTimeout(t);
  }, [query, mode, open]);

  const results = useMemo(() => response?.results ?? [], [response]);
  const shown = useMemo(() => {
    const f = filter.trim().toLowerCase();
    return f ? results.filter((r) => `${r.city} ${r.stateAbbr} ${r.stateName}`.toLowerCase().includes(f)) : results;
  }, [results, filter]);
  const selectable = shown.filter((r) => !existingGeoIds.has(r.geoId));
  const allShownSelected = selectable.length > 0 && selectable.every((r) => selected.has(r.geoId));

  const toggle = (r: AreaSearchResult) =>
    setSelected((prev) => {
      const next = new Map(prev);
      if (next.has(r.geoId)) next.delete(r.geoId);
      else next.set(r.geoId, r);
      return next;
    });

  const count = selected.size;
  const footer = (
    <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-muted" aria-live="polite">
        {count ? `${count} selected` : "Select the cities you serve."}
      </p>
      <div className="flex flex-col-reverse gap-2 sm:flex-row">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="button" variant="accent" disabled={!count} onClick={() => onCreate([...selected.values()])}>
          {count ? `Create ${count} Service Area Page${count === 1 ? "" : "s"}` : "Create Service Area Pages"}
        </Button>
      </div>
    </div>
  );

  return (
    <Modal open={open} onClose={onClose} title="Add service areas" className="sm:max-w-2xl" footer={footer}>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-1 rounded-lg border border-border p-1" role="tablist" aria-label="Search by">
          {(
            [
              ["zip", "Nearby a ZIP code"],
              ["city", "City name"],
            ] as [Mode, string][]
          ).map(([m, label]) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={mode === m}
              onClick={() => {
                setMode(m);
                setResponse(null);
                setError(null);
                setFilter("");
              }}
              className={cn("rounded-md px-3 py-2 text-sm font-medium", mode === m ? "bg-accent/10 text-heading" : "text-muted hover:text-heading")}
            >
              {label}
            </button>
          ))}
        </div>

        {mode === "zip" ? (
          <div className="grid gap-3 sm:grid-cols-[10rem_minmax(0,1fr)]">
            <div className="space-y-1.5">
              <label htmlFor="area-zip" className="text-xs font-medium text-heading">
                ZIP code
              </label>
              <Input
                id="area-zip"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={5}
                value={zip}
                placeholder="36542"
                onChange={(e) => setZip(e.target.value.replace(/\D/g, "").slice(0, 5))}
                autoFocus
              />
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-heading" id="area-radius-label">
                Within
              </p>
              <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-labelledby="area-radius-label">
                {RADII.map((r) => (
                  <button
                    key={r}
                    type="button"
                    role="radio"
                    aria-checked={radius === r}
                    onClick={() => setRadius(r)}
                    className={cn("h-10 rounded-full border px-3.5 text-sm", radius === r ? "border-accent bg-accent/10 font-semibold text-heading" : "border-border text-muted hover:text-heading")}
                  >
                    {r} mi
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-1.5">
            <label htmlFor="area-city" className="text-xs font-medium text-heading">
              City
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
              <Input id="area-city" value={query} placeholder="Pensacola, FL" className="pl-9" onChange={(e) => setQuery(e.target.value)} autoFocus />
            </div>
          </div>
        )}

        <p className="text-xs text-muted">Choose cities where you genuinely provide services. Focus on locations your business actively serves.</p>

        {error ? <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p> : null}
        {response?.message ? <p className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900">{response.message}</p> : null}

        {loading && !results.length ? (
          <div className="flex items-center gap-2 py-6 text-sm text-muted">
            <Loader2 className="h-4 w-4 animate-spin" /> Searching…
          </div>
        ) : null}

        {results.length ? (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-muted">
                {mode === "zip"
                  ? `${response?.total ?? results.length} nearby cities and communities · approximate straight-line distance from ZIP ${response?.center ?? zip}`
                  : `${results.length} match${results.length === 1 ? "" : "es"}`}
                {loading ? " · updating…" : ""}
              </p>
              {selectable.length > 1 ? (
                <button
                  type="button"
                  className="text-xs font-medium text-accent hover:underline"
                  onClick={() =>
                    setSelected((prev) => {
                      const next = new Map(prev);
                      for (const r of selectable) {
                        if (allShownSelected) next.delete(r.geoId);
                        else next.set(r.geoId, r);
                      }
                      return next;
                    })
                  }
                >
                  {allShownSelected ? "Clear these" : "Select all shown"}
                </button>
              ) : null}
            </div>
            {results.length > 12 ? (
              <Input aria-label="Filter results" value={filter} placeholder="Filter these results" onChange={(e) => setFilter(e.target.value)} className="h-9" />
            ) : null}
            <ul className="max-h-[min(46vh,26rem)] divide-y divide-border overflow-y-auto rounded-lg border border-border">
              {shown.map((r) => {
                const added = existingGeoIds.has(r.geoId);
                const on = selected.has(r.geoId);
                return (
                  <li key={r.geoId}>
                    <label className={cn("flex cursor-pointer items-center gap-3 px-3 py-2.5", added ? "cursor-default opacity-60" : "hover:bg-subtle")}>
                      <input type="checkbox" className="h-4 w-4" checked={added || on} disabled={added} onChange={() => toggle(r)} />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-heading">
                          {r.city}, {r.stateAbbr}
                        </span>
                        {r.qualifier ? <span className="block truncate text-xs text-muted">{r.qualifier}</span> : null}
                      </span>
                      {added ? (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-800">
                          <Check className="h-3 w-3" /> Added
                        </span>
                      ) : r.distanceMi != null ? (
                        <span className="shrink-0 text-xs tabular-nums text-muted">≈ {r.distanceMi < 1 ? "< 1" : Math.round(r.distanceMi)} mi</span>
                      ) : null}
                    </label>
                  </li>
                );
              })}
              {!shown.length ? <li className="px-3 py-4 text-sm text-muted">No results match that filter.</li> : null}
            </ul>
            {response?.source === "google" ? <p className="text-[11px] text-muted">Location found with Google Maps.</p> : null}
          </div>
        ) : !loading && response && !response.message ? (
          <p className="rounded-lg bg-subtle px-3 py-3 text-sm text-muted">
            {mode === "zip" ? "No cities found in that radius. Try a larger radius." : "No matching cities. Check the spelling or add the state, like “Fairhope, AL”."}
          </p>
        ) : null}

        {count ? (
          <div className="space-y-1.5 border-t border-border pt-3">
            <p className="text-xs font-medium text-heading">Selected</p>
            <ul className="flex flex-wrap gap-1.5">
              {[...selected.values()].map((r) => (
                <li key={r.geoId}>
                  <button type="button" onClick={() => toggle(r)} className="inline-flex items-center gap-1 rounded-full bg-accent/10 py-1 pr-1.5 pl-2.5 text-xs font-medium text-heading hover:bg-accent/20" aria-label={`Remove ${r.city}, ${r.stateAbbr}`}>
                    <MapPin className="h-3 w-3" aria-hidden /> {r.city}, {r.stateAbbr} <X className="h-3 w-3" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </Modal>
  );
}

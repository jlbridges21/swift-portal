import { NextResponse } from "next/server";
import { getProfile } from "@/lib/auth";
import { isOwnerAdmin } from "@/lib/staff-access";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import { isValidZip, lookupZip, placesNear, searchPlaces, SEARCH_RADII, type PlaceResult } from "@/lib/geo/us-places";
import { US_STATE_NAMES, isUsStateAbbr } from "@/lib/geo/us-states";
import { geocodeZipViaGoogle, placesConfigured, suggestCitiesViaGoogle } from "@/lib/places";
import { slugifyPlace } from "@/lib/website/local-settings";

export const dynamic = "force-dynamic";

/** What the city discovery modal receives (one shape for local and Google-sourced places). */
export type AreaSearchResult = {
  geoId: string;
  city: string;
  stateAbbr: string;
  stateName: string;
  lat: number | null;
  lng: number | null;
  slug: string;
  distanceMi: number | null;
  qualifier: string | null;
  source: "census" | "google";
};

export type AreaSearchResponse = {
  results: AreaSearchResult[];
  total: number;
  /** "census" = answered from the local files (no external request). */
  source: "census" | "google" | "none";
  center?: string;
  message?: string;
};

// Per-business limit (best effort, per instance): generous for people, a wall for scripts.
const buckets = new Map<string, { count: number; resetAt: number }>();
function allow(key: string, max: number): boolean {
  const now = Date.now();
  const cur = buckets.get(key);
  if (!cur || now >= cur.resetAt) {
    if (buckets.size > 5000) buckets.clear();
    buckets.set(key, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (cur.count >= max) return false;
  cur.count += 1;
  return true;
}

function dto(p: PlaceResult): AreaSearchResult {
  return { geoId: p.geoId, city: p.name, stateAbbr: p.stateAbbr, stateName: p.stateName, lat: p.lat, lng: p.lng, slug: p.slug, distanceMi: p.distanceMi, qualifier: p.qualifier, source: "census" };
}

/**
 * Settings → Business Website → Service Areas → Add Service Areas.
 *   GET ?zip=36542&radius=25   nearby cities and communities, nearest first
 *   GET ?q=Pensacola, FL       direct city search
 * Answered from the local Census files; Google Places is asked only when they have no match
 * (a ZIP that isn't a Census ZCTA, or a city name the Census list doesn't contain).
 */
export async function GET(request: Request) {
  const profile = await getProfile();
  if (!profile || !isOwnerAdmin(profile)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(profile.role);
  if (!allow(`local:${tenant.businessId}`, 240)) return NextResponse.json({ error: "Too many searches. Try again in a minute." }, { status: 429 });

  const url = new URL(request.url);
  const zip = (url.searchParams.get("zip") ?? "").trim();
  const q = (url.searchParams.get("q") ?? "").trim();
  const radiusRaw = Number(url.searchParams.get("radius") ?? 25);
  const radius = (SEARCH_RADII as readonly number[]).includes(radiusRaw) ? radiusRaw : 25;

  try {
    if (zip) {
      if (!isValidZip(zip)) return NextResponse.json({ error: "Enter a five-digit ZIP code." }, { status: 400 });
      let center = lookupZip(zip);
      let source: AreaSearchResponse["source"] = "census";
      if (!center && placesConfigured() && allow(`google:${tenant.businessId}`, 30)) {
        center = await geocodeZipViaGoogle(zip);
        source = center ? "google" : "none";
      }
      if (!center) {
        return NextResponse.json({
          results: [],
          total: 0,
          source: "none",
          message: `We couldn’t find ZIP code ${zip}. Try a nearby ZIP code or search for your city by name.`,
        } satisfies AreaSearchResponse);
      }
      const near = placesNear(center.lat, center.lng, radius);
      return NextResponse.json({ results: near.results.map(dto), total: near.total, source, center: zip } satisfies AreaSearchResponse);
    }

    if (q.length >= 2) {
      const local = searchPlaces(q, 30);
      if (local.length) return NextResponse.json({ results: local.map(dto), total: local.length, source: "census" } satisfies AreaSearchResponse);
      if (q.length >= 3 && placesConfigured() && allow(`google:${tenant.businessId}`, 30)) {
        const g = await suggestCitiesViaGoogle(q);
        const results: AreaSearchResult[] = (g ?? [])
          .filter((s) => isUsStateAbbr(s.stateAbbr))
          .map((s) => ({
            geoId: `g-${s.placeId}`.slice(0, 302),
            city: s.city,
            stateAbbr: s.stateAbbr,
            stateName: US_STATE_NAMES[s.stateAbbr] ?? s.stateAbbr,
            lat: null,
            lng: null,
            slug: slugifyPlace(s.city, s.stateAbbr),
            distanceMi: null,
            qualifier: null,
            source: "google" as const,
          }));
        return NextResponse.json({ results, total: results.length, source: results.length ? "google" : "none" } satisfies AreaSearchResponse);
      }
      return NextResponse.json({ results: [], total: 0, source: "none" } satisfies AreaSearchResponse);
    }
    return NextResponse.json({ error: "Enter a ZIP code or a city name." }, { status: 400 });
  } catch (err) {
    console.error("[service-areas] search failed", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "Search isn’t available right now. Please try again." }, { status: 500 });
  }
}

/** Straight-line distance in miles (client-safe twin of the server geo index helper). */
export function haversine(aLat: number, aLng: number, bLat: number, bLng: number): number {
  const toRad = Math.PI / 180;
  const dLat = (bLat - aLat) * toRad;
  const dLng = (bLng - aLng) * toRad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(aLat * toRad) * Math.cos(bLat * toRad) * Math.sin(dLng / 2) ** 2;
  return 2 * 3958.7613 * Math.asin(Math.min(1, Math.sqrt(h)));
}

/** "30.28° N · 87.70° W" — a small typographic detail on city pages (never an address). */
export function formatCoords(c: { lat: number; lng: number }): string {
  return `${Math.abs(c.lat).toFixed(2)}° ${c.lat >= 0 ? "N" : "S"} · ${Math.abs(c.lng).toFixed(2)}° ${c.lng >= 0 ? "E" : "W"}`;
}

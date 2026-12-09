/**
 * Large video posters (migration v154: media_assets.poster_path).
 *
 * New video uploads store two frames next to the file:
 *   {video path without ext}-thumb.{webp|jpg}    grid thumbnail (thumbnail_url, about 640px)
 *   {video path without ext}-poster.{webp|jpg}   large poster (poster_path, up to 1920px)
 * Big players prefer the poster and fall back to the thumbnail (older videos have no poster).
 *
 * Until v154 is applied the column does not exist: reads add `poster_path` through
 * withPosterColumn() and retry without it on isPosterPathColumnMissing(); writes drop it and retry.
 */

type PgLikeError = { code?: string | null; message?: string | null } | null | undefined;

/** Postgres undefined column (42703) or PostgREST schema-cache miss (PGRST204) for poster_path. */
export function isPosterPathColumnMissing(error: PgLikeError): boolean {
  if (!error) return false;
  const message = error.message ?? "";
  if (!/poster_path/i.test(message)) return false;
  return (
    error.code === "42703" ||
    error.code === "PGRST204" ||
    /does not exist|schema cache|could not find/i.test(message)
  );
}

/** After a miss, skip the extra column for a few minutes instead of paying two queries per read. */
const RECHECK_MS = 5 * 60_000;
let missingUntil = 0;

export function notePosterColumnMissing(): void {
  missingUntil = Date.now() + RECHECK_MS;
}

/** `columns` plus `, poster_path` unless the column was recently found missing. */
export function withPosterColumn(columns: string): string {
  return Date.now() < missingUntil ? columns : `${columns}, poster_path`;
}

/** Storage key for a big video surface: the large poster when there is one, else the thumbnail. */
export function videoPosterOrThumbPath(row: {
  poster_path?: string | null;
  thumbnail_url?: string | null;
}): string | null {
  return row.poster_path || row.thumbnail_url || null;
}

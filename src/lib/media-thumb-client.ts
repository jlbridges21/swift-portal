/**
 * Client-side batched thumbnail URL loader with an in-memory cache so scroll-back
 * reuses the same signed URL (browser HTTP cache can hit) within the TTL window.
 */

import {
  IMPERSONATION_READONLY_CODE,
  IMPERSONATION_READONLY_MESSAGE,
  isImpersonationReadonlyPayload,
  notifyImpersonationReadonlyBlocked,
} from "@/lib/impersonation-readonly";

const BATCH_MAX = 48;
/** Keep slightly under server TTL (7200s) so we refresh before the signed URL dies. */
const CLIENT_CACHE_TTL_MS = 90 * 60 * 1000;

/** Default authenticated batch endpoint. Public link pages pass their own. */
export const DEFAULT_THUMBNAILS_ENDPOINT = "/api/media/thumbnails";

type CacheEntry = { url: string; expiresAt: number };

/** "thumb" = grid tile (default). "poster" = big video player (large poster from v154, else thumb). */
export type ThumbVariant = "thumb" | "poster";

function cacheKey(assetId: string, variant: ThumbVariant = "thumb"): string {
  return variant === "poster" ? `poster:${assetId}` : assetId;
}

const urlCache = new Map<string, CacheEntry>();
const inFlight = new Map<string, Promise<string | null>>();

export function getCachedThumbUrl(assetId: string, variant: ThumbVariant = "thumb"): string | null {
  const key = cacheKey(assetId, variant);
  const hit = urlCache.get(key);
  if (!hit) return null;
  if (Date.now() > hit.expiresAt) {
    urlCache.delete(key);
    return null;
  }
  return hit.url;
}

export function invalidateThumbUrl(assetId: string) {
  for (const key of [cacheKey(assetId, "thumb"), cacheKey(assetId, "poster")]) {
    urlCache.delete(key);
    inFlight.delete(key);
  }
}

function putCache(key: string, url: string | null) {
  if (!url) return;
  urlCache.set(key, { url, expiresAt: Date.now() + CLIENT_CACHE_TTL_MS });
}

async function fetchBatch(
  ids: string[],
  endpoint: string,
  variant: ThumbVariant = "thumb"
): Promise<Record<string, string | null>> {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(variant === "poster" ? { ids, variant } : { ids }),
  });

  const contentType = res.headers.get("content-type") || "";
  const rawText = await res.text();
  let parsed: unknown = null;
  if (rawText) {
    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = null;
    }
  }

  if (!res.ok) {
    const message =
      parsed && typeof parsed === "object" && parsed !== null && "error" in parsed
        ? String((parsed as { error?: unknown }).error ?? "")
        : "";
    console.warn("[media-thumbs] batch failed", {
      endpoint,
      status: res.status,
      ids: ids.length,
      contentType,
      bodyPreview: rawText.slice(0, 240),
      code:
        parsed && typeof parsed === "object" && parsed !== null && "code" in parsed
          ? (parsed as { code?: unknown }).code
          : undefined,
    });
    if (isImpersonationReadonlyPayload(parsed) || message.includes("read-only")) {
      notifyImpersonationReadonlyBlocked({
        message: message || IMPERSONATION_READONLY_MESSAGE,
        endpoint,
        status: res.status,
      });
    }
    return Object.fromEntries(ids.map((id) => [id, null]));
  }

  if (!parsed || typeof parsed !== "object") {
    console.warn("[media-thumbs] batch non-JSON response", {
      endpoint,
      status: res.status,
      contentType,
      bodyPreview: rawText.slice(0, 240),
    });
    return Object.fromEntries(ids.map((id) => [id, null]));
  }

  const data = parsed as { urls?: Record<string, string | null>; code?: string };
  if (data.code === IMPERSONATION_READONLY_CODE) {
    notifyImpersonationReadonlyBlocked({
      message: IMPERSONATION_READONLY_MESSAGE,
      endpoint,
      status: res.status,
    });
  }
  return data.urls ?? {};
}

/** Fetch thumbnail URLs for many assets in ≤48-id batches. Uses cache when warm. */
export async function fetchThumbUrls(
  assetIds: string[],
  options?: { force?: boolean; endpoint?: string; variant?: ThumbVariant }
): Promise<Record<string, string | null>> {
  const endpoint = options?.endpoint?.trim() || DEFAULT_THUMBNAILS_ENDPOINT;
  const variant = options?.variant ?? "thumb";
  const out: Record<string, string | null> = {};
  const need: string[] = [];

  for (const id of assetIds) {
    if (!id) continue;
    if (options?.force) invalidateThumbUrl(id);
    const cached = getCachedThumbUrl(id, variant);
    if (cached) {
      out[id] = cached;
      continue;
    }
    const pending = inFlight.get(cacheKey(id, variant));
    if (pending) {
      out[id] = await pending;
      continue;
    }
    need.push(id);
  }

  for (let i = 0; i < need.length; i += BATCH_MAX) {
    const chunk = need.slice(i, i + BATCH_MAX);
    const deferred = chunk.map((id) => {
      let resolve!: (v: string | null) => void;
      const promise = new Promise<string | null>((r) => {
        resolve = r;
      });
      inFlight.set(cacheKey(id, variant), promise);
      return { id, resolve, promise };
    });

    try {
      const urls = await fetchBatch(chunk, endpoint, variant);
      for (const { id, resolve } of deferred) {
        const url = urls[id] ?? null;
        putCache(cacheKey(id, variant), url);
        out[id] = url;
        resolve(url);
        inFlight.delete(cacheKey(id, variant));
      }
    } catch {
      for (const { id, resolve } of deferred) {
        out[id] = null;
        resolve(null);
        inFlight.delete(cacheKey(id, variant));
      }
    }
  }

  return out;
}

/**
 * Debounced queue: cards call request(id) on intersection; one network round-trip
 * covers the visible page.
 */
export function createThumbRequestQueue(
  onUrls: (urls: Record<string, string>, attemptedIds?: string[]) => void,
  options?: { endpoint?: string; variant?: ThumbVariant }
): { request: (id: string) => void; flush: () => void; reset: () => void } {
  const endpoint = options?.endpoint?.trim() || DEFAULT_THUMBNAILS_ENDPOINT;
  const variant = options?.variant ?? "thumb";
  const pending = new Set<string>();
  let timer: ReturnType<typeof setTimeout> | null = null;

  const flush = () => {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
    const ids = Array.from(pending);
    pending.clear();
    if (!ids.length) return;

    const immediate: Record<string, string> = {};
    const toFetch: string[] = [];
    for (const id of ids) {
      const cached = getCachedThumbUrl(id, variant);
      if (cached) immediate[id] = cached;
      else toFetch.push(id);
    }
    if (Object.keys(immediate).length) onUrls(immediate, Object.keys(immediate));

    if (!toFetch.length) return;
    void fetchThumbUrls(toFetch, { endpoint, variant }).then((urls) => {
      const found: Record<string, string> = {};
      for (const [id, url] of Object.entries(urls)) {
        if (url) found[id] = url;
      }
      // Always settle — callers clear loading state even when signing returns nulls.
      onUrls(found, toFetch);
    });
  };

  return {
    request(id: string) {
      if (!id) return;
      const cached = getCachedThumbUrl(id, variant);
      if (cached) {
        onUrls({ [id]: cached }, [id]);
        return;
      }
      pending.add(id);
      if (timer) clearTimeout(timer);
      timer = setTimeout(flush, 40);
    },
    flush,
    reset() {
      pending.clear();
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
    },
  };
}

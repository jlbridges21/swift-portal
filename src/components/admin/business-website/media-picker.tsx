"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useSurfacePortalTarget } from "@/components/brand/brand-provider";
import { Check, ChevronRight, Folder, ImageIcon, Loader2, Play, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { cn } from "@/lib/utils";
import { extractYouTubeId, getYouTubeThumbnail } from "@/lib/youtube";
import { fetchThumbUrls } from "@/lib/media-thumb-client";
import type { LibraryFolderSummary } from "@/lib/library-folder-types";
import type { WebsiteHeroMedia } from "@/lib/website/settings";

type LibraryItem = {
  id: string;
  kind: "photo" | "video" | string;
  title: string;
  project_name: string;
  media_source: string;
  youtube_url: string | null;
  embed_url: string | null;
  has_file: boolean;
};

const PAGE = 48;

const byName = (a: LibraryFolderSummary, b: LibraryFolderSummary) =>
  a.name.localeCompare(b.name, undefined, { sensitivity: "base", numeric: true });

/**
 * Pick a photo or video already in ShootPortal for the website. Mirrors the Media tab: the
 * business's Media folders (and subfolders) to browse, plus search across everything or inside
 * the open folder. Media of projects in the trash is left out — it can't be shown here and
 * would disappear from the website once the project is deleted for good.
 */
export function MediaPickerModal({
  kind,
  title,
  selectedId,
  onSelect,
  onClose,
}: {
  kind: "photo" | "video";
  /** Heading for this use (hero image, About photo…). */
  title?: string;
  selectedId: string | null;
  onSelect: (media: WebsiteHeroMedia) => void;
  onClose: () => void;
}) {
  const [items, setItems] = useState<LibraryItem[]>([]);
  const [total, setTotal] = useState(0);
  const portalTarget = useSurfacePortalTarget();
  const [thumbs, setThumbs] = useState<Record<string, string | null>>({});
  const [broken, setBroken] = useState<Set<string>>(() => new Set());
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [query, setQuery] = useState("");
  const [folders, setFolders] = useState<LibraryFolderSummary[]>([]);
  const [path, setPath] = useState<{ id: string; name: string }[]>([]);
  const [picked, setPicked] = useState<LibraryItem | null>(null);
  const [pickedId, setPickedId] = useState<string | null>(selectedId);
  const reqId = useRef(0);
  const folderId = path[path.length - 1]?.id ?? null;
  const noun = kind === "photo" ? "photo" : "video";

  useEffect(() => {
    const t = setTimeout(() => setQuery(q.trim()), 300);
    return () => clearTimeout(t);
  }, [q]);

  /** Signed thumbnails through the shared cache (one request per 48, reused on scroll-back). */
  const loadThumbs = useCallback(async (ids: string[]) => {
    const need = [...new Set(ids.filter(Boolean))];
    if (!need.length) return;
    const urls = await fetchThumbUrls(need);
    setThumbs((prev) => ({ ...prev, ...urls }));
  }, []);

  // Media folders (same list as the Media tab). No folders yet, or folders not set up → none shown.
  useEffect(() => {
    let live = true;
    void fetch("/api/library-folders", { credentials: "include", cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { folders?: LibraryFolderSummary[] } | null) => {
        if (!live || !data?.folders) return;
        setFolders(data.folders);
        void loadThumbs(data.folders.flatMap((f) => [f.coverAssetId, f.autoCoverAssetId].filter((id): id is string => !!id)));
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [loadThumbs]);

  const load = useCallback(
    async (nextPage: number, replace: boolean) => {
      const id = ++reqId.current;
      setLoading(true);
      setError(null);
      if (replace) setItems([]);
      try {
        const qs = new URLSearchParams({ type: kind, page: String(nextPage), limit: String(PAGE), active: "1" });
        if (query) qs.set("q", query);
        if (folderId) {
          qs.set("library_folder", folderId);
          qs.set("sort", "added");
        }
        const res = await fetch(`/api/media/library?${qs}`, { credentials: "include" });
        const data = (await res.json()) as { assets?: LibraryItem[]; hasMore?: boolean; total?: number; error?: string };
        if (!res.ok) throw new Error(data.error || "Could not load your media.");
        if (id !== reqId.current) return;
        const assets = (data.assets ?? []).filter((a) => a.kind === kind);
        setItems((prev) => (replace ? assets : [...prev, ...assets]));
        setHasMore(Boolean(data.hasMore));
        setTotal(data.total ?? assets.length);
        setPage(nextPage);
        void loadThumbs(assets.filter((a) => a.media_source !== "youtube").map((a) => a.id));
      } catch (e) {
        if (id === reqId.current) setError(e instanceof Error ? e.message : "Could not load your media.");
      } finally {
        if (id === reqId.current) setLoading(false);
      }
    },
    [kind, query, folderId, loadThumbs]
  );

  useEffect(() => {
    void load(1, true);
  }, [load]);

  /** Subfolders of the open folder; while searching from the top, any folder whose name matches. */
  const shownFolders = useMemo(() => {
    const needle = query.toLowerCase();
    if (needle && !folderId) return folders.filter((f) => f.name.toLowerCase().includes(needle)).sort(byName);
    const children = folders.filter((f) => (f.parentId ?? null) === folderId);
    return (needle ? children.filter((f) => f.name.toLowerCase().includes(needle)) : children).sort(byName);
  }, [folders, folderId, query]);

  const openFolder = (f: LibraryFolderSummary) => {
    // Rebuild the trail from the folder tree so a folder found by search still shows where it lives.
    const byId = new Map(folders.map((x) => [x.id, x]));
    const trail: { id: string; name: string }[] = [];
    for (let cur: LibraryFolderSummary | undefined = f; cur && trail.length < 12; cur = cur.parentId ? byId.get(cur.parentId) : undefined) {
      trail.unshift({ id: cur.id, name: cur.name });
    }
    setPath(trail);
    setQ("");
    setQuery("");
  };

  const thumbFor = (a: LibraryItem) =>
    a.media_source === "youtube" ? getYouTubeThumbnail(a.youtube_url || a.embed_url || "") : thumbs[a.id] ?? null;

  /** Manual cover, else the automatic one; skips covers that can't be shown. */
  const folderCover = (f: LibraryFolderSummary): { id: string; url: string } | null => {
    for (const id of [f.coverAssetId, f.autoCoverAssetId]) {
      const url = id && !broken.has(id) ? thumbs[id] : null;
      if (id && url) return { id, url };
    }
    return null;
  };

  const markBroken = (id: string) => setBroken((prev) => (prev.has(id) ? prev : new Set(prev).add(id)));

  const toMedia = (a: LibraryItem): WebsiteHeroMedia => {
    const youtubeId = a.media_source === "youtube" ? extractYouTubeId(a.youtube_url || a.embed_url || "") ?? "" : "";
    return { id: a.id, source: youtubeId ? "youtube" : "upload", youtubeId };
  };

  const pick = (a: LibraryItem) => {
    setPicked(a);
    setPickedId(a.id);
  };

  // The saved choice counts as picked once it shows up in a list.
  const chosen = picked ?? items.find((i) => i.id === pickedId) ?? null;

  // Videos must be playable: an uploaded file or a YouTube video.
  const usable = (a: LibraryItem) => kind === "photo" || a.has_file || a.media_source === "youtube";

  if (!portalTarget) return null;

  const searching = Boolean(query);
  const here = path[path.length - 1]?.name;

  // Portaled to <body>: page containers (the settings editor shell, sticky header) can't stack
  // over it or clip its top edge.
  return createPortal(
    <Modal
      open
      onClose={onClose}
      title={title ?? (kind === "photo" ? "Choose a photo" : "Choose a video")}
      className="max-w-5xl sm:rounded-2xl"
      footer={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="min-w-0 truncate text-xs text-muted">
            {chosen ? (
              <>
                Selected: <span className="font-medium text-foreground">{chosen.title || chosen.project_name || "Untitled"}</span>
              </>
            ) : (
              <>Only the {noun} you choose appears on your website.</>
            )}
          </p>
          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="button" variant="accent" disabled={!chosen} onClick={() => chosen && onSelect(toMedia(chosen))}>
              <Check className="h-4 w-4" /> Use this {noun}
            </Button>
          </div>
        </div>
      }
    >
      {/* Steady height while moving between folders, so the window doesn't jump. */}
      <div className="min-h-[min(60vh,560px)] space-y-5 pb-2">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={here ? `Search in ${here}` : kind === "photo" ? "Search folders, projects, clients or file names" : "Search your videos"}
            className="h-11 rounded-full bg-subtle pl-10 pr-10 surface-dark:bg-subtle"
            aria-label="Search media"
          />
          {q ? (
            <button
              type="button"
              onClick={() => setQ("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-black/5 hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>

        {folders.length ? (
          <nav aria-label="Folder" className="flex flex-wrap items-center gap-1 text-sm">
            <button
              type="button"
              onClick={() => setPath([])}
              className={cn("rounded-md px-1.5 py-0.5", path.length ? "text-muted hover:bg-black/5 hover:text-foreground" : "font-semibold text-foreground")}
            >
              All {noun}s
            </button>
            {path.map((p, i) => (
              <span key={p.id} className="flex items-center gap-1">
                <ChevronRight className="h-3.5 w-3.5 text-muted" />
                <button
                  type="button"
                  onClick={() => setPath(path.slice(0, i + 1))}
                  className={cn("max-w-[14rem] truncate rounded-md px-1.5 py-0.5", i === path.length - 1 ? "font-semibold text-foreground" : "text-muted hover:bg-black/5 hover:text-foreground")}
                >
                  {p.name}
                </button>
              </span>
            ))}
          </nav>
        ) : null}

        {shownFolders.length ? (
          <section aria-label="Folders">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">
              {searching && !folderId ? "Matching folders" : folderId ? "Folders inside" : "Your folders"}
            </h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {shownFolders.map((f) => {
                const cover = folderCover(f);
                const parts = [f.itemCount ? `${f.itemCount} item${f.itemCount === 1 ? "" : "s"}` : null, f.subfolderCount ? `${f.subfolderCount} folder${f.subfolderCount === 1 ? "" : "s"}` : null].filter(Boolean);
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => openFolder(f)}
                    className="group flex items-center gap-3 rounded-xl border border-border bg-white p-2 text-left transition hover:border-accent/40 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 surface-dark:bg-subtle"
                  >
                    <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-slate-100 surface-dark:bg-black/20">
                      {cover ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={cover.url} alt="" className="h-full w-full object-cover" onError={() => markBroken(cover.id)} />
                      ) : (
                        <Folder className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 text-muted" />
                      )}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium text-foreground">{f.name}</span>
                      <span className="block truncate text-xs text-muted">{parts.join(" · ") || "Empty"}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        ) : null}

        <section aria-label={kind === "photo" ? "Photos" : "Videos"}>
          {folders.length || searching ? (
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">
              {searching ? `${noun}s matching “${query}”` : here ? `${noun}s in ${here}` : `All ${noun}s`}
              {!loading || items.length ? <span className="ml-1.5 font-normal normal-case tracking-normal">({total})</span> : null}
            </h3>
          ) : null}
          {error ? <p className="text-sm text-red-700">{error}</p> : null}
          {!loading && !items.length && !error ? (
            <div className="rounded-2xl border border-dashed border-border px-6 py-12 text-center text-sm text-muted">
              {searching
                ? here
                  ? `No ${noun}s in ${here} match that search.`
                  : shownFolders.length
                    ? `No ${noun}s match that search. Try one of the folders above.`
                    : "Nothing matches that search."
                : here
                  ? `No ${noun}s directly in this folder${shownFolders.length ? " — open a folder above" : ""}.`
                  : kind === "photo"
                    ? "No photos in ShootPortal yet. Upload project photos in Media first."
                    : "No videos in ShootPortal yet."}
            </div>
          ) : null}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {items.map((a) => {
              const thumb = broken.has(a.id) ? null : thumbFor(a);
              const ok = usable(a);
              const on = chosen?.id === a.id;
              return (
                <button
                  key={a.id}
                  type="button"
                  disabled={!ok}
                  onClick={() => pick(a)}
                  onDoubleClick={() => {
                    pick(a);
                    if (ok) onSelect(toMedia(a));
                  }}
                  aria-pressed={on}
                  title={a.title || undefined}
                  className={cn("group text-left outline-none", !ok && "cursor-not-allowed opacity-40")}
                >
                  <div
                    className={cn(
                      "relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100 ring-offset-2 transition surface-dark:bg-subtle",
                      on ? "ring-2 ring-accent" : "ring-1 ring-black/5 group-hover:ring-black/15 group-focus-visible:ring-2 group-focus-visible:ring-accent/60"
                    )}
                  >
                    {thumb ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={thumb}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                        loading="lazy"
                        onError={() => markBroken(a.id)}
                      />
                    ) : thumbs[a.id] === undefined && a.media_source !== "youtube" && !broken.has(a.id) ? (
                      <span className="absolute inset-0 animate-pulse bg-slate-200/70 surface-dark:bg-white/5" />
                    ) : (
                      <ImageIcon className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 text-muted" />
                    )}
                    {kind === "video" ? (
                      <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur">
                        <Play className="h-2.5 w-2.5 fill-current" /> {a.media_source === "youtube" ? "YouTube" : "Video"}
                      </span>
                    ) : null}
                    <span
                      className={cn(
                        "absolute right-2 top-2 inline-flex h-6 w-6 items-center justify-center rounded-full border-2 transition",
                        on ? "border-accent bg-accent text-white" : "border-white/90 bg-black/20 text-transparent opacity-0 group-hover:opacity-100"
                      )}
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <p className="mt-1.5 truncate px-0.5 text-xs text-muted">{a.project_name || a.title || "Untitled"}</p>
                </button>
              );
            })}
          </div>
        </section>
        {loading ? (
          <p className="flex items-center justify-center gap-2 py-4 text-sm text-muted">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading your media…
          </p>
        ) : hasMore ? (
          <div className="flex justify-center">
            <Button type="button" variant="outline" size="sm" className="rounded-full" onClick={() => void load(page + 1, false)}>
              Load more
            </Button>
          </div>
        ) : null}
      </div>
    </Modal>,
    portalTarget
  );
}

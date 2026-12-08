"use client";

import { useEffect, useMemo, useState } from "react";
import { Clock, Heart, LayoutTemplate, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { cn } from "@/lib/utils";
import { BUILT_IN_TEMPLATES, TEMPLATE_CATEGORY_LABELS } from "@/lib/studio/catalog/templates";
import type { Aspect, TemplateDefinition } from "@/lib/studio/catalog/types";
import { TemplatePreview } from "./template-preview";

interface CustomTemplate {
  id: string;
  name: string;
  description: string | null;
  aspect: Aspect;
  durationSeconds: number | null;
  thumbnailUrl: string | null;
  updatedAt: string;
}

function durationLabel(range: [number, number]): string {
  const fmt = (s: number) => (s >= 60 ? `${Math.round((s / 60) * 10) / 10} min` : `${s} s`);
  return `${fmt(range[0])}–${fmt(range[1])}`;
}

export function TemplateGallery({ onStart }: { onStart: (templateId: string) => void }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [aspect, setAspect] = useState<Aspect | "all">("all");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [custom, setCustom] = useState<CustomTemplate[]>([]);
  const [detail, setDetail] = useState<TemplateDefinition | null>(null);

  useEffect(() => {
    let cancelled = false;
    void fetch("/api/admin/studio/preferences", { credentials: "same-origin" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { prefs?: { favoriteTemplates?: string[] } } | null) => {
        if (!cancelled && data?.prefs?.favoriteTemplates) setFavorites(data.prefs.favoriteTemplates);
      })
      .catch(() => undefined);
    void fetch("/api/admin/studio/templates", { credentials: "same-origin" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { templates?: CustomTemplate[] } | null) => {
        if (!cancelled && data?.templates) setCustom(data.templates);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  const toggleFavorite = (id: string) => {
    const next = favorites.includes(id) ? favorites.filter((f) => f !== id) : [...favorites, id];
    setFavorites(next);
    void fetch("/api/admin/studio/preferences", {
      method: "PATCH",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ favoriteTemplates: next }),
    });
  };

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BUILT_IN_TEMPLATES.filter((t) => {
      if (category !== "all" && t.category !== category) return false;
      if (aspect !== "all" && !t.aspects.includes(aspect)) return false;
      if (favoritesOnly && !favorites.includes(t.id)) return false;
      if (q && ![t.name, t.tagline, t.description].some((v) => v.toLowerCase().includes(q))) return false;
      return true;
    });
  }, [query, category, aspect, favoritesOnly, favorites]);

  const categories = useMemo(() => [...new Set(BUILT_IN_TEMPLATES.map((t) => t.category))], []);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5">
          <Chip active={category === "all"} onClick={() => setCategory("all")}>
            All
          </Chip>
          {categories.map((c) => (
            <Chip key={c} active={category === c} onClick={() => setCategory(c)}>
              {TEMPLATE_CATEGORY_LABELS[c]}
            </Chip>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="relative">
            <span className="sr-only">Search templates</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search templates" className="h-9 w-56 pl-9" />
          </label>
          <select
            aria-label="Shape"
            value={aspect}
            onChange={(e) => setAspect(e.target.value as Aspect | "all")}
            className="h-9 rounded-lg border border-border bg-card px-2 text-sm"
          >
            <option value="all">Any shape</option>
            <option value="16:9">Landscape 16:9</option>
            <option value="9:16">Vertical 9:16</option>
            <option value="1:1">Square 1:1</option>
            <option value="4:5">Portrait 4:5</option>
          </select>
          <Button variant={favoritesOnly ? "accent" : "outline"} size="sm" onClick={() => setFavoritesOnly((v) => !v)} aria-pressed={favoritesOnly}>
            <Heart className={cn("h-4 w-4", favoritesOnly && "fill-current")} /> Favorites
          </Button>
        </div>
      </div>

      {custom.length > 0 && !favoritesOnly && (
        <div>
          <h3 className="mb-2 text-sm font-semibold text-heading">Your business templates</h3>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {custom.map((t) => (
              <li key={t.id} className="overflow-hidden rounded-xl border border-border bg-card">
                <div className="aspect-video bg-slate-900">
                  {t.thumbnailUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element -- signed storage URL
                    <img src={t.thumbnailUrl} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center text-slate-500">
                      <LayoutTemplate className="h-8 w-8" />
                    </div>
                  )}
                </div>
                <div className="space-y-2 p-3">
                  <p className="truncate text-sm font-semibold text-heading">{t.name}</p>
                  {t.description && <p className="line-clamp-2 text-xs text-muted">{t.description}</p>}
                  <Button size="sm" variant="accent" onClick={() => onStart(`custom:${t.id}`)}>
                    Use template
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {list.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted">No templates match those filters.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((t) => (
            <li key={t.id} className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition hover:shadow-md">
              <button type="button" onClick={() => setDetail(t)} className="relative block text-left" aria-label={`Preview ${t.name}`}>
                <TemplatePreview template={t} compact />
              </button>
              <div className="flex flex-1 flex-col gap-1 p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-heading">{t.name}</h3>
                    <p className="truncate text-xs text-muted">{t.tagline}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleFavorite(t.id)}
                    aria-pressed={favorites.includes(t.id)}
                    aria-label={favorites.includes(t.id) ? `Remove ${t.name} from favorites` : `Add ${t.name} to favorites`}
                    className="rounded-md p-1 text-muted hover:text-rose-500"
                  >
                    <Heart className={cn("h-4 w-4", favorites.includes(t.id) && "fill-rose-500 text-rose-500")} />
                  </button>
                </div>
                <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-2 text-[11px] text-muted">
                  <span className="inline-flex items-center gap-1 rounded-full bg-subtle px-2 py-0.5">
                    <Clock className="h-3 w-3" /> {durationLabel(t.durationRange)}
                  </span>
                  {t.aspects.map((a) => (
                    <span key={a} className="rounded-full bg-subtle px-2 py-0.5">
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {detail && (
        <Modal
          open
          onClose={() => setDetail(null)}
          title={detail.name}
          className="max-w-3xl"
          footer={
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setDetail(null)}>
                Close
              </Button>
              <Button
                variant="accent"
                onClick={() => {
                  const id = detail.id;
                  setDetail(null);
                  onStart(id);
                }}
              >
                Start editing
              </Button>
            </div>
          }
        >
          <div className="space-y-4">
            <TemplatePreview template={detail} />
            <p className="text-sm text-foreground">{detail.description}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wide text-muted">Structure</h4>
                <ol className="mt-1 space-y-1 text-sm">
                  {detail.sections.map((s, i) => (
                    <li key={s.id} className="flex gap-2">
                      <span className="w-4 text-muted">{i + 1}.</span>
                      <span>{s.label}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wide text-muted">Recommended footage</h4>
                <ul className="mt-1 list-disc space-y-1 pl-4 text-sm">
                  {detail.footageTips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-muted">
                  {durationLabel(detail.durationRange)} · {detail.aspects.join(" · ")} ·{" "}
                  {detail.branding === "none" ? "No branding" : detail.branding === "required" ? "Uses your brand kit" : "Branding optional"}
                </p>
              </div>
            </div>
            <p className="text-xs text-muted">
              The preview shows the template&rsquo;s pacing, titles and transitions with placeholder shapes; your footage fills every shot.
            </p>
          </div>
        </Modal>
      )}
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-3 py-1 text-xs font-medium transition",
        active ? "border-accent bg-accent text-accent-foreground" : "border-border bg-card text-muted hover:text-heading"
      )}
    >
      {children}
    </button>
  );
}

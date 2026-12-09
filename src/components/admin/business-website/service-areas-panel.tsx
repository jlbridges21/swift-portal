"use client";

import { useMemo, useState, type ReactNode } from "react";
import { DndContext, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors, type DragEndEvent } from "@dnd-kit/core";
import { SortableContext, arrayMove, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { ArrowDown, ArrowLeft, ArrowUp, ChevronDown, Eye, GripVertical, Image as ImageIcon, MapPin, Pencil, Plus, RotateCcw, Search, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { IMAGE_UPLOAD_HINT } from "@/lib/optimize-upload-image";
import { LOCAL_LIMITS, cityLabel, orderServiceAreaCities, type ServiceAreaContentPicks, type WebsiteServiceAreaCity, type WebsiteServiceAreas } from "@/lib/website/local-settings";
import type { CityIndexReason, CitySuggestion } from "@/lib/website/local-pages";
import type { SiteService } from "@/lib/website/view";
import { UploadImageButton } from "@/components/admin/business-website/upload-image-button";
import { SeoCount } from "@/components/admin/business-website/faq-panel";

export type CityDefaults = { headline: string; body: string; seoTitle: string; seoDescription: string; picks: ServiceAreaContentPicks };

export function serviceAreasSummary(sa: WebsiteServiceAreas): string {
  const on = sa.cities.filter((c) => c.enabled).length;
  if (!sa.enabled) return sa.cities.length ? `Off · ${sa.cities.length} city page${sa.cities.length === 1 ? "" : "s"} saved` : "Pages for the cities you serve.";
  return `On · ${on} city page${on === 1 ? "" : "s"}`;
}

const REASON_LABEL: Record<CityIndexReason, string> = {
  custom: "your own description",
  "local-info": "local details",
  photo: "a city photo",
  "local-work": "local portfolio work",
  "local-data": "local Census details",
  template: "",
};

const LOCAL_EXPERTISE_IDEAS = [
  "Experience photographing waterfront properties",
  "Familiarity with local communities",
  "Previous commercial or residential projects",
  "Experience photographing condominiums",
  "Knowledge of local property types",
  "Services commonly requested in the area",
];

/**
 * Settings → Business Website → Service Areas: the feature switch, the Service Areas index copy,
 * and every city page (add, edit, turn on/off, remove).
 */
export function ServiceAreasPanel({
  value,
  onChange,
  autoIntro,
  indexing,
  siteHost,
  onAdd,
  onPreview,
  onEdit,
}: {
  value: WebsiteServiceAreas;
  onChange: (next: WebsiteServiceAreas) => void;
  autoIntro: string;
  indexing: Map<string, { indexable: boolean; reasons: CityIndexReason[] }>;
  siteHost: string;
  onAdd: () => void;
  onPreview: (page: { key: "home" } | { key: "service-areas" } | { key: "service-area"; slug: string }) => void;
  onEdit: (slug: string) => void;
}) {
  const [filter, setFilter] = useState("");
  const [seoOpen, setSeoOpen] = useState(false);
  const [removing, setRemoving] = useState<WebsiteServiceAreaCity | null>(null);
  const set = (patch: Partial<WebsiteServiceAreas>) => onChange({ ...value, ...patch });
  const setCity = (slug: string, patch: Partial<WebsiteServiceAreaCity>) =>
    set({ cities: value.cities.map((c) => (c.slug === slug ? { ...c, ...patch, updatedAt: new Date().toISOString() } : c)) });

  const [announcement, setAnnouncement] = useState("");
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }));

  // Same order as the public site: A→Z by state then city, or the business's own order once they reorder.
  const ordered = useMemo(() => orderServiceAreaCities(value.cities, value.order), [value.cities, value.order]);
  const f = filter.trim().toLowerCase();
  const visible = f ? ordered.filter((c) => `${c.city} ${c.stateAbbr} ${c.stateName}`.toLowerCase().includes(f)) : ordered;
  const canReorder = !f && ordered.length > 1;

  /** Any move saves the full list as shown (alphabetical included) and switches to the business's own order. */
  const moveCity = (from: number, to: number) => {
    if (!canReorder || from === to || from < 0 || to < 0 || from >= ordered.length || to >= ordered.length) return;
    const cities = arrayMove(ordered, from, to);
    set({ order: "custom", cities });
    setAnnouncement(`${cityLabel(ordered[from])} moved to position ${to + 1} of ${cities.length}.`);
  };
  const onDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    moveCity(
      ordered.findIndex((c) => c.slug === active.id),
      ordered.findIndex((c) => c.slug === over.id)
    );
  };

  return (
    <div className="space-y-5">
      <label className="flex items-center justify-between gap-3 text-sm">
        <span>
          Show a Service Areas page
          <span className="block text-xs text-muted">Create dedicated website pages for the cities you serve to help potential clients find your business through local searches.</span>
        </span>
        <Switch
          checked={value.enabled}
          onCheckedChange={(enabled) => {
            set({ enabled });
            if (enabled && value.cities.some((c) => c.enabled)) onPreview({ key: "service-areas" });
          }}
        />
      </label>

      {value.enabled && !value.cities.length ? (
        <div className="rounded-xl border border-accent/30 bg-accent/5 p-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-heading">
            <MapPin className="h-4 w-4 text-accent" /> Add the cities you serve
          </p>
          <p className="mt-1 text-sm text-muted">Enter a ZIP code or search for a city, pick the places you work, and we’ll create a page for each one — written and designed for you.</p>
          <Button type="button" variant="accent" size="sm" className="mt-3" onClick={onAdd}>
            <Plus className="h-4 w-4" /> Add Service Areas
          </Button>
        </div>
      ) : null}

      {!value.enabled && value.cities.length ? (
        <p className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900">Service Areas are off. Your city pages are saved and come back when you turn it on.</p>
      ) : null}

      {value.cities.length ? (
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <Label>City pages ({value.cities.length})</Label>
            <Button type="button" variant="outline" size="sm" onClick={onAdd}>
              <Plus className="h-4 w-4" /> Add Service Areas
            </Button>
          </div>
          {value.cities.length > 1 ? (
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs text-muted">
              <span>{f ? "Clear search to reorder." : value.order === "custom" ? "Shown on your website in this order." : "Shown A to Z. Drag a city to set your own order."}</span>
              {value.order === "custom" ? (
                <button
                  type="button"
                  className="font-medium text-accent hover:underline"
                  onClick={() => {
                    set({ order: "alphabetical", cities: orderServiceAreaCities(value.cities, "alphabetical") });
                    setAnnouncement("Cities sorted A to Z.");
                  }}
                >
                  Sort A→Z
                </button>
              ) : null}
            </div>
          ) : null}
          {value.cities.length > 8 ? (
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
              <Input aria-label="Search your city pages" value={filter} placeholder="Search your cities" className="h-9 pl-9" onChange={(e) => setFilter(e.target.value)} />
            </div>
          ) : null}
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
            <SortableContext items={visible.map((c) => c.slug)} strategy={verticalListSortingStrategy}>
              <ul aria-label="City pages" className="max-h-[28rem] divide-y divide-border overflow-y-auto rounded-lg border border-border">
                {visible.map((c) => {
                  const idx = indexing.get(c.slug);
                  const position = ordered.indexOf(c);
                  return (
                    <SortableCityRow
                      key={c.slug}
                      city={c}
                      reorder={canReorder}
                      isFirst={position === 0}
                      isLast={position === ordered.length - 1}
                      onMove={(direction) => moveCity(position, position + direction)}
                    >
                      <Switch checked={c.enabled} onCheckedChange={(enabled) => setCity(c.slug, { enabled })} aria-label={`Show the ${cityLabel(c)} page`} />
                      <button type="button" className="min-w-0 flex-1 text-left" onClick={() => onEdit(c.slug)}>
                        <span className={cn("block truncate text-sm font-medium", c.enabled ? "text-heading" : "text-muted")}>{cityLabel(c)}</span>
                        <span className="block truncate text-[11px] text-muted">
                          {!c.enabled ? "Off — not on your website" : idx?.reasons.some((r) => r !== "template" && r !== "local-data") ? "On website · includes your local content" : "On website"}
                        </span>
                      </button>
                      <Button type="button" variant="ghost" size="icon" className="h-11 w-11 shrink-0 text-muted sm:h-9 sm:w-9" aria-label={`Preview ${cityLabel(c)}`} onClick={() => onPreview({ key: "service-area", slug: c.slug })}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button type="button" variant="ghost" size="icon" className="hidden h-9 w-9 shrink-0 text-muted sm:inline-flex" aria-label={`Edit ${cityLabel(c)}`} onClick={() => onEdit(c.slug)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button type="button" variant="ghost" size="icon" className="h-11 w-11 shrink-0 text-muted hover:text-red-700 sm:h-9 sm:w-9" aria-label={`Remove ${cityLabel(c)}`} onClick={() => setRemoving(c)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </SortableCityRow>
                  );
                })}
                {!visible.length ? <li className="px-3 py-3 text-sm text-muted">No cities match “{filter}”.</li> : null}
              </ul>
            </SortableContext>
          </DndContext>
          <p className="sr-only" aria-live="polite">
            {announcement}
          </p>
        </div>
      ) : null}

      {value.enabled || value.cities.length ? (
        <>
          <div className="space-y-1.5 border-t border-border pt-4">
            <Label htmlFor="areas-headline">Service Areas page headline</Label>
            <Input id="areas-headline" value={value.headline} maxLength={LOCAL_LIMITS.areasHeadline} placeholder="Areas We Serve" onChange={(e) => set({ headline: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="areas-intro">Introduction</Label>
            <Textarea id="areas-intro" rows={3} value={value.intro} maxLength={LOCAL_LIMITS.areasIntro} placeholder={autoIntro} onChange={(e) => set({ intro: e.target.value })} />
            <p className="text-xs text-muted">Leave blank for the text shown in gray.</p>
          </div>
          <label className="flex items-center justify-between gap-3 text-sm">
            <span>
              Show a map of your service areas
              <span className="block text-xs text-muted">Drawn automatically from your cities, in your template’s style.</span>
            </span>
            <Switch checked={value.showMap} onCheckedChange={(showMap) => set({ showMap })} />
          </label>
          <label className="flex items-center justify-between gap-3 text-sm">
            <span>
              Show service areas on the homepage
              <span className="block text-xs text-muted">{value.showMap ? "Your map and cities, linking to each city page." : "Your cities, linking to each city page."}</span>
            </span>
            <Switch
              checked={value.showOnHome}
              onCheckedChange={(showOnHome) => {
                set({ showOnHome });
                if (showOnHome) onPreview({ key: "home" });
              }}
            />
          </label>
          <div className="border-t border-border pt-3">
            <button type="button" onClick={() => setSeoOpen((o) => !o)} className="flex w-full items-center justify-between text-sm font-medium text-heading" aria-expanded={seoOpen}>
              Advanced SEO
              <ChevronDown className={cn("h-4 w-4 text-muted transition", seoOpen && "rotate-180")} />
            </button>
            {seoOpen ? (
              <div className="mt-3 space-y-3">
                <div className="space-y-1.5">
                  <Label htmlFor="areas-seo-title">Search title (optional)</Label>
                  <Input id="areas-seo-title" value={value.seoTitle} maxLength={LOCAL_LIMITS.seoTitle} placeholder={`${value.headline || "Areas We Serve"} | Your business`} onChange={(e) => set({ seoTitle: e.target.value })} />
                  <SeoCount value={value.seoTitle} ideal={60} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="areas-seo-desc">Search description (optional)</Label>
                  <Textarea id="areas-seo-desc" rows={2} value={value.seoDescription} maxLength={LOCAL_LIMITS.seoDescription} onChange={(e) => set({ seoDescription: e.target.value })} />
                  <SeoCount value={value.seoDescription} ideal={155} />
                </div>
                <p className="text-xs text-muted">
                  Page address: <span className="font-medium text-heading">{siteHost}/service-areas</span>
                </p>
              </div>
            ) : null}
          </div>
        </>
      ) : null}

      <ConfirmDialog
        open={Boolean(removing)}
        onClose={() => setRemoving(null)}
        onConfirm={() => {
          if (removing) set({ cities: value.cities.filter((c) => c.slug !== removing.slug) });
          setRemoving(null);
        }}
        title={removing ? `Remove ${cityLabel(removing)}?` : "Remove city?"}
        confirmLabel="Remove page"
        destructive
      >
        <p className="text-sm text-muted">
          This deletes the page and anything you wrote for it when you save your website. To hide it but keep your edits, turn it off instead.
        </p>
      </ConfirmDialog>
    </div>
  );
}

/**
 * One city row: a drag handle (pointer or keyboard: space, then arrow keys) on wider screens, and
 * up/down buttons everywhere (44px on phones) for touch and keyboard users.
 */
function SortableCityRow({
  city,
  reorder,
  isFirst,
  isLast,
  onMove,
  children,
}: {
  city: WebsiteServiceAreaCity;
  reorder: boolean;
  isFirst: boolean;
  isLast: boolean;
  onMove: (direction: -1 | 1) => void;
  children: ReactNode;
}) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id: city.slug, disabled: !reorder });
  const label = cityLabel(city);
  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn("relative flex items-center gap-1 bg-card py-1.5 pr-2 pl-3 sm:gap-2 sm:py-2.5 sm:pr-3 sm:pl-1", isDragging && "z-10 shadow-lg ring-1 ring-border")}
    >
      <button
        type="button"
        ref={setActivatorNodeRef}
        disabled={!reorder}
        className="hidden h-9 w-7 shrink-0 cursor-grab touch-none items-center justify-center rounded text-muted/60 hover:text-muted active:cursor-grabbing disabled:cursor-not-allowed disabled:opacity-30 sm:flex"
        aria-label={`Reorder ${label}. Press space, then arrow keys to move.`}
        {...attributes}
        {...listeners}
      >
        <GripVertical className="h-4 w-4" />
      </button>
      {children}
      <div className="flex shrink-0 items-center">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-11 w-11 text-muted sm:h-8 sm:w-8"
          aria-label={`Move ${label} up`}
          disabled={!reorder || isFirst}
          onClick={() => onMove(-1)}
        >
          <ArrowUp className="h-4 w-4" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-11 w-11 text-muted sm:h-8 sm:w-8"
          aria-label={`Move ${label} down`}
          disabled={!reorder || isLast}
          onClick={() => onMove(1)}
        >
          <ArrowDown className="h-4 w-4" />
        </Button>
      </div>
    </li>
  );
}

// ---------------------------------------------------------------------------
// City editor (opens in place of the panel list)
// ---------------------------------------------------------------------------

export function CityEditor({
  city,
  defaults,
  services,
  indexing,
  suggestions = [],
  siteHost,
  onChange,
  onBack,
  onPreview,
  onPickPhoto,
}: {
  city: WebsiteServiceAreaCity;
  /** Non-blocking ideas (citySuggestions) — never required to publish. */
  suggestions?: CitySuggestion[];
  defaults: CityDefaults;
  /** The business's active services as shown on the website (catalog prices). */
  services: SiteService[];
  indexing: { indexable: boolean; reasons: CityIndexReason[] } | undefined;
  siteHost: string;
  onChange: (next: WebsiteServiceAreaCity) => void;
  onBack: () => void;
  onPreview: () => void;
  onPickPhoto: () => void;
}) {
  const [svcOpen, setSvcOpen] = useState(Boolean(city.services));
  const [seoOpen, setSeoOpen] = useState(false);
  const set = (patch: Partial<WebsiteServiceAreaCity>) => onChange({ ...city, ...patch, updatedAt: new Date().toISOString() });
  const o = city.services ?? { hidden: [], hidePrice: [], descriptions: {} };
  const setO = (patch: Partial<typeof o>) => {
    const next = { ...o, ...patch };
    const empty = !next.hidden.length && !next.hidePrice.length && !Object.keys(next.descriptions).length;
    set({ services: empty ? null : next });
  };
  const hasPhoto = Boolean(city.heroImageMedia || city.heroImageUrl);
  const customized = Boolean(city.headline || city.body || city.seoTitle || city.seoDescription);
  const reasons = (indexing?.reasons ?? []).filter((r) => r !== "template").map((r) => REASON_LABEL[r]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
          <ArrowLeft className="h-4 w-4" /> All service areas
        </button>
        <Button type="button" variant="outline" size="sm" onClick={onPreview}>
          <Eye className="h-4 w-4" /> Preview page
        </Button>
      </div>

      <div className="rounded-lg border border-border p-3">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-base font-semibold text-heading">{cityLabel(city)}</p>
            <p className="truncate text-xs text-muted">
              {siteHost}/service-areas/{city.slug}
            </p>
          </div>
          <Switch checked={city.enabled} onCheckedChange={(enabled) => set({ enabled })} aria-label="Show this page on your website" />
        </div>
        <p className="mt-2 text-xs text-muted">
          {!city.enabled
            ? "Off — this page isn’t on your website. Your edits are kept."
            : reasons.length
              ? `On your website and in your sitemap — it includes ${reasons.join(", ")}.`
              : "On your website and in your sitemap."}
        </p>
      </div>

      {city.enabled && suggestions.length ? (
        <details className="group rounded-lg border border-border">
          <summary className="flex cursor-pointer list-none items-center justify-between px-3 py-2.5 text-sm font-medium text-heading [&::-webkit-details-marker]:hidden">
            <span>
              Ideas to make this page more useful
              <span className="block text-xs font-normal text-muted">Optional — your page is already published and in your sitemap.</span>
            </span>
            <ChevronDown className="h-4 w-4 text-muted transition group-open:rotate-180" />
          </summary>
          <ul className="space-y-1.5 border-t border-border px-3 py-3 text-xs text-muted">
            {suggestions.map((s) => (
              <li key={s.id} className="flex gap-2">
                <span aria-hidden className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                {s.text}
              </li>
            ))}
            <li className="pt-1 text-[11px]">Search engines decide on their own when pages are crawled, indexed and ranked.</li>
          </ul>
        </details>
      ) : null}

      <div className="space-y-2">
        <Label>Page photo (optional)</Label>
        {hasPhoto ? (
          <div className="relative aspect-[16/9] w-full max-w-xs overflow-hidden rounded-lg border border-border bg-slate-100 surface-dark:bg-subtle">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={city.heroImageMedia ? `/api/admin/website/media/${city.heroImageMedia.id}?s=medium` : city.heroImageUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        ) : (
          <p className="text-xs text-muted">Without a photo, the page opens with a designed text header in your template’s style.</p>
        )}
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onPickPhoto}>
            <ImageIcon className="h-4 w-4" /> {hasPhoto ? "Replace from your media" : "Select from your media"}
          </Button>
          <UploadImageButton label={hasPhoto ? "Upload a different photo" : "Upload photo"} onUploaded={(heroImageUrl) => set({ heroImageUrl, heroImageMedia: null })} />
          {hasPhoto ? (
            <Button type="button" variant="ghost" size="sm" onClick={() => set({ heroImageMedia: null, heroImageUrl: "" })}>
              Remove
            </Button>
          ) : null}
        </div>
        {hasPhoto ? (
          <div className="space-y-1.5">
            <Label htmlFor="city-alt" className="text-xs">
              Photo description (alt text)
            </Label>
            <Input id="city-alt" value={city.heroAlt} maxLength={LOCAL_LIMITS.cityHeroAlt} placeholder={`Describe the photo, e.g. “Aerial view of a beachfront home in ${city.city}”`} onChange={(e) => set({ heroAlt: e.target.value })} />
          </div>
        ) : null}
        <p className="text-xs text-muted">{IMAGE_UPLOAD_HINT}</p>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="city-headline">Headline</Label>
        <Input id="city-headline" value={city.headline} maxLength={LOCAL_LIMITS.cityHeadline} placeholder={defaults.headline} onChange={(e) => set({ headline: e.target.value })} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="city-body">Page introduction</Label>
        <Textarea id="city-body" rows={8} value={city.body} maxLength={LOCAL_LIMITS.cityBody} placeholder={defaults.body} onChange={(e) => set({ body: e.target.value })} />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-muted">Leave blank for the text in gray, written from your services. Separate paragraphs with a blank line.</p>
          {!city.body ? (
            <button type="button" className="text-xs font-medium text-accent hover:underline" onClick={() => set({ body: defaults.body })}>
              Start from this text
            </button>
          ) : null}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="city-local">
          Local Expertise <span className="font-normal text-muted">(optional)</span>
        </Label>
        <p id="city-local-help" className="text-xs text-muted">
          Share anything unique about your experience working in this area, such as the types of properties you photograph, neighborhoods you serve, or previous projects. This helps make your page more useful to potential clients.
        </p>
        <Textarea
          id="city-local"
          aria-describedby="city-local-help city-local-ideas"
          rows={5}
          value={city.localInfo}
          maxLength={LOCAL_LIMITS.cityLocalInfo}
          placeholder={`For example: We regularly photograph waterfront homes and condos in ${city.city}…`}
          onChange={(e) => set({ localInfo: e.target.value })}
        />
        <div id="city-local-ideas" className="text-xs text-muted">
          <p>Ideas (only what’s true for your business):</p>
          <ul className="mt-1 grid gap-x-4 gap-y-0.5 sm:grid-cols-2">
            {LOCAL_EXPERTISE_IDEAS.map((idea) => (
              <li key={idea} className="flex gap-1.5">
                <span aria-hidden>·</span>
                {idea}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-lg border border-border">
        <button type="button" onClick={() => setSvcOpen((x) => !x)} className="flex w-full items-center justify-between px-3 py-2.5 text-sm font-medium text-heading" aria-expanded={svcOpen}>
          <span>
            Services on this page
            <span className="block text-xs font-normal text-muted">{city.services ? "Customized for this city" : "Same as your Services settings"}</span>
          </span>
          <ChevronDown className={cn("h-4 w-4 text-muted transition", svcOpen && "rotate-180")} />
        </button>
        {svcOpen ? (
          <div className="space-y-3 border-t border-border px-3 py-3">
            {services.length ? (
              <ul className="space-y-3">
                {services.map((s) => {
                  const shown = !o.hidden.includes(s.id);
                  return (
                    <li key={s.id} className="space-y-2 rounded-lg bg-subtle/60 p-2.5">
                      <label className="flex items-center justify-between gap-3 text-sm">
                        <span className={cn("min-w-0 truncate font-medium", shown ? "text-heading" : "text-muted line-through")}>{s.name}</span>
                        <Switch checked={shown} onCheckedChange={(on) => setO({ hidden: on ? o.hidden.filter((x) => x !== s.id) : [...o.hidden, s.id] })} aria-label={`Show ${s.name} on this page`} />
                      </label>
                      {shown ? (
                        <>
                          {s.priceLabel ? (
                            <label className="flex items-center justify-between gap-3 text-xs text-muted">
                              <span>Show price ({s.priceLabel})</span>
                              <Switch
                                checked={!o.hidePrice.includes(s.id)}
                                onCheckedChange={(on) => setO({ hidePrice: on ? o.hidePrice.filter((x) => x !== s.id) : [...o.hidePrice, s.id] })}
                                aria-label={`Show the price of ${s.name}`}
                              />
                            </label>
                          ) : null}
                          <Textarea
                            aria-label={`${s.name} description for ${city.city}`}
                            rows={2}
                            value={o.descriptions[s.id] ?? ""}
                            maxLength={LOCAL_LIMITS.cityServiceDescription}
                            placeholder={s.description || "Description for this city (optional)"}
                            onChange={(e) => {
                              const descriptions = { ...o.descriptions };
                              if (e.target.value) descriptions[s.id] = e.target.value;
                              else delete descriptions[s.id];
                              setO({ descriptions });
                            }}
                          />
                        </>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="text-xs text-muted">Add services in Settings → Services and they appear on your city pages automatically.</p>
            )}
            <p className="text-xs text-muted">Prices come from your Services settings so they always match your booking and estimates. To charge differently, update the service itself.</p>
            {city.services ? (
              <button type="button" className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline" onClick={() => set({ services: null })}>
                <RotateCcw className="h-3 w-3" /> Use my standard services
              </button>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="rounded-lg border border-border">
        <button type="button" onClick={() => setSeoOpen((x) => !x)} className="flex w-full items-center justify-between px-3 py-2.5 text-sm font-medium text-heading" aria-expanded={seoOpen}>
          Advanced SEO
          <ChevronDown className={cn("h-4 w-4 text-muted transition", seoOpen && "rotate-180")} />
        </button>
        {seoOpen ? (
          <div className="space-y-3 border-t border-border px-3 py-3">
            <div className="space-y-1.5">
              <Label htmlFor="city-seo-title">Search title</Label>
              <Input id="city-seo-title" value={city.seoTitle} maxLength={LOCAL_LIMITS.seoTitle} placeholder={defaults.seoTitle} onChange={(e) => set({ seoTitle: e.target.value })} />
              <SeoCount value={city.seoTitle || defaults.seoTitle} ideal={60} />
              {!city.seoTitle ? <p className="text-xs text-muted">Matches your page headline automatically, with your business name added after it. Type here only if you want Google to show a different title.</p> : null}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="city-seo-desc">Search description</Label>
              <Textarea id="city-seo-desc" rows={3} value={city.seoDescription} maxLength={LOCAL_LIMITS.seoDescription} placeholder={defaults.seoDescription} onChange={(e) => set({ seoDescription: e.target.value })} />
              <SeoCount value={city.seoDescription || defaults.seoDescription} ideal={155} />
              {!city.seoDescription ? <p className="text-xs text-muted">Written automatically from your headline and the services you offer, and updated when you change either.</p> : null}
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-heading">Page address</p>
              <p className="break-all rounded-md bg-subtle px-2 py-1.5 text-xs text-muted">
                {siteHost}/service-areas/{city.slug}
              </p>
            </div>
            {city.seoTitle || city.seoDescription ? (
              <button type="button" className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline" onClick={() => set({ seoTitle: "", seoDescription: "" })}>
                <RotateCcw className="h-3 w-3" /> Reset to automatic SEO
              </button>
            ) : null}
          </div>
        ) : null}
      </div>

      {customized ? (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => set({ headline: "", body: "", content: defaults.picks })}
        >
          <RotateCcw className="h-4 w-4" /> Reset to default content
        </Button>
      ) : null}
    </div>
  );
}

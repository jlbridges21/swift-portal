"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, ExternalLink, Eye, EyeOff, Pencil, Plus, Quote, Star, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  formatTestimonialDate,
  normalizeGoogleReviewsLink,
  normalizeTestimonialDate,
  WEBSITE_LIMITS,
  type WebsiteTestimonial,
  type WebsiteTestimonials,
} from "@/lib/website/settings";

type Draft = {
  id: string | null;
  quote: string;
  name: string;
  title: string;
  /** "YYYY-MM" from the month picker, or "". */
  month: string;
  /** Optional day of the month, as typed. */
  day: string;
};

function draftDate(d: Draft): string {
  if (!d.month) return "";
  const day = Number(d.day);
  return normalizeTestimonialDate(d.day && day >= 1 ? `${d.month}-${String(day).padStart(2, "0")}` : d.month);
}

function draftFrom(t: WebsiteTestimonial | null): Draft {
  const date = t?.date ?? "";
  return {
    id: t?.id ?? null,
    quote: t?.quote ?? "",
    name: t?.name ?? "",
    title: t?.title ?? "",
    month: date.slice(0, 7),
    day: date.length === 10 ? String(Number(date.slice(8, 10))) : "",
  };
}

function newId(): string {
  return `t${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Settings → Business Website → Client Testimonials. Reviews are typed or pasted by the business;
 * nothing is generated or pulled from client records. Edits are draft until Save Settings.
 */
export function TestimonialsPanel({
  value,
  onChange,
  onPreview,
}: {
  value: WebsiteTestimonials;
  onChange: (next: WebsiteTestimonials) => void;
  /** Show the homepage in the live preview. */
  onPreview: () => void;
}) {
  const [draft, setDraft] = useState<Draft | null>(null);
  const items = value.items;
  const visibleCount = items.filter((t) => t.visible).length;

  const setItems = (next: WebsiteTestimonial[], enable = value.enabled) => {
    onChange({ ...value, enabled: enable, items: next });
    onPreview();
  };

  const save = () => {
    if (!draft || !draft.quote.trim()) return;
    const row: WebsiteTestimonial = {
      id: draft.id ?? newId(),
      quote: draft.quote.trim().slice(0, WEBSITE_LIMITS.testimonialQuote),
      name: draft.name.trim(),
      title: draft.title.trim(),
      visible: draft.id ? items.find((t) => t.id === draft.id)?.visible ?? true : true,
      date: draftDate(draft),
    };
    const next = draft.id ? items.map((t) => (t.id === draft.id ? row : t)) : [...items, row];
    // Adding the first review turns the section on (still a draft until Save Settings).
    setItems(next, value.enabled || (!draft.id && items.length === 0));
    setDraft(null);
  };

  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j]!, next[i]!];
    setItems(next);
  };

  const form = draft ? (
    <div className="space-y-3 rounded-lg border border-accent/40 bg-accent/5 p-3">
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label htmlFor="testimonial-quote">Review</Label>
          <span className="text-xs text-muted">
            {draft.quote.length}/{WEBSITE_LIMITS.testimonialQuote}
          </span>
        </div>
        <Textarea
          id="testimonial-quote"
          rows={4}
          autoFocus
          maxLength={WEBSITE_LIMITS.testimonialQuote}
          value={draft.quote}
          onChange={(e) => setDraft({ ...draft, quote: e.target.value })}
          placeholder="Paste what your client said…"
        />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="testimonial-name">Client name (optional)</Label>
          <Input id="testimonial-name" maxLength={WEBSITE_LIMITS.testimonialName} value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="Jamie R." />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="testimonial-title">Title or company (optional)</Label>
          <Input id="testimonial-title" maxLength={WEBSITE_LIMITS.testimonialTitle} value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} placeholder="Realtor, Coastal Realty" />
        </div>
      </div>
      {value.showDates ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="testimonial-month">Review date (optional)</Label>
            <Input
              id="testimonial-month"
              type="month"
              value={draft.month}
              onChange={(e) => setDraft({ ...draft, month: e.target.value, day: e.target.value ? draft.day : "" })}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="testimonial-day">Day (optional)</Label>
            <Input
              id="testimonial-day"
              type="number"
              inputMode="numeric"
              min={1}
              max={31}
              disabled={!draft.month}
              value={draft.day}
              onChange={(e) => setDraft({ ...draft, day: e.target.value.replace(/\D/g, "").slice(0, 2) })}
              placeholder="e.g. 14"
            />
          </div>
          <p className="text-xs text-muted sm:col-span-2">
            {draftDate(draft) ? `Shows as "${formatTestimonialDate(draftDate(draft))}".` : "Leave blank to show no date for this review."}
          </p>
        </div>
      ) : null}
      <p className="text-xs text-muted">Only publish reviews (and names) your client has agreed to share publicly.</p>
      <div className="flex gap-2">
        <Button type="button" size="sm" variant="accent" disabled={!draft.quote.trim()} onClick={save}>
          {draft.id ? "Update review" : "Add review"}
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={() => setDraft(null)}>
          Cancel
        </Button>
      </div>
    </div>
  ) : null;

  return (
    <div className="space-y-4">
      <label className="flex items-center justify-between gap-3 text-sm">
        <span>
          Show testimonials on the homepage
          <span className="block text-xs text-muted">Appears below your services. Hidden automatically while there are no reviews and no Google link.</span>
        </span>
        <Switch
          checked={value.enabled}
          onCheckedChange={(enabled) => {
            onChange({ ...value, enabled });
            onPreview();
          }}
        />
      </label>

      {items.length ? (
        <ul className="space-y-2">
          {items.map((t, i) =>
            draft?.id === t.id ? (
              <li key={t.id}>{form}</li>
            ) : (
              <li key={t.id} className={cn("rounded-lg border border-border bg-white p-3 surface-dark:bg-card", !t.visible && "opacity-60")}>
                <p className="line-clamp-3 whitespace-pre-line text-sm text-heading">“{t.quote}”</p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <p className="min-w-0 truncate text-xs text-muted">
                    {[t.name, t.title].filter(Boolean).join(", ") || "No name shown"}
                    {value.showDates && t.date ? ` · ${formatTestimonialDate(t.date)}` : ""}
                    {!t.visible ? " · Hidden" : ""}
                  </p>
                  <div className="flex items-center">
                    <Button type="button" variant="ghost" size="icon" className="h-8 w-8" aria-label="Move up" disabled={i === 0} onClick={() => move(i, -1)}>
                      <ArrowUp className="h-4 w-4" />
                    </Button>
                    <Button type="button" variant="ghost" size="icon" className="h-8 w-8" aria-label="Move down" disabled={i === items.length - 1} onClick={() => move(i, 1)}>
                      <ArrowDown className="h-4 w-4" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      aria-label={t.visible ? "Hide from website" : "Show on website"}
                      title={t.visible ? "Shown on your website. Click to hide" : "Hidden. Click to show"}
                      onClick={() => setItems(items.map((x) => (x.id === t.id ? { ...x, visible: !x.visible } : x)))}
                    >
                      {t.visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                    </Button>
                    <Button type="button" variant="ghost" size="icon" className="h-8 w-8" aria-label="Edit review" onClick={() => setDraft(draftFrom(t))}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      aria-label="Delete review"
                      onClick={() => {
                        if (window.confirm("Delete this review?")) setItems(items.filter((x) => x.id !== t.id));
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </li>
            )
          )}
        </ul>
      ) : !draft ? (
        <div className="rounded-lg border border-dashed border-border p-5 text-center">
          <Quote className="mx-auto h-5 w-5 text-muted" />
          <p className="mt-2 text-sm font-medium text-heading">No reviews yet</p>
          <p className="mt-1 text-xs text-muted">Paste a kind word from a client: a text, an email or an online review.</p>
        </div>
      ) : null}

      {draft && !draft.id ? form : null}

      {!draft ? (
        <Button
          type="button"
          variant="outline"
          className="w-full"
          disabled={items.length >= WEBSITE_LIMITS.testimonialsMax}
          onClick={() => setDraft(draftFrom(null))}
        >
          <Plus className="h-4 w-4" /> Add Testimonial
        </Button>
      ) : null}

      <label className="flex items-center justify-between gap-3 text-sm">
        <span>
          Show review dates
          <span className="block text-xs text-muted">Adds a date like &quot;March 2026&quot; under the name. Reviews without a date show none.</span>
        </span>
        <Switch
          checked={value.showDates}
          onCheckedChange={(showDates) => {
            onChange({ ...value, showDates });
            onPreview();
          }}
        />
      </label>

      <GoogleReviewsLinkSetting value={value} onChange={onChange} onPreview={onPreview} />

      {items.length > 0 ? (
        <p className="text-xs text-muted">
          {visibleCount} of {items.length} shown{value.enabled ? "" : " once the section is turned on"}. One review is featured on its own; two or three
          sit side by side; more become a swipeable row.
        </p>
      ) : null}
    </div>
  );
}

/**
 * "Read our reviews on Google" button under the testimonials. Links to the business's genuine
 * reviews on Google (Google's API terms don't allow copying API review content onto websites).
 */
function GoogleReviewsLinkSetting({ value, onChange, onPreview }: { value: WebsiteTestimonials; onChange: (next: WebsiteTestimonials) => void; onPreview: () => void }) {
  const g = value.googleReviews ?? { enabled: false, url: "" };
  const [url, setUrl] = useState(g.url);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const apply = (enabled: boolean, nextUrl: string) => {
    const norm = normalizeGoogleReviewsLink({ enabled, url: nextUrl });
    if (nextUrl.trim() && !norm.url) {
      setError("Use the link to your business on Google Maps (it starts with https://).");
      onChange({ ...value, googleReviews: { enabled: false, url: g.url } });
      return;
    }
    setError(null);
    onChange({ ...value, googleReviews: norm });
    onPreview();
  };

  const fillFromSaved = async () => {
    setLoading(true);
    const res = await fetch("/api/seo/business-profile", { cache: "no-store" }).catch(() => null);
    const j = (res && res.ok ? await res.json().catch(() => ({})) : {}) as { profileUrl?: string | null; reviewUrl?: string | null };
    setLoading(false);
    const link = j.profileUrl || j.reviewUrl || "";
    if (!link) {
      setError("No Google link saved yet. Add it in Sites → SEO & Visibility → Business Profile, or paste it here.");
      return;
    }
    setUrl(link);
    apply(true, link);
  };

  return (
    <div className="space-y-3 rounded-lg border border-border p-3">
      <label className="flex items-center justify-between gap-3 text-sm">
        <span className="flex items-start gap-2">
          <Star className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden />
          <span>
            Link to your Google reviews
            <span className="block text-xs text-muted">Adds a “Read our reviews on Google” button to this section, so visitors see your genuine, complete reviews on Google.</span>
          </span>
        </span>
        <Switch checked={g.enabled} onCheckedChange={(on) => apply(on, url)} disabled={!url.trim() && !g.enabled} />
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input value={url} onChange={(e) => setUrl(e.target.value)} onBlur={() => url !== g.url && apply(g.enabled || Boolean(url.trim()), url)} placeholder="https://maps.app.goo.gl/…" inputMode="url" aria-label="Google profile link" aria-invalid={Boolean(error)} />
        <Button type="button" variant="outline" size="sm" className="h-10 shrink-0" disabled={loading} onClick={() => void fillFromSaved()}>
          Use my saved Google link
        </Button>
      </div>
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
      {g.enabled && g.url ? (
        <a href={g.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-accent hover:underline">
          Check the link <ExternalLink className="h-3 w-3" aria-hidden />
        </a>
      ) : null}
      <p className="text-xs text-muted">Shown only while “Show testimonials” is on. Google reviews aren’t copied onto your website.</p>
    </div>
  );
}

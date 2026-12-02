"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, ChevronDown, GripVertical, Plus, Star, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  DEFAULT_FAQ_HEADLINE,
  LOCAL_LIMITS,
  initializeFaq,
  newLocalId,
  publishedFaqItems,
  type WebsiteFaq,
  type WebsiteFaqItem,
} from "@/lib/website/local-settings";

export function faqSummary(faq: WebsiteFaq): string {
  const n = publishedFaqItems(faq).length;
  if (!faq.enabled) return faq.items.length ? `Off · ${faq.items.length} question${faq.items.length === 1 ? "" : "s"} saved` : "Answer common questions on your website.";
  return `On · ${n} question${n === 1 ? "" : "s"}`;
}

/** Character guidance, not a hard rule (search engines decide how much to show). */
export function SeoCount({ value, ideal }: { value: string; ideal: number }) {
  const n = value.length;
  return <span className={cn("text-xs", n > ideal ? "text-amber-700" : "text-muted")}>{n ? `${n} characters${n > ideal ? " — may be shortened in search results" : ""}` : ""}</span>;
}

/**
 * Settings → Business Website → Frequently Asked Questions. Turning it on the first time adds
 * three starter questions (editable, removable, never re-added). Questions live in one place and
 * can also appear on the homepage and on service area pages.
 */
export function FaqPanel({
  value,
  onChange,
  onPreview,
  serviceAreasOn,
}: {
  value: WebsiteFaq;
  onChange: (next: WebsiteFaq) => void;
  onPreview: (page: "faq" | "home") => void;
  serviceAreasOn: boolean;
}) {
  const [seoOpen, setSeoOpen] = useState(false);
  const [dragId, setDragId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);
  const [lastAdded, setLastAdded] = useState<string | null>(null);
  const set = (patch: Partial<WebsiteFaq>) => onChange({ ...value, ...patch });
  const setItem = (id: string, patch: Partial<WebsiteFaqItem>) => set({ items: value.items.map((i) => (i.id === id ? { ...i, ...patch } : i)) });
  const move = (from: number, to: number) => {
    if (to < 0 || to >= value.items.length || from === to) return;
    const items = [...value.items];
    const [it] = items.splice(from, 1);
    items.splice(to, 0, it!);
    set({ items });
  };
  const add = () => {
    const id = newLocalId("q-");
    setLastAdded(id);
    set({ items: [...value.items, { id, question: "", answer: "", featured: false }] });
  };

  const toggle = (on: boolean) => {
    // First time only: starter headline, intro and three questions. After that the business's
    // own list (even an empty one) is kept exactly as they left it.
    onChange(on ? initializeFaq(value) : { ...value, enabled: false });
    if (on) onPreview("faq");
  };

  const incomplete = value.items.filter((i) => !i.question.trim() || !i.answer.trim()).length;
  const starred = value.items.filter((i) => i.featured).length;
  const featuredHint = starred
    ? `Your ${starred} starred question${starred === 1 ? "" : "s"}.`
    : "Star questions to choose which show. Until then, the first six.";

  return (
    <div className="space-y-5">
      <label className="flex items-center justify-between gap-3 text-sm">
        <span>
          Show an FAQ page
          <span className="block text-xs text-muted">Adds “FAQ” to your website menu.</span>
        </span>
        <Switch checked={value.enabled} onCheckedChange={toggle} />
      </label>

      {!value.enabled && !value.initialized ? (
        <p className="rounded-lg bg-subtle px-3 py-3 text-xs text-muted">Turn it on to start with three common questions you can edit, remove or add to.</p>
      ) : null}

      {value.enabled || value.initialized ? (
        <>
          {!value.enabled ? <p className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900">Your FAQ page is off. Your questions are saved and come back when you turn it on.</p> : null}
          <div className="space-y-1.5">
            <Label htmlFor="faq-headline">Page headline</Label>
            <Input id="faq-headline" value={value.headline} maxLength={LOCAL_LIMITS.faqHeadline} placeholder={DEFAULT_FAQ_HEADLINE} onChange={(e) => set({ headline: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="faq-intro">Introduction (optional)</Label>
            <Textarea id="faq-intro" rows={3} value={value.intro} maxLength={LOCAL_LIMITS.faqIntro} onChange={(e) => set({ intro: e.target.value })} />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <Label>Questions</Label>
              <span className="text-xs text-muted">{value.items.length ? `${starred ? `${starred} starred · ` : ""}Drag to reorder` : ""}</span>
            </div>
            {value.items.length ? (
              <p className="text-xs text-muted">
                Your FAQ page shows every question. Star <Star className="inline h-3 w-3 -translate-y-px fill-amber-400 text-amber-400" aria-hidden /> the ones to also show on your homepage and service area pages.
              </p>
            ) : null}
            {value.items.length ? (
              <ol className="space-y-2">
                {value.items.map((item, i) => (
                  <li
                    key={item.id}
                    onDragOver={(e) => {
                      if (!dragId) return;
                      e.preventDefault();
                      setOverId(item.id);
                    }}
                    onDrop={(e) => {
                      e.preventDefault();
                      const from = value.items.findIndex((x) => x.id === dragId);
                      if (from >= 0) move(from, i);
                      setDragId(null);
                      setOverId(null);
                    }}
                    className={cn(
                      "rounded-lg border bg-white p-3 transition surface-dark:bg-card",
                      overId === item.id && dragId !== item.id ? "border-accent ring-2 ring-accent/20" : "border-border",
                      dragId === item.id && "opacity-50"
                    )}
                  >
                    <div className="flex items-start gap-2">
                      <button
                        type="button"
                        draggable
                        onDragStart={(e) => {
                          setDragId(item.id);
                          e.dataTransfer.effectAllowed = "move";
                          e.dataTransfer.setData("text/plain", item.id);
                        }}
                        onDragEnd={() => {
                          setDragId(null);
                          setOverId(null);
                        }}
                        className="mt-2 cursor-grab text-muted hover:text-heading active:cursor-grabbing"
                        aria-label={`Drag to reorder question ${i + 1}`}
                        tabIndex={-1}
                      >
                        <GripVertical className="h-4 w-4" />
                      </button>
                      <div className="min-w-0 flex-1 space-y-2">
                        <Input
                          aria-label={`Question ${i + 1}`}
                          value={item.question}
                          maxLength={LOCAL_LIMITS.faqQuestion}
                          placeholder="Question"
                          autoFocus={lastAdded === item.id}
                          onChange={(e) => setItem(item.id, { question: e.target.value })}
                          className="font-medium"
                        />
                        <Textarea
                          aria-label={`Answer ${i + 1}`}
                          rows={3}
                          value={item.answer}
                          maxLength={LOCAL_LIMITS.faqAnswer}
                          placeholder="Answer"
                          onChange={(e) => setItem(item.id, { answer: e.target.value })}
                        />
                      </div>
                      <div className="flex shrink-0 flex-col items-center gap-0.5">
                        <Button type="button" variant="ghost" size="icon" className="h-8 w-8 text-muted" disabled={i === 0} onClick={() => move(i, i - 1)} aria-label={`Move question ${i + 1} up`}>
                          <ArrowUp className="h-4 w-4" />
                        </Button>
                        <Button type="button" variant="ghost" size="icon" className="h-8 w-8 text-muted" disabled={i === value.items.length - 1} onClick={() => move(i, i + 1)} aria-label={`Move question ${i + 1} down`}>
                          <ArrowDown className="h-4 w-4" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          aria-pressed={item.featured}
                          aria-label={item.featured ? `Remove question ${i + 1} from homepage` : `Show question ${i + 1} on homepage`}
                          title={item.featured ? "Shown on your homepage and service area pages" : "Show on your homepage and service area pages"}
                          onClick={() => setItem(item.id, { featured: !item.featured })}
                        >
                          <Star className={cn("h-4 w-4", item.featured ? "fill-amber-400 text-amber-400" : "text-muted")} />
                        </Button>
                        <Button type="button" variant="ghost" size="icon" className="h-8 w-8 text-muted hover:text-red-700" onClick={() => set({ items: value.items.filter((x) => x.id !== item.id) })} aria-label={`Delete question ${i + 1}`}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="rounded-lg bg-subtle px-3 py-2 text-xs text-muted">No questions yet. The FAQ page appears on your website once it has at least one question and answer.</p>
            )}
            <Button type="button" variant="outline" size="sm" onClick={add}>
              <Plus className="h-4 w-4" /> Add question
            </Button>
            {incomplete ? <p className="text-xs text-amber-800">{incomplete} question{incomplete === 1 ? " needs" : "s need"} both a question and an answer before {incomplete === 1 ? "it shows" : "they show"} on your website.</p> : null}
          </div>

          <div className="space-y-3 border-t border-border pt-4">
            <label className="flex items-center justify-between gap-3 text-sm">
              <span>
                Show FAQs on the homepage
                <span className="block text-xs text-muted">{featuredHint} Above your booking section.</span>
              </span>
              <Switch
                checked={value.showOnHome}
                onCheckedChange={(showOnHome) => {
                  set({ showOnHome });
                  if (showOnHome) onPreview("home");
                }}
              />
            </label>
            <label className="flex items-center justify-between gap-3 text-sm">
              <span>
                Show FAQs on service area pages
                <span className="block text-xs text-muted">{serviceAreasOn ? `${featuredHint} On every city page.` : "Applies once Service Areas are on."}</span>
              </span>
              <Switch checked={value.showOnServiceAreas} onCheckedChange={(showOnServiceAreas) => set({ showOnServiceAreas })} />
            </label>
          </div>

          <div className="border-t border-border pt-3">
            <button type="button" onClick={() => setSeoOpen((o) => !o)} className="flex w-full items-center justify-between text-sm font-medium text-heading" aria-expanded={seoOpen}>
              Advanced SEO
              <ChevronDown className={cn("h-4 w-4 text-muted transition", seoOpen && "rotate-180")} />
            </button>
            {seoOpen ? (
              <div className="mt-3 space-y-3">
                <div className="space-y-1.5">
                  <Label htmlFor="faq-seo-title">Search title (optional)</Label>
                  <Input id="faq-seo-title" value={value.seoTitle} maxLength={LOCAL_LIMITS.seoTitle} placeholder={`${value.headline || DEFAULT_FAQ_HEADLINE} | Your business`} onChange={(e) => set({ seoTitle: e.target.value })} />
                  <SeoCount value={value.seoTitle} ideal={60} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="faq-seo-desc">Search description (optional)</Label>
                  <Textarea id="faq-seo-desc" rows={2} value={value.seoDescription} maxLength={LOCAL_LIMITS.seoDescription} placeholder={value.intro || "Answers to common questions about booking and working with us."} onChange={(e) => set({ seoDescription: e.target.value })} />
                  <SeoCount value={value.seoDescription} ideal={155} />
                </div>
                <p className="text-xs text-muted">Leave blank to use automatic text. Your page is set up with clear headings and FAQ structured data automatically.</p>
              </div>
            ) : null}
          </div>
        </>
      ) : null}
    </div>
  );
}

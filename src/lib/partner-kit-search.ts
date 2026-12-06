/**
 * Search over the partner marketing kit: posts (title, text, features), share graphics, videos,
 * screenshots, the video guide and common questions. Used by the kit page's search box and by
 * the ⌘K palette for active partners only (the palette gates on partner mode).
 */
import {
  KIT_CHANNEL_LABELS,
  KIT_GRAPHICS,
  KIT_SCREENS,
  KIT_VIDEOS,
  kitObjections,
  kitPosts,
  type KitPost,
  type PartnerKitContext,
} from "@/lib/partner-kit-content";
import type { PartnerSearchEntry } from "@/lib/partner-search-index";

/** Stand-in context: search only needs the words, not the partner's link. */
const STUB: PartnerKitContext = {
  firstName: "",
  brandName: "",
  link: "",
  landingUrl: null,
  referralCode: "",
  promoCode: null,
  offerShort: "a discount",
  offerText: null,
  monthlyPrice: null,
  trialDays: 14,
  commissionPct: 0,
  brandPrimary: "#0F172A",
  brandAccent: "#4F46E5",
};

/** Lowercased text a post matches on: title, where to use it, features, channel, body and comment. */
export function postSearchText(p: KitPost): string {
  return [p.title, p.when, p.features.join(" "), KIT_CHANNEL_LABELS[p.channel], p.subject ?? "", p.text, p.comment ?? ""].join(" ").toLowerCase();
}

/** True when every word of the query appears somewhere in the text. */
export function matchesQuery(text: string, query: string): boolean {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return words.every((w) => text.includes(w));
}

type Doc = PartnerSearchEntry & { body: string };

let docs: Doc[] | null = null;

function buildDocs(): Doc[] {
  const out: Doc[] = [];
  for (const p of kitPosts(STUB)) {
    out.push({
      id: `kit-post-${p.id}`,
      label: p.title.replace(/"/g, ""),
      description: `Ready-made post · ${KIT_CHANNEL_LABELS[p.channel]}`,
      href: `/partner/kit#post-${p.id}`,
      keywords: ["post", "caption", ...p.features],
      body: postSearchText(p),
    });
  }
  for (const g of KIT_GRAPHICS) {
    const t = g.text(STUB);
    out.push({
      id: `kit-graphic-${g.id}`,
      label: g.name,
      description: `Share graphic · ${t.headline}`,
      href: `/partner/kit#graphic-${g.id}`,
      keywords: ["graphic", "image", "story", "square", "png"],
      body: [g.name, t.eyebrow, t.headline, t.body].join(" ").toLowerCase(),
    });
  }
  for (const v of KIT_VIDEOS) {
    out.push({ id: `kit-video-${v.src}`, label: v.title, description: `Product video · ${v.note}`, href: "/partner/kit#kit-media", keywords: ["video", "mp4", "clip"], body: `${v.title} ${v.note}`.toLowerCase() });
  }
  for (const s of KIT_SCREENS) {
    out.push({ id: `kit-screen-${s.id}`, label: `${s.title} screenshot`, description: `Screenshot · desktop, mobile and mockup`, href: "/partner/kit#kit-media", keywords: ["screenshot", "image", "jpeg", "mockup"], body: `${s.title} ${s.note}`.toLowerCase() });
  }
  kitObjections(STUB).forEach((o, i) => {
    out.push({ id: `kit-faq-${i}`, label: o.q, description: "What to say · answer to copy", href: `/partner/kit#faq-${i}`, keywords: ["question", "answer", "objection", "faq"], body: `${o.q} ${o.a}`.toLowerCase() });
  });
  out.push({
    id: "kit-make-video",
    label: "Make a promo video",
    description: "4 steps, about 30 seconds, filmed on your phone",
    href: "/partner/kit#kit-video",
    keywords: ["video", "reel", "tiktok", "script", "film", "record"],
    body: "make a video reel tiktok script film record youtube talk about your experience",
  });
  return out;
}

/** Kit results for the ⌘K palette, best first. */
export function searchPartnerKit(query: string, limit = 6): PartnerSearchEntry[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  docs ??= buildDocs();
  const scored: { d: Doc; score: number }[] = [];
  for (const d of docs) {
    const label = d.label.toLowerCase();
    let score = 0;
    if (label.startsWith(q)) score = 300;
    else if (label.includes(q)) score = 220;
    else if (d.keywords.some((k) => k.toLowerCase().startsWith(q))) score = 150;
    else if (matchesQuery(d.body, q)) score = 100;
    if (score) scored.push({ d, score });
  }
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ d }) => ({ id: d.id, label: d.label, description: d.description, href: d.href, keywords: d.keywords }));
}

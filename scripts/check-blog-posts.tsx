/**
 * Blog quality gate. Renders every article to static HTML and checks the publishing rules from
 * docs/marketing/SEO-IMPLEMENTATION-PROMPT.md (section 5). Read-only: touches no database.
 *
 *   npx tsx scripts/check-blog-posts.tsx                 # report on every article
 *   npx tsx scripts/check-blog-posts.tsx --strict a b c  # fail (exit 1) if any listed slug breaks a rule
 *
 * "Type" bands: comparison posts (disclosure: true) 2,500–3,500 words; answers category 600–1,000;
 * everything else 1,200–2,500. Older long posts are reported, not failed, unless listed with --strict.
 */
import { renderToStaticMarkup } from "react-dom/server";
import { createElement, Fragment } from "react";
import { getEveryArticle } from "@/lib/blog/registry";
import { SOLUTION_PAGES } from "@/lib/solutions";
import { TOOLS } from "@/lib/tools/registry";
import { RESOURCES } from "@/lib/resources/registry";
import type { BlogArticle, BlogRenderContext } from "@/lib/blog/types";
import { buildBlogSearchIndex } from "./blog-search-index-lib";
import searchIndex from "@/lib/blog/search-index.generated.json";

const CTX: BlogRenderContext = { trialDays: 14, studioMonthly: "{PRICE}", studioAnnual: "{PRICE_ANNUAL}" };
const HYPE = /\b(revolutionary|game[- ]chang\w*|supercharg\w*|seamless(ly)?|unleash\w*|next[- ]level|cutting[- ]edge|skyrocket\w*)\b/i;
/** ShootPortal's plan price typed into copy (it changes on 30 Jan 2027). Add-on defaults like "$29 Social Media Kit" are fine. */
const PLAN_PRICE = /ShootPortal[^.$|]{0,60}\$(29|39)(\.00)?\s*(\/\s*mo\b|\/\s*month|a month|per month|monthly)/i;
const hardCodedPlanPrice = (t: string) => t.match(PLAN_PRICE)?.[0];

type Result = { slug: string; words: number; errors: string[]; warnings: string[] };

function html(a: BlogArticle): string {
  const body = createElement(
    Fragment,
    null,
    createElement("h1", null, a.title),
    createElement("div", { "data-part": "intro" }, a.intro(CTX)),
    ...a.sections.map((s) => createElement("section", { key: s.id }, createElement("h2", null, s.title), s.body(CTX))),
    ...a.faqs.map((f, i) => createElement("div", { key: `faq${i}` }, createElement("h3", null, f.question), f.answer))
  );
  return renderToStaticMarkup(body);
}

const text = (h: string) =>
  h
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&#39;|&apos;/gi, "'")
    .replace(/&amp;/gi, "&")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();

function band(a: BlogArticle): [number, number] {
  if (a.category === "answers") return [600, 1000];
  if (a.disclosure) return [2500, 3500];
  return [1200, 2500];
}

function main() {
  const args = process.argv.slice(2);
  const strict = args[0] === "--strict";
  const only = new Set(strict ? args.slice(1) : args);
  const articles = getEveryArticle(); // scheduled posts included: they are checked before they go live
  const rendered = new Map(articles.map((a) => [a.slug, html(a)] as const));

  // Primary keywords must be unique across posts, solution pages, tools and resources.
  const owners = new Map<string, string[]>();
  const own = (kw: string, who: string) => {
    const k = kw.trim().toLowerCase();
    owners.set(k, [...(owners.get(k) ?? []), who]);
  };
  for (const a of articles) own(a.primaryKeyword, `/blog/${a.slug}`);
  for (const p of SOLUTION_PAGES) own(p.primaryKeyword, p.path);
  for (const t of TOOLS as readonly { path: string; primaryKeyword?: string }[]) if (t.primaryKeyword) own(t.primaryKeyword, t.path);
  for (const r of RESOURCES as readonly { path: string; primaryKeyword?: string }[]) if (r.primaryKeyword) own(r.primaryKeyword, r.path);

  // Inbound links: which posts link to each post.
  const inbound = new Map<string, number>();
  for (const [slug, h] of rendered) {
    for (const m of h.matchAll(/href="\/blog\/([a-z0-9-]+)/g)) if (m[1] !== slug) inbound.set(m[1], (inbound.get(m[1]) ?? 0) + 1);
  }

  const results: Result[] = [];
  for (const a of articles) {
    if (only.size && !only.has(a.slug)) continue;
    const h = rendered.get(a.slug)!;
    const t = text(h);
    const words = t.split(" ").filter(Boolean).length;
    const errors: string[] = [];
    const warnings: string[] = [];
    const kw = a.primaryKeyword.toLowerCase();

    if (a.seoTitle.length > 60) errors.push(`seoTitle ${a.seoTitle.length} chars (max 60)`);
    if (a.description.length < 140 || a.description.length > 158) errors.push(`description ${a.description.length} chars (140–158)`);
    const dup = owners.get(kw) ?? [];
    if (dup.length > 1) errors.push(`primaryKeyword "${a.primaryKeyword}" also used by ${dup.filter((d) => d !== `/blog/${a.slug}`).join(", ")}`);
    const kwWords = kw.split(/\s+/).filter((w) => w.length > 3);
    const slugHits = kwWords.filter((w) => a.slug.includes(w.replace(/[^a-z0-9]/g, ""))).length;
    if (kwWords.length && slugHits < Math.ceil(kwWords.length / 2)) warnings.push(`slug shares few words with primaryKeyword`);
    if (!a.title.toLowerCase().includes(kw)) warnings.push(`H1 doesn't contain primaryKeyword verbatim`);
    const first100 = t.split(" ").slice(0, 130).join(" ").toLowerCase(); // H1 + ~100 words of intro
    if (!first100.includes(kw)) errors.push(`primaryKeyword not in the first 100 words`);
    const [lo, hi] = band(a);
    if (words < lo || words > hi) (only.size ? errors : warnings).push(`${words} words (band ${lo}–${hi})`);
    const internal = new Set([...h.matchAll(/href="(\/(?!\/)[^"#?]*)/g)].map((m) => m[1]).filter((p) => p !== `/blog/${a.slug}`));
    if (internal.size < 4) errors.push(`${internal.size} internal links out (min 4)`);
    const external = new Set([...h.matchAll(/href="(https?:\/\/[^"]+)/g)].map((m) => m[1]).filter((u) => !/shootportal\.app/.test(u)));
    if (external.size < 2) errors.push(`${external.size} outbound citations (min 2)`);
    if ((inbound.get(a.slug) ?? 0) < 1) errors.push(`no inbound link from another post`);
    if (/—/.test(t) || /—/.test(a.title + a.description + a.seoTitle)) errors.push(`em dash in copy`);
    const priced = hardCodedPlanPrice(t);
    if (priced) errors.push(`hard-coded plan price (use ctx.studioMonthly): "${priced.slice(0, 90)}"`);
    const hype = t.match(HYPE);
    if (hype) errors.push(`hype word "${hype[0]}"`);
    if (!a.quickAnswer?.points?.length) errors.push(`no quickAnswer`);
    if (a.faqs.length < 4) errors.push(`${a.faqs.length} FAQs (min 4)`);
    for (const f of a.faqs) if (!f.answerText.trim()) errors.push(`FAQ "${f.question}" has no answerText`);
    for (const m of h.matchAll(/<img\b[^>]*>/g)) if (!/\balt="[^"]+"/.test(m[0])) errors.push(`image without alt text`);
    if (!a.cover.alt.trim()) errors.push(`cover without alt text`);
    results.push({ slug: a.slug, words, errors, warnings });
  }

  let failed = 0;
  for (const r of results) {
    const status = r.errors.length ? "FAIL" : "ok  ";
    if (r.errors.length) failed++;
    console.log(`${status} ${r.slug} (${r.words} words)`);
    for (const e of r.errors) console.log(`       ✗ ${e}`);
    for (const w of r.warnings) console.log(`       · ${w}`);
  }
  // The /blog full-text search reads a generated index; it must match the articles.
  const stale = buildBlogSearchIndex().hash !== (searchIndex as { hash: string }).hash;
  if (stale) {
    failed++;
    console.log("FAIL blog search index is stale: run `npx tsx scripts/build-blog-search-index.tsx`");
  }
  console.log(`\n${results.length} checked, ${failed} with errors.`);
  if (strict && failed) process.exit(1);
}

main();

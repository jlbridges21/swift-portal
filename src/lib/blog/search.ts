import rawIndex from "@/lib/blog/search-index.generated.json";
import { getAllArticles, getCategoryLabel } from "@/lib/blog/registry";
import { normalize, stem } from "@/lib/blog/search-text";

/** Shape of src/lib/blog/search-index.generated.json (scripts/build-blog-search-index.tsx). */
export type BlogSearchIndex = {
  hash: string;
  articles: { slug: string; keywords: string[]; sections: { h: string; t: string }[] }[];
};

export type BlogSearchHit = {
  slug: string;
  score: number;
  /** Where the words matched, best first: "title", "topic", "section", "text". */
  matched: ("title" | "topic" | "section" | "text")[];
  /** Section the snippet comes from. */
  section: string;
  /** About 220 characters of the article around the match. */
  snippet: string;
};

const index = rawIndex as BlogSearchIndex;

/* ---------------------------------------------------------------- text */

const STOP = new Set(
  "a about also an and are as at be by can do does for from how i in into is it its me much many my not of on or our should than that the there these this those to was we what when where which who why will with you your vs versus best guide".split(" ")
);

const tokens = (s: string) => normalize(s).split(" ").filter(Boolean).map(stem);

/** Groups of words people use interchangeably when they search. */
const SYNONYMS: string[][] = [
  ["price", "pric", "cost", "charge", "rate", "fee"],
  ["drone", "uav", "uas", "aerial"],
  ["license", "licens", "certificate", "certification", "part 107"],
  ["photo", "photograph", "photography", "picture", "image"],
  ["video", "videography", "film", "footage"],
  ["client", "customer", "agent"],
  ["contract", "agreement"],
  ["law", "rule", "regulation", "legal"],
  ["virtual tour", "3d tour", "matterport", "360"],
  ["invoice", "billing", "payment", "paid"],
  ["edit", "editing", "retouch", "lightroom", "photoshop"],
  ["dusk", "twilight", "sunset"],
  ["airbnb", "vacation rental", "vrbo", "short term rental"],
  ["salary", "income", "make money", "earn"],
];
const SYN = new Map<string, string[]>();
for (const group of SYNONYMS) {
  const stems = group.map((g) => tokens(g).join(" "));
  for (const s of stems) SYN.set(s, stems.filter((x) => x !== s));
}

/* ------------------------------------------------------- prepared docs */

type Doc = {
  slug: string;
  title: string;
  titleTokens: Set<string>;
  topicTokens: Set<string>;
  headingTokens: Set<string>;
  sections: { h: string; t: string; norm: string; counts: Map<string, number> }[];
  all: string[];
  titleNorm: string;
};

let cache: { key: string; docs: Doc[] } | null = null;

function docs(): Doc[] {
  const live = getAllArticles();
  const key = live.map((a) => a.slug).join(",");
  if (cache?.key === key) return cache.docs;
  const bySlug = new Map(index.articles.map((a) => [a.slug, a]));
  const out: Doc[] = [];
  for (const a of live) {
    const entry = bySlug.get(a.slug);
    const sections = (entry?.sections ?? [{ h: "Summary", t: `${a.description} ${a.excerpt}` }]).map((s) => {
      const counts = new Map<string, number>();
      for (const t of tokens(s.t)) counts.set(t, (counts.get(t) ?? 0) + 1);
      return { ...s, norm: ` ${normalize(s.t)} `, counts };
    });
    const topic = [...(entry?.keywords ?? [a.primaryKeyword]), getCategoryLabel(a.category)].join(" ");
    const all = new Set<string>();
    for (const s of sections) for (const k of s.counts.keys()) all.add(k);
    const titleTokens = new Set(tokens(a.title));
    const topicTokens = new Set(tokens(topic));
    const headingTokens = new Set(tokens(sections.map((s) => s.h).join(" ")));
    for (const set of [titleTokens, topicTokens, headingTokens]) for (const k of set) all.add(k);
    out.push({ slug: a.slug, title: a.title, titleTokens, topicTokens, headingTokens, sections, all: [...all], titleNorm: ` ${normalize(a.title)} ` });
  }
  cache = { key, docs: out };
  return out;
}

/* -------------------------------------------------------------- search */

type Term = { variants: string[][]; prefix: boolean };

function parse(q: string): Term[] {
  const words = normalize(q).split(" ").filter(Boolean);
  const meaningful = words.filter((w) => !STOP.has(w));
  const use = meaningful.length ? meaningful : words;
  const terms: Term[] = [];
  for (let i = 0; i < use.length; i++) {
    // Two-word synonym keys first ("part 107", "virtual tour").
    const pair = i + 1 < use.length ? `${stem(use[i])} ${stem(use[i + 1])}` : "";
    if (pair && SYN.has(pair)) {
      terms.push({ variants: [pair.split(" "), ...SYN.get(pair)!.map((v) => v.split(" "))], prefix: false });
      i++;
      continue;
    }
    const s = stem(use[i]);
    terms.push({ variants: [[s], ...(SYN.get(s) ?? []).map((v) => v.split(" "))], prefix: i === use.length - 1 && use[i].length >= 3 });
  }
  return terms;
}

const has = (set: Set<string>, v: string[]) => v.every((w) => set.has(w));

function termScore(d: Doc, term: Term): { score: number; where: BlogSearchHit["matched"] } {
  let best = 0;
  const where = new Set<BlogSearchHit["matched"][number]>();
  term.variants.forEach((v, vi) => {
    const weight = vi === 0 ? 1 : 0.6;
    let s = 0;
    const tryPrefix = term.prefix && vi === 0 && v.length === 1;
    const inSet = (set: Set<string>) => has(set, v) || (tryPrefix && [...set].some((t) => t.startsWith(v[0])));
    if (inSet(d.titleTokens)) (s += 10), where.add("title");
    if (inSet(d.topicTokens)) (s += 7), where.add("topic");
    if (inSet(d.headingTokens)) (s += 4), where.add("section");
    let body = 0;
    for (const sec of d.sections) {
      if (v.length === 1) {
        body += sec.counts.get(v[0]) ?? (tryPrefix ? [...sec.counts.entries()].filter(([k]) => k.startsWith(v[0])).reduce((n, [, c]) => n + c, 0) : 0);
      } else if (v.every((w) => sec.counts.has(w))) body += 1;
    }
    if (body) (s += Math.min(body, 8) * 0.9), where.add("text");
    best = Math.max(best, s * weight);
  });
  return { score: best, where: [...where] };
}

function snippetFor(d: Doc, terms: Term[]): { section: string; snippet: string } {
  const words = terms.flatMap((t) => t.variants.map((v) => v.join(" ")));
  let bestSec = d.sections[0];
  let bestHits = -1;
  for (const sec of d.sections) {
    const hits = words.filter((w) => sec.norm.includes(` ${w}`)).length + (sec.h === "Summary" ? -0.5 : 0);
    if (hits > bestHits) (bestHits = hits), (bestSec = sec);
  }
  const sentences = bestSec.t.split(/(?<=[.!?])\s+/);
  let at = 0;
  let pickHits = -1;
  sentences.forEach((s, i) => {
    const n = ` ${normalize(s)} `;
    const h = words.filter((w) => n.includes(` ${w}`)).length;
    if (h > pickHits) (pickHits = h), (at = i);
  });
  // Short sentences read better with their neighbor for context.
  let pick = sentences[at] ?? "";
  if (pick.length < 120 && sentences[at + 1]) pick = `${pick} ${sentences[at + 1]}`;
  if (pick.length < 120 && at > 0) pick = `${sentences[at - 1]} ${pick}`;
  const snippet = pick.length > 230 ? `${pick.slice(0, 227).replace(/\s+\S*$/, "")}…` : pick;
  return { section: bestSec.h, snippet };
}

function editDistance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      rowMin = Math.min(rowMin, row[j]);
    }
    if (rowMin > max) return max + 1;
    prev = row;
  }
  return prev[b.length];
}

let vocabCache: { key: string; words: Map<string, number>; surface: Map<string, string> } | null = null;
/** Every word in the published articles with how many articles use it, plus its most common spelling. */
function vocabulary(): { words: Map<string, number>; surface: Map<string, string> } {
  const ds = docs();
  const key = cache?.key ?? "";
  if (vocabCache?.key === key) return vocabCache;
  const words = new Map<string, number>();
  for (const d of ds) for (const w of d.all) if (w.length >= 3 && !/^\d+$/.test(w)) words.set(w, (words.get(w) ?? 0) + 1);
  const seen = new Map<string, Map<string, number>>();
  for (const d of ds)
    for (const sec of d.sections)
      for (const w of sec.norm.split(" ")) {
        if (w.length < 3) continue;
        const st = stem(w);
        const m = seen.get(st) ?? new Map<string, number>();
        m.set(w, (m.get(w) ?? 0) + 1);
        seen.set(st, m);
      }
  const surface = new Map<string, string>();
  for (const [st, m] of seen) surface.set(st, [...m.entries()].sort((x, y) => y[1] - x[1])[0][0]);
  vocabCache = { key, words, surface };
  return vocabCache;
}

/** Fix typos word by word ("pricng" → "pric"), returning the corrected query when anything changed. */
function correct(q: string): string | null {
  const { words: vocab, surface } = vocabulary();
  let changed = false;
  const out = normalize(q)
    .split(" ")
    .filter(Boolean)
    .map((w) => {
      const s = stem(w);
      if (w.length < 4 || STOP.has(w) || vocab.has(s) || [...vocab.keys()].some((v) => v.startsWith(s))) return w;
      const max = w.length >= 6 ? 2 : 1;
      let best: { v: string; d: number; n: number } | null = null;
      for (const [v, n] of vocab) {
        const d = editDistance(s, v, max);
        if (d <= max && (!best || d < best.d || (d === best.d && n > best.n))) best = { v, d, n };
      }
      if (!best) return w;
      changed = true;
      return surface.get(best.v) ?? best.v;
    });
  return changed ? out.join(" ") : null;
}

/** Full-text search over published articles: title, topic keywords, headings and body. */
export function searchBlogWithCorrection(q: string, limit = 40): { hits: BlogSearchHit[]; correctedTo: string | null } {
  const hits = searchBlog(q, limit);
  if (hits.length) return { hits, correctedTo: null };
  const fixed = correct(q.slice(0, 120));
  return fixed ? { hits: searchBlog(fixed, limit), correctedTo: fixed } : { hits, correctedTo: null };
}

/** Full-text search over published articles: title, topic keywords, headings and body. */
export function searchBlog(q: string, limit = 40): BlogSearchHit[] {
  const terms = parse(q.slice(0, 120));
  if (!terms.length) return [];
  const phrase = ` ${normalize(q)} `;
  const results: BlogSearchHit[] = [];
  const partial: BlogSearchHit[] = [];
  for (const d of docs()) {
    let score = 0;
    let found = 0;
    const where = new Set<BlogSearchHit["matched"][number]>();
    for (const t of terms) {
      const r = termScore(d, t);
      if (r.score > 0) found++;
      score += r.score;
      r.where.forEach((w) => where.add(w));
    }
    if (!found) continue;
    if (phrase.trim().includes(" ")) {
      if (d.titleNorm.includes(phrase)) score += 15;
      else if (d.sections.some((s) => s.norm.includes(phrase))) score += 6;
    }
    const order: BlogSearchHit["matched"] = ["title", "topic", "section", "text"];
    const hit: BlogSearchHit = { slug: d.slug, score: Math.round(score * 10) / 10, matched: order.filter((o) => where.has(o)), ...snippetFor(d, terms) };
    if (found === terms.length) results.push(hit);
    else partial.push({ ...hit, score: (hit.score * found) / terms.length / 2 });
  }
  const sorted = results.sort((a, b) => b.score - a.score);
  // Nothing matches every word: show the closest partial matches instead of an empty page.
  return (sorted.length ? sorted : partial.sort((a, b) => b.score - a.score)).slice(0, limit);
}

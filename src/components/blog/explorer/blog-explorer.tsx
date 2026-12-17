"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeDollarSign,
  Camera,
  Clock,
  CornerDownLeft,
  Drone,
  LayoutGrid,
  List,
  Loader2,
  PackageCheck,
  Rocket,
  Scale,
  Search,
  SearchX,
  Sparkles,
  Users,
  X,
  Zap,
} from "lucide-react";
import { BlogCard, type BlogCardData } from "@/components/blog/blog-card";
import { BlogCoverArt } from "@/components/blog/cover-art";
import { normalize, stem } from "@/lib/blog/search-text";
import s from "./blog-explorer.module.css";

/* ------------------------------------------------------------------- types */

export type ExplorerPost = BlogCardData & {
  kind: "guide" | "comparison" | "answer";
  /** Published in the last 7 days. */
  isNew: boolean;
};

export type ExplorerGoal = {
  id: string;
  title: string;
  blurb: string;
  categories: readonly string[];
  hubs: { href: string; label: string }[];
};

type Hit = { slug: string; score: number; matched: ("title" | "topic" | "section" | "text")[]; section: string; snippet: string };

const GOAL_ICON: Record<string, typeof Rocket> = {
  starting: Rocket,
  drone: Drone,
  shooting: Camera,
  clients: Users,
  pricing: BadgeDollarSign,
  delivery: PackageCheck,
  comparisons: Scale,
  answers: Zap,
};

const GOAL_TINT: Record<string, string> = {
  starting: "from-[#4F46E5] to-[#7C3AED]",
  drone: "from-[#0EA5E9] to-[#4F46E5]",
  shooting: "from-[#F59E0B] to-[#EF4444]",
  clients: "from-[#10B981] to-[#0EA5E9]",
  pricing: "from-[#22C55E] to-[#15803D]",
  delivery: "from-[#8B5CF6] to-[#EC4899]",
  comparisons: "from-[#6366F1] to-[#0F172A]",
  answers: "from-[#F43F5E] to-[#F59E0B]",
};

const FORMATS = [
  { id: "all", label: "All formats" },
  { id: "guide", label: "Guides" },
  { id: "comparison", label: "Comparisons" },
  { id: "answer", label: "Quick answers" },
] as const;

const SORTS = [
  { id: "newest", label: "Newest" },
  { id: "quick", label: "Quickest read" },
  { id: "az", label: "A to Z" },
] as const;

type FormatId = (typeof FORMATS)[number]["id"];
type SortId = (typeof SORTS)[number]["id"];

const PAGE = 12;

/* --------------------------------------------------------------- utilities */

const termsOf = (q: string) =>
  normalize(q)
    .split(" ")
    .filter((w) => w.length > 1)
    .map(stem);

/** Wraps every word that starts with a query term in <mark>. */
function Highlight({ text, terms }: { text: string; terms: string[] }) {
  if (!terms.length) return <>{text}</>;
  const esc = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).sort((a, b) => b.length - a.length);
  const re = new RegExp(`\\b(${esc.join("|")})[a-z0-9]*`, "gi");
  const parts: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(re)) {
    if (m.index! > last) parts.push(text.slice(last, m.index));
    parts.push(
      <mark key={m.index} className="rounded-[3px] bg-[#FEF08A] px-0.5 text-[#0F172A]">
        {m[0]}
      </mark>
    );
    last = m.index! + m[0].length;
  }
  parts.push(text.slice(last));
  return <>{parts}</>;
}

/** Instant results from titles and summaries while the full-text search runs. */
function localSearch(posts: ExplorerPost[], q: string): Hit[] {
  const terms = termsOf(q);
  if (!terms.length) return [];
  const out: Hit[] = [];
  for (const p of posts) {
    const title = normalize(p.title).split(" ").map(stem);
    const rest = normalize(`${p.excerpt} ${p.categoryLabel}`).split(" ").map(stem);
    let score = 0;
    let all = true;
    for (const t of terms) {
      if (title.some((w) => w.startsWith(t))) score += 10;
      else if (rest.some((w) => w.startsWith(t))) score += 3;
      else all = false;
    }
    if (all) out.push({ slug: p.slug, score, matched: ["title"], section: "Summary", snippet: p.excerpt });
  }
  return out.sort((a, b) => b.score - a.score).slice(0, 20);
}

function useUrlState() {
  const write = useCallback((patch: Record<string, string | null>) => {
    const url = new URL(window.location.href);
    for (const [k, v] of Object.entries(patch)) {
      if (v === null || v === "" || v === "all" || (k === "sort" && v === "newest") || (k === "view" && v === "grid")) url.searchParams.delete(k);
      else url.searchParams.set(k, v);
    }
    window.history.replaceState(window.history.state, "", url.toString());
  }, []);
  return write;
}

/* -------------------------------------------------------------------- page */

export function BlogExplorer({
  posts,
  goals,
  featured,
  popular,
  topicCount,
}: {
  posts: ExplorerPost[];
  goals: ExplorerGoal[];
  featured: ExplorerPost;
  popular: string[];
  topicCount: number;
}) {
  const router = useRouter();
  const writeUrl = useUrlState();
  const inputRef = useRef<HTMLInputElement>(null);
  const libraryRef = useRef<HTMLDivElement>(null);

  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query);
  const [remote, setRemote] = useState<{ q: string; hits: Hit[]; correctedTo: string | null } | null>(null);
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState(0);
  const [focused, setFocused] = useState(false);
  const [goal, setGoal] = useState("all");
  const [format, setFormat] = useState<FormatId>("all");
  const [sort, setSort] = useState<SortId>("newest");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [shown, setShown] = useState(PAGE);
  const [hint, setHint] = useState(0);

  const bySlug = useMemo(() => new Map(posts.map((p) => [p.slug, p])), [posts]);

  // Restore state from the URL (shareable searches and filters).
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const q = p.get("q");
    if (q) setQuery(q);
    const g = p.get("topic");
    if (g && goals.some((x) => x.id === g)) setGoal(g);
    const f = p.get("format") as FormatId | null;
    if (f && FORMATS.some((x) => x.id === f)) setFormat(f);
    const so = p.get("sort") as SortId | null;
    if (so && SORTS.some((x) => x.id === so)) setSort(so);
    if (p.get("view") === "list") setView("list");
  }, [goals]);

  // Full-text search, debounced.
  const trimmed = deferred.trim();
  useEffect(() => {
    if (trimmed.length < 2) {
      setRemote(null);
      setLoading(false);
      return;
    }
    const ctrl = new AbortController();
    setLoading(true);
    const t = window.setTimeout(async () => {
      try {
        const res = await fetch(`/api/public/blog-search?q=${encodeURIComponent(trimmed)}`, { signal: ctrl.signal });
        if (res.ok) {
          const data = (await res.json()) as { q: string; hits: Hit[]; correctedTo: string | null };
          setRemote(data);
        }
      } catch {
        /* aborted or offline: the instant results stay */
      } finally {
        if (!ctrl.signal.aborted) setLoading(false);
      }
    }, 160);
    return () => {
      ctrl.abort();
      window.clearTimeout(t);
    };
  }, [trimmed]);

  useEffect(() => {
    writeUrl({ q: trimmed || null });
    setActive(0);
  }, [trimmed, writeUrl]);

  // Rotating example searches in the empty box.
  useEffect(() => {
    if (query || focused) return;
    const t = window.setInterval(() => setHint((h) => (h + 1) % popular.length), 2800);
    return () => window.clearInterval(t);
  }, [query, focused, popular.length]);

  // "/" or Cmd/Ctrl+K focuses search from anywhere on the page.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.isContentEditable);
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const searching = trimmed.length >= 2;
  const fresh = remote && remote.q === trimmed ? remote : null;
  const hits = useMemo(() => {
    const list = fresh ? fresh.hits : localSearch(posts, trimmed);
    return list.filter((h) => bySlug.has(h.slug));
  }, [fresh, posts, trimmed, bySlug]);
  const highlightTerms = useMemo(() => termsOf(fresh?.correctedTo ?? trimmed), [fresh, trimmed]);

  const goalById = useMemo(() => new Map(goals.map((g) => [g.id, g])), [goals]);
  const inGoal = useCallback((p: ExplorerPost, id: string) => id === "all" || (goalById.get(id)?.categories ?? []).includes(p.categorySlug), [goalById]);

  const [resultGoal, setResultGoal] = useState("all");
  useEffect(() => setResultGoal("all"), [trimmed]);
  const resultCounts = useMemo(() => {
    const c = new Map<string, number>();
    for (const h of hits) {
      const p = bySlug.get(h.slug)!;
      for (const g of goals) if (g.categories.includes(p.categorySlug)) c.set(g.id, (c.get(g.id) ?? 0) + 1);
    }
    return c;
  }, [hits, bySlug, goals]);
  const visibleHits = hits.filter((h) => inGoal(bySlug.get(h.slug)!, resultGoal));

  const library = useMemo(() => {
    const list = posts.filter((p) => inGoal(p, goal) && (format === "all" || p.kind === format));
    if (sort === "quick") return [...list].sort((a, b) => a.readingMinutes - b.readingMinutes || a.title.localeCompare(b.title));
    if (sort === "az") return [...list].sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }, [posts, goal, format, sort, inGoal]);

  const pickGoal = (id: string, scroll = false) => {
    setGoal(id);
    setShown(PAGE);
    writeUrl({ topic: id });
    if (scroll) libraryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const runSearch = (q: string) => {
    setQuery(q);
    inputRef.current?.focus();
  };

  const onSearchKey = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setQuery("");
      return;
    }
    if (!visibleHits.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, visibleHits.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      router.push(`/blog/${visibleHits[Math.min(active, visibleHits.length - 1)].slug}`);
    }
  };

  useEffect(() => {
    document.getElementById(`hit-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  // Keep the selected topic chip visible in the scrolling chip row on phones.
  useEffect(() => {
    // Horizontal only: scrollIntoView would also scroll the page to the toolbar on load.
    const chip = document.querySelector<HTMLElement>('[data-goal-chip][aria-pressed="true"]');
    const row = chip?.parentElement;
    if (chip && row) row.scrollTo({ left: chip.offsetLeft - row.offsetLeft - row.clientWidth / 2 + chip.clientWidth / 2, behavior: "smooth" });
  }, [goal]);

  const latest = posts.slice(0, 5);
  const newCount = posts.filter((p) => p.isNew).length;

  return (
    <div className="mk-blog">
      {/* ------------------------------------------------------------ Hero */}
      <section className={`${s.hero} relative isolate overflow-hidden`}>
        <div className={`${s.grid} pointer-events-none absolute inset-0 -z-10`} aria-hidden />
        <div className={`${s.orbA} pointer-events-none absolute -z-10`} aria-hidden />
        <div className={`${s.orbB} pointer-events-none absolute -z-10`} aria-hidden />
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className={`${s.rise} inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-indigo-200 backdrop-blur`}>
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              The ShootPortal Blog
            </p>
            <h1 className={`${s.rise} mt-5 text-balance text-[2.3rem] font-bold leading-[1.05] tracking-tight text-white sm:text-6xl`} style={{ animationDelay: "60ms" }}>
              Run the business behind{" "}
              <span className="bg-gradient-to-r from-[#A5B4FC] via-[#C4B5FD] to-[#F0ABFC] bg-clip-text text-transparent">the shoot.</span>
            </h1>
            <p className={`${s.rise} mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-slate-300 sm:text-lg`} style={{ animationDelay: "120ms" }}>
              {`${posts.length} practical guides for real estate photographers, drone pilots and videographers. Search every word of every guide, or browse by what you’re trying to do.`}
            </p>
          </div>

          {/* Search */}
          <div className={`${s.rise} relative mx-auto mt-9 max-w-2xl`} style={{ animationDelay: "180ms" }}>
            <div className={`${s.searchGlow} pointer-events-none absolute -inset-px rounded-[1.4rem]`} aria-hidden data-on={focused || searching} />
            <label htmlFor="blog-search" className="sr-only">
              Search all guides
            </label>
            <div className="relative flex items-center gap-3 rounded-[1.35rem] border border-white/15 bg-white px-5 shadow-[0_30px_90px_-30px_rgba(79,70,229,0.9)]">
              {loading ? <Loader2 className="h-5 w-5 shrink-0 animate-spin text-[#4F46E5]" aria-hidden /> : <Search className="h-5 w-5 shrink-0 text-[#4F46E5]" aria-hidden />}
              <input
                ref={inputRef}
                id="blog-search"
                type="search"
                inputMode="search"
                autoComplete="off"
                spellCheck={false}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onSearchKey}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder={`Search ${posts.length} guides, e.g. “${popular[hint]}”`}
                role="combobox"
                aria-expanded={searching}
                aria-controls="blog-results"
                aria-activedescendant={searching && visibleHits.length ? `hit-${active}` : undefined}
                className="h-16 min-w-0 flex-1 bg-transparent text-[1.05rem] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none sm:h-[4.25rem] sm:text-lg [&::-webkit-search-cancel-button]:hidden"
              />
              {query ? (
                <button type="button" onClick={() => setQuery("")} className="grid h-8 w-8 place-items-center rounded-full text-[#64748B] transition hover:bg-[#F1F5F9] hover:text-[#0F172A]" aria-label="Clear search">
                  <X className="h-4 w-4" />
                </button>
              ) : (
                <kbd className="hidden items-center gap-1 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-1 font-mono text-[11px] font-semibold text-[#64748B] sm:inline-flex">
                  /
                </kbd>
              )}
            </div>
          </div>

          <div className={`${s.rise} mx-auto mt-5 flex max-w-2xl flex-wrap items-center justify-center gap-2`} style={{ animationDelay: "240ms" }}>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">Popular</span>
            {popular.slice(0, 6).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => runSearch(p)}
                className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-sm font-medium text-slate-200 transition hover:border-white/35 hover:bg-white/[0.12] hover:text-white"
              >
                {p}
              </button>
            ))}
          </div>

          <dl className={`${s.rise} mx-auto mt-10 grid max-w-2xl grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.04] text-center backdrop-blur`} style={{ animationDelay: "300ms" }}>
            {[
              { k: "Guides", v: String(posts.length) },
              { k: "Topics", v: String(topicCount) },
              { k: newCount ? "New this week" : "Updated", v: newCount ? `+${newCount}` : "Daily" },
            ].map((x) => (
              <div key={x.k} className="px-3 py-3.5">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">{x.k}</dt>
                <dd className="mt-1 text-xl font-semibold tabular-nums text-white sm:text-2xl">{x.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* --------------------------------------------------------- Results */}
      {searching ? (
        <section id="blog-results" aria-live="polite" className="min-h-[60vh] bg-[#F8FAFC]">
          <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-[#0F172A] sm:text-2xl">
                  {visibleHits.length ? (
                    <>
                      {visibleHits.length} {visibleHits.length === 1 ? "guide" : "guides"} for &ldquo;{fresh?.correctedTo ?? trimmed}&rdquo;
                    </>
                  ) : loading ? (
                    <>Searching every guide&hellip;</>
                  ) : (
                    <>No guides mention &ldquo;{trimmed}&rdquo;</>
                  )}
                </h2>
                {fresh?.correctedTo ? (
                  <p className="mt-1 text-sm text-[#64748B]">
                    No exact matches for &ldquo;{trimmed}&rdquo;, so these are results for{" "}
                    <strong className="font-semibold text-[#0F172A]">{fresh.correctedTo}</strong>.
                  </p>
                ) : (
                  <p className="mt-1 text-sm text-[#64748B]">Searching titles, headings and the full text of every guide.</p>
                )}
              </div>
              <p className="hidden items-center gap-3 text-xs text-[#64748B] sm:flex">
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-[#E2E8F0] bg-white px-1 font-mono">↑</kbd>
                  <kbd className="rounded border border-[#E2E8F0] bg-white px-1 font-mono">↓</kbd> to move
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="inline-flex items-center rounded border border-[#E2E8F0] bg-white px-1">
                    <CornerDownLeft className="h-3 w-3" />
                  </kbd>{" "}
                  to open
                </span>
              </p>
            </div>

            {hits.length > 0 && resultCounts.size > 1 ? (
              <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter results by topic">
                <FilterChip on={resultGoal === "all"} onClick={() => setResultGoal("all")} label="All" count={hits.length} />
                {goals
                  .filter((g) => resultCounts.get(g.id))
                  .map((g) => (
                    <FilterChip key={g.id} on={resultGoal === g.id} onClick={() => setResultGoal(g.id)} label={g.title} count={resultCounts.get(g.id)!} />
                  ))}
              </div>
            ) : null}

            {visibleHits.length ? (
              <ol className="mt-6 space-y-3" role="listbox" aria-label="Search results">
                {visibleHits.map((h, i) => {
                  const p = bySlug.get(h.slug)!;
                  const where =
                    h.matched[0] === "title" ? "In the title" : h.matched[0] === "topic" ? "Main topic" : h.matched[0] === "section" ? `Section: ${h.section}` : `Mentioned in ${h.section === "Summary" ? "the summary" : `“${h.section}”`}`;
                  return (
                    <li key={h.slug} id={`hit-${i}`} role="option" aria-selected={i === active}>
                      <Link
                        href={`/blog/${h.slug}`}
                        onMouseEnter={() => setActive(i)}
                        className={`group relative flex gap-4 rounded-2xl border bg-white p-4 transition sm:p-5 ${i === active ? "border-[#A5B4FC] shadow-[0_18px_50px_-30px_rgba(79,70,229,0.7)]" : "border-[#E2E8F0] hover:border-[#C7D2FE]"}`}
                      >
                        <div className="relative hidden aspect-[4/3] w-32 shrink-0 overflow-hidden rounded-xl sm:block">
                          <BlogCoverArt variant={p.cover.variant} tint={p.cover.tint} idPrefix={`hit-${p.slug}`} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="rounded-full bg-[#EEF2FF] px-2.5 py-0.5 font-semibold text-[#4F46E5]">{p.categoryLabel}</span>
                            <span className="inline-flex items-center gap-1 text-[#64748B]">
                              <Clock className="h-3 w-3" aria-hidden /> {p.readingMinutes} min
                            </span>
                            <span className="text-[#94A3B8]">·</span>
                            <span className="truncate text-[#64748B]">{where}</span>
                          </div>
                          <h3 className="mt-2 text-[1.05rem] font-semibold leading-snug text-[#0F172A] group-hover:text-[#4338CA]">
                            <Highlight text={p.title} terms={highlightTerms} />
                          </h3>
                          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#475569]">
                            <Highlight text={h.snippet} terms={highlightTerms} />
                          </p>
                        </div>
                        <ArrowUpRight className={`mt-1 h-5 w-5 shrink-0 transition ${i === active ? "text-[#4F46E5]" : "text-[#CBD5E1]"}`} aria-hidden />
                      </Link>
                    </li>
                  );
                })}
              </ol>
            ) : !loading ? (
              <div className="mt-8 rounded-3xl border border-dashed border-[#CBD5E1] bg-white px-6 py-12 text-center">
                <SearchX className="mx-auto h-8 w-8 text-[#94A3B8]" aria-hidden />
                <p className="mt-3 font-semibold text-[#0F172A]">Nothing yet on &ldquo;{trimmed}&rdquo;.</p>
                <p className="mt-1 text-sm text-[#64748B]">Try a broader word, or one of these:</p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {popular.map((p) => (
                    <button key={p} type="button" onClick={() => runSearch(p)} className="rounded-full border border-[#E2E8F0] px-3 py-1.5 text-sm font-medium text-[#334155] transition hover:border-[#A5B4FC] hover:text-[#4F46E5]">
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </section>
      ) : (
        <>
          {/* ------------------------------------------------------ Goals */}
          <section aria-labelledby="goals-heading" className="relative bg-[#F8FAFC]">
            <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#4F46E5]">Start here</p>
                  <h2 id="goals-heading" className="mt-2 text-2xl font-semibold tracking-tight text-[#0F172A] sm:text-3xl">
                    What are you working on?
                  </h2>
                </div>
                <p className="max-w-sm text-sm text-[#64748B]">Pick a goal to see every guide for it. You can change it any time in the library below.</p>
              </div>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {goals.map((g) => {
                  const Icon = GOAL_ICON[g.id] ?? Sparkles;
                  const list = posts.filter((p) => g.categories.includes(p.categorySlug));
                  return (
                    <li key={g.id}>
                      <button
                        type="button"
                        onClick={() => pickGoal(g.id, true)}
                        className={`${s.goal} group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white p-5 text-left transition duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-[0_30px_60px_-36px_rgba(79,70,229,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]`}
                      >
                        <span className={`grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br ${GOAL_TINT[g.id] ?? "from-[#4F46E5] to-[#7C3AED]"} text-white shadow-lg`}>
                          <Icon className="h-5 w-5" aria-hidden />
                        </span>
                        <span className="mt-4 flex items-baseline justify-between gap-2">
                          <span className="text-[1.02rem] font-semibold text-[#0F172A]">{g.title}</span>
                          <span className="font-mono text-xs font-semibold text-[#94A3B8]">{list.length}</span>
                        </span>
                        <span className="mt-1 text-sm leading-relaxed text-[#64748B]">{g.blurb}</span>
                        <span className="mt-4 space-y-1.5 border-t border-[#F1F5F9] pt-3">
                          {list.slice(0, 2).map((p) => (
                            <span key={p.slug} className="block truncate text-[0.8rem] text-[#475569]">
                              {p.title}
                            </span>
                          ))}
                        </span>
                        <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-[#4F46E5]">
                          See {list.length} guides <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" aria-hidden />
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>

          {/* ---------------------------------------------------- Latest */}
          <section aria-labelledby="latest-heading" className="border-y border-[#E2E8F0] bg-white">
            <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:px-8 lg:py-16">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#4F46E5]">Editor&apos;s pick</p>
                <Link href={`/blog/${featured.slug}`} className="group mt-3 block overflow-hidden rounded-[1.75rem] border border-[#E2E8F0] bg-white transition hover:border-[#C7D2FE] hover:shadow-[0_30px_70px_-45px_rgba(15,23,42,0.6)]">
                  <div className="relative aspect-[16/8] overflow-hidden">
                    <BlogCoverArt variant={featured.cover.variant} tint={featured.cover.tint} idPrefix={`pick-${featured.slug}`} label={featured.cover.label} anchor="left" className="h-full transition duration-700 group-hover:scale-[1.03]" />
                  </div>
                  <div className="p-6 sm:p-7">
                    <div className="flex items-center gap-3 text-xs">
                      <span className="rounded-full bg-[#EEF2FF] px-2.5 py-1 font-semibold text-[#4F46E5]">{featured.categoryLabel}</span>
                      <span className="inline-flex items-center gap-1 text-[#64748B]">
                        <Clock className="h-3.5 w-3.5" aria-hidden /> {featured.readingMinutes} min read
                      </span>
                    </div>
                    <h2 className="mt-3 text-xl font-bold leading-snug tracking-tight text-[#0F172A] group-hover:text-[#4338CA] sm:text-2xl">{featured.title}</h2>
                    <p className="mt-2 line-clamp-2 text-[0.95rem] leading-relaxed text-[#475569]">{featured.excerpt}</p>
                  </div>
                </Link>
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <h2 id="latest-heading" className="text-xs font-bold uppercase tracking-[0.16em] text-[#4F46E5]">
                    Latest guides
                  </h2>
                  <button type="button" onClick={() => pickGoal("all", true)} className="text-sm font-semibold text-[#4F46E5] hover:text-[#3730A3]">
                    View all
                  </button>
                </div>
                <ol className="mt-3 divide-y divide-[#F1F5F9] rounded-[1.75rem] border border-[#E2E8F0] bg-white">
                  {latest.map((p, i) => (
                    <li key={p.slug}>
                      <Link href={`/blog/${p.slug}`} className="group flex items-start gap-4 px-5 py-4 transition hover:bg-[#F8FAFC]">
                        <span className="mt-0.5 font-mono text-sm font-semibold text-[#CBD5E1] group-hover:text-[#4F46E5]">{String(i + 1).padStart(2, "0")}</span>
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                            {p.isNew ? <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 font-semibold text-[#15803D]">New</span> : null}
                            <span>{p.categoryLabel}</span>
                            <span className="text-[#CBD5E1]">·</span>
                            <time dateTime={p.publishedAt}>{p.publishedLabel}</time>
                          </span>
                          <span className="mt-1 block font-semibold leading-snug text-[#0F172A] group-hover:text-[#4338CA]">{p.title}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {/* --------------------------------------------------- Library */}
          <section aria-labelledby="library-heading" className="bg-[#F8FAFC]">
            <div ref={libraryRef} className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pb-20">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#4F46E5]">The library</p>
                  <h2 id="library-heading" className="mt-2 text-2xl font-semibold tracking-tight text-[#0F172A] sm:text-3xl">
                    {goal === "all" ? "Every guide" : goalById.get(goal)?.title}
                    <span className="ml-2 align-middle font-mono text-base font-semibold text-[#94A3B8]">{library.length}</span>
                  </h2>
                </div>
                {goal !== "all" ? (
                  <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    {goalById.get(goal)?.hubs.map((h) => (
                      <Link key={h.href} href={h.href} className="inline-flex items-center gap-1 font-semibold text-[#4F46E5] hover:text-[#3730A3]">
                        {h.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                      </Link>
                    ))}
                  </p>
                ) : null}
              </div>

              {/* Sticky toolbar */}
              <div className="sticky top-16 z-20 -mx-4 mt-6 border-y border-[#E2E8F0] bg-[#F8FAFC]/90 px-4 py-3 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:mx-0 lg:rounded-2xl lg:border lg:px-3">
                <div className="flex flex-col gap-3">
                  <div className={`${s.scrollX} -mx-1 flex gap-2 overflow-x-auto px-1 pb-0.5 lg:flex-wrap lg:overflow-visible`} role="group" aria-label="Filter by topic">
                    <FilterChip goalChip on={goal === "all"} onClick={() => pickGoal("all")} label="All" count={posts.length} />
                    {goals.map((g) => (
                      <FilterChip goalChip key={g.id} on={goal === g.id} onClick={() => pickGoal(g.id)} label={g.title} count={posts.filter((p) => g.categories.includes(p.categorySlug)).length} />
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="mr-auto hidden text-sm text-[#64748B] sm:block" aria-live="polite">
                      {view === "grid" ? `Showing ${Math.min(shown, library.length)} of ${library.length}` : `${library.length} guides`}
                    </p>
                    <label className="sr-only" htmlFor="blog-format">
                      Format
                    </label>
                    <select
                      id="blog-format"
                      value={format}
                      onChange={(e) => {
                        setFormat(e.target.value as FormatId);
                        setShown(PAGE);
                        writeUrl({ format: e.target.value });
                      }}
                      className="h-9 min-w-0 flex-1 rounded-xl border border-[#E2E8F0] bg-white px-3 text-sm font-medium text-[#0F172A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] sm:flex-none"
                    >
                      {FORMATS.map((f) => (
                        <option key={f.id} value={f.id}>
                          {f.label}
                        </option>
                      ))}
                    </select>
                    <label className="sr-only" htmlFor="blog-sort">
                      Sort
                    </label>
                    <select
                      id="blog-sort"
                      value={sort}
                      onChange={(e) => {
                        setSort(e.target.value as SortId);
                        writeUrl({ sort: e.target.value });
                      }}
                      className="h-9 min-w-0 flex-1 rounded-xl border border-[#E2E8F0] bg-white px-3 text-sm font-medium text-[#0F172A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] sm:flex-none"
                    >
                      {SORTS.map((x) => (
                        <option key={x.id} value={x.id}>
                          {x.label}
                        </option>
                      ))}
                    </select>
                    <div className="flex rounded-xl border border-[#E2E8F0] bg-white p-0.5" role="group" aria-label="Layout">
                      {(["grid", "list"] as const).map((v) => {
                        const Icon = v === "grid" ? LayoutGrid : List;
                        return (
                          <button
                            key={v}
                            type="button"
                            aria-pressed={view === v}
                            aria-label={v === "grid" ? "Grid view" : "List view"}
                            onClick={() => {
                              setView(v);
                              writeUrl({ view: v });
                            }}
                            className={`grid h-8 w-8 place-items-center rounded-[0.6rem] transition ${view === v ? "bg-[#0F172A] text-white" : "text-[#64748B] hover:text-[#0F172A]"}`}
                          >
                            <Icon className="h-4 w-4" aria-hidden />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {library.length === 0 ? (
                <p className="mt-10 rounded-3xl border border-dashed border-[#CBD5E1] bg-white px-6 py-12 text-center text-[#64748B]">
                  No {FORMATS.find((f) => f.id === format)?.label.toLowerCase()} in this topic yet.{" "}
                  <button type="button" className="font-semibold text-[#4F46E5]" onClick={() => setFormat("all")}>
                    Show all formats
                  </button>
                </p>
              ) : view === "grid" ? (
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {library.slice(0, shown).map((p, i) => (
                    <div key={p.slug} className={s.cardIn} style={{ animationDelay: `${(i % PAGE) * 35}ms` }}>
                      <BlogCard post={p} className="h-full" />
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="mt-8 divide-y divide-[#E2E8F0] overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white">
                  {library.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/blog/${p.slug}`} className="group grid gap-1 px-5 py-4 transition hover:bg-[#F8FAFC] sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6">
                        <span className="min-w-0">
                          <span className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                            <span className="font-semibold text-[#4F46E5]">{p.categoryLabel}</span>
                            {p.isNew ? <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 font-semibold text-[#15803D]">New</span> : null}
                          </span>
                          <span className="mt-0.5 block font-semibold leading-snug text-[#0F172A] group-hover:text-[#4338CA]">{p.title}</span>
                          <span className="mt-0.5 line-clamp-1 block text-sm text-[#64748B]">{p.excerpt}</span>
                        </span>
                        <span className="flex items-center gap-4 text-xs text-[#94A3B8] sm:justify-end">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" aria-hidden /> {p.readingMinutes} min
                          </span>
                          <time dateTime={p.publishedAt} className="hidden md:inline">
                            {p.publishedLabel}
                          </time>
                          <ArrowRight className="h-4 w-4 text-[#CBD5E1] transition group-hover:translate-x-0.5 group-hover:text-[#4F46E5]" aria-hidden />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}

              {view === "grid" && library.length > shown ? (
                <div className="mt-10 flex flex-col items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShown((n) => n + PAGE)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-6 text-sm font-semibold text-[#0F172A] shadow-sm transition hover:border-[#A5B4FC] hover:text-[#4F46E5]"
                  >
                    Show {Math.min(PAGE, library.length - shown)} more
                  </button>
                  <p className="text-xs text-[#94A3B8]">
                    Showing {shown} of {library.length}.{" "}
                    <button type="button" className="font-semibold text-[#4F46E5]" onClick={() => setView("list")}>
                      See all as a list
                    </button>
                  </p>
                </div>
              ) : null}
            </div>
          </section>
        </>
      )}
    </div>
  );
}

function FilterChip({ on, onClick, label, count, goalChip }: { on: boolean; onClick: () => void; label: string; count: number; goalChip?: boolean }) {
  return (
    <button
      type="button"
      data-goal-chip={goalChip ? "" : undefined}
      aria-pressed={on}
      onClick={onClick}
      className={`inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 text-sm font-semibold transition ${
        on ? "border-[#0F172A] bg-[#0F172A] text-white" : "border-[#E2E8F0] bg-white text-[#334155] hover:border-[#A5B4FC] hover:text-[#4F46E5]"
      }`}
    >
      {label}
      <span className={`font-mono text-[11px] ${on ? "text-white/60" : "text-[#94A3B8]"}`}>{count}</span>
    </button>
  );
}


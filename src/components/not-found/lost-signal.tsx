"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { ArrowRight, BookOpen, Calculator, Camera, Home, LayoutGrid, Search, Sparkles, Tag } from "lucide-react";
import type { SiteSearchItem } from "@/lib/not-found-index";
import s from "./lost-signal.module.css";

/* ------------------------------------------------------------------ search */

const norm = (v: string) => v.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const words = (v: string) => norm(v).split(" ").filter((w) => w.length > 1);

const KIND_RANK: Record<SiteSearchItem["k"], number> = { Page: 0, Feature: 1, Tool: 2, Guide: 3, Template: 4, Comparison: 5, Glossary: 6 };

function searchItems(items: SiteSearchItem[], q: string, limit = 7): SiteSearchItem[] {
  const terms = words(q);
  if (!terms.length) return [];
  const scored: { item: SiteSearchItem; score: number }[] = [];
  for (const item of items) {
    const title = norm(item.t);
    const hay = `${title} ${norm(item.p)} ${norm(item.d ?? "")}`;
    const titleWords = title.split(" ");
    let score = 0;
    let all = true;
    for (const t of terms) {
      if (titleWords.some((w) => w.startsWith(t))) score += 4;
      else if (hay.split(" ").some((w) => w.startsWith(t))) score += 2;
      else if (hay.includes(t)) score += 1;
      else all = false;
    }
    if (!all) continue;
    if (title.startsWith(terms[0])) score += 2;
    score -= KIND_RANK[item.k] * 0.15 + title.length / 400;
    scored.push({ item, score });
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, limit).map((x) => x.item);
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return row[b.length];
}

/** Closest real pages to the URL that 404'd: slug word overlap plus edit distance. */
function closestTo(items: SiteSearchItem[], path: string, limit = 3): SiteSearchItem[] {
  const clean = path.split(/[?#]/)[0].replace(/\/+$/, "");
  const last = clean.split("/").pop() ?? "";
  const want = new Set(words(last));
  if (!last || last.length < 3) return [];
  const section = clean.split("/")[1] ?? "";
  const out: { item: SiteSearchItem; score: number }[] = [];
  for (const item of items) {
    if (item.p.includes("#")) continue;
    const slug = item.p.replace(/\/+$/, "").split("/").pop() ?? "";
    if (!slug) continue;
    const have = new Set(words(slug));
    const inter = [...want].filter((w) => have.has(w) || [...have].some((h) => h.length > 3 && w.length > 3 && (h.startsWith(w) || w.startsWith(h)))).length;
    const union = new Set([...want, ...have]).size || 1;
    const jaccard = inter / union;
    const edit = 1 - levenshtein(last.toLowerCase(), slug.toLowerCase()) / Math.max(last.length, slug.length);
    let score = 0.6 * jaccard + 0.4 * Math.max(0, edit);
    if (section && item.p.startsWith(`/${section}/`)) score += 0.08;
    if (score > 0.3) out.push({ item, score });
  }
  return out.sort((a, b) => b.score - a.score).slice(0, limit).map((x) => x.item);
}

/* ----------------------------------------------------------------- terrain */

/** Deterministic contour lines, like a topo map seen from altitude. */
function contourPaths(): string[] {
  const centers = [
    { x: 340, y: 300, k: 1.3 },
    { x: 1240, y: 640, k: 2.1 },
    { x: 980, y: 170, k: 0.7 },
  ];
  const paths: string[] = [];
  for (const c of centers) {
    for (let ring = 1; ring <= 11; ring++) {
      const r = ring * 46;
      let d = "";
      for (let i = 0; i <= 96; i++) {
        const th = (i / 96) * Math.PI * 2;
        const rr = r * (1 + 0.11 * Math.sin(3 * th + c.k + ring * 0.21) + 0.06 * Math.sin(5 * th - c.k * 2 + ring * 0.13) + 0.03 * Math.sin(9 * th + ring));
        const x = c.x + rr * Math.cos(th) * 1.25;
        const y = c.y + rr * Math.sin(th);
        d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
      }
      paths.push(`${d}Z`);
    }
  }
  return paths;
}

const TERRAIN = contourPaths();

/* -------------------------------------------------------------------- page */

type Shot = { id: number; sharp: boolean; blur: number };

const QUICK = [
  { href: "/", label: "Home", icon: Home },
  { href: "/blog", label: "Blog", icon: BookOpen },
  { href: "/features", label: "Features", icon: LayoutGrid },
  { href: "/pricing", label: "Pricing", icon: Tag },
  { href: "/tools", label: "Free tools", icon: Calculator },
] as const;

const LOCK_PX = 70;

export function LostSignal({ index }: { index: SiteSearchItem[] }) {
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLDivElement>(null);
  const tcRef = useRef<HTMLSpanElement>(null);
  const hdgRef = useRef<HTMLSpanElement>(null);
  const altRef = useRef<HTMLSpanElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const target = useRef<{ x: number; y: number; mode: "auto" | "hunt" | "user" }>({ x: 0, y: 0, mode: "auto" });
  const pos = useRef({ x: 0, y: 0 });
  const blurRef = useRef(10);
  const lockedRef = useRef(false);

  const [path, setPath] = useState("");
  const [locked, setLocked] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [shots, setShots] = useState<Shot[]>([]);
  const [shutterKey, setShutterKey] = useState(0);
  const [announce, setAnnounce] = useState("");
  const [returning, setReturning] = useState(false);
  const [touch, setTouch] = useState(false);

  const results = useMemo(() => searchItems(index, query), [index, query]);
  const suggestions = useMemo(() => (path ? closestTo(index, path) : []), [index, path]);

  // Where the AF box should rest when nobody is steering it: the middle of the numerals.
  const numeralsCenter = useCallback(() => {
    const el = numRef.current;
    if (!el) return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }, []);

  useEffect(() => {
    setPath(window.location.pathname + window.location.search);
    setTouch(window.matchMedia("(hover: none)").matches);
  }, []);

  // Animation loop: spring the AF box toward its target, set focus blur, run timecode and heading.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const c = numeralsCenter();
    pos.current = reduced ? { ...c } : { x: c.x - Math.min(260, window.innerWidth * 0.3), y: c.y - 120 };
    target.current = { ...c, mode: reduced ? "auto" : "hunt" };

    // Autofocus "hunt" on load: overshoot left, then right, then settle on the numerals.
    const hunts: number[] = [];
    if (!reduced) {
      hunts.push(window.setTimeout(() => target.current.mode === "hunt" && (target.current = { x: c.x + 140, y: c.y + 40, mode: "hunt" }), 450));
      hunts.push(window.setTimeout(() => target.current.mode === "hunt" && (target.current = { ...numeralsCenter(), mode: "auto" }), 1100));
    }

    const started = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      // Unsteered, the box rides on the numerals (so it follows them when the page scrolls).
      if (target.current.mode === "auto") target.current = { ...numeralsCenter(), mode: "auto" };
      const k = reduced ? 1 : 0.14;
      pos.current.x += (target.current.x - pos.current.x) * k;
      pos.current.y += (target.current.y - pos.current.y) * k;
      const nc = numeralsCenter();
      const dist = Math.hypot(pos.current.x - nc.x, pos.current.y - nc.y);
      const blur = Math.min(14, Math.max(0, (dist - LOCK_PX * 0.6) / 22));
      blurRef.current = blur;
      root.style.setProperty("--fx", `${pos.current.x}px`);
      root.style.setProperty("--fy", `${pos.current.y}px`);
      root.style.setProperty("--blur", `${blur.toFixed(2)}px`);
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      root.style.setProperty("--px", ((pos.current.x / w) * 2 - 1).toFixed(3));
      root.style.setProperty("--py", ((pos.current.y / h) * 2 - 1).toFixed(3));
      const isLocked = dist < LOCK_PX;
      if (isLocked !== lockedRef.current) {
        lockedRef.current = isLocked;
        setLocked(isLocked);
      }
      // Timecode starts at 00:04:04:00 and runs at 24 fps.
      const frames = Math.floor(((now - started) / 1000) * 24) + (4 * 60 + 4) * 24;
      const ff = frames % 24;
      const sec = Math.floor(frames / 24);
      const pad = (n: number) => String(n).padStart(2, "0");
      if (tcRef.current) tcRef.current.textContent = `${pad(Math.floor(sec / 3600))}:${pad(Math.floor(sec / 60) % 60)}:${pad(sec % 60)}:${pad(ff)}`;
      if (hdgRef.current) {
        const hdg = Math.round((44 + ((pos.current.x / w) * 2 - 1) * 30 + 360) % 360);
        hdgRef.current.textContent = String(hdg).padStart(3, "0");
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      target.current = { x: e.clientX, y: e.clientY, mode: "user" };
    };
    const onLeave = () => (target.current = { ...numeralsCenter(), mode: "auto" });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      hunts.forEach((t) => window.clearTimeout(t));
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [numeralsCenter]);

  const totals = useRef({ shots: 0, keepers: 0 });
  const [tally, setTally] = useState({ shots: 0, keepers: 0 });
  const shoot = useCallback(() => {
    const sharp = lockedRef.current;
    const t = { shots: totals.current.shots + 1, keepers: totals.current.keepers + (sharp ? 1 : 0) };
    totals.current = t;
    setTally(t);
    setShutterKey((k) => k + 1);
    setShots((prev) => [...prev, { id: t.shots, sharp, blur: blurRef.current }].slice(-5));
    setAnnounce(sharp ? `Sharp. That one's a keeper (${t.keepers} so far).` : "Soft focus. Put the focus box on the 404 and try again.");
  }, []);

  const returnHome = useCallback(() => {
    if (returning) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return router.push("/");
    setReturning(true);
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / 850);
      if (altRef.current) altRef.current.textContent = String(Math.round(404 * (1 - t * t)));
      if (t < 1) requestAnimationFrame(step);
      else router.push("/");
    };
    requestAnimationFrame(step);
  }, [returning, router]);

  // Keyboard: "/" or Cmd/Ctrl+K to search, Space to shoot, H to fly home.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.isContentEditable);
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        inputRef.current?.focus();
        return;
      }
      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
      const onControl = e.target instanceof HTMLElement && /^(A|BUTTON)$/.test(e.target.tagName);
      if (e.key === " " && !onControl) {
        e.preventDefault();
        shoot();
      } else if (e.key === "h" || e.key === "H") {
        returnHome();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shoot, returnHome]);

  const onTap = (e: React.PointerEvent) => {
    if (e.pointerType !== "touch") return;
    const el = e.target as HTMLElement;
    if (el.closest("a,button,input,[data-no-focus]")) return;
    target.current = { x: e.clientX, y: e.clientY, mode: "user" };
  };

  const onSearchKey = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (!results.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      router.push(results[Math.min(active, results.length - 1)].p);
    } else if (e.key === "Escape") {
      setQuery("");
    }
  };

  const shownPath = path.length > 46 ? `${path.slice(0, 44)}…` : path;

  return (
    <div
      ref={rootRef}
      className={`${s.root} relative isolate min-h-[100svh] overflow-hidden text-slate-200 selection:bg-indigo-500/40`}
      data-locked={locked}
      onPointerDown={onTap}
    >
      {/* Terrain under the drone */}
      <div className={`${s.terrain} pointer-events-none absolute -inset-[6%] -z-10`} aria-hidden>
        <svg className={`${s.terrainInner} h-full w-full`} viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="nf-fade" cx="50%" cy="45%" r="65%">
              <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <mask id="nf-mask">
              <rect width="1600" height="1000" fill="url(#nf-fade)" />
            </mask>
          </defs>
          <g mask="url(#nf-mask)" fill="none" strokeWidth="1">
            {TERRAIN.map((d, i) => (
              <path key={i} d={d} stroke={i % 11 === 10 ? "rgba(167,139,250,0.35)" : "rgba(129,140,248,0.16)"} />
            ))}
          </g>
        </svg>
      </div>
      <div className={`${s.grain} pointer-events-none absolute -inset-[20%] -z-10`} aria-hidden />
      <div className={`${s.scan} pointer-events-none absolute inset-0 -z-10`} aria-hidden />

      {/* Viewfinder chrome */}
      <div className="pointer-events-none absolute inset-3 sm:inset-5" aria-hidden>
        {(["left-0 top-0 border-l-2 border-t-2", "right-0 top-0 border-r-2 border-t-2", "bottom-0 left-0 border-b-2 border-l-2", "bottom-0 right-0 border-b-2 border-r-2"] as const).map((c) => (
          <span key={c} className={`absolute h-8 w-8 rounded-[3px] border-white/50 sm:h-12 sm:w-12 ${c}`} />
        ))}
        <span className="absolute inset-y-0 left-1/3 w-px bg-white/[0.06]" />
        <span className="absolute inset-y-0 left-2/3 w-px bg-white/[0.06]" />
        <span className="absolute inset-x-0 top-1/3 h-px bg-white/[0.06]" />
        <span className="absolute inset-x-0 top-2/3 h-px bg-white/[0.06]" />
      </div>

      {/* Top HUD */}
      <div className="pointer-events-none absolute inset-x-6 top-6 flex items-start justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-white/70 sm:inset-x-10 sm:top-9 sm:text-[11px]" aria-hidden>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-rose-400">
            <span className={`${s.rec} h-2 w-2 rounded-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.9)]`} /> Rec
          </span>
          <span ref={tcRef} className="tabular-nums text-white/80">
            00:04:04:00
          </span>
        </div>
        <div className="hidden items-center gap-2 sm:flex">
          <span className="flex items-end gap-[3px]">
            {[5, 8, 11, 14].map((h, i) => (
              <span key={h} className={`${s.bar} w-[3px] rounded-sm bg-white`} style={{ height: h, animationDelay: `${i * 160}ms` }} />
            ))}
          </span>
          <span className="text-amber-300">GPS signal lost</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden md:inline">ISO 404</span>
          <span className="hidden md:inline">f/4.0</span>
          <span className="hidden md:inline">1/404</span>
          <span className="flex items-center gap-1.5">
            <span className="relative inline-flex h-2.5 w-5 rounded-[2px] border border-white/60 p-[1px]">
              <span className="h-full w-[40%] rounded-[1px] bg-amber-300" />
              <span className="absolute -right-[3px] top-1/2 h-1 w-[2px] -translate-y-1/2 rounded-r bg-white/60" />
            </span>
            40%
          </span>
        </div>
      </div>

      {/* Autofocus box */}
      <div className={`${s.af} pointer-events-none fixed left-0 top-0 z-10 h-24 w-36 sm:h-28 sm:w-44`} aria-hidden>
        {(["left-0 top-0 border-l-2 border-t-2", "right-0 top-0 border-r-2 border-t-2", "bottom-0 left-0 border-b-2 border-l-2", "bottom-0 right-0 border-b-2 border-r-2"] as const).map((c) => (
          <span key={c} className={`${s.afCorner} absolute h-4 w-4 ${c}`} />
        ))}
        <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current opacity-80" />
        <span className="absolute -bottom-5 left-0 font-mono text-[10px] font-semibold uppercase tracking-[0.2em]">{locked ? "AF lock" : "AF ···"}</span>
      </div>

      {/* Content */}
      <main className={`relative z-20 mx-auto flex min-h-[100svh] max-w-3xl flex-col items-center justify-center px-5 pb-36 pt-24 text-center sm:pb-40 ${returning ? s.rth : ""}`}>
        <p className={`${s.rise} inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-200 backdrop-blur`}>
          <span className="h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.9)]" />
          Error 404 · Signal lost
        </p>

        <div ref={numRef} className="relative mt-4 select-none" aria-hidden>
          <span className={`${s.numerals} block text-[clamp(7rem,26vw,15.5rem)] font-black leading-[0.9] tracking-[-0.06em]`}>404</span>
        </div>

        <h1 className={`${s.rise} mt-3 text-balance text-3xl font-semibold tracking-tight text-white sm:text-[2.6rem] sm:leading-[1.1]`} style={{ animationDelay: "80ms" }}>
          This frame came back empty.
        </h1>
        <p className={`${s.rise} mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-slate-300 sm:text-lg`} style={{ animationDelay: "140ms" }}>
          We flew to{" "}
          {shownPath ? <code className="rounded-md border border-white/10 bg-white/[0.07] px-1.5 py-0.5 font-mono text-[0.85em] text-indigo-100">{shownPath}</code> : "this address"}{" "}
          and found nothing to shoot. The page may have moved, or the link has a typo.
        </p>

        {suggestions.length ? (
          <div className={`${s.rise} mt-6 w-full max-w-xl text-left`} style={{ animationDelay: "180ms" }}>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">Did you mean</p>
            <ul className="mt-2 space-y-2">
              {suggestions.map((x) => (
                <li key={x.p}>
                  <Link
                    href={x.p}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-indigo-300/20 bg-indigo-400/[0.08] px-4 py-3 text-[0.95rem] font-medium text-white transition hover:border-indigo-300/50 hover:bg-indigo-400/[0.16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
                  >
                    <span className="min-w-0 truncate">{x.t}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-indigo-300 transition group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {/* Search */}
        <div className={`${s.rise} relative z-40 mt-7 w-full max-w-xl`} style={{ animationDelay: "220ms" }} data-no-focus>
          <label htmlFor="nf-search" className="sr-only">
            Search ShootPortal
          </label>
          <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.07] px-4 shadow-[0_30px_80px_-40px_rgba(79,70,229,0.9)] backdrop-blur-xl transition focus-within:border-indigo-300/60 focus-within:bg-white/[0.1]">
            <Search className="h-5 w-5 shrink-0 text-slate-400" aria-hidden />
            <input
              ref={inputRef}
              id="nf-search"
              type="search"
              autoComplete="off"
              spellCheck={false}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onSearchKey}
              placeholder="Search guides, tools and features"
              role="combobox"
              aria-expanded={results.length > 0}
              aria-controls="nf-results"
              aria-activedescendant={results.length ? `nf-r-${active}` : undefined}
              className="h-14 min-w-0 flex-1 bg-transparent text-base text-white placeholder:text-slate-400 focus:outline-none"
            />
            <kbd className="hidden rounded-md border border-white/15 px-1.5 py-0.5 font-mono text-[11px] text-slate-400 sm:inline">/</kbd>
          </div>
          {query.trim() ? (
            <ul
              id="nf-results"
              role="listbox"
              className="absolute inset-x-0 top-[calc(100%+0.5rem)] z-30 max-h-[50vh] overflow-auto rounded-2xl border border-white/15 bg-[#0B1022]/95 p-1.5 text-left shadow-2xl backdrop-blur-xl"
            >
              {results.length ? (
                results.map((r, i) => (
                  <li key={r.p} id={`nf-r-${i}`} role="option" aria-selected={i === active}>
                    <Link
                      href={r.p}
                      onMouseEnter={() => setActive(i)}
                      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition ${i === active ? "bg-indigo-500/20 text-white" : "text-slate-200"}`}
                    >
                      <span className="w-[5.5rem] shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-indigo-300">{r.k}</span>
                      <span className="min-w-0 flex-1 truncate text-[0.95rem]">{r.t}</span>
                      {i === active ? <ArrowRight className="h-4 w-4 shrink-0 text-indigo-300" aria-hidden /> : null}
                    </Link>
                  </li>
                ))
              ) : (
                <li className="px-3 py-3 text-sm text-slate-400">Nothing matches &ldquo;{query}&rdquo;. Try a shorter word.</li>
              )}
            </ul>
          ) : null}
        </div>

        {/* Quick destinations */}
        <nav aria-label="Popular pages" className={`${s.rise} mt-6 flex flex-wrap justify-center gap-2`} style={{ animationDelay: "260ms" }}>
          {QUICK.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-4 text-sm font-medium text-slate-200 transition hover:border-white/30 hover:bg-white/[0.1] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
            >
              <Icon className="h-4 w-4 text-indigo-300" aria-hidden /> {label}
            </Link>
          ))}
        </nav>

        <div className={`${s.rise} mt-8 flex flex-wrap items-center justify-center gap-3`} style={{ animationDelay: "300ms" }}>
          <button
            type="button"
            onClick={returnHome}
            className="group inline-flex min-h-12 items-center gap-2.5 rounded-xl bg-white px-6 text-[0.95rem] font-semibold text-[#0F172A] shadow-[0_20px_50px_-20px_rgba(129,140,248,0.9)] transition hover:bg-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060914]"
          >
            <span className="rounded-md bg-[#0F172A] px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.14em] text-white">RTH</span>
            Return to home
          </button>
          <Link
            href="/signup"
            data-sp-cta="404:trial"
            className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/20 px-6 text-[0.95rem] font-semibold text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
          >
            <Sparkles className="h-4 w-4 text-indigo-300" aria-hidden /> Start a free trial
          </Link>
        </div>
      </main>

      {/* Bottom HUD: altitude, shutter, heading, filmstrip */}
      <div className="absolute inset-x-6 bottom-6 z-20 flex items-end justify-between gap-3 sm:inset-x-10 sm:bottom-9">
        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/70 sm:text-[11px]" aria-hidden>
          <p className="flex items-baseline gap-2">
            ALT <span ref={altRef} className="text-lg font-semibold tabular-nums tracking-normal text-white sm:text-xl">404</span> ft
          </p>
          <p className="mt-1 hidden text-amber-300/90 sm:block">4 ft over the Part 107 ceiling</p>
          <p className="mt-1 flex items-center gap-2">
            HDG <span ref={hdgRef} className="tabular-nums text-white/90">044</span>°
          </p>
        </div>

        <div className="flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={shoot}
            aria-label="Take a photo"
            title="Take a photo (Space)"
            className="group relative grid h-16 w-16 place-items-center rounded-full border-2 border-white/80 bg-white/[0.04] backdrop-blur transition hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060914] active:scale-95"
          >
            <span className="h-12 w-12 rounded-full bg-white transition group-hover:scale-95 group-active:scale-90" />
            <Camera className="absolute h-5 w-5 text-[#0F172A]" aria-hidden />
          </button>
          <p className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-white/50 sm:block" aria-hidden>
            {touch ? "Tap to focus · tap to shoot" : "Move to focus · Space to shoot · / search · H home"}
          </p>
        </div>

        <div className="flex min-w-[5rem] flex-col items-end gap-2">
          {shots.length ? (
            <>
              <ul className="flex -space-x-5" aria-hidden>
                {shots.map((x, i) => (
                  <li
                    key={x.id}
                    className={`${s.shotIn} relative grid h-12 w-[4.5rem] place-items-center overflow-hidden rounded-[6px] border-[3px] border-white bg-[#0B1022] shadow-xl sm:h-14 sm:w-20`}
                    style={{ rotate: `${(i % 2 ? 1 : -1) * (3 + (x.id % 3))}deg` }}
                  >
                    <span
                      className="bg-gradient-to-b from-white to-indigo-300 bg-clip-text text-xl font-black tracking-[-0.06em] text-transparent sm:text-2xl"
                      style={{ filter: `blur(${Math.min(3, x.blur / 3).toFixed(1)}px)` }}
                    >
                      404
                    </span>
                    <span className={`absolute bottom-0.5 right-1 font-mono text-[7px] font-bold uppercase ${x.sharp ? "text-emerald-300" : "text-amber-300"}`}>{x.sharp ? "keep" : "soft"}</span>
                  </li>
                ))}
              </ul>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/60" aria-hidden>
                {tally.keepers}/{tally.shots} keepers
              </p>
            </>
          ) : (
            <p className="hidden max-w-[11rem] text-right font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-white/40 sm:block" aria-hidden>
              Lock focus on the 404, then take the shot
            </p>
          )}
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {announce}
      </p>

      {/* Shutter effects */}
      {shutterKey ? (
        <div key={shutterKey} className="pointer-events-none fixed inset-0 z-40" aria-hidden>
          <div className={`${s.iris} absolute inset-0`} />
          <div className={`${s.flash} absolute inset-0 bg-white`} />
        </div>
      ) : null}
    </div>
  );
}

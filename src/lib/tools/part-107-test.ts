/**
 * Logic for the Part 107 practice test: exam draws, scoring, practice queues and local history.
 * No React and no browser APIs, so it can run in tests. Randomness is injectable.
 */

import { PART_107_QUESTIONS, type Part107Area, type Part107Question } from "@/lib/tools/part-107-questions";

export const EXAM_QUESTION_COUNT = 60;
export const EXAM_TIME_LIMIT_MS = 2 * 60 * 60 * 1000;
export const PASS_PCT = 70;

export const AREA_ORDER: readonly Part107Area[] = ["regulations", "airspace", "weather", "loading", "operations"];

/**
 * Knowledge areas with the ACS share of the test (FAA-S-ACS-10B, Appendix 1) and how many of
 * our 60 exam questions come from each. 12/12/8/5/23 keeps every area inside its ACS range.
 */
export const AREAS: Record<Part107Area, { label: string; short: string; acsRange: string; examCount: number }> = {
  regulations: { label: "Regulations", short: "Regulations", acsRange: "15 to 25%", examCount: 12 },
  airspace: { label: "Airspace and requirements", short: "Airspace", acsRange: "15 to 25%", examCount: 12 },
  weather: { label: "Weather", short: "Weather", acsRange: "11 to 16%", examCount: 8 },
  loading: { label: "Loading and performance", short: "Loading", acsRange: "7 to 11%", examCount: 5 },
  operations: { label: "Operations", short: "Operations", acsRange: "35 to 45%", examCount: 23 },
};

export type Rng = () => number;

const BY_ID = new Map(PART_107_QUESTIONS.map((q) => [q.id, q]));

export function getQuestion(id: string): Part107Question | undefined {
  return BY_ID.get(id);
}

export function questionsInArea(area: Part107Area, bank: readonly Part107Question[] = PART_107_QUESTIONS): Part107Question[] {
  return bank.filter((q) => q.area === area);
}

export function shuffle<T>(items: readonly T[], rng: Rng = Math.random): T[] {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** One question as shown: `order[k]` is the original option index displayed in position k. */
export type DrawnItem = { id: string; order: [number, number, number] };

function drawItem(q: Part107Question, rng: Rng): DrawnItem {
  return { id: q.id, order: shuffle([0, 1, 2], rng) as [number, number, number] };
}

/** A 60-question exam weighted by ACS area, with options shuffled. Questions from all areas are mixed. */
export function drawExam(rng: Rng = Math.random, bank: readonly Part107Question[] = PART_107_QUESTIONS): DrawnItem[] {
  const picked: Part107Question[] = [];
  for (const area of AREA_ORDER) {
    const pool = shuffle(questionsInArea(area, bank), rng);
    picked.push(...pool.slice(0, AREAS[area].examCount));
  }
  return shuffle(picked, rng).map((q) => drawItem(q, rng));
}

/** Practice queue for one area (or all), shuffled. */
export function drawPractice(area: Part107Area | "all", rng: Rng = Math.random, bank: readonly Part107Question[] = PART_107_QUESTIONS): DrawnItem[] {
  const pool = area === "all" ? bank.slice() : questionsInArea(area, bank);
  return shuffle(pool, rng).map((q) => drawItem(q, rng));
}

export type AreaTally = { correct: number; total: number };
export type AreaTallies = Record<Part107Area, AreaTally>;

export function emptyTallies(): AreaTallies {
  return { regulations: { correct: 0, total: 0 }, airspace: { correct: 0, total: 0 }, weather: { correct: 0, total: 0 }, loading: { correct: 0, total: 0 }, operations: { correct: 0, total: 0 } };
}

export type ExamResult = {
  correct: number;
  total: number;
  pct: number;
  passed: boolean;
  byArea: AreaTallies;
  /** Missed or unanswered, in exam order. */
  missed: { item: DrawnItem; chosen: number | null }[];
};

/** `answers[i]` is the original option index chosen for items[i], or null if unanswered. */
export function scoreExam(items: readonly DrawnItem[], answers: readonly (number | null)[]): ExamResult {
  const byArea = emptyTallies();
  const missed: ExamResult["missed"] = [];
  let correct = 0;
  items.forEach((item, i) => {
    const q = BY_ID.get(item.id);
    if (!q) return;
    const chosen = answers[i] ?? null;
    byArea[q.area].total += 1;
    if (chosen === q.answer) {
      correct += 1;
      byArea[q.area].correct += 1;
    } else {
      missed.push({ item, chosen });
    }
  });
  const total = items.length;
  const pct = total ? Math.round((correct / total) * 1000) / 10 : 0;
  return { correct, total, pct, passed: pct >= PASS_PCT, byArea, missed };
}

export function formatClock(ms: number): string {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

/* ------------------------------------------------------------------------------------------ */
/* History (stored by the client in localStorage only)                                         */
/* ------------------------------------------------------------------------------------------ */

export type ExamAttempt = { at: number; correct: number; total: number; pct: number; durationMs: number; byArea: AreaTallies };
export type Part107History = { v: 1; exams: ExamAttempt[]; practice: AreaTallies };

export const MAX_SAVED_EXAMS = 50;

export function emptyHistory(): Part107History {
  return { v: 1, exams: [], practice: emptyTallies() };
}

const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : 0);

function sanitizeTallies(v: unknown): AreaTallies {
  const out = emptyTallies();
  if (!v || typeof v !== "object") return out;
  for (const area of AREA_ORDER) {
    const t = (v as Record<string, unknown>)[area] as Record<string, unknown> | undefined;
    if (t && typeof t === "object") {
      const total = num(t.total);
      out[area] = { total, correct: Math.min(num(t.correct), total) };
    }
  }
  return out;
}

/** Accepts anything read from storage and returns a valid history. */
export function sanitizeHistory(v: unknown): Part107History {
  if (!v || typeof v !== "object" || (v as { v?: unknown }).v !== 1) return emptyHistory();
  const raw = v as { exams?: unknown; practice?: unknown };
  const exams = Array.isArray(raw.exams)
    ? raw.exams
        .filter((e): e is Record<string, unknown> => !!e && typeof e === "object")
        .map((e) => ({ at: num(e.at), correct: num(e.correct), total: num(e.total), pct: num(e.pct), durationMs: num(e.durationMs), byArea: sanitizeTallies(e.byArea) }))
        .filter((e) => e.total > 0)
        .slice(-MAX_SAVED_EXAMS)
    : [];
  return { v: 1, exams, practice: sanitizeTallies(raw.practice) };
}

export function addExam(h: Part107History, attempt: ExamAttempt): Part107History {
  return { ...h, exams: [...h.exams, attempt].slice(-MAX_SAVED_EXAMS) };
}

export function addPracticeAnswer(h: Part107History, area: Part107Area, correct: boolean): Part107History {
  const t = h.practice[area];
  return { ...h, practice: { ...h.practice, [area]: { total: t.total + 1, correct: t.correct + (correct ? 1 : 0) } } };
}

/** Combined accuracy per area across saved exams and practice answers. */
export function areaAccuracy(h: Part107History): Record<Part107Area, AreaTally & { pct: number | null }> {
  const sum = emptyTallies();
  for (const e of h.exams) for (const a of AREA_ORDER) {
    sum[a].correct += e.byArea[a].correct;
    sum[a].total += e.byArea[a].total;
  }
  for (const a of AREA_ORDER) {
    sum[a].correct += h.practice[a].correct;
    sum[a].total += h.practice[a].total;
  }
  const out = {} as Record<Part107Area, AreaTally & { pct: number | null }>;
  for (const a of AREA_ORDER) out[a] = { ...sum[a], pct: sum[a].total ? Math.round((sum[a].correct / sum[a].total) * 100) : null };
  return out;
}

/** Areas below the pass line with at least `minAnswered` answers, weakest first. */
export function weakAreas(h: Part107History, minAnswered = 5): Part107Area[] {
  const acc = areaAccuracy(h);
  return AREA_ORDER.filter((a) => acc[a].total >= minAnswered && (acc[a].pct ?? 100) < PASS_PCT).sort((x, y) => (acc[x].pct ?? 0) - (acc[y].pct ?? 0));
}

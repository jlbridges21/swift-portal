"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock, ExternalLink, Flag, History, RotateCcw, Timer, Trash2, XCircle } from "lucide-react";
import { trackEngagement } from "@/lib/analytics/engagement";
import { PART_107_QUESTIONS, type Part107Area, type Part107Question } from "@/lib/tools/part-107-questions";
import {
  AREA_ORDER,
  AREAS,
  EXAM_QUESTION_COUNT,
  EXAM_TIME_LIMIT_MS,
  PASS_PCT,
  addExam,
  addPracticeAnswer,
  areaAccuracy,
  drawExam,
  drawPractice,
  emptyHistory,
  formatClock,
  getQuestion,
  sanitizeHistory,
  scoreExam,
  weakAreas,
  type DrawnItem,
  type ExamResult,
  type Part107History,
} from "@/lib/tools/part-107-test";
import { cn } from "@/lib/utils";

/**
 * Part 107 practice test. Everything stays in this browser: the exam in progress and the score
 * history live in localStorage, and nothing is sent to a server.
 */

const HISTORY_KEY = "sp:tool:part107:history:v1";
const EXAM_KEY = "sp:tool:part107:exam:v1";
const LETTERS = ["A", "B", "C"] as const;

type Tab = "exam" | "practice" | "history";
type ExamSession = { items: DrawnItem[]; answers: (number | null)[]; flags: boolean[]; startedAt: number; current: number };
type Finished = { items: DrawnItem[]; answers: (number | null)[]; durationMs: number; result: ExamResult; timedOut: boolean };

const BTN_PRIMARY =
  "inline-flex min-h-11 touch-manipulation items-center justify-center gap-2 rounded-xl bg-[#4F46E5] px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#4338CA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2 disabled:opacity-50";
const BTN_SECONDARY =
  "inline-flex min-h-11 touch-manipulation items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 text-sm font-semibold text-[#334155] transition-colors hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] disabled:opacity-50";
const CARD = "rounded-3xl border border-[#E2E8F0] bg-white p-5 sm:p-7";

function readJson(key: string): unknown {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
function writeJson(key: string, value: unknown) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage blocked or full: the test still works for this visit */
  }
}

function sanitizeSession(v: unknown): ExamSession | null {
  if (!v || typeof v !== "object") return null;
  const s = v as Partial<ExamSession>;
  if (!Array.isArray(s.items) || s.items.length !== EXAM_QUESTION_COUNT || typeof s.startedAt !== "number") return null;
  if (!s.items.every((it) => it && typeof it.id === "string" && getQuestion(it.id) && Array.isArray(it.order) && [...it.order].sort().join() === "0,1,2")) return null;
  const answers = Array.from({ length: EXAM_QUESTION_COUNT }, (_, i) => {
    const a = Array.isArray(s.answers) ? s.answers[i] : null;
    return a === 0 || a === 1 || a === 2 ? a : null;
  });
  const flags = Array.from({ length: EXAM_QUESTION_COUNT }, (_, i) => (Array.isArray(s.flags) ? s.flags[i] === true : false));
  const current = typeof s.current === "number" && s.current >= 0 && s.current < EXAM_QUESTION_COUNT ? Math.floor(s.current) : 0;
  return { items: s.items as DrawnItem[], answers, flags, startedAt: s.startedAt, current };
}

export function Part107Test() {
  const [tab, setTab] = useState<Tab>("exam");
  const [history, setHistoryState] = useState<Part107History>(emptyHistory);
  const [session, setSessionState] = useState<ExamSession | null>(null);
  const [finished, setFinished] = useState<Finished | null>(null);
  const [practiceArea, setPracticeArea] = useState<Part107Area | "all" | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  // Saved state is applied after mount so the server render and first client render match.
  useEffect(() => {
    const h = sanitizeHistory(readJson(HISTORY_KEY));
    const s = sanitizeSession(readJson(EXAM_KEY));
    setHistoryState(h);
    if (s) setSessionState(s);
  }, []);

  const setHistory = useCallback((fn: (h: Part107History) => Part107History) => {
    setHistoryState((prev) => {
      const next = fn(prev);
      writeJson(HISTORY_KEY, next);
      return next;
    });
  }, []);

  const setSession = useCallback((next: ExamSession | null) => {
    setSessionState(next);
    writeJson(EXAM_KEY, next);
  }, []);

  const scrollTop = () => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  function startExam() {
    setFinished(null);
    setSession({ items: drawExam(), answers: Array(EXAM_QUESTION_COUNT).fill(null), flags: Array(EXAM_QUESTION_COUNT).fill(false), startedAt: Date.now(), current: 0 });
    trackEngagement("tool:part-107-test:exam-started");
    scrollTop();
  }

  const submitExam = useCallback(
    (s: ExamSession, timedOut: boolean) => {
      const result = scoreExam(s.items, s.answers);
      const durationMs = Math.min(Date.now() - s.startedAt, EXAM_TIME_LIMIT_MS);
      setFinished({ items: s.items, answers: s.answers, durationMs, result, timedOut });
      setHistory((h) => addExam(h, { at: Date.now(), correct: result.correct, total: result.total, pct: result.pct, durationMs, byArea: result.byArea }));
      setSession(null);
      trackEngagement("tool:part-107-test:exam-submitted");
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [setHistory, setSession]
  );

  function startPractice(area: Part107Area | "all") {
    setPracticeArea(area);
    setTab("practice");
    trackEngagement("tool:part-107-test:practice-started");
    scrollTop();
  }

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "exam", label: "Timed exam", icon: <Timer className="h-4 w-4" aria-hidden /> },
    { id: "practice", label: "Practice by area", icon: <BookOpen className="h-4 w-4" aria-hidden /> },
    { id: "history", label: "Your scores", icon: <History className="h-4 w-4" aria-hidden /> },
  ];

  return (
    <div ref={topRef} className="mx-auto max-w-3xl scroll-mt-24">
      <div role="tablist" aria-label="Test mode" className="flex gap-1 overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white p-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`p107-tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls={`p107-panel-${t.id}`}
            onClick={() => setTab(t.id)}
            className={cn(
              "inline-flex min-h-11 flex-1 touch-manipulation items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]",
              tab === t.id ? "bg-[#EEF2FF] text-[#3730A3]" : "text-[#64748B] hover:text-[#0F172A]"
            )}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`p107-panel-${tab}`} aria-labelledby={`p107-tab-${tab}`} className="mt-5">
        {tab === "exam" ? (
          session ? (
            <ExamRunner session={session} onChange={setSession} onSubmit={submitExam} />
          ) : finished ? (
            <ExamResults finished={finished} onRetake={startExam} onPractice={startPractice} />
          ) : (
            <ExamIntro onStart={startExam} />
          )
        ) : null}
        {tab === "practice" ? (
          practiceArea ? (
            <PracticeRunner
              key={practiceArea}
              area={practiceArea}
              onAnswer={(area, ok) => setHistory((h) => addPracticeAnswer(h, area, ok))}
              onExit={() => setPracticeArea(null)}
            />
          ) : (
            <PracticePicker history={history} onPick={startPractice} />
          )
        ) : null}
        {tab === "history" ? <HistoryPanel history={history} onClear={() => setHistory(() => emptyHistory())} onPractice={startPractice} /> : null}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------------------------ */

function ExamIntro({ onStart }: { onStart: () => void }) {
  return (
    <section className={CARD} aria-labelledby="p107-intro">
      <h2 id="p107-intro" className="text-xl font-semibold tracking-tight text-[#0F172A]">
        60 questions, 2 hours, 70% to pass
      </h2>
      <p className="mt-2 leading-relaxed text-[#475569]">
        Like the FAA test, questions are drawn from all five knowledge areas in about the same proportions, each with three answer choices. You can move between
        questions, flag ones to revisit, and submit early. The clock keeps running if you reload the page.
      </p>
      <ul className="mt-4 grid gap-2 text-sm text-[#334155] sm:grid-cols-2">
        {AREA_ORDER.map((a) => (
          <li key={a} className="flex items-center justify-between gap-3 rounded-xl bg-[#F8FAFC] px-3 py-2">
            <span>{AREAS[a].label}</span>
            <span className="tabular-nums text-[#64748B]">{AREAS[a].examCount} questions</span>
          </li>
        ))}
      </ul>
      <button type="button" onClick={onStart} className={cn(BTN_PRIMARY, "mt-6 w-full sm:w-auto")}>
        <Clock className="h-4 w-4" aria-hidden /> Start the timed exam
      </button>
    </section>
  );
}

/** Three answer choices as a native radio group: arrow keys, labels and focus all work by default. */
function Choices({
  name,
  q,
  order,
  value,
  onChange,
  reveal,
  disabled,
}: {
  name: string;
  q: Part107Question;
  order: readonly number[];
  value: number | null;
  onChange: (original: number) => void;
  reveal?: boolean;
  disabled?: boolean;
}) {
  return (
    <div className="mt-4 space-y-2">
      {order.map((orig, pos) => {
        const checked = value === orig;
        const isRight = reveal && orig === q.answer;
        const isWrong = reveal && checked && orig !== q.answer;
        return (
          <label
            key={orig}
            className={cn(
              "flex min-h-12 cursor-pointer items-start gap-3 rounded-2xl border px-4 py-3 text-[0.98rem] leading-snug transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#4F46E5]",
              isRight ? "border-emerald-300 bg-emerald-50" : isWrong ? "border-rose-300 bg-rose-50" : checked ? "border-[#818CF8] bg-[#EEF2FF]" : "border-[#E2E8F0] bg-white hover:border-[#C7D2FE]",
              disabled && !checked && !isRight && "cursor-default opacity-80"
            )}
          >
            <input type="radio" name={name} value={orig} checked={checked} disabled={disabled} onChange={() => onChange(orig)} className="sr-only" />
            <span
              aria-hidden
              className={cn(
                "mt-px flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold",
                checked ? "border-[#4F46E5] bg-[#4F46E5] text-white" : "border-[#CBD5E1] text-[#475569]"
              )}
            >
              {LETTERS[pos]}
            </span>
            <span className="min-w-0 flex-1 text-[#0F172A]">
              <span className="sr-only">{LETTERS[pos]}. </span>
              {q.options[orig]}
              {isRight ? <span className="sr-only"> (correct answer)</span> : null}
              {isWrong ? <span className="sr-only"> (your answer, incorrect)</span> : null}
            </span>
            {isRight ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden /> : null}
            {isWrong ? <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" aria-hidden /> : null}
          </label>
        );
      })}
    </div>
  );
}

function Explanation({ q, chosen, order }: { q: Part107Question; chosen: number | null; order?: readonly number[] }) {
  const letter = (orig: number) => (order ? LETTERS[order.indexOf(orig)] : null);
  return (
    <div className="mt-4 rounded-2xl bg-[#F8FAFC] p-4 text-sm leading-relaxed text-[#334155]">
      {chosen !== null && chosen !== q.answer ? (
        <p>
          <span className="font-semibold text-rose-700">Your answer:</span> {letter(chosen) ? `${letter(chosen)}. ` : ""}
          {q.options[chosen]}
        </p>
      ) : null}
      {chosen === null ? <p className="font-semibold text-rose-700">Not answered.</p> : null}
      <p className={chosen !== q.answer ? "mt-1" : undefined}>
        <span className="font-semibold text-emerald-700">Correct answer:</span> {letter(q.answer) ? `${letter(q.answer)}. ` : ""}
        {q.options[q.answer]}
      </p>
      <p className="mt-2">{q.explanation}</p>
      <p className="mt-2 text-xs text-[#64748B]">
        Source:{" "}
        <a href={q.source.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-[#4F46E5] underline underline-offset-2">
          {q.source.label}
          <ExternalLink className="h-3 w-3" aria-hidden />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------------------------------ */

function ExamRunner({ session, onChange, onSubmit }: { session: ExamSession; onChange: (s: ExamSession) => void; onSubmit: (s: ExamSession, timedOut: boolean) => void }) {
  const [now, setNow] = useState(() => Date.now());
  const [confirming, setConfirming] = useState(false);
  const [announce, setAnnounce] = useState("");
  const announced = useRef(new Set<number>());
  const submitted = useRef(false);
  const stemRef = useRef<HTMLHeadingElement>(null);

  const remaining = session.startedAt + EXAM_TIME_LIMIT_MS - now;
  const i = session.current;
  const item = session.items[i];
  const q = getQuestion(item.id)!;
  const answeredCount = session.answers.filter((a) => a !== null).length;
  const unanswered = EXAM_QUESTION_COUNT - answeredCount;

  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    if (remaining <= 0 && !submitted.current) {
      submitted.current = true;
      onSubmit(session, true);
      return;
    }
    for (const mins of [30, 10, 5, 1]) {
      if (remaining <= mins * 60_000 && remaining > (mins - 1) * 60_000 && !announced.current.has(mins)) {
        announced.current.add(mins);
        setAnnounce(`${mins} minute${mins === 1 ? "" : "s"} left.`);
      }
    }
  }, [remaining, onSubmit, session]);

  function go(n: number) {
    onChange({ ...session, current: Math.max(0, Math.min(EXAM_QUESTION_COUNT - 1, n)) });
    setConfirming(false);
    requestAnimationFrame(() => stemRef.current?.focus());
  }
  function answer(orig: number) {
    const answers = session.answers.slice();
    answers[i] = orig;
    onChange({ ...session, answers });
  }
  function toggleFlag() {
    const flags = session.flags.slice();
    flags[i] = !flags[i];
    onChange({ ...session, flags });
  }
  function submit() {
    if (submitted.current) return;
    submitted.current = true;
    onSubmit(session, false);
  }

  const low = remaining < 10 * 60_000;
  return (
    <div className="space-y-4">
      <div className="sticky top-16 z-10 flex items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white/95 px-4 py-2.5 shadow-sm backdrop-blur">
        <p className="text-sm font-medium text-[#475569]">
          Question <span className="tabular-nums text-[#0F172A]">{i + 1}</span> of {EXAM_QUESTION_COUNT}
          <span className="hidden sm:inline"> · {answeredCount} answered</span>
        </p>
        <p className={cn("inline-flex items-center gap-1.5 text-sm font-semibold tabular-nums", low ? "text-rose-700" : "text-[#0F172A]")} aria-label={`Time left ${formatClock(remaining)}`}>
          <Clock className="h-4 w-4" aria-hidden />
          {formatClock(remaining)}
        </p>
      </div>
      <p className="sr-only" aria-live="polite">
        {announce}
      </p>

      <section className={CARD} aria-labelledby="p107-stem">
        <div className="flex items-start justify-between gap-3">
          <p className="text-xs font-medium uppercase tracking-wide text-[#64748B]">Question {i + 1}</p>
          <button
            type="button"
            onClick={toggleFlag}
            aria-pressed={session.flags[i]}
            className={cn(
              "inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]",
              session.flags[i] ? "bg-amber-100 text-amber-800" : "text-[#64748B] hover:bg-[#F8FAFC]"
            )}
          >
            <Flag className="h-3.5 w-3.5" aria-hidden /> {session.flags[i] ? "Flagged" : "Flag for review"}
          </button>
        </div>
        <h2 id="p107-stem" ref={stemRef} tabIndex={-1} className="mt-2 text-lg font-semibold leading-snug text-[#0F172A] focus:outline-none">
          {q.stem}
        </h2>
        <div role="radiogroup" aria-labelledby="p107-stem">
          <Choices name={`exam-${i}`} q={q} order={item.order} value={session.answers[i]} onChange={answer} />
        </div>
        <div className="mt-5 flex items-center justify-between gap-2">
          <button type="button" onClick={() => go(i - 1)} disabled={i === 0} className={BTN_SECONDARY}>
            <ArrowLeft className="h-4 w-4" aria-hidden /> Previous
          </button>
          {i < EXAM_QUESTION_COUNT - 1 ? (
            <button type="button" onClick={() => go(i + 1)} className={BTN_PRIMARY}>
              Next <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          ) : (
            <button type="button" onClick={() => setConfirming(true)} className={BTN_PRIMARY}>
              Review and submit
            </button>
          )}
        </div>
      </section>

      <section className={CARD} aria-labelledby="p107-nav">
        <h2 id="p107-nav" className="text-sm font-semibold text-[#0F172A]">
          All questions
        </h2>
        <p className="mt-1 text-xs text-[#64748B]">Filled squares are answered; amber ones are flagged.</p>
        <ol className="mt-3 grid grid-cols-6 gap-1.5 sm:grid-cols-10">
          {session.items.map((it, n) => {
            const done = session.answers[n] !== null;
            const flagged = session.flags[n];
            return (
              <li key={it.id}>
                <button
                  type="button"
                  onClick={() => go(n)}
                  aria-current={n === i ? "step" : undefined}
                  aria-label={`Question ${n + 1}${done ? ", answered" : ", not answered"}${flagged ? ", flagged" : ""}`}
                  className={cn(
                    "flex h-10 w-full items-center justify-center rounded-lg border text-xs font-semibold tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]",
                    flagged ? "border-amber-300 bg-amber-100 text-amber-900" : done ? "border-[#C7D2FE] bg-[#EEF2FF] text-[#3730A3]" : "border-[#E2E8F0] bg-white text-[#64748B]",
                    n === i && "ring-2 ring-[#4F46E5]"
                  )}
                >
                  {n + 1}
                </button>
              </li>
            );
          })}
        </ol>
        <div className="mt-5 border-t border-[#E2E8F0] pt-4">
          {confirming ? (
            <div role="alert" className="rounded-2xl bg-amber-50 p-4 text-sm text-amber-900">
              <p className="font-semibold">{unanswered > 0 ? `${unanswered} question${unanswered === 1 ? " is" : "s are"} unanswered and will be marked wrong.` : "All questions answered."} Submit now?</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" onClick={submit} className={BTN_PRIMARY}>
                  Submit exam
                </button>
                <button type="button" onClick={() => setConfirming(false)} className={BTN_SECONDARY}>
                  Keep working
                </button>
              </div>
            </div>
          ) : (
            <button type="button" onClick={() => setConfirming(true)} className={BTN_SECONDARY}>
              Submit exam
            </button>
          )}
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------------------------------ */

function AreaBars({ tallies }: { tallies: Record<Part107Area, { correct: number; total: number }> }) {
  return (
    <ul className="space-y-3">
      {AREA_ORDER.map((a) => {
        const t = tallies[a];
        const pct = t.total ? Math.round((t.correct / t.total) * 100) : null;
        return (
          <li key={a}>
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="font-medium text-[#0F172A]">{AREAS[a].label}</span>
              <span className="tabular-nums text-[#475569]">{pct === null ? "No answers yet" : `${t.correct} of ${t.total} (${pct}%)`}</span>
            </div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-[#F1F5F9]" aria-hidden>
              <div className={cn("h-full rounded-full", pct === null ? "" : pct >= PASS_PCT ? "bg-emerald-500" : "bg-rose-500")} style={{ width: `${pct ?? 0}%` }} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function ExamResults({ finished, onRetake, onPractice }: { finished: Finished; onRetake: () => void; onPractice: (a: Part107Area) => void }) {
  const { result } = finished;
  const weakest = AREA_ORDER.filter((a) => result.byArea[a].total > 0).sort((x, y) => result.byArea[x].correct / result.byArea[x].total - result.byArea[y].correct / result.byArea[y].total)[0];
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => headingRef.current?.focus(), []);
  return (
    <div className="space-y-4">
      <section className={CARD} aria-labelledby="p107-result" aria-live="polite">
        <h2 id="p107-result" ref={headingRef} tabIndex={-1} className="text-xl font-semibold tracking-tight text-[#0F172A] focus:outline-none">
          {result.passed ? "Passing score" : "Below the passing score"}
        </h2>
        <p className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className={cn("text-5xl font-bold tabular-nums", result.passed ? "text-emerald-600" : "text-rose-600")}>{result.pct}%</span>
          <span className="text-[#475569]">
            {result.correct} of {result.total} correct · {PASS_PCT}% needed · time used {formatClock(finished.durationMs)}
          </span>
        </p>
        {finished.timedOut ? <p className="mt-2 text-sm text-amber-800">Time ran out, so the exam was submitted automatically.</p> : null}
        <div className="mt-6">
          <h3 className="text-sm font-semibold text-[#0F172A]">Score by knowledge area</h3>
          <div className="mt-3">
            <AreaBars tallies={result.byArea} />
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <button type="button" onClick={onRetake} className={BTN_PRIMARY}>
            <RotateCcw className="h-4 w-4" aria-hidden /> Take a new exam
          </button>
          {weakest && result.missed.length ? (
            <button type="button" onClick={() => onPractice(weakest)} className={BTN_SECONDARY}>
              Practice {AREAS[weakest].short.toLowerCase()}
            </button>
          ) : null}
        </div>
      </section>

      {result.missed.length ? (
        <section className={CARD} aria-labelledby="p107-missed">
          <h2 id="p107-missed" className="text-lg font-semibold text-[#0F172A]">
            Review the {result.missed.length} question{result.missed.length === 1 ? "" : "s"} you missed
          </h2>
          <ol className="mt-4 space-y-6">
            {result.missed.map(({ item, chosen }) => {
              const q = getQuestion(item.id)!;
              const n = finished.items.indexOf(item) + 1;
              return (
                <li key={item.id} className="border-t border-[#F1F5F9] pt-5 first:border-t-0 first:pt-0">
                  <p className="text-xs font-medium uppercase tracking-wide text-[#64748B]">
                    Question {n} · {AREAS[q.area].label}
                  </p>
                  <p className="mt-1 font-semibold leading-snug text-[#0F172A]">{q.stem}</p>
                  <Explanation q={q} chosen={chosen} order={item.order} />
                </li>
              );
            })}
          </ol>
        </section>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------------------------------ */

function PracticePicker({ history, onPick }: { history: Part107History; onPick: (a: Part107Area | "all") => void }) {
  const acc = areaAccuracy(history);
  const counts = useMemo(() => Object.fromEntries(AREA_ORDER.map((a) => [a, PART_107_QUESTIONS.filter((q) => q.area === a).length])) as Record<Part107Area, number>, []);
  return (
    <section className={CARD} aria-labelledby="p107-practice">
      <h2 id="p107-practice" className="text-xl font-semibold tracking-tight text-[#0F172A]">
        Practice one area at a time
      </h2>
      <p className="mt-2 leading-relaxed text-[#475569]">One question at a time, no clock. You see the answer, an explanation and the FAA source as soon as you choose.</p>
      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
        {AREA_ORDER.map((a) => (
          <li key={a}>
            <button
              type="button"
              onClick={() => onPick(a)}
              className="flex min-h-16 w-full flex-col items-start rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3 text-left transition-colors hover:border-[#C7D2FE] hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
            >
              <span className="font-semibold text-[#0F172A]">{AREAS[a].label}</span>
              <span className="mt-0.5 text-xs text-[#64748B]">
                {counts[a]} questions · {AREAS[a].acsRange} of the real test
                {acc[a].pct !== null ? ` · you: ${acc[a].pct}%` : ""}
              </span>
            </button>
          </li>
        ))}
        <li>
          <button
            type="button"
            onClick={() => onPick("all")}
            className="flex min-h-16 w-full flex-col items-start rounded-2xl border border-[#C7D2FE] bg-[#EEF2FF] px-4 py-3 text-left transition-colors hover:bg-[#E0E7FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
          >
            <span className="font-semibold text-[#0F172A]">All areas, mixed</span>
            <span className="mt-0.5 text-xs text-[#475569]">{PART_107_QUESTIONS.length} questions</span>
          </button>
        </li>
      </ul>
    </section>
  );
}

function PracticeRunner({ area, onAnswer, onExit }: { area: Part107Area | "all"; onAnswer: (a: Part107Area, ok: boolean) => void; onExit: () => void }) {
  const [queue, setQueue] = useState<DrawnItem[]>([]);
  const [pos, setPos] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [score, setScore] = useState({ correct: 0, answered: 0 });
  const stemRef = useRef<HTMLHeadingElement>(null);

  // Shuffle on the client only, so the server render does not depend on randomness.
  useEffect(() => {
    setQueue(drawPractice(area));
  }, [area]);

  if (!queue.length) return <section className={CARD} aria-busy="true" />;
  const item = queue[pos];
  const q = getQuestion(item.id)!;
  const answered = chosen !== null;

  function choose(orig: number) {
    if (answered) return;
    setChosen(orig);
    const ok = orig === q.answer;
    setScore((s) => ({ correct: s.correct + (ok ? 1 : 0), answered: s.answered + 1 }));
    onAnswer(q.area, ok);
  }
  function next() {
    if (pos + 1 >= queue.length) {
      setQueue(drawPractice(area));
      setPos(0);
    } else setPos(pos + 1);
    setChosen(null);
    requestAnimationFrame(() => stemRef.current?.focus());
  }

  return (
    <section className={CARD} aria-labelledby="p107-pstem">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button type="button" onClick={onExit} className="inline-flex min-h-9 items-center gap-1 rounded-lg px-1 text-sm font-medium text-[#4F46E5] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]">
          <ArrowLeft className="h-4 w-4" aria-hidden /> All areas
        </button>
        <p className="text-sm text-[#475569]">
          {area === "all" ? "All areas" : AREAS[area].label} · <span className="tabular-nums">{score.correct} of {score.answered}</span> correct
        </p>
      </div>
      <p className="mt-4 text-xs font-medium uppercase tracking-wide text-[#64748B]">
        Question {pos + 1} of {queue.length}
        {area === "all" ? ` · ${AREAS[q.area].label}` : ""}
      </p>
      <h2 id="p107-pstem" ref={stemRef} tabIndex={-1} className="mt-1 text-lg font-semibold leading-snug text-[#0F172A] focus:outline-none">
        {q.stem}
      </h2>
      <div role="radiogroup" aria-labelledby="p107-pstem">
        <Choices name={`practice-${item.id}`} q={q} order={item.order} value={chosen} onChange={choose} reveal={answered} disabled={answered} />
      </div>
      <div aria-live="polite">
        {answered ? (
          <>
            <p className={cn("mt-4 font-semibold", chosen === q.answer ? "text-emerald-700" : "text-rose-700")}>{chosen === q.answer ? "Correct." : "Not quite."}</p>
            <Explanation q={q} chosen={chosen} order={item.order} />
          </>
        ) : null}
      </div>
      <div className="mt-5 flex justify-end">
        <button type="button" onClick={next} disabled={!answered} className={BTN_PRIMARY}>
          Next question <ArrowRight className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------------------------ */

function HistoryPanel({ history, onClear, onPractice }: { history: Part107History; onClear: () => void; onPractice: (a: Part107Area) => void }) {
  const [confirmClear, setConfirmClear] = useState(false);
  const acc = areaAccuracy(history);
  const weak = weakAreas(history);
  const exams = history.exams.slice().reverse();
  const hasAny = exams.length > 0 || AREA_ORDER.some((a) => history.practice[a].total > 0);
  const dateFmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

  if (!hasAny) {
    return (
      <section className={CARD}>
        <h2 className="text-xl font-semibold tracking-tight text-[#0F172A]">No scores yet</h2>
        <p className="mt-2 text-[#475569]">Finish a timed exam or answer practice questions and your results show up here. They are saved only in this browser.</p>
      </section>
    );
  }
  return (
    <div className="space-y-4">
      <section className={CARD} aria-labelledby="p107-weak">
        <h2 id="p107-weak" className="text-lg font-semibold text-[#0F172A]">
          Accuracy by area
        </h2>
        <p className="mt-1 text-sm text-[#64748B]">All saved exams and practice answers combined.</p>
        <div className="mt-4">
          <AreaBars tallies={acc} />
        </div>
        {weak.length ? (
          <div className="mt-5 rounded-2xl bg-rose-50 p-4 text-sm text-rose-900">
            <p className="font-semibold">Below {PASS_PCT}%: {weak.map((a) => AREAS[a].label).join(", ")}</p>
            <button type="button" onClick={() => onPractice(weak[0])} className={cn(BTN_SECONDARY, "mt-3")}>
              Practice {AREAS[weak[0]].short.toLowerCase()}
            </button>
          </div>
        ) : null}
      </section>

      {exams.length ? (
        <section className={CARD} aria-labelledby="p107-past">
          <h2 id="p107-past" className="text-lg font-semibold text-[#0F172A]">
            Past exams
          </h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[20rem] text-sm">
              <thead>
                <tr className="text-left text-xs text-[#64748B]">
                  <th scope="col" className="py-2 pr-3 font-medium">
                    Date
                  </th>
                  <th scope="col" className="py-2 pr-3 text-right font-medium">
                    Score
                  </th>
                  <th scope="col" className="py-2 pr-3 text-right font-medium">
                    Time
                  </th>
                  <th scope="col" className="py-2 text-right font-medium">
                    Result
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9] tabular-nums">
                {exams.map((e, n) => (
                  <tr key={`${e.at}-${n}`}>
                    <td className="py-2 pr-3 text-[#334155]">{e.at ? dateFmt.format(e.at) : "Earlier"}</td>
                    <td className="py-2 pr-3 text-right text-[#0F172A]">
                      {e.pct}% <span className="text-[#64748B]">({e.correct}/{e.total})</span>
                    </td>
                    <td className="py-2 pr-3 text-right text-[#475569]">{formatClock(e.durationMs)}</td>
                    <td className={cn("py-2 text-right font-semibold", e.pct >= PASS_PCT ? "text-emerald-700" : "text-rose-700")}>{e.pct >= PASS_PCT ? "Pass" : "Below 70%"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        {confirmClear ? (
          <>
            <span className="text-sm text-[#475569]">Delete all saved scores from this browser?</span>
            <button
              type="button"
              onClick={() => {
                onClear();
                setConfirmClear(false);
              }}
              className={cn(BTN_SECONDARY, "border-rose-200 text-rose-700 hover:bg-rose-50")}
            >
              Yes, clear history
            </button>
            <button type="button" onClick={() => setConfirmClear(false)} className={BTN_SECONDARY}>
              Cancel
            </button>
          </>
        ) : (
          <button type="button" onClick={() => setConfirmClear(true)} className={BTN_SECONDARY}>
            <Trash2 className="h-4 w-4" aria-hidden /> Clear history
          </button>
        )}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useId, useMemo, useState } from "react";
import Link from "next/link";
import { Check, Copy, Link2, RotateCcw } from "lucide-react";
import {
  SHOOT_DAY_DEFAULTS,
  fmtClock,
  fmtDuration,
  fromTimeInput,
  planShootDay,
  planText,
  sanitizeShootDay,
  shootLength,
  shootTypeAt,
  toTimeInput,
  type BlockKind,
  type DayMix,
  type ShootDayState,
} from "@/lib/tools/shoot-day";
import { useToolState } from "@/components/tools/use-tool-state";
import { NumberField, Segmented, Toggle } from "@/components/tools/controls";
import { Step } from "@/components/tools/studio";
import { trackEngagement } from "@/lib/analytics/engagement";
import { cn } from "@/lib/utils";

const TIME_FIELD =
  "mt-1.5 min-h-11 w-full min-w-0 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2.5 text-[0.95rem] tabular-nums text-[#0F172A] outline-none focus-visible:border-[#818CF8] focus-visible:ring-4 focus-visible:ring-[#4F46E5]/12";

function TimeField({ label, value, onChange, hint }: { label: string; value: number; onChange: (m: number) => void; hint?: string }) {
  const id = useId();
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="block text-sm font-medium text-[#334155]">
        {label}
      </label>
      <input
        id={id}
        type="time"
        step={300}
        value={toTimeInput(value)}
        onChange={(e) => {
          const m = fromTimeInput(e.target.value);
          if (m !== null) onChange(m);
        }}
        aria-describedby={hint ? `${id}-hint` : undefined}
        className={TIME_FIELD}
      />
      {hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/** Colors for the timeline. Shoots stand out; road and breaks stay quiet. */
const KIND: Record<BlockKind, { bar: string; dot: string; name: string }> = {
  shoot: { bar: "bg-[#6366F1]", dot: "bg-[#6366F1]", name: "Shoot" },
  twilight: { bar: "bg-amber-400", dot: "bg-amber-400", name: "Twilight shoot" },
  drive: { bar: "bg-slate-500", dot: "bg-slate-500", name: "Drive" },
  buffer: { bar: "bg-emerald-500/70", dot: "bg-emerald-500", name: "Buffer" },
  lunch: { bar: "bg-sky-400/80", dot: "bg-sky-400", name: "Lunch" },
  open: { bar: "bg-white/10", dot: "bg-white/30", name: "Open time" },
};

export function ShootsPerDayCalculator() {
  const { state: st, setState, reset, shareUrl } = useToolState<ShootDayState>({
    storageKey: "sp:tool:shoots-per-day:v1",
    defaults: SHOOT_DAY_DEFAULTS,
    sanitize: sanitizeShootDay,
  });
  const set = (patch: Partial<ShootDayState>) => {
    setState((s) => ({ ...s, ...patch }));
    trackEngagement("tool:shoots-per-day:calculated");
  };
  const plan = useMemo(() => planShootDay(st), [st]);
  const [copied, setCopied] = useState<"plan" | "link" | null>(null);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(null), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  async function copy(kind: "plan" | "link") {
    try {
      await navigator.clipboard.writeText(kind === "plan" ? planText(st, plan) : shareUrl());
      setCopied(kind);
      trackEngagement(`tool:shoots-per-day:copy-${kind}`);
    } catch {
      setCopied(null);
    }
  }

  // Timeline scale: from the earliest block (or start time) to the latest block (or end time).
  const first = Math.min(st.dayStart, ...plan.blocks.map((b) => b.start));
  const last = Math.max(st.dayEnd, ...plan.blocks.map((b) => b.end));
  const span = Math.max(60, last - first);
  const pct = (m: number) => `${((m - first) / span) * 100}%`;
  const ticks: number[] = [];
  for (let h = Math.ceil(first / 60) * 60; h <= last; h += span > 720 ? 180 : 120) ticks.push(h);

  const nextType = shootTypeAt(st.mix, plan.dayShoots);
  const nextLen = shootLength(st, nextType);
  const headline = plan.error && !plan.blocks.length ? "Check the times" : String(plan.totalShoots);

  let summary = "";
  if (!plan.error || plan.blocks.length) {
    if (plan.dayShoots === 0 && !plan.twilightFits) summary = "Not even one shoot fits. Make the working window longer or the shoot shorter.";
    else if (plan.nextStart !== null) {
      const nextEnd = plan.nextStart + nextLen;
      summary = `The next shoot could start at ${fmtClock(plan.nextStart)} and would end at ${fmtClock(nextEnd)}, past your ${fmtClock(plan.lastEnd)} cutoff${st.homeByEnd && !st.twilight ? " (with the drive home)" : ""}.`;
      const short = nextEnd - plan.lastEnd;
      if (short > 0 && short <= 30) summary += ` You're ${fmtDuration(short)} short of fitting one more.`;
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8">
      <div className="min-w-0 space-y-5">
        <Step n={1} title="Your working day" hint="The hours you're willing to be shooting.">
          <div className="grid gap-4 sm:grid-cols-2">
            <TimeField label="Start time" value={st.dayStart} onChange={(dayStart) => set({ dayStart })} />
            <TimeField label="End time" value={st.dayEnd} onChange={(dayEnd) => set({ dayEnd })} hint="The last daytime shoot must end by this time." />
            <NumberField label="Drive to the first shoot" suffix="min" integer min={0} max={240} value={st.firstDriveMin} onChange={(firstDriveMin) => set({ firstDriveMin })} />
            <Segmented
              label="First drive happens"
              value={st.firstDriveInHours ? "in" : "before"}
              options={[
                { value: "before", label: "Before start" },
                { value: "in", label: "In hours" },
              ]}
              onChange={(v) => set({ firstDriveInHours: v === "in" })}
            />
          </div>
          <div className="mt-4 space-y-3">
            <Toggle
              checked={st.homeByEnd}
              onChange={(homeByEnd) => set({ homeByEnd })}
              label="Be home by the end time"
              description="Leaves time after the last shoot to drive home (same length as the first drive). Ignored when you add a twilight shoot."
            />
          </div>
        </Step>

        <Step n={2} title="Shoot lengths" hint="Time on site, start to finish. Examples below; use your own.">
          <div className="grid gap-4 sm:grid-cols-3">
            <NumberField label="Photos" suffix="min" integer min={15} max={480} value={st.photosMin} onChange={(photosMin) => set({ photosMin })} />
            <NumberField label="Photos + drone" suffix="min" integer min={15} max={480} value={st.droneMin} onChange={(droneMin) => set({ droneMin })} />
            <NumberField label="Video" suffix="min" integer min={15} max={600} value={st.videoMin} onChange={(videoMin) => set({ videoMin })} />
          </div>
          <div className="mt-4">
            <Segmented<DayMix>
              label="Fill the day with"
              value={st.mix}
              wide
              options={[
                { value: "photos", label: "Photos" },
                { value: "drone", label: "Photos + drone" },
                { value: "video", label: "Video" },
                { value: "mix", label: "A mix" },
              ]}
              onChange={(mix) => set({ mix })}
            />
            <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">A mix rotates photos, photos + drone, then video.</p>
          </div>
        </Step>

        <Step n={3} title="Between shoots" hint="Average drive from one shoot to the next, plus slack.">
          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField label="Drive between shoots" suffix="min" integer min={0} max={240} value={st.driveMin} onChange={(driveMin) => set({ driveMin })} hint="Average, one way." />
            <NumberField label="Buffer after each shoot" suffix="min" integer min={0} max={120} value={st.bufferMin} onChange={(bufferMin) => set({ bufferMin })} hint="Packing up, traffic, a late agent." />
          </div>
          <div className="mt-4 space-y-4">
            <Toggle checked={st.lunch} onChange={(lunch) => set({ lunch })} label="Take a lunch break" description="Placed at the first break after the time you pick." />
            {st.lunch ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <NumberField label="Lunch length" suffix="min" integer min={0} max={120} value={st.lunchMin} onChange={(lunchMin) => set({ lunchMin })} />
                <TimeField label="Lunch after" value={st.lunchAfter} onChange={(lunchAfter) => set({ lunchAfter })} />
              </div>
            ) : null}
          </div>
        </Step>

        <Step n={4} title="Twilight shoot (optional)" hint="A twilight exterior has a fixed start, so it anchors the end of the day.">
          <Toggle checked={st.twilight} onChange={(twilight) => set({ twilight })} label="End the day with a twilight shoot" />
          {st.twilight ? (
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <TimeField label="Arrive at the twilight shoot" value={st.twilightArrive} onChange={(twilightArrive) => set({ twilightArrive })} hint="Often 45 to 60 minutes before sunset." />
              <NumberField label="Twilight shoot length" suffix="min" integer min={15} max={240} value={st.twilightMin} onChange={(twilightMin) => set({ twilightMin })} />
              <p className="text-xs leading-relaxed text-[#64748B] sm:col-span-2">
                Find sunset for the date with the{" "}
                <Link href="/tools/twilight-photo-time-calculator" className="font-medium text-[#4F46E5] underline underline-offset-2">
                  twilight photo time calculator
                </Link>
                .
              </p>
            </div>
          ) : null}
        </Step>
      </div>

      <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        <div className="space-y-4 rounded-3xl bg-[#E9EDF5] p-2 sm:p-5">
          <section aria-labelledby="shoot-day-results" className="rounded-2xl bg-[#0B1124] p-5 text-white sm:p-6">
            <h2 id="shoot-day-results" className="text-sm font-medium text-slate-300">
              Shoots that fit, {fmtClock(st.dayStart)} to {fmtClock(st.dayEnd)}
            </h2>
            <div aria-live="polite">
              <p className="mt-1 text-4xl font-bold tracking-tight tabular-nums">
                {headline}
                {plan.twilightFits && plan.dayShoots > 0 ? <span className="ml-2 text-base font-medium text-slate-400">including twilight</span> : null}
              </p>
              {plan.error ? <p className="mt-3 rounded-xl bg-amber-400/10 px-3 py-2 text-sm text-amber-200">{plan.error}</p> : null}
              {summary ? <p className="mt-2 text-sm leading-relaxed text-slate-300">{summary}</p> : null}
              {plan.blocks.length ? (
                <p className="mt-2 text-sm text-slate-400">
                  {fmtDuration(plan.shootTotal)} shooting, {fmtDuration(plan.driveTotal)} driving.
                </p>
              ) : null}
            </div>

            {plan.blocks.length ? (
              <>
                <div className="mt-6" aria-hidden>
                  <div className="relative h-9 overflow-hidden rounded-lg bg-white/5">
                    {plan.blocks.map((b, i) => (
                      <span
                        key={i}
                        className={cn("absolute inset-y-0 border-r border-[#0B1124]", KIND[b.kind].bar)}
                        style={{ left: pct(b.start), width: `calc(${pct(b.end)} - ${pct(b.start)})` }}
                        title={`${b.label}: ${fmtClock(b.start)} to ${fmtClock(b.end)}`}
                      />
                    ))}
                    <span className="absolute inset-y-0 w-px bg-white/60" style={{ left: pct(st.dayStart) }} />
                    <span className="absolute inset-y-0 w-px bg-white/60" style={{ left: pct(st.dayEnd) }} />
                  </div>
                  <div className="relative mt-1 h-4 text-[0.68rem] tabular-nums text-slate-400">
                    {ticks.map((t) => (
                      <span key={t} className="absolute -translate-x-1/2" style={{ left: pct(t) }}>
                        {fmtClock(t).replace(":00", "")}
                      </span>
                    ))}
                  </div>
                  <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
                    {(["shoot", "twilight", "drive", "buffer", "lunch"] as BlockKind[])
                      .filter((k) => plan.blocks.some((b) => b.kind === k))
                      .map((k) => (
                        <li key={k} className="inline-flex items-center gap-1.5">
                          <span className={cn("h-2.5 w-2.5 rounded-sm", KIND[k].dot)} />
                          {KIND[k].name}
                        </li>
                      ))}
                  </ul>
                </div>

                <ol className="mt-5 border-t border-white/10" aria-label="Your day, step by step">
                  {plan.blocks.map((b, i) => (
                    <li key={i} className="grid grid-cols-[auto_1fr_auto] items-center gap-x-3 border-b border-white/10 py-2.5">
                      <span className={cn("h-2.5 w-2.5 rounded-full", KIND[b.kind].dot)} aria-hidden />
                      <span className={cn("min-w-0 text-sm", b.kind === "shoot" || b.kind === "twilight" ? "font-semibold text-white" : "text-slate-300")}>
                        {b.label}
                        <span className="ml-1.5 text-xs font-normal text-slate-500">{fmtDuration(b.end - b.start)}</span>
                      </span>
                      <span className="text-right text-sm tabular-nums text-slate-200">
                        {fmtClock(b.start)} to {fmtClock(b.end)}
                      </span>
                    </li>
                  ))}
                </ol>
              </>
            ) : null}
          </section>

          <div className="flex flex-wrap gap-2 px-1">
            <button
              type="button"
              onClick={() => copy("plan")}
              disabled={!plan.blocks.length}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3 text-sm font-medium text-[#334155] hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] disabled:opacity-40"
            >
              {copied === "plan" ? <Check className="h-4 w-4 text-emerald-600" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
              {copied === "plan" ? "Copied" : "Copy schedule"}
            </button>
            <button
              type="button"
              onClick={() => copy("link")}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3 text-sm font-medium text-[#334155] hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
            >
              {copied === "link" ? <Check className="h-4 w-4 text-emerald-600" aria-hidden /> : <Link2 className="h-4 w-4" aria-hidden />}
              {copied === "link" ? "Copied" : "Copy link to this plan"}
            </button>
            <p className="sr-only" aria-live="polite">
              {copied === "plan" ? "Schedule copied to the clipboard." : copied === "link" ? "Link copied to the clipboard." : ""}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#475569]">
            <span>Calculated in your browser. Saved on this device only.</span>
            <button
              type="button"
              onClick={reset}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2 font-medium hover:bg-white/70 hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Start over
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import {
  CalendarClock,
  Camera,
  Check,
  ClipboardList,
  CreditCard,
  FileText,
  Images,
  PackageCheck,
} from "lucide-react";
import { HOW_IT_WORKS_STAGES } from "./constants";
import { LoopVideo } from "@/components/solutions/solution-media";
import { MEDIA } from "@/lib/solution-media";
import { cn } from "@/lib/utils";

const ICONS = [
  ClipboardList,
  FileText,
  Check,
  CalendarClock,
  Camera,
  Images,
  CreditCard,
  PackageCheck,
] as const;

function StagePanel({ index }: { index: number }) {
  const stage = HOW_IT_WORKS_STAGES[index];
  const clip = MEDIA.howItWorks.stages[index];
  if (!stage || !clip) return null;

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_18px_40px_-24px_rgba(15,23,42,0.35)]">
      <div className="grid gap-0 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="flex flex-col p-5 sm:p-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4F46E5]">
            Stage {index + 1} of {HOW_IT_WORKS_STAGES.length} · {stage.title}
          </p>
          <p className="mt-2 text-lg font-semibold text-[#0F172A]">{stage.lead}</p>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">{stage.body}</p>
          <ol className="mt-5 grid grid-cols-4 gap-1.5" aria-label="Progress">
            {HOW_IT_WORKS_STAGES.map((s, i) => (
              <li
                key={s.key}
                className={cn(
                  "flex items-center gap-1 rounded-md px-1.5 py-1 text-[10px] font-medium",
                  i === index ? "bg-[#4F46E5] text-white" : i < index ? "bg-[#EEF2FF] text-[#3730A3]" : "bg-[#F1F5F9] text-[#64748B]"
                )}
              >
                {i < index ? <Check className="h-3 w-3 shrink-0" aria-hidden /> : null}
                <span className="truncate">{s.title}</span>
              </li>
            ))}
          </ol>
          <p className="mt-auto pt-5 text-xs text-[#64748B]">{stage.panelHint}. Real ShootPortal screens, sample client data.</p>
        </div>
        <div className="border-t border-[#E2E8F0] bg-[#0B1124] p-3 sm:p-4 lg:border-l lg:border-t-0">
          <LoopVideo key={clip.mp4} video={clip} frame="none" className="overflow-hidden rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export function InteractiveWorkflow() {
  const [active, setActive] = useState(0);

  return (
    <div>
      {/* Desktop / tablet: horizontal stage selector */}
      <div className="hidden md:block">
        <div
          className="relative flex gap-1 overflow-x-auto pb-1"
          role="tablist"
          aria-label="Workflow stages"
        >
          {HOW_IT_WORKS_STAGES.map((stage, i) => {
            const Icon = ICONS[i];
            const selected = i === active;
            return (
              <button
                key={stage.key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(i)}
                className={cn(
                  "group relative flex min-w-0 flex-1 flex-col items-center rounded-xl border px-2 py-3 text-center transition",
                  selected
                    ? "border-[#4F46E5] bg-[#EEF2FF] shadow-sm"
                    : "border-[#E2E8F0] bg-white hover:border-[#C7D2FE] hover:bg-[#F8FAFC]"
                )}
              >
                <span
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full border text-[#4F46E5] transition",
                    selected
                      ? "border-[#4F46E5] bg-white shadow-sm"
                      : "border-[#E2E8F0] bg-[#F8FAFC] group-hover:border-[#C7D2FE]"
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <span
                  className={cn(
                    "mt-2 text-[11px] font-semibold",
                    selected ? "text-[#4F46E5]" : "text-[#0F172A]"
                  )}
                >
                  {stage.title}
                </span>
                <span className="mt-0.5 text-[10px] text-[#94A3B8]">{i + 1}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-5" role="tabpanel">
          <StagePanel index={active} />
        </div>
      </div>

      {/* Mobile: vertical sequence */}
      <ol className="space-y-4 md:hidden">
        {HOW_IT_WORKS_STAGES.map((stage, i) => {
          const Icon = ICONS[i];
          const open = i === active;
          return (
            <li key={stage.key}>
              <button
                type="button"
                onClick={() => setActive(i)}
                className={cn(
                  "flex w-full items-start gap-3 rounded-xl border p-4 text-left transition",
                  open
                    ? "border-[#4F46E5] bg-[#EEF2FF]"
                    : "border-[#E2E8F0] bg-white"
                )}
                aria-expanded={open}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#4F46E5]">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-[#64748B]">
                      Step {i + 1}
                    </span>
                  </span>
                  <span className="mt-0.5 block text-base font-semibold text-[#0F172A]">
                    {stage.title}
                  </span>
                  <span className="mt-1 block text-sm text-[#475569]">{stage.lead}</span>
                </span>
              </button>
              {open ? (
                <div className="mt-3">
                  <StagePanel index={i} />
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

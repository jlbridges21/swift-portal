"use client";

import { ArrowRight } from "lucide-react";
import { OUTCOME_CARDS } from "./constants";
import { Reveal } from "./motion";

export function OutcomeCards() {
  return (
    <ul className="mx-auto grid max-w-4xl gap-4">
      {OUTCOME_CARDS.map((card, i) => (
        <Reveal key={card.after} delayMs={i * 80}>
          <li className="grid h-full items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm sm:grid-cols-[1fr_auto_1fr] sm:gap-5 sm:p-6">
            <p className="text-sm leading-relaxed text-[#64748B]">
              <span className="sr-only">Before: </span>
              {card.before}
            </p>
            <ArrowRight className="hidden h-5 w-5 text-[#4F46E5] sm:block" aria-hidden />
            <p className="text-base font-semibold leading-snug text-[#0F172A]">
              <span className="sr-only">With ShootPortal: </span>
              {card.after}
            </p>
          </li>
        </Reveal>
      ))}
    </ul>
  );
}

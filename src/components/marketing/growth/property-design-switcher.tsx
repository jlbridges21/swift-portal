"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { MEDIA } from "@/lib/solution-media";
import { ShowcaseImage } from "@/components/solutions/solution-media";
import { cn } from "@/lib/utils";

const DESIGNS = [
  { key: "showcase", slug: "27-harbor-light-lane", label: "Showcase", blurb: "Full-bleed slideshow, bold type, section bar" },
  { key: "luxury", slug: "85-dune-crest-way", label: "Luxury", blurb: "Dark, framed hero, refined serif type" },
  { key: "editorial", slug: "6-seagrove-walk", label: "Editorial", blurb: "Magazine layout with a large serif headline" },
  { key: "modern", slug: "418-harbor-light-lane", label: "Modern", blurb: "Clean, bright and spacious" },
  { key: "architectural", slug: "418-harbor-light-lane", label: "Architectural", blurb: "Structured grid and strong type" },
  { key: "coastal", slug: "418-harbor-light-lane", label: "Coastal", blurb: "Warm, airy, lifestyle-led" },
] as const;

type Key = (typeof DESIGNS)[number]["key"];

/**
 * Six property website designs from the same listing photos. All six images are in the DOM
 * (only one visible), so switching is instant and every design is crawlable.
 */
export function PropertyDesignSwitcher({ className }: { className?: string }) {
  const id = useId();
  const [active, setActive] = useState<Key>("showcase");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const last = DESIGNS.length - 1;
    const next = e.key === "ArrowRight" ? (i === last ? 0 : i + 1) : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1) : null;
    if (next === null) return;
    e.preventDefault();
    setActive(DESIGNS[next].key);
    refs.current[next]?.focus();
  }

  return (
    <div className={className}>
      <div role="tablist" aria-label="Property website designs" className="flex flex-wrap justify-center gap-2">
        {DESIGNS.map((d, i) => (
          <button
            key={d.key}
            ref={(el) => {
              refs.current[i] = el;
            }}
            id={`${id}-tab-${d.key}`}
            type="button"
            role="tab"
            aria-selected={active === d.key}
            aria-controls={`${id}-panel-${d.key}`}
            tabIndex={active === d.key ? 0 : -1}
            onClick={() => setActive(d.key)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2",
              active === d.key ? "border-[#4F46E5] bg-[#4F46E5] text-white shadow-sm" : "border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#C7D2FE]"
            )}
          >
            {d.label}
          </button>
        ))}
      </div>
      <div className="mt-6">
        {DESIGNS.map((d) => (
          <div key={d.key} id={`${id}-panel-${d.key}`} role="tabpanel" aria-labelledby={`${id}-tab-${d.key}`} hidden={active !== d.key}>
            <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_40px_90px_-50px_rgba(15,23,42,0.55)]">
              <div className="flex items-center gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2">
                <span className="flex gap-1.5" aria-hidden>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F87171]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
                </span>
                <span className="min-w-0 flex-1 truncate rounded-md bg-white px-2.5 py-1 text-center text-xs text-[#64748B] ring-1 ring-[#E2E8F0]">
                  listings.yourbusiness.com/{d.slug}
                </span>
              </div>
              <ShowcaseImage image={MEDIA.growth.property[d.key]} frame="none" />
            </div>
            <p className="mt-3 text-center text-sm text-[#64748B]">
              <span className="font-semibold text-[#0F172A]">{d.label}:</span> {d.blurb}. Sample listings with photos from the demo business.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

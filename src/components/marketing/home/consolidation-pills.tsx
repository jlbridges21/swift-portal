"use client";

import { useRef } from "react";
import {
  CalendarClock,
  CreditCard,
  FolderKanban,
  Globe,
  Images,
  MapPinned,
  PanelsTopLeft,
  Receipt,
  SlidersHorizontal,
  Users,
} from "lucide-react";
import { useInViewOnce, usePrefersReducedMotion } from "./motion";
import { cn } from "@/lib/utils";

/** Icons live in this client module so they are never passed across the RSC boundary. */
const ITEMS = [
  { label: "Website builder", icon: Globe },
  { label: "Local SEO pages", icon: MapPinned },
  { label: "Online booking", icon: CalendarClock },
  { label: "CRM", icon: Users },
  { label: "Proofing & video review", icon: Images },
  { label: "Photo editing", icon: SlidersHorizontal },
  { label: "File delivery", icon: FolderKanban },
  { label: "Invoicing", icon: Receipt },
  { label: "Payments", icon: CreditCard },
  { label: "Property websites", icon: PanelsTopLeft },
] as const;

export function ConsolidationPills() {
  const ref = useRef<HTMLUListElement>(null);
  const reduced = usePrefersReducedMotion();
  const inView = useInViewOnce(ref, 0.2);

  return (
    <ul ref={ref} className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
      {ITEMS.map((item, i) => {
        const Icon = item.icon;
        return (
          <li
            key={item.label}
            className={cn(
              "flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 text-sm font-medium text-[#0F172A] transition-all duration-500 ease-out",
              inView || reduced
                ? "translate-y-0 opacity-100"
                : "translate-y-2 opacity-0"
            )}
            style={{ transitionDelay: reduced ? "0ms" : `${i * 70}ms` }}
          >
            <Icon className="h-4 w-4 text-[#4F46E5]" aria-hidden />
            {item.label}
          </li>
        );
      })}
    </ul>
  );
}

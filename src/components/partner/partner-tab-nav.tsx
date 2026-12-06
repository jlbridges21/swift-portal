"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { PARTNER_NAV_SECTIONS, type PartnerSectionId } from "@/lib/partner-nav";

/**
 * Partner program sections.
 * - "tabs" (default): one horizontal bar under the page title; scrolls sideways on phones.
 * - "rail": vertical list, used inside the full-screen landing page editor.
 */
export function PartnerTabNav({ variant = "tabs", accentColor = "#4F46E5" }: { variant?: "tabs" | "rail"; accentColor?: string }) {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  if (variant === "rail") {
    return (
      <nav aria-label="Partner program sections" className="flex flex-col gap-0.5">
        {PARTNER_NAV_SECTIONS.map((section) => {
          const selected = isActive(section.href);
          return (
            <Link
              key={section.id}
              href={section.href}
              aria-current={selected ? "page" : undefined}
              className={cn("rounded-lg px-3 py-2 text-left text-sm transition-colors", selected ? "font-semibold" : "text-muted hover:bg-subtle hover:text-foreground")}
              style={selected ? { backgroundColor: "var(--color-accent-subtle)", color: "var(--color-accent)", boxShadow: `inset 3px 0 0 ${accentColor}` } : undefined}
            >
              {section.label}
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <nav aria-label="Partner program sections" className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <ul className="flex min-w-max gap-1 border-b border-border">
        {PARTNER_NAV_SECTIONS.map((section) => {
          const selected = isActive(section.href);
          return (
            <li key={section.id}>
              <Link
                href={section.href}
                aria-current={selected ? "page" : undefined}
                className={cn(
                  "-mb-px inline-flex min-h-11 items-center whitespace-nowrap border-b-2 px-3 text-sm font-medium transition-colors",
                  selected ? "border-accent text-accent" : "border-transparent text-muted hover:border-slate-300 hover:text-heading"
                )}
              >
                {section.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export type { PartnerSectionId };

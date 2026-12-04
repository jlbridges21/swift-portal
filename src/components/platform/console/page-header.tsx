import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type Crumb = { label: string; href?: string };

/**
 * Top of every console page: breadcrumbs (for detail pages), title, one-line description and the
 * page's actions on the right. Keep descriptions to what the page is for, never implementation notes.
 */
export function ConsolePageHeader({
  title,
  description,
  crumbs,
  actions,
  meta,
  className,
}: {
  title: ReactNode;
  description?: ReactNode;
  crumbs?: Crumb[];
  actions?: ReactNode;
  /** Badges or a status line under the title. */
  meta?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("space-y-2", className)}>
      {crumbs?.length ? (
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-muted">
          {crumbs.map((c, i) => (
            <span key={`${c.label}-${i}`} className="inline-flex items-center gap-1">
              {i > 0 ? <ChevronRight className="h-3.5 w-3.5" aria-hidden /> : null}
              {c.href ? (
                <Link href={c.href} className="hover:text-heading hover:underline">
                  {c.label}
                </Link>
              ) : (
                <span className="text-heading" aria-current="page">
                  {c.label}
                </span>
              )}
            </span>
          ))}
        </nav>
      ) : null}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-xl font-semibold tracking-tight text-heading sm:text-2xl">{title}</h1>
          {description ? <p className="mt-1 max-w-3xl text-sm text-muted">{description}</p> : null}
          {meta ? <div className="mt-2 flex flex-wrap items-center gap-1.5">{meta}</div> : null}
        </div>
        {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
      </div>
    </header>
  );
}

/** Page body wrapper. "wide" for tables and dashboards, "narrow" for forms and settings. */
export function ConsolePage({ width = "wide", children, className }: { width?: "wide" | "narrow"; children: ReactNode; className?: string }) {
  return (
    <div className={cn("w-full space-y-6 px-4 py-6 sm:px-6 lg:px-8", width === "wide" ? "max-w-[1400px]" : "max-w-3xl", className)}>{children}</div>
  );
}

/** A titled card section. */
export function ConsoleSection({
  title,
  description,
  actions,
  children,
  className,
  id,
}: {
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn("rounded-xl border border-border bg-card p-4 sm:p-5", className)}>
      {title || actions ? (
        <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            {title ? <h2 className="text-base font-semibold text-heading">{title}</h2> : null}
            {description ? <p className="mt-0.5 text-sm text-muted">{description}</p> : null}
          </div>
          {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}

/** One line in place of a section that has no data. */
export function EmptyLine({ children }: { children: ReactNode }) {
  return <p className="rounded-lg border border-dashed border-border px-4 py-3 text-sm text-muted">{children}</p>;
}

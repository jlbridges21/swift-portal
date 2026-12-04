import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Globe, MapPinned, PanelsTopLeft, Search, Wallet, Workflow, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ShowcaseImage } from "@/components/solutions/solution-media";
import type { SolutionImageAsset } from "@/lib/solution-media";
import { cn } from "@/lib/utils";

/**
 * Website, local SEO, and Marketing Kit building blocks for the marketing site.
 * Server components; images open full size on click (ShowcaseImage).
 */

/** A plain browser window around a full-screen capture, with the page address in the bar. */
export function AppWindow({
  image,
  url,
  priority,
  className,
  tone = "light",
}: {
  image: SolutionImageAsset;
  url?: string;
  priority?: boolean;
  className?: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border shadow-[0_40px_90px_-50px_rgba(15,23,42,0.55)]",
        dark ? "border-white/10 bg-[#111827]" : "border-[#E2E8F0] bg-white",
        className
      )}
    >
      <div className={cn("flex items-center gap-3 border-b px-3 py-2 sm:px-4", dark ? "border-white/10 bg-[#0B1124]" : "border-[#E2E8F0] bg-[#F8FAFC]")}>
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#F87171]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
        </span>
        {url ? (
          <span
            className={cn(
              "min-w-0 flex-1 truncate rounded-md px-2.5 py-1 text-center text-[11px] sm:text-xs",
              dark ? "bg-white/5 text-slate-400" : "bg-white text-[#64748B] ring-1 ring-[#E2E8F0]"
            )}
          >
            {url}
          </span>
        ) : null}
      </div>
      <ShowcaseImage image={image} frame="none" priority={priority} />
    </div>
  );
}

/** A phone outline around a 390pt-wide capture. */
export function PhoneFrame({ image, className }: { image: SolutionImageAsset; className?: string }) {
  return (
    <div className={cn("rounded-[2.2rem] border border-[#CBD5E1] bg-[#0F172A] p-[7px] shadow-[0_40px_80px_-40px_rgba(15,23,42,0.7)]", className)}>
      <div className="overflow-hidden rounded-[1.8rem] bg-white">
        <ShowcaseImage image={image} frame="none" />
      </div>
    </div>
  );
}

/** Desktop capture with a phone overlapping its lower corner. */
export function DeviceDuo({
  desktop,
  phone,
  url,
  className,
  priority,
}: {
  desktop: SolutionImageAsset;
  phone: SolutionImageAsset;
  url?: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("relative pb-10 sm:pb-14 sm:pr-10", className)}>
      <AppWindow image={desktop} url={url} priority={priority} />
      <PhoneFrame image={phone} className="absolute -bottom-2 right-0 hidden w-[24%] max-w-[190px] sm:block" />
    </div>
  );
}

export const CAPTURE_NOTE = "Real ShootPortal screens, shown with sample client data.";

/** The three halves of the product story: Win the job, Run the job, Earn more. */
export function WinRunEarn({ className }: { className?: string }) {
  const cols: { icon: LucideIcon; label: string; title: string; items: string[]; href: string; link: string }[] = [
    {
      icon: Search,
      label: "Win the job",
      title: "Get found and booked",
      items: ["Business website in six designs", "A page for every city you serve", "Search engines notified automatically", "Portfolio from delivered work", "Instant Booking with drive time"],
      href: "/real-estate-photography-website",
      link: "Website and local SEO",
    },
    {
      icon: Workflow,
      label: "Run the job",
      title: "Request to delivered, on one project",
      items: ["Instant estimates and proposals", "Calendar, team, and reminders", "Photo editor with RAW and HDR", "Time-stamped video review", "Branded delivery and client portal"],
      href: "/how-it-works",
      link: "See the workflow",
    },
    {
      icon: Wallet,
      label: "Earn more",
      title: "Get paid, then sell the next thing",
      items: ["Deposits and payments to your Stripe", "Downloads unlock when paid", "Property website for every listing", "Social Media Kit and print flyer", "Sell them as add-ons; keep 100%"],
      href: "/property-websites",
      link: "Property websites",
    },
    {
      icon: Users,
      label: "Team & business",
      title: "Grow past a one-person shop",
      items: ["Staff accounts with permissions", "Team schedules and a color each", "Team pay statements and exports", "Revenue and pipeline analytics", "An installable app with your brand"],
      href: "/team-scheduling-and-pay",
      link: "Team and pay",
    },
  ];
  return (
    <div className={cn("grid gap-4 md:grid-cols-2 xl:grid-cols-4", className)}>
      {cols.map((c) => {
        const Icon = c.icon;
        return (
          <div key={c.label} className="flex flex-col rounded-2xl border border-[#E2E8F0] bg-white p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5]">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4F46E5]">{c.label}</p>
            </div>
            <h3 className="mt-4 text-lg font-semibold text-[#0F172A]">{c.title}</h3>
            <ul className="mt-3 flex-1 space-y-2 text-sm text-[#475569]">
              {c.items.map((i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4F46E5]" aria-hidden />
                  {i}
                </li>
              ))}
            </ul>
            <Link href={c.href} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[#4F46E5] hover:underline">
              {c.link} <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        );
      })}
    </div>
  );
}

const ALSO: { icon: LucideIcon; title: string; body: string; href: string }[] = [
  { icon: Globe, title: "Business website", body: "Six designs, built from your services, with booking and your portfolio.", href: "/real-estate-photography-website" },
  { icon: MapPinned, title: "Service area pages", body: "A page and a map for every city you serve, sent to search engines.", href: "/local-seo-for-photographers" },
  { icon: PanelsTopLeft, title: "Property websites", body: "A site for every listing, included or sold to the agent as an add-on.", href: "/property-websites" },
];

/** "Also included" band for the existing solution pages. */
export function AlsoIncluded({ title = "Also in the same plan" }: { title?: string }) {
  return (
    <section className="border-b border-[#E2E8F0] bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#4F46E5]">{title}</p>
        <h2 className="mt-3 max-w-2xl text-2xl font-semibold tracking-tight text-[#0F172A] sm:text-3xl">
          The tools that bring the work in are included too.
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {ALSO.map((a) => {
            const Icon = a.icon;
            return (
              <Link
                key={a.href}
                href={a.href}
                className="group rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 transition hover:border-[#C7D2FE] hover:bg-white hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
              >
                <Icon className="h-5 w-5 text-[#4F46E5]" aria-hidden />
                <p className="mt-3 font-semibold text-[#0F172A]">{a.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-[#475569]">{a.body}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#4F46E5]">
                  Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** A horizontal row of steps, used for short flows (delivered → portfolio → city page). */
export function FlowSteps({ steps, className }: { steps: { title: string; body: ReactNode; icon?: LucideIcon }[]; className?: string }) {
  return (
    <ol className={cn("grid gap-3 sm:grid-cols-2 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none", className)}>
      {steps.map((s, i) => {
        const Icon = s.icon;
        return (
          <li key={s.title} className="relative rounded-2xl border border-[#E2E8F0] bg-white p-4">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#4F46E5] text-xs font-semibold text-white">{i + 1}</span>
              {Icon ? <Icon className="h-4 w-4 text-[#4F46E5]" aria-hidden /> : null}
            </div>
            <p className="mt-3 text-sm font-semibold text-[#0F172A]">{s.title}</p>
            <div className="mt-1 text-sm leading-relaxed text-[#475569]">{s.body}</div>
          </li>
        );
      })}
    </ol>
  );
}

/** Link out to a live example on the demo business. Opens in a new tab. */
export function LiveExampleLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className={cn("inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F46E5] underline-offset-4 hover:underline", className)}
    >
      {children}
      <ArrowRight className="h-4 w-4 -rotate-45" aria-hidden />
    </a>
  );
}


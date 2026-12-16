import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Check, Minus, Plus } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { BlogCard } from "@/components/blog/blog-card";
import { getArticle, toCardData } from "@/lib/blog/registry";
import { getResource, type ResourceId } from "@/lib/resources/registry";
import { getTool, type ToolKey } from "@/lib/tools/registry";
import { Testimonials } from "@/components/marketing/testimonials";
import type { TestimonialExcerpt } from "@/lib/testimonials";
import type { BlogSlug } from "@/lib/blog/slugs";
import type { BlogRenderContext } from "@/lib/blog/types";
import { getSolutionPage, type SolutionKey } from "@/lib/solutions";
import type { SolutionImageAsset, SolutionVideoAsset } from "@/lib/solution-media";
import { DemoVideo, InteractiveTour, LoopVideo, ShowcaseImage } from "@/components/solutions/solution-media";
import { cn } from "@/lib/utils";
import { cleanText, nodeText } from "@/lib/react-text";
import { demoVideoNode, faqNode } from "@/lib/marketing-jsonld";
import { jsonLdString } from "@/lib/blog/structured-data";

/**
 * Building blocks for the commercial "Solutions" landing pages. Server components;
 * motion is CSS-only (mk-* classes in marketing.css, reduced-motion aware). Signup
 * links carry data-sp-cta so the existing first-party analytics attributes clicks.
 * Product claims must stay within the verified fact sheet (docs/SEO-KEYWORD-MAP.md).
 */

export const SECTION_X = "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8";

export function Eyebrow({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <p className={cn("text-sm font-semibold uppercase tracking-[0.16em]", tone === "dark" ? "text-[#A5B4FC]" : "text-[#4F46E5]")}>
      {children}
    </p>
  );
}

export function GradientText({ children }: { children: ReactNode }) {
  return <span className="bg-gradient-to-r from-[#4F46E5] via-[#6D28D9] to-[#A855F7] bg-clip-text text-transparent">{children}</span>;
}

export function TrialButton({
  ctaId,
  trialDays,
  label,
  tone = "light",
  size = "lg",
}: {
  ctaId: string;
  trialDays: number;
  label?: string;
  tone?: "light" | "dark";
  size?: "lg" | "md";
}) {
  return (
    <Link
      href="/signup"
      data-sp-cta={ctaId}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-xl bg-[#4F46E5] font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:bg-[#4338CA] hover:shadow-indigo-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        tone === "dark" ? "focus-visible:ring-white focus-visible:ring-offset-[#0B1124]" : "focus-visible:ring-[#4F46E5]",
        size === "lg" ? "min-h-12 px-7 text-base" : "min-h-11 px-5 text-sm"
      )}
    >
      {label ?? (trialDays > 0 ? `Start your ${trialDays}-day free trial` : "Start free")}
      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
    </Link>
  );
}

export function SecondaryButton({ href, children, tone = "light" }: { href: string; children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-12 items-center justify-center rounded-xl border px-6 text-base font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        tone === "dark"
          ? "border-white/20 text-white hover:bg-white/10 focus-visible:ring-white focus-visible:ring-offset-[#0B1124]"
          : "border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#C7D2FE] hover:bg-[#EEF2FF]/50 focus-visible:ring-[#4F46E5]"
      )}
    >
      {children}
    </Link>
  );
}

/** Verified offer: trial length from the live plan, no card at signup, about 10 minutes to set up. */
export function TrialFacts({ trialDays, tone = "light", className }: { trialDays: number; tone?: "light" | "dark"; className?: string }) {
  const items = [
    trialDays > 0 ? `${trialDays}-day free trial` : "Free to start",
    "No credit card required",
    "Set up in about 10 minutes",
  ];
  return (
    <ul className={cn("flex flex-wrap gap-x-5 gap-y-2 text-sm", tone === "dark" ? "text-slate-300" : "text-[#475569]", className)}>
      {items.map((t) => (
        <li key={t} className="inline-flex items-center gap-1.5">
          <Check className={cn("h-4 w-4", tone === "dark" ? "text-[#A5B4FC]" : "text-[#4F46E5]")} aria-hidden />
          {t}
        </li>
      ))}
    </ul>
  );
}

export function SolutionHero({
  eyebrow,
  title,
  subtitle,
  ctaId,
  ctx,
  visual,
  tone = "light",
  secondary = { href: "/how-it-works", label: "See how it works" },
  layout = "split",
  heading = "eyebrow",
}: {
  /** Short keyword line above the headline. With heading="eyebrow" (the default) it is the page's H1. */
  eyebrow: string;
  /** The big display line. An H1 only when heading="title"; otherwise a styled paragraph (the slogan). */
  title: ReactNode;
  subtitle: ReactNode;
  ctaId: string;
  ctx: BlogRenderContext;
  visual: ReactNode;
  tone?: "light" | "dark";
  secondary?: { href: string; label: string };
  /** split: copy left, visual right. stacked: centered copy above a wide visual. */
  layout?: "split" | "stacked";
  /** Which line is the H1. Search pages use the keyword eyebrow; the slogan stays the visual headline. */
  heading?: "eyebrow" | "title";
}) {
  const dark = tone === "dark";
  const TitleTag = heading === "title" ? "h1" : "p";
  return (
    <section className={cn("relative overflow-hidden border-b", dark ? "border-white/10 bg-[#0B1124]" : "border-[#E2E8F0]")}>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: dark
            ? "radial-gradient(ellipse 70% 60% at 80% 0%, rgba(99,102,241,0.35), transparent 60%), radial-gradient(ellipse 50% 50% at 0% 100%, rgba(168,85,247,0.22), transparent 60%)"
            : "radial-gradient(ellipse 80% 55% at 50% -10%, rgba(79,70,229,0.15), transparent 60%), linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 85%)",
        }}
        aria-hidden
      />
      <div
        className={cn(
          SECTION_X,
          "relative pb-14 pt-12 sm:pt-16 lg:pb-20 lg:pt-20",
          layout === "split" ? "grid items-center gap-12 lg:grid-cols-[1.02fr_1fr]" : "text-center"
        )}
      >
        <div className={cn(layout === "stacked" && "mx-auto max-w-3xl")}>
          {heading === "eyebrow" ? (
            <h1 className={cn("text-sm font-semibold uppercase tracking-[0.16em]", dark ? "text-[#A5B4FC]" : "text-[#4F46E5]")}>{eyebrow}</h1>
          ) : (
            <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
          )}
          <TitleTag
            className={cn(
              "mt-4 text-[2.15rem] font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.35rem]",
              dark ? "text-white" : "text-[#0F172A]"
            )}
          >
            {title}
          </TitleTag>
          <p className={cn("mt-5 text-lg leading-relaxed", dark ? "text-slate-300" : "text-[#475569]", layout === "stacked" && "mx-auto max-w-2xl")}>
            {subtitle}
          </p>
          <div className={cn("mt-8 flex flex-wrap gap-3", layout === "stacked" && "justify-center")}>
            <TrialButton ctaId={ctaId} trialDays={ctx.trialDays} tone={tone} />
            <SecondaryButton href={secondary.href} tone={tone}>
              {secondary.label}
            </SecondaryButton>
          </div>
          <TrialFacts trialDays={ctx.trialDays} tone={tone} className={cn("mt-5", layout === "stacked" && "justify-center")} />
        </div>
        <div className={cn("relative", layout === "stacked" && "mx-auto mt-14 max-w-5xl")}>{visual}</div>
      </div>
    </section>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  tone = "white",
  align = "center",
}: {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  tone?: "white" | "cloud" | "dark";
  align?: "center" | "left";
}) {
  const dark = tone === "dark";
  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-24 border-b",
        tone === "white" && "border-[#E2E8F0] bg-white",
        tone === "cloud" && "border-[#E2E8F0] bg-[#F8FAFC]",
        dark && "overflow-hidden border-white/10 bg-[#0F172A]"
      )}
    >
      {dark ? (
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse 60% 50% at 75% 0%, rgba(79,70,229,0.3), transparent 60%)" }}
          aria-hidden
        />
      ) : null}
      <div className={cn(SECTION_X, "relative py-16 lg:py-24")}>
        <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
          {eyebrow ? <Eyebrow tone={dark ? "dark" : "light"}>{eyebrow}</Eyebrow> : null}
          <h2 className={cn("mt-3 text-3xl font-semibold tracking-tight sm:text-4xl", dark ? "text-white" : "text-[#0F172A]")}>{title}</h2>
          {intro ? <p className={cn("mt-4 text-base leading-relaxed sm:text-lg", dark ? "text-slate-300" : "text-[#475569]")}>{intro}</p> : null}
        </div>
        <div className="mt-10 lg:mt-14">{children}</div>
      </div>
    </section>
  );
}

export function ProblemGrid({ items }: { items: { icon: LucideIcon; title: string; body: ReactNode }[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((it) => {
        const Icon = it.icon;
        return (
          <li key={it.title} className="mk-reveal rounded-2xl border border-[#E2E8F0] bg-white p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
              <Icon className="h-5 w-5" aria-hidden />
            </span>
            <h3 className="mt-4 font-semibold text-[#0F172A]">{it.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{it.body}</p>
          </li>
        );
      })}
    </ul>
  );
}

/** Alternating copy + visual rows for concrete feature demonstrations. */
export function FeatureSpotlight({
  eyebrow,
  title,
  body,
  bullets,
  visual,
  reverse,
  caption,
}: {
  eyebrow: string;
  title: string;
  body: ReactNode;
  bullets?: ReactNode[];
  visual: ReactNode;
  reverse?: boolean;
  caption?: string;
}) {
  return (
    <div className="mk-reveal grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className={cn("min-w-0", reverse && "lg:order-2")}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#0F172A] sm:text-3xl">{title}</h3>
        <div className="mt-4 space-y-3 text-base leading-relaxed text-[#475569]">{body}</div>
        {bullets?.length ? (
          <ul className="mt-6 space-y-2.5">
            {bullets.map((b, i) => (
              <li key={i} className="flex gap-3 text-[0.98rem] text-[#1E293B]">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF]">
                  <Check className="h-3 w-3 text-[#4F46E5]" strokeWidth={3} aria-hidden />
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <figure className={cn("min-w-0", reverse && "lg:order-1")}>
        {visual}
        {caption ? <figcaption className="mt-3 text-center text-xs text-[#64748B]">{caption}</figcaption> : null}
      </figure>
    </div>
  );
}

export function FeatureCards({ items, columns = 3 }: { items: { icon: LucideIcon; title: string; body: ReactNode }[]; columns?: 2 | 3 | 4 }) {
  return (
    <ul className={cn("grid gap-4 sm:grid-cols-2", columns === 3 && "lg:grid-cols-3", columns === 4 && "lg:grid-cols-4")}>
      {items.map((it) => {
        const Icon = it.icon;
        return (
          <li
            key={it.title}
            className="mk-reveal group rounded-2xl border border-[#E2E8F0] bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#C7D2FE] hover:shadow-[0_24px_50px_-36px_rgba(79,70,229,0.6)]"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] text-white shadow-sm">
              <Icon className="h-5 w-5" aria-hidden />
            </span>
            <h3 className="mt-4 font-semibold text-[#0F172A]">{it.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{it.body}</p>
          </li>
        );
      })}
    </ul>
  );
}


export function PricingStrip({ ctx, ctaId }: { ctx: BlogRenderContext; ctaId: string }) {
  return (
    <div className="mk-reveal mx-auto grid max-w-4xl items-center gap-6 rounded-3xl border border-[#E2E8F0] bg-white p-7 shadow-[0_30px_70px_-55px_rgba(79,70,229,0.7)] md:grid-cols-[1.1fr_1fr] md:p-9">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#4F46E5]">Simple pricing</p>
        <p className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A]">
          {ctx.studioMonthly ? (
            <>
              {ctx.studioMonthly}
              <span className="text-base font-medium text-[#64748B]">/month</span>
            </>
          ) : (
            "One plan, every feature"
          )}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-[#475569]">
          {ctx.studioAnnual ? <>Or {ctx.studioAnnual}/month billed annually. </> : null}
          One plan with every feature: no per-listing or per-delivery fees. Card payments from your clients go
          through your own Stripe account at Stripe&apos;s standard rates.
        </p>
      </div>
      <div className="space-y-3">
        <TrialButton ctaId={ctaId} trialDays={ctx.trialDays} />
        <TrialFacts trialDays={ctx.trialDays} />
        <Link href="/pricing" className="inline-flex items-center gap-1 text-sm font-semibold text-[#4F46E5] hover:text-[#4338CA]">
          See full pricing <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
      </div>
    </div>
  );
}

export function SolutionFaq({ items }: { items: { q: string; a: ReactNode }[] }) {
  // FAQPage JSON-LD mirrors the visible questions and answers word for word.
  const ld = { "@context": "https://schema.org", ...faqNode(items.map((f) => ({ q: f.q, a: cleanText(nodeText(f.a)) })).filter((f) => f.a)) };
  return (
    <div className="mx-auto max-w-3xl divide-y divide-[#E2E8F0] rounded-3xl border border-[#E2E8F0] bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(ld) }} />
      {items.map((f) => (
        <details key={f.q} className="group px-6 py-1">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
            <h3 className="font-semibold leading-snug text-[#0F172A]">{f.q}</h3>
            <Plus className="mt-0.5 h-5 w-5 shrink-0 text-[#4F46E5] transition-transform group-open:rotate-45" aria-hidden />
          </summary>
          <div className="pb-5 text-[0.98rem] leading-relaxed text-[#475569] [&>p+p]:mt-3 [&_a]:font-medium [&_a]:text-[#4F46E5] [&_a]:underline [&_a]:underline-offset-2">
            {f.a}
          </div>
        </details>
      ))}
    </div>
  );
}

export function RelatedReading({ slugs }: { slugs: readonly BlogSlug[] }) {
  const cards = slugs.map((s) => getArticle(s)).filter((a): a is NonNullable<typeof a> => !!a).map(toCardData);
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c) => (
        <BlogCard key={c.slug} post={c} />
      ))}
    </div>
  );
}

export function FinalCta({
  title,
  body,
  ctaId,
  ctx,
  secondary = { href: "/pricing", label: "View pricing" },
}: {
  title: string;
  body: ReactNode;
  ctaId: string;
  ctx: BlogRenderContext;
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="relative overflow-hidden bg-[#0B1124]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 80% 0%, rgba(99,102,241,0.45), transparent 60%), radial-gradient(ellipse 50% 50% at 10% 100%, rgba(168,85,247,0.25), transparent 60%)",
        }}
        aria-hidden
      />
      <div className={cn(SECTION_X, "relative py-20 text-center lg:py-24")}>
        <h2 className="mx-auto max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-[2.6rem] sm:leading-tight">{title}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">{body}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <TrialButton ctaId={ctaId} trialDays={ctx.trialDays} tone="dark" label="Start your free trial" />
          <SecondaryButton href={secondary.href} tone="dark">
            {secondary.label}
          </SecondaryButton>
        </div>
        <TrialFacts trialDays={ctx.trialDays} tone="dark" className="mt-5 justify-center" />
      </div>
    </section>
  );
}

/** Numbered horizontal (desktop) / vertical (mobile) step timeline. */
export function StepTimeline({ steps, tone = "light" }: { steps: { title: string; body: ReactNode; tag?: string }[]; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <ol className={cn("relative grid gap-5", steps.length >= 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3")}>
      {steps.map((st, i) => (
        <li
          key={st.title}
          className={cn("mk-reveal relative rounded-2xl border p-6", dark ? "border-white/10 bg-white/[0.04]" : "border-[#E2E8F0] bg-white")}
        >
          <div className="flex items-center justify-between gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] text-sm font-bold text-white">{i + 1}</span>
            {st.tag ? (
              <span className={cn("rounded-full px-2.5 py-1 text-[11px] font-semibold", dark ? "bg-white/10 text-indigo-200" : "bg-[#EEF2FF] text-[#4F46E5]")}>{st.tag}</span>
            ) : null}
          </div>
          <h3 className={cn("mt-4 font-semibold", dark ? "text-white" : "text-[#0F172A]")}>{st.title}</h3>
          <div className={cn("mt-1.5 text-sm leading-relaxed", dark ? "text-slate-300" : "text-[#475569]")}>{st.body}</div>
        </li>
      ))}
    </ol>
  );
}

/** Honest side-by-side of two approaches, with who each one fits. */
export function ApproachCompare({
  left,
  right,
}: {
  left: { label: string; title: string; points: ReactNode[]; fit: ReactNode };
  right: { label: string; title: string; points: ReactNode[]; fit: ReactNode };
}) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {[left, right].map((side, i) => (
        <div
          key={side.label}
          className={cn(
            "mk-reveal flex flex-col rounded-3xl border p-7",
            i === 0 ? "border-[#E2E8F0] bg-white" : "border-[#C7D2FE] bg-gradient-to-br from-[#EEF2FF] to-white"
          )}
        >
          <p className={cn("text-xs font-bold uppercase tracking-[0.14em]", i === 0 ? "text-[#64748B]" : "text-[#4F46E5]")}>{side.label}</p>
          <h3 className="mt-2 text-xl font-semibold text-[#0F172A]">{side.title}</h3>
          <ul className="mt-4 space-y-2">
            {side.points.map((pt, j) => (
              <li key={j} className="flex gap-2.5 text-sm text-[#1E293B]">
                {i === 0 ? (
                  <Minus className="mt-0.5 h-4 w-4 shrink-0 text-[#64748B]" aria-hidden />
                ) : (
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" aria-hidden />
                )}
                <span>{pt}</span>
              </li>
            ))}
          </ul>
          <p className="mt-auto pt-6 text-sm leading-relaxed text-[#475569]">
            <span className="font-semibold text-[#0F172A]">Best fit: </span>
            {side.fit}
          </p>
        </div>
      ))}
    </div>
  );
}

/** Caption used under real ShootPortal captures. */
export const REAL_CAPTURE_NOTE = "Real ShootPortal screens, shown with sample client data.";

/** VideoObject JSON-LD for a titled demo video (rendered on the server next to the player). */
export function VideoJsonLd({ video }: { video: SolutionVideoAsset }) {
  const node = demoVideoNode(video);
  if (!node) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(node) }} />;
}

/** "See it in action": a click-to-play product demo with what to watch for and a CTA. */
export function DemoShowcase({
  id,
  eyebrow = "See it in action",
  title,
  intro,
  video,
  points,
  ctaId,
  trialDays,
  ctaLabel,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  video: SolutionVideoAsset;
  points: ReactNode[];
  ctaId: string;
  trialDays: number;
  ctaLabel?: string;
}) {
  return (
    <Section id={id} eyebrow={eyebrow} title={title} intro={intro} tone="dark">
      <div className="mx-auto max-w-5xl">
        <VideoJsonLd video={video} />
        {video.chapters?.length ? <InteractiveTour video={video} /> : <DemoVideo video={video} />}
        <ul className="mt-8 grid gap-3 sm:grid-cols-3">
          {points.map((pt, i) => (
            <li key={i} className="flex gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm leading-relaxed text-slate-200">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#A5B4FC]" aria-hidden />
              <span>{pt}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-center text-xs text-slate-400">{REAL_CAPTURE_NOTE}{video.music ? " With music." : video.hasAudio ? " Narrated, with captions." : " No sound."}</p>
        <div className="mt-8 flex flex-col items-center gap-4">
          <TrialButton ctaId={ctaId} trialDays={trialDays} tone="dark" label={ctaLabel} />
          <TrialFacts trialDays={trialDays} tone="dark" className="justify-center" />
        </div>
      </div>
    </Section>
  );
}

/** Full-width cinematic band with a muted motion loop (brand film or workflow animation). */
export function FilmBand({ video, eyebrow, title, body }: { video: SolutionVideoAsset; eyebrow?: string; title?: string; body?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#0B1124]">
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 60% at 50% 0%, rgba(99,102,241,0.3), transparent 65%)" }} aria-hidden />
      <div className={cn(SECTION_X, "relative py-14 lg:py-20")}>
        {title ? (
          <div className="mx-auto mb-8 max-w-2xl text-center">
            {eyebrow ? <Eyebrow tone="dark">{eyebrow}</Eyebrow> : null}
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{title}</h2>
            {body ? <p className="mt-3 text-base leading-relaxed text-slate-300">{body}</p> : null}
          </div>
        ) : null}
        <LoopVideo video={video} frame="dark" className="mx-auto max-w-5xl" />
      </div>
    </section>
  );
}

/** Solution page cards with a real screenshot thumbnail (homepage "who it's for"). */
export function SolutionPreviewCards({ items }: { items: { key: SolutionKey; image: SolutionImageAsset; blurb: string }[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(({ key, image, blurb }) => {
        const p = getSolutionPage(key);
        return (
          <li key={key} className="mk-reveal">
            <Link
              href={p.path}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition hover:-translate-y-0.5 hover:border-[#C7D2FE] hover:shadow-[0_30px_60px_-40px_rgba(79,70,229,0.7)]"
            >
              <ShowcaseImage image={image} frame="none" zoomable={false} className="bg-[#0B1124]" />
              <span className="flex flex-1 flex-col p-5">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#4F46E5]">{p.navTitle}</span>
                <span className="mt-1.5 font-semibold capitalize text-[#0F172A]">{p.primaryKeyword}</span>
                <span className="mt-1.5 text-sm leading-relaxed text-[#475569]">{blurb}</span>
                <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-[#4F46E5]">
                  See how it works <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" aria-hidden />
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Slim price band for feature pages: the price, the three facts that matter, and the trial. One row on desktop.
 */
export function PriceBand({ ctx, ctaId }: { ctx: BlogRenderContext; ctaId: string }) {
  const facts = ["Every feature", "No per-delivery fees", "0% of your client payments"];
  return (
    <section aria-label="Pricing" className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
      <div className={cn(SECTION_X, "flex flex-col items-center gap-5 py-10 text-center md:flex-row md:justify-between md:text-left")}>
        <div>
          <p className="text-2xl font-bold tracking-tight text-[#0F172A]">
            {ctx.studioMonthly ?? "One plan"}
            {ctx.studioMonthly ? <span className="text-base font-medium text-[#64748B]">/month</span> : null}
            {ctx.studioAnnual ? <span className="ml-2 text-sm font-medium text-[#64748B]">or {ctx.studioAnnual}/month billed annually</span> : null}
          </p>
          <ul className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-[#475569] md:justify-start">
            {facts.map((f) => (
              <li key={f} className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-[#4F46E5]" aria-hidden />
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col items-center gap-2 md:items-end">
          <TrialButton ctaId={ctaId} trialDays={ctx.trialDays} />
          <Link href="/pricing" className="text-sm font-semibold text-[#4F46E5] hover:text-[#4338CA]">
            See pricing
          </Link>
        </div>
      </div>
    </section>
  );
}

export type KeepReadingLinks = {
  /** Sibling feature pages (how it connects). */
  solutions?: readonly SolutionKey[];
  articles?: readonly BlogSlug[];
  tools?: readonly ToolKey[];
  resources?: readonly ResourceId[];
};

/** One row of next links: related features first, then a guide, then a free tool or template. Max four cards. */
export function KeepReading({ links, title = "Keep reading" }: { links: KeepReadingLinks; title?: string }) {
  type Card = { href: string; kind: string; title: string; body?: string };
  const cards: Card[] = [
    ...(links.solutions ?? []).map((k) => {
      const p = getSolutionPage(k);
      return { href: p.path, kind: p.navTitle, title: p.primaryKeyword.charAt(0).toUpperCase() + p.primaryKeyword.slice(1), body: p.navDescription };
    }),
    ...(links.articles ?? []).flatMap((slug) => {
      const a = getArticle(slug);
      return a ? [{ href: `/blog/${slug}`, kind: "Guide", title: toCardData(a).title }] : [];
    }),
    ...(links.tools ?? []).map((k) => {
      const t = getTool(k);
      return { href: t.path, kind: "Free tool", title: t.name.charAt(0).toUpperCase() + t.name.slice(1), body: t.summary };
    }),
    ...(links.resources ?? []).map((id) => {
      const r = getResource(id);
      return { href: r.path, kind: "Free template", title: r.name.charAt(0).toUpperCase() + r.name.slice(1), body: r.summary };
    }),
  ].slice(0, 4);
  if (!cards.length) return null;
  return (
    <section className="border-b border-[#E2E8F0] bg-white" aria-labelledby="keep-reading-title">
      <div className={cn(SECTION_X, "py-14 lg:py-16")}>
        <h2 id="keep-reading-title" className="text-2xl font-semibold tracking-tight text-[#0F172A]">{title}</h2>
        <ul className={cn("mt-6 grid gap-4 sm:grid-cols-2", cards.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
          {cards.map((c) => (
            <li key={c.href}>
              <Link
                href={c.href}
                className="group flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 transition hover:border-[#C7D2FE] hover:bg-white hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
              >
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#4F46E5]">{c.kind}</span>
                <span className="mt-2 font-semibold leading-snug text-[#0F172A]">{c.title}</span>
                {c.body ? <span className="mt-1 text-sm leading-relaxed text-[#475569]">{c.body}</span> : null}
                <ArrowRight className="mt-auto h-4 w-4 pt-0 text-[#4F46E5] transition group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * The standard ending for every feature page, in this order: one testimonial row, the price band,
 * up to five FAQs, one "Keep reading" row, and the final call to action. Replaces the older run of
 * founder / plan / FAQ / guides / free tools / "also included" / testimonial / CTA blocks.
 */
export function PageClose({
  ctx,
  ctaPrefix,
  faqTitle,
  faq,
  keepReading,
  testimonials,
  testimonialExcerpt,
  finalTitle,
  finalBody,
  finalSecondary,
}: {
  ctx: BlogRenderContext;
  /** Analytics prefix, e.g. "seo:booking" -> seo:booking:pricing, seo:booking:final. */
  ctaPrefix: string;
  faqTitle: string;
  /** Five at most: the questions a buyer of this feature actually asks. */
  faq: { q: string; a: ReactNode }[];
  keepReading: KeepReadingLinks;
  /** Customer names from src/lib/testimonials.ts; omit to show all. Pass [] to hide. */
  testimonials?: readonly string[];
  /** Which sentences of the featured review to show (verbatim excerpts in src/lib/testimonials.ts). */
  testimonialExcerpt?: TestimonialExcerpt;
  finalTitle: string;
  finalBody: ReactNode;
  finalSecondary?: { href: string; label: string };
}) {
  if (process.env.NODE_ENV !== "production" && faq.length > 5) {
    console.warn(`PageClose(${ctaPrefix}): ${faq.length} FAQs; keep feature pages to five.`);
  }
  return (
    <>
      {testimonials && testimonials.length === 0 ? null : <Testimonials only={testimonials} excerpt={testimonialExcerpt} />}
      <PriceBand ctx={ctx} ctaId={`${ctaPrefix}:pricing`} />
      <Section eyebrow="FAQ" title={faqTitle}>
        <SolutionFaq items={faq.slice(0, 5)} />
      </Section>
      <KeepReading links={keepReading} />
      <FinalCta ctaId={`${ctaPrefix}:final`} ctx={ctx} title={finalTitle} body={finalBody} secondary={finalSecondary} />
    </>
  );
}

/**
 * "How it connects": one short band that replaces the eight-stage strips on feature pages. Links to the
 * two or three neighboring features and to /how-it-works, which is the only page that walks every stage.
 */
export function HowItConnects({
  body,
  links,
}: {
  /** One or two sentences: what happens before and after this feature, on the same project. */
  body: ReactNode;
  links: { href: string; label: string }[];
}) {
  return (
    <section className="border-b border-[#E2E8F0] bg-white" aria-labelledby="how-it-connects-title">
      <div className={cn(SECTION_X, "py-12 lg:py-14")}>
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="how-it-connects-title" className="text-xl font-semibold tracking-tight text-[#0F172A] sm:text-2xl">
            How it connects
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475569]">{body}</p>
          <ul className="mt-5 flex flex-wrap justify-center gap-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-10 items-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#0F172A] transition hover:border-[#C7D2FE] hover:text-[#4F46E5]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/how-it-works"
                className="inline-flex min-h-10 items-center gap-1 rounded-full bg-[#EEF2FF] px-4 text-sm font-semibold text-[#4F46E5] transition hover:bg-[#E0E7FF]"
              >
                See every step of a job <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

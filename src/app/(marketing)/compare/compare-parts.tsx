import Link from "next/link";
import type { ReactNode } from "react";
import { Check, Minus } from "lucide-react";
import { Eyebrow, SECTION_X, SecondaryButton, TrialButton, TrialFacts } from "@/components/solutions/solution-sections";
import { AppWindow, CAPTURE_NOTE } from "@/components/marketing/growth/growth-parts";
import type { SolutionImageAsset } from "@/lib/solution-media";
import { Breadcrumbs } from "@/components/tools/tool-page-parts";
import type { BlogRenderContext } from "@/lib/blog/types";
import type { CompareRow, CompareSource, ComparePoint } from "@/lib/compare/competitors";

/** Shared pieces for /compare and /compare/[slug]. */

export function CompareHero({
  crumbs,
  eyebrow,
  title,
  subtitle,
  ctaId,
  ctx,
  children,
}: {
  crumbs: { name: string; href?: string }[];
  eyebrow: string;
  title: string;
  subtitle: ReactNode;
  ctaId: string;
  ctx: BlogRenderContext;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-[#E2E8F0]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 80% 55% at 50% -10%, rgba(79,70,229,0.15), transparent 60%), linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 85%)" }}
        aria-hidden
      />
      <div className={`${SECTION_X} relative pb-14 pt-10 sm:pt-14 lg:pb-20`}>
        <Breadcrumbs items={crumbs} />
        <div className="mx-auto mt-8 max-w-3xl text-center">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-4 text-[2.15rem] font-bold leading-[1.08] tracking-tight text-[#0F172A] sm:text-5xl">{title}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[#475569]">{subtitle}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <TrialButton ctaId={ctaId} trialDays={ctx.trialDays} />
            <SecondaryButton href="/features">See every feature</SecondaryButton>
          </div>
          <TrialFacts trialDays={ctx.trialDays} className="mt-5 justify-center" />
        </div>
        {children ? <div className="mx-auto mt-12 max-w-5xl">{children}</div> : null}
      </div>
    </section>
  );
}

/** "Choose X if… / Choose ShootPortal if…" side by side. */
export function ChooseCards({
  name,
  them,
  us,
  verb = "Choose",
}: {
  name: string;
  them: readonly string[];
  us: readonly string[];
  /** "Use" on pages for tools that work alongside ShootPortal. */
  verb?: "Choose" | "Use";
}) {
  const card = (title: string, items: readonly string[], highlight: boolean) => (
    <div className={`rounded-2xl border p-6 text-left ${highlight ? "border-[#C7D2FE] bg-[#EEF2FF]/60" : "border-[#E2E8F0] bg-white"}`}>
      <h2 className="text-lg font-semibold text-[#0F172A]">{title}</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#334155]">
        {items.map((t) => (
          <li key={t} className="flex gap-2">
            <Check className={`mt-0.5 h-4 w-4 shrink-0 ${highlight ? "text-[#4F46E5]" : "text-[#64748B]"}`} aria-hidden />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {card(`${verb} ${name} if…`, them, false)}
      {card(`${verb} ShootPortal if…`, us, true)}
    </div>
  );
}

export function CompareTable({
  name,
  heading = `ShootPortal vs ${name}`,
  rows,
  price,
  checkedLabel,
  sources,
}: {
  name: string;
  /** "ShootPortal vs X" or "ShootPortal and X", for labels. */
  heading?: string;
  rows: readonly CompareRow[];
  /** Live ShootPortal price phrase for "{price}". */
  price: string;
  checkedLabel: string;
  sources: readonly CompareSource[];
}) {
  const caption = `Prices and features checked ${checkedLabel}`;
  const themClass = (v: string) => (v === "Not stated" ? "text-[#64748B]" : "text-[#334155]");
  return (
    <figure className="mx-auto max-w-5xl">
      {/* Phones: one card per row, so nothing scrolls sideways. */}
      <ul className="grid gap-3 sm:hidden" aria-label={`${heading}, feature by feature`}>
        {rows.map((r) => (
          <li key={r.feature} className="rounded-2xl border border-[#E2E8F0] bg-white p-4 text-sm">
            <p className="font-semibold text-[#0F172A]">{r.feature}</p>
            <dl className="mt-3 grid gap-2.5">
              <div className="rounded-xl bg-[#EEF2FF]/60 px-3 py-2">
                <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#3730A3]">ShootPortal</dt>
                <dd className="mt-0.5 text-[#334155]">{r.shootportal.replaceAll("{price}", price)}</dd>
              </div>
              <div className="px-3 py-1">
                <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#475569]">{name}</dt>
                <dd className={`mt-0.5 ${themClass(r.them)}`}>{r.them}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
      <div className="hidden overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white sm:block" tabIndex={0} role="region" aria-label={`${heading} comparison table`}>
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <caption className="sr-only">{`${heading}. ${caption}.`}</caption>
          <thead>
            <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
              <th scope="col" className="w-[24%] px-4 py-3 font-semibold text-[#0F172A]">Feature</th>
              <th scope="col" className="w-[38%] bg-[#EEF2FF] px-4 py-3 font-semibold text-[#3730A3]">ShootPortal</th>
              <th scope="col" className="w-[38%] px-4 py-3 font-semibold text-[#0F172A]">{name}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.feature} className="border-b border-[#E2E8F0] last:border-0 align-top">
                <th scope="row" className="px-4 py-3 font-medium text-[#0F172A]">{r.feature}</th>
                <td className="bg-[#EEF2FF]/40 px-4 py-3 text-[#334155]">{r.shootportal.replaceAll("{price}", price)}</td>
                <td className={`px-4 py-3 ${themClass(r.them)}`}>{r.them}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-3 text-center text-xs leading-relaxed text-[#64748B]">
        <strong className="font-semibold text-[#334155]">{caption}</strong> on {name}&apos;s own pages:{" "}
        {sources.map((s, i) => (
          <span key={s.url}>
            {i > 0 ? ", " : null}
            <a href={s.url} rel="nofollow noopener" target="_blank" className="underline underline-offset-2 hover:text-[#334155]">
              {s.label}
            </a>
          </span>
        ))}
        . &quot;Not stated&quot; means those pages don&apos;t say, not that the feature is missing. Prices are in USD and can change; check
        their site before you decide.
      </figcaption>
    </figure>
  );
}

export function PointGrid({ points, price, tone = "neutral" }: { points: readonly ComparePoint[]; price: string; tone?: "neutral" | "brand" }) {
  return (
    <ul className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2">
      {points.map((p) => (
        <li key={p.title} className={`rounded-2xl border p-6 ${tone === "brand" ? "border-[#C7D2FE] bg-white" : "border-[#E2E8F0] bg-white"}`}>
          <h3 className="text-lg font-semibold text-[#0F172A]">{p.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">{p.body.replaceAll("{price}", price)}</p>
        </li>
      ))}
    </ul>
  );
}

export function LimitList({ items }: { items: readonly string[] }) {
  return (
    <div className="mx-auto max-w-3xl">
      <ul className="grid gap-3 sm:grid-cols-2">
        {items.map((n) => (
          <li key={n} className="flex gap-2.5 rounded-xl border border-[#E2E8F0] bg-white p-4 text-sm text-[#334155]">
            <Minus className="mt-0.5 h-4 w-4 shrink-0 text-[#94A3B8]" aria-hidden />
            <span>{n}</span>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-center text-sm text-[#64748B]">
        The full list is on the{" "}
        <Link href="/features#not-included" className="font-medium text-[#4F46E5] underline underline-offset-2">
          features page
        </Link>
        .
      </p>
    </div>
  );
}

export function SwitchSteps({ note }: { note: string }) {
  const steps: { title: string; body: ReactNode }[] = [
    {
      title: "Start the free trial",
      body: "Setup builds your business website, services and Book a Shoot form from your branding and prices.",
    },
    {
      title: "Bring your payment history",
      body: "Import past payments from a Stripe export or any spreadsheet CSV (for example from Square, PayPal or QuickBooks), so your revenue history carries over.",
    },
    {
      title: "Keep your domain",
      body: "Connect your own domain to your ShootPortal website and add up to 30 redirects from your old page addresses.",
    },
    {
      title: "Connect payments and calendars",
      body: "Connect your Stripe account, then Google Calendar or Outlook, so busy times block booking and shoots land on your calendar.",
    },
    { title: "Run new jobs in ShootPortal", body: note },
  ];
  return (
    <ol className="mx-auto grid max-w-3xl gap-4">
      {steps.map((s, i) => (
        <li key={s.title} className="flex gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#4F46E5] text-sm font-semibold text-white" aria-hidden>
            {i + 1}
          </span>
          <div>
            <h3 className="font-semibold text-[#0F172A]">{s.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-[#475569]">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** One real ShootPortal screen with a short caption, shown under "Where ShootPortal wins". */
export function CompareShot({ image, url, caption }: { image: SolutionImageAsset; url: string; caption: string }) {
  return (
    <figure className="mx-auto mt-12 max-w-4xl">
      <AppWindow image={image} url={url} />
      <figcaption className="mt-4 text-center text-sm leading-relaxed text-[#475569]">
        {caption} <span className="text-[#64748B]">{CAPTURE_NOTE}</span>
      </figcaption>
    </figure>
  );
}

/** Slim "Switching from X?" band with the trial button. */
export function SwitchBand({ name, ctaId, ctx }: { name: string; ctaId: string; ctx: BlogRenderContext }) {
  return (
    <section className="border-b border-[#E2E8F0] bg-[#EEF2FF]">
      <div className={`${SECTION_X} flex flex-col items-center gap-5 py-10 text-center md:flex-row md:justify-between md:text-left`}>
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-[#0F172A]">Switching from {name}?</h2>
          <p className="mt-2 text-base leading-relaxed text-[#475569]">
            Start free, keep your domain, import your past payments, and run your next job in ShootPortal.
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-center gap-2 md:items-end">
          <TrialButton ctaId={ctaId} trialDays={ctx.trialDays} />
          <span className="text-xs text-[#475569]">No credit card required</span>
        </div>
      </div>
    </section>
  );
}
